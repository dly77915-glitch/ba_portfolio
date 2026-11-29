# Content schema v1 — current gallery V5.1 contract
Use one private workbook with explicit publication controls. This is the existing design contract; workbook and deployment were integrated in V4. No private source docs or secrets in workbook intended for publishing. ISO dates YYYY-MM-DD or YYYY-MM for known month precision; do not invent day. IDs stable ASCII identifiers. Booleans actual TRUE/FALSE. Lists encoded as JSON arrays where indicated; use dropdowns/validation where feasible.

## Tabs and columns
| Tab | Columns |
|---|---|
| Profile | id, status, name_en, name_vi, headline_en, headline_vi, bio_en, bio_vi, interests_en, interests_vi, role_en, role_vi, affiliation_en, affiliation_vi, portrait_asset_id, brand_logo_asset_id, favicon_asset_id, cv_url, linkedin_url, github_url, email, primary_cta_label_en, primary_cta_label_vi, primary_cta_url, secondary_cta_label_en, secondary_cta_label_vi, secondary_cta_url |
| Experience | id, status, organization, logo_asset_id, role_en, role_vi, start_date, end_date, ongoing, order |
| Education | id, status, institution_en, institution_vi, program_en, program_vi, start_date, end_date, expected, logo_asset_id, order |
| Projects | id, status, slug, title_en, title_vi, summary_en, summary_vi, category, topics_json, technologies_json, start_date, end_date, featured, featured_order, thumbnail_asset_id, repo_url, seo_description_en, seo_description_vi, cover_asset_id, parent_project_id |
| Credentials | id, status, title_en, title_vi, issuer, issue_date, expiry_date, score, image_asset_id, verification_url, featured, featured_order, issuer_logo_asset_id, description_en, description_vi, skills_json |
| Posts | id, status, slug, title_en, title_vi, summary_en, summary_vi, topics_json, published_date, updated_date, seo_description_en, seo_description_vi |
| Blocks | id, status, owner_type, owner_id, locale, order, type, heading_level, anchor, text, asset_id, url, payload_json |
| Assets | id, status, kind, public_url, alt_en, alt_vi, caption_en, caption_vi, width, height |

## Semantics
All status-bearing rows require explicit `published`; `draft` and `archived` excluded. Category enum Professional/Academic/Personal. locale en/vi. owner_type project/post. Asset kind image/gif/video/pdf/file. `public_url` is a trusted public HTTPS URL or an explicitly referenced `media/<filename>` path. Local source files live under `public/media/`; only referenced files are emitted. Use plain-text ISO dates, actual booleans and JSON arrays (empty allowed). Profile logo/favicon are optional image asset references; profile CV uses a Sheet-managed URL. Topic values normalized stable strings; locale labels via UI dictionary. Sort experience by owner order, projects by latest date then stable ID (featured by featured_order), posts descending publish date, credentials descending issue date except featured order. Profile exactly one published row. Required EN title/summary for projects/posts, unique slugs within type; VI detail route shows a clearly labelled unavailable translation and link to the original when required translation or blocks are missing (SITE.md). Non-translated credentials may show original proper title clearly. No sample records shipped.

## Block types
| Type | Required payload |
|---|---|
| heading | text, heading_level 2 or 3, stable anchor unique per page |
| markdown | text (restricted Markdown, no raw HTML) |
| image / gif / video | asset_id; optional localized caption via asset |
| gallery | payload_json (see current extension below); no single asset_id |
| table | payload_json: {headers: string[], rows: string[][]} |
| code | text; payload_json: {language: string} |
| document / link | text label, asset_id or HTTPS url |
| metric | text label, payload_json: {value: string, context: string}; only verified facts, no invented impact |
| quote | text; optional source URL |

Diagrams are image assets with alt/caption. Multiple ordered blocks enable flexible case studies/blog. Use explicit localized blocks, not mixed language inside a cell. Reading time calculated from article text when available, never manually fabricated. Validate blocks and assets referenced only by eligible public parents; exclude orphan assets from projection.

## JSON contract
Top-level object: schemaVersion (1), generatedAt (ISO timestamp), profile (object), experience, education, projects, credentials, posts, blocks, assets (arrays). Apps Script maps allowlisted columns only; never returns raw getDataRange output. Normalize empty optional values to null, booleans to bool, parse JSON arrays/objects, sort deterministically. Reject unknown schema version. Build verifies payload before rendering. Example shape (not real content):
```json
{"schemaVersion":1,"generatedAt":"2026-11-26T00:00:00Z","profile":{},"experience":[],"education":[],"projects":[],"credentials":[],"posts":[],"blocks":[],"assets":[]}
```
The example is structural only and fails required profile validation. Draft privacy enforced before JSON projection and again at build. Public asset URLs themselves are public; do not upload restricted material and rely on status alone to protect it. Continue verifying schema usability with actual Sheet entries; endpoint already integrated in V4.

