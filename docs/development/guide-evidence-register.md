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

This register is maintainer-only. The public-output allowlist is 54 HTML pages, 309 local assets and one `_headers` policy file (364 files total). This includes the Help homepage, Everyday Help, the simple guides, the example pages, Suite guide, shared topic guides, ten product guides, the Decks slide-show guide and Technical Documentation. Do not publish repository source links, build notes, this register or other maintainer documents.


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

**Full guides.** All ten were rewritten later the same day. See “Full guides rewritten” below.

**Product pictures.** The twenty files in `docs/assets/images/windows/` were retaken on the afternoon of 20 December 2026, because the products had gained new buttons since the first set. They are unedited captures of version 0.1.0 running from source on Linux, with made-up content, and are no longer copies of the pictures in Brightdesk-Assets. They are **not** verified screenshots of an installed product. The owner approved publishing Linux pictures on 20 December 2026.

| Product | Source commit | SHA-256 |
| --- | --- | --- |
| Pages | `1ffb4bc8537005709d10753e865c99a821df93c9` | `aca15b8ab3437f66b4e1a1c0548d632b8bc5f79abda78691e2b310877be16a96` |
| Sheets | `8068ac014e3d4bb882fbf73feff54990ba129e4f` | `3e1ba8e329e2ecdb063d943eb31da21d70d3b1626ac29520aaefe4088335318e` |
| Decks | `b325550c22483bdade744e8589e08d3030bb2f8e` | `f11bbfe309dc86dc777a06538d77f661010d7fa07f0c01a1d3b4b33857eee895` |
| Notes | `454ea94c9fe3387ad0657751b15affdfd39d2641` | `fa82e7cd43e63b37992763ca7618bcb9c8117781cc2e58665e65dd7e29f1e548` |
| Database | `b90895a99ca1fb83d5c3c3bba3430e7343a7fc78` | `c1b6342867766a34af7cba6ede0a0ff3a248e23ad388ec29b4d29c94796cb3ec` |
| Forms | `bf971c4680433fe19c6be291256bf3688ed1cbc2` | `a636845b015c10430c53c462aa2cf9cc386fb2144c127a795f5083ecf8717eaa` |
| Lists | `30268c740f96d43040e2c4380e9a4cdcd3427889` | `94218a0801097cd6085fd452b177449043b32c40dd8a0c1c9182b939e5d68a46` |
| Planner | `99b51801906d9b186922fd948498c6d63563cd28` | `b8317b19cb6392f0011d6f977f60bdc86cab6e9b53a45a984a0917aae61ee249` |
| To Do | `7f0f3a00e9a1bd2437005693b4edc22fefbe7d24` | `a607cded5def868ebdcf464076343779d7f16e3517b23b7d5df78094868a7285` |
| Workspace | `16655a72a44b40c7b9cb61232ad91475fec307e8` | `37456c39b733e00a78c200df1b680c105ae0c397a021f1f9ec7e7814e81375a9` |
| Pages (dark) | `1ffb4bc8537005709d10753e865c99a821df93c9` | `b2ec8032e0baf05cc6ef67cc05ad180b1fa537c7625ff7129728be79cc22d506` |
| Sheets (dark) | `8068ac014e3d4bb882fbf73feff54990ba129e4f` | `a88e58c26a7fb8710e1e3e833cd8302f6bf0c0a3dc97282de4e18844b8c9075b` |
| Decks (dark) | `b325550c22483bdade744e8589e08d3030bb2f8e` | `1054655be7ad1b3be2812e32a0013df2a7b555d6ca7f83bf9d55641cce882331` |
| Notes (dark) | `454ea94c9fe3387ad0657751b15affdfd39d2641` | `b17aa0815231b3917b50c8beb2ac903bb74acc7c7b392255cdc6335aba60a345` |
| Database (dark) | `b90895a99ca1fb83d5c3c3bba3430e7343a7fc78` | `352fe9a61653912b5c49fa3bf15de43fbb4aa6b949662244ea8b4ef765ff0ddb` |
| Forms (dark) | `bf971c4680433fe19c6be291256bf3688ed1cbc2` | `d1cfacb1b6e7c873c4113d49b3dac51e38eea6f303e36b73589c1db85da47e8e` |
| Lists (dark) | `30268c740f96d43040e2c4380e9a4cdcd3427889` | `8f1fe2d6c355672bc753828df84147e2a7ef9a5f522b15bc8c61b3aa657d5388` |
| Planner (dark) | `99b51801906d9b186922fd948498c6d63563cd28` | `de41a5350a5f9642be3da6df9de849aea35c1dccd143f1cf10d18cda093f8d0a` |
| To Do (dark) | `7f0f3a00e9a1bd2437005693b4edc22fefbe7d24` | `fb897cf648e10d428f4c30bb576140003b1d18343efa141c508556ba303abc13` |
| Workspace (dark) | `16655a72a44b40c7b9cb61232ad91475fec307e8` | `879d523a61f81dfa9fb90bbd3de4c493d84036097b05fc8d0e18ba6651a365c0` |

## Worked examples — 20 December 2026

The first 86 examples in `docs/examples/` were carried out from start to finish by a script that clicks and types in each product. The pages were written from the same steps, so a step that did not work could not be published. Each picture is an unedited capture of the product window at 1200 by 780, with made-up content.

The products ran from source, version 0.1.0, on Linux. Windows, macOS and installed copies were not tested. Like the twenty product pictures, these are **not** verified screenshots of an installed product. The owner approved publishing them as Linux pictures on 20 December 2026. All ten full guides stay at **Needs review**.

**Pages needs its typing fix.** From commit `48d09c8` a new, empty Pages document does not accept typing. The Pages examples were carried out with the fix proposed in Brightdesk-Pages pull request 352.

| Product | Source commit |
| --- | --- |
| Pages | `d080b5d` |
| Decks | `a57c0d2` |
| Notes | `9ffb99b` |
| Sheets | `ae4c960` |
| Database | `db459fe` |
| Forms | `d06f72c` |
| Lists | `30268c7` |
| Planner | `e079bd4` |
| To Do | `f026b5f` |
| Workspace | `38003d2` |

