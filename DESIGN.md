# Editorial Portfolio V5 — Design Specification
**Status:** Owner-approved editorial baseline, 27/11/2026; current extensions 29/11/2026 below override conflicting historical rules. Desktop drafts received; numeric design targets require browser validation. V5.5 source verified in final snapshot; owner positive UI feedback; complete browser UAT and final local Astro check pending. Supersedes Neo Research visual rules, not architecture/schema. Home Stitch export is visual master; Project Detail is reading master. Analyst Ledger DESIGN.md and Project Brief are references only; resolve conflicts using this spec and DECISION_LOG D-26–39.

## Intent
Elodie-inspired, minimal personal research portfolio: open editorial composition, natural hierarchy, authentic evidence, calm and readable. No SaaS dashboard, decorative KPI, artificial thumbnails, excessive pills/cards/shadows or marketing hero. Shared components across all routes.

## Tokens
| Semantic token | V5 target |
|---|---|
| Outer canvas | #F0F1F3 |
| Paper surface | #FFFFFF |
| Ink | #18181B |
| Secondary text | #52525B |
| Interactive accent | #2563EB |
| Contact surface | #22262B |
| Heading family | Plus Jakarta Sans |
| Body family | Inter |
| Desktop sidebar expanded / compact | 256px / 64px |
| Main / media / footer radius | 24px / 10–12px / 16px |
| Prose width | max 720px |
| Body | 15–16px, line-height 1.7 |
| Major section gap | 40–56px |

Use semantic tokens in plain CSS; H1 34–36px semibold, H2 24–26px semibold, H3 18–20px medium, metadata 12–13px as suggested starting sizes, subject to visual review. Technical code uses readable monospace fallback. Neutral low-contrast borders, no heavy shadows; text contrast WCAG AA target, keyboard focus, reduced motion. Verify EN/VI glyphs and font loading; fallback sans-serif. No additional framework/dependency assumed.

## Shared shell
Neutral gray outer canvas, inset rounded white main surface. Sidebar identity and role from Profile; four nav items Home, Projects, Credentials, Blog. Neutral soft gray selected state from Home master; no white elevated active card. Find Me contains LinkedIn, Email, CV only for valid Profile data. GitHub is excluded from sidebar (D-34); project repository links remain eligible. Accessible collapsed rail, localStorage preference guarded, mobile off-canvas closed by default, Escape/overlay close and focus return. No hidden focus mode. Sidebar collapse must not stretch prose. Language selector retains locale and missing translation behavior. Remove location and duplicate sidebar copyright.

Shared slim breadcrumb: Portfolio / current page / entity title when applicable; locale/base-aware; Contact link only with valid destination (proposal: same-page footer anchor, accessible). No invented profile/about route or availability badge. Shared footer charcoal: left heading “Let's connect.” and concise localized generic invitation; right Email and LinkedIn with actual values and valid links from Profile, omit missing contact values. No buttons, GitHub or location in contact surface. Stack on mobile; copyright from profile identity and Back to top outside charcoal. No self-certifying claims. Static localized UI labels allowed; personal content always Sheet-driven.

## Home order
1. C Research Statement: heading, full bio with line breaks, interests, small portrait and profile rail (stack on narrow screens); optional primary filled and secondary outlined CTA from Profile, hide invalid/missing locale label or URL. No View full profile. Find Me in sidebar instead of repeated intro socials.
2. D Selected Projects: same unboxed ProjectTile as listing; featured flags/order, previous cap up to 6 retained; 3/2/1 columns by available width, no stretch single tile. Genuine landscape thumbnail or neutral placeholder, title wraps, concise summary, category/year and optional tech. No duplicated text/CTA inside thumbnail, no fabricated dashboard.
3. E1 Experience: organization logo if available, organization, role, dates; owner ordering, no fabricated description.
4. ED1 Education: separate full-width section, institution/program/date, optional logo/expected graduation.
5. CR3 Credentials: compact two-column media grid, small real certificate previews, title wraps, issuer/score/date when available. Featured selection from Sheet.
6. BL1 Research Notes: date-first editorial index, hide when no published notes; title, topic, reading time only if calculated.
7. Shared contact and utility footer.

