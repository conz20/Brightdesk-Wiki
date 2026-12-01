# GitHub Pages publication gate (maintainer-only)

**Status: not configured and not deployed.** GitHub Pages is the only approved future publishing target for Brightdesk Help. No GitHub Pages configuration, production deployment, deployed commit or public customer URL is verified.

## Current portfolio and source visibility

**Checked: 1 December 2026.** The live Brightdesk portfolio contains 29 repositories: 13 public and 16 private. The Brightdesk-Wiki repository is currently public. Its GitHub files are therefore publicly viewable; do not store credentials, customer information or other sensitive material here. Excluding maintainer documents from the generated site does not make those source files private.

The customer application scope remains exactly ten products: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace.

## GitHub Pages plan gate

GitHub documents that Pages is available for public repositories on GitHub Free. Pages from private repositories requires an eligible GitHub Pro or higher plan. The current Wiki source repository is public, so the current public-source path does not require a paid plan. If the source is ever made private, re-check the owner's existing plan; do not buy, trial, renew or upgrade a plan.

Do not change repository visibility, repository permissions, GitHub account settings or billing settings in this task.

Official reference: [GitHub Pages limits and plan availability](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Publishing boundary

- GitHub Pages is the only approved publishing platform.
- Do not create, connect, configure or use Cloudflare Pages or any other external hosting provider.
- Do not configure GitHub Pages, create a deployment workflow, grant deployment permissions, publish or deploy without the owner's explicit authorisation for the specific implementation and action.
- Keep the generated customer site separate from the Suite and ten products. It is never installed, bundled, linked into product UI or required for offline product use.
- Do not advertise a customer URL or claim the Help site is live until a successful production deployment, public URL and deployed commit are independently verified.

## Customer output

The approved public output, once separately authorised, is limited to 33 HTML pages: one Help homepage, one Suite getting-started guide, exactly ten product guides, four Everyday Help pages and seventeen Technical Documentation pages. Everyday Help and Technical Documentation are separate connected reading areas with separate navigation and browser-only search. Only approved local CSS, JavaScript, guide illustrations, product icons, favicon and social-preview image may accompany those pages.

Do not publish engineering, architecture, development, security, release, maintainer, owner-operation, repository or administration material. The generated site must remain static and read-only, with no accounts, sign-in, uploads, comments, editing, forms, analytics, tracking, ads, remote AI or customer-data collection.

## Privacy disclosure

GitHub Pages processes visitor IP addresses and other technical request metadata for security and service delivery. Do not claim visitor metadata is never processed. Brightdesk must not add analytics, tracking or unnecessary data collection.

## Verification before any future publication

1. Refresh the live repository inventory and confirm the current public/private count and Wiki visibility.
2. Review the complete public-output allowlist and privacy audit; remember that the source repository itself is public.
3. Require a successful exact-head quality workflow, Markdown-link check, Jekyll build and generated-output privacy audit.
4. Obtain explicit owner authorisation for the exact GitHub Pages configuration, permissions and deployment implementation.
5. Only after approval, configure and publish from the approved `main` commit, then verify the public URL and exact deployed commit.
6. Inspect the homepage, Suite guide and all ten product guides after deployment.

No Pages settings, permissions, deployment workflow, DNS, domain or publishing configuration are changed by this PR.
