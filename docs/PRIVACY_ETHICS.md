# Content inventory, ethics and privacy (Task #02)

## Inventory by language
| Content | English | Russian | Kazakh | Source / owner |
|---|---|---|---|---|
| Biography and interests | ✓ | ✓ | ✓ | Author-provided information |
| KBTU education and career plans | ✓ | ✓ | ✓ | Author-provided information |
| ICPC competition results | ✓ | ✓ | ✓ | Author-provided information; verify before public launch |
| Experimental ML project | ✓ | ✓ | ✓ | Author-provided project summary; no claim of deployed accuracy |
| Learning interface work | ✓ | ✓ | ✓ | Generalized description; no proprietary materials |
| Icons and illustration | Language neutral | Language neutral | Language neutral | Original CSS + SVG; generic characters |
| Visitor messages | As submitted | As submitted | As submitted | Guestbook poster owns text; displayed only on intended visibility |

Previous high school: omitted by design until the owner confirms the exact name and consents to publication; the portfolio refers to the educational path without inventing a school.

## Personal information categories
- **Public:** name (Lev Beloussov), KBTU affiliation, broad CS interests, programming achievements voluntarily selected by owner, city (Almaty), hobbies and professional direction.
- **Private:** registered visitors' first and last names, password hashes, private messages, replies, account session identifiers.
- **Omitted:** government/study identifiers, phone, home address, grades, identity documents, private photos, unverified claims and third-party personal data.

## Risk assessment
| Risk | Possible harm | Mitigation |
|---|---|---|
| Oversharing | Identity/privacy exposure | Minimize published fields; forbid secrets in guestbook |
| Copyright | Unauthorized images/code | CSS/SVG original, licensed fonts, document external sources |
| False claims | Misleading visitors | Do not fabricate credentials, metrics, research papers or achievements |
| AI bias / mistranslation | Unfair or wrong description | Review all RU/KK/EN translations with owner before launch |
| Account security | Account takeover, data leak | Password hashing, prepared SQL, CSRF, session security and authorization |
| Harassment/spam | Offensive public posts | Authenticated posting, rate limit, moderation |

## How to contact without publishing phone/email
Visitors can send a private message after creating a website account. Only the owner receives it in his private dashboard. A separate contact option should be added for users who cannot sign up (particularly deletion requests), using a public professional account the owner approves. No telephone number or private email is invented.

## Limitations of compliance
This student demonstration does not provide automated account deletion, password reset, or email verification. The owner must maintain storage and deletion procedures. It is not E2EE. Do not use for confidential communication.
