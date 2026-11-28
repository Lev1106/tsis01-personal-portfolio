# Developer / AI-assisted Review Notes (Task #07)

Review scope: requirement coverage, security, accessibility and maintainability of this repository.

Evidence date: 27–28 November 2026. Source review decisions are supported by the implementation and by the live test record; six AI exchanges and evaluations are delivered separately in `03_AI_Evidence.pdf`.

## Three accepted review suggestions

| ID | Suggestion and why | Verification / implementation evidence | Decision |
|---|---|---|---|
| A1 | Read `php://input` once in JSON parsing; repeated reads complicate request size checks and diagnostics. | `site/inc/core.php`, `post_json()`: now reads once, tests length and decodes; PHP syntax passed. | Accepted and implemented |
| A2 | Translate the public privacy notice to the mandatory site languages, not just the homepage. | `site/privacy.php`: full EN/RU/KK translations, language links, local HTTP checks returned 200 for all three. | Accepted and implemented |
| A3 | Keep keyboard focus inside an open modal dialog so tab navigation doesn't reach the hidden underlying page. | `site/assets/app.js`: Escape closes and Tab/Shift-Tab wraps focused modal controls; JS syntax passed. Keyboard focus and Escape behavior tested on the published website (T15). | Accepted and implemented |

## One corrected suggestion

| ID | Initial suggestion | Correction and rationale | Evidence |
|---|---|---|---|
| C1 | Disable the `Secure` flag on cookies to enable localhost testing. | Keep `Secure=true` by default in production. Allow `force_secure_cookies=false` only in an explicit local developer configuration. Always restore HTTPS-only settings before upload. | `site/inc/core.php` reads `force_secure_cookies`; `site/inc/config.example.php` defaults to true; `docs/DEPLOY.md` documents this. |

## One rejected suggestion

| ID | Initial suggestion | Reason for rejection | Evidence |
|---|---|---|---|
| R1 | Add a real C++ compiler (WASM) to the novelty language mode. | Not in the owner's request, adds a large download/security surface, and conflicts with lightweight free hosting. The requested idea is a playful IDE-style translation/theme. | `site/assets/app.js` implements virtual source files and intentional simulated commands; README accurately discloses it's not a compiler. |

## Final verification and limitations

- Published HTTPS site and protected source files were checked on InfinityFree (T19).
- Registration, guestbook persistence, owner inbox, replies and moderation were exercised on the live MySQL-backed site (T06–T12).
- Source tests, Chromium viewport/language checks and headless Firefox smoke testing were recorded (T01–T20).
- The publisher independently checked personal facts; external contact details and grades were omitted.
- The peer evaluator reported positive independent usability feedback; their name is withheld.
- Account recovery, mail notifications and hosting quotas remain documented product limitations, not missing required functionality.
