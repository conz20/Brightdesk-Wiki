# Customer guide evidence register

**Internal maintainer document — never publish.** The public-site allowlist must continue to exclude `docs/development/`.

**Review date:** 13 November 2026

## Current customer-facing status

- The Suite getting-started guide is `Source-confirmed`; its source and tests support the documented navigation, but a full end-to-end walkthrough is still outstanding.
- All ten product guides remain `Needs review`. Source inspection is not a substitute for running each workflow in a current installed desktop build.
- No product guide may be changed to `Verified` based only on README text, design artwork, source code or a successful automated build.
- Do not add a screenshot unless it is captured from the actual running product and its version/platform are recorded.

## Product guide source map

| Customer guide | Primary source checked on `main` | Supporting source |
| --- | --- | --- |
| Pages | [Brightdesk-Pages `src/index.html`](https://github.com/conz20/Brightdesk-Pages/blob/main/src/index.html) | [Brightdesk-Pages `src/app.js`](https://github.com/conz20/Brightdesk-Pages/blob/main/src/app.js) |
| Sheets | [Brightdesk-Sheets `src/index.html`](https://github.com/conz20/Brightdesk-Sheets/blob/main/src/index.html) | [Brightdesk-Sheets `src/app.js`](https://github.com/conz20/Brightdesk-Sheets/blob/main/src/app.js) |
| Decks | [Brightdesk-Decks `src/index.html`](https://github.com/conz20/Brightdesk-Decks/blob/main/src/index.html) | [Brightdesk-Decks `src/app.js`](https://github.com/conz20/Brightdesk-Decks/blob/main/src/app.js) |
| Notes | [Brightdesk-Notes `src/index.html`](https://github.com/conz20/Brightdesk-Notes/blob/main/src/index.html) | [Brightdesk-Notes `src/app.js`](https://github.com/conz20/Brightdesk-Notes/blob/main/src/app.js) |
| Database | [Brightdesk-Database `src/index.html`](https://github.com/conz20/Brightdesk-Database/blob/main/src/index.html) | [Database feature specification](https://github.com/conz20/Brightdesk-Database/blob/main/docs/apps/DATABASE-SPEC.md) |
| Forms | [Brightdesk-Forms `src/index.html`](https://github.com/conz20/Brightdesk-Forms/blob/main/src/index.html) | [Forms feature specification](https://github.com/conz20/Brightdesk-Forms/blob/main/docs/apps/FORMS-SPEC.md) |
| Lists | [Brightdesk-Lists `src/index.html`](https://github.com/conz20/Brightdesk-Lists/blob/main/src/index.html) | [Lists feature module](https://github.com/conz20/Brightdesk-Lists/blob/main/src/lists-service.js) |
| Planner | [Brightdesk-Planner `src/index.html`](https://github.com/conz20/Brightdesk-Planner/blob/main/src/index.html) | [Planner feature module](https://github.com/conz20/Brightdesk-Planner/blob/main/src/planner-workspace.js) |
| To Do | [Brightdesk-To-Do `src/index.html`](https://github.com/conz20/Brightdesk-To-Do/blob/main/src/index.html) | [To Do feature module](https://github.com/conz20/Brightdesk-To-Do/blob/main/src/todo-service.js) |
| Workspace | [Brightdesk-Workspace `src/index.html`](https://github.com/conz20/Brightdesk-Workspace/blob/main/src/index.html) | [Workspace feature module](https://github.com/conz20/Brightdesk-Workspace/blob/main/src/workspace-editor.js) and [Workspace specification](https://github.com/conz20/Brightdesk-Workspace/blob/main/docs/apps/WORKSPACE-SPEC.md) |

## Source conflict to keep visible

The Workspace repository's current README, committed `src/index.html`, `src/workspace-editor.js` and `docs/apps/WORKSPACE-SPEC.md` describe an implemented local desktop workflow. Its older `docs/DESIGN_BRIEF.md` still says **Scaffold only** and claims there is no runnable source. That statement conflicts with the newer source and README. Treat the design-brief status as stale; do not repeat it in customer help. The customer guide still remains `Needs review` until the running desktop workflow is tested.

## Required walkthrough before a guide is promoted

1. Record the product version, operating system and exact build/commit tested.
2. Launch the product from its supported entry point and confirm the screen labels match the guide.
3. Complete every documented create/edit/organise/export workflow that is claimed by the guide.
4. Close and reopen the product; confirm local work is retained where the guide says it is saved locally.
5. Test destructive actions only with disposable test data and confirm the warning/confirmation behaves as documented.
6. Confirm all stated unavailable/planned boundaries still match the product scope.
7. Capture genuine screenshots only from the running build, then review them for real data, private paths and unintended personal information.
8. Update the guide status only after the evidence is recorded. If any step differs, fix the customer instructions first and leave the guide `Needs review`.

## Release boundary

This register is maintainer-only. The public-output allowlist is 43 HTML pages, 44 local assets and one `_headers` policy file (88 files total). This includes the Help homepage, Everyday Help, the simple guides, Suite guide, shared topic guides, ten product guides, the Decks slide-show guide and Technical Documentation. Do not publish repository source links, build notes, this register or other maintainer documents.


## Source review update — 13 November 2026

This was a read-only source review against each product repository's current `main` branch. It checks whether the guide's documented controls and data rules are represented in code. It is **not** a desktop walkthrough and does not promote any guide to `Verified`.

| Guide | Source behaviours confirmed |
| --- | --- |
| Pages | Page layout supports A4, US Letter and US Legal, portrait/landscape, and Normal/Narrow/Moderate/Wide margins. The editor source includes the PDF export action described by the guide. |
| Sheets | The formula engine parses cell references and ranges, arithmetic, and the six named functions listed in the guide: SUM, AVERAGE, MIN, MAX, COUNT and COUNTA. |
| Decks | The editor source contains the New slide, Duplicate, Delete, Title slide and Text slide controls; Lavender, Midnight and Paper themes; and the Slide Show action for the current slide. |
| Notes | The editor source confirms Date, Divider and Checklist item insertion, Export note and a confirmation prompt before Clear note. |
| Database | The workspace uses device-local storage and provides record search/sort and CSV export. The service protects the final table and the system ID field. |
| Forms | The workspace supports Questions, Preview and Responses. Deleting a question removes that question's answer from each saved response; the guide's warning is accurate. |
| Lists | The service confirms the five starting columns (Title, Status, Priority, Due date and Notes) and custom Text, Date and Choice columns. |
| Planner | The service prevents deleting the final bucket. Deleting another bucket moves its tasks to a remaining bucket. The task card editor exposes title editing separately from the progress selector, as the guide states. |
| To Do | The task service confirms due dates, Low/Normal/High priority, completion state and the Planned view's due-date filter. |
| Workspace | The service protects the final page and final workspace. Page search checks titles and block content, and checklist items have their own completion state. |

### Source snapshot identifiers

The following blob SHAs identify the key modules inspected for this review. They are source references, not release/build identifiers.

| Product | File on `main` | Blob SHA |
| --- | --- | --- |
| Pages | `src/page-layout.js` | `9777090bbbd01fee1b2789c703619dc8faa87859` |
| Pages | `src/app.js` | `f499a20e8bf1283e67f50f73c6aeda5fb52a0c3b` |
| Sheets | `src/formula.js` | `4b75569239c9834308f77815392b98d7371ea459` |
| Decks | `src/app.js` | `7c24d368e62761aad95dd672bfe3529018fa9ae4` |
| Notes | `src/app.js` | `08e3c08967e7fe24ee268cd8c0e4f237c40d6c68` |
| Database | `src/database-service.js` | `1eefab8c225cf6e4eae426305ee0378838681e41` |
| Forms | `src/forms-service.js` | `d925764977a79ec6b7d79af5e1a0d6e08ab9d8e4` |
| Lists | `src/lists-service.js` | `ae3aebadd3194af4846c80fe58a2f1c98c88c57f` |
| Planner | `src/planner-service.js` | `6b05218a71f0f0d63beebdf20decae5ea112f7fc` |
| To Do | `src/todo-service.js` | `34e048b651dfdd50cb8b3292c660e1dbd57fe7f8` |
| Workspace | `src/workspace-service.js` | `a5a73ac3b727064f43fde0a14320fe2f594a5ba7` |

**Outcome:** the inspected source supports the behaviours above. All ten guides remain `Needs review` until the documented workflows are run in current installed desktop builds. No screenshots, publication, Pages configuration, PR approval or merge were performed.

## Source snapshot recheck — 14 November 2026

The source files listed in the 13 November snapshot table were fetched again from the current `main` branch of each owning product repository on 14 November 2026. All eleven file blob SHAs still match the recorded values exactly:

| Product | File checked | Current blob SHA | Result |
| --- | --- | --- | --- |
| Pages | `src/page-layout.js` | `9777090bbbd01fee1b2789c703619dc8faa87859` | Unchanged |
| Pages | `src/app.js` | `f499a20e8bf1283e67f50f73c6aeda5fb52a0c3b` | Unchanged |
| Sheets | `src/formula.js` | `4b75569239c9834308f77815392b98d7371ea459` | Unchanged |
| Decks | `src/app.js` | `7c24d368e62761aad95dd672bfe3529018fa9ae4` | Unchanged |
| Notes | `src/app.js` | `08e3c08967e7fe24ee268cd8c0e4f237c40d6c68` | Unchanged |
| Database | `src/database-service.js` | `1eefab8c225cf6e4eae426305ee0378838681e41` | Unchanged |
| Forms | `src/forms-service.js` | `d925764977a79ec6b7d79af5e1a0d6e08ab9d8e4` | Unchanged |
| Lists | `src/lists-service.js` | `ae3aebadd3194af4846c80fe58a2f1c98c88c57` | Unchanged |
| Planner | `src/planner-service.js` | `6b05218a71f0f0d63beebdf20decae5ea112f7fc` | Unchanged |
| To Do | `src/todo-service.js` | `34e048b651dfdd50cb8b3292c660e1dbd57fe7f8` | Unchanged |
| Workspace | `src/workspace-service.js` | `a5a73ac3b727064f43fde0a14320fe2f594a5ba7` | Unchanged |

This confirms that the source snapshot identifiers remain current. It does not add new workflow verification, build evidence or screenshots. All ten guides remain **Needs review** until the required running-desktop walkthroughs are complete.


## Public-output boundary recheck — 15 November 2026

The current PR #6 branch expands the customer site from the earlier 12-page structure to the exact 31-page / 24-local-asset / one-headers-file allowlist (56 files total). The source allowlist and regression fixture were updated for this draft. This is a draft branch boundary only: it is not evidence that the current-head build or generated-output audit has passed. Keep this register private and retain all ten product guides as **Needs review** until their running-desktop walkthroughs are completed.

## Product-guide structure audit — 15 November 2026

A source-level structure check was completed across all ten current customer product guides on the review branch: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.

| Structure check | Result across ten guides |
| --- | --- |
| Product icon SVG | Present in all ten guides |
| Workflow diagram SVG | Present in all ten guides |
| Diagram clearly labelled as illustrative, not a product screenshot | Present in all ten guides |
| On-page contents navigation | Present in all ten guides |
| Overview, Getting started and Workflows sections | Present in all ten guides |
| Troubleshooting and common questions | Present in all ten guides |
| Current feature boundaries | Present in all ten guides |
| Guide status remains Needs review | Present in all ten guides |
| Matching technical reference link | Present in all ten guides |
| Return link to Brightdesk Help | Present in all ten guides |

**Outcome:** the ten product pages have a consistent baseline structure. This does not verify anchor-target correctness in a rendered Jekyll build, visual hierarchy, responsive behaviour, alt-text quality beyond the source markup, or any product workflow. It is not a desktop walkthrough and does not promote a guide to Verified. Keep all ten guides at **Needs review** until the build checks run and their documented workflows are completed in current installed Windows, macOS and Linux builds where claimed.

## Simple guides and product pictures — 20 December 2026

**Simple guides.** The ten guides in `docs/simple/` were written from tasks carried out by clicking and typing in each product. The products ran from `main` source, version 0.1.0, on Linux. Windows, macOS and installed copies were not tested, so this is not the full walkthrough above. All ten full guides stay at **Needs review**.

**Notes.** After naming a new page, the first click on another page did not open it; the second did. The simple guide mentions this.

**Full guides that no longer match the product.** Forms, Lists, Planner, Database, Workspace and Sheets name controls that have since changed. They need rewriting.

**Product pictures.** The twenty files in `docs/assets/images/windows/` are exact copies of the light and dark pictures in [Brightdesk-Assets](https://github.com/conz20/Brightdesk-Assets/blob/main/docs/app-screens.md). They show version 0.1.0 running from source on Linux, with made-up content. They are **not** verified screenshots of an installed product. They go beyond the screenshot gate in `assets/screenshots/README.md`, so the owner must approve them before this design is published.

| Product | Source commit | SHA-256 |
| --- | --- | --- |
| Pages | `19b4830fa6a43dba0253417755001c13fdaabee2` | `7f79a5f95501731d25dafd42a4e071891cdfdde6c5b6304249a86b72e2785728` |
| Sheets | `f1dbd3d4ffce40ddb74f9419abdb5d812e6da745` | `f52c0e514a6f667e6770ff6e2dca477bee0bc418a0edb2eb91c83d4db7ec8afe` |
| Decks | `ba4db1250c3b275e128538ada86ee76df8982719` | `dd9dff362c8c0ade4b3dcbb662bdf3e63ad2ebce2e236f459101aa3102cc4651` |
| Notes | `788b5a0ca8689224d387f3bfb1346a94d5e9378d` | `78ceda73b23afcac03ca561ee67ff3a7c813ab2354cf3db8089482bb2133d819` |
| Database | `0fdb1d0adb32771d5f1d2234fba95f282253f0d2` | `98992063a6943f796695cc9cba322fe4de1428820387ca6c9d5fc6faecfc841d` |
| Forms | `283c9245fb349e87c0b56849ac9683403382e3b3` | `a874130d34a7ee0d7ff900eaf5be6ec4b7ec8ab956aecd0151d12ebe6731b8e6` |
| Lists | `bf74239cb73f609f298c164c0f6258ebc88570f0` | `3982df1b8c0de7648d655e550b722c6acba1bc23383a67a51e5eb52ba0a280cb` |
| Planner | `2477a1e61329557d5cb7b560884a54bb75b123db` | `d48905afc82faea27970a6903098d546d9678d2d8baecf1de337f317fe2535b8` |
| To Do | `0a09a35d20d0f696b65af2b79062928797cb39bb` | `021824d16b56ab8f76c23b0d2480aa510709bfc7c113316252050277d80b9987` |
| Workspace | `0fd1dae8484be60cca9e50592fcaaa4ef7adbc1d` | `2e662d7f22b70459dc74c47557e9542533de9e4f32cef594011f8ce802a99590` |
| Pages (dark) | `19b4830fa6a43dba0253417755001c13fdaabee2` | `e874928b786193420f074466ccbc54f62fe9f3c05b7c8e0b041267b671070b09` |
| Sheets (dark) | `be8576b2fa6791fd3908a1daffb5c84efec2630b` | `1cf015ddc763202e393d43cdeb2f78aefd6770594a0f58a07f3e6554eba4d9d7` |
| Decks (dark) | `ba4db1250c3b275e128538ada86ee76df8982719` | `f92d4a2b67900a4c27712aceaba8b398aa02924aaf62fcc00434b547da7323b9` |
| Notes (dark) | `788b5a0ca8689224d387f3bfb1346a94d5e9378d` | `d4573341216eabdc7c9b4eb82f7bf715bc0e3f30f24faa12c28622abc1e8a510` |
| Database (dark) | `0fdb1d0adb32771d5f1d2234fba95f282253f0d2` | `8da5042bcd104f34595e901a1fe5c18027dc09801bcd27e167f3119eb855684d` |
| Forms (dark) | `283c9245fb349e87c0b56849ac9683403382e3b3` | `9fe31d7b7c9887551782313a33e2abd1c541af0e9057c9fbb960050cf1026a15` |
| Lists (dark) | `bf74239cb73f609f298c164c0f6258ebc88570f0` | `3b6577733c4d980e23095b49e1292fce44b5de67b3bbe9133648c0cc374fd081` |
| Planner (dark) | `2477a1e61329557d5cb7b560884a54bb75b123db` | `5863079cdf2bfd3ee2250ca132348a4eae51302dd10e893ce0ef74093dd1bf97` |
| To Do (dark) | `0a09a35d20d0f696b65af2b79062928797cb39bb` | `f080d50a8f0282e9028f4bbeb072d9656f0a99f6321646e1a1b20ecbd12b4612` |
| Workspace (dark) | `0fd1dae8484be60cca9e50592fcaaa4ef7adbc1d` | `5b0c8fe28dbab408bed38c16caca9636181ad1189f976b826e8cee16dc12e097` |
