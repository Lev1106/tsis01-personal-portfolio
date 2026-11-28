# TSIS #01 — Requirements Baseline and Agile Plan

Project: Lev Beloussov personal portfolio | Prepared for KBTU Software Engineering | 27 November 2026

## Purpose
Visitors of any age or background can learn about the author, his interests, engineering capabilities, completed areas of study, programming activities, achievements and future ambitions. Registration is unnecessary for reading and is offered only for interaction.

## Audience and goals
Audience: recruiters, fellow students, teachers, engineers, friends, and anyone curious.
Primary goals: (1) find out who Lev is; (2) explore projects and verifiable achievements; (3) understand future direction; (4) communicate through public or private messages.

## Project scope
**In:** about, KBTU educational programme 6B06102, 21 distinct completed courses (23 entries including repeated PHE108/LAN1199), general secondary-school education without naming the school, ICPC competitions, projects, career plans, three languages, bonus C++ IDE mode, responsiveness, optional registration/login, public guestbook, private inbox, admin replies and moderation.
**Out:** commercial services, payment processing, file uploads, end-to-end encrypted messaging, full social network, real C++ execution, registration requirement for reading, automated password recovery, public phone/address or grade display.

## Constraints
Free InfinityFree hosting and free subdomain, PHP/MySQL, HTTPS, mobile and desktop layouts, Kazakh/Russian/English, no subscriptions, privacy-first content and original design. Authentication is an optional addition requiring actual access control, not a cosmetic form.

## Risks and mitigations
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Mistakes in RU/KK/EN translations | Medium | Medium | Manual review and live testing of all three modes |
| InfinityFree quotas or temporary outages | Medium | Medium | Lightweight site, backups, documented deployment |
| Spam, offensive guestbook posts | Medium | High | Login, cooldown, owner moderation, escaped text |
| Password attacks | Medium | High | Hashing, failed-login lockout, session regeneration, CSRF |
| Private data leaks | Low–medium | High | Restrict message queries, don't show surnames publicly, HTTPS |
| Storage failure or erased database | Medium | High | Export MySQL backups periodically |
| Browser compatibility errors | Medium | Medium | Manual browser/device matrix before submission |
| Lost passwords | Medium | Medium | Document limitation; owner-assisted account recovery only |

## Functional requirements
| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Public overview | An anonymous visitor can open the homepage and read about the author. |
| FR-02 | Education and projects | Content includes KBTU, former education context, interests, work/projects and plans. |
| FR-03 | Page navigation | Menu items scroll to the correct section; mobile menu can open/close. |
| FR-04 | Three-language content | EN, RU, KK switches update text and declared document language without login. |
| FR-05 | C++ novelty mode | Switching to C++ shows code editor, file explorer and interactive terminal; 'back' restores normal view. |
| FR-06 | User registration | A visitor can create an account using nickname, given name, surname and password; duplicate nicknames fail. |
| FR-07 | Login and logout | Valid user can sign in and sign out; protected endpoints reject anonymous requests. |
| FR-08 | Guestbook | Authenticated users can post a public entry; anyone can read it. |
| FR-09 | Private messages | Authenticated users can send private messages, invisible to other visitors. |
| FR-10 | Owner inbox | Owner can view private notes, sender details and unread state. |
| FR-11 | Owner replies | Owner can send a reply that the original sender can see in their private-message view. |
| FR-12 | Moderation | Owner can hide and restore public entries. |
| FR-13 | Privacy notice | A public page explains stored data, visibility and service limitations. |

## Non-functional requirements
| ID | Quality | Acceptance criterion |
|---|---|---|
| NFR-01 | Responsive | No horizontal overflow and usable controls at 390px and 1440px viewport widths. |
| NFR-02 | Usability | Primary content is visible without registration; navigation and forms have labels. |
| NFR-03 | Accessibility | Keyboard focus is visible; semantic sections and button labels; no critical animation for reduced-motion users. |
| NFR-04 | Privacy | No public exposure of registered users' real names or private messages; no grades/address/phone displayed. |
| NFR-05 | Security | Passwords hashed server-side; SQL parameters bound, session cookies HttpOnly/SameSite and secure over HTTPS; CSRF checked. |
| NFR-06 | Performance | Static site loads without heavy UI dependencies; fonts have fallbacks. Live timings to be verified. |
| NFR-07 | Maintainability | Translation dictionaries, CSS, HTML, database helpers, API and docs are separated. |
| NFR-08 | Compatibility | Browser checks on Chrome/Firefox and at least one mobile browser before submission. |
| NFR-09 | Deployment | Public site uses HTTPS on an InfinityFree free subdomain and connected MySQL database. |

