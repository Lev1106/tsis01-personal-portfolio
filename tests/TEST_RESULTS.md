# Local Test Results — 27 November 2026

Run: `bash tests/run.sh` from repository root.

**Observed outcomes:**

- PHP syntax: **6 / 6 PASS** — `index.php`, `api.php`, `core.php`, `config.example.php`, `install.php`, `privacy.php`.
- JavaScript syntax: **2 / 2 PASS** — app source and translation checks script.
- PHP validation unit checks: **10 / 10 PASS** — valid and invalid nickname, Unicode names, password and message length.
- Translation/UI source checks: **7 / 7 PASS** — dictionary coverage, C++ virtual files, safe rendering patterns.
- Architecture/privacy source checks: **19 / 19 PASS** — navigation markup, mobile CSS rules, password-hash functions, authorization guards, CSRF checks, utf8mb4 and no bundled credential file.

**Local HTTP checks:**

| Check | Observed |
|---|---|
| `GET /index.php` | HTTP 200 |
| `GET /privacy.php?lang=en` | HTTP 200 |
| `GET /privacy.php?lang=ru` | HTTP 200 |
| `GET /privacy.php?lang=kk` | HTTP 200 |
| `GET /assets/style.css` | HTTP 200 |
| `GET /assets/app.js` | HTTP 200 |
| `GET /api.php?action=does_not_exist` | HTTP 404 (JSON error) |
| `POST /api.php?action=register` with no CSRF | HTTP 403 (JSON error) |
| `GET /api.php?action=guestbook` without configured MySQL | HTTP 503 (expected in local unconfigured environment) |

**NOT executed / not proven:**

- Actual MySQL registration, login, guestbook persistence, owner inbox, replies and moderation. Test database is not configured in this environment; local PHP has no MySQL PDO driver.
- Real end-to-end browser rendering/keyboard tests. The available Chromium installation is managed with a URL-blocking policy, so a local navigation test was not possible.
- Mobile overflow measurements, browser cross-compatibility, live host SSL, source-directory protection and free-hosting limits.
- Deployment/public HTTPS address and final host smoke tests.

Do not report the pending items as PASS. Record live results in `docs/TEST_PLAN.md` once they are actually observed.

## Published InfinityFree checks (28 November 2026)

Public URL: https://lev1106.infinityfree.me/

- HTTPS homepage: HTTP 200; portrait loaded (900px source width).
- All three language variants (`en`, `ru`, `kk`): 21 unique completed course entries rendered, programme name and ICPC section translated, dynamic empty guestbook text translated, language selector label translated.
- Responsive browser checks at 390, 768, 1024, 1440px across all three languages: no horizontal scrolling after the final viewport-clipping correction. No JavaScript page errors.
- Source repository includes 23 user-supplied study records represented by 21 unique course codes: PHE108 and LAN1199 each count twice.
- Optional C++ IDE and authenticated guestbook/private messages retain their original implementation. Existing account tests T05–T12 are recorded in the editable Google Docs report.
- No claim of a measured formal performance budget: asset HTTP availability and no console exceptions were checked, not load-time SLAs.
