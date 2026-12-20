# Brightdesk Wiki

> **Portfolio contract:** This repository follows the [Brightdesk Portfolio Charter](https://github.com/conz20/Brightdesk-suite/blob/main/docs/architecture/BRIGHTDESK_PORTFOLIO_CHARTER.md) alongside its repository-specific requirements.


Source repository for the separate Brightdesk customer Help website.

## Website address

### [brightdesk-wiki.pages.dev](https://brightdesk-wiki.pages.dev/)

[![Website checks](https://github.com/conz20/Brightdesk-Wiki/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/conz20/Brightdesk-Wiki/actions/workflows/quality.yml?query=branch%3Amain)

This is the permanent address, and the one to give customers. It stays the same when the design changes. The first address, brightdesk-help, still opens the same website, so older links keep working. It is hosted free on Cloudflare Pages, so no paid domain, subscription or DNS change is needed.

### How it stays up to date

1. A change is added to the `main` branch here.
2. Cloudflare Pages builds and checks the website.
3. If every check passes, the new version replaces the old one at the address above. If a check fails, the old version stays up.

The badge above shows whether the latest checks passed. The [list of changes](https://github.com/conz20/Brightdesk-Wiki/commits/main/) shows a tick or a cross beside each one, including the Cloudflare build.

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

## Help structure

Every page has the same ways to get around.

**The bar across the top:** a search bar, and an **All documentation** button that goes back to the home page.

**The list down the side:** all ten products, grouped by the kind of work they do. Each one opens out to show its own help pages. Below them are the topics shared by every product:

- All simple guides
- All examples
- Start with the Suite
- Install and update
- Languages and spelling
- Fix a problem
- Technical overview
- How it fits together
- File formats
- Data and privacy

No menu is repeated. Longer pages also have an **On this page** list on wide screens.

One search covers every page. It runs in the visitor's browser, and no account is needed.

## Current status

- **Design:** white pages, or graphite ones when the visitor's computer is set to dark, with teal links. Each product keeps its own colour.
- **Simple guides:** one for each product, with a picture, tried in the products running from source on Linux. Windows, macOS and installed copies are still to be tested.
- **Full guides:** rewritten in December 2026 and carried out in the products running from source on Linux, with a picture for every task. They stay marked **Needs review** until they are checked in installed copies.
- **Worked examples:** 116, each with real pictures.
- **Ease of use:** every page was checked by an automated accessibility tool (axe) in light, dark and narrow windows. One warning is left, about the side panel, and it is a false alarm: the Tab key reaches every link there. A full guide was walked through with the Tab key. A person using a screen reader has not tried it yet.
- **Product pictures:** real, but taken from source on Linux. They are not verified screenshots of installed copies.

## Help guide structure

Each product has a very short simple guide, worked examples with pictures, a full guide and a technical reference. Full guides cover an overview, getting started, workflows and troubleshooting. Shared guides cover installing and updating, languages and spelling, and fixing problems. Decks also has a focused slide-show guide.

New pages must pass the build and privacy checks before publication.

## Design and content

Brightdesk Help must have an original, professional Brightdesk identity and a consistent visual system across the home page, guides, technical reference, search, navigation and article templates. Craft Wiki is an information-architecture reference only. Microsoft Fluent principles may inform clarity and accessibility. Do not copy either brand's logos, code, wording, assets or page designs.

Workflow illustrations are explanatory diagrams, not screenshots of running Brightdesk software. Genuine screenshots must be captured from current Windows, macOS and Linux desktop builds where those platforms are claimed, with product version, operating system and commit/build evidence recorded. Do not mark an untested workflow as verified.

## Product and privacy requirements

Brightdesk is free forever. There are no subscriptions, trials, paid tiers, fees, activation codes, customer accounts, sign-ins, passwords, paywalls or advertising.

The generated website must remain static and read-only. Do not add customer uploads, comments, public editing, analytics, visitor tracking, advertising, cookies, visitor storage, remote AI, third-party scripts, external fonts, external images or customer-data collection. Search must not send visitor search terms anywhere. Keep internal architecture, development, release and maintainer material out of public output.

The hosting provider necessarily processes technical request metadata to deliver and protect the site; do not describe that as Brightdesk analytics or visitor tracking.

## Hosting

Cloudflare Pages Free is the approved hosting route. Use the permanent address above. No paid custom domain, paid upgrade, subscription, DNS change or nameserver change is required. Do not change Cloudflare settings or DNS without explicit approval.

## Publication checklist

- [x] Complete and approve the professional visual redesign across all public pages and shared components.
- [ ] Review every public route on wide desktop and standard laptop screens; confirm narrow browser layouts remain readable as a website.
- [ ] Capture genuine screenshots from current running desktop builds of the Suite and all ten products, with evidence recorded.
- [ ] Verify every documented workflow on each desktop operating system it claims to support: Windows, macOS and Linux.
- [ ] Complete keyboard, visible-focus, contrast and screen-reader review.
- [ ] Pass exact-head automated tests, Markdown-link checks, Jekyll build and public-output privacy audit.
- [ ] Verify the Cloudflare production deployment, HTTPS and deployed commit at the permanent customer address after each release.
- [ ] Confirm with the owner whether this source repository should be public or private.


## Development runtime

Brightdesk Wiki uses Node.js **26.14.0 LTS** and Ruby **4.0.10 stable** for validation and GitHub-hosted quality checks. Cloudflare Pages must use the same versions: if `NODE_VERSION` or `RUBY_VERSION` is set in its settings, update it whenever these change. The help website remains a separate public documentation site and does not add a customer product to the Brightdesk Suite.
