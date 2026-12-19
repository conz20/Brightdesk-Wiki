# Brightdesk Wiki

> **Portfolio contract:** This repository follows the [Brightdesk Portfolio Charter](https://github.com/conz20/Brightdesk-suite/blob/main/docs/architecture/BRIGHTDESK_PORTFOLIO_CHARTER.md) alongside its repository-specific requirements.


Source repository for the separate Brightdesk customer Help website.

## Website address

**Customer Help:** https://brightdesk-help.pages.dev/

This is the permanent public address, and the only one to give customers. It uses the free Cloudflare Pages address, so no paid domain, subscription or DNS change is required.

Each pull request may also get a temporary preview address for review. Never share a preview address as the Help website.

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

The website provides two connected but separate reading areas:

- **Everyday Help:** simple, plain-English, task-first instructions for customers.
- **Technical Documentation:** deeper product, file-format, system and privacy references.

Each area has its own navigation and local-only search. Visitors can move between the two areas without needing an account.

## Current release status

**Reviewed: Sunday, 20 December 2026.**

- **Live:** commit [`6400612`](https://github.com/conz20/Brightdesk-Wiki/commit/6400612be30f653fe57f03fcfaa3a1666df1f1e2) from [PR #19](https://github.com/conz20/Brightdesk-Wiki/pull/19) was built and deployed by Cloudflare Pages on 20 December 2026. All ten guide pictures on the public website were compared with the files in this repository and matched.
- **Updated in PR #19:** the ten guide pictures use the current product colours, and the Suite map uses the current logos.
- **Publishing repaired:** Cloudflare had saved older Node.js and Ruby versions that overrode this repository, so new versions were not being published. Both now match the versions under [Development runtime](#development-runtime).
- **Guides still to test:** all ten product guides and the Decks slide-show guide remain marked **Needs review** until their steps are followed from start to finish in an installed copy.

### Redesign in progress

A calmer, more professional design is being prepared. **It is not live yet.** The direction chosen so far:

- White pages with near-black text and soft greys.
- One deep green-grey, mixed from teal and charcoal, for the band at the top of the homepage. Teal for links. No navy in the page colours.
- One list of products down the side of every page, in place of several menus.
- The current product icons and real product pictures. The website still shows an older icon set.
- Each product's own colour, used only on its own guide.

The existing guides, links and topics stay. [PR #8](https://github.com/conz20/Brightdesk-Wiki/pull/8) is an earlier redesign draft. It is unmerged and is not the design described here. Its proposal to move to GitHub Pages has not been approved.

## Help guide structure

Each product guide covers an overview, getting started, workflows, troubleshooting and a link to its technical reference. Shared guides cover installing and updating, languages and spelling, and troubleshooting. Decks also has a focused slide-show guide.

Everyday Help and Technical Documentation have separate searches, and both run in the visitor's browser. New pages must pass the build and privacy checks before publication.

## Design and content

Brightdesk Help must have an original, professional Brightdesk identity and a consistent visual system across the homepage, Everyday Help, Technical Documentation, search, navigation and article templates. Craft Wiki is an information-architecture reference only. Microsoft Fluent principles may inform clarity and accessibility. Do not copy either brand's logos, code, wording, assets or page designs.

Workflow illustrations are explanatory diagrams, not screenshots of running Brightdesk software. Genuine screenshots must be captured from current Windows, macOS and Linux desktop builds where those platforms are claimed, with product version, operating system and commit/build evidence recorded. Do not mark an untested workflow as verified.

## Product and privacy requirements

Brightdesk is free forever. There are no subscriptions, trials, paid tiers, fees, activation codes, customer accounts, sign-ins, passwords, paywalls or advertising.

The generated website must remain static and read-only. Do not add customer uploads, comments, public editing, analytics, visitor tracking, advertising, cookies, visitor storage, remote AI, third-party scripts, external fonts, external images or customer-data collection. Search must not send visitor search terms anywhere. Keep internal architecture, development, release and maintainer material out of public output.

The hosting provider necessarily processes technical request metadata to deliver and protect the site; do not describe that as Brightdesk analytics or visitor tracking.

## Hosting

Cloudflare Pages Free is the approved hosting route. Use the permanent address above. No paid custom domain, paid upgrade, subscription, DNS change or nameserver change is required. Do not change Cloudflare settings or DNS without explicit approval.

## Publication checklist

- [ ] Complete and approve the professional visual redesign across all public pages and shared components.
- [ ] Review every public route on wide desktop and standard laptop screens; confirm narrow browser layouts remain readable as a website.
- [ ] Capture genuine screenshots from current running desktop builds of the Suite and all ten products, with evidence recorded.
- [ ] Verify every documented workflow on each desktop operating system it claims to support: Windows, macOS and Linux.
- [ ] Complete keyboard, visible-focus, contrast and screen-reader review.
- [ ] Pass exact-head automated tests, Markdown-link checks, Jekyll build and public-output privacy audit.
- [ ] Verify the Cloudflare production deployment, HTTPS and deployed commit at the permanent customer address after each release.
- [ ] Confirm with the owner whether this source repository should be public or private.


## Development runtime

Brightdesk Wiki uses Node.js **26.14.0 LTS** and Ruby **4.0.10 stable** for validation and GitHub-hosted quality checks. Cloudflare Pages must use the same versions: if `NODE_VERSION` or `RUBY_VERSION` is set in its settings, update it whenever these change. The help website remains a separate public documentation site and does not add a customer product to the Brightdesk Suite.
