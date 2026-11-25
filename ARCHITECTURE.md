# Technical architecture proposal v1
Pending owner approval. No actual setup or repository inspection performed.

## Recommended stack
Astro static output + TypeScript + plain CSS tokens + minimal browser JS. Google Sheets private authoring, Apps Script public read-only JSON projection, GitHub Actions build, GitHub Pages static hosting. No runtime backend, database server, auth or React unless a demonstrated need arises. Use supported stable versions and pin lockfile; inspect installed Node first, choose supported LTS compatible with Astro.

## Flow
Owner edits Sheet -> Apps Script GET validates and projects explicitly published public fields -> build fetches JSON (follows redirects, timeout/retry bounded) -> validates schema and sanitizes content -> Astro generates locale pages, search metadata and sitemap -> CI tests -> Pages deploy. Browser reads static output only, so no per-visit Apps Script request or browser CORS dependency. Assets in approved public repo directory or trusted public HTTPS URLs; no private Drive links, no public sharing of the entire sheet. Store endpoint in Actions variable if desired, not a secret boundary: endpoint intentionally public. Never expose sheet IDs, tokens or unpublished rows. Apps Script runs as owner only with necessary read scope; if anonymous access is unavailable, stop and reassess rather than weakening account policy.

## Proposed directories
```
src/components/{shell,home,projects,credentials,blog,content}/
src/layouts/
src/pages/                 # EN routes and vi counterparts
src/styles/{tokens,base,components}.css
src/lib/{content,validation,i18n,urls}.ts
src/data/                  # generated public data only; fixtures separate
scripts/                   # fetch + validate + link checks
apps-script/               # reviewed source, no secrets
public/media/              # approved files only
.github/workflows/         # CI and release
```
Use shared locale-aware components and stable slugs. Central URL helper for base prefix; site config `site=https://dly77915-glitch.github.io`, `base=/ba_portfolio` initially. Do not hardcode base into content. Future custom domain is config + DNS/Pages change, not content redesign. Keep CSS tokens independent of data contract.

## Build and publication
Development uses explicit local public fixtures; release must fetch live and fail closed on invalid data, never silently fall back to fixtures. Validate duplicate IDs/slugs, references, status, allowed URL protocols, media and required locale fields. No raw HTML from Sheet; parse restricted Markdown and sanitize output, reject script/event attributes and unsafe URLs. Validate external media domains and embeds. Do not print entire payload in CI logs. Do not commit drafts even to rebuild branch: repo public. Do not replace live deployment on failing build.

Initial implementation on `rebuild-v1`. CI build only; no deployment until explicit owner approval and review of existing workflow/settings. Preserve old main Jekyll and original evidence. After release approval, switch Pages source to GitHub Actions and merge reviewed branch. On default branch trigger build on push and manual workflow_dispatch; optional daily scheduled refresh (proposed 02:17 UTC / 09:17 VN), no auto edit-trigger initially. Scheduled workflows can be disabled after 60 days inactivity on public repo and may be delayed. Owner can manually run workflow after a Sheet edit. Rollback via reviewed known-good release commit and deployment; content rollback also requires restoring approved sheet data or retained public snapshot.

## References
https://docs.astro.build/en/guides/deploy/github/
https://developers.google.com/apps-script/guides/web
https://developers.google.com/apps-script/guides/content
https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