## Listings
Projects: shared D tiles; all published, keyword/category/topic intersection, result count, clear/reset and no-results states. Open text tabs with underline, compact search and dropdown; no enclosing toolbar card or list/grid switch. No ellipsis on title; concise summary without changing source data.

Credentials: CR1 open gallery, typical desktop two columns, narrow one; three only if enough content width after review. Preserve original image proportions, contain not crop, accessible lightbox and verification link only for supplied valid URL; optional expiry/score, no credential ID field invented. No fake certificate or separate credential route.

Blog: BL1 chronological date-first list grouped by publication year (descending), title/summary/topic, calculated reading time when available. Shared lightweight search/topic controls, count/reset/empty states. No mandatory cover, colored badges, fake posts or debug controls.

## Shared reading system
Project and Article Detail reuse heading scale, ReadingPage, responsive TOC, BlockRenderer, figures and captions. Header breadcrumb (remove redundant top back link in V5.4), title/summary, optional category/date/topics/technology/duration from existing fields; repository URL only when supplied and authorized. Role/team not standalone schema fields; include as native content if supplied. Article uses publication date/topics/optional calculated reading time, no project-only metadata. Optional independent project cover via cover_asset_id; never derive it from thumbnail. Never crop diagrams or invent evidence. No mandatory article cover.

Content sections generated from ordered localized Blocks, not fixed case study headings; H2/H3 stable anchors, scroll spy, keyboard access, sticky TOC on wide layouts and inline collapsible TOC on smaller screens; retain existing sufficient-heading threshold (previous target >=3). Reading width max 720px when feasible; TOC outside prose column. Tables independently scroll when necessary. Images/diagrams/GIF preserve aspect ratio, captions left aligned, zoom/lightbox with Escape and focus management. Optional neutral fallback for missing media; no fake asset. Markdown, headings, tables, code, quotes, verified metric text, genuine external references. No decorative chart or metric dashboard; charts may use genuine image evidence.

Video demo: multiple optional ordered `video` blocks, inline native player or privacy-enhanced YouTube embed; only first project demo may request autoplay (browser may block), `playsinline`, preload none or equivalent lazy strategy, caption/accessible label, responsive aspect ratio (16:9 default preview, actual proportions respected). Direct playable HTTPS or allowed local MP4/WebM or supported YouTube embed per contract. No fabricated duration or controls; no arbitrary embeds, upload or download UI. Can appear near intro or any section via order; no new field.

Document/file delivery (attachment links, PDF viewer, downloads) deferred for both reading templates. Text/media directly in site; retain schema type/kind for compatibility. Before release verify no project/post document/file content is exposed through API, output or reachable links; UI hiding alone insufficient. Any needed publishing policy change separately reviewed. CV link remains independently in scope.

## Acceptance / validation
Browser widths 320/390/768/1024/1440px; EN/VI long labels and missing translations; expanded/compact/mobile nav; 0/1/2/6/20 projects; empty/no-results; genuine images/certificates and video playback; TOC deep links, keyboard/focus/reduced motion, 404, contrast and overflow. Test CTA and bio formatting. Verify no fake or confidential records, no unreferenced media or out-of-scope attachments in public output. Compare all six templates with Home/reading master and shared footer. Static HTML review and contract PASS do not equal UAT or release acceptance.

## Ownership
Google Sheets owns all personal content, links and assets (including logo/favicon/CV). UI owns layout, interface icons, neutral fallbacks and localized generic UI copy. No hard-coded identity, fake evidence or Stitch sample content. Preserve Astro, TypeScript, plain CSS, existing routes, adapter and contract. Do not import Tailwind CDN or React app from Stitch.

## V5.3 owner feedback (approved layouts; browser validation pending)
- Projects Option A: search and topic select on first row; text category buttons with active underline and live result count / conditional reset on second row. No separate count row or pill-style active category. Blog: search, topic select and count/reset on one row when space allows; wrap responsively, no overflow. Native select; topic choices derived from published records.
- Shared icon wrapper has no inline SVG descender gap; center icon/text in controls, use first text baseline for dates and titles; topic below title in Home and Blog. Sidebar primary icons 18px and consistent gaps; retain hover/pressed/focus feedback, reduced motion. Keep neutral active sidebar, no GitHub.
- Credentials listing two columns when content width allows, one when narrow, genuine images contained. Blog group by publication year; hide groups with no matches. No fabricated reading duration.
- V5.4 follow-up: remove redundant top back links; Previous/Next at bottom of reading content before footer. Sequence follows default listing order, eligible published records in current locale, hide missing neighbors; no wraparound or schema fields. V5.4 implementation confirmed; browser verification pending.

