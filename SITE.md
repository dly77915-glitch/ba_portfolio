# Site specification — V5 presentation update (schema v1)
Status: approved scope; route and publishing details proposed.

## Goal and users
Personal BA portfolio for recruiters, peers and professional readers. Scan experience and credentials, browse projects, inspect evidence and read research notes. Owner updates content directly in Google Sheets, no website admin.

## Routes (relative to deployment base)
EN default: `/`, `/projects/`, `/projects/[slug]/`, `/projects/[parent]/[slug]/`, `/credentials/`, `/blog/`, `/blog/[slug]/`. VI equivalents under `/vi/` with same stable slugs. Preserve existing `/projects/ht-beauty/` path. Four global navigation entries only. Language switch maps to same entity when translation exists; otherwise show a clearly labelled unavailable translation and link to original or localized listing. No fake translation. 404 page. No About, Contact, Skills, authentication, CRUD, CMS UI, list/grid toggle or design archive in MVP.

## Functional requirements
FR01 navigate all listing/detail routes with direct URLs and browser back/forward. FR02 Home follows DESIGN.md and uses featured flags/order. FR03 Projects shows published root entries; case-insensitive title/summary/topic/tech search and category/topic filters, result count, reset/empty state. FR04 detail renders ordered typed content blocks and genuine links/media, TOC when appropriate. FR05 credentials gallery and image lightbox, optional verification URL, expiry/score only when applicable. FR06 Blog chronological published notes, search/topic filter, article detail and references. FR07 bilingual UI and content, explicit missing translation. FR08 no drafts/private records in JSON, build artifacts, sitemap or client search index. FR09 owner edits private sheet, public changes appear on successful rebuild; no direct visitor writes. FR10 SEO metadata, canonical, language alternates when present, sitemap, robots, share image if available. FR11 responsive sidebar, keyboard access and reduced motion. FR12 preserve previous successful live deployment if fetch/validation/build fails.

## Content inventory (from prior discussion, not source-file audit)
Profile: Thao Dang / Đặng Lý Phương Thảo; Cat Speak BA Collaborator Jul 2026–present; FPT IS SAP Consultant Intern Aug–Nov 2026; KOCMate Application Operations and Marketing Intern Jun–Sep 2025; UEH ERP Aug 2023–Mar 2027 expected. CV URL and portrait pending. LinkedIn https://www.linkedin.com/in/thao-dang-53026041a/ ; GitHub https://github.com/dly77915-glitch ; email dly77915@gmail.com. Confirm public copy and contact details before release.
HT Beauty Clinic: academic simulated ERP prototype, Apr–Jun 2026, team of 5, Odoo 19 Community/Python/PostgreSQL. BA, ERD/models, configuration, testing; verify exact evidence and contributions. Legacy case study https://dly77915-glitch.github.io/ba_portfolio/projects/ht-beauty/ ; source https://github.com/thaodang31231024250-blip/ht_beauty_management_nhomf . Preserve authorized assets, no measured business impact claims. Cat Speak parent and two child case-study metadata records are published; do not publish internal work or drafts without approval.
Credentials: CS50 Introduction to Programming with Python (Dec 2025), TOEIC L&R 735/990 (Oct 2026–Oct 2028; issuer verify), ASEAN Foundation AI Career Readiness Training (Nov 2026). Three featured as currently recorded. Verify actual certificate images, dates, links and redact sensitive IDs if required. Two published blog posts now exist; empty state retained when no eligible notes.

## Nonfunctional requirements
Static HTML content readable without JS; enhance search/filter/sidebar/lightbox with small scripts. Accessibility WCAG AA target. Optimize media, no unnecessary dependencies, no secrets/private data in public repo. No placeholder projects/posts in production. Test route base and deep links before release. Content changes should not require UI code edits; theme changes should not require sheet migration.

