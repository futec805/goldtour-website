"""Sync new admin posts from a Telegram channel or supergroup to a VK community wall."""

from __future__ import annotations

import json
import os
import sys
from collections import OrderedDict
from pathlib import Path
import requests

STATE_FILE = Path(os.getenv("STATE_FILE", ".github/state/tg_vk_state.json"))
VK_API_VERSION = "5.199"
DEFAULT_TG_CHANNEL = "agencygoldtour"
DEFAULT_VK_OWNER_ID = "-243817638"  # https://vk.ru/goldtour_nn (club243817638)


def normalize_channel(raw: str) -> str:
    return raw.strip().replace("https://t.me/", "").replace("http://t.me/", "").lstrip("@").strip("/").lower()


def normalize_owner_id(raw: str) -> str:
    cleaned = raw.strip()
    if not cleaned:
        return DEFAULT_VK_OWNER_ID
    return cleaned if cleaned.startswith("-") else f"-{cleaned}"


def load_state() -> dict:
    if STATE_FILE.exists():
        try:
            return json.loads(STATE_FILE.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            pass
    return {"last_update_id": 0, "last_message_id": 0}


def save_state(state: dict) -> None:
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")


def tg_get_updates(bot_token: str, offset: int) -> list[dict]:
    params = {"timeout": 5, "allowed_updates": json.dumps(["channel_post", "message"])}
    if offset > 0:
        params["offset"] = offset
    resp = requests.get(f"https://api.telegram.org/bot{bot_token}/getUpdates", params=params, timeout=20)
    data = resp.json()
    if not data.get("ok"):
        raise RuntimeError(f"Telegram getUpdates failed: {data}")
    return data.get("result", [])


def tg_get_admin_ids(bot_token: str, chat_id: int | str) -> set[int]:
    resp = requests.get(
        f"https://api.telegram.org/bot{bot_token}/getChatAdministrators",
        params={"chat_id": chat_id},
        timeout=20,
    ).json()
    if not resp.get("ok"):
        return set()
    return {int(member["user"]["id"]) for member in resp.get("result", []) if "user" in member}


def is_authorized_post(upd: dict, post: dict, target_channel: str, admin_cache: dict[int, set[int]], bot_token: str | None) -> bool:
    chat = post.get("chat", {})
    if (chat.get("username") or "").lower() != target_channel:
        return False

    # Ignore replies and non-content service events (joins, pins, title edits)
    if post.get("reply_to_message"):
        return False
    if not (post.get("text") or post.get("caption") or post.get("photo") or post.get("video")):
        return False

    # Channel posts are always authorized
    if "channel_post" in upd:
        return True

    # For groups/supergroups, only mirror posts from group admins/owner or posted as the group itself
    chat_id = int(chat.get("id", 0))
    sender_chat = post.get("sender_chat") or {}
    if int(sender_chat.get("id", 0)) == chat_id:
        return True

    sender = post.get("from") or {}
    if sender.get("is_bot"):
        return False
    sender_id = int(sender.get("id", 0))
    if sender_id == 0:
        return False

    if chat_id not in admin_cache:
        admin_cache[chat_id] = tg_get_admin_ids(bot_token, chat_id) if bot_token else set()
    return sender_id in admin_cache[chat_id]


def download_tg_file(bot_token: str, file_id: str) -> tuple[bytes, str]:
    info = requests.get(
        f"https://api.telegram.org/bot{bot_token}/getFile",
        params={"file_id": file_id},
        timeout=20,
    ).json()
    if not info.get("ok"):
        raise RuntimeError(f"Telegram getFile failed: {info}")
    file_path = info["result"]["file_path"]
    file_resp = requests.get(
        f"https://api.telegram.org/file/bot{bot_token}/{file_path}",
        timeout=60,
    )
    file_resp.raise_for_status()
    filename = Path(file_path).name or "media.bin"
    return file_resp.content, filename


def vk_call(method: str, vk_token: str, **params) -> dict:
    payload = {"access_token": vk_token, "v": VK_API_VERSION, **params}
    resp = requests.post(f"https://api.vk.com/method/{method}", data=payload, timeout=30).json()
    if "error" in resp:
        err = resp["error"]
        raise RuntimeError(f"VK API error in {method} ({err.get('error_code')}): {err.get('error_msg')}")
    return resp["response"]


def upload_vk_photo(vk_token: str, group_id_abs: str, img_bytes: bytes, filename: str) -> str:
    server_info = vk_call("photos.getWallUploadServer", vk_token, group_id=group_id_abs)
    upload_resp = requests.post(
        server_info["upload_url"],
        files={"photo": (filename, img_bytes)},
        timeout=60,
    ).json()
    if not upload_resp.get("photo") or upload_resp.get("photo") == "[]":
        raise RuntimeError(f"VK photo upload failed: {upload_resp}")
    saved = vk_call(
        "photos.saveWallPhoto",
        vk_token,
        group_id=group_id_abs,
        photo=upload_resp["photo"],
        server=upload_resp["server"],
        hash=upload_resp["hash"],
    )
    photo = saved[0]
    return f"photo{photo['owner_id']}_{photo['id']}"


def upload_vk_video(vk_token: str, group_id_abs: str, vid_bytes: bytes, filename: str, title: str) -> str:
    save_info = vk_call(
        "video.save",
        vk_token,
        group_id=group_id_abs,
        name=(title[:120] or "Золотой тур"),
        wallpost=0,
    )
    up_resp = requests.post(
        save_info["upload_url"],
        files={"video_file": (filename, vid_bytes)},
        timeout=120,
    ).json()
    if "error" in up_resp:
        raise RuntimeError(f"VK video upload failed: {up_resp}")
    return f"video{save_info['owner_id']}_{save_info['video_id']}"


def group_channel_posts(
    updates: list[dict],
    target_channel: str,
    last_msg_id: int,
    bot_token: str | None = None,
    admin_cache: dict[int, set[int]] | None = None,
) -> tuple[list[dict], int]:
    """Group consecutive Telegram channel/group admin posts (merging media_group_id albums)."""
    max_update_id = 0
    grouped: OrderedDict[str, dict] = OrderedDict()
    cache = admin_cache if admin_cache is not None else {}

    for upd in updates:
        uid = int(upd.get("update_id", 0))
        if uid > max_update_id:
            max_update_id = uid

        post = upd.get("channel_post") or upd.get("message")
        if not post:
            continue

        if not is_authorized_post(upd, post, target_channel, cache, bot_token):
            continue

        msg_id = int(post.get("message_id", 0))
        if msg_id <= last_msg_id:
            continue

        key = f"album:{post['media_group_id']}" if post.get("media_group_id") else f"msg:{msg_id}"
        if key not in grouped:
            grouped[key] = {
                "message_id": msg_id,
                "text": post.get("text") or post.get("caption") or "",
                "photos": [],
                "videos": [],
                "has_large_media": False,
            }

        entry = grouped[key]
        entry["message_id"] = max(entry["message_id"], msg_id)
        if not entry["text"]:
            entry["text"] = post.get("text") or post.get("caption") or ""

        if post.get("photo"):
            largest = max(post["photo"], key=lambda p: p.get("file_size", 0))
            entry["photos"].append(largest["file_id"])

        if post.get("video"):
            vid = post["video"]
            if vid.get("file_size", 0) <= 19 * 1024 * 1024:
                entry["videos"].append(vid["file_id"])
            else:
                entry["has_large_media"] = True

    return list(grouped.values()), max_update_id


def publish_entry_to_vk(
    entry: dict,
    bot_token: str,
    vk_token: str,
    vk_owner_id: str,
    target_channel: str,
) -> int:
    group_id_abs = vk_owner_id.lstrip("-")
    attachments: list[str] = []

    for file_id in entry["photos"][:10]:
        try:
            img_bytes, fname = download_tg_file(bot_token, file_id)
            attachments.append(upload_vk_photo(vk_token, group_id_abs, img_bytes, fname))
        except Exception as exc:
            print(f"[WARN] Could not upload photo to VK ({exc}); adding Telegram link.", file=sys.stderr)
            entry["has_large_media"] = True

    message = entry["text"].strip()
    for vid_id in entry["videos"][:2]:
        try:
            vid_bytes, vname = download_tg_file(bot_token, vid_id)
            attachments.append(upload_vk_video(vk_token, group_id_abs, vid_bytes, vname, message or "Золотой тур"))
        except Exception as exc:
            print(f"[WARN] Could not upload video to VK ({exc}); adding Telegram link.", file=sys.stderr)
            entry["has_large_media"] = True

    if entry["has_large_media"] or (not message and not attachments):
        tg_link = f"https://t.me/{target_channel}/{entry['message_id']}"
        message = f"{message}\n\nСмотреть в Telegram: {tg_link}".strip()

    post_kwargs = {
        "owner_id": vk_owner_id,
        "from_group": 1,
    }
    if message:
        post_kwargs["message"] = message
    if attachments:
        post_kwargs["attachments"] = ",".join(attachments[:10])

    res = vk_call("wall.post", vk_token, **post_kwargs)
    return int(res["post_id"])


def main() -> int:
    bot_token = os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
    vk_token = os.getenv("VK_ACCESS_TOKEN", "").strip()
    target_channel = normalize_channel(os.getenv("TELEGRAM_CHANNEL", DEFAULT_TG_CHANNEL))
    vk_owner_id = normalize_owner_id(os.getenv("VK_OWNER_ID", DEFAULT_VK_OWNER_ID))

    if not bot_token or not vk_token:
        print(
            "[SETUP NEEDED] Missing TELEGRAM_BOT_TOKEN or VK_ACCESS_TOKEN in GitHub Secrets. "
            "Skipping sync cleanly without failing. See docs/TELEGRAM_TO_VK_SETUP.md."
        )
        return 0

    state = load_state()
    last_update_id = int(state.get("last_update_id", 0))
    last_message_id = int(state.get("last_message_id", 0))

    offset = last_update_id + 1 if last_update_id > 0 else 0
    updates = tg_get_updates(bot_token, offset)
    if not updates:
        print("No new Telegram updates.")
        return 0

    entries, max_update_id = group_channel_posts(updates, target_channel, last_message_id, bot_token=bot_token)
    print(f"Fetched {len(updates)} update(s); {len(entries)} new post(s) for @{target_channel}.")

    for entry in entries:
        vk_post_id = publish_entry_to_vk(entry, bot_token, vk_token, vk_owner_id, target_channel)
        print(f"Published TG #{entry['message_id']} -> https://vk.ru/wall{vk_owner_id}_{vk_post_id}")
        last_message_id = max(last_message_id, entry["message_id"])

    if max_update_id > last_update_id or last_message_id > int(state.get("last_message_id", 0)):
        save_state({
            "last_update_id": max(last_update_id, max_update_id),
            "last_message_id": last_message_id,
        })

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
