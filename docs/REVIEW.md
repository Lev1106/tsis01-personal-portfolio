# Developer / AI-assisted Review Notes (Task #07 preparation)

Review scope: requirement coverage, security, accessibility and maintainability of this repository.

**Evidence status:** The following reflects actual changes and decisions in this local development session. It is NOT a substitute for the instructor's required complete AI prompt/response transcript or independent live acceptance testing. Dates: 27 Nov 2026.

## Three accepted review suggestions

| ID | Suggestion and why | Verification / implementation evidence | Decision |
|---|---|---|---|
| A1 | Read `php://input` once in JSON parsing; repeated reads complicate request size checks and diagnostics. | `site/inc/core.php`, `post_json()`: now reads once, tests length and decodes; PHP syntax passed. | Accepted and implemented |
| A2 | Translate the public privacy notice to the mandatory site languages, not just the homepage. | `site/privacy.php`: full EN/RU/KK translations, language links, local HTTP checks returned 200 for all three. | Accepted and implemented |
| A3 | Keep keyboard focus inside an open modal dialog so tab navigation doesn't reach the hidden underlying page. | `site/assets/app.js`: Escape closes and Tab/Shift-Tab wraps focused modal controls; JS syntax passed. Live keyboard testing still pending. | Accepted and implemented |

## One corrected suggestion

| ID | Initial suggestion | Correction and rationale | Evidence |
|---|---|---|---|
| C1 | Disable the `Secure` flag on cookies to enable localhost testing. | Keep `Secure=true` by default in production. Allow `force_secure_cookies=false` only in an explicit local developer configuration. Always restore HTTPS-only settings before upload. | `site/inc/core.php` reads `force_secure_cookies`; `site/inc/config.example.php` defaults to true; `docs/DEPLOY.md` documents this. |

## One rejected suggestion

| ID | Initial suggestion | Reason for rejection | Evidence |
|---|---|---|---|
| R1 | Add a real C++ compiler (WASM) to the novelty language mode. | Not in the owner's request, adds a large download/security surface, and conflicts with lightweight free hosting. The requested idea is a playful IDE-style translation/theme. | `site/assets/app.js` implements virtual source files and intentional simulated commands; README accurately discloses it's not a compiler. |

## Additional observations / remaining checks

- Revisit password recovery, account deletion and public moderation before high-traffic deployment.
- Verify `inc/.htaccess` actually denies direct requests on InfinityFree.
- Confirm all personal facts and descriptions with the owner.
- Conduct live MySQL integration tests, Chrome + Firefox + smartphone layout checks and record results.
- Export complete actual agent responses to meet the assignment's six-exchange requirement. The above short review decisions cannot replace that.