| Example picture | SHA-256 |
| --- | --- |
| `pages-1-1.png` | `c5bfedae80155c94a9571e10dc83406448fe7e7013e4c9dada7efecaea14ae83` |
| `pages-2-1.png` | `40dc442da021af95c329d243b40a2f6b45537d61e732ab2fed04329ddc07ff5c` |
| `pages-2-2.png` | `aa3d1b9a66244fd8eff20e176b06cc71dc37a134073b9404f2e1a04230487dbf` |
| `pages-3-1.png` | `4b2db8614de002e5461efdde020449ca98f27763bd23247df159d493e412e902` |
| `pages-4-1.png` | `e84410c09eef3b9b12ec34b5ea8d1a24c0cf6b2237b77d8d305b96b988af445d` |
| `pages-5-1.png` | `5eaede37947befd52cf2431121500ddd6990286e512027b87d09a631f5fe6496` |
| `pages-5-2.png` | `36b7f130c5749d7633e81342b49486c2a5d11812614e1478fdc22251c971206e` |
| `pages-6-1.png` | `893fe9b013fab681491cc66c52a6914535d9e7ef1cb7e044b81a3db6d9d2fffb` |
| `pages-6-2.png` | `bf209baa8aa4032df7d01012fb1bdeafa46980ab43fb592e959129297f71fbfa` |
| `pages-7-1.png` | `fffce5f9d63f5a8aff0ec3861aa3fa0bf9499ebc818e8a98c43a32644764658d` |
| `pages-7-2.png` | `e08ac81561738d3729e0574dd342f0a83c37ef8df443bebd6b5d6d305aac0f18` |
| `pages-8-1.png` | `4c42cff0f7490bb84d61aecc54aa17b22d2387e21af9400fb5ba1ebcf28c5097` |
| `pages-9-1.png` | `4af456c7713a9d939d08212095237ca96db31c5a5de74b806cdf5442ee91ad9e` |
| `decks-1-1.png` | `338f34060cb6f0272958d13df3df05509f9279a7b43369b940a2a7c46871fbcf` |
| `decks-1-2.png` | `3c18f65d08b3f265704b10aa3af04f87334be4c9222579902fa9cbb67dea06a3` |
| `decks-2-1.png` | `641aa3c855ce107b99aef3549e0983f579be3f46baebfacd82c20e70f86b8d70` |
| `decks-3-1.png` | `fff23cb7ae20c95d910f0a4e2f52bc9d087069a630a4cc2687a802732e418412` |
| `decks-3-2.png` | `5dcd44c694deae6a8c2c4e2246ed9f59a7ecc3706028148862144d64db0b84c6` |
| `decks-4-1.png` | `a7f714a2715643229ca1aa44c2a50dd2efccf557d43f09bf02e302978dec70c5` |
| `decks-5-1.png` | `2e58be381cb523383888eee7b7f838fd2797fcef192b6404b0a30f2fcaa4f8e2` |
| `decks-5-2.png` | `ce760f5e643717416e96103f744fc20a454b61a48c31b16d4d5df2f19a62eece` |
| `decks-6-1.png` | `991e2ea43c9becd8709293ff1c332109526aa6ebefcc1bc6d06c3f71b819fa75` |
| `decks-7-1.png` | `9675dbe84113087ba98c498b8286b5e91f9a6c53e8387d2305e0547270bc1e94` |
| `decks-8-1.png` | `a358546e88e1c1883094bc18948c1f61fedac94968ca16c2ff7b9d070058d362` |
| `decks-8-2.png` | `c3031fdfffdc2d41d737480ee49d9e4233ad7cf74d8ea92b8c7b346fb331ad2d` |
| `decks-9-1.png` | `be97c5739ebb8bbc22cf41ddace4bbecc9244707f23ab2ed53174ec7ca63003d` |
| `notes-1-1.png` | `d8b7310423de5dbea080a7dd961c35f252fedccfb6c2492955d5fea7fab3cc4a` |
| `notes-2-1.png` | `926056dc91629807a56ee67c32d0ebb5cd96167a3e5df72464bd6e4fc8113b21` |
| `notes-2-2.png` | `8fccd0dbf1543ef58df0201f90eaa91f94894c215a7d236ed3a690ee8e342b83` |
| `notes-3-1.png` | `0900d6cf98f4bb433c6b96db0e9abaa9765c9a8f9b67b9bb1c7d4dc408909ecd` |
| `notes-4-1.png` | `72cf396d8c47f29882fbf41f8033630c13f30e659e29538f5bc3518a22e0fa35` |
| `notes-5-1.png` | `8367c9334a7f0dadcca07adfecbeecb3d01f3c831da61655976717cc0d0dfe72` |
| `notes-6-1.png` | `99e0eda26749ba0aff1c7264f02fe6c9c8bf76b9d9f309f2d57e1aeec5bbb65a` |
| `notes-6-2.png` | `91f19b4bfd644e0bc56a8223f3778cfde1448697256f31560a21bf6c86f1b41f` |
| `notes-7-1.png` | `01227088c75fe4061502b6a267b35b2966efa646a7153398ca053441a5e01c27` |
| `notes-8-1.png` | `6114ebb110af7cd78c06032d2401441cc87bbad5e2b8aa4d4f8d3e3aec375c13` |
| `sheets-1-1.png` | `49fa471e84e389d386910e4df522e74736a36f1b67df0cb0fb972b5e7792cef5` |
| `sheets-2-1.png` | `ac191aef7fb27e583baec0e5a91842cbc8e4eb0f89a13c6458a119fd40b398bd` |
| `sheets-3-1.png` | `b20391ddb4e7475a2e1f58a4cdb3848a01868fe50dbf8ce04ec95fd9e78a859c` |
| `sheets-3-2.png` | `ec38e0f149512efedd04c8dffa010c868cc8a5592a6f2425c07440181acbd028` |
| `sheets-4-1.png` | `4ab3da140a2e8c3247e95c59ce5df80a584c957c3df7443a04ce18dad2797947` |
| `sheets-4-2.png` | `a3afc662a7705662b3e8aead1bfd23709ceb4656f8dc69f0fe87a9d6c46ee7fd` |
| `sheets-5-1.png` | `4b7375626b171ec5f832865b22875aa0f6bb5ba359d2911485e23c786fbb5aa8` |
| `sheets-6-1.png` | `69935efdbc659646ab06d4200b962ed4c53d2f17eca32ffe9ca23b9b248f3204` |
| `sheets-7-1.png` | `0264ca0274a831daec49f14f76379950f718b8938de5ce2f74f59af518bf4240` |
| `sheets-8-1.png` | `754de3e78715bfa4e63350520739dd802d00f374a3b6458bf13369d7ad2c4838` |
| `sheets-9-1.png` | `a072fc51c9a3d18d6630a575a84d8c2aa485062e410d7724d1c3de855a4318cf` |
| `sheets-9-2.png` | `82103b948345ebd44ed64252f37a70b2f8ab58048712bc5544d20661f1df1b44` |
| `sheets-10-1.png` | `0b57aa7a6b45a3eb8774c1286b10a77d95796954aaeb2865e7f6c683d0558cfe` |
| `database-1-1.png` | `799502086f938a37cbc90ebdba92a4606cb54f5797113328dd61cc975af02f79` |
| `database-2-1.png` | `13ee8de52d846738fe80ea80b2823a11bcc7a305fcf5afc6b5d71710f8d48d96` |
| `database-2-2.png` | `187a32dd96120b9597c933a6ac9340133255dd412369d447f799a61bfb764ee6` |
| `database-3-1.png` | `39caaa2239ef9215cb1510d85485a84efbbdd22a8f5eaa42034586b57a484380` |
| `database-4-1.png` | `c6da217199cb77831037a01b23c1e7c589542c6789d9230aca2565d7294d1e79` |
| `database-5-1.png` | `b20775931f73eda2e9ef98a4ffa1781086d2a167dd7fce5ee528e0fda18eb702` |
| `database-6-1.png` | `cba18bc581b217182897672fd120e6e3c08a5565bdabee382e2f8a319a781e47` |
| `database-7-1.png` | `aa46ede9b4f05f8a4867d8ff9fd3c663a7ba932b794535f6189d3ddf7c3ac043` |
| `database-7-2.png` | `833a017bf219ec83f68383dc8195a07b3442b1151a153b46620f02d67b90939c` |
| `database-7-3.png` | `75a5bbc6f07a42abd0e643e218103fcd283be09bf571ac3bcadedc973e2ce60a` |
| `database-8-1.png` | `a169c05d0e0c224bd6aae583d2040c1a74a5cac0acf275c7f62971f0d393377f` |
| `forms-1-1.png` | `de0c18b0d1d74d0ac468c4da5f8987c7c5de01b87a1f82757ac7394159422576` |
| `forms-2-1.png` | `b1ec93f929a132c395ae2777afc5dc0e8357decf9b1a2a44b5af4c67aee37897` |
| `forms-2-2.png` | `16244e167d05172d26f962cf5bf5637c9483d958a844c65abb16ab903a63f9b0` |
| `forms-3-1.png` | `a2baaa90208813933dca0f7f03bea8c0221167ac268fe7e1131e7ae1d3726087` |
| `forms-4-1.png` | `43e73e0fb1a9b7cc191bfc67fb569f6e00e709791c857aff8b85a47604ac35f9` |
| `forms-5-1.png` | `dd5402c7631d5d71113d5191b04c3608fbc0d75627f28141bac576a95fd76ef2` |
| `forms-6-1.png` | `846410d0c46f6a649d339502b2cef822d869b64bef827dec64bf84d9208d901e` |
| `forms-7-1.png` | `0c21dc9ea23a780cab866b5719b414200d1941415b3263f2ac3469ddca793df2` |
| `forms-8-1.png` | `860613e8ff1b3e0d4389ce84ebddbbc99bf5a2d34cd629ced35e84a50786f943` |
| `lists-1-1.png` | `19f13a177d3b0d844f97a0d5d9423f8d4f4123879e3449dbd3ac5498530c13c3` |
| `lists-2-1.png` | `cbc4e848aceeae5ff417f6eeed10db6b710da2384728dcd71b0a15ea2d5767c7` |
| `lists-2-2.png` | `48f61aceefe24b7313426f7adc09e32b18b1e0d7def9964d676f4e2d92d9abab` |
| `lists-3-1.png` | `9e2c9d01c5b188c08feb7ff79229246b65666dfc7848a07b7398010c6e2ad9fd` |
| `lists-4-1.png` | `f02083f3010c10b317021deb58b07e98536dc08dc2327e49671466471e659cb1` |
| `lists-5-1.png` | `7d41af3b465aa0f442009bb7aaa5341ee580b2fcd270c4edc12ee63ffd8427c6` |
| `lists-6-1.png` | `badc42cd972945370219ee230d6ba62ed050a042427fc42fd622a22eb1c41fe4` |
| `lists-7-1.png` | `e184aa3c8e91c653461786af159c6421fbea417444b06a44ec54a0cf2a61f546` |
| `lists-8-1.png` | `fc313744d164ce66a3e8862e4f1764a8d015c13cc9bbc835cc56d42e72b2ef1b` |
| `planner-1-1.png` | `4eabd4d8bcdc5b7ec624762b5546821e751d11d82b3bf74d65589b5c70a7893e` |
| `planner-2-1.png` | `e8ae185d46347a27dfb0eb8868759c1162865c1ce1d751bcb0862c8f814bf202` |
| `planner-2-2.png` | `7d549b0797ca471287cebe5e5ba6ed4d44765a757b423b3b5c7cd85b9ee7b7e5` |
| `planner-3-1.png` | `d2072dcd07f8432ce543fef9706fb5cbdc22d715920eb590980720ff3ae2d207` |
| `planner-4-1.png` | `a1876a4a5e83cb0265651b4df1619489a13e7b982b680c2954279ffdba31a702` |
| `planner-5-1.png` | `df40eb0688a7bbbd6c93d2086fc3ec0ed6db8a0293393d8b56fcc69d4d896e0a` |
| `planner-6-1.png` | `68332ecc61e84c8585743d9f7c9d1e96651e5fbc4a6ee7b8c52e616d936b8bbe` |
| `planner-7-1.png` | `aec5aa14856d9799ad4e1e463320e5c93c948112264b8b926336b436b2f6afce` |
| `planner-8-1.png` | `6c99beb7a484f5b1508c9134c95e714aa3d943270f52567bae69c994f606da33` |
| `planner-9-1.png` | `6fc4b8097c7375c687155b2711bc3ac27406cdbe8a06691d2fd3c45a411da921` |
| `to-do-1-1.png` | `34f94886479fe84f156ce4d3aa6bb900249fb57ad43b46c80644be2163cd1235` |
| `to-do-2-1.png` | `b38b2fb9f92098a1bd30021064190789512669c02e3ac048adcd019bf77e0c51` |
| `to-do-3-1.png` | `55e121ace25651529ea4812852758604abc2c320c30b04342f3e0791d0485f86` |
| `to-do-4-1.png` | `dd574bbba275035ed6e7153cac3aa55c1f03c5efb9be4a47666e4b267b068575` |
| `to-do-4-2.png` | `06cc0a345cc11fff8698e5b42923e26ea0a4e863c88c8fe505dab15aa11300bb` |
| `to-do-5-1.png` | `cc711a0d701e1bb477e4da5ff7950fac42e4686c02f747320be89c89883c2e40` |
| `to-do-6-1.png` | `3c3bfdccb1e4c297b1de2be486dfd75c6dbc6f03781e542a272c784ccd8d70be` |
| `to-do-7-1.png` | `556080f238fcbcbe534c2f15077b79a86c08b250c067d1a27b69e2711a9bb3a2` |
| `to-do-8-1.png` | `5314d96c627b50412605efc87f1acda58cccc88f0b2fa568acf41332e9007c5d` |
| `to-do-9-1.png` | `b89448d67b9b5add168ad15f460d394287bf41578aa8ec4744844b4598db5bff` |
| `workspace-1-1.png` | `0dd1a8828955d7ebdb7381e88459a849c2191670ee79cd9bf9080341863037a3` |
| `workspace-1-2.png` | `ba693a1868e2a377f5ff49f9471552504dc1c9b016d3be6f3838f764969dbf3f` |
| `workspace-2-1.png` | `89c624c26e6673a2d61e0c30df2f82426e39cdb91abbfbae74dbaac87329da78` |
| `workspace-3-1.png` | `07742a4302041d32dec6bde7d67a869aca43d2a051f79c9e50fceb50fd9d13dc` |
| `workspace-4-1.png` | `dd8e88ae9fd905155d6cd6d2ac5b69373714176568064b724a6e4f10be5fc32a` |
| `workspace-5-1.png` | `05dc7582c68793cd5299c138bd937390e1331faa76fd2ff8fdc2264d6ca1e56f` |
| `workspace-6-1.png` | `5f5dbc0547918d7f066ea5db938c1d8935e8ad2a01dbacb56a7b7cfae3647fc6` |
| `workspace-7-1.png` | `eef9a248bd9cbf38181a17169dcd5db8eca84bcc1e6689771213d3d489edbb9d` |
| `workspace-8-1.png` | `728313f3776aeadfb52a3af4f577e786a35872ce2d05717df963884211146774` |

