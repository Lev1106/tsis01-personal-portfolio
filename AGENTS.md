# Instructions for AI coding assistants

Project scope: a public multilingual student portfolio with optional authenticated guestbook and private contact messages. The teacher requires no paid subscriptions and requires InfinityFree hosting.

## Boundaries
- Preserve anonymous read access to the portfolio and public guestbook.
- Never expose private messages through the public guestbook API.
- Keep client-generated output escaped or inserted via `textContent`.
- Treat all SQL input as untrusted; always use PDO prepared statements for dynamic data.
- Keep database credentials in `site/inc/config.php`, which is gitignored and server-blocked.
- Do not add unsupported academic grades, private address/phone, fabricated awards, or personal photos without consent.
- No fake login UI: every register/login action must call the server and enforce authorization.
- No paid services, no unrelated advertisements, no dependency bloat.
- Include RU/KZ/EN translations for every visible UI string changed.
- C++ language mode is a deliberate bonus **UI mode**, not a fourth natural-language translation.

## Local commands
- `php -l site/index.php && php -l site/api.php && php -l site/inc/core.php`
- `node --check site/assets/app.js`
- `bash tests/run.sh`
- `php -S 127.0.0.1:8777 -t site` (PHP server for preview; DB-dependent actions need MySQL configured)

## Acceptance criteria
Refer to `docs/REQUIREMENTS.md` and `docs/TEST_PLAN.md`. Live MySQL and InfinityFree acceptance evidence is recorded as T01–T20 in `docs/TEST_PLAN.md` and the editable Google Docs report. New changes require corresponding retesting before updating the evidence. Do not mark an unexecuted test as PASS.
