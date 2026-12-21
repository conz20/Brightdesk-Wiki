# Brightdesk Help — complete visual redesign brief

**Status:** Required before publication  
**Audience:** Everyday Help visitors and technical readers  
**Reference:** Craft Wiki (craft.wiki) and its public source repository, used for capability and information-architecture research only  
**Ownership:** Brightdesk original design, content, code and assets

## Current direction — 20 December 2026

The owner replaced the navy direction below. The current design uses white pages, graphite text and teal links, or graphite pages on a dark computer. The bar across the top has only the search bar and the All documentation button. The side list is the only menu, so no link is repeated. The home page leads with all ten product icons, then a picture of each product. One side list, the same on every page, opens out to show the help pages for each product. The owner pointed to craft.wiki for direction; only the ideas were used, not its artwork, words or layout. Search covers all public help pages and labels each result by type. Where the older sections below differ, this one applies. Publication still needs the owner's approval.

## Why this work is required

The current customer-facing site is a working prototype, not a release-quality Help experience. Small isolated CSS changes are not an acceptable substitute. The full visual system, navigation model and page templates must be reconsidered together. Brightdesk Help supports desktop applications for Windows, macOS and Linux, so the primary design target is a desktop browser on a desktop or laptop computer. Narrow-screen support is required as a readable fallback, not as the design centre.

The redesign is a publication blocker. Do not promote the current presentation as finished.

## Product and privacy boundaries

- Show exactly ten Brightdesk customer products: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.
- Brightdesk-AI is engineering tooling, not an eleventh customer product.
- Preserve the two separate audiences and information spaces:
  - **Everyday Help:** plain English, task-first guidance for people who do not have technical knowledge.
  - **Technical Documentation:** detailed product and system references for technical readers and people who deliberately want more depth.
- Keep the website static, read-only and independent of installed Brightdesk software.
- No sign-in, accounts, uploads, comments, public editing, cookies, visitor storage, analytics, tracking, advertising, remote AI, third-party scripts, external fonts or external images.
- Search remains local in the visitor's browser and each documentation area searches only its own approved pages.
- Browser-native translation remains the translation approach. A browser may offer automatic page translation or a manual translate command; the Help site must not try to replace, disable or imitate those browser controls. Write and structure content so browser translation can work reliably, and explain where users can find their browser's translation option without assuming every browser uses the same menu label.
- The two Help experiences are separate routes within one Brightdesk Help identity. Everyday Help must link to Technical Documentation for deeper detail, and every technical page must offer a clear route back to the plain-English guide. Readers may move between them freely; the technical area is not restricted to experts.
- Do not publish internal repository or maintainer material.

## Desktop application support — Windows, macOS and Linux

Brightdesk's customer products are desktop applications for **Windows, macOS and Linux**. The Help site is a website that supports those desktop products. Brightdesk does not have a mobile application or mobile product version. Narrow browser layouts are only a responsive reading fallback for the website.

- Design and judge the primary experience at wide desktop and standard laptop sizes first. Prioritise comfortable reading beside a desktop application, clear product navigation, search, workflow steps, tables and technical references.
- Keep tablet and narrow-mobile layouts responsive and readable, but do not let phone-style navigation, stacked mobile cards or touch-first controls dictate the desktop composition. Narrow layouts are a secondary reading fallback.
- Write shared instructions once when the steps are genuinely the same across operating systems. Where a menu name, window control, file location, keyboard shortcut or workflow differs, label the variant clearly as **Windows**, **macOS** or **Linux**.
- Show keyboard shortcuts in platform-aware form, for example **Ctrl** on Windows/Linux and **Command (⌘)** on macOS, but only when the actual Brightdesk build confirms those bindings. Never infer parity from another product or from Craft.
- Do not publish guessed menu paths, shortcut keys, file locations, settings, features or availability. Mark a platform-specific detail as unverified in internal review notes until it has been checked against a current build for that operating system.
- Avoid duplicating an entire article for each operating system when only one or two steps differ. Use a shared task flow with short, clearly labelled platform notes or side-by-side comparisons where they materially help.
- Capture genuine interface evidence separately for each operating system when the visible UI or workflow differs. Record product version, OS version, architecture where relevant, and commit/build identifier. Do not reuse a Windows screenshot as proof of the macOS or Linux interface.
- Before approving a guide, verify the instructions on every platform they claim to support. If a platform build has not been tested, say so internally and keep the guide in review rather than presenting the steps as confirmed.

