# Neo Research — design specification v1
Status: approved visual direction; numeric tokens and implementation details proposed for validation.

## Intent
Modern Research Notebook, C3 Professional Notebook: academic organization, research-oriented content, contemporary product UI. Compact, airy, ordered; no generic hero, dashboards, decorative KPI, excessive badges, shadows or oversized images. Never reuse the old website UI. Use genuine project evidence only.

## Tokens
Canvas #FFFFFF; sidebar #F3F4F6; text #18181B; muted #656B77; link/active #2948DF; selected surface #E9EDFF; border #E1E4EB; lime accent #DDF39C (rare decorative use, never small text on white). Geist primary, Geist Mono for code only. Verify Vietnamese glyphs, use Vietnamese-capable fallback if necessary. H1 32–36px, H2 22–24px, H3 15–16px, body 14–15px, metadata 12px; line-height 1.7. Section gap 32–40px, grid gap 16–20px, radius 4–6px. CSS semantic tokens in one theme file; components consume tokens, not hard-coded palettes. Visible focus, contrast WCAG AA target, reduced motion.

## Shell
Soft sidebar navigation only: Home, Projects, Credentials, Blog. Desktop expanded 208px; compact 60px with accessible labels/tooltips; active state subtle tinted fill. Preserve state across navigation with localStorage (guard storage errors). Optional fully hidden focus mode is not approved as mandatory; exclude from MVP unless confirmed. Mobile off-canvas closed by default, Escape/overlay close, focus return, no horizontal overflow. Transition 180–220ms; disable for reduced motion. Main max width 960px, article reading width 720px; closing sidebar never stretches reading area or media. TOC adjacent on wide screens; inline collapsible on narrow screens. Use content width, not viewport alone, for grid columns.

## Home, in order
1. Research Statement (C): concise narrative with heading such as Exploring business systems (copy not final), small portrait/profile rail on right, stack on narrow screens without hiding profile. Compact icon+text actions CV, LinkedIn, GitHub, Email. No duplicate nav or oversized hero.
2. E1 Professional Timeline: company, role, date; three current records, latest ongoing first; separate from education. No extra detail accordion.
3. ED1 Academic Record: small authentic logo if available, institution, program, date range and expected graduation.
4. D Project Tiles: unboxed clickable grid, small landscape thumbnail, category/year, title, one short description. Default up to 6 featured (proposed), 3/2/1 columns when space permits, max tile width 280px proposed. Single item never fills whole row. No filtering or view toggle on Home.
5. CR3 Compact Media Grid: two featured credentials, small uncropped certificate image beside title, issuer or score, issue date.
6. BL1 Research Notes Index: date, title, topic, reading time if calculated; no cover required; hide section if no published articles.
7. Quiet footer.

## Listing pages
Projects: same D tiles; all published projects, search and category/topic filters; tech/topic metadata optional, description <=2 lines. No list/grid toggle. Filter intersection; clear filters, result count and empty state. Credentials: CR1 gallery, original certificate aspect ratio using contain, metadata, lightbox and verification link when available; no individual credential route. Blog: BL1 chronological rows, search/topic filter as content warrants, no invented posts.

## Reading templates
Project detail and article detail share heading hierarchy, breadcrumbs, sticky TOC generated from headings with stable anchor IDs and scroll spy, keyboard links and sticky-header offsets. Project header includes only supplied facts; role, scope, methods, process, deliverables, implementation, testing and limitations as available; no fictional outcomes. Article metadata date/topic/reading time; references if present. TOC only when sufficient headings (proposed >=3). Tables can scroll independently; diagrams may use wider controlled figure area, never enlarge all text. Images contain, captions/alt, click to zoom; lightbox keyboard close, focus trap and return; video/GIF lazy load, no autoplay with sound. Missing assets omit or use neutral text fallback, never fake screenshots. Respect privacy/redaction.

## Validation
Check 320/390/768/1024/1440px, expanded/compact sidebar, long EN/VI labels, 0/1/2/6/20 project records, no articles, missing images, keyboard and reduced motion. No horizontal overflow except deliberate table region. Verify font and contrast in browser before sign-off. Chat prototype is reference, not production code or independently tested implementation.
