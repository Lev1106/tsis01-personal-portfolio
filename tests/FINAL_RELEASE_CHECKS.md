# Final release verification — 3 December 2026

Public HTTPS: https://lev1106.infinityfree.me/

- The public HTML, JavaScript, stylesheet, favicon and portrait were retrieved from the running release and archived. JavaScript SHA-256 begins `2dc3ab657c04`; CSS begins `2da82479afdb`. The static PHP index is reconstructed from its published HTML with the original PHP comment retained. Server-side PHP/schema are carried over from the previous Git archive; the protected hosting configuration is excluded.
- Chromium: EN, RU, KK, C++ checked at 390, 768, 1024, 1440 px; all 16 document-width checks passed. No broken images, failed requests, HTTP errors or JavaScript page errors in the public smoke run.
- RU/KK/EN to C++: English account UI, HTML language `en`, vertical line-number display (`white-space: pre`). Lyceum No. 165 appeared in the education section for EN, RU and KK.
- Session API returned HTTP 200, a valid CSRF token and a signed-out session. Administrator role verified. Two existing public notes hidden using moderation. A demo visitor registered, posted a public note, sent a private message, received an administrator reply and saw it in My Messages. The private message was absent from the public guestbook; the administrator inbox control was absent from the ordinary visitor dashboard. An additional public demo note was posted by the owner.
- The screenshots are authentic captures of the live site. Only demonstration private messages are reproduced.
- Earlier PHP syntax, PHP input validation and static architecture results remain documented in TEST_RESULTS.md; the final run below repeats the JavaScript and added regression checks.

```text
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
```