## Full guides rewritten — 20 December 2026

All ten full guides were out of date. They were rewritten from steps run by script in each product, started from `main` source, version 0.1.0, on Linux. A step either did the action and checked the result, or confirmed that the named control was on screen. Windows, macOS and installed copies were not tested, so all ten stay at **Needs review**. This replaces the earlier source notes for these guides.

| Guide | Commit | Tasks | Steps | Not carried out |
| --- | --- | --- | --- | --- |
| Pages | `1ffb4bc` | 9 | 25 | Print, save or send a copy: the file windows and a real printer |
| Sheets | `870aae7` | 8 | 19 | Open, save and send a copy: the file windows |
| Decks | `3d3eeb2` | 9 | 26 | Look at all your slides: dragging a slide; Save or send a copy: the file windows |
| Notes | `454ea94` | 9 | 22 | Bring in or save a copy: the file windows |
| Database | `0cdf5b7` | 9 | 25 | Link two tables: the link choices; Bring in or save a copy: the file windows |
| Forms | `d2f79fd` | 7 | 19 | None |
| Lists | `30268c7` | 8 | 24 | Bring in a list you already have: the file window |
| Planner | `99b5180` | 7 | 20 | None |
| To Do | `09171ad` | 8 | 21 | Add a date, a reminder or a note: waiting for a reminder; Print or save a copy: the file windows and a real printer |
| Workspace | `16655a7` | 8 | 17 | None |

