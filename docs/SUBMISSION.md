# Submission package for TSIS #01

The editable engineering report is in Google Docs: https://docs.google.com/document/d/1YEtIIBPAt2inzr6olRUZ5GiP4aTFFE4KvWXv2iNXDO8/edit

The public site is live at https://lev1106.infinityfree.me/ with all mandatory languages and a mobile layout.

The attached source archive includes meaningful Git history, requirements, design/UML source, privacy assessment, tested implementation, and test results. The standalone `04_Demo.txt` contains the final Git code-revision SHA, public URL and scope limitations.

The standalone `03_AI_Evidence.pdf` contains six prompt/response exchanges and individual evaluations. It is submitted separately from the source repository, as required.

The complete teacher slide deck confirms the names `01_Report.pdf`, `02_Source`, `03_AI_Evidence.pdf`, `04_Demo.txt`, and `05_presentation.pptx`. The report is exported from the editable Google Docs source and finalized in `01_Report.pdf` with current release evidence.


## Instructor checklist / final release

Required submission files: `01_Report.pdf` (PDF export of the editable Google Docs report), `02_Source` (ZIP archive of the complete Git repository and editable Mermaid diagrams, with README/AGENTS), `03_AI_Evidence.pdf` (six complete exchanges and evaluations), `04_Demo.txt` (HTTPS URL, final commit and limitations), and `05_presentation.pptx` (development history, features, challenges and report summary). The five teacher supervision checkpoints are represented by requirements, design, prototype, quality evidence and launch documentation. A manual visitor report from one independent peer is recorded anonymously in `tests/TEST_RESULTS.md`.

## Launch and limitations

Site: https://lev1106.infinityfree.me/ (InfinityFree free hosting). Initial launch: 28 November 2026; final hosted verification: 3 December 2026. Known limits: free hosting quotas, no automated recovery/email verification or push notifications, moderated public posts and simulated C++ execution. Ten actual live screenshots appear in evidence/ and Appendix A of 01_Report.pdf. The release tag is tsis01-final-20261204-l10n; live JavaScript version is 543de69bddba. See tests/FINAL_RELEASE_CHECKS.md and 04_Demo.txt for verification and the archive commit.

## Student reflection (496 words)

The project began with a straightforward goal: make a personal website where anyone could learn about my education, programming interests, achievements and plans. I wanted recruiters, teachers and fellow students to be able to understand my background without creating an account. I also wanted the site to feel personal rather than look like a generic résumé. The three required languages made consistency an important part of the design from the beginning.

My first requirements included an overview of my studies at KBTU, a selection of projects, ICPC achievements, future work in machine learning and a way to contact me. During planning, I added an optional registration system so visitors could send either a public guestbook message or a private note. I kept reading unrestricted. I also added a playful C++ interface, but made its limits clear: it simulates a development environment and does not execute arbitrary C++ code.

The technical plan changed because the assignment required InfinityFree hosting. Instead of separating frontend and backend across two providers, I used PHP, MySQL, JavaScript and CSS on the same host. This simplified deployment, reduced dependencies and made it possible to keep everything within the free hosting requirement. The compromise was relying on a resource-limited hosting environment with no built-in email verification or automatic password recovery.

AI assistance was useful for producing an initial implementation, planning the database and API, checking language consistency and reviewing code. I supplied project requirements and specific files or failures rather than only short generic prompts. I also needed to challenge the results. Earlier completion assessments were too optimistic: the website had working features, but its submitted source archive was not synchronized with the deployed version, several labels were untranslated and the education section lacked enough detail. I corrected those points by providing my actual programme and completed-subject list.

Testing uncovered a concrete responsive-layout defect. At one point, the published website was wider than a 768-pixel tablet viewport. CSS corrections were uploaded through the InfinityFree File Manager and checked again at mobile, tablet and desktop widths. A long Kazakh headline exposed another narrow-screen issue, which was corrected in the final styling pass. I also checked navigation, language switching, protected routes, messaging, moderation, the privacy page and expected error responses. A second person independently used the website and reported that everything they tried worked. I did not collect their private details for the report.

The main result is a published multilingual portfolio with original content, a real contact workflow and documented engineering decisions. The remaining limitations are the free host's quotas, an owner-managed moderation process, the absence of automated account recovery or push notifications, and the deliberately simulated C++ editor. A sensible next improvement would be a more convenient account recovery and notification system, introduced only with appropriate security and privacy safeguards. Overall, the project taught me to compare AI-generated claims against the running website, keep source and deployment versions aligned, and treat testing evidence as part of the software product rather than an afterthought.

## Original AI interaction and first usable output

The initial requirements and implementation prompts and full visible assistant responses of 27 November 2026 are reproduced in 03_AI_Evidence.pdf from the original conversation. The first delivered project was described as a seven-commit archive; the corresponding retained seven-commit source tree is available under Git tag `tsis01-first-usable` (c2c503949f9d1ba25558fd2df7dd73f7a2f42d43). Open site/preview.html at that revision to inspect the first version. The Git archive and private remote preserve this historical version.

Repository: https://github.com/Lev1106/tsis01-personal-portfolio

Final localization release (4 December 2026): the hosted metadata, API feedback and privacy navigation support the three required languages. The complete local suite passed 50/50 checks; the public browser passed 16 layout checks. Release tag: tsis01-final-20261204-l10n.