## Enforcement V2
The shared contract (`src/lib/contract.mjs`, copied into `apps-script/Code.gs`) projects only published rows and reachable assets. Invalid published records fail closed. Blank optional columns normalize to null; dates must be text. Never place restricted files at public HTTPS URLs. Local media supports ordinary raster images, ICO, PDF, MP4/WebM, TXT and CSV; no executable formats or traversal. External video is direct playable MP4/WebM or supported YouTube URL canonicalized to privacy-enhanced embed; no arbitrary embed HTML.

### CTA extension (V4)
Six optional Profile fields appended in V:AA. Labels are locale-specific; missing label or URL hides that button. CTA URL supports HTTPS, a bare mailto address, or locale-neutral internal route such as `/projects/` (leading and trailing slash, no deployment base or locale prefix). The renderer adds base and locale. Schema version stays 1 for this additive optional extension.

## Historical editorial V5 scope annotation (27/11; superseded by extensions below where conflicting)
All eight tab headers/order, types, schemaVersion=1, CTA V:AA and validation contract remain unchanged. `document` block and `pdf`/`file` asset kinds are retained for backward compatibility and future enhancements, but project/article file delivery is deferred in MVP. Do not enter/publish document/file evidence for MVP. A UI hide is not a privacy control: audit public API, asset reachability and generated output; if policy changes are necessary, review Apps Script and Astro contract parity separately before release. CV `cv_url` remains independent.
`video` blocks with video assets are supported now by contract; multiple ordered localized blocks allowed at any position; direct playable media only, no arbitrary embed HTML. Playback tested separately. No new columns for role, team, credential ID, location, availability, video duration, or footer copy. Role/team may be native text blocks when authorized. Personal footer values come from existing Profile fields. Reading time derived if available; not an invented value. No content migration or change to actual Sheet in this documentation checkpoint.

### Historical editorial V5 final snapshot confirmation
No schema changes from V4: eight headers and contract/API source unchanged, 19/19 contract tests rerun. github_url retained although not shown in sidebar. Project metadata category/year from start_date/up to three technologies_json entries; Previous/Next derived from records and localized blocks. No new columns. Reading time remains optional and not implemented. Document UI removed; API and media allowlist still permit referenced file types: audit before release.

## Current additive extensions (28–29/11/2026)
SchemaVersion remains 1. Header table above matches V5.1 shared contract; Projects/Posts/Blocks actual order corrected. Legacy optional header compatibility for Credentials and Projects retained. Credentials M:P extension optional; Projects S cover_asset_id (published image), T parent_project_id optional. Child must reference published root, no self/cycle/depth >2, cannot be featured; stable sibling slugs, root/child routes. Independent cover/thumbnail references. Typed taxonomy strings category/domain/competency/technology/skill/topic (e.g. `domain:ERP`); display policy separate from filter/search. YouTube canonicalization accepts supported URLs, not arbitrary iframe markup; direct MP4/WebM retained.

### Gallery blocks (V5.1)
`type=gallery`, payload_json object with `layout` (`row`, `grid`, `featured-top`, `featured-left`), ordered unique `asset_ids` (at least 2; mosaics exactly 4 or 5), optional `caption_mode` and `caption_asset_ids`. Every image ID must reference a published image asset; no draft/missing/wrong kind. No heading/anchor/single asset_id/url on gallery. Unknown payload keys rejected. Use `text` for required shared caption; `selected` requires nonempty unique subset `caption_asset_ids`, others disallow that key. `individual` uses asset captions; `none` suppresses caption; absence of mode preserves legacy V5 asset and group captions. No new tab or column. Example:
```json
{"layout":"featured-left","asset_ids":["asset-01","asset-02","asset-03","asset-04"],"caption_mode":"shared"}
```
Use actual Sheet asset IDs, not these illustrative values. API reachable asset projection includes gallery assets; selected caption IDs do not expand reachability. Single image blocks remain compatible. EN-only approved content; optional VI fields null when no translation. Required fields retain agreed values. Only explicitly accepted content published.