## Confirmed data ownership
Google Sheets owns all portfolio content and asset references; Apps Script reads approved published data only; Astro owns presentation. A production build without valid live content must fail, not use fixtures. Local asset files must be explicitly referenced before the build includes them.

### Introduction CTA (V4)
Render each CTA only when its current locale label and validated destination are both supplied; support internal locale-aware routes, HTTPS and mailto. No additional pages.

## V5 scope and presentation (approved 27/11/2026)
Supersedes conflicting visual requirements only; existing FR01–FR12, locale/base routes, privacy and release gates remain.
- Home order: Introduction with optional two CTA → Selected Projects → Experience → Education → Credentials → Research Notes → contact/footer. Shared sidebar includes valid Profile identity, LinkedIn, Email and CV links (no GitHub; D-34); shared breadcrumb and charcoal footer (Email + LinkedIn only). No location, availability or About link.
- FR03: Projects open grid and lightweight category/topic/search intersection, count/reset/empty state; same ProjectTile as Home. FR05: credentials gallery two-column target, original assets contain, accessible lightbox and optional verified link. FR06: date-first year-grouped notes, keyword/topic filter, no fictional entries; optional calculated reading time.
- FR04: case studies and articles are flexible ordered native content; no mandatory case study sections or extra project metadata fields. Multiple optional video demo blocks supported in MVP (native playback or supported YouTube embed, caption; first project demo may request autoplay; no upload/download UI).
- FR13 (V5): defer document/file attachments, project/article download and PDF viewer. Preserve independently approved CV link. No document/file evidence published in MVP; verify API/static exposure as well as renderer. Existing schema retained; separately review policy adjustments if needed.
- FR14 (V5): shared shell and reading templates must be consistent across 6 page types and 404; responsive, EN/VI, keyboard and reduced-motion support retained. See DESIGN.md for V5 tokens and acceptance targets.

### V5.3 feedback
FR03 Projects uses approved Option A; FR06 Blog uses approved single-row search/topic/count toolbar on wide screens; preserve search/filter intersection, count, reset and no-results. Date/title baseline and topic below title shared with Home; responsive wrap and focus feedback. V5.4 implemented: remove redundant top back link and add previous/next for project/article detail from published listing order, without schema migration.

### V5.4 reading navigation
FR15: Previous/Next project/article links follow default archive order, current locale and published eligibility; skip missing VI translations, no wraparound, hide missing sides and entire navigation when no eligible neighbors. Breadcrumb replaces redundant top Back Link. Explicit document delivery removed from renderer; API/static exposure remains a release gate.

### V5.5 checkpoint
Native dialog lightbox, focus return, localized labels, mobile anchor offsets and 404 noindex implemented. Sidebar hover/alignment and PostRow padded hover apply to Home and Blog. Final local check, full responsive/functional UAT, live data and privacy review pending. No additional route or dependency.

## Current functional extensions (29/11/2026)
FR03/FR04: nested project hierarchy at most two levels, published root listing/Home only, child grid in parent, parent breadcrumb and sibling next/previous, locale handling and noindex for empty child detail. Independent cover asset and typed taxonomy limits per DESIGN. FR04: gallery block on project/blog, four layouts and four caption modes; existing single image/lightbox rules unchanged. FR15: minimal editorial navigation presentation, no order/eligibility changes. TOC >=3 native H2/H3 blocks, shared ReadingPage. FR08/FR09: owner-approved copy only, no automatic rewrite; Sheet is SSoT, static rebuild required. Latest blog content owner accepted; no general release approval. Known mosaic defect deferred; scoped release UAT passed, final release gates pending. See PROJECT_STATUS.

## Release QA checkpoint (29/11/2026)
Live build generated 21 pages; owner-reported UAT 16/16 PASS. FR10 SEO completeness and FR08 public API/static/repository privacy audit remain open. FR12 failure protection is contract-tested but production CI/Pages behavior not yet verified. No new functional requirements.
