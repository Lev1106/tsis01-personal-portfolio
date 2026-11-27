# InfinityFree Deployment Guide

This configuration follows the teacher's explicit InfinityFree requirement.

## 1. Account + hosting

Create a free InfinityFree account and a free subdomain in the dashboard. Enable SSL/HTTPS. Choose a domain that does not expose your private student ID even if the example on the teacher's slide shows one.

## 2. MySQL

In InfinityFree's hosting control panel, create a MySQL database. In phpMyAdmin, import `site/inc/schema.sql`. Record database **host**, **database name**, **database username**, and **database password** (host may not be `localhost`).

## 3. App secrets

Copy `site/inc/config.example.php` to `site/inc/config.php` and replace all placeholder credentials. Generate a new random `setup_key` of at least 32 characters (a local secret generator or a 64-character random hexadecimal string). Set `force_secure_cookies = true` for HTTPS.

**Never commit/share `config.php`, database passwords or the setup key.** `site/inc/.htaccess` blocks direct web requests to the configuration folder. Test that `https://YOURDOMAIN/inc/config.php` is denied after deploying (expect 403, not 200); if it isn't, move the configuration outside the public root and adjust `core.php` accordingly before accepting visitors.

## 4. Upload

Use FTP or InfinityFree File Manager to upload the contents of `site/` into `htdocs/`:

```text
htdocs/
  .htaccess
  index.php
  api.php
  install.php     <-- remove after step 5
  privacy.php
  assets/
    style.css
    app.js
    favicon.svg
  inc/
    .htaccess
    core.php
    config.php    <-- private credentials; never include in source submission
```

The SQL file is for local import and need not be copied to the server; if copied under `inc/` it must be access-blocked. Don't upload `preview.html`, `docs/`, `tests/`, `.git` or evidence PDFs to public `htdocs`.

## 5. Create the owner account

Open `https://YOURDOMAIN/install.php`, provide the one-time setup key, choose an owner nickname (e.g. `lev1106`) and a strong unique password. After success **DELETE `install.php` from hosting immediately**. Verify owner access to the inbox.

## 6. Smoke test on deployed site

- Public EN/RU/KK sections and C++ mode, desktop + phone.
- New account with an unused test nickname; sign in and out.
- Post a test guestbook message; it must be visible publicly.
- Send a private note; it must **not** appear in guestbook.
- Log into the admin account; see note and sender; reply.
- Log into the test user; see reply.
- Hide/restore a public message.
- Check HTTPS and `/inc/config.php` denial.
- Review visual appearance in at least Chrome and Firefox/mobile browser.

## 7. Backup and submission

Export the MySQL database periodically through phpMyAdmin. Save the final git commit ID (`git rev-parse HEAD`). Write your HTTPS site URL, commit ID and known limitations in `04_Demo.txt`. See `docs/SUBMISSION.md`.

## Hosting-specific constraints

InfinityFree's free PHP/MySQL hosting supports this website without Render/Vercel. Calling Telegram's Bot API directly from InfinityFree is blocked, and standard `mail()` is unreliable/restricted. The owner receives private notes in his site dashboard, **not** as instant Telegram/email push notifications. SMTP on supported external ports could be a future improvement after approval and configuration. Test resources/quotas after publishing.

**Do not upload `preview.html`:** it is a static offline snapshot for quick visual inspection without running PHP.
