# Final release verification — 3 December 2026

Public HTTPS: https://lev1106.infinityfree.me/

- The public HTML, JavaScript, stylesheet, favicon and portrait were retrieved from the running release and archived. JavaScript SHA-256 begins `2dc3ab657c04`; CSS begins `2da82479afdb`. The static PHP index is reconstructed from its published HTML with the original PHP comment retained. Server-side PHP/schema are carried over from the previous Git archive; the protected hosting configuration is excluded.
- Chromium: EN, RU, KK, C++ checked at 390, 768, 1024, 1440 px; all 16 document-width checks passed. No broken images, failed requests, HTTP errors or JavaScript page errors in the public smoke run.
- RU/KK/EN to C++: English account UI, HTML language `en`, vertical line-number display (`white-space: pre`). Lyceum No. 165 appeared in the education section for EN, RU and KK.
- Session API returned HTTP 200, a valid CSRF token and a signed-out session. Administrator role verified. Two existing public notes hidden using moderation. A demo visitor registered, posted a public note, sent a private message, received an administrator reply and saw it in My Messages. The private message was absent from the public guestbook; the administrator inbox control was absent from the ordinary visitor dashboard. An additional public demo note was posted by the owner.
- The screenshots are authentic captures of the live site. Only demonstration private messages are reproduced.
- Full local re-verification on 4 December 2026 with PHP 8.5.13 and PDO MySQL: 6/6 PHP syntax, 2/2 JavaScript syntax, 10/10 input validation, 10/10 translation/regression, 19/19 static architecture/privacy. Total 47/47. Complete test output follows.

```text
=== PHP syntax ===
No syntax errors detected in site/index.php
No syntax errors detected in site/api.php
No syntax errors detected in site/inc/core.php
No syntax errors detected in site/inc/config.example.php
No syntax errors detected in site/install.php
No syntax errors detected in site/privacy.php
=== JavaScript syntax ===
=== PHP input-validation checks ===
PASS Nickname accepts valid characters
PASS Nickname rejects markup
PASS Nickname rejects short names
PASS Person name accepts Unicode Cyrillic
PASS Person name accepts Kazakh
PASS Person name rejects HTML characters
PASS Password accepts 12 characters
PASS Password rejects 5 characters
PASS Message accepts 10-800 chars
PASS Message rejects excessively long text
=== Translation and safe rendering checks ===
PASS Three ordinary language dictionaries exist
PASS Russian dictionary covers all English keys
PASS Kazakh dictionary covers all English keys
PASS Each language contains major public and account content
PASS Kazakh text contains real Kazakh letters
PASS C++ mode has 5 source files and terminal command implementation
PASS Live user content rendered with textContent
PASS C++ always uses English dictionary and course names
PASS C++ line numbers preserve newlines
PASS Previous school is localized in EN/RU/KK
=== Static architecture and privacy checks ===
PASS All main navigation anchors exist
PASS Anonymous public content is in server HTML
PASS Semantic navigation landmarks exist
PASS Mobile menu has ARIA state
PASS Language selector contains three required languages plus C++
PASS Mobile responsive breakpoints defined
PASS Reduced motion support exists
PASS No DB secrets in source config
PASS Private directory has deny rule
PASS Guestbook SQL projects nickname only
PASS Private message query checks authenticated user
PASS Admin inbox checks owner role
PASS CSRF check on all POST actions
PASS Registration and login use password hashing/verification
PASS SQL prepared statements are used
PASS Database uses utf8mb4
PASS Local privacy notice exists
PASS Public website does not require account in index
PASS PHP-only server does not leak install secrets in HTML
```