## Design direction

### Approved visual direction to explore — 15 November 2026

The owner approved a richer, more distinctive Brightdesk editorial style for the Help site. This is the starting direction for design exploration, not permission to skip visual candidates or release review.

- **Memorable first view:** a confident deep-ink feature area using the Brightdesk logo tile colour `#16224A`, with local Help search visible immediately.
- **Brightdesk colour family (from the logo approved on 21 December 2026):** cyan `#5AD3F0`, violet `#7868E8` / `#A899FF`, teal `#56D0BC` and blue `#63A6F7`. Use colour to support hierarchy and product recognition, not to make every section equally loud.
- **Editorial hierarchy:** expressive display treatment for major headings, calm readable body text, comfortable line lengths and generous section rhythm. Use approved local font assets or system fallbacks only; no remote font services.
- **Use the desktop canvas:** explore a balanced content frame around the existing 1180–1240px section widths instead of constraining the entire home experience to a 900px article column.
- **Give the products presence:** larger original icons, concise task descriptions and restrained product-colour accents for exactly Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.
- **Create visual variety without clutter:** combine a strong feature area, task-led sections, product destinations and quiet reading surfaces. Avoid repeating the same white rounded card for every section.
- **Keep both audiences coherent:** Everyday Help stays welcoming and task-first; Technical Documentation stays structured for deeper reading. Both use one recognisable Brightdesk design system.
- **Preserve the business rules:** Brightdesk is free forever. Never add sign-in, customer accounts, logins, authentication, subscriptions, trials, paid versions, paid tiers, paywalls, payment or licensing steps.

The palette and principles above are the approved Brightdesk direction. The owner has selected **Bright Product Directory (Concept B) as the structural foundation, combined with Editorial Navy (Concept A)'s spacious editorial typography and restrained visual treatment**. Carry this direction into the next design implementation review; it is not final production approval. Component states, all page templates, responsive layouts and accessibility still require review.

Create a polished, distinctive Brightdesk documentation experience with the clarity and confidence expected of a finished desktop-software support site. It should feel deliberately art-directed, not like a default theme with a logo added.

Retain the recorded comparison of multiple compositions. The owner-selected direction is Concept B's clear product directory and task discovery, with Concept A's editorial navy atmosphere, spacious typography and quieter content surfaces. Review hierarchy, rhythm, typography, colour, density, page navigation, search placement, component states and small-screen behaviour together. Implement the selected direction as one coherent system across all public routes.

The approved palette is specified above. Refine the type scale, icon treatment and decorative language within that palette during the full visual review. Do not treat the current prototype styling as the finished design baseline. Use original Brightdesk marks and locally available assets. Do not copy Craft branding, page layouts, content, code or screenshots.

## Shared Brightdesk visual references

Before selecting the Help website's visual direction, review the existing portfolio sources:

