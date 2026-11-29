# GitHub Pages publication gate (maintainer-only)

**Status: not configured and not deployed.** GitHub Pages is the only approved future publishing target for Brightdesk Help. No GitHub Pages configuration, production deployment, deployed commit or public customer URL is verified.

## Source privacy and account-plan gate

The source of truth is `conz20/Brightdesk-Wiki`. The repository is currently public, and the current Brightdesk portfolio contains 28 repositories (13 public and 15 private). This record does not impose an all-private portfolio requirement. Do not change repository visibility, permissions or settings in this task; publication remains a separate gated action.

If the owner later authorises the source repository to be private, a public GitHub Pages site published from that private repository requires an eligible GitHub Pro or higher plan. The linked account's current plan has not been verified. Do not buy, trial, renew, upgrade or activate a paid plan. Do not make the repository public to bypass this gate.

## Publication boundary

- GitHub Pages is the only approved publishing platform.
- Do not create, connect, configure or use Cloudflare Pages or any other external hosting provider.
- Do not configure GitHub Pages, create a deployment workflow, grant deployment permissions, publish or deploy without the owner's explicit authorisation for the specific implementation and action.
- Keep the source in this repository while publication remains blocked.
- Do not advertise a customer URL or claim the Help site is live until a successful production deployment, public URL and deployed commit are independently verified.
- The site is separate from Brightdesk Suite and its ten products. It is never installed, bundled, linked into product UI or required for offline product use.

## Customer output

The approved public output, once separately authorised, is limited to 33 HTML pages: one Help homepage, one Suite getting-started guide, exactly ten product guides (Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace), four Everyday Help pages, and seventeen Technical Documentation pages. Everyday Help and Technical Documentation are separate connected reading areas with separate navigation and browser-only search. Only their approved local CSS, JavaScript search, guide illustrations, product icons, favicon and social-preview image may accompany those pages.

Do not publish engineering, architecture, development, security, release, maintainer, owner-operation, repository or administration material. The generated site must remain static and read-only, with no accounts, sign-in, uploads, comments, editing, forms, analytics, tracking, ads, remote AI or customer-data collection.

## Privacy disclosure

GitHub Pages processes visitor IP addresses and other technical request metadata for security and service delivery. Do not claim visitor metadata is never processed. Brightdesk must not add analytics, tracking or unnecessary data collection.

## Verification before any future publication

1. Confirm the source repository's current visibility and the intended public-source or private-source publishing route without changing visibility in this task.
2. Confirm the existing account plan meets the selected GitHub Pages source-privacy requirement without buying or upgrading a plan.
3. Obtain explicit owner authorisation for the exact GitHub Pages build, permission and deployment implementation.
4. Review the public-output allowlist and privacy audit.
5. Require a successful exact-head quality workflow and production deployment from the approved `main` commit.
6. Verify the public URL and exact deployed commit, then inspect the homepage, Suite guide and all ten product guides.

Official references: [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [GitHub Pages plan limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