The ten simple guides were carried out the same way, at the same commits.

**Pages.** A new, empty document does not accept typing at the commit above. The script put the first empty line in, which is what Brightdesk-Pages pull request 352 does, and typed everything after it. The guide tells people about the fault. Remove that note once the product is fixed.

**Notes.** **To Do** boxes could not be ticked. The guide says so.

**Sheets.** On the **Home** tab, the **Insert** menu in the **Cells** group did not open (`ReferenceError: frame is not defined`), and **Delete** failed the same way. Both were tried again at commit `8068ac0` and still failed. The guide gives the keyboard shortcuts. Remove that note once the product is fixed.

The common questions and feature boundaries come from each product's README and source, not from the scripted run.

## Suite pages rewritten — 20 December 2026

The Suite getting-started, install, and languages pages described products as workspaces inside the Suite. The current Suite (`a148bf3`) installs and opens each product as its own program, so the pages were rewritten. Home, Apps, Files, the bell, Language settings and the first-start agreement were opened on Linux from source. **Install**, **Open**, **Update**, **Uninstall**, **Open file** and **Save project** were not carried out, because nothing has been released or installed. Those steps come from the Suite's README and source, and the pages stay at **Source-confirmed**.

## Guide pictures — 20 December 2026

Each picture is a capture of the product window at 1200 by 780 with made-up content. An orange ring was drawn over the control a step names while the picture was taken, and nothing else was changed. These are **not** verified screenshots of an installed product.

