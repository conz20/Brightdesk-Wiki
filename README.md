# Brightdesk Wiki

Source repository for the separate Brightdesk customer Help website. GitHub currently reports this repository as **public** (checked 29 November 2026). The Brightdesk portfolio contains 28 repositories: 13 public and 15 private. This audit did not change repository visibility or permissions.

## Publishing status

**No public customer Help website is currently verified as deployed.** Do not advertise a customer URL or describe the site as live until the approved GitHub Pages configuration, production deployment, public URL and deployed commit have all been verified.

GitHub is the only approved publishing platform. Do not create, connect, configure or use Cloudflare Pages or any other external hosting provider. No custom domain, paid add-on, external database, account system or publishing service is approved.

The current repository tree contains the quality workflow but no GitHub Pages deployment workflow. The latest PR quality run verifies a static build and output checks; it is not a deployment result. GitHub Pages settings and the account's current plan have not been verified.

The repository is currently public, as recorded in the 28-repository portfolio inventory (13 public / 15 private). The account's GitHub Pages eligibility and plan have not been verified. If the source repository is private, public GitHub Pages requires an eligible GitHub Pro or higher plan. Do not buy, trial or upgrade a plan, and do not change repository visibility as part of this task.

Until the owner-approved privacy and plan conditions are met, keep the Markdown source in GitHub and leave the public customer site unpublished.

## What Brightdesk Help covers

Brightdesk Help supports the integrated Brightdesk Suite and exactly ten customer products:

1. Pages
2. Sheets
3. Decks
4. Notes
5. Database
6. Forms
7. Lists
8. Planner
9. To Do
10. Workspace

Brightdesk-AI and shared engineering repositories are engineering tools, not customer products.

## Desktop-only product support

**Brightdesk Suite and all ten products are desktop software only.** Supported desktop operating systems are Windows, macOS and Linux.

There will be **no mobile application, mobile app version, Android release or iOS release** for the Suite or any of the ten products. Do not create mobile product projects, mobile build targets, mobile installers or mobile product guides.

The Brightdesk Help website may reflow so its pages remain readable in a narrow browser window. That is responsive website presentation only; it does not mean Brightdesk software is available on phones or tablets.

## Approved customer-help scope

The customer-facing Help centre has two separate, connected reading areas:

- One Brightdesk Help homepage.
- One plain-English Brightdesk Suite getting-started guide.
- Exactly ten plain-English product guides: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.
- **Everyday Help:** four pages covering the Everyday Help index, installation and updates, languages and spelling, and troubleshooting.
- **Technical Documentation:** seventeen pages covering the technical library index, system overview, file formats, data and privacy, three shared technical guides, and ten product technical references.
- Local CSS, locally stored guide images and separate browser-only search indexes for each reading area.

The public static site is limited to these **33 HTML pages** and their explicitly approved local assets. The specialist Decks slide-show draft remains excluded. Do not add separate engineering, development, architecture, security, release-management, maintainer, owner-operation or internal administration pages. Do not add other products, accounts, comments, uploads, forms or edit controls. Customers may only browse static help pages.

## Current release status — 29 November 2026

**Draft — not production.** Brightdesk-Wiki PR #8 remains open, draft and unmerged. The branch is a review change, not a production deployment. No GitHub Pages deployment workflow, production deployment, deployed commit or public customer URL has been verified.

The previous exact-head quality run [#581](https://github.com/conz20/Brightdesk-Wiki/actions/runs/46072849631) passed its then-current 12-page / 37-file static-output gate. This PR update restores the separate Everyday Help and Technical Documentation areas, expands the exact output allowlist to 33 pages, and strengthens the tests so each area has its own navigation and search index. The new 33-page source state still requires its own exact-head tests, Markdown-link check, Jekyll build and generated-output privacy audit.

All ten product guides remain **Needs review** pending walkthroughs in current installed builds. No genuine product screenshots are claimed. A static documentation build does not prove that a product workflow works.

## Help guide structure

The Suite guide explains how to get started and choose among the ten approved products. Everyday Help provides the approachable, task-first route: short steps, expected results and safe troubleshooting. Technical Documentation is a separate reading area for deeper product, file-format, system and privacy references. Each technical product reference links back to its matching plain-English guide. The two areas have separate navigation and browser-only search.

Label every workflow accurately as Verified, Source-confirmed, Planned, Under test, Not available or Needs review. A successful static site build does not prove that a product workflow works. Use genuine screenshots only when captured from a running product build and tied to the exact product version, operating system, source commit and successful verification evidence.

## Design and content

Brightdesk Help must have an original, professional Brightdesk identity and a consistent visual system across the homepage, Suite guide, ten product guides, Everyday Help, Technical Documentation, separate search areas, navigation and article templates. Craft Wiki is an information-architecture reference only. Microsoft Fluent principles may inform clarity and accessibility. Do not copy either brand's logos, code, wording, assets or page designs.

Workflow illustrations are explanatory diagrams, not screenshots of running Brightdesk software. Genuine screenshots must be captured from current Windows, macOS and Linux desktop builds where those platforms are claimed, with product version, operating system and commit/build evidence recorded. Do not mark an untested workflow as verified.

## Product and privacy requirements

Brightdesk is free forever. There are no subscriptions, trials, paid tiers, licence fees, activation codes, customer accounts, sign-ins, passwords, paywalls or advertising.

The generated website must remain static and read-only. Do not add customer uploads, comments, public editing, analytics, visitor tracking, advertising, cookies, visitor storage, remote AI, third-party scripts, external fonts, external images or customer-data collection. Search must not send visitor search terms anywhere. Keep internal architecture, development, security, release and maintainer material out of public output.

GitHub Pages processes visitor IP addresses and other technical request metadata for security and service delivery. Do not claim visitor metadata is never processed. Brightdesk must not add analytics, tracking or unnecessary data collection.

## Hosting

GitHub Pages is the only approved publishing target. No GitHub Pages configuration, production deployment, deployed commit or public customer URL has been verified. The available workflow evidence is a quality/static-build check only.

If the source repository is private, public GitHub Pages requires an eligible GitHub Pro or higher plan. The account plan is unverified and no paid upgrade is authorised. Do not change repository visibility to bypass this gate. The Wiki is currently public, as reflected in the portfolio inventory; no repository visibility change is part of this work.

Keep publication separate from Brightdesk software builds and releases. The Wiki must never be installed, bundled, linked into product UI or required for offline product use.

## Publication checklist

- [ ] Keep the public static output to the homepage, Suite guide, ten product guides, four Everyday Help pages and seventeen Technical Documentation pages (33 HTML pages total).
- [ ] Keep Everyday Help and Technical Documentation as separate, connected reading areas with separate navigation and browser-only search.
- [ ] Review customer instructions against current source, tests and genuinely verified product workflows.
- [ ] Complete keyboard, visible-focus, contrast and screen-reader review.
- [ ] Pass exact-head documentation tests, Markdown-link checks, static build and generated-output privacy audit.
- [ ] Verify the GitHub repository privacy and eligible account-plan requirements without buying or upgrading a plan.
- [ ] Obtain explicit owner authorisation for GitHub Pages publication.
- [ ] Verify the successful production deployment, public URL and exact deployed commit before describing the site as live.
- [ ] Keep PR #8 draft and unmerged until exact-head verification and review are complete.