- [Brightdesk Design System tokens](https://github.com/conz20/Brightdesk-Design-System/blob/main/css/tokens.css) define the current shared colour, surface, spacing, radius, focus and motion values. Use them as the first reference for visual consistency, then decide during exploration which values should map into web-specific Help tokens. Do not transplant desktop product-window widths or application-shell layouts into the website.
- [Brightdesk Design System navigation artwork](https://github.com/conz20/Brightdesk-Design-System/blob/main/assets/navigation-states.svg) is original design reference artwork, not a screenshot of a running product. It may inform the review of Brightdesk navigation patterns but must not be presented as a product screenshot.
- [Brightdesk Assets](https://github.com/conz20/Brightdesk-Assets) is the intended governed library for approved original logos, marks, product icons, screenshots and media. Its current `assets/manifest.json` is empty; its README confirms there are no approved distributable visual assets or product screenshots in that collection at present. Do not assume an asset is approved merely because it exists elsewhere in a repository. Check provenance, rights and bundling approval before using it.
- The Help site's existing SVG workflow diagrams are explanatory illustrations, not approved product screenshots. Keep that distinction visible until genuine captures from verified builds are available.

The current website's CSS palette is not the canonical Design System token set. Do not treat either palette as automatically approved for the redesign; compare and map them during the required visual exploration. Keep all customer-facing assets local and within the existing static-output privacy allowlist.

## Everyday Help experience

### Homepage

- Lead with one clear sentence explaining what Brightdesk Help is for.
- Make the main search action obvious and usable by keyboard.
- Give new visitors one clear path into the Suite getting-started guide.
- Organise the ten products by the tasks people want to complete, not only by product name.
- Use a consistent original icon or mark for each approved product.
- Show the Everyday Help / Technical Documentation distinction clearly without making technical content compete with simple everyday tasks.
- Keep cards, task labels and descriptions short and scannable.

### Product guide system

Treat each product page as a **product home**: a dependable entry point that explains what the product does and helps a reader choose the next guide. Keep the shared four-part structure, but support focused articles rather than forcing every instruction into one long page.

Every product home must provide an overview, getting-started steps, task-based workflows, troubleshooting and a visible but secondary technical reference. Explain unfamiliar words, use exact visible control names, give one action at a time, state expected results and show the reader how to return to the product home.

### Shared guide families

- **Install and update:** Suite-level installation, official release checks, adding/removing product workspaces, current update status and repair limitations. Do not write ten duplicate product installer guides.
- **Languages and spelling:** display language, proofing language, official language packs, spelling dictionaries and which products use the shared proofing tools.
- **Troubleshooting:** a searchable directory routing readers to safe, product-specific help.
- **Recovery and repair:** publish a separate guide only when the exact procedure is verified for the relevant product and operating system.

### Specialist topic guides

Create a specialist guide when a task deserves a distinct route and Brightdesk has a verified feature to document. The Decks slide-show guide is an example. Do not reproduce Craft's guide list one-for-one. AI-agent command-line integrations, Zotero, advanced presenter controls and recovery behaviour are not automatically Brightdesk features. Brightdesk-AI is engineering tooling, not a customer product or customer-facing AI agent. Do not add these tutorials unless a Brightdesk customer release implements and verifies them.

### Research and deeper reading

Technical Documentation should provide a progressive path: Suite/system overview, file formats, data and privacy, then product references for data models, supported operations, file handling, limits and known incompatibilities. Use definitions, scoped examples, comparison tables and explicit supported / unsupported / not-yet-verified distinctions. Link back to plain-English workflows.

### Homepage and search

Keep the homepage search bar prominent, keyboard accessible and local in the visitor's browser. Everyday Help and Technical Documentation retain separate local search indexes. Add entry points for shared guide families without pushing the search field out of the first view.

### Workflow visuals

- Prefer genuine screenshots captured from a current running Brightdesk build for instructions that depend on the visible interface.
- Each screenshot must record product version, operating system and build/commit in the internal evidence register.
- Use fictional sample data and remove personal details and local file paths.
- Captions must explain what the reader should notice.
- Alt text must describe the useful content, not repeat the caption.
- Diagrams may explain a concept or process, but must be labelled as diagrams. Never present diagrams, mock-ups or generated artwork as product screenshots.
- Keep every guide marked Needs review until the actual workflow has been tested and the evidence recorded.

## Technical Documentation experience

- Retain a separate visual identity within the shared Brightdesk design system.
- Provide its own navigation hierarchy and independent local search index.
- Keep system references, file formats, data and privacy, and all ten product references easy to reach.
- Use strong heading hierarchy, concise technical summaries, readable tables, code blocks only when useful, and explicit feature boundaries.
- Provide a consistent route back to Everyday Help and to the related product workflow.
- Do not mix internal architecture, build instructions, security implementation, credentials, or maintainer-only material into the public technical area.

## Shared components and states

Design and verify the full set, not only the homepage:

- Site header, Brightdesk brand lockup and audience navigation.
- Search field, empty state, matching results, no-results state and keyboard interaction.
- Homepage hero, getting-started feature, product directory and task cards.
- Product guide header, product navigation, breadcrumbs, contents navigation and related links.
- Numbered workflow steps, expected-result panels, notes and warnings.
- Image and diagram frames with captions and responsive sizing.
- Technical side navigation, reference tables and code presentation.
- Footer and cross-area links.
- Hover, focus-visible, active, expanded, collapsed and reduced-motion states.

Avoid gratuitous animation, dense decoration, oversized cards and excessive rounded panels. Use whitespace and typography to create hierarchy.

## Responsive and accessibility acceptance

Review the desktop-first experience at minimum: wide desktop and standard laptop widths. Then check tablet and narrow-mobile widths as responsive fallbacks. Confirm that:

- Navigation remains understandable and usable without a mouse.
- Focus is always visible and moves in a sensible order.
- Search is labelled, keyboard-accessible and announces useful result status.
- Text remains readable without zooming and line lengths are comfortable.
- Images scale inside their content area and have meaningful alt text.
- Tables and code do not force the entire page to scroll horizontally.
- There is no clipped content, overlapping navigation or unreachable controls.
- Reduced-motion preferences are respected.
- Light and dark appearance remain readable where supported.

## Review and release gate

The redesign is not complete until all of the following are true:

1. One approved visual direction is selected from genuinely different explorations.
2. The approved direction is implemented consistently across Everyday Help and Technical Documentation, including all page templates and shared components.
3. Every public route has been inspected at relevant desktop and narrow widths.
4. Keyboard, focus-visible, contrast, search, image-alt and reduced-motion checks pass.
5. Real product screenshots are present where required, with evidence recorded; no mock screenshot is used.
6. The Jekyll build, Markdown link check, regression tests and generated-output privacy allowlist pass on the exact branch head.
7. The README and this brief agree about what is complete and what remains.
8. No merge, deployment, domain or DNS change occurs without the appropriate explicit approval.

## Research notes

Craft Wiki demonstrates useful capability patterns: a focused landing page, a browsable app directory, clear app categories, consistent guide families, a persistent app navigation model and detailed workflow pages with supporting visuals. Brightdesk should adapt the usability lessons to its own ten-product scope and static, private-data-safe implementation. Craft's authoring portal, sign-in flow, third-party identity, product catalogue, visual identity and assets are not part of the Brightdesk design.

## Design and verification tools

Use specialist tools when they are connected and available, with each tool limited to its proper job:

- **12ui Design:** required visual exploration and design-to-code workflow for the full multi-page redesign. One CLI installation attempt was made on 14 November 2026 with `npx -y @12ui/design cli install`; the npm registry lookup failed with `EAI_AGAIN`, and no `12ui` executable is available in this environment. No design candidates were generated, selected or implemented. Do not repeat the installation attempt here, claim this design stage is complete, or replace the required candidate-selection and implementation-review stages with improvised CSS. Resume the 12ui workflow when the tool is available in an approved environment.
- **MagicPath:** a supplementary desktop homepage wireframe was created from a sanitised brief in [Brightdesk Help Design](https://www.magicpath.ai/files/472346876629356544). It explores the navy feature area, local search, the two documentation audiences, all ten products and task-led guide entry points. It is a 1440px-wide wireframe, not a working website, product screenshot or approved production design. It does not replace the required 12ui candidate selection and design-to-code review, and no private repository source was sent to the design canvas.
- **Product Design:** proposed for user-flow review, alternative interface directions and prototype critique. It has been suggested for connection; do not claim it is connected or use it until the user completes the connection.
- **Figma:** proposed for editable screen designs, reusable design-system components and implementation handoff. It has been suggested for connection; do not claim it is connected or use it until the user completes the connection.
- **GitHub:** source-of-truth for branch changes, review state, commit history and exact-head CI evidence.
- **Web Validator:** may check supplied HTML/CSS syntax and bounded public pages where permitted. A CSS syntax pass does not establish visual quality, WCAG conformance or browser usability.
- **Browser context:** may inspect pages already open in the user's browser. The available read-only browser actions do not provide interactive viewport, keyboard or screen-reader testing.
- **GitHub Actions:** remains the authoritative automated build, regression, link and public-output privacy gate for each exact commit.

Do not connect a design provider to the repository or grant broad account access unless its permissions are clear and the user has approved the connection. Never send private repository content to a third-party design service unless the user explicitly approves that data flow. Prefer sanitized screenshots and synthetic content for design exploration.

## Homepage concept exploration — 15 November 2026

Three independent desktop homepage concepts were created in the connected [Brightdesk Help Design workspace](https://www.magicpath.ai/files/472346876629356544). The component code was written from the sanitised visual brief; no private Brightdesk repository source or customer data was uploaded.

| Concept | Direction | Build result | Preview review |
|---|---|---|---|
| A — Editorial Navy | Editorial typography, deep navy feature area, restrained colour, two clear help paths and a compact product directory | TypeScript/Vite build completed | Preview image retrieved and visually reviewed |
| B — Bright Product Directory | Product-led homepage, bright product tiles, strong Suite visual, local search and popular task paths | Initial build completed; follow-up build completed after removing remote font imports | Preview image retrieved and visually reviewed |
| C — Task First Workspace | Task-led entry point, quick actions, product filters and distinct Everyday Help / Technical Documentation paths | TypeScript/Vite build completed | Preview image not retrieved; the MagicPath external-agent API quota was exhausted before image retrieval |

All three component builds completed. The two reviewed previews show the intended contrast: A is quieter and more editorial; B is more colourful and product-led. C has a task-first information architecture, but it still needs visual inspection before any comparison or selection.

**Preview-only limitations and privacy checks:**
- The components use invented monogram tiles as placeholders, not the official product icon assets or real product screenshots. Replace them only with approved original Brightdesk assets during the source integration stage.
- Concept B's component and global stylesheet have no Google Fonts import after refinement; it uses system font fallbacks.
- Concepts A and C use system font stacks in their component styles, but their generated MagicPath scaffold still contains its default Google Fonts import in `src/index.css`. This must be removed before those previews are treated as privacy-compliant reference builds or before any code is reused.
- No logins, accounts, paid features, payment flows, telemetry, cloud sync or customer data were added. The search controls filter only the local sample content in the prototype.
- These are design concepts, not approved screenshots of the Brightdesk desktop software and not a replacement for the required 12ui candidate and design-to-code workflow.
- Do not copy MagicPath-generated code directly into the private Wiki repository. Select the visual direction first, then implement it in the existing Jekyll source with tests and exact-head build evidence.

## Craft Wiki research translated into Brightdesk decisions

The public Craft Wiki was reviewed on 14 November 2026:

- [Craft Wiki homepage](https://craft.wiki/) presents a clear directory of its app family, grouped into broad areas such as graphics, video, audio, office and developer tools. Brightdesk should keep its directory limited to the ten approved products and organise entry points around the jobs people want to do, rather than adopting Craft's product categories or naming.
- [Craft Wiki Getting started guide](https://craft.wiki/apps/figcraft/getting-started/) uses a numbered first-use journey, explains the visible areas of the interface and gives concrete actions. Brightdesk guides should retain this step-by-step approach, use the exact labels found in the relevant Brightdesk build, and state the expected result after important actions.
- [Craft Wiki DeckCraft workflows](https://craft.wiki/apps/deckcraft/workflows/) groups instructions by real tasks, then explains controls and keyboard shortcuts in context. Brightdesk can use the same general documentation principle while writing original product-specific instructions and avoiding assumptions that every Brightdesk product has the same controls. Its VectorCraft workflow reference explicitly distinguishes Windows/Linux shortcuts from macOS shortcuts ([example](https://craft.wiki/apps/vectorcraft/workflows/)); Brightdesk should follow the platform-labelling principle only where its own current builds confirm differences.
- The Craft Wiki repository describes a searchable app sidebar with expandable guide links and the current app expanded on its pages ([source repository](https://github.com/storytold/craft-wiki)). This is a useful navigation behaviour to evaluate during Brightdesk's visual exploration. It is not an instruction to reproduce Craft's sidebar, layout, typography or visual styling.

### Brightdesk application

1. Keep the homepage directory compact and scannable, with exactly ten approved product destinations and a separate, clearly labelled route to Technical Documentation.
2. Make the current product and current guide section easy to identify in navigation. Optimise the main composition for desktop and laptop browsers, then reflow it cleanly at narrow widths.
3. Structure each guide around a task, not a feature catalogue. Use numbered steps, visible control names, expected outcomes and troubleshooting paths.
4. Use real screenshots only when they help identify the current Brightdesk interface. Until verified captures exist, retain clearly labelled explanatory diagrams and do not imply that they show the running software.
5. Keep the Brightdesk visual identity, wording, implementation and assets original. Craft is a research reference, not a source of copied page templates, code, logos, icons, screenshots or text.

The owner-supplied DeckCraft, GridCraft and WordCraft pages demonstrate overview, getting-started, install/update, workflow, troubleshooting and specialist-topic guide families. Brightdesk adapts that information architecture without copying layouts, text, images, code or feature claims. No customer-facing AI-agent, Zotero or advanced-presenter feature is implied by those references.

These observations inform the design brief; they do not satisfy the required full visual redesign, product walkthroughs or screenshot evidence.

## Microsoft documentation and Fluent design research

Microsoft is a second reference, alongside Craft Wiki, but the two references serve different purposes:

- **Craft Wiki** informs app-directory organisation, guide families, task-led workflows and contextual illustrations.
- **Microsoft Support / Microsoft Learn** informs customer-help discovery, article navigation, search, breadcrumbs, in-page section navigation and feedback paths.
- **Microsoft Fluent 2** informs the visual language of clear hierarchy, typography, spacing, surfaces, reusable components, responsive layout and accessible interaction states. It is a design-system reference, not a source of Brightdesk branding or copied components.

Research reviewed on 14 November 2026:

- [Microsoft 365 help & learning](https://support.microsoft.com/en-au/microsoft-365/) groups help by product and common customer needs, and makes install/manage and troubleshooting routes discoverable. Brightdesk should provide similarly direct routes for its own Suite and ten products, but must not import Microsoft account, subscription, licence, activation, billing or cloud-service assumptions.
- [Microsoft 365 documentation navigation guide](https://learn.microsoft.com/en-us/microsoft-365/microsoft-365-docs-navigation-guide?view=o365-worldwide) describes a hub entry point, table-of-contents search, breadcrumbs, article section navigation and page-level feedback. Brightdesk should evaluate these as distinct navigation functions: a clear route back to the Help home, a way to find a guide in the current information area, breadcrumbs showing the guide's place, in-page section links for long articles, and a simple way to report a documentation problem if a privacy-safe route is approved. Do not add a public comment system, customer account, tracking or data-collection form.
- [Microsoft 365 documentation hub](https://learn.microsoft.com/office365/) shows how a broad product family can be grouped into understandable areas and audience routes. Brightdesk should retain its much smaller, fixed product family and its own Everyday Help / Technical Documentation split.
- [Fluent 2 design system](https://fluent2.microsoft.design/) is the primary visual reference for web-friendly layout, typography, colour, geometry, iconography, elevation, motion and interaction states. Use its principles to assess consistency and usability, then map them to original Brightdesk tokens and components.

### Microsoft patterns translated into Brightdesk decisions

1. Provide a clear Help home route from every page, without making visitors depend on browser history.
2. Keep Everyday Help search and Technical Documentation search separate, scoped to their own approved public pages, and entirely local in the visitor's browser.
3. Show breadcrumbs on guide and reference pages so visitors understand where they are and can move up a level.
4. Provide in-page contents navigation for long guides. On wide desktop screens, assess a restrained right-side section navigator; on narrow screens, keep it compact and avoid taking space away from the article.
5. Make product navigation predictable and accessible, with the active product and current page visibly identified. Use expandable groups only where they genuinely reduce scanning effort.
6. Keep article feedback privacy-safe. Do not add comments, sign-in, remote forms, analytics or telemetry; a local mail link or a clearly documented contact route may be evaluated only if it fits the approved privacy and support model.
7. Apply Fluent-inspired hierarchy, spacing, typography, focus states and restrained surfaces without copying Microsoft's exact page composition, logos, icons, wording, proprietary assets or code.
8. Preserve Brightdesk's permanent product and business rules: the integrated Suite plus exactly Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace; always free; local-first, private and offline-capable; no customer accounts, subscriptions, paid tiers, telemetry, advertising, cloud collaboration or document uploads.

Microsoft's documentation and design patterns are research inputs, not proof that a particular Brightdesk feature exists. Every customer instruction must still match the current Brightdesk source and, before being marked Verified, a genuine product walkthrough on each claimed operating system.


## Live Craft Wiki reference review — 15 November 2026

The live Craft Wiki homepage and navigation were inspected again on 15 November 2026. Record the following as usability observations, not a visual or structural template to copy:

- **Clear first message:** the homepage leads with one expressive editorial headline and a short explanation of what the documentation helps people do. Brightdesk should keep its own clear Help headline and put the local Help search in the first view.
- **A browsable directory:** products are grouped under understandable work categories. Each directory entry combines a sequence number, a short role/category label, product identity, icon and one-line purpose. For Brightdesk, use exactly the ten approved products, their original icons and short truthful descriptions. Do not invent product categories that do not match Brightdesk's real capabilities.
- **Searchable persistent index:** the reference provides a product-search field and a long app index with product-specific guide links. Brightdesk should use a compact, keyboard-accessible, locally powered index that keeps the current product and its verified guide families easy to reach. Everyday Help and Technical Documentation must continue to use separate local search indexes.
- **Consistent guide families:** the visible index exposes familiar entry points such as Overview, Getting started, Install and update, Workflows and Troubleshooting, with focused specialist topics where they exist. Brightdesk should use the same predictable information pattern only where the corresponding Brightdesk content and features are real and verified.
- **Product context on guide pages:** preserve a clear route from a focused article back to its product home and related tasks. Use the article's actual task as its heading; avoid making visitors decode internal feature names.
- **Editorial hierarchy:** the reference separates the main introduction, directory categories, product entries and footer information. Brightdesk should keep this sense of hierarchy and whitespace while using its approved navy and original Brightdesk colour family, type choices, component shapes and assets.

### Brightdesk-specific translation

1. Keep the chosen combination: **Bright Product Directory structure + Editorial Navy typography and visual restraint**. The live Craft page reinforces the value of a recognisable product directory and navigable guide families; it does not replace the selected direction or authorise copying its UI.
2. Design the homepage, Everyday Help, Technical Documentation and product guide pages as one coherent system. On a product article, the current product should be obvious and its related guide navigation should remain discoverable without overwhelming the reading column.
3. Use only the ten approved Brightdesk products: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace. Brightdesk-AI remains engineering tooling. Do not add a broader catalogue, third-party products or mobile editions.
4. Keep all visual assets original to Brightdesk and locally bundled. Do not reuse Craft icons, screenshots, logos, fonts, CSS, source code, copied page compositions or article wording. Do not add remote fonts, external images, third-party scripts or network search.
5. Do not copy Craft's editing portal, sign-in links, Discord/community integrations, account model, third-party app listings or AI-agent workflows. Brightdesk Help remains static, read-only and account-free for every reader.
6. Treat Craft's screenshot-heavy tutorials as a reminder to make procedures visually understandable, not as evidence for Brightdesk. Brightdesk screenshots must come from a current running Brightdesk build and have version, operating-system and commit evidence; diagrams and design mock-ups must remain labelled as such.

The Craft page's structure was reviewed from the live page's accessible content and navigation, and its public descriptions of guide families and workflow articles. This is an information-architecture review; it does not claim a pixel-level visual audit or approval of Craft's implementation.


## Product-guide page comparison — 15 November 2026

The current Craft Wiki WordCraft, GridCraft and DeckCraft workflow pages were reviewed alongside the corresponding Brightdesk Pages, Sheets and Decks guides. This comparison informs the reading experience only. Craft's command names, feature lists, keyboard shortcuts, file support and workflow claims are not evidence of Brightdesk behaviour. Craft's public repository README also warns that many of its own app guides are still scaffolds and need review before being treated as complete documentation.

### Page patterns worth adapting

- **Task-led section titles:** name each section after the outcome a reader wants, such as creating, formatting, organising, saving or presenting. Avoid vague headings such as "More features".
- **A short explanation before the steps:** tell the reader what the task does and when it is useful. Keep the introduction in plain English.
- **Numbered actions:** use one clear action per step, with the exact visible Brightdesk control name. Include a result or check when the reader needs to confirm the action worked.
- **Useful visuals beside the relevant task:** place a genuine current-build screenshot close to the step it explains. Use a labelled illustration only when it explains a concept or sequence; never imply an illustration is a product capture.
- **Focused reference material:** use compact tables for real choices, supported file formats, platform differences or keyboard shortcuts only when the facts are verified. Keep caveats beside the relevant choice, not hidden at the bottom.
- **Common questions and next steps:** finish a task with the likely problem, a safe next step and links to related guides or the product home.

### Brightdesk page structure to carry into the redesign

1. **Product identity and overview:** original product icon, product name, one-sentence purpose and the current capability boundary.
2. **Getting started:** a short first-use route with expected result.
3. **Task navigation:** a visible contents list for the current page, with concise task names. Long desktop pages may also use a restrained secondary contents rail where it improves orientation; it must not crowd the article or duplicate the main product navigation.
4. **Workflow sections:** each task gets a clear heading, short context, ordered steps and a nearby visual or result note when useful.
5. **Examples:** use small, fictional examples grounded in current Brightdesk capability. State what the reader should see at the end.
6. **Troubleshooting:** plain-language symptoms and safe, reversible checks. Never recommend deleting local data or resetting a product as generic repair.
7. **Technical hand-off:** a clear but secondary link to the matching technical reference, plus a route back to Everyday Help.

### Navigation and layout requirements

- Keep the site-wide Brightdesk Help identity and the distinction between Everyday Help and Technical Documentation.
- On product pages, make the current product unmistakable and keep its relevant guide destinations discoverable. Show current-page state clearly; use breadcrumbs or a simple back link so the reader can return to the product home.
- On wide desktop, favour a balanced reading layout: a compact product/guide navigation area, comfortable article measure, and optional page contents navigation only where it helps. Do not simply reproduce Craft's sidebar or app index geometry.
- On narrow layouts, keep the same destinations accessible through a simple, keyboard-usable collapsed navigation. Do not hide essential links behind hover-only controls.
- Preserve independent local search for Everyday Help and Technical Documentation. Search must not transmit the visitor's query to a remote service.
- The guide pattern must work for short pages as well as long ones. Do not force a sidebar, contents rail, table or screenshot into a page when it adds no value.

### Accuracy guardrails from the comparison

Brightdesk Pages, Sheets and Decks guides already include simple examples and expected results. Preserve that plain-English approach and improve its visual hierarchy; do not import Craft's richer word-processing, spreadsheet or presentation capabilities. For example, do not add Craft/WordCraft collaboration, Zotero, mail merge, macros, advanced formula functions, animations or slide effects unless a Brightdesk customer build implements them and the relevant platform workflow is verified. Keep all ten Brightdesk product guides at **Needs review** until the required running-desktop walkthroughs and evidence are complete.

### Research sources

- Craft Wiki [WordCraft workflows](https://craft.wiki/apps/wordcraft/workflows/), [GridCraft workflows](https://craft.wiki/apps/gridcraft/workflows/) and [DeckCraft workflows](https://craft.wiki/apps/deckcraft/workflows/), reviewed 15 November 2026.
- Craft Wiki [public repository README](https://github.com/storytold/craft-wiki/blob/main/README.md), which cautions that many app guides remain scaffolds.
- Brightdesk's current [Pages](https://github.com/conz20/Brightdesk-Wiki/blob/reconcile/customer-help-main-2026-11-14/docs/products/pages.md), [Sheets](https://github.com/conz20/Brightdesk-Wiki/blob/reconcile/customer-help-main-2026-11-14/docs/products/sheets.md) and [Decks](https://github.com/conz20/Brightdesk-Wiki/blob/reconcile/customer-help-main-2026-11-14/docs/products/decks.md) draft guides. These customer guides remain Needs review.

## Proposed Brightdesk product-directory groups — 15 November 2026

The live Craft directory demonstrates that categories help visitors scan a larger product family. Brightdesk has only ten approved customer products, so its grouping should be compact, task-oriented and based on current Brightdesk guide content. The following is the preferred information-architecture proposal for visual exploration; it does not change product names, capabilities or the approved count.

| Directory group | Products | Reader's goal |
| --- | --- | --- |
| **Create and communicate** | Pages, Decks, Notes | Write documents, prepare presentations and capture information. |
| **Work with information** | Sheets, Database, Forms, Lists | Calculate values, structure records, collect responses and organise information. |
| **Plan and organise** | Planner, To Do, Workspace | Plan projects, manage personal tasks and keep project information together. |

Keep the Brightdesk Suite getting-started guide as a separate, prominent starting point above or beside the product directory. It is a Suite guide, not an eleventh product. Keep the three groups visually distinct but avoid a wall of oversized cards; use compact original product marks, clear names and one-line task descriptions. On a narrow screen the groups may stack, but the desktop composition remains the design priority.

Before implementing the grouping, check that every one-line description remains aligned with the current product guide and product source. Do not create new features or imply that a product supports an unverified task. Brightdesk-AI, developer tools, third-party products and mobile editions do not belong in the directory.

The category names and arrangement are proposed for the next design review, not final visual approval. They should be tested in the required design exploration rather than implemented as an improvised CSS redesign.