| Guide picture | SHA-256 |
| --- | --- |
| `database-1.png` | `531376596021d4247ab81d5b06de5b87d2c4794b19a386ee75ba6e2d867d2bc0` |
| `database-2.png` | `e026426e133cbae17a0cd40588bb1f843c22e4a2715b78e17dd35c5bb8e22dfc` |
| `database-3.png` | `36ea693c9bcaf483d73cc19d9c1b17939a33a4929164dd443c2df75b64348c4d` |
| `database-4.png` | `4a8bc21af28843e83b7aebbee72ac34d716679f85af645d0d3be12dfd0d33b0b` |
| `database-5.png` | `b6807887fa51b04e9acd5b1288291062ddeb720d4f424f36251a96434612e868` |
| `database-6.png` | `85c3dd81aead5a2f8fa21e5b5d66792c797362833a9aede10f6f7d61ad7b561e` |
| `database-7.png` | `18f24af2df89ba91b96c7e0e73ea54fe3277915e529b62d8ea5531ceb318f4ac` |
| `database-8.png` | `65d4df6d556eb9f5b36647610a8dad385636904f06f15f96de45d2bda6c86946` |
| `database-9.png` | `875cc597a898f929b8d4e7d984eb638e63f453a5d21c2972481153cfd7c1e3dd` |
| `decks-1.png` | `338f34060cb6f0272958d13df3df05509f9279a7b43369b940a2a7c46871fbcf` |
| `decks-2.png` | `412bd337a2682e8f48a6927f34d6fb2a5d1ccab3ecaef031b4be16424937d1be` |
| `decks-3.png` | `2fe7b87f97aa4f1a40efe60f75751de05b132460079664ef1b0923002d73a582` |
| `decks-4.png` | `119d1bee6286229442588ad13b5e4e8de25d52a2b5223fe8b41563dd71b90ddd` |
| `decks-5.png` | `a59e1c0d0a73581693617e2ed602dc4d9824f431a460a7f02f4c7b85a51000d6` |
| `decks-6.png` | `6ec646a1df5f06099cec91da359eba51c1dcc5bb64f93dcce684153ef0b43868` |
| `decks-7.png` | `e1cc88cde1c9d3ab6a94db846a4074ac435b2bc84eedd9db0d8b87932e31a76d` |
| `decks-8.png` | `2e1953a01e8af7916a520f0df4339f6521f01e1c7f94758d4b7f739c3ce9f8e4` |
| `decks-9.png` | `58290c1cfddf29f7b8d95ae1b07069f7f4ae6efc2ca5a813f8d2ae6639154fab` |
| `forms-1.png` | `6257aecd79b70b383bf1528791f60cd1023b00a44ce0fd71365ec8b90c3dd2d2` |
| `forms-2.png` | `e6ebef718d16acadd4b348b0445abee84f4e1f59ba3b85c3adc5fd91633b9f9c` |
| `forms-3.png` | `03f6731524b2ce65949ce174464190ded05e4ada42a80eca101052126caeb03f` |
| `forms-4.png` | `fcfcf117fa2a8b18a9ba3cfeea3af08b4facee4c9c68d2d86ba47ad86965d63a` |
| `forms-5.png` | `9d226f76ec902f78548eff9c515b18e15e28c133ed1e595f194f4432bfee24d4` |
| `forms-6.png` | `017a3baaa4b8d87e6f5f0395c38fd3a3b9df56825f7d00b4485a831976520fe3` |
| `forms-7.png` | `611c9db661e59901fc8864e7942aed53878fac07251b67399af1371f37199e15` |
| `lists-1.png` | `117e497e8d3e95caf63f3662967bbf108cf4de54215a0c6cd994577cf25263fe` |
| `lists-2.png` | `606ac4ed1cc311306d4ef2199d2c91121855b35ef785bc5e2bbf94c05ffe212c` |
| `lists-3.png` | `2412cfc97b36ba7084b33305ce6a3645229299edc4761005985fc3cefb7f7cc0` |
| `lists-4.png` | `910498f4b9b0c5d6d907574279df59f72ce682322eedf3cea8242b4b57922750` |
| `lists-5.png` | `a9f3dae1123d9a3230ab8d4c58149b7ab5a660c9a61594931aa7d569ab3ae9d0` |
| `lists-6.png` | `9882453392fd2a06a06a28259e945cd4aa5881f0b4381e69b1eb89c5f606106f` |
| `lists-7.png` | `7aea5e42fb8d1a7465cb18ad7968c07b2082f34f25bed8ee46db8a731f04b119` |
| `lists-8.png` | `b5af503aad39ded47432aba2268137d8048e7c4026540375af7235b0b9849399` |
| `notes-1.png` | `8ba56477dcfa946abb083dbf08f8c33e30c8acaca029528bad1aa9cdd8a970a8` |
| `notes-2.png` | `c46a4daabd5a5fea91e5aa6953a4a5b5d336945b9a01acec086ae61109e092f2` |
| `notes-3.png` | `d60a292721ed0df491b99c6e7d616a1b3f1119290816636e6ae848f1a395fb64` |
| `notes-4.png` | `17ee48d326bf347462abb9156f87899bf9ea82aac9974c06a9760a3d0daed2d4` |
| `notes-5.png` | `33e6eb87d31bda60dacd66b20cb7627fc031e8255689af58dc968ae70ddce395` |
| `notes-6.png` | `f36dead9b775a76798c4416d5980a0b67304a135f6f80f3e09456777c54e5d6a` |
| `notes-7.png` | `0673bf69b12183293f431fe5ad9c67613112b271973b90f8d654b5be1e24e225` |
| `notes-8.png` | `0b0507d4295ec180d5af80119d9aa4992a5757ce30f827cccc557b2f38d7a2ae` |
| `notes-9.png` | `0f8514536d3b605813ea6d4a8310e69890f2dc35032b15d1e96ff223bcc8728e` |
| `pages-1.png` | `3f27451c469f6c7043b15539f38c904fbf213cb9652c39ceeb94571f19fa83bc` |
| `pages-2.png` | `665bb693770ad51f706ba7f7333db130978272a8d5115cfe4be3eec7fdc79909` |
| `pages-3.png` | `5a0f80123f9a5b44a6fe04afb8db1ec56fb29e26a68269bc37d03791f9855dfc` |
| `pages-4.png` | `7247935ccd88b5e986886ed43bf9e20c71862b2b8e60ff3c434c43179e8faae6` |
| `pages-5.png` | `bb424f694021a463b77ce53c87107758c019708493741c9ff9b00ef1dc8e6a10` |
| `pages-6.png` | `8c43be1c4f1b314ecb0a230ff2bf82e6f2b4f553056b7f3e6921a146785af72d` |
| `pages-7.png` | `5081031b770f56e86a73b2f00f7f6591e0200cc03525771d80bd2e9b3f4b727e` |
| `pages-8.png` | `a741d462454b149548cfd10e540b8d29866846fbf06493536e11794e0feb1531` |
| `pages-9.png` | `15eb052d0d16d859c9cbf79ad11ef7bee5afd6fe681794221e29e04cd3ce8391` |
| `planner-1.png` | `99123b1439e22485be427224721f89b64729efa657eba0f9c9aaf6dc52afaf67` |
| `planner-2.png` | `263b739d9d4cecc8861283ff5c5014988c9af67bb5cf18b65757cc0a97cd36a2` |
| `planner-3.png` | `9ff1802601387ac285a9197beebfb8c8723473cd5adcf05a6b80eeecf1fd1994` |
| `planner-4.png` | `f5d1ca85237f44884324277bc34171df2e29df46729809f245bc894ba9214ab7` |
| `planner-5.png` | `cc4543afb29c695b776772358b2200875613fc6551365f6f56110dc67e7d9f21` |
| `planner-6.png` | `e27739ecf6847a321489f4d8227d142805a330c7bf0a2595748249b87153c31f` |
| `planner-7.png` | `fb569896f4f4cb41db85a5b94e06d3dc5c8cfcd4a001e79b2f9c81ecc9f7898a` |
| `sheets-1.png` | `2f262fade7b5a52c1abaf802058299a5c88c851a0ae49c9799d445ff6d3833a3` |
| `sheets-2.png` | `e01b30327b109b9d2ad8ff3b509bbe321a084786111c55d53f6e53d8d1bd500b` |
| `sheets-3.png` | `f54cda3baca7f75098f540afdae7ceeb067c34a58096cc9f8e115528966adb61` |
| `sheets-4.png` | `aaf31cbd3e6ea827e2124a7503760fb736d2702406906c826353ed7418da4398` |
| `sheets-5.png` | `05fb1d04cc47edd860ee9f1f789b0f0dc125fc06bda03d5245d96f351384e932` |
| `sheets-6.png` | `2e7f273d76367d7128bf56e0ab903e8a0bc47e600c8882f0ee09fb635b356f0b` |
| `sheets-7.png` | `2878afc0918605c5dca2710eb30ad5e992c67630985119fd362f2b3fd12281d8` |
| `sheets-8.png` | `d104ef89cea9570cf0aa77ad70085778d94797e535c066b08afd8b5ba3ed4509` |
| `simple-database.png` | `c2a95d8f327c054f70a955365f12b85bcbdbbc65b2f4b03b675e07212750641b` |
| `simple-decks.png` | `f4fc550bfabbd97eca725b4cb51de8ec0704324612dc0be320d64e245020b0d8` |
| `simple-forms.png` | `f04621a0cbaa76b419fd6ab4892d473935e282fe2d12a4309b7e5153e97d1bfd` |
| `simple-lists.png` | `89b8f44f5962346c3ac45efabde2d70f5a22da7f330ec30db749e7f43a2816ed` |
| `simple-notes.png` | `067fd8a9e24336994f3b0c2e7acb72ededb94eec01b2160eb8f39136efd54472` |
| `simple-pages.png` | `2571f281f81802039f164190223fda9e7aad44dfd020473a31856205744d4bea` |
| `simple-planner.png` | `80449ab1569a70ecc1ff77a2c5f02602b460be9063ff1ba582d0048613cf3422` |
| `simple-sheets.png` | `794ddf4e5a38e62ff7a27e5403fb8b1808d3db17e0f0fe13a158d4900451b8a8` |
| `simple-to-do.png` | `9bd508223a721bbd9eaa310a82656da52040184bbfbd9160638ed30e38409aca` |
| `simple-workspace.png` | `c64c358dcfab1853c358158a283bfad5447b13d457b2de14df93924a99cd8489` |
| `slide-show-1.png` | `7e0c70ac907c752434c71f97967e391073c762e57b59e5f43a9a45845fd5d4f0` |
| `suite-1.png` | `e5eafffb03247b00db4c8a807554ca3aa07841bb72508ce3db9ec12f6355621d` |
| `suite-2.png` | `ab5938908898ea82cfd2806f4fb11f698052f667735aec6f3cbaa97ca8ba4b89` |
| `suite-3.png` | `d2df488f4a3ce1b3a99bcf39cc95d6a1f331cb2943b46b0ee3d1177d2d8b9cb1` |
| `suite-4.png` | `4e5d4ab723f34eb69342ce322accd71923a21e7f65a5a02da17ea0e71a9a1d57` |
| `suite-5.png` | `821568da17865e2cb34d995c8f349e7517ea3a19f691d1ad4fb6a89780b6226e` |
| `suite-6.png` | `5251060d4ef4ea7f0ffa27c01c78b3fc15f81a55143f8b7e940fa1dece28f6a5` |
| `suite-7.png` | `a31adfbedb59f3476bfcfefdc88298f86bc5608aff1c9c44cb4fb0646ac93d36` |
| `suite-8.png` | `9a9f150086764e474d7ce6777b019ca6c76d609b4edc23e3c8b40d40298010c2` |
| `to-do-1.png` | `53e92a3f9abdb6be0cafbaacecb8965e26944c75d65d8500286bfd4bf4271314` |
| `to-do-2.png` | `9d68fbe124e17d80afe7ea977cd069c1d75f97f17df1b85795f56bdfc344dc8a` |
| `to-do-3.png` | `6786b10de1e08603e8fd954cf2940e3b3b5a0b838b28ca37f45cd1dd750858fa` |
| `to-do-4.png` | `0bbb363b2f737a5e23eb905cd02e521f13417a6d8dfcc6766099c863e67ead28` |
| `to-do-5.png` | `775c052d20bb94a85a808a249bfaed52fe838846e2b9c0f738209fd87f0e743a` |
| `to-do-6.png` | `5cd90786098d36355d7fe05700c9a25a1b3ef876db5f2f1e6488b3c7afa7410c` |
| `to-do-7.png` | `70b19d8d732c91859eaf8550e9f3dc16ef0845909689faac2ae08d6a2fda829d` |
| `to-do-8.png` | `a085d4c2671ac0e9a4a35d075a36226a04d600bae18245c6037f7a18349b653e` |
| `workspace-1.png` | `a535ffb1a8d6cc2ef70280f6d216a03e7cfadd9e85cebb32877cd60145efc62f` |
| `workspace-2.png` | `b925c01bf12b01a13c1d08ad56819022a01f6da8a5de17621f9c25ddc739ba08` |
| `workspace-3.png` | `0ae5b15a750f2236039c06b19f35b540b1b04815f3bb0ab0059f2293b2b25c0e` |
| `workspace-4.png` | `007cc522b4de7e2dfb7590edfb43fa63b1d04efb44c458c25792784b4a5d36d9` |
| `workspace-5.png` | `ec798882a00f31857f49c9ffb47f7994ae27c908fc2361ba47592a5c6cfe124c` |
| `workspace-6.png` | `583c38f1eb2edbcee155e1e58202b17f635f6de6f85451d31070cb305c48020d` |
| `workspace-7.png` | `a67ade8a89b77c724670abf299de31a43f1219f2944c1df0d158c802d7d9fbf7` |
| `workspace-8.png` | `98d45ad7f21239e3d2ea6c7262c6f2aced7afb997f2c370c45436228ccf9c156` |

