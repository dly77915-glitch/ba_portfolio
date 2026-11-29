# Technical architecture — schema v1 / V5 checkpoint
Current checkpoint 29/11/2026: gallery V5.1 + typefix, 64/64 contract tests and Astro 43 files clean; live API gallery integration verified before final blog refinement. Live release candidate build and owner-reported 16/16 UAT passed; Phase 07 preflight remains.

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
Development uses explicit `npm run dev:fixture` for populated synthetic preview (use `PREVIEW_EMPTY=1 npm run dev:fixture` for empty preview); `npm run dev` and all builds use live data. Fixture mode is refused in production. Release fetches and validates live data; never silently falls back. `publicDir` points to `public-ui/` so old files in `public/` are not copied automatically. An allowlisted static media route emits only references in published data, resolving `media/...` from `public/media/`. Validate duplicate IDs/slugs, references, status, allowed URL protocols, media and required locale fields. No raw HTML from Sheet; parse restricted Markdown and sanitize output, reject script/event attributes and unsafe URLs. Validate external media domains and embeds. Do not print entire payload in CI logs. Do not commit drafts even to rebuild branch: repo public. Do not replace live deployment on failing build.

Initial implementation on `rebuild-v1`. CI build only; no deployment until explicit owner approval and review of existing workflow/settings. Preserve old main Jekyll and original evidence. After release approval, switch Pages source to GitHub Actions and merge reviewed branch. On default branch trigger build on push and manual workflow_dispatch; optional daily scheduled refresh (proposed 02:17 UTC / 09:17 VN), no auto edit-trigger initially. Scheduled workflows can be disabled after 60 days inactivity on public repo and may be delayed. Owner can manually run workflow after a Sheet edit. Rollback via reviewed known-good release commit and deployment; content rollback also requires restoring approved sheet data or retained public snapshot.

## References
https://docs.astro.build/en/guides/deploy/github/
https://developers.google.com/apps-script/guides/web
https://developers.google.com/apps-script/guides/content
https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows

## V2 implemented boundaries
Apps Script setup is an explicit owner action; `doGet()` only reads. Profile name, brand logo, favicon, CV and content images originate in the validated payload, not UI literals. `.env` is ignored; configure `CONTENT_API_URL` with the deployment URL. One fetch per build/module snapshot; restart dev after editing Sheet. No automatic deployment is added.

## Historical editorial V5 checkpoint (27/11/2026)
Architecture unchanged; only documentation status refreshed. Snapshot comparison confirms contract, Apps Script, package files and data adapter unchanged. V5 document/file renderer suppression is not a publication policy change: current API projection/static media route can still emit referenced files; audit before release and separately approve any policy adjustment. CV remains independently in scope. Content migration next, final local Astro check, live build and release approval pending.

## Current implementation (28–29/11)
Cloudinary is current public image delivery; Sheet controls IDs, URL and optional dimensions/captions. Drive sync deferred; do not use unreliable Drive image links. YouTube privacy-enhanced embeds canonicalized by shared contract. Optional credential extension and independent project covers, nested two-level routes via project-paths/reading-navigation, gallery reference projection via contract.mjs and Code.gs. `BlockRenderer.astro` uses shared reading-image/lightbox with responsive gallery grid and caption modes; `ReadingPage.astro` shares TOC/pager across project/blog. Typefix only narrows array access; no CSS change. Sheet schema remains v1; gallery needs no new columns. Apps Script V5.1 deployed and tested; final content-only edit does not require redeploy. See DATA_SCHEMA and PROJECT_STATUS. No automatic git or Pages action. Production artifact and privacy/attachment audit still required.

## Release candidate checkpoint (29/11/2026)
Static build succeeded with 21 pages; local tests 64/64 and Astro clean. No GitHub Actions workflow observed yet. Current .env ignored/untracked, Node runtime matches .nvmrc. Homepage canonical observed correct; sitemap/robots absent from observed output. CI/Pages configuration, publication/privacy audit, workflow trigger and rollback remain release gates. See PROJECT_STATUS. No architecture or schema changes authorized.
