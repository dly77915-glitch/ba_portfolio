# Implementation roadmap — V5 redesign continuation
Do not execute all phases in one agent run. Owner reviews each checkpoint. Architecture and schema approved; V4 implementation exists. Original phases below remain historical roadmap and release gates; use V5 checkpoints for current work.

| Phase | Work | Acceptance gate |
|---|---|---|
| 0 | Owner manual git and Node check, inspect tree/workflows/assets; reconcile docs | correct root/branch/remote; no destructive changes; approved architecture |
| 1 | Astro static scaffold, TypeScript, tokens, shared layout, EN/VI routing, public fixture adapter | local dev/build works, base-aware links, no deployment, no legacy UI |
| 2 | Home, four nav destinations, D tiles, E1, ED1, CR3/CR1, BL1 | 0/1/many fixture entries, no stretch, mobile and keyboard, no invented content in release |
| 3 | Project/article block renderer, TOC/scroll spy, lightbox, search/filters, SEO | direct routes and deep anchors, media contained, sanitized Markdown, missing locale handling |
| 4 | Owner creates workbook, Apps Script read-only projection, live adapter, validation | anonymous GET only approved fields/records; rejects bad references and invalid payload; no secrets |
| 5 | Audit old evidence/CV/certificates, migrate authorized public content | HT Beauty route preserved, assets verified, no fake posts/metrics, complete approved locale copy |
| 6 | CI build/test on rebuild-v1; preview locally | browser test at 320/390/768/1024/1440, keyboard, reduced motion, base URL, no private/fixture data |
| 7 | Owner approves merge and Pages Actions deployment, manual refresh test | live routes and SEO work, existing successful site not replaced on failed build, rollback documented |

## First agent task (only after architecture approval)
Read all handoff docs. Verify working directory, branch, remote, existing files and Node/npm versions. Report conflicts. Scaffold Astro static TypeScript on rebuild-v1 without touching main or deploying; preserve legacy evidence and skills; create theme tokens and shared layout skeleton, locale route scaffolding and local fixture adapter. Do not implement whole UI, Apps Script or live CI deployment yet. Run local build and report actual results, file tree, blockers and next phase. Do not commit/push automatically.

## Release checklist
Owner approves copy, images, privacy, certificate issuer/link, EN/VI, routes, mobile and interaction. Check no sample/private/draft data in dist and sitemap. Test endpoint outage and invalid data prevents deploy. Verify public base path, old HT Beauty URL, direct navigation, CV and external links. Confirm manual rebuild instructions and scheduled refresh limitations. Preserve a known-good release before replacing old site.

## V2 recovery checkpoint
Phase 1 passed on the owner machine before V2. V2 continues the partial frontend and implements the shared data contract, Apps Script workbook setup/projection, live adapter and fixture release gate. Workbook creation/deployment and owner Astro checks subsequently passed in V4; real content migration, current live build, responsive UAT, SEO completeness and CI/release remain pending. Never push until public asset permissions have been reviewed.

## Historical checkpoint: editorial V5 (27/11/2026)
Branch rebuild-v1, HEAD 4f5d1c5 at owner-provided git output; dirty working tree. Source reference ba-portfolio-v5-final-snapshot.zip (63 files, not full backup; 25 patch files match). 19/19 contract tests rerun on Node v22.16.0; owner runtime Node 24.22.3 remains target. V5 baseline approved, R0 applied; V5.1–V5.5 source confirmed. Local Astro check through V5.3 PASS (40 files), final local check pending. Do not overwrite owner edits or auto commit/push/merge/deploy.

| Checkpoint | Work | Acceptance gate |
|---|---|---|
| R0 | Reconcile Stitch reference with V4 requirements; update docs | Owner-approved baseline; preserve original docs backup; confirm apply |
| V5.1 | Shared tokens, base/components CSS, BaseLayout, Sidebar, Footer, breadcrumb | EN/VI navigation, Profile-bound identity/socials, neutral selected state, charcoal footer, mobile/compact logic preserved; check/test + fixture preview |
| V5.2 | Home composition, CTA/bio and featured blocks | Section order, no hard-code, real assets/neutral fallback, CTA/bio visual verification |
| V5.3 | Shared ProjectTile, Projects, Credentials, Blog | Search/filter/reset/count, grid 0/1/many, lightbox, year grouping, no fake content |
| V5.4 | Shared ReadingPage and BlockRenderer styling | H2/H3 TOC, media/zoom, native video playback, tables/code/quote, defer document delivery and check publication exposure |
| V5.5 | Responsive, 404, missing translation, regression and visual UAT | Astro check, contract tests, fixture populated/empty, live build and real assets, keyboard/a11y, privacy and route checks |

After V5.5, resume Phase 05 content migration then complete original Phase 06/07 release gates. Each patch small, backup first, check expected source version and preserve dirty work. No schema/dependency/API changes expected for styling. If document publication policy needs modification, report and obtain separate approval; keep API and Astro contract parity. No use of Stitch HTML as production source.

## Historical next execution — resume Phase 05
Apply consolidated docs. Run final local Astro check + contract regression. Start Profile from current Sheet/API, not stale snapshot; then Experience, Education, Credentials, Projects and ordered Blocks/Assets; Posts only when actual approved content exists. Asset approval/privacy before upload. Keep EN/VI copy explicit. Full UAT, real video, live build, API/static file exposure audit and CI release approval remain Phase 06/07 gates. No automatic git actions.

## Historical checkpoint — gallery V5.1 (29/11/2026)
Phase 05 implemented, latest blog content accepted. Current tests: owner 64/64, Astro 43 files zero errors/warnings/hints after typefix. Apps Script V5.1 deployed; initial post integration verified; latest expected API counts 4 projects, 2 posts, 62 blocks, 41 assets, 2 galleries, no error; rerun after final content-only edits. No more cosmetic refinement requested; BUG-06 deferred. Preserve dirty tree.

Historical Phase 06 plan: (1) check local branch/status and fresh API counts; (2) `node --test scripts/contract.test.mjs`, `npx astro check`, `npm audit`, `CONTENT_MODE=live npm run build`; (3) static preview and full UAT/SEO/privacy audit, including document/file exposure and missing translations; (4) review CI/Pages configuration and rollback; (5) obtain explicit owner approval before any commit/push/merge/deploy. Do not claim release or full UAT passed based on local contract tests. No automatic remote actions. See PROJECT_STATUS and BACKLOG for evidence and open gates.

## Current checkpoint — Phase 07 (29/11/2026)
Phase 05 accepted for current content; Phase 06 local release-candidate build and owner UAT accepted within reported scope (64/64 tests; 43 Astro files clean; audit 0 reported vulnerabilities; 21 pages in 6.61s; UAT 16/16). Remaining release gates: 07.1 documentation sync, 07.2 SEO, 07.3 privacy/Git cleanup, 07.4 CI/Pages workflow, 07.5 explicit release approval, 07.6 deployment, 07.7 production smoke test. Review full API counts, publication exposure, additional accessibility checks, and rollback before release. Current preflight evidence in PROJECT_STATUS; no new feature or design work. No automatic Git or deployment actions.