## Technical references rewritten — 20 December 2026

The ten product references and the file formats page named features the products no longer have, and left out many they do. They were rewritten at the commits in the full-guide table. The kinds of file to save come from each product's Export page, which was opened on Linux. The kinds of file to open come from the product's file choices in source. Feature lists and limits come from each README. No file was opened or saved for this check.

| Export picture | SHA-256 |
| --- | --- |
| `export-database.png` | `89d58c2f290eb83515febf15a4ab11ae0cd5d43aba3e5d5778449f4cb7efa94f` |
| `export-decks.png` | `0967942b8d9f4f98f69db6c6b51386e674a6a04e6f8b0f4958c8944884a7fc0d` |
| `export-forms.png` | `70af3a1f60e8ba4eb8c0c5361b3a529803a53a25cceeb322e842b41199311a1c` |
| `export-lists.png` | `f7ba9248fff43b406c8bead5998b5ae422a56d3cbee59049eb418eddb01a36e2` |
| `export-notes.png` | `be760ab8f976159a6ed0583d16ea8b601d909db8c6c204ff9f002ee7c956b264` |
| `export-pages.png` | `9d1d064c6a04db7a8230e756ecdffffe3ff9dba94de1421e5aa1b752d645b4cd` |
| `export-planner.png` | `eba6748919c607562d22f8a76f1f5dfcca4b80f693188bbd235c5dd63b65c851` |
| `export-sheets.png` | `0677ba91fc8717715b174c2ca9496fce24a7357c7d3bb65112a1058944d39708` |
| `export-to-do.png` | `226febad81b8b0965cc0b49659957e0533fbd5bfbd774b5a76ba197be692143e` |
| `export-workspace.png` | `f462a983c78dcde50ccfce04388dd377f57321402af37b3d59d25cf6619ef012` |

