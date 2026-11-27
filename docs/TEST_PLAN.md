# Testing, security and quality (Task #06)

The teacher requires at least **12 executed tests** and a requirements traceability table mapping every acceptance criterion to tests and actual results. We distinguish offline verifications from live browser/database tests. Offline code inspection alone is NOT sufficient to claim full application acceptance.

## Live test cases to execute after deployment

| ID | Requirement | Procedure | Expected result | Actual result |
|---|---|---|---|---|
| T01 | FR-01 | Open site with no account | Homepage visible | Pending live |
| T02 | FR-02 | Inspect education, work and timeline | Truthful content shown | Pending owner approval |
| T03 | FR-03 | Click each anchor/navigation and mobile menu | Correct section reached; menu toggles | Pending live |
| T04 | FR-04 | Switch EN → RU → KK → EN | All copy changes, lang attribute correct, no mojibake | Pending live |
| T05 | FR-05 | Select C++, click files, run `help`, `run`, `contact` | Functional IDE UI and commands | Pending live |
| T06 | FR-06 | Register valid test account then duplicate nickname | Account created; duplicate rejected | Pending live MySQL |
| T07 | FR-07 | Login/logout; try private API logged out | Session works and unauthorized access denied | Pending live MySQL |
| T08 | FR-08 | Publish guestbook post, open anonymous browser | Public note visible | Pending live MySQL |
| T09 | FR-09, NFR-04 | Send private note, view guestbook anonymously | Private note absent from public feed | Pending live MySQL |
| T10 | FR-10 | Open owner inbox | Only owner sees sender details/private notes | Pending live MySQL |
| T11 | FR-11 | Owner replies; sender opens their private notes | Reply visible only to sender | Pending live MySQL |
| T12 | FR-12 | Owner hides and restores a public note | Public feed follows moderation | Pending live MySQL |
| T13 | FR-13 | Open privacy page | Data-use notice visible | Pending live |
| T14 | NFR-01 | Test 390px / 1440px viewports | No horizontal scrolling, accessible actions | Pending browser |
| T15 | NFR-02, NFR-03 | Keyboard Tab/Enter/Escape and labels | Proper focus and operable controls | Pending browser |
| T16 | NFR-05 | Try empty CSRF and anonymous inbox | HTTP 403/401 | Pending live MySQL (local 403 checked) |
| T17 | NFR-06 | Check dev tools load/network timing | Loads reasonably on free host | Pending live |
| T18 | NFR-08 | Chrome, Firefox, mobile browser | Same main functionality | Pending browser |
| T19 | NFR-09 | HTTPS + direct inc/config.php request | Public HTTPS and credentials unavailable | Pending live |
| T20 | FR-08 | Form validation: short/long body and cooldown | Invalid input rejected; valid accepted | Pending live MySQL |

## Traceability matrix

| Requirement | Tests | Status as of local preparation |
|---|---|---|
| FR-01 | T01 | Pending live |
| FR-02 | T02 | Pending owner verification |
| FR-03 | T03 | Pending browser |
| FR-04 | T04 | Translation dictionary parity passed; browser pending |
| FR-05 | T05 | Five files + commands checked; browser pending |
| FR-06 | T06, T20 | Validators passed; MySQL pending |
| FR-07 | T07, T16 | Source checked; MySQL pending |
| FR-08 | T08, T20 | Source checked; MySQL pending |
| FR-09 | T09 | Source authorization checked; live pending |
| FR-10 | T10 | Source authorization checked; live pending |
| FR-11 | T11 | Source reviewed; live pending |
| FR-12 | T12 | Source reviewed; live pending |
| FR-13 | T13 | File/source verified; browser pending |
| NFR-01 | T14 | Breakpoints checked; browser pending |
| NFR-02 | T03, T15 | Landmarks checked; keyboard testing pending |
| NFR-03 | T15 | Labels/reduced-motion source checked; browser pending |
| NFR-04 | T09, T10 | Private data projection checked; live pending |
| NFR-05 | T07, T16, T19 | CSRF/validation/source checks passed; live pending |
| NFR-06 | T17 | Pending live |
| NFR-07 | T02, T04 | Source separation/translation parity checked |
| NFR-08 | T18 | Pending browser |
| NFR-09 | T19 | Pending deployment |

**Important:** Real acceptance requires observed post-deployment results. The local test script checks PHP/JS syntax, validators, translation parity, source-level security and basic page structure, not live database transactions or browser rendering.
