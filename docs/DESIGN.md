# Design, Architecture and Trade-offs (Task #03)

## Sitemap

```mermaid
flowchart TD
  Home["Portfolio / Homepage"] --> About["About & Education"]
  Home --> Projects["Projects"]
  Home --> Journey["Achievements & Future"]
  Home --> Guestbook["Guestbook / Contact"]
  Home --> Privacy["Privacy Notice"]
  Home --> IDE["C++ IDE Mode"]
  Guestbook --> Auth["Login / Register"]
  Auth --> Public["Publish a Public Note"]
  Auth --> Private["Send Private Message"]
  Auth --> Space["My Private Messages"]
  Auth --> Admin["Owner Inbox / Moderation"]
```

## Low-fidelity wireframes

Desktop (target 1440px):

```text
┌─────────────────────────────────────────────────────────────────────┐
│ L. Lev Beloussov   About  Education  Work  Journey  Guestbook   [EN] [Sign in]│
├─────────────────────────────────────────────────────────────────────┤
│  Tag | Big heading             ╭──────────────────────────╮         │
│  introduction text             │ Abstract visual / card  │         │
│  [Explore] [Contact]           ╰──────────────────────────╯         │
├─────────────────────────────────────────────────────────────────────┤
│ TOPICS / INTERESTS MARQUEE                                          │
├─────────────────────────────────────────────────────────────────────┤
│ About                     │ Quick facts                             │
├─────────────────────────────────────────────────────────────────────┤
│ Work: main featured project [wide] / two further projects         │
├─────────────────────────────────────────────────────────────────────┤
│ Milestones                │ Event timeline                          │
├─────────────────────────────────────────────────────────────────────┤
│ Message me / Leave note  │ Recent public guestbook notes            │
└─────────────────────────────────────────────────────────────────────┘
```

Mobile (target 390px):

```text
┌──────────────────────────┐
│ L.      [KZ/RU/EN/C++] ☰│
├──────────────────────────┤
│ INTRO / BIG HEADING      │
│ Explanation              │
│ [Explore] [Contact]      │
│ Visual                   │
├──────────────────────────┤
│ About + Education        │
│ Quick facts              │
├──────────────────────────┤
│ Project 1                │
│ Project 2                │
│ Project 3                │
├──────────────────────────┤
│ Timeline (stacked)       │
├──────────────────────────┤
│ Write to author          │
│ Guestbook posts          │
└──────────────────────────┘
```

## Architecture

- `index.php`: anonymous, semantic static portfolio and modal shell.
- `assets/app.js`: language dictionaries, C++ IDE state, forms and same-origin API requests.
- `assets/style.css`: design tokens, editorial layout, code-editor theme, responsive rules.
- `api.php`: session/registration/login/message endpoints; no anonymous access to private data.
- `inc/core.php`: PDO, CSRF, session and validation helpers.
- `inc/schema.sql`: users and messages with relationship and indexes.
- `privacy.php`: data-use notice.

### Navigation / language switching

Normal content is a single page with anchored sections. Responsive mobile navigation becomes a toggle menu. Language selection changes static text nodes via dictionaries, sets `<html lang>`, and stores the last selection in browser localStorage. C++ is a custom view using an English-coded IDE with five virtual files and terminal commands. It is not claimed to be a full natural language.

### Storage

MySQL stores users, password hashes, message visibility and replies. PHP session cookies identify users. localStorage stores only the language preference. Guestbook displays only approved public fields (`nickname`, `body`, `created_at`). Private inbox queries require server authorization.

## Decision 1: PHP/MySQL instead of React + Render/Vercel

**Benefit:** InfinityFree's free hosting supports it natively, with no external backend and fewer deployment dependencies.
**Trade-off:** Full-page PHP environment has fewer modern backend developer conveniences; SQL is required and host quotas apply.

## Decision 2: Single public document and client translation dictionaries

**Benefit:** No page duplication across three languages; updates can be consistent and instant.
**Trade-off:** JavaScript is required for dynamic translation, and every new string must be kept in sync. Live translation review remains essential.

## Decision 3: Public guestbook + authenticated private messages

**Benefit:** Anyone can read the portfolio, and the site demonstrates server authorization and messaging functionality.
**Trade-off:** More data is stored and requires moderation, rate limits, privacy disclosures and database backup.

## Decision 4: Use original artwork and an approved portrait

**Benefit:** Original CSS artwork, local SVG and the approved owner portrait avoid unnecessary third-party image dependencies.
**Trade-off:** The layout and image dimensions require responsive verification; the portrait is an owner-approved asset.

## Reuse and licenses

No component library was reused. Optional font assets are fetched from Google Fonts (`DM Sans`, `DM Mono`, `Manrope`; SIL Open Font License). System fallbacks exist. Original site SVG and CSS illustration are part of this project. User-contributed content must not be republished outside the guestbook without permission.

Editable Mermaid sources are in `sequence.mmd` and `components.mmd`.
