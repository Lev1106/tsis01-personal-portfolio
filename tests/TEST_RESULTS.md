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

**Scope of 27 November local run:** The offline PHP environment did not have a configured MySQL database or an unrestricted local Chromium browser, so the table above describes source and local HTTP tests only. Additional live database, browser, authentication and hosting results were subsequently recorded on 28 November in the section below and in `docs/TEST_PLAN.md`.

## Published InfinityFree checks (28 November 2026)

Public URL: https://lev1106.infinityfree.me/

- HTTPS homepage: HTTP 200; portrait loaded (900px source width).
- All three language variants (`en`, `ru`, `kk`): 21 unique completed course entries rendered, programme name and ICPC section translated, dynamic empty guestbook text translated, language selector label translated.
- Responsive browser checks at 390, 768, 1024, 1440px across all three languages: no horizontal scrolling after the final viewport-clipping correction. No JavaScript page errors.
- Source repository includes 23 user-supplied study records represented by 21 unique course codes: PHE108 and LAN1199 each count twice.
- Optional C++ IDE and authenticated guestbook/private messages retain their original implementation. Existing account tests T05–T12 are recorded in the editable Google Docs report.
- No claim of a measured formal performance budget: asset HTTP availability and no console exceptions were checked, not load-time SLAs.


## Independent manual visitor feedback (28 November 2026)

An additional peer independently tried the published personal website and reported that the features they used worked and the experience was positive. The peer's name is intentionally omitted because identifying the tester is not needed for the assignment. This is actual qualitative user feedback as supplied by the student; there is no separate step-by-step observation log, so specific browser/device information and unreported actions are not attributed to the tester. No defects were reported in this feedback.

The independent feedback complements the developer's reproducible functional tests T01–T20; it does not replace their recorded test evidence or establish performance/security metrics. The developer's manual and browser-assisted verification covers mobile navigation, EN/RU/KK content, account forms, private/public messages, owner actions, keyboard behavior and HTTPS deployment. The live 768px overflow discovered during earlier testing was fixed and retested; the final 390px Kazakh heading overflow was also fixed before the final source revision.

## Public-site visual launch evidence

Three actual screenshots were captured with headless Chromium from `https://lev1106.infinityfree.me/` on 28 November 2026 and included in the source archive's `evidence/` folder:

- `launch-desktop-20261128.jpg` — public homepage, 1366×850 browser viewport (image stored in resized JPEG form).
- `launch-mobile-20261128.jpg` — public homepage, 390×844 browser viewport (image stored in resized JPEG form).
- `launch-education-20261128.jpg` — education section visible in the public site, 1366×850 browser viewport (image stored in resized JPEG form).

The capture script observed HTTP 200, the owner's public portrait loading, and 21 rendered unique course entries in the public education section. Only publicly accessible content appears in these screenshots.
