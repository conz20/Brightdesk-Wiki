# Brightdesk Wiki

The source repository for the separate Brightdesk customer Help website. The Wiki is an online help resource, not a customer product, desktop application, installer component or runtime dependency.

## Current portfolio and source visibility

**Checked: 1 December 2026.** The live Brightdesk portfolio contains **29 repositories: 13 public and 16 private**. This Wiki repository is currently public. The approved customer product lineup remains exactly ten products: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.

Because this source repository is public, its GitHub files are publicly viewable. Keep credentials, customer information and other sensitive material out of the repository. The static-site allowlist controls what is built for the customer website; it does not make source files private.

## Publishing status

**GitHub is the only approved publishing platform. No public customer Help website is currently verified as deployed.** GitHub Pages is the only approved future target. No GitHub Pages site, production deployment, deployed commit or public customer Help URL has been verified.

This repository is currently public. GitHub Pages is available for public repositories on GitHub Free, so the current public-source arrangement does not require a paid plan. If the source repository were ever made private, public GitHub Pages would require an eligible GitHub Pro or higher plan. Do not buy, trial or upgrade a plan. Do not change repository visibility or settings as part of this work.

Do not create, connect, configure or use Cloudflare Pages or another external hosting provider. Do not configure GitHub Pages, grant deployment permissions, create or enable a production deployment workflow, publish or deploy without the owner's explicit authorisation for that specific implementation and action. This PR does not publish the website.

## Customer-help scope

The customer-facing site is limited to:

- One Brightdesk Help homepage.
- One plain-English Brightdesk Suite getting-started guide.
- Exactly ten plain-English product guides: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.
- **Everyday Help:** four customer pages for the index, installation and updates, languages and spelling, and troubleshooting.
- **Technical Documentation:** seventeen customer pages for the technical library index, system overview, file formats, data and privacy, three shared technical guides, and ten product references.

That is **33 HTML pages**. The generated site also contains only the approved local CSS, JavaScript, SVG and image assets plus the required headers file (58 files total). Everyday Help and Technical Documentation are separate, connected reading areas with separate navigation and browser-only search.

Do not add other products or customer-facing sections. Do not publish development, architecture, repository, security, release-management, maintainer, owner-operation or administration material. Customers can browse the static site only; there are no edit controls, accounts, comments, uploads, forms or contribution features.

## Product support and verification

Brightdesk Suite and all ten products are desktop software for Windows, macOS and Linux. A responsive Help website does not mean the desktop products are available on phones or tablets.

Use the following labels honestly: Verified, Source-confirmed, Planned, Under test, Not available or Needs review. A design illustration is not a product screenshot. Use genuine screenshots only when captured from a current running product build and tied to the product version, operating system, source commit and successful verification evidence.

The Help site is separate from Brightdesk Suite and all ten products. It is never installed, bundled, linked into product UI or required for installation, updates, spelling, dictionaries, offline use or any customer workflow.

## Privacy

Brightdesk is free forever. The Help site must remain static and read-only. Do not add analytics, advertising, tracking, customer accounts, uploads, comments, forms, remote AI, third-party scripts, external fonts, external images or customer-data collection. Search must remain in the visitor's browser and must not send search terms to a service.

GitHub Pages processes visitor IP addresses and other technical request metadata for security and service delivery. Do not claim visitor metadata is never processed. Brightdesk must not add analytics, tracking or unnecessary data collection. See [GitHub's description of GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

## Build and checks

The source uses Node.js **24.22.3** and Ruby **3.4.4**. The read-only quality workflow checks:

```sh
npm ci --no-audit --no-fund
npm run check:node
npm run check
npm test
npm run links
bundle install --jobs 4 --retry 3
bundle exec jekyll build
npm run check:site
```

The workflow validates source and generated output only. It does not configure GitHub Pages or publish the Help site. Exact-head checks must pass before the source change is considered verified.

## Official publishing references

- [GitHub Pages availability and plans](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages privacy and visitor IP handling](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
