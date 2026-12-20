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
| Pages | `14179ca076a71dd62681dda3245a3cd76df4243a` | `ea1d1ca4df6d97ee30bd7cdc0c58a8cc2ee88322ab2e9cbfab0089c12567806b` |
| Sheets | `8068ac014e3d4bb882fbf73feff54990ba129e4f` | `3e1ba8e329e2ecdb063d943eb31da21d70d3b1626ac29520aaefe4088335318e` |
| Decks | `b325550c22483bdade744e8589e08d3030bb2f8e` | `f11bbfe309dc86dc777a06538d77f661010d7fa07f0c01a1d3b4b33857eee895` |
| Notes | `454ea94c9fe3387ad0657751b15affdfd39d2641` | `fa82e7cd43e63b37992763ca7618bcb9c8117781cc2e58665e65dd7e29f1e548` |
| Database | `d7ce032adb87e920bb7ce33142ec977cf094b70d` | `ae5f768dd7c8598f6cb3c7bef22b84fecb7a9b81bf3be30fb34e9ce419a0e6ca` |
| Forms | `bf971c4680433fe19c6be291256bf3688ed1cbc2` | `a636845b015c10430c53c462aa2cf9cc386fb2144c127a795f5083ecf8717eaa` |
| Lists | `07b4406202a0a724c6dc4a5f935b538f55e5da3e` | `8b344085aac5badd7dd21213f9f4ee99403d00c407302521428f871b79c0375b` |
| Planner | `f5243783fb3d699dc169df630c64e2debe92b657` | `971ba5d3d1fe21fe031321cadf4445590ea9b76ddc3c4b62eec7b4c5599fd72e` |
| To Do | `ba057741def2d889d5b518007260fb30a3eeae17` | `8ec85e569a365434da217f61e9ecc799f857717b1da494ae4b3e227677f07abe` |
| Workspace | `2ce0a4691a518da2eca21da1ea18689014277152` | `95ec5ed8af6ac48320b258675a8c2f9af326a4bf8b2354a6d95cd8ff0affa34d` |
| Pages (dark) | `14179ca076a71dd62681dda3245a3cd76df4243a` | `1edf94d90e38d4d713c15c41ca83bab91c889fff9c0c91ee00f4865fc0495e4e` |
| Sheets (dark) | `8068ac014e3d4bb882fbf73feff54990ba129e4f` | `a88e58c26a7fb8710e1e3e833cd8302f6bf0c0a3dc97282de4e18844b8c9075b` |
| Decks (dark) | `b325550c22483bdade744e8589e08d3030bb2f8e` | `1054655be7ad1b3be2812e32a0013df2a7b555d6ca7f83bf9d55641cce882331` |
| Notes (dark) | `454ea94c9fe3387ad0657751b15affdfd39d2641` | `b17aa0815231b3917b50c8beb2ac903bb74acc7c7b392255cdc6335aba60a345` |
| Database (dark) | `d7ce032adb87e920bb7ce33142ec977cf094b70d` | `f3a8a49e5ac28e3b60b5940f6093dcd2dc590c535953d11ed708c95f6c83dd1a` |
| Forms (dark) | `63910a3a59d1528c8956e84b0723cfc1fecdd7a7` | `0b0a9a5af3f7e52073af79d0d620c93662ec4d77b5971be3442d9c5c27dcdcf3` |
| Lists (dark) | `07b4406202a0a724c6dc4a5f935b538f55e5da3e` | `b11a6dce045d26d9c954d0cae26eef623b5d3e8bbcbbb8f82ec6099e198cb664` |
| Planner (dark) | `f5243783fb3d699dc169df630c64e2debe92b657` | `04b7e46daacffda9a9c40a3ed8bd4a81c3d54d367c51c15b24760cb4d8f91f5d` |
| To Do (dark) | `ba057741def2d889d5b518007260fb30a3eeae17` | `0f763480157967736c5ad6d12b778e29cb1a06d1c52302929db87cfa0bccdab7` |
| Workspace (dark) | `2ce0a4691a518da2eca21da1ea18689014277152` | `96bd3ad1754fe27ae693dd94feb13478650d0687566b688e839ee620826a7c5c` |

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
| `pages-1-1.png` | `99c2787e5bfba64addbcddb972c17c98ddd02295ea92610011121954e6092f76` |
| `pages-2-1.png` | `b7202515aac86c24256449e76dd14a5d871235ff07d6d58cf754cf9cce9c3d4b` |
| `pages-2-2.png` | `b2c06d49cd202bf5c8ed02f2dca4089423d84374033ec2c075145628f5b988b5` |
| `pages-3-1.png` | `5a8e1175dff88a291405e207c1186645bac07bf51f24ec773d9c87efdd314c07` |
| `pages-4-1.png` | `5d4d2fcb7d5958989067620dad2304782871c21469515044673ebe76ceffd042` |
| `pages-5-1.png` | `2c657b34ad80986abc7823b41e5cbac9187614f7fab1ffeedf14997eebbe65f5` |
| `pages-5-2.png` | `cf1c9da7e5827de6aa35b68880166b12a92e19dcc8d0472da97b37b9b243cb31` |
| `pages-6-1.png` | `88bebb953b40ca278cb3b57eb7a643635d947082737929a3551333fc54bb89d6` |
| `pages-6-2.png` | `a8c6813f6f1e1845e048843e2dec2fcf6254be06d80b7bc91341a8ab837d27ad` |
| `pages-7-1.png` | `1fc457424fcd3bfe46e3b9aac3daa9460acadc9ffc13e3f8766b7891d87018dc` |
| `pages-7-2.png` | `fd4c6d63abd322c3fae1e440a2dfa1553f2d4d803b32b7ba849e8586216b7bab` |
| `pages-8-1.png` | `645e9fd845824e4c8e94ba5ee67750029446e559b85fe7afe4db3389333dbcbc` |
| `pages-9-1.png` | `eea573295fcf47ebfe3d39f235e05f48b6a224a77e14e00cb04256bb15e764d4` |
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
| `notes-2-1.png` | `77f6ee41630f81c2a6f43229e6b3effd9decc2a70a9cf15eb26ddaa681d96eb2` |
| `notes-2-2.png` | `677c9504adb3a030b306854a5d3a951910e300ebd5dd3c491679ad47f1e61a25` |
| `notes-3-1.png` | `8a135e85c7d84181ac8bc6b958a6db48630bf861b80470c255503a2b09d55a80` |
| `notes-4-1.png` | `5720e2b89baeb7510f8b90a1b5a09d341bcfa10e323b5ca570bfba33f2e73595` |
| `notes-5-1.png` | `8367c9334a7f0dadcca07adfecbeecb3d01f3c831da61655976717cc0d0dfe72` |
| `notes-6-1.png` | `bd66a7129f561630d5d0a94475f42f715eff900fb4d1e4305205e457c594b610` |
| `notes-6-2.png` | `00cbf6d9f11eaa456a07e8c02199f88a747565b35b1d2da7d94731eb6be239c6` |
| `notes-7-1.png` | `b2ee42084932675b3a61bd66131115ee07c0b42a40d3c48c2d4ed20fbc3b02e1` |
| `notes-8-1.png` | `6114ebb110af7cd78c06032d2401441cc87bbad5e2b8aa4d4f8d3e3aec375c13` |
| `sheets-1-1.png` | `49fa471e84e389d386910e4df522e74736a36f1b67df0cb0fb972b5e7792cef5` |
| `sheets-2-1.png` | `ac191aef7fb27e583baec0e5a91842cbc8e4eb0f89a13c6458a119fd40b398bd` |
| `sheets-3-1.png` | `17217ee3ee8023f44d68a870e24830d4774444fe88d4340ba8193832ce66ee6e` |
| `sheets-3-2.png` | `5a21932e29064ad7c8245eeec2edc629849abe5ec525669f1c928baf2199aa55` |
| `sheets-4-1.png` | `4ab3da140a2e8c3247e95c59ce5df80a584c957c3df7443a04ce18dad2797947` |
| `sheets-4-2.png` | `a3afc662a7705662b3e8aead1bfd23709ceb4656f8dc69f0fe87a9d6c46ee7fd` |
| `sheets-5-1.png` | `a2acf700157ea33d9e734c17d43d19c0e7138ff8fdd05b93ad9e8ec61485d82b` |
| `sheets-6-1.png` | `4a5807d06b299e8c5f10ee2a396a3049cfb885e65c51b0ce51852ec7826eb654` |
| `sheets-7-1.png` | `9a437a4e25fa1d147dbbfb0d87cfb0c8257f1d332a8576d7e647537db27f495e` |
| `sheets-8-1.png` | `754de3e78715bfa4e63350520739dd802d00f374a3b6458bf13369d7ad2c4838` |
| `sheets-9-1.png` | `77119b276d08d1fabdf97a5e885247edd46913b73cbf915c273adf1b71ac4d84` |
| `sheets-9-2.png` | `236eda8fe0a2c9c71cd801cc6a5b6f7f06b205b6fa1173704485c9677f79e5f7` |
| `sheets-10-1.png` | `dfa5946cd6dfa863eeaf698b7c01de6faf154f2523a6dbbad1d9827e4986e070` |
| `database-1-1.png` | `799502086f938a37cbc90ebdba92a4606cb54f5797113328dd61cc975af02f79` |
| `database-2-1.png` | `ec4acf6d050a6acb86eb626f6147ba6a2e5cca9012925aa45f11467ed861f7ba` |
| `database-2-2.png` | `e490c99d8204b5be8fb2fc856a2a4d98e763a81a492b06aba9968b77af10eeec` |
| `database-3-1.png` | `39caaa2239ef9215cb1510d85485a84efbbdd22a8f5eaa42034586b57a484380` |
| `database-4-1.png` | `c6da217199cb77831037a01b23c1e7c589542c6789d9230aca2565d7294d1e79` |
| `database-5-1.png` | `2d990e64c24f5ce050d5ebee6de5ea61aeac741b8f5a11b3a2db424811b8e089` |
| `database-6-1.png` | `d27626b78cafc5177ff27702ed4719f9a9caf993e2b92a099fcc020b90416893` |
| `database-7-1.png` | `aa46ede9b4f05f8a4867d8ff9fd3c663a7ba932b794535f6189d3ddf7c3ac043` |
| `database-7-2.png` | `833a017bf219ec83f68383dc8195a07b3442b1151a153b46620f02d67b90939c` |
| `database-7-3.png` | `75a5bbc6f07a42abd0e643e218103fcd283be09bf571ac3bcadedc973e2ce60a` |
| `database-8-1.png` | `beb732699fe779b740f255139887e5a92adb2d042550d7570cde621935a8b9ca` |
| `forms-1-1.png` | `d407494da66be78fa287a676905d0d6a53670d707e9977abf9686933def7be92` |
| `forms-2-1.png` | `d2e5b7acb1278aecf7264afacda26bc89486c2192486222e56d72dff600e4f64` |
| `forms-2-2.png` | `38dce1a129dc82f86d2e2ab4007b8b22adc608cf025a0c00d8a16e3da28611f0` |
| `forms-3-1.png` | `9505f683e84f8415122087c88f9a311ba428bd304cdd1534f015f243f2833663` |
| `forms-4-1.png` | `e243cd8b9c7cda727c13e7edea0dcc9be0ab2611eb3e98bec3da032a40acb74a` |
| `forms-5-1.png` | `86822bcf068781000d7c887e840fcce4643a8cf258173bbd3d016d1b4f01a54a` |
| `forms-6-1.png` | `6dcbd24bfcca74308fc4d26ae99b3b0e3ca67e3f788de51fa59703996a11b6cf` |
| `forms-7-1.png` | `808c32779b310b6dbc1f946bf9f8c12b212712e992ab4309955dcf9f705728f4` |
| `forms-8-1.png` | `10aa0775cb8eb27b178f5d5aa163ed6cd9967c79a782bdb981da64ee35c8d459` |
| `lists-1-1.png` | `6bd6d5ec32588434924649cb5755d81fdb8afb9bb7809e78dadc2bf41892ec2a` |
| `lists-2-1.png` | `b747908ff5769e14c1bb5ad2a36848dfaa6f7f8d50fa4d9e882ad44207dbe17e` |
| `lists-2-2.png` | `801d881bf37f10452f361841f74e237b85a8f8c380d4770a10cbd3b863ffc2f5` |
| `lists-3-1.png` | `d3ca673bfc0fc131a4cf20a333d82f9ed5022a7dc2dc68dc01d636f0616adb4c` |
| `lists-4-1.png` | `ac2df625a4951a997d1c626dc3136d53bf26fc60e0332dd7fe46b7280125c79e` |
| `lists-5-1.png` | `825fbe792d5bc7878d45cdef8d2a2bf4e646ad677143de17f68c1728aeae31c7` |
| `lists-6-1.png` | `b87119c3594c56035fed1052b7a9c4e7e1bb4e7a86b2a722dbf4c651bda78547` |
| `lists-7-1.png` | `97e3e8896d7aa354a56c414bb68eef064d9bfa5b5d95e2f77389021cdcb82865` |
| `lists-8-1.png` | `ff0de87b77c49089b862fdf8acf7b5b11f89d5dd202b08dde3bbc4713491e85a` |
| `planner-1-1.png` | `2b67647d96b8b0d6a74767feb903a3122fb8e2e1386e5642371a340a48afc316` |
| `planner-2-1.png` | `53042de8abc187185b40d6338d38225204361bffbed2e04fb1661fd3f4bb90f7` |
| `planner-2-2.png` | `a5063a6ddfe8ccc311215fc8165436814c215c9d604789d8ae861f88d27c6bb7` |
| `planner-3-1.png` | `4779a22dce3f8f68104efba9a5ab1c4db8307d41bfbeb505c830360922cddbd4` |
| `planner-4-1.png` | `1661dbcb0ee7abf93f3c562fd9d12b523e5ae2b85e13cf5e5a8ae0bac4197d0b` |
| `planner-5-1.png` | `45cc54f3cb1b0319eb6ef989aa9443fc95f40f1fcb75efab45c935939b7ac4b4` |
| `planner-6-1.png` | `42454a48049bbeee67c9f50d65a32335c6ed87f44781cdbb28dcd93f0f1e1493` |
| `planner-7-1.png` | `c554122d006953fcea88b9068ea19fe45dca7b874c43a56deba2034d1a3f138f` |
| `planner-8-1.png` | `77e630d0a32b8d9d9492bc7acfb9d5166de8346abcf46255244ad761b0dd8c32` |
| `planner-9-1.png` | `85b41c692c7145175d667940d9a47e4dd0dcd486ce03ff42f70dd2ea34072e0f` |
| `to-do-1-1.png` | `c22dd3f92850346181a1b5e967b42f3b0aafb129c0843f4e68851a768b8dd606` |
| `to-do-2-1.png` | `1c9ca1ab5fdd2825e56d32c290de23cb9465a5bebb780281fa5dbdc66575b2ea` |
| `to-do-3-1.png` | `af1295471af6e5f4582b3015e57d654815db1ca6844c416774bd0d577e00f1e5` |
| `to-do-4-1.png` | `36c62fefbc4603cdaf7d89ccd258b7d90b59d0989550b6f70083465cead296d5` |
| `to-do-4-2.png` | `6101757590673d1b96d02982d76c29989eaa1fd062d49b89b865d541a94aec89` |
| `to-do-5-1.png` | `f50c15a93733982cfc43638787945b120d46b93ca7886636d42275abde4f9151` |
| `to-do-6-1.png` | `5d316d982f2a197adf4023f426a266446cbdb97db65c105d9aa1d7575e3d7b5f` |
| `to-do-7-1.png` | `92e9a11f7162ba4dd15b04f6629945ad47b59e8e868a3928a51da9403733dd78` |
| `to-do-8-1.png` | `ce794b07ee8e216c98e2c3ca6ea8e69b9c754ff07c3286dbf36eb4fe253de317` |
| `to-do-9-1.png` | `341c4f05cc907006dab97f97cb8994ddc30628e30f7df1060d97636c0d40cb3a` |
| `workspace-1-1.png` | `0dd1a8828955d7ebdb7381e88459a849c2191670ee79cd9bf9080341863037a3` |
| `workspace-1-2.png` | `a953d50d178cbed3514185a82aa7848abf00fad8bac4b139cb33335458f0b67d` |
| `workspace-2-1.png` | `0af7609ce3d69918ead7c9948348b97efc71c9ff752338b6a00988fe6b8f50be` |
| `workspace-3-1.png` | `bc57374694fb306f5ccf4f7db18235e24157a307f495ce58f7d98d59f32c66c9` |
| `workspace-4-1.png` | `0ec69aa950b44a9ec1416e522b9d52de32c6b358c5fb4bfb3ec0470a2076e9c8` |
| `workspace-5-1.png` | `8f11f378ca77c4f5514c1258255d84fc0425e1b19f057de0f0b31b798fec4022` |
| `workspace-6-1.png` | `a2823407c47039aff2595d9b6acf89c57b88d4fa685a53de433c09118ee61cee` |
| `workspace-7-1.png` | `d46369c080401c911e2b584e93fe4ec1ad3223ba06ce81df4cbdf70eee14af4e` |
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
| `database-1.png` | `e0d175437f46aa199228ec2d75f03544741bb1727a71c9ede86acee5fda3db5a` |
| `database-2.png` | `e026426e133cbae17a0cd40588bb1f843c22e4a2715b78e17dd35c5bb8e22dfc` |
| `database-3.png` | `204c8adb998184f6689f2e2e4e41ab48252a9e6c2794960fe31b4d8e3ec85f33` |
| `database-4.png` | `191f37d0f7c706ef4e6f9bcc2400b085d8905eba312ddf152fcc165cd228e5f4` |
| `database-5.png` | `b6807887fa51b04e9acd5b1288291062ddeb720d4f424f36251a96434612e868` |
| `database-6.png` | `ba2bd4cd11f37317c0d3a4101428bd6cc2b240a9831e5266ee02fc5042cbb91f` |
| `database-7.png` | `76b4089d2d4893c9a098450ef6a0c9e4d1142a4dd226ee19c5ffbe479d7c9aaa` |
| `database-8.png` | `d3edb50ae2c17182f643344ca4eed4ff201c99b140478acbdaa19a31edc7c7ed` |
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
| `forms-1.png` | `3999161f4aab2d46bd010d33bcf983db7a3ad258790903d0e50c543519f86c1f` |
| `forms-2.png` | `dd3d4ead5dc82a5bd962ba04939ffe65563dce0ee056b4660bd796c38e981dbe` |
| `forms-3.png` | `e95380caad567c667a066b39f9abd880efb476894a5c1efc0ddf8cdeec7530c7` |
| `forms-4.png` | `fab9edc9bffb313ef3f4b078c8867a2298a93d238a154b28ab2f50ae0f011cb4` |
| `forms-5.png` | `04af13fbe38f3c8f8253b3a245015c19ee4b626eb7904f64ebb29c93324d6af8` |
| `forms-6.png` | `364a62497a662e726cc3b50d7a59775bc8dc620b2697836e3052ca45d419aa74` |
| `forms-7.png` | `f23c21affd20ed3f4cdecaf0a7b8cf85801e92dcf2d60aeabdc6998c32efa392` |
| `lists-1.png` | `1799224a087239194ab2298236844ea40eed4242d81d6819a744389d030dd58c` |
| `lists-2.png` | `eb63c838c130d83ad8bb78c7eef1324def805bc351b35d4f4bfc47e83209551b` |
| `lists-3.png` | `350f40a12e9dbc2da4ae2e2c7f073bb367aca8972fda01f414dddf70c116d122` |
| `lists-4.png` | `c29a397581f9e239706f519a146320c47c5d390cd091f09870e56ac9091be415` |
| `lists-5.png` | `a9f3dae1123d9a3230ab8d4c58149b7ab5a660c9a61594931aa7d569ab3ae9d0` |
| `lists-6.png` | `131e2ac51651b3c03f11f8f1da417ae5cfc6660591b785154255953e1dd8eb8d` |
| `lists-7.png` | `42037bebdf64c1a6effc7bb0e664cee5a024f05092c4e7917daeae807709110d` |
| `lists-8.png` | `e90b31073fc4f85c4ca58c29c302be964f3ca822de2e0ad9b92135058165590a` |
| `notes-1.png` | `8ba56477dcfa946abb083dbf08f8c33e30c8acaca029528bad1aa9cdd8a970a8` |
| `notes-2.png` | `c46a4daabd5a5fea91e5aa6953a4a5b5d336945b9a01acec086ae61109e092f2` |
| `notes-3.png` | `d60a292721ed0df491b99c6e7d616a1b3f1119290816636e6ae848f1a395fb64` |
| `notes-4.png` | `17ee48d326bf347462abb9156f87899bf9ea82aac9974c06a9760a3d0daed2d4` |
| `notes-5.png` | `ba161e39f41e4e32a50e9888aab269737ce0ebc256e47bf2e44dc8cc014b79c0` |
| `notes-6.png` | `f36dead9b775a76798c4416d5980a0b67304a135f6f80f3e09456777c54e5d6a` |
| `notes-7.png` | `0673bf69b12183293f431fe5ad9c67613112b271973b90f8d654b5be1e24e225` |
| `notes-8.png` | `0b0507d4295ec180d5af80119d9aa4992a5757ce30f827cccc557b2f38d7a2ae` |
| `notes-9.png` | `0f8514536d3b605813ea6d4a8310e69890f2dc35032b15d1e96ff223bcc8728e` |
| `pages-1.png` | `c03bc754a43db574de2283191e98bd5d8e4dc92948d2ea021f8e62321942d7d0` |
| `pages-2.png` | `1e989899d9b53ee887ed81b91885375df195d9c6e543c7acb0f998cea9a3cd05` |
| `pages-3.png` | `c4afb4026b3341399e513a3a5c303f5d1173831cc261710821e14b697e9c2d6c` |
| `pages-4.png` | `a4b3bc64ec4e3e19b3619f768561525dd551b2a11d017e5025465fcedf9e974a` |
| `pages-5.png` | `dd3b2e37e5386b0f09250ef7d47653399379c7371044e49d03f6c084079a3c86` |
| `pages-6.png` | `16e307333802b3e15d0d10695ba90ff7be02086f915091d3f63a88904bb1b36f` |
| `pages-7.png` | `efcd53f414e6f27996b783fe66a88ef9293a313b24b40c04afc267b9daf0fdf9` |
| `pages-8.png` | `c422ed05087f8e3c4faf5fb13cb799217a65dbdeadfa739619d1a6d658611125` |
| `pages-9.png` | `15eb052d0d16d859c9cbf79ad11ef7bee5afd6fe681794221e29e04cd3ce8391` |
| `planner-1.png` | `99123b1439e22485be427224721f89b64729efa657eba0f9c9aaf6dc52afaf67` |
| `planner-2.png` | `a56d745f3f70114e031f91ec25d68d6c08ec104ad7e25a4cea4b2450ca570562` |
| `planner-3.png` | `0dc9d8d4fe07eced4b854eb999d3f08b99f6215ca3f56b9935baea98d261d5ff` |
| `planner-4.png` | `041b83dbb36c54941ce99aaf627c5795807b1b9605b249617312ba6c1600505f` |
| `planner-5.png` | `d4c951cc2f9b2512322c777272f37481b32af773d5ba054f671e3678cb7655aa` |
| `planner-6.png` | `5a2913162fd3ecee0744f6e696dfb4cd9fe46d9dc060cedd3710cc826d744acf` |
| `planner-7.png` | `aef0b29aece2e49b931a828840c555630ae0abddd631f4a7b1910c6ece596f21` |
| `sheets-1.png` | `2f262fade7b5a52c1abaf802058299a5c88c851a0ae49c9799d445ff6d3833a3` |
| `sheets-2.png` | `e01b30327b109b9d2ad8ff3b509bbe321a084786111c55d53f6e53d8d1bd500b` |
| `sheets-3.png` | `f54cda3baca7f75098f540afdae7ceeb067c34a58096cc9f8e115528966adb61` |
| `sheets-4.png` | `9ce09ccb2a18027996bd7048bc9ad7fa19b34b9f014e5b0c3c769a9b244365ec` |
| `sheets-5.png` | `05fb1d04cc47edd860ee9f1f789b0f0dc125fc06bda03d5245d96f351384e932` |
| `sheets-6.png` | `6252b85fabdca8364ecb5539d2a181643ccafbde4d3ca8247503d79bce73ea60` |
| `sheets-7.png` | `537289cf01d200d30253b99d123d32341391b5f22c604cf5060dc8b54f37d00a` |
| `sheets-8.png` | `d104ef89cea9570cf0aa77ad70085778d94797e535c066b08afd8b5ba3ed4509` |
| `simple-database.png` | `837fe3c22a4b2ee32b6768065520c64465266d9d24c39731719fb87b7d772ef7` |
| `simple-decks.png` | `f4fc550bfabbd97eca725b4cb51de8ec0704324612dc0be320d64e245020b0d8` |
| `simple-forms.png` | `87477e12a0276dbeca87d80f2bafda9e7f685e94f1d1960e21ca3fdb399d0413` |
| `simple-lists.png` | `12990a032d999ebbea2cfb5e4c6f85a9c7bf0174ad0e8ebb60df318105be1201` |
| `simple-notes.png` | `067fd8a9e24336994f3b0c2e7acb72ededb94eec01b2160eb8f39136efd54472` |
| `simple-pages.png` | `5c89bfd0e72d5eefb1ce1ce2d2eb466593ea62fe79df473de045a58a529ab395` |
| `simple-planner.png` | `892864c1b46f65c08369bfcbf12aeb88f77d191b0e83417fdeee03ed5328828c` |
| `simple-sheets.png` | `794ddf4e5a38e62ff7a27e5403fb8b1808d3db17e0f0fe13a158d4900451b8a8` |
| `simple-to-do.png` | `9e1cd2a1cb5da3202eebea37b6662e8b1c934689d5cdf7883a4a775692a10325` |
| `simple-workspace.png` | `e82ed8faa166a6fd2d3ed0627af5ba70031ad772c7b809b643bb1293c2736a9a` |
| `slide-show-1.png` | `7e0c70ac907c752434c71f97967e391073c762e57b59e5f43a9a45845fd5d4f0` |
| `suite-1.png` | `e5eafffb03247b00db4c8a807554ca3aa07841bb72508ce3db9ec12f6355621d` |
| `suite-2.png` | `ab5938908898ea82cfd2806f4fb11f698052f667735aec6f3cbaa97ca8ba4b89` |
| `suite-3.png` | `d2df488f4a3ce1b3a99bcf39cc95d6a1f331cb2943b46b0ee3d1177d2d8b9cb1` |
| `suite-4.png` | `4e5d4ab723f34eb69342ce322accd71923a21e7f65a5a02da17ea0e71a9a1d57` |
| `suite-5.png` | `821568da17865e2cb34d995c8f349e7517ea3a19f691d1ad4fb6a89780b6226e` |
| `suite-6.png` | `5251060d4ef4ea7f0ffa27c01c78b3fc15f81a55143f8b7e940fa1dece28f6a5` |
| `suite-7.png` | `a31adfbedb59f3476bfcfefdc88298f86bc5608aff1c9c44cb4fb0646ac93d36` |
| `suite-8.png` | `9a9f150086764e474d7ce6777b019ca6c76d609b4edc23e3c8b40d40298010c2` |
| `to-do-1.png` | `96839464f954c5c439419d8d3ae0b9994bd8eb494a34cde9df7f03829f9b144b` |
| `to-do-2.png` | `7d93d09e308b8bd8ffa2e9ac7fbc803e2e0a2fc354e69ed87060abe23cc195e6` |
| `to-do-3.png` | `4239437939592c8808a76807eba71656c7dea7fc3896c055f0e89b078e3c6f41` |
| `to-do-4.png` | `ee85525efb1999e797589be95b454acc27b95366960af6211b87472e30941f61` |
| `to-do-5.png` | `8630f0494fdec166d6cde4931ec02eed419855f394b8000b08c026c82e938d66` |
| `to-do-6.png` | `0e031cb9e5c1084b99e7aad6f1ef83d4b4767a06f088c51a6790bb476525cf3c` |
| `to-do-7.png` | `fb051ac6d54069e8535dc3c8006e911e5194d71a145a5c65eafa98265ca7b146` |
| `to-do-8.png` | `a085d4c2671ac0e9a4a35d075a36226a04d600bae18245c6037f7a18349b653e` |
| `workspace-1.png` | `a535ffb1a8d6cc2ef70280f6d216a03e7cfadd9e85cebb32877cd60145efc62f` |
| `workspace-2.png` | `7123497bfc7ad3296cd8e2e41a2c7708c950f5884df22d24c19f3b7ae4bf7a7b` |
| `workspace-3.png` | `91b899990969c13df203d24cbe067c390b3060ec2a337c0b94b4252ed01394ab` |
| `workspace-4.png` | `5a8b736923d43cbaa5f8ca0e95a1fe909246b47446027c2d18a973eaee5ae5d6` |
| `workspace-5.png` | `ec798882a00f31857f49c9ffb47f7994ae27c908fc2361ba47592a5c6cfe124c` |
| `workspace-6.png` | `a71d3d4552594ee6958b8ef90ecac6810f65c0a9d8d97808f59b9d81af4605df` |
| `workspace-7.png` | `bda4cb4ce269551f901aaa54053d6b8ab335155664b71719905142281e4f91e2` |
| `workspace-8.png` | `16f891997c5a6da536f791eaf731682d53d6e22f799c86f61899ed8ea5e79d0d` |

