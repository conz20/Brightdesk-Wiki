# Brightdesk Wiki

> **Portfolio contract:** This repository follows the [Brightdesk Portfolio Charter](https://github.com/conz20/Brightdesk-suite/blob/main/docs/architecture/BRIGHTDESK_PORTFOLIO_CHARTER.md) alongside its repository-specific requirements.


Private source repository for the separate Brightdesk customer Help website.

## Website addresses

- **Customer Help:** https://brightdesk-help.pages.dev/ — the permanent public address. It uses the free Cloudflare Pages address; no paid domain, subscription or DNS change is required.
- **PR #6 review preview:** https://reconcile-customer-help-main.brightdesk-help.pages.dev/ — a review-only preview address, not the production website.

When the latest preview build fails, the stable preview address may continue to show an older successful build. It is not proof that the current PR commit has deployed. The source repository remains private. Do not replace the permanent customer address with a temporary preview URL.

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

**Reviewed: Wednesday, 2 December 2026.**

The customer Help source was reconciled and merged into `main` through [PR #6](https://github.com/conz20/Brightdesk-Wiki/pull/6) on **14 November 2026** (merge commit [`457408c`](https://github.com/conz20/Brightdesk-Wiki/commit/457408c41266b3e48c7487a3daf5e3666438a99c)). PR #6 is complete; it is no longer a draft.

The earlier main-branch quality run [#43587357146](https://github.com/conz20/Brightdesk-Wiki/actions/runs/43587357146) passed 96 automated tests, Markdown-link checks, the Jekyll build and the then-current public-output privacy audit. This is historical evidence for that merged source revision. It does not prove that a later redesign is merged, deployed or currently live.

The active redesign is [draft PR #8](https://github.com/conz20/Brightdesk-Wiki/pull/8), last updated on 1 December 2026. It remains **open, draft and unmerged**. Its exact-head quality run [#46607862173](https://github.com/conz20/Brightdesk-Wiki/actions/runs/46607862173) passed the recorded source checks: pinned runtime setup, documentation tests, Markdown-link checks, Jekyll build and public-output privacy checks. That result applies to PR #8's branch commit, not `main`. It validates source output only; it is not a production deployment or a live-site verification.

PR #8 also proposes changing the publishing platform to GitHub Pages. That change has not been approved or merged. Keep the existing Cloudflare Pages Free hosting arrangement and the permanent customer address **https://brightdesk-help.pages.dev/** unchanged. Do not change hosting, DNS, provider settings or publish a new production version as part of this README update.

The current main website and its actual Cloudflare deployment must be checked separately before claiming that a particular source commit is live. Keep the source repository private and keep PR #8 in draft until its redesign and any proposed publishing changes have been reviewed and explicitly approved.

## Help guide structure

The draft adds shared Suite install/update, languages-and-spelling and troubleshooting guides, plus a focused Decks slide-show guide. Product homes remain the entry points for overview, getting started, workflows, troubleshooting and technical references. These additions do not imply that every Craft Wiki feature exists in Brightdesk.

The homepage search remains prominent and local. Everyday Help and Technical Documentation retain separate search indexes. New routes remain draft content and must pass the exact-head build and privacy checks before publication.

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
- [ ] Verify the Cloudflare production deployment, HTTPS and deployed commit at the permanent customer address.
- [ ] Keep the source repository private and keep PR #6 in draft until every publication gate is complete.


## Development runtime

Brightdesk Wiki uses Node.js **26.14.0 LTS** and Ruby **4.0.10 stable** for validation and GitHub-hosted quality checks. The help website remains a separate public documentation site and does not add a customer product to the Brightdesk Suite.

## Project #4 activity notifications

This repository's GitHub Actions workflow can send a minimal activity notification to the Brightdesk Project #4 monitor in `Brightdesk-Assets`. It covers approved repository activity events, including issues, pull requests, reviews, checks, releases and completed workflows. The sender runs on GitHub-hosted runners with read-only `GITHUB_TOKEN` permissions and uses the separate `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` secret only to notify `Brightdesk-Assets`. Payloads contain the approved repository name and activity category, not issue or pull-request text, commit messages, file paths, check output, artifacts or customer content.

This is maintainer-only automation, not a customer-facing feature or runtime dependency. Delivery remains inactive until the owner configures the dispatch secret and verifies an end-to-end event.
