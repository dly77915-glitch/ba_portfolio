# Implementation roadmap v1
Do not execute all phases in one agent run. Owner reviews each checkpoint. Architecture and schema pending approval.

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