## Technical references rewritten — 20 December 2026

The ten product references and the file formats page named features the products no longer have, and left out many they do. They were rewritten at the commits in the full-guide table. The kinds of file to save come from each product's Export page, which was opened on Linux. The kinds of file to open come from the product's file choices in source. Feature lists and limits come from each README. No file was opened or saved for this check.

| Export picture | SHA-256 |
| --- | --- |
| `export-database.png` | `6030aaa0bcce9b472d499e20dcfd72eadb9514e0c890f41f45a88c7942cf133d` |
| `export-decks.png` | `b24a7a38aa02c8e7693ee88720b8381af56b4186dd5cb76779eeae44d823d1df` |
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
| `pages-10-1.png` | `70efbf3b94be8470ea379b4af667c712a65974b26555cb59418c3b28168dde80` |
| `pages-10-2.png` | `bc4de2d99e6ca663661cca5a17aa430b788ee3733d26f4c7eae957e389b08225` |
| `pages-11-1.png` | `7fb47893aa230d4561690d9c7802dbc12e5dbf258dfb1856c9bef0bd6ea41fc1` |
| `pages-11-2.png` | `810360c340f10a84b33b8021987bda3158ee63932e1c594be46caa33f91d7d91` |
| `pages-12-1.png` | `5d5061944f99969fb3331085014b5bb52c63362a9a15e43661117f9c5d4bfb58` |
| `pages-12-2.png` | `465630100b77f3f8c273499285d9d78c7ae3ae9b1fd32bce561ebb66c9f6257a` |
| `decks-10-1.png` | `ae56698e08f734f4294eb7f4a8a673cb79eb3f20c2a7d62254f80ed348f984a0` |
| `decks-10-2.png` | `982a44d1f129ec2c1460a7f0117fb62cfeee4975162a1920d6dd68694e34ae17` |
| `decks-11-1.png` | `79094f9fd12eda15ba1926b83c30d4250c580da02a082b4963a63f91a9e4de70` |
| `decks-12-1.png` | `17bc5b55d05df9e2d920e9a86f58add8210dcb0f4ba30283f5bd2658bce34502` |
| `notes-9-1.png` | `c25ef3b7b3a2d74272c48c09d2ee3385acbafdd681e727c8c8f3ff74d7455d8a` |
| `notes-10-1.png` | `d4de9f8497ebbcb04348cdcf8feadc3cafc2e73b518b64c960d42e65ade4768b` |
| `notes-10-2.png` | `25864f64912a59a22286c002795d2bf3a58d42dbfce2fd40423adc3b80ab84d5` |
| `notes-11-1.png` | `b43ac77b452b659773642d46ae25e70b9d83ea25017560302d52c4a8094019d1` |
| `notes-11-2.png` | `65cc6000481b9c8bd7257a412e01265a31d88fce2c497be25737350d597e6592` |
| `sheets-11-1.png` | `cd114cae51a1113919344aa1d9a159a00280e9779faaaf285f1b89b9b4e12079` |
| `sheets-11-2.png` | `cf8c0d250a32a246380b5d5935cb4f97cd5ccdf059a74d0bfeeef28c12a5a431` |
| `sheets-12-1.png` | `dca2d2a3c59504d2942c87d2c6c3428b8cfcc9ba817ceee82d5fb85e00335e7f` |
| `sheets-13-1.png` | `09595a9f7f0eb2d23071c5ee4cc4a3640d4170b10e03996fdaac553e637d9466` |
| `database-9-1.png` | `b82d5e8e20477b04144be529cfe2dcc9acedd36d4aed44fcd7b721d066fa557c` |
| `database-9-2.png` | `3ad5443c0e3383b7e0c5d0df8794ced1b8b7d19dd6fdd4e2ea3f558f8ed5ee60` |
| `database-10-1.png` | `b6ff3e343458664d7d091333eb264c448f23ea3a258aa3994b02b19dbf0f589d` |
| `database-10-2.png` | `5074ae6212bc456c90b064f29be2d082a48f5f77cb662fc4a7a2b4a4bd004696` |
| `database-11-1.png` | `1889bcca6669b854c6f9244a3fae0a53273257072ebe007e54e38d7fe8588060` |
| `database-11-2.png` | `ebbd000932024ddbfb3b04e1a088999eb728152b1ce21a47fe94d1425b355b4b` |
| `forms-9-1.png` | `2b5635e49e383c6f66262c1ed5dec384191219b5a3763752f5b74e668d139aa5` |
| `forms-9-2.png` | `d9babc50b9f6fb7c466ae86c52ea2b952795a2da2a85e0dbfea2ba7c5f17879d` |
| `forms-10-1.png` | `02243e5b092afa013171edbafef74d76d3ef75487f2cf77c82af1316dde2d7a1` |
| `forms-10-2.png` | `240b8eebb3e7ef13174a20af8e9ceb3d08db03a21ed2f29b7d4e4fd70b6ba525` |
| `forms-11-1.png` | `9550675f066d6af79f7da89d1e473a9f46e1f7ff60173ec800a0ad4032938581` |
| `forms-11-2.png` | `4c399c0928607c28182fdb955bfc16627d6fafe90bcf8e1371c1ea4986a41427` |
| `lists-9-1.png` | `dabe6a8955b56b4105798d439dd53644ac7e439b5922463baa8ea460b8e40872` |
| `lists-10-1.png` | `d28bcb9938d8c2a9865659caeb64b6c537ce028c7894d2cf1a23f0a7d9abeafb` |
| `lists-10-2.png` | `184b756348e9564e79345efba12ad4c263c58547f5109d2a732e144deb553875` |
| `lists-11-1.png` | `2629a7bb96d5cc663a25197f58f3a5bc7cc6b4c39e259bc3276547b1951a0be9` |
| `planner-10-1.png` | `84bf62dfc596cca2c32ce270c61e6600caf29080740ba757a79b9e0ebfbd350b` |
| `planner-10-2.png` | `d022f8f763ac31cf97315bbdcbea7149e4d125ff492de694e102f3794543b7d0` |
| `planner-11-1.png` | `2c89e0e4772f59fd2b60584e0a9aca878b020bd7733ebfc1dc009bac311b8278` |
| `planner-12-1.png` | `72f4918beda2269a614895804ee315b815fd40a0216ebaeeb028771b54c6e432` |
| `planner-12-2.png` | `70281eaebe8c8c560ee7df5246a2a995dccdbe0c572138c82d773dc8294962dc` |
| `to-do-10-1.png` | `96ac8c73c52328b825fe3448f17ff9b26c1399304497c019c1a3b83b7d7e242c` |
| `to-do-10-2.png` | `11679beddf91a67a46a114e1e6cb3c7b8fb3dab0f63e4f983d0c2c01b347b51f` |
| `to-do-11-1.png` | `a0faef240b96f9423bb4659775545d97b85476ff8a7fd4e554ae9887e1398d32` |
| `to-do-12-1.png` | `26f6814b27327d683e77d40275d5f74f78a2c2791bee8820f5c479f9515f8d00` |
| `workspace-9-1.png` | `0a352e7b3c4a7ad5e144cb334ea71fc4ab1efaea2480f34b46fd9430c011cd02` |
| `workspace-10-1.png` | `65c5a103024c2530118c9c2da8597bcd1303e471574f9a9b70da4d87a6dc426c` |
| `workspace-11-1.png` | `ca286a8459a1722bb7e9c169b4e9655fdcd43695af91027d6ec88a0d5c4e556b` |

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

