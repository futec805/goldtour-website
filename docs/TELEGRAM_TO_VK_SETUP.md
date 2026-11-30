# Free Automatic Telegram (`@agencygoldtour`) → VK (`vk.ru/goldtour_nn`) Autopost Setup

Your repository includes a **100% free** automated cross-poster ([`.github/workflows/tg-to-vk.yml`](../.github/workflows/tg-to-vk.yml) + [`scripts/tg_to_vk_autopost.py`](../scripts/tg_to_vk_autopost.py)) that checks **`https://t.me/agencygoldtour`** every 15 minutes and publishes any new text, photo, photo album, or short video straight onto **`https://vk.ru/goldtour_nn`** (`-243817638`).

You only need to add **2 secrets** once inside GitHub:

## Step 1: Bot Created (`@goldtour_vk_sync_bot`) — Add It to Your Group
1. Your Telegram sync bot **`@goldtour_vk_sync_bot`** (`Gold Tour Sync`) has already been created in **`@BotFather`** with **Privacy Mode disabled** (`DISABLED`).
2. Copy its HTTP API token from your **`@BotFather`** chat in Telegram (this is your `TELEGRAM_BOT_TOKEN`).
3. Open **`t.me/agencygoldtour`** on your **phone's Telegram app** (earlier connected device) → **Group Info → Edit → Administrators → Add Admin** → add **`@goldtour_vk_sync_bot`** (or add it as a regular group member; the script only mirrors posts sent by group admins/owners!).

## Step 2: Get a VK Access Token (`VK_ACCESS_TOKEN`)
> Important: VK normally blocks `wall.post` on basic Community tokens, so use a **VK User Token** from the VK account that administers **`vk.ru/goldtour_nn`** with **`wall, photos, video, groups, offline`** permissions.

1. While signed into your admin VK account, obtain an implicit/OAuth user token with scopes `wall,photos,video,groups,offline` (e.g., via your VK ID / Mini App / OAuth app at `https://dev.vk.com` or `vkhost.github.io` selecting **VK Admin**).
2. Copy the `access_token=...` string (this is your `VK_ACCESS_TOKEN`).

## Step 3: Add the 2 Secrets to GitHub
1. Open **`https://github.com/futec805/goldtour-website/settings/secrets/actions`**.
2. Click **New repository secret** and add:
   - **`TELEGRAM_BOT_TOKEN`** → paste your BotFather token
   - **`VK_ACCESS_TOKEN`** → paste your VK admin token
3. Go to **Actions** → **Telegram to VK Autopost** → click **Run workflow** once to verify!

From then on, anything you post in **`t.me/agencygoldtour`** will automatically appear on **`https://vk.ru/goldtour_nn`**.