## Iteration plan (Agile)
| Iteration | Deliverable | Done when |
|---|---|---|
| I1. Definition | Requirements, ethics review, scope | Requirements and privacy boundaries approved by author |
| I2. Design | Sitemap, wireframes, Mermaid, architecture notes | All screens/features mapped to components |
| I3. Initial AI implementation | First prompt, first usable output, versioned code | Public site renders, code saved and initial evidence captured |
| I4. Interaction | Authentication, guestbook, private messages, administration | Endpoints and UI integrated with real MySQL |
| I5. Localization & polish | EN/RU/KK + C++ special mode, responsive layout | All main content translated and inspected on phone |
| I6. Verification & launch | Tests, review, InfinityFree deployment, submission docs | Live test report, link, commit identifier and evidence packet ready |

The backlog and acceptance criteria above reflect the complete TSIS #01 instructions, including the Given/When/Then user-story requirement.


## User stories and Given/When/Then acceptance criteria

| User story | Priority | Scenario and acceptance criterion | Verification |
|---|---|---|---|
| US-01 / AC-01 — Read the portfolio | Must | **Given** a visitor without an account, **when** they open the HTTPS homepage, **then** the introduction, education, projects and contact routes can be read without signing in. | T01, T02 |
| US-02 / AC-02 — Switch languages | Must | **Given** the public portfolio, **when** the visitor selects Kazakh, Russian or English, **then** the navigation, education, actions, messages and HTML page language update without losing the selected section. | T04 |
| US-03 / AC-03 — Use a phone | Must | **Given** a 390px mobile viewport, **when** the visitor opens the menu and navigates to a section, **then** all controls remain usable and the page has no horizontal scrolling. | T03, T14 |
| US-04 / AC-04 — Create an account | Should | **Given** an unused nickname and valid required fields, **when** the visitor registers and signs in, **then** the server creates a hashed-password account and grants a session; duplicate nicknames are rejected. | T06, T07 |
| US-05 / AC-05 — Send a private note | Should | **Given** an authenticated visitor, **when** they send a private note, **then** it appears to the owner and sender but not in the public guestbook. | T09, T10, T16 |
| US-06 / AC-06 — Post to the guestbook | Should | **Given** an authenticated visitor, **when** they submit a public note, **then** it appears publicly and the owner may hide and restore it. | T08, T12 |
| US-07 / AC-07 — Receive an owner reply | Could | **Given** a private note and an owner reply, **when** the sender views their own messages, **then** they can see the reply but cannot read anyone else's messages. | T11, T16 |
| US-08 / AC-08 — Explore the C++ interface | Could | **Given** the default website, **when** the visitor selects C++ mode, **then** the simulated editor and terminal appear and the Back action returns to the portfolio. | T05 |

## Prioritized product backlog and iterations

| Order | Priority | Item | First iteration | Outcome |
|---|---|---|---|---|
| 1 | Must | Public introduction, authentic education and project content | I1-I3 | Implemented; education details expanded after review |
| 2 | Must | EN/RU/KK, correct page language and mobile navigation | I3-I5 | Implemented; several missed labels corrected in the final pass |
| 3 | Must | Accessibility, privacy notice, safe public presentation | I2-I5 | Implemented and checked |
| 4 | Should | Registration, login, privacy-safe messages and guestbook | I4 | Implemented and integration-tested |
| 5 | Should | Live InfinityFree deployment and test matrix | I6 | Published and tested |
| 6 | Could | Stylized C++ editor/terminal | I5 | Implemented as a deliberately non-compiling demonstration |

**Iteration checkpoints and changes.** The first requirements/design cycles established the public/private boundaries and architecture. The implementation cycle added the PHP/MySQL interaction layer. Review of the live prototype exposed tablet-width overflow, untranslated dynamic strings, and an education section that needed the actual programme and course inventory. The final quality cycle corrected these defects, added curriculum details and repeated tests across languages and viewport widths. Teacher-supervision artefacts correspond to five checkpoints: scope and requirements; design and UML; initial prototype; executed tests and review; deployed demo and reflection. These are the artefacts submitted for supervision, without assuming any unrecorded teacher approval.