## Everything carried out again — 20 December 2026, night

Every full guide, simple guide and example was carried out in the newest version of each product, run from source on Linux with a throwaway profile. Every written step works. All 285 guide, example and product pictures were taken again, and the 186 that looked different were replaced.

| Product | Source commit |
| --- | --- |
| Pages | `14179ca` |
| Sheets | `d4843b7` |
| Decks | `401863a` |
| Notes | `7e7fb02` |
| Database | `d7ce032` |
| Forms | `63910a3` |
| Lists | `07b4406` |
| Planner | `f524378` |
| To Do | `ba05774` |
| Workspace | `2ce0a46` |
| Suite | `eb2e296` |

**Guides corrected:**

- Lists: a deleted list now waits in the recycle bin for 30 days. Deleting and restoring one was tried.
- Forms: a thank-you page now follows **Submit**, so **Fill in again** comes before the next answer.
- Planner: the People and Goals views were added. Microsoft Project files were added from the source; no such file has been opened for this check.
- Workspace: table of contents, icons, covers, favourites and working tables were added.

**Faults still there:** Planner counts a checklist step twice after **Enter** (the card showed 0/2 after one step), and **To Do** boxes in Notes do not tick.

**Not covered:** installed copies, Windows, macOS, and the file windows in “Bring in or save a copy” in Notes.

## Every page looked over — 20 December 2026, night

- **Layout:** all 54 pages at 1920, 1366, 1024, 768 and 390 pixels, in light and dark (540 looks). No page scrolls sideways, and no words are cut off, covered or smaller than 13 pixels. All pages were also looked over by eye at 1920, 1366 and 390 pixels. The last guide tab was off the edge at 390 pixels, so the tabs now go on to a second line.
- **Keyboard:** the Tab key was pressed through all 54 pages at 1366 pixels in light and dark, and at 390 pixels. Every stop shows a focus ring and is on screen. The ten product pictures on the home page are skipped on purpose, because the product's name beside each one is the same link.
- **Contrast and names:** axe-core found no contrast or naming problems. Its one warning, about the side panel, is the false alarm described above.
- **Still to do:** a person has not tried the website with a real screen reader.