## Thirty more examples — 20 December 2026

Three more examples for each product, 116 in all. They were carried out the same way as the first 86, from `main` source on Linux. Earlier examples and pictures were not changed.

**Pages.** The first empty line was put in by script, as for the full guide. **Planner.** Pressing **Enter** in the checklist box adds the step twice, because the box also reports a change when it is redrawn. The example uses **Tab**, and the Planner guide says why. Remove that note once the product is fixed.

| Product | Source commit |
| --- | --- |
| Pages | `1ffb4bc` |
| Decks | `b325550` |
| Notes | `454ea94` |
| Sheets | `8068ac0` |
| Database | `0cdf5b7` |
| Forms | `d2f79fd` |
| Lists | `30268c7` |
| Planner | `99b5180` |
| To Do | `09171ad` |
| Workspace | `16655a7` |

| Example picture | SHA-256 |
| --- | --- |
| `pages-10-1.png` | `11a56e4def76aa07af5688e8ecc1f579de27390a6886d9e438184dc642a31d27` |
| `pages-10-2.png` | `d2da02e3482b94d310a4805d5351600015ebac93caedc42d33c194c006285251` |
| `pages-11-1.png` | `afdd139f8f6318a90d2f32b602f708892ce971b76bfd1eafc3aeb0348273fccd` |
| `pages-11-2.png` | `0dcb7d6356a3c64c51fc2be4f2c70ad5ca3a3f6b18524d228d267437d27f0711` |
| `pages-12-1.png` | `5d5061944f99969fb3331085014b5bb52c63362a9a15e43661117f9c5d4bfb58` |
| `pages-12-2.png` | `50f6382700196a27c4d1ff20d680bcae2a1d78c8f56779c84d67a0189360b17c` |
| `decks-10-1.png` | `ae56698e08f734f4294eb7f4a8a673cb79eb3f20c2a7d62254f80ed348f984a0` |
| `decks-10-2.png` | `982a44d1f129ec2c1460a7f0117fb62cfeee4975162a1920d6dd68694e34ae17` |
| `decks-11-1.png` | `79094f9fd12eda15ba1926b83c30d4250c580da02a082b4963a63f91a9e4de70` |
| `decks-12-1.png` | `17bc5b55d05df9e2d920e9a86f58add8210dcb0f4ba30283f5bd2658bce34502` |
| `notes-9-1.png` | `c25ef3b7b3a2d74272c48c09d2ee3385acbafdd681e727c8c8f3ff74d7455d8a` |
| `notes-10-1.png` | `32341152ea7d9acb83b1c8087ce56619616f68cd59657a14c634c47e3488c587` |
| `notes-10-2.png` | `c5ddb5f93f96f80ea32f044634bc40c31c8a64f8c7d82bfc75b09a23e0f87f9f` |
| `notes-11-1.png` | `908a8c44f333267dc346035787e6d00b8002f6e15b781a732c11903644b632ab` |
| `notes-11-2.png` | `767c098c39c619448540e2a098ef8665770e6e83d8092a064ef7e9d5e6e07b57` |
| `sheets-11-1.png` | `0c95e19b8d5e0db293c896dbd7e43e3c4c906599212de9b2ecb0e109a8ece665` |
| `sheets-11-2.png` | `6501aa76a4746825e219103785600887caa3e37c7e7327d3ee237589e9247410` |
| `sheets-12-1.png` | `dca2d2a3c59504d2942c87d2c6c3428b8cfcc9ba817ceee82d5fb85e00335e7f` |
| `sheets-13-1.png` | `09595a9f7f0eb2d23071c5ee4cc4a3640d4170b10e03996fdaac553e637d9466` |
| `database-9-1.png` | `b82d5e8e20477b04144be529cfe2dcc9acedd36d4aed44fcd7b721d066fa557c` |
| `database-9-2.png` | `3ad5443c0e3383b7e0c5d0df8794ced1b8b7d19dd6fdd4e2ea3f558f8ed5ee60` |
| `database-10-1.png` | `a5996fcaed15490ccd6c1e6b710adbe82f1e3a8afb47d3eebbabfe3135a8ca36` |
| `database-10-2.png` | `4980a948e9c71c478351ec9bb5d591380b544936141da47455aae5bdb8ed1483` |
| `database-11-1.png` | `1136ba9c9c86ccf60e0f4b5da8ad92a8237a13c47562e16827beef9fb9f48be9` |
| `database-11-2.png` | `b195a32b96973a818073a46763a06c1a525654bbbb14d06614141b06c3c4b5d9` |
| `forms-9-1.png` | `6ccb7bb79c493b2e4e4d29a2b9ef2d54684456ae4691b19ac102a549a6a8f7a5` |
| `forms-9-2.png` | `b5b0b6864c0c207079efd7f09bd5c0a7bda53d295bd382da2b29912fa5126b31` |
| `forms-10-1.png` | `0992746c8f591e42ce3c9226c57e8b31d3f51028f4e6ec323d9211927f2c72b6` |
| `forms-10-2.png` | `cd531f1fe92b57e18abf64ff81e034fd3d56069f93e4f4d4373e84b871a19970` |
| `forms-11-1.png` | `6cf96b320dc7f8393533e7c55520315dd53e618d238d063f631632f1fffdb9ca` |
| `forms-11-2.png` | `cae7ff987b4f4e2d1669e209e917027fa448826095fdf5adf70c7d7a17d39973` |
| `lists-9-1.png` | `dabe6a8955b56b4105798d439dd53644ac7e439b5922463baa8ea460b8e40872` |
| `lists-10-1.png` | `21e8c66371efc006f04fa88716073b538a4779ca7a7ee88106c354272d005dde` |
| `lists-10-2.png` | `1da9d2d7b4705f385cb01f2c9d2efbd50125cc8bce2d87cfb00a31d75e79890b` |
| `lists-11-1.png` | `db141ea468e260e505a6e49b5327e3fbc4b5ca5b2db3c0e1b2fc89b8576fba49` |
| `planner-10-1.png` | `84bf62dfc596cca2c32ce270c61e6600caf29080740ba757a79b9e0ebfbd350b` |
| `planner-10-2.png` | `bb79b511d34664525919f6bb0b0def6280a3f0f41b7347b79adb0aac12878ff7` |
| `planner-11-1.png` | `1757aeae85aae3865b59ccb2bd653d4b81bcb6f0b3e571604f5c3fd915dee996` |
| `planner-12-1.png` | `fe210794ae9189d899c1cbe9af53ebeca19a4163bba1910e26f4f660d03dc982` |
| `planner-12-2.png` | `d57359e41966c83afd867b58e7ec6f69f1d684e1092889544d635433f240e106` |
| `to-do-10-1.png` | `37b2af5f332d8e6b0b4245f854ab7253f67a6038f54756bb7cf7b30ca6301406` |
| `to-do-10-2.png` | `5c83a5a27c47f8be89b6781b546c2f463615f57a758902411eef6d91992b5679` |
| `to-do-11-1.png` | `c165e43ae25f9b4e95b2dcd3ba6e0128055f95bfc23a501316e54ba05c10102e` |
| `to-do-12-1.png` | `f82ade41a9445c26319949b3a7866b39a1aea284c762d44167ec32ae3824722d` |
| `workspace-9-1.png` | `7037b0233cb900825471048c66e77d520ba592d92a5c58e0bb77b31b55c80b18` |
| `workspace-10-1.png` | `addbc60f2bbed30844564728b7dc1496991de55d0fdbcb4cceed0fdb49738097` |
| `workspace-11-1.png` | `939699c1a743428b3f9bac3823e7a6d196afcd6da2ffb32b032861db1a6bd303` |

