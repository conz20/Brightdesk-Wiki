# Brightdesk Security Policy

**Repository:** Brightdesk-Wiki  
**Purpose:** Public Brightdesk help and technical documentation website  
**Owner model:** Owner-controlled; repository access requires explicit approval for this repository and task.

## Supported versions

The public help website is maintained from the default `main` branch. Security fixes are assessed against the exact affected commit and deployed site revision. The documentation website is separate from the Brightdesk desktop applications.

## Reporting a vulnerability

Do not publish vulnerability details, exploit steps, credentials, private data or unreleased security information in public issues, pull requests, discussions or commits.

- **Public reporting:** Use GitHub's **Security → Report a vulnerability** option only when it is visible and enabled for this repository. A `SECURITY.md` file alone does not enable private vulnerability reporting.
- **If private reporting is unavailable:** Request a private reporting route without technical details, reproduction steps, exploit code, secrets or sensitive material.
- Do not include private source, unpublished documentation, personal information, credentials or private build output in public reports.

No bug bounty or fixed response-time commitment is offered. Use synthetic examples and never attach credentials, tokens, signing keys or recovery codes.

## Scope and website privacy

This policy covers the public documentation source, static-site build, dependencies, deployment configuration, links, search indexes, downloadable documentation assets and repository settings.

The help website must remain a simple public documentation resource. Do not introduce customer accounts, sign-in, forms, telemetry, advertising, analytics, tracking, customer-content uploads or remote AI processing. Do not put private repository information, secrets or internal source paths into the public site.

## Response and handling

- Treat private vulnerability reports confidentially and share details only with people explicitly approved by the project owner.
- Preserve the minimum non-sensitive evidence needed to investigate.
- Revoke or rotate exposed credentials; removing them from a later commit is not sufficient.
- Review the affected page, deployment workflow, dependency and hosting configuration.
- Record the fix commit and deployment verification.
- Coordinate public disclosure only after the issue and fix have been assessed.

## Repository access

A report, issue, pull request, fork or contribution does not grant repository access. CODEOWNERS requests review but does not enforce it unless a matching branch rule requires code-owner approval.

## Deployment security

Build and deploy only from reviewed source. Keep deployment tokens and DNS credentials outside Git, scoped to the minimum necessary access. Do not claim a site deployment or security control is active until it has been verified.