## V5.4 reading implementation rules
- Previous/Next uses the same default archive ordering, skips untranslated VI entries (title, summary and published VI blocks required), never wraps; English route uses published entries. Missing sides omitted, no neighbors means no navigation. No redundant top Back Link.
- Shared header, optional genuine nonduplicate project cover, TOC after header on narrow content widths, editorial figures and tables, native video. PostRow hover refinement V5.3.1 retained. Explicit document blocks and direct PDF/file asset links hidden in the renderer; publication audit remains required.

## V5.5 interaction and QA checkpoint
PostRow default and hover share padding (Blog 18px vertical/16px horizontal; Home 12px/16px), rounded subtle hover, no shifting text. Sidebar hover/pressed/focus-visible and shared SVG alignment retained. Native dialog lightbox: localized close, focus restored on close, image contain, scrollable dialog with sticky close; verify Escape, backdrop and keyboard/mobile. Mobile reading headings and contact anchor have scroll offsets. 404 English fallback with VI Home link and noindex. These are source-confirmed implementation decisions, not full UAT. Reading time remains optional and not implemented. ProjectTile metadata derives category, year of start_date and up to 3 technologies from Sheet. No new fields.

## Current refinements — 28–29/11 (override conflicts above)
- Independent project cover full-bleed immediately below breadcrumb, 4:1 contain, no decorative border/radius/shadow. Thumbnail 16:9 cover, radius 6px. Breadcrumb single line trailing ellipsis; Contact fixed. Evidence images and certificates contain, preserve aspect ratio and shared lightbox. Logo 48×48 contain radius 4px. Do not change existing single-image design when adding gallery.
- Taxonomy plain text (not pills): Home project max 2 category/domain, listing/detail max 3 category/domain/competency, separate detail technologies; Home credentials no skills, dedicated max 3; notes Home/list/detail max 1/2/3; experience/education no tags. All eligible tags retained for search/filter. Avoid title repetition.
- Home credentials two columns, no skills/description; dedicated open horizontal 60:40, optional certificate max 300×210, read more expands full width; desktop accepted; owner-reported responsive and credential interaction UAT passed.
- Nested Projects: parent Selected work grid, same ProjectTile; children absent from global Home/list, breadcrumbs link parent, sibling prev/next, root prev/next root only. No forced outcome/reflection for ongoing work.
- Gallery arrangement only: row/grid/featured-top/featured-left, 4px internal gap, frames align by layout, default frame ratio 16:9 implementation choice, contain no intentional crop/stretch; captions shared/selected/individual/none, group and asset captions retain existing typography and lightbox behavior. Compact responsive layouts; featured-left switches to featured-top on narrow container. Known visible misalignment accepted/deferred BUG-06; possible portrait clipping to verify. No new lightbox navigation promised. No visual redesign beyond approved arrangement.
- Previous/Next Option A: minimal editorial, two text links on desktop, stack on mobile; keep divider, title weight 500, remove card hover background, color/underline hover, title/arrow grouping. Preserve actual navigation eligibility and focus accessibility.
- Blog Portfolio uses two 4-image featured-left mosaics and shared caption, SQL two single images, two H2, user copy unchanged. TOC threshold >=3 heading blocks. Owner-reported 16/16 static preview UAT passed, including desktop/tablet/mobile and media. Full keyboard/focus, reduced-motion, contrast, SEO and privacy verification are not established by these checks; release approval remains pending.

## Release QA checkpoint (29/11/2026)
Phase 06 accepted within owner-reported 16/16 checks, including 1440/768/390px and no overflow; no new visual requirements. Known BUG-06 remains deferred. Do not reopen cosmetic design without request. Earlier pending historical checkpoints are superseded by this scoped UAT result.
