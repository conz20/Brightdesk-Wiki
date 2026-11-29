# Brightdesk Wiki

Source repository for the separate Brightdesk customer Help website. GitHub currently reports this repository as **public** (checked 29 November 2026). The Brightdesk portfolio contains 28 repositories: 13 public and 15 private. This audit did not change repository visibility or permissions.

## Publishing status

**No public customer Help website is currently verified as deployed.** Brightdesk Help is intended to use the existing Cloudflare Pages Free project, **brightdesk-help**, and its free `pages.dev` hostname. Previous preview activity is not proof of a production deployment or a current deployed commit.

Do not describe the Help site as live until the approved project settings, successful production deployment, public URL and exact deployed commit have all been checked. This PR does not change Cloudflare settings, GitHub App access, DNS, domains, repository visibility or production deployments.

Cloudflare may process technical request metadata needed to deliver the website. Brightdesk itself must not add analytics, advertising, visitor tracking, cookies, remote search, customer uploads or external scripts.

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

**Draft — not production.** Brightdesk-Wiki PR #8 remains open, draft and unmerged. Its source now defines 33 customer HTML pages and the 58-file static-output allowlist, including the separate Everyday Help and Technical Documentation areas. The existing exact-head tests and generated-output privacy audit still need to pass on the latest PR commit after the restored Cloudflare build pipeline and Node.js update.

No production deployment, deployed commit or verified public customer URL is claimed. Do not publish or enable production deployment from this review.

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

Cloudflare Pages Free is the approved publishing target for the separate Brightdesk Help website. The existing project is named **brightdesk-help** and the intended free hostname is **https://brightdesk-help.pages.dev/**. The hostname and project are the selected target; this does not mean the production site has been verified as deployed.

Keep the source repository and the public static website separate. Do not change repository visibility, Cloudflare GitHub App access, DNS, nameservers, custom domains, account settings or project configuration as part of this PR. The Cloudflare GitHub integration should be limited to this Wiki repository only. No paid domain, upgrade, paid add-on or overage is authorised.

The configured Pages build must use `npm run build:cloudflare` at the repository root and publish only `_site`. The command runs the exact Node.js check, syntax checks, regression tests, Markdown-link validation, pinned Jekyll install, static build and generated-output privacy audit. Do not claim production readiness until the existing project settings and exact deployed commit have been checked by the owner.

The customer output is restricted to 33 HTML pages, 24 local CSS/JavaScript/SVG assets and one `_headers` file (58 files total). Everyday Help and Technical Documentation remain separate, connected areas with distinct navigation and browser-only search. The public output checker in `scripts/check-public-site.mjs` is authoritative.

Cloudflare processes technical request metadata such as visitor IP addresses for service delivery and security. Brightdesk adds no analytics, advertising, visitor tracking, external scripts, external fonts or external images. Search stays in the visitor's browser.

## Publication checklist

- [ ] Keep the public static output to the homepage, Suite guide, ten product guides, four Everyday Help pages and seventeen Technical Documentation pages (33 HTML pages total).
- [ ] Keep Everyday Help and Technical Documentation as separate, connected reading areas with separate navigation and browser-only search.
- [ ] Review customer instructions against current source, tests and genuinely verified product workflows.
- [ ] Complete keyboard, visible-focus, contrast and screen-reader review.
- [ ] Pass exact-head documentation tests, Markdown-link checks, static build and generated-output privacy audit.
- [ ] Verify the existing Cloudflare Pages Free project and repository-only integration scope without changing account or billing settings.
- [ ] Obtain explicit owner authorisation for production publication.
- [ ] Verify the successful production deployment, public URL and exact deployed commit before describing the site as live.
- [ ] Keep PR #8 draft and unmerged until exact-head verification and review are complete.
