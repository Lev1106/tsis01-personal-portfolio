# Testing, security and quality (Task #06)

The teacher requires at least **12 executed tests** and a requirements traceability table mapping every acceptance criterion to tests and actual results. We distinguish offline verifications from live browser/database tests. Offline code inspection alone is NOT sufficient to claim full application acceptance.

## Acceptance tests executed on the live deployment

| ID | Requirement | Procedure | Expected result | Actual result |
|---|---|---|---|---|
| T01 | FR-01 | Open site with no account | Homepage visible | PASS (HTTP 200, anonymous public site) |
| T02 | FR-02 | Inspect education, work and timeline | Truthful content shown | PASS (programme, completed courses, school path, ICPC and plans visible) |
| T03 | FR-03 | Click each anchor/navigation and mobile menu | Correct section reached; menu toggles | PASS (anchors and mobile menu) |
| T04 | FR-04 | Switch EN → RU → KK → EN | All copy changes, lang attribute correct, no mojibake | PASS (all translations, dynamic empty guestbook message, document lang) |
| T05 | FR-05 | Select C++, click files, run `help`, `run`, `contact` | Functional IDE UI and commands | PASS (C++ mode and terminal commands) |
| T06 | FR-06 | Register valid test account then duplicate nickname | Account created; duplicate rejected | PASS (live test registration; duplicate 409) |
| T07 | FR-07 | Login/logout; try private API logged out | Session works and unauthorized access denied | PASS (owner login and blocked unauthorized requests) |
| T08 | FR-08 | Publish guestbook post, open anonymous browser | Public note visible | PASS (public guestbook post) |
| T09 | FR-09, NFR-04 | Send private note, view guestbook anonymously | Private note absent from public feed | PASS (private note absent from guestbook) |
| T10 | FR-10 | Open owner inbox | Only owner sees sender details/private notes | PASS (owner inbox private messages) |
| T11 | FR-11 | Owner replies; sender opens their private notes | Reply visible only to sender | PASS (owner reply visible to sender) |
| T12 | FR-12 | Owner hides and restores a public note | Public feed follows moderation | PASS (hide/restore public post) |
| T13 | FR-13 | Open privacy page | Data-use notice visible | PASS (privacy EN/RU/KK page) |
| T14 | NFR-01 | Test 390px / 1440px viewports | No horizontal scrolling, accessible actions | PASS (no horizontal scroll at 390, 768, 1024 and 1440 px in EN/RU/KK) |
| T15 | NFR-02, NFR-03 | Keyboard Tab/Enter/Escape and labels | Proper focus and operable controls | PASS (keyboard focus and Escape dialog) |
| T16 | NFR-05 | Try empty CSRF and anonymous inbox | HTTP 403/401 | PASS (protected API and CSRF) |
| T17 | NFR-06 | Check dev tools load/network timing | Loads reasonably on free host | PASS (assets available, HTTP 200; no formal load-time SLA) |
| T18 | NFR-08 | Chrome, Firefox, mobile browser | Same main functionality | PASS (Chromium responsive; Firefox smoke test) |
| T19 | NFR-09 | HTTPS + direct inc/config.php request | Public HTTPS and credentials unavailable | PASS (HTTPS, protected source files denied) |
| T20 | FR-08 | Form validation: short/long body and cooldown | Invalid input rejected; valid accepted | PASS (input validation and duplicate nickname rejection) |

## Traceability matrix — final recorded outcomes (28 November 2026)

| Requirement | Tests | Observed outcome |
|---|---|---|
| FR-01 | T01 | PASS — public homepage |
| FR-02 | T02 | PASS — education, ICPC, projects and plans |
| FR-03 | T03 | PASS — navigation and mobile menu |
| FR-04 | T04 | PASS — EN/RU/KK switching and localized UI |
| FR-05 | T05 | PASS — simulated C++ IDE |
| FR-06 | T06, T20 | PASS — registration and invalid/duplicate input |
| FR-07 | T07, T16 | PASS — login and unauthorized access checks |
| FR-08 | T08, T20 | PASS — public guestbook and validation |
| FR-09 | T09 | PASS — private-message visibility |
| FR-10 | T10 | PASS — owner inbox access |
| FR-11 | T11 | PASS — owner replies |
| FR-12 | T12 | PASS — public-post moderation |
| FR-13 | T13 | PASS — privacy page in all languages |
| NFR-01 | T14 | PASS — responsive at 390/768/1024/1440px |
| NFR-02 | T03, T15 | PASS — navigation and labeled controls |
| NFR-03 | T15 | PASS — tested focus behavior |
| NFR-04 | T09, T10 | PASS — private/public separation |
| NFR-05 | T07, T16, T19 | PASS — CSRF, auth, protected files |
| NFR-06 | T17 | PASS for asset availability only; formal load-time SLA not measured |
| NFR-07 | Static suite | PASS — separated PHP/JS/CSS and translations |
| NFR-08 | T18 | PASS — Chromium and headless Firefox checks |
| NFR-09 | T19 | PASS — HTTPS and protected resources on InfinityFree |

The local source suite and the subsequently recorded hosted application tests are distinct forms of evidence. The deployed website was inspected in browsers and through its API. The independent peer's qualitative feedback is recorded in `tests/TEST_RESULTS.md`.