## Every guide and example carried out again — 20 December 2026, afternoon

Sheets, Decks, Forms, To Do and Database changed during the day. Their full guides, simple guides and all examples were carried out again at the commits below. The first 86 examples were also carried out again in the other five products, whose source had not changed since their guides were checked. Every written step still worked. 77 guide and example pictures looked different, so they were replaced.

| Product | Source commit |
| --- | --- |
| Pages | `1ffb4bc` |
| Sheets | `8068ac0` |
| Decks | `b325550` |
| Notes | `454ea94` |
| Database | `b90895a` |
| Forms | `bf971c4` |
| Lists | `30268c7` |
| Planner | `99b5180` |
| To Do | `7f0f3a0` |
| Workspace | `16655a7` |

The products ran from source on Linux. In Forms, To Do and Database the shared Brightdesk Voice part was added from its own repository at the commit each product names. In Pages the first empty line was put in by script, because a new, empty document still does not take typing. All ten full guides stay at **Needs review**.

## Later check, and ease of use — 20 December 2026

The same five products changed again after that check. Their guides and examples were carried out once more from source on Linux. Every step worked and no picture needed replacing. The ten simple guide pictures and ten Export pictures were also retaken and still match.

| Product | Source commit |
| --- | --- |
| Sheets | `f5df5df` |
| Decks | `af281c3` |
| To Do | `1865483` |
| Forms | `f5e600f` |
| Database | `c033649` |

All 54 pages were checked with axe-core in light, dark and 390-pixel windows, with one warning left: `scrollable-region-focusable` on the side panel in wide windows. It is a false alarm. The panel is a closed `details` element whose links are shown by the stylesheet, and the Tab key reaches every one of them. An earlier version of this note wrongly said that nothing was left. On the full Pages guide every stop of the Tab key was on screen with a visible ring. No one has yet tried the website with a real screen reader.

## Typing in a new Pages document — 20 December 2026, evening

Brightdesk-Pages pull request 352 was merged. At commit `50da423`, run from source on Linux, a new, empty document was clicked and typed in with no help from a script. Typing, a new line, emptying the page, typing again and undo all worked. The warnings on the customer pages were removed or now speak of older copies only. Earlier entries in this register describe the product as it was then.

## System requirements — 20 December 2026

- **Operating systems:** Electron 45 supports macOS 13 (Ventura) and later, Windows 10 and later, and Linux releases that Chromium and the distribution still support. See the [Electron 45 read-me](https://unpkg.com/electron@45.0.0/README.md).
- **Processors:** every product builds Windows x64, universal macOS and Linux x64 installers (`scripts/build-app.js`).
- **Space:** the size in MB of an unpacked Linux build made with electron-builder. The page rounds up to the next tenth of a gigabyte.
- **Memory:** the highest total in MB for all of a product's processes while its first examples were carried out, with shared memory counted once. Ubuntu 24.04, 2 cores, no graphics card. The Suite was only opened.
- **Not measured:** Windows, macOS, installed copies, large files, and any computer with only 4 GB of memory. The minimum and recommended amounts are advice, and the page says so.

| Product | Source commit | Unpacked, MB | Highest memory, MB |
| --- | --- | --- | --- |
| Pages | `50da423` | 554 | 669 |
| Sheets | `ce55d7f` | 518 | 667 |
| Decks | `af281c3` | 521 | 443 |
| Notes | `5fb9f30` | 673 | 438 |
| Database | `d7ce032` | 518 | 433 |
| Forms | `63910a3` | 517 | 444 |
| Lists | `07b4406` | 502 | 445 |
| Planner | `397da8a` | 516 | 456 |
| To Do | `6849728` | 516 | 436 |
| Workspace | `36a3083` | 516 | 428 |
| Suite | `a148bf3` | 334 | 304 |

The first 86 examples were carried out again at these commits. Every step worked. Some pictures no longer match and still have to be replaced.
