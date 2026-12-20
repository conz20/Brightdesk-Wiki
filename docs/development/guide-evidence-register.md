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
| Pages | `803b0eb892d61ede87baf4f207ed10b91cda9534` | `71be883e0f740aa469d8e0a4507cd49c8ae5d78746b2b4695ccbaaddfa023440` |
| Sheets | `9b053cfe4a92e9103500d9d49604d9391c596c08` | `bc7cd867d2565dec096f36c61ce3569f3559f5beadc729f8495e31269eafa9d5` |
| Decks | `90957b98cff4316cc5c08cef48310f850333188c` | `25ed179dd295165e97e46807caa64b4ea15e12951e76146a95d1c3c53e0f072f` |
| Notes | `47e875f3143c1f0034c5df7ed54a8c2e0d389e6c` | `c1a7825ee7db750d7c909836257e3caa2f33ad9f92f98391ce7938c3af2fb7a6` |
| Database | `95239d7d4778bf0295aa57322eb60a8f2f5de589` | `01d24bb75af975536306b49673aeaf8e01bb1d5f76ddb0520feeeecac53060e9` |
| Forms | `bfcad847b14ba1d5e5091f529ef285cdc24f80a7` | `7f7e5aea2c628d227d9603c97530dcc0ab53d044ae237b05d4503e85c01f551b` |
| Lists | `7ca0d58a816afa57bc7d7dec3f0081210b3a4f70` | `542418acf2407fd86b143868d6ce1d06aa07a2256060feb062979beebe1a9c3d` |
| Planner | `40fc6ecb7c53d6be9553f6471e4ffca6c0554aa3` | `1c084cc173d4cd6812fbef7ca8aebc81ad5fba7ada485f43d3243cf0911b8c6d` |
| To Do | `3fafceaf9d5cc4694a67744d4264005cd92a3c97` | `d87d3168b16045e98b02eef4c54fca6e19de91df13f872d4a5fb8b8d13f29c61` |
| Workspace | `5d8097aa517ee8f3dfa7b77b8983d2b074c0b82b` | `6ee4d9270c9a0728f77f8c5a7623e367632fbd00443b3798a42e9c1b38722b3a` |
| Pages (dark) | `803b0eb892d61ede87baf4f207ed10b91cda9534` | `27fa52fd1ba15a10e02e5f50dbd542b74d2e781fe8b6425f94d408fc26e5959a` |
| Sheets (dark) | `9b053cfe4a92e9103500d9d49604d9391c596c08` | `8cb71f24ca3b89c9f13cccce1d9038eea05bb29db216bd3d23de3595ccdfb0f4` |
| Decks (dark) | `90957b98cff4316cc5c08cef48310f850333188c` | `767076f89d38cf83655752815e3b132c33ace3cae02c64d1f0f662b728ef641b` |
| Notes (dark) | `47e875f3143c1f0034c5df7ed54a8c2e0d389e6c` | `9c576bdd714831cc3ea809562efadb82af8770fb0d9e76069968555b68254f01` |
| Database (dark) | `95239d7d4778bf0295aa57322eb60a8f2f5de589` | `4d9bbedb3c8317f86ab248130ccd39bc0fe6d153dd588dd12fb9fcf97fd43879` |
| Forms (dark) | `bfcad847b14ba1d5e5091f529ef285cdc24f80a7` | `59bf12681e33acb256aa35aa95c885769c19885351475ecf963584bdbbb085e0` |
| Lists (dark) | `7ca0d58a816afa57bc7d7dec3f0081210b3a4f70` | `fa8307d94f8fbe4056cbf99ec557fc172fea5e9a3150f504bdb61104d5a0689c` |
| Planner (dark) | `40fc6ecb7c53d6be9553f6471e4ffca6c0554aa3` | `5d2c7cf8b44bbcfea01e66b230358c07d0796ad9af416f55464d26692730e056` |
| To Do (dark) | `3fafceaf9d5cc4694a67744d4264005cd92a3c97` | `7c8afe95664a385d5b83e518d3cb4d917b73ce68255d530b17f7314cece3b638` |
| Workspace (dark) | `5d8097aa517ee8f3dfa7b77b8983d2b074c0b82b` | `8471c6e7f749cb30138ba6dd635097eb42a03808fb96bf39fa199bc29d5efbc0` |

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
| `pages-1-1.png` | `ab9eb6540b1bb038c8b6518930d277938f671b1fb4b167eedf593d9e3f61ed61` |
| `pages-2-1.png` | `990d6cbc20f787ad8869cd7b30e2b5f6e8157b8c67a9e7ab17bd548c41e08925` |
| `pages-2-2.png` | `87f48349a341849881e456c0d1e654cec01bcd1f9db7250819605d7264df3cc6` |
| `pages-3-1.png` | `bc67a897bced62d8d49aaac880649f912f8d728a7a6221d6013e3c49c6a0342e` |
| `pages-4-1.png` | `8f53b396564948929d4a81572778d9183bc534d0c0203f19479f02fd38ed7f22` |
| `pages-5-1.png` | `5b801ed728adf8ea5d8db6e277196e4fa4f926e301920cafe0bab22a7f374c2b` |
| `pages-5-2.png` | `b65514ca7794a2aaef9db5a2546d8f030ffe6f2de99716135bc7d58ac3984d80` |
| `pages-6-1.png` | `19daa0b6939eea98704a8d2a120bb5e1489479b2ef8cbb16396967b44702afaf` |
| `pages-6-2.png` | `7824554b4e623a2b8381ce91036e0bb32645b79aff76cbfb9e735939520b9ea0` |
| `pages-7-1.png` | `32d010beeddc7d9b38a5cfe1b0d7f64257c2e2c1a1b6100d145eb361cb970e56` |
| `pages-7-2.png` | `e96ac2decef313d0805ca42a56219da5606702c2364c3c0c59cc7206ee5d4288` |
| `pages-8-1.png` | `70a9478855e7a089af2ea62c62805ac713e64363528b36988910895fdabf467e` |
| `pages-9-1.png` | `93750785ebe7c0b5171b27e74b7a793a6cb97cd06a54eb1bab873a86b582401c` |
| `decks-1-1.png` | `f10a1c81e405bc8db022259f0d6270b2415f030f3341177114bf47624bd7d6c8` |
| `decks-1-2.png` | `d9bbc4ad28520ade93ea19e1585b6ea48e243fbaf5b49afd1078742dfb5c0280` |
| `decks-2-1.png` | `feaffb562b2df30269c185622b716fffde8dacaf5493478c81b61ebe551d3db8` |
| `decks-3-1.png` | `6401f625e82be0c5b6f47ee5280a8869127685a4c8b0fd0114a243c761773861` |
| `decks-3-2.png` | `3cdad9ef9b7afcae5e37db9097621aabe66f70ada813da5afb11be7f689f8c15` |
| `decks-4-1.png` | `2a551200d5619c10767af310949a3533e40fe7b20029f41fc53f01abff729425` |
| `decks-5-1.png` | `72dd8447186a0af6bbfa551763b9af23265e3df37a24c6312dce3e906d230b81` |
| `decks-5-2.png` | `1515c001ddf8990fe8c55012934c784c089fd08f9cb67f53046f388ea11f5d52` |
| `decks-6-1.png` | `e15a2876b10a75008c4bf8f05c2594ac270468bc45ba2eceb0643deec8e359cc` |
| `decks-7-1.png` | `a12f864a94c008d21f5d198aea90e7a4fd533534802dedbf6da5a008552bdc2b` |
| `decks-8-1.png` | `554e7f4c2eeda45b108682c6db28406fb7d0bb9925eced3b2a7181d7121e51b4` |
| `decks-8-2.png` | `0be9037d47691a61ce07af4da5a5c1c282f8d629fefedb46dfda91f312b75a37` |
| `decks-9-1.png` | `50e3d73065b8426611e422e3653431a4774d213d0b4da2d1551dc3145b1d635c` |
| `notes-1-1.png` | `e2977167d56d1228839994069d6d556ad0d9c598dd3676e688dcb477ebb371db` |
| `notes-2-1.png` | `761917e24c0e148b492b862dc0fd7e5986265bb1fc309a7f9a3c4326394d446b` |
| `notes-2-2.png` | `05bce999614ceabf4f9866c1cade5e1fbb8d210070966f54bdc5aec64d82c711` |
| `notes-3-1.png` | `4253eff001c1b0eb8c4903f4dd0bf6c1437d7224c481e9a22c5cefebf1162399` |
| `notes-4-1.png` | `3ca63d69b4750889d1a2855f648994ad21ccbccc7ad7cdb0ac684891190a0338` |
| `notes-5-1.png` | `68001fc7ed6ef8955a5e4050691b58ad32846f8d99cd79947806af4f6635c785` |
| `notes-6-1.png` | `7b4d176a6c95a79a0ecc83946149fe68db63695bf77b20f9f7cd07e980a75b82` |
| `notes-6-2.png` | `74888feedb9c577194042b5bf17e64e22f9ba33b9ad5d5cabfe507cbe3fca8f8` |
| `notes-7-1.png` | `221c2377ea9db19f578bb570d0fdff896072162412e15092fe5da95619591a9a` |
| `notes-8-1.png` | `39280b39308ab941cdb498abea33a4a8861be684bb92abba26770d330450804e` |
| `sheets-1-1.png` | `a386400a19c239d3bba714448d9592145e7d6809991c1fdaf5b877eb79551192` |
| `sheets-2-1.png` | `6c0367edb6d26f44a74fc3d89ac0d855c68ce0932c40559a5fcdc1eddfc25d71` |
| `sheets-3-1.png` | `068be5382ebeef0e1fae888aab5cc4656e4aa662695c3ada3aaf60edab636ce7` |
| `sheets-3-2.png` | `b71dbd1305107c51cf417891f174941d5c3bbcd76ee8dfc6715cb52e0615b406` |
| `sheets-4-1.png` | `6f401a2e422d5a2e54049ad4b6d454e75e389fad608bff4be919520723dc34b5` |
| `sheets-4-2.png` | `3de7ad469916d81ea6aeda48c818df1a0e7d74e97cdd08040c3f88a1cace6306` |
| `sheets-5-1.png` | `b55d8a8a26c043db7a94669fbf4bf5823348bfcfd140e5f2c986079dcffa2790` |
| `sheets-6-1.png` | `883b7ffbc6be079f4e2e75a40341dd0f455dd57c5ff4cf93ed427d829756c380` |
| `sheets-7-1.png` | `ee0d2d49d7c09d9c78a466ff7b08e15e41082cbb0727942cf2daf978f6739654` |
| `sheets-8-1.png` | `e52264642d9b09fd8251c7ed1ade25e8b0644766d559eb2934ff8e5c9b2368d9` |
| `sheets-9-1.png` | `4e00e307e278e71bbb3c826d5258aaa03d23dd958fdda968cf15e6d3c3b30fb3` |
| `sheets-9-2.png` | `c904c8bad93ed59ef6fdba0945914318b16ec6e92b2d06b6b12a1056c3584d71` |
| `sheets-10-1.png` | `08c2a2b855a83dbd59efe978f3228e8150a49a7623bc18418d9e8610e0c05e86` |
| `database-1-1.png` | `b6d914b908dfc93b6b40fbd19f9f8ac2a890a53484fdc66abdb0b4ac4a1af730` |
| `database-2-1.png` | `c19cc6f249f5f54f4a9332b6276b067b5415d1b01ba0657775e068b157cf7a6b` |
| `database-2-2.png` | `2c6558c1d1fa510316b275721362a9cb64f394369457141cf30ab2e07a179e36` |
| `database-3-1.png` | `aa1c2481c8960a690d772c3f8cf10931cb2fbd13eb085d266c33682a22bd651f` |
| `database-4-1.png` | `a1f70926198783c05c8b6b7fb8c90a289fef09513333f5eb56fd3a822760e605` |
| `database-5-1.png` | `046aaa847ac2f54e4164fc04c599054d9efe712ac4278c230738c27d8989408d` |
| `database-6-1.png` | `4e266268e6170ecd4fb354dd72d79fd51e061b166adb73917d6e728e7eee5c8b` |
| `database-7-1.png` | `fad2d93213b91480f82fbacb67b6d0995469bc4a5708c31af577994e8d8e265d` |
| `database-7-2.png` | `72f0eb98b00b0a7924eaa56de78f181a7c7f73b202f8f4cf0f6fc704925c3200` |
| `database-7-3.png` | `a358a4adca6537dc0e26e93e385642f083e085858083b2759c224b66163052d2` |
| `database-8-1.png` | `b0989b6f12f8ec798e7dde983a46f322c5291c1d51bcb62579ca0d878fffdc5d` |
| `forms-1-1.png` | `f2fc8fe04cbd73ef97925c4ae9fcf4aa5d8693829b77e11426c924688a57980e` |
| `forms-2-1.png` | `54a6a1656a92f4582893e3972b71077600d7c835dc4562068eed3b84b186599d` |
| `forms-2-2.png` | `242dc83d4fd1d23ef7c7cd42eca4c93b7fb8df640289d55caa023a6af0d183e5` |
| `forms-3-1.png` | `9f57ae7fcf4b102b0f88be703496d67120a85e2df04e6a6174ec6df919335b84` |
| `forms-4-1.png` | `ac2acf26dcc06b62bbd4c9112f3d52bfe9e86e3763ce68387752bb0c2dea1933` |
| `forms-5-1.png` | `b7d2eb472d3643faa0b07ab1097c075b9c93d20f85df042dbffb1c2d3a34056e` |
| `forms-6-1.png` | `300e7e6b337a3ad2d388f2bb6d419a079d9e52e3178fe98f0019b04cd0022f59` |
| `forms-7-1.png` | `8d57461ebeb20a84d1a02c6e7a1380cf5f560c3caa19b9d29ec32ffd6a630d10` |
| `forms-8-1.png` | `ccd8680e26907a4db4560cecb5a08c743fd1f8ecd88894a364687a8b49c62ef1` |
| `lists-1-1.png` | `8e85bee961a1c37855a0f58b6a47d61dab675e5250b3afa8838a62af9a494088` |
| `lists-2-1.png` | `7c44207f639783973e1a0f5f1758407d453908978fd117993a44699be0f11434` |
| `lists-2-2.png` | `762256c9a44d9adaf35374799e6d28cbb7d6249ccd10e3e2793e372da540e2df` |
| `lists-3-1.png` | `64b2f58379997c34ff34cc25e46589c08e7bd7994098857d1b6e42cee8463039` |
| `lists-4-1.png` | `349ce766b1110bc6ece32852bb50981f419fca482060cc262e3c6711d305bef9` |
| `lists-5-1.png` | `359521921196072ff7f690e9813968dd27979bda345d7a660edd6e6ccf0857c8` |
| `lists-6-1.png` | `b51c41432a36ca1343a5d113ff541f9d7163b696e30df17ccc100eb825328d40` |
| `lists-7-1.png` | `73c26c387b88ef5891f03a5c5042f7d3bbe738153d7e07b59903088f250a93ac` |
| `lists-8-1.png` | `fd4c52f72ba0694e3b7b6074fd596e9ac35e9c2c43a0d4ddb401d32b7677c55b` |
| `planner-1-1.png` | `6a4dfd2639005446cb23861d08cfc45d3ed3fb957ff54ee43151fdd8293e2219` |
| `planner-2-1.png` | `991204ef5864eba9ade9c1cccd0d9bb1c606bc45ffe8f81f6aa0cd156145b03b` |
| `planner-2-2.png` | `7d04ba6fb6a2d64d2059ea23330983a4d6feeedda7777bc7fcf5ecee700c2a49` |
| `planner-3-1.png` | `3d4212b95ae19cfd1aaefc5dd5f48dd83dbc4d9ba8306d161c862c60cab9b7dd` |
| `planner-4-1.png` | `5ed08bf751e87c8bc5ae9c9bd2a8fc31a2c7373266cd1197113727a2950e54c1` |
| `planner-5-1.png` | `7f56e0f3ceeae71369ea7bffb6aa694b7043b5f493743dcd57d1f862a257408f` |
| `planner-6-1.png` | `3e96c68b8882d3708469282d60faa10b6c857819beda7196be2c9a57ca9349b5` |
| `planner-7-1.png` | `3a326f43c8007e6503da2932431e478aa93d4fd3c94ef2b0b30123a992f35e98` |
| `planner-8-1.png` | `0778d0f3cb4e1fb9f98fe1fb379e44b24e4271ff256b19d1421abfa75356b4a0` |
| `planner-9-1.png` | `ae52e536f45bb639909aecadf1ca50a7480c68402caa273b5b5d3b2afbda024d` |
| `to-do-1-1.png` | `2aa63e41c43aa63b6ef6ba9188f2a249805dee1562237e2f75af600a061f7c54` |
| `to-do-2-1.png` | `4249112cfdcc4735fdc7e1c904e7f0cee8c09ee485a768aada7e0578e3caf7cc` |
| `to-do-3-1.png` | `e8c59c833c2465b19f37730691d450e481fc62619f7999d85c6253bf719318d5` |
| `to-do-4-1.png` | `69eb1c9fd4352cf0f9a3cb13f9ab1f309bebd1fef396edefb370f81a6ae4cff0` |
| `to-do-4-2.png` | `ce70d24697866aa318590791dbe23f828404111ebe869090fd01f3597d432fcf` |
| `to-do-5-1.png` | `82e811041ddad4100189a4c0205dfb0f2f952605f451c5a9660b5f1ec5eb68c2` |
| `to-do-6-1.png` | `8cfcc63795ff67e653bf119af44ab29a6d5b11979807333b9bbee0caa24b79ab` |
| `to-do-7-1.png` | `3b3b54acd0724b16d730c44f9e39b91b0b2007191e59f8eb7c528e59282c73bb` |
| `to-do-8-1.png` | `4fec6bce418caba12afa311a45001523bc3008c5bcfa59d2d26a03372117a472` |
| `to-do-9-1.png` | `b4b80fa30e76bdd31ed4e75c6d779dd76db7d5008a14c264a4ea7dadd325b66a` |
| `workspace-1-1.png` | `63b593ad6af89b477280f4d728efe6cf4d6daa85166cfb0ca61ce4cb67ea755d` |
| `workspace-1-2.png` | `f666d935ddb04d834c622ee5ca80ae1cce44f8495927a86003704d17a90285ee` |
| `workspace-2-1.png` | `48a1c4834345552489b4d235cbd48fc1707f9672eaa48a6d7f409e8fff4930d7` |
| `workspace-3-1.png` | `cf9db4fb211be60b219ae9b134effa3ad45a903b575b58677548a350f75bc799` |
| `workspace-4-1.png` | `9ae08020c7300f7666fd87a2fc57cdb86dff30368f14114feeb2ef650cac3862` |
| `workspace-5-1.png` | `c23c0ab9a88cc47a6bae2203362de9215d9b6b3b4c0c65deabc65f23b78df7d4` |
| `workspace-6-1.png` | `6424d76d4edf88b513f73dd28672624a739ab64863eeda60066d264b98b17d99` |
| `workspace-7-1.png` | `ecc14cee4b26fcf4c6e6e85d8279010fdc84c85d44492dcb59b130455fb19fa7` |
| `workspace-8-1.png` | `a8b5e1d1fcb0e50e77f54a24cf392cfa829a5386c87cea1549cd13abba29995a` |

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
| `database-1.png` | `56097d89306ff4f575ddb61ace007725bd2c86682d142a1a0f4811ae6ed0e22e` |
| `database-2.png` | `27c7183e53ca27bf6353fbf01cc0b921cabc6b2bc075e83eb82f6e095d63be78` |
| `database-3.png` | `040b000054f2330f52ab2242de8e4bd5bad944d3e7f35c4c9777709e707770ca` |
| `database-4.png` | `2231b16c4b46d4522dae00f6c718133f8bd7f092900ff1942556ec7adf0cdce7` |
| `database-5.png` | `d4705f67ef966ba07dff577d4bed9c8bb0b45ba4e8a5bc6a7dcf6e658d031ff6` |
| `database-6.png` | `ee0e6eb8f8139c61da1f3d50ae1f27117ae3067bf94c8f95a4e72825a3c6fd27` |
| `database-7.png` | `3ef431d5f974617edda34e2da67c0a6aa1ec75f090524411ce07b4cd9d877b9e` |
| `database-8.png` | `5f2b3fe28055f341330d495401bca7a9bb1ebc3b29408f86594d27111e8a7edd` |
| `database-9.png` | `611b048220f64e2b9496cfb737891bdd546c1ca27e061d785df9a4b2d3c35dbd` |
| `decks-1.png` | `f10a1c81e405bc8db022259f0d6270b2415f030f3341177114bf47624bd7d6c8` |
| `decks-2.png` | `8cfa32df3b70a9c39801e161ec8cb9eb3eb6a2e9f8b5adaf11bcffd1084a9105` |
| `decks-3.png` | `35a1935aaa3e30638e9f6eb196b73e72e88d060944ce10026fdad3a1342b70bb` |
| `decks-4.png` | `3de0703451dc9a036e13cacdd7567845a41db25339800efa0881f46d426ac56a` |
| `decks-5.png` | `acb1d2370cb30bc53372277b9c28207d81e8063a1b5d05a905fecd55915ab111` |
| `decks-6.png` | `075029525616619973e38853197fa6f3bcf7a001c2ee0ef42110fa1f76bc541b` |
| `decks-7.png` | `d8c6dcba72d14152f18324e9cf1dab52667c277583cb562e2293d4c7dbce47b2` |
| `decks-8.png` | `36d60d6b0453133da6979cd751d5cf1ead2666715335704823a0c24d2e29b218` |
| `decks-9.png` | `1ecd7c7e09bc31921477ae2bd032d09be3ecb43b7de484a2a8d9ce599f4459a4` |
| `forms-1.png` | `2c6bafaf6595fa01b2d56632c8c439747b23a9234c6784606734682fb6d2d129` |
| `forms-2.png` | `45b1552961709adf68d04cba3f9e2e98c084a6be9d6539226b2f1f4daf12a27c` |
| `forms-3.png` | `f1ef2461a65772ef0bfdebbf244ee33bfc430b4360be8adbd7b40da3e5198d4d` |
| `forms-4.png` | `76bb2f89acf4af41a2f06fa3561a492e4859efa88236b8ab54583589a1d37892` |
| `forms-5.png` | `cbc72915ce8da9fca71d85c4aa190e6bc588f98d07cdc1584c75997f51aef1b0` |
| `forms-6.png` | `dd6029ae91bd0b8522731c32045dd768e4b1f17b749318201389ad288c52161b` |
| `forms-7.png` | `8118e6fbd7d804d53641c25166bc26b5f7d56f0de8b6de6935eb4a88cda17b05` |
| `lists-1.png` | `cd8993dbd9420e04d4468f5726a52d05d1537b67421759056beb62ac7bde42a2` |
| `lists-2.png` | `95d135e99ff0c4831ac8944fb5fad1ba9b63054eb3a91e8ab7f2380de69619e5` |
| `lists-3.png` | `95e74c684ce28f6c3bc1a2bc528692ce50fb5c753e261b820265149f5a6aa03d` |
| `lists-4.png` | `1fe1eda1075b61eafad49e02569b737df594ece0ff66b5cc46f9b1c856b5a3d7` |
| `lists-5.png` | `c41e20edc50950a371a337697aa26495e657224fd3a840cef86230db9b850579` |
| `lists-6.png` | `202bef292692d18134782047a0e7017f490ccb8d8d70b0693413f3e46d4b8e25` |
| `lists-7.png` | `aa22c4a0d7ae58be043f4112ebe725948a3cc5c3a45d31c97a99b362870fcb53` |
| `lists-8.png` | `f91f39490932b7eeb4b9e892614cec64693ad91fdfc2bd165efda86296a3950e` |
| `notes-1.png` | `a64ccc89aab3d7a3610e79f3faf03a0126cdb9ec60a92094c403c4fff9bdf845` |
| `notes-2.png` | `a186987e026664e12967b76b4ea985b0383f220e9ac60a0f2364b260ca42281d` |
| `notes-3.png` | `3cae50f9746ff3861e5968bd87578ec5901f68051d79cda2c12cd4544290500b` |
| `notes-4.png` | `a5600f5ad5dff89c676e26de9b058a53b51140741400639d90f011bc369e1c73` |
| `notes-5.png` | `598955de8e99d8e41a2229e04d53972ba1befc15f10e054f0eb1913bae97856f` |
| `notes-6.png` | `e64584d85f87429edca5648d71b1320ce10a894681ea9a22d73861e3dde57e2f` |
| `notes-7.png` | `211dfa56b25248efefcae46305a8c3643f93d6a789beb9517ec73c506054198f` |
| `notes-8.png` | `b6fdb8d8113514e1672f92f00e4abc716819c234e04db883c5f0a2e82a8a525d` |
| `notes-9.png` | `3812f4c46796d42e979a705ea029766c7875f62cd79a84e4a8357518c6577763` |
| `pages-1.png` | `c26d1649b4e9eb9323ddcb5b8be2baa25c3fe30a097b99e060abdda3508f49b7` |
| `pages-2.png` | `9306f665f95652035668842e392a9fc56fdf26090a4f7a73f93e69bf2610c7c2` |
| `pages-3.png` | `3b3d1af47ced6e6adc42392782d499ef13860796ccf92247a11813f147a57f25` |
| `pages-4.png` | `b3b7b03ebe21b2c0ae1a842c8accda97a52073832e07ba11d543b018f3d37fcf` |
| `pages-5.png` | `41e88f4c0874dd53c6c3607c5422030aee616ea5aa6cf30106cf93859611e7e2` |
| `pages-6.png` | `1f407ccd8f36e20b7bee590c7451bdeded555f28c150175c67d1ddb231713fbc` |
| `pages-7.png` | `0746eae83868b3d6fe4a20f2f83ecc8650b346ade690e250834cee4c021eab3e` |
| `pages-8.png` | `0c0ebdaaa4f16c96d98aaade97e417492a3cd22fb308231ff86d0c37a91df97d` |
| `pages-9.png` | `f47690144d1ab548c6009b60072548f182a330b5a3fb413f53bbeb5cbe17bd07` |
| `planner-1.png` | `de3e2bacb2560a1b33fa75de46aba630565ac6f92a88e077e48b3a4086c5d0bc` |
| `planner-2.png` | `da6db03a40ee42ee79b5cca1e322fa62f62732c2f1a1dbdbe01fb46f2b268302` |
| `planner-3.png` | `4c715068debaa78199174e90d3674e81e01eca2ff76d842be60ffcceabc35adb` |
| `planner-4.png` | `5ffdcb90dd76d27917751fa07c98e4ca98a39d1debeda49a0d0502cbf8d3ad06` |
| `planner-5.png` | `d21401f0ec6f18590411ec8f27f6d7b141278c211c695a4b0a1107bd6aef58d5` |
| `planner-6.png` | `979b5dd76ebe6ce43ac194850a4be79cb2be9419f05ef6c8bd1c0adbd64d1ab4` |
| `planner-7.png` | `8c64b54e9f083d35cf9a0dda271487c03345ae5b270c8a58747753002ec1e668` |
| `sheets-1.png` | `c1e0a64e86c3a683863c4e7a1f13ad2215e8e4c255773f94c3be0f6058b689ab` |
| `sheets-2.png` | `bd8b5d483dfd116604d81792f1ae14d1ccdd25b6f5cb763427f2fcf6f4c00119` |
| `sheets-3.png` | `5e10bda548e3c260bae8a4c170155bf507890999d233492439ab4c64182580dc` |
| `sheets-4.png` | `f3ef8f5d941eca61462253fa28a9107ffd4182d5008e8f2faaad5930bf0289e4` |
| `sheets-5.png` | `3a190e3b34ca300d922d62f3e55fa2b36013177a5504700d53274880f54eb98a` |
| `sheets-6.png` | `98283c8c5888fc1831dd584751d4a6e964e566e7804581f7acc7668eb12f587e` |
| `sheets-7.png` | `8bc6d935704f7bb4ecac5b42f63c3daef704f040c187b408463ad3bf9f66b891` |
| `sheets-8.png` | `f84bd95575a819f49b478d7740882f78b0b7e0268152f0d54a807baa147966d2` |
| `simple-database.png` | `6edf6f855432a73d515d4601612d39f20f86c6d30af6ed97af63cb7da749db96` |
| `simple-decks.png` | `354b3da88149c2b6e8f9c4bd81e3c7cee66f0858f580e91f9f135a310adfe959` |
| `simple-forms.png` | `3e371412575e0651ec4db18b8ec3160351301b30b21b361c464638857b77f3a4` |
| `simple-lists.png` | `c2d716e1bafe8068e2cbfa3ead74e199c5c8bfe65b54a7ddc070192484b0dc80` |
| `simple-notes.png` | `436843e8e735df6ccf1be347300c5913feb0945dff3484433ce9c9a4d1f3d202` |
| `simple-pages.png` | `0d57a6ce712c787fbd0e16b80f74f8191a698a5897c999ed00430bdbd004e08a` |
| `simple-planner.png` | `58d32cb19d60e525d61f86df5d6def0eaf4b2ce8aca0bd67494c05ac7a07bbd4` |
| `simple-sheets.png` | `7c8ddae1152b3bea2f7d4ff39d38125bb1b6c5dae8d96c0ea9819d2325ef0756` |
| `simple-to-do.png` | `710b65bed110f0f5f1c090fd36b843df75a14ea317a47bab2875866cb30788a1` |
| `simple-workspace.png` | `ac27175c51bb275f0e1ce773701145c57a8778a95ebed54732a05652e5abc557` |
| `slide-show-1.png` | `7e0c70ac907c752434c71f97967e391073c762e57b59e5f43a9a45845fd5d4f0` |
| `suite-1.png` | `1c4e4e4d63157df34f336f2f9b83a588ccbcb8d0f001eb3409b7e0d1b6d7af41` |
| `suite-2.png` | `cb92a0234a76a5b717f83bba83878b8e7b5cc45fbf23a75011c4e38d06ced360` |
| `suite-3.png` | `d8a42af68fb5a933e995f5ca95dca26e06da57a2bcdd82908d39d9d94ffc06a1` |
| `suite-4.png` | `c401b33a76a65f1a24e67b855a3860ca55016dee450cf459ae95e63bc46a1b90` |
| `suite-5.png` | `38c35501d12a0c89a892e3ca29061bd233c31056bd5898fba74d4f37b405c47f` |
| `suite-6.png` | `5251060d4ef4ea7f0ffa27c01c78b3fc15f81a55143f8b7e940fa1dece28f6a5` |
| `suite-7.png` | `a31adfbedb59f3476bfcfefdc88298f86bc5608aff1c9c44cb4fb0646ac93d36` |
| `suite-8.png` | `9a9f150086764e474d7ce6777b019ca6c76d609b4edc23e3c8b40d40298010c2` |
| `to-do-1.png` | `0033c441c86733dc9a21cb246202e28ebb9f36cdd97529dce7930b6d70e78351` |
| `to-do-2.png` | `77acb65684a03bcfd945c9e56fd11745e87baf95fec138a0cc1cee9452f0ba42` |
| `to-do-3.png` | `ce6c33b92a4c2ade34afd63b90fd7b612979a8033aff408cd85cb4dd4c8297cd` |
| `to-do-4.png` | `87353b234e6c6963ab573aeda7fd36b1a2a4d483090cafe2dbe3641fa84f0843` |
| `to-do-5.png` | `9f35430fadb3b7b421466e791b5bdc5183e90306a23edaa9fc5eb47efe317867` |
| `to-do-6.png` | `420a9e123bc37e60d837a54904df093d7b40435af350ec4cff0ea524c0c34457` |
| `to-do-7.png` | `00effc1fef6486800e4242016ed07acaa8ead13102722a5158a496ff656ca3c6` |
| `to-do-8.png` | `3253481672e3544e0c47adb01ba9f9a8130b84b237c9b055fe576c04ff5340aa` |
| `workspace-1.png` | `de069973609ffd1e368c65ad3b12e63e36880b6ab01ee31ff1af806b67db0754` |
| `workspace-2.png` | `31c79c51293f08b0de30395123a3e5461995302c48ed5f26519325b26a8d3a9e` |
| `workspace-3.png` | `97211ce2901766899d3abfee2ec77ea6fc9d02076b36bf08cf0c25526067dbbf` |
| `workspace-4.png` | `fe2704c0a1f9d2835e9e9a492722d14be7653e95b49059f81ac78071f7e312a9` |
| `workspace-5.png` | `fd43c62502d52bdd83ada3aa24084402a0a92f1230f14c6173736680548325ac` |
| `workspace-6.png` | `f8acc63520dc355390cd9a56976228b07d77a756efc78788b589626a9cafe11d` |
| `workspace-7.png` | `12fd1fa6c1ed620ac088c0ca4d59523b5b3d3968f62f4b3e9feb3fb245b30268` |
| `workspace-8.png` | `7b87f3aabe02827955bae25f6efa020e02ae663af759b001fb351e518d55c185` |

