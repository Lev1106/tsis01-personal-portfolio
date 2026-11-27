# Submission Package — What the photographed slides actually show

**Visible, explicit filenames:**

- `03_AI_Evidence.pdf`: exact prompts and complete AI responses from at least 6 meaningful exchanges, plus your evaluation.
- `04_Demo.txt`: public HTTPS URL, final commit identifier, testing credentials only if the site requires authentication, and known limitations. Do not submit personal/hosting/email/repository passwords.

**Not visible in photos:** exact filenames and contents of `01_...` and `02_...`, complete rubrics and any continuation slides that may exist. These are NOT invented here.

## Ready components

- `docs/REQUIREMENTS.md`: project scope, audience/goals, >=8 FR and >=6 NFR, Agile plan.
- `docs/PRIVACY_ETHICS.md`: content inventory, data classification, ethics risk assessment.
- `docs/DESIGN.md` + `docs/sequence.mmd` + `docs/components.mmd`: sitemap, desktop/mobile wireframes, editable Mermaid diagrams, architecture, decisions and licenses.
- `site/`: complete application source; commit history should be versioned.
- `docs/TEST_PLAN.md` + `tests/TEST_RESULTS.md`: test plan and actual statuses, with pending deployment checks clearly labeled.
- `evidence/03_AI_Evidence_DRAFT.md`: prompts and notes for producing honest AI evidence.

## Must still be done by the owner on the deployed service

1. Confirm exact personal details, translations and school information, and approve them for public posting.
2. Create the InfinityFree site/database and install the application.
3. Test actual database-backed features and browser compatibility; attach real screenshots/results.
4. Export at least 6 **complete, real** AI prompt/response exchanges. Do not fabricate.
5. Generate `03_AI_Evidence.pdf` from actual exchanges, including evaluation.
6. Fill `04_Demo.txt` with the real public HTTPS URL and final git commit identifier, plus limitations.
7. Confirm official names/format for the missing 01/02 files from teacher slides or instructor.

## Sample 04_Demo.txt (placeholder only)

```text
Public HTTPS URL: [TO FILL AFTER INFINITYFREE DEPLOYMENT]
Final commit identifier: [TO FILL FROM git rev-parse HEAD AFTER ALL CHANGES]
Test credentials: Not needed to view the public site. Use a fresh teacher-test account only if you intentionally provide one; NEVER include owner login.
Known limitations: No automated password reset; no Telegram push; owner must moderate public posts; InfinityFree quotas; C++ mode is a joke/editor visualization, not a C++ compiler.
```
