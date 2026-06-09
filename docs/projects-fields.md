## Project Field Reference

Purpose: Clarify each editable field in project admin forms and recommended usage. This helps choose the right place for content and reduces redundancy.

### Core Identity
- `slug`: URL-safe unique identifier (lowercase, hyphen). Appears in the public project URL.
- `title`: Human-readable name of the project.

### Descriptive Text Layers
- `description` (Brief): 1–2 sentence teaser used in listings, cards, or condensed summaries.
- `full_description` (Detailed body - legacy plain text): Previously main long-form; now consider migrating rich content into `overview_markdown` or `featured_writeup` depending on purpose. Retained for backward compatibility.
- `overview_markdown` (Case study body): Primary rich, multi-section narrative (architecture decisions, results, challenges). Render on project detail page beneath hero.
- `featured_writeup` (Showcase snippet): Curated highlight paragraph used where space is limited (homepage feature, carousel). Avoid repeating the brief description verbatim.

Recommended consolidation: Migrate long-form narrative into `overview_markdown` and phased reduction of dependence on `full_description` over time.

### Media & Gallery
- `image_url` / `image_public_id`: Primary cover image (Cloudinary). Displayed in cards and hero banner.
- `gallery[]`: Ordered supplemental images. Reorder via drag-and-drop; rendered in expandable gallery.

### Links
- `link` (Primary / Live URL): Production deployment or live preview.
- `external_link` (External case study / press / article). Optional.
- `github_link` (Source code repository). Use when public code exists.
- `code_link` (Alternate code location) Only when repository is not on GitHub (e.g., GitLab, Bitbucket, CodeSandbox); omit if `github_link` already covers this.

### Classification & Metadata
- `category`: Domain or vertical (e.g., FinTech, E-Commerce).
- `type`: Engagement type (Client, Internal, Open Source).
- `status`: Current state (In Progress, Completed, Archived).
- `year`: Year of completion or launch.
- `featured`: Marks project eligible for special highlighting (not necessarily shown on homepage).
- `showcase_featured`: Explicitly selected to appear in homepage showcase rotation.
- `tags[]`: Keyword facets for filtering and thematic grouping.

### Strategy Notes
1. Keep brief `description` concise; do not paste multi-paragraph content there.
2. Use `overview_markdown` for structured storytelling with headings, quotes, and lists.
3. Reserve `featured_writeup` for a distilled impact statement (problem → solution → outcome).
4. Provide at least one link: `link` if live, else `github_link` if code-first.
5. Avoid populating both `github_link` and `code_link` unless they serve distinct purposes.

### Future Simplification (Proposed)
After migrating usages:
- Deprecate `full_description` (replace with `overview_markdown`).
- Rename `featured_writeup` → `showcase_markdown` for semantic clarity.

Migration Plan Draft:
1. Identify pages/components reading `full_description`.
2. Port content to `overview_markdown` where richer formatting is needed.
3. Update rendering logic to fallback: if `overview_markdown` empty use `full_description`.
4. Create migration to drop `full_description` only after confirmation.

This document is internal; adjust as patterns evolve.