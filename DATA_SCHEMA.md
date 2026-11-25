# Content schema proposal v1
Use one private workbook with explicit publication controls. This is a design contract, not an existing Sheet. No private source docs or secrets in workbook intended for publishing. ISO dates YYYY-MM-DD or YYYY-MM for known month precision; do not invent day. IDs stable ASCII identifiers. Booleans actual TRUE/FALSE. Lists encoded as JSON arrays where indicated; use dropdowns/validation where feasible.

## Tabs and columns
| Tab | Columns |
|---|---|
| Profile | id, status, name_en, name_vi, headline_en, headline_vi, bio_en, bio_vi, interests_en, interests_vi, role_en, role_vi, affiliation_en, affiliation_vi, portrait_asset_id, cv_url, linkedin_url, github_url, email |
| Experience | id, status, organization, role_en, role_vi, start_date, end_date, ongoing, order |
| Education | id, status, institution_en, institution_vi, program_en, program_vi, start_date, end_date, expected, logo_asset_id, order |
| Projects | id, slug, status, title_en, title_vi, summary_en, summary_vi, category, topics_json, technologies_json, start_date, end_date, featured, featured_order, thumbnail_asset_id, repo_url, seo_description_en, seo_description_vi |
| Credentials | id, status, title_en, title_vi, issuer, issue_date, expiry_date, score, image_asset_id, verification_url, featured, featured_order |
| Posts | id, slug, status, title_en, title_vi, summary_en, summary_vi, topics_json, published_date, updated_date, seo_description_en, seo_description_vi |
| Blocks | id, owner_type, owner_id, locale, status, order, type, heading_level, anchor, text, asset_id, url, payload_json |
| Assets | id, status, kind, public_url, alt_en, alt_vi, caption_en, caption_vi, width, height |

## Semantics
All status-bearing rows require explicit `published`; `draft` and `archived` excluded. Category enum Professional/Academic/Personal. locale en/vi. owner_type project/post. Asset kind image/gif/video/pdf/file. `public_url` is a base-relative approved media path or HTTPS public URL. Topic values normalized stable strings; locale labels via UI dictionary. Sort experience by owner order, projects by latest date then stable ID (featured by featured_order), posts descending publish date, credentials descending issue date except featured order. Profile exactly one published row. Required EN title/summary for projects/posts, unique slugs within type; VI page only when complete required translation and intended blocks exist. Non-translated credentials may show original proper title clearly. No sample records shipped.

## Block types
| Type | Required payload |
|---|---|
| heading | text, heading_level 2 or 3, stable anchor unique per page |
| markdown | text (restricted Markdown, no raw HTML) |
| image / gif / video | asset_id; optional localized caption via asset |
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
The example is structural only and fails required profile validation. Draft privacy enforced before JSON projection and again at build. Public asset URLs themselves are public; do not upload restricted material and rely on status alone to protect it. Confirm schema usability with actual Sheet entries before implementing endpoint.