## Technical references rewritten — 20 December 2026

The ten product references and the file formats page named features the products no longer have, and left out many they do. They were rewritten at the commits in the full-guide table. The kinds of file to save come from each product's Export page, which was opened on Linux. The kinds of file to open come from the product's file choices in source. Feature lists and limits come from each README. No file was opened or saved for this check.

| Export picture | SHA-256 |
| --- | --- |
| `export-database.png` | `fef45c6054a748ee4b20e1521d1c56c655f1f5c46aaf9d34e352b826495c6798` |
| `export-decks.png` | `1375f6498026cbbe5c92ca345b8fc3594f1f38da6339e8ec0dfc69a21ca3e2cb` |
| `export-forms.png` | `310de1810c261b37b90ac00734d53ad3cb506e00b862b882486fa5dfa74c56d5` |
| `export-lists.png` | `f72729e6f81c31ad3e75ac98678706570faf50176142f47f3a887519f1d3fec9` |
| `export-notes.png` | `2174ebd16a7a3756810ff05fd6f6ae51eea5d7cc11baecfadd64945bf3faf6e7` |
| `export-pages.png` | `580df9294725e8736794ba813d77479eb9e05e0e012bfe95e0bff1699a860afb` |
| `export-planner.png` | `41283b1f44fff50e79f9f69abe601ed246a8c9fd7bfa1c3d5164f3dff48e885f` |
| `export-sheets.png` | `d5e6628c945edd24ebf0a4a86a9c62846a595d06fbe29f87c32cc6938a41a719` |
| `export-to-do.png` | `5d4ea6301e72ceb116118eb85c64fcead94222f861f066b249879ed364d37a9b` |
| `export-workspace.png` | `7c30de236d8a7b718d0dccb8b25af0eaf26306edd2865aaa1a0965538eebd3c1` |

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
| `pages-10-1.png` | `8bdc53fdb7d8ca7541981dd171381890dcea82a849aa9f2ad1b2bb967328c366` |
| `pages-10-2.png` | `961f1862213fb229a7f15caab3c57b025c0aeee2122c826c6df3ffb299983a40` |
| `pages-11-1.png` | `4090355effdea89629520d112972450388af69035dec98d00bcc055551dba77d` |
| `pages-11-2.png` | `f118488bc26100dca51af64a6ce0819753c9d924fef6c4afa3544adf1a187141` |
| `pages-12-1.png` | `842989e024a23ec90bd7cd41c556a42bdf443a89bd7094e2197c35a67e9201fc` |
| `pages-12-2.png` | `25d04ee7589c26d8eac56d0bb764d3a3a8a0d392dcea70a1272e360edd1e2c0e` |
| `decks-10-1.png` | `fa6cc2ee09228da9ba0b238fcbbe48cf7704dca270f54e45d1cf1d507bce0efc` |
| `decks-10-2.png` | `caef2d30d44b85504022dfdd9ca7c83e15d1a9ef0e9a127d3b60788da6c5dcad` |
| `decks-11-1.png` | `fb56ebf8d29e4d2a45c44fe4dff00857afe39744a57537bfb780ffbc1486ca9b` |
| `decks-12-1.png` | `17bc5b55d05df9e2d920e9a86f58add8210dcb0f4ba30283f5bd2658bce34502` |
| `notes-9-1.png` | `552f7a4467c7efcbfe459edae8427ec6ab085a8c28957741a82082e9c89aa1e9` |
| `notes-10-1.png` | `79b3e0e56eb909d0251f1a49812a6464c225e6932f079d2ca171d52a99a655b5` |
| `notes-10-2.png` | `147a7761165c7e5d380d8939e281838018a8a9da33142341856a7b927433a4e6` |
| `notes-11-1.png` | `ee63d0dd702fee3c98c9accb48d9db2de9d7b7acafa78dbbbed773ee5c29c3a1` |
| `notes-11-2.png` | `b86c82b64aa36641b8ffb112ef7e49dc7b83cc2e109ce74b965edac89e659031` |
| `sheets-11-1.png` | `8effb0bedcb94bb59a53e21c5884e49e4b1053a3191ba68170feebb1baf72b80` |
| `sheets-11-2.png` | `2f491375990aa874fd096d5ac2be00223a1ff7e402afaa64a4e223c57779a656` |
| `sheets-12-1.png` | `ae4137ba981f6879cd3ad17ca259f3be7d8b26cbadea22c4950cd66d72c209a4` |
| `sheets-13-1.png` | `c7c4cf9421c66f059ddeb581a1cb13e185da6ffd5bc6f6a8a80a42f34d84b0f7` |
| `database-9-1.png` | `8d7c3571885d32f6f340b023335b26d9b82521923dedac1779dea24d95efe479` |
| `database-9-2.png` | `09853419fb311e6a76ad44d679379aedb2e28ea976f29f040ccde719df013f38` |
| `database-10-1.png` | `28351084a31bae0986ee152e45daab8d338f8606a74b13ad18505ff464ec3b35` |
| `database-10-2.png` | `21d77cc8d732971f6526fac3424832856196eaa050c89527f865859f60d1cae0` |
| `database-11-1.png` | `186e4d647cf9e20e3143962c02c0ae3705dda01844a94a332848afe1a9c168e8` |
| `database-11-2.png` | `47a14830452d0b96332276812df3319fc6ca43b9fee8f7089ed7103679ba657e` |
| `forms-9-1.png` | `0a72a1fb8336952f5c352e16571ae4c7df22bb7fdfad298073cfcf36b8cf2fcc` |
| `forms-9-2.png` | `5b2127f4aa18ddf1c02387b81b39b5db8a5110811d13a508b33fab00d6fe0177` |
| `forms-10-1.png` | `022fe54f59fbdbb366e1a42b2426d6e320713350af0426aa039d65803fdef42f` |
| `forms-10-2.png` | `54d304fb71a8a6eeb56b3d84b09024e8c370d41a46a249025dcd5b3b35c08a3a` |
| `forms-11-1.png` | `8a5e511d1d776140f3211580f1b6145931c3afb9e798eaebe41519622b3340f4` |
| `forms-11-2.png` | `1a226161779eb97e4885a70518e2ba03dd6d114d477be3e898fb336ca491e470` |
| `lists-9-1.png` | `2ee3b1679507c6e5a97dd684301a320240b3230a766a275437b1a410dcd7e57b` |
| `lists-10-1.png` | `1e1dd005985d8e6c8e2d6016a40efd6e34ca1e2720f52ab1d5a796f73243cf7b` |
| `lists-10-2.png` | `20d6b7ce515962922b484f011e1a547e22ae6ed19a1e8c839fa6f0a34f1feffb` |
| `lists-11-1.png` | `cd4d1db5058981e5c63de49b73ef257d59930e8c2a485fb6356b841669de3d9f` |
| `planner-10-1.png` | `8e707989c31e7c76600ae588dc306a96828333c606556cd01fbfd837024002f9` |
| `planner-10-2.png` | `61b5e91d104f96ba500bb6497d2ad4b09a7448d507184c0f44b90016588f204c` |
| `planner-11-1.png` | `91d56460dc680cff6924843ab00d9cb15e83db05055ef58904f1d23b424e46f8` |
| `planner-12-1.png` | `e123bb31895ec4b3e635dafe792b0843725e466cafb5544a1802a6e03a254372` |
| `planner-12-2.png` | `0b74605e96ce60ebf7e019f798ec4a0e620c35928e1c849a40245d65277848f9` |
| `to-do-10-1.png` | `798b91971e04d853a673aa348c2b8da4ed288ebbdd3429d2d3064c95ec9a3a47` |
| `to-do-10-2.png` | `5d6c79aaa094f0c1436875f3cc5dbdfbfe631c284841af1f5a9eca8356cf350b` |
| `to-do-11-1.png` | `46e27c22c7ec9c64a332eb5ef69b4c469abfdf5d7c7d647df30f45b42924062d` |
| `to-do-12-1.png` | `bb4d3d6504c6524179bf200a8a810c583db5b6a1b2ea9797d49feb69c6086ca2` |
| `workspace-9-1.png` | `f43c9a5b7d3c82b0bf1682813834d077d3d5cd2162b4204aca46c7b2891fa300` |
| `workspace-10-1.png` | `a2a52d3b30741a7d04dd05a6c1ecaac48aff037542284edcb3958c19fccca39b` |
| `workspace-11-1.png` | `2e382d6826eb6a46a5b715d04fb1eea1e9d83e2d2b044f51ab6f7248e135af11` |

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

## Pictures taken again with the new icons — 21 December 2026

Every full guide, simple guide and example was carried out again on Linux from source, with no failed steps. The 280 pictures that changed were replaced, most of them only because of the new icon in the corner. The Suite map now shows the new icons too.

| Product | Source commit | Where it was |
| --- | --- | --- |
| Pages | `803b0eb` | new-icon change, not yet merged |
| Sheets | `9b053cf` | new-icon change, not yet merged |
| Decks | `90957b9` | new-icon change, not yet merged |
| Notes | `47e875f` | new-icon change, not yet merged |
| Database | `95239d7` | new-icon change, not yet merged |
| Forms | `bfcad84` | main |
| Lists | `7ca0d58` | main |
| Planner | `40fc6ec` | new-icon change, not yet merged |
| To Do | `3fafcea` | new-icon change, not yet merged |
| Workspace | `5d8097a` | new-icon change, not yet merged |
| Suite | `e068b57` | new-icon change, not yet merged |

The visible product files in those changes differ from `main` only by the icon. Installed copies, Windows and macOS are still not covered.
