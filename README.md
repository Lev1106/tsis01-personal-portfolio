# Lev Beloussov — Personal Portfolio

An original multilingual personal portfolio with a public guestbook, private messages, registration, author replies, and a playful C++ IDE mode. Written for **KBTU Software Engineering / TSIS #01**.

## Stack

- Frontend: semantic HTML, CSS, vanilla JavaScript (no paid services, no build step).
- Backend: PHP 8+, PDO MySQL/MariaDB, sessions and password hashing.
- Hosting: InfinityFree free PHP/MySQL + free subdomain + HTTPS: https://lev1106.infinityfree.me/.
- Languages: Kazakh (`kk`), Russian (`ru`), English (`en`) + bonus **C++ IDE** novelty mode.
- Education: KBTU 6B06102 Computer Systems and Software (ВТиПО), 21 unique completed courses (23 semester records), ICPC results.
- Privacy: owner-approved Lyceum No. 165 and portrait are published; grades and personal identifiers are excluded. The public portrait is included in the source archive.

No Vercel, Render, NPM account, paid API, or Telegram bot is required.

## Features verified on the deployed website

- Public content and public guestbook are viewable without authentication.
- Register with nickname, first name, last name and password; login/logout.
- Public guestbook posts; private messages visible only to sender and owner.
- Owner dashboard with unread private messages, replies and public-post moderation.
- Three-language switching and the additional C++ editor with file browser and terminal commands.
- Responsive layout, keyboard-usable controls, simple rate limits and security-focused defaults.

## Offline visual preview

Open `site/preview.html` in a browser to inspect the public pages, language switching and the C++ portfolio mode without hosting. Messaging and accounts require a live PHP/MySQL server. Do not upload `preview.html` to your public host (it is an offline snapshot).

## Quick start (InfinityFree)

Read **[docs/DEPLOY.md](docs/DEPLOY.md)**. In short:

1. Register a free site on InfinityFree and enable HTTPS.
2. Create MySQL database; import `site/inc/schema.sql` via phpMyAdmin.
3. Copy `site/inc/config.example.php` to `site/inc/config.php`, fill in DB credentials and a random 32+ character setup key.
4. Upload the **contents of `site/`** to your site `htdocs/` directory via FTP/File Manager (not the surrounding documentation/tests).
5. Open `/install.php`, enter the setup key, create the owner/admin account. **Delete install.php from the server immediately afterward.**
6. Open your site and test live on phone and PC. See tests and submission documentation.

On a local machine with PHP and MySQL extensions, run `php -S localhost:8777 -t site` after configuring a local database. The public site can also be previewed before the DB is configured, but the guestbook/login will report unavailability.

## File map

- `site/index.php` — public UI
- `site/assets/style.css` — visual system + responsive + IDE theme
- `site/assets/app.js` — translation dictionaries, guestbook, auth UI, IDE terminal
- `site/api.php` — same-origin JSON endpoints for website interactions
- `site/install.php` — one-time admin setup (remove after use)
- `site/privacy.php` — privacy notice
- `site/inc/core.php` — sessions, database, CSRF, validation and helpers
- `site/inc/schema.sql` — database structure
- `site/inc/config.example.php` — config template, never place real credentials in Git
- `docs/` — requirements, architecture, two editable Mermaid diagrams, source-based submission notes, test plan, usage and AI workflow
- `tests/` — executable checks with truthful reports

## Security and limitations

This is a student demonstration website and **not** an end-to-end encrypted messenger. Avoid sending sensitive information. Public posts appear immediately and can be hidden by the owner. Names are visible to the owner only; public posts show nicknames. No account password recovery or email-based verification is implemented; automatic account deletion must be handled by the owner. The owner dashboard itself is where private notes arrive; instant Telegram delivery is not supported on InfinityFree free hosting.

This repository contains no real user passwords, API keys, hosting credentials, or students' grade records. **Do not commit `site/inc/config.php`.**

## Credits / content provenance

Design and code are original for this project. External dependencies: optionally hosted fonts `DM Sans`, `DM Mono`, and `Manrope` (SIL Open Font License); built-in system-font fallbacks. All illustration elements are CSS or local original SVG. Public personal facts should be confirmed by the site owner before publishing. The C++ mode is an optional portfolio interface and is **not** an actual C++ compiler.

## Testing

Run `bash tests/run.sh` and review `docs/TEST_PLAN.md` and `tests/TEST_RESULTS.md`. Live database/authentication, deployment, HTTPS, and mobile-browser checks **must be run on the deployed site**; offline checks do not prove them. Do not mark these checks PASS until observed.

## Assignment evidence

The required five-item submission is prepared: `01_Report.pdf` (exported from the editable Google Docs report), `02_Source.zip` (this repository with version history), `03_AI_Evidence.pdf` (six exchanges and evaluations), `04_Demo.txt` (public URL, source revision and limitations) and `05_presentation.pptx` (development overview). See `docs/SUBMISSION.md` for the checklist. The public deployment is verified at https://lev1106.infinityfree.me/.

## Final release (3 December 2026)

The archived public front end matches the live HTML, JavaScript and CSS verified on 3 December. The C++ mode consistently uses English and preserves vertical editor line numbers. See `tests/FINAL_RELEASE_CHECKS.md` and `evidence/` for the final verification. The server-side configuration and real credentials are intentionally excluded.

The original seven-commit project snapshot is preserved by the `tsis01-first-usable` Git tag. The original implementation exchange is included in the separate AI evidence PDF. The final source archive also has a private remote at https://github.com/Lev1106/tsis01-personal-portfolio.

Final localization release (4 December 2026): the hosted metadata, API feedback and privacy navigation support the three required languages. The complete local suite passed 50/50 checks; the public browser passed 16 layout checks. Release tag: tsis01-final-20261204-l10n.
