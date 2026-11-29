# Free Automatic Telegram (`@agencygoldtour`) → VK (`vk.ru/goldtour_nn`) Autopost Setup

Your repository includes a **100% free** automated cross-poster ([`.github/workflows/tg-to-vk.yml`](../.github/workflows/tg-to-vk.yml) + [`scripts/tg_to_vk_autopost.py`](../scripts/tg_to_vk_autopost.py)) that checks **`https://t.me/agencygoldtour`** every 15 minutes and publishes any new text, photo, photo album, or short video straight onto **`https://vk.ru/goldtour_nn`** (`-243817638`).

You only need to add **2 secrets** once inside GitHub:

## Step 1: Create a Telegram Bot & Make It Channel Admin
1. Open **@BotFather** in Telegram and send `/newbot`.
2. Give it any name (e.g. `Gold Tour AutoPoster`) and username (e.g. `goldtour_sync_bot`).
3. Copy the **HTTP API token** it gives you (this is your `TELEGRAM_BOT_TOKEN`).
4. Open your Telegram channel **`t.me/agencygoldtour`** → **Administrators** → **Add Admin** → search your new bot's username and add it (permission to read messages/post is enough).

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
