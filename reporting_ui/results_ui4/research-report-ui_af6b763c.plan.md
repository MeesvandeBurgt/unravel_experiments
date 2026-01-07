---
name: research-report-ui
overview: Implement a desktop-focused research report UI that displays a linear narrative on the left and interactive evidence/context structures (claims, quotes, taxonomies) on the right, powered by the existing JSON research outputs.
todos:
  - id: loader-setup
    content: Create a data loader for `themes_with_claims.json` and define clear JS data shapes for questions, themes, claims, and evidence.
    status: pending
  - id: report-page
    content: Implement `ResearchReportPage` with left nav rail, left narrative column rendering questions/themes, and right context column container.
    status: pending
    dependencies:
      - loader-setup
  - id: claim-quote-cards
    content: Build claim and quote card components with arc layout, truncation, and click-to-open modals for detailed content.
    status: pending
    dependencies:
      - report-page
  - id: context-anchoring
    content: Implement a simple anchoring system that aligns context blocks (claims/taxonomies) vertically with their corresponding theme sections.
    status: pending
    dependencies:
      - claim-quote-cards
  - id: taxonomy-block-stub
    content: Add a stub taxonomy context block type and render a sample taxonomy list beside one theme.
    status: pending
    dependencies:
      - context-anchoring
  - id: app-integration
    content: Wire the new report page into `App.jsx` with a basic view switch between Whiteboard and the report, and refine styles to match the benchmark UI.
    status: pending
    dependencies:
      - taxonomy-block-stub
---

# Research Report UI with Context Panel

### High-level approach

- **Goal**: Replace or supplement the current `Whiteboard` view with a **textbook-style research report**: narrative on the left, interactive evidence/context structures (claims, quotes, taxonomy lists) on the right.
- **Scope**: **Desktop-first** layout with a single long, scrollable report that walks through all research questions, their themes, and supporting claims; make layout reasonably flexible but leave fine-grained mobile optimization for later.
- **Data**: Drive the report from `data/themes_with_claims.json` (for questions, themes, claims, quotes) and later extend to other JSONs for additional context types.

### Architecture & data flow

- **New data loader**
- Add a small loader in `src/utils` (e.g., `themesLoader.js`) to **fetch and parse** `themes_with_claims.json` from `public/data` (or a similar served path), mirroring how `dataLoader.js` works for codes.
- Shape TypeScript-style JSDoc types (even in JS) for `Question`, `Theme`, `Claim`, `Evidence`, `QuoteEvidence` to keep component props clear.
- **Top-level view wiring**
- In `App.jsx`, introduce a lightweight view switch between the existing `Whiteboard` and the new **Report view** (e.g., tabs/buttons in a simple header), defaulting to the report for this workflow.
- Create a new container component `ResearchReportPage` under `src/components/Report/` that:
    - Loads questions/themes via the loader
    - Handles global UI state (e.g., which quote/claim is currently opened in a modal)
    - Renders the **left narrative column** and **right context column** in a single flex layout.
```mermaid
flowchart LR
  app[App] --> reportPage[ResearchReportPage]
  reportPage --> leftCol[ReportBody]
  reportPage --> rightCol[ContextPanel]
  reportPage --> modals[EvidenceModals]
  leftCol --> paraBlocks[ParagraphBlocks]
  paraBlocks --> contextAnchors[ContextAnchors]
  contextAnchors --> rightCol
```




### Layout & styling

- **Global layout**
- Add a top-level layout wrapper in `ResearchReportPage` with **three regions**:
    - **Left nav rail**: a slim, mostly-static vertical bar matching your benchmark (logo/title at top, stub navigation items for Agents/Studies/Transcripts/Settings; non-functional for now).
    - **Main content area**: horizontally split into **left narrative column** (~55–60% width) and **right context column** (~40–45%) using CSS grid or flex.
    - Ensure generous white space, subtle dividers, and **lightweight typography** (e.g., system font stack with 16–18px body text, 24–28px section headings).
- **Left narrative column (report body)**
- At the top, render:
    - **Title** (e.g., `Synergy Week Student Research` from `research_config.json` if desired)
    - **Abstract / Executive summary**: for v1, either a short static summary string or a placeholder block that can later be auto-generated; style as a distinct card or emphasized paragraph.
- Then iterate through `questions` in `themes_with_claims.json` to produce a **linear document**:
    - **Section heading** for each question (`question_text`), plus a 1–2 line `question_description` as intro.
    - Under each question, render a series of **theme subsections**:
    - Theme name as a subheader.
    - Theme description as the first paragraph.
    - Design implications as a follow-on paragraph (plain text, possibly in a subtly highlighted box to signal “implications”).
- End the report with a **Conclusion** section (for now, a static or lightly generated synthesis placeholder).
- **Right context column (context structures)**
- Implement the right side as a **stack of context blocks** whose **vertical positions are anchored** to paragraphs on the left:
    - Each paragraph or theme section that has context will expose a **`contextAnchorId`** and register its DOM position.
    - `ContextPanel` listens to scroll (or uses `IntersectionObserver`) to position cards so they **appear roughly aligned vertically** with the corresponding text start.
- For v1, simplify: group all **claims for the current theme** into one context block aligned with the theme description/implications, rather than per-paragraph granularity.

### Claim & quote card design

- **Claim block per theme**
- Under each theme, the right column shows a **stack of claim-card groups**, one per claim.
- Each **claim group** contains:
    - A **main claim card** (larger, centered in the right column):
    - Short claim text (truncated with “More” / ellipsis if too long)
    - Metadata chips: `grounded_in_participants`, perhaps a small label like “Pattern-backed claim”
    - A button or clickable area to **open a Claim modal** (showing full claim, boundary, reasoning, grounded count, and a small list of associated codes by `code_name` + `code_type`).
    - **Three smaller quote cards** (anchor, reinforcing, contrasting) displayed in a **subtle positive arc** under the main claim card:
    - Layout: flex row with `justify-content: space-between` and Y-offsets via transforms to hint at an arc; responsive to shrink to a column stack on narrow widths.
    - Each shows:
        - A label pill: `Anchor quote`, `Reinforcing`, `Contrasting`
        - Truncated `quote_text` (or `utterance_text`) with fade-out at the bottom.
        - A small tag with `code_name` + `code_type` (omit technical IDs like `code_id`, `conversation_id`).
    - Clicking a quote card opens a **Quote modal** with:
        - Full quote text
        - Code name and `code_type`
        - Reasoning text
        - (Optionally) timestamp for advanced users.
- **Modals**
- Implement a generic `Modal` component with:
    - Full-screen semi-transparent backdrop, centered white card, close button (X) in top-right.
    - Support for two content modes: `ClaimDetail` and `QuoteDetail`.
- `ResearchReportPage` holds the `activeModal` state: `{ type: 'claim' | 'quote', claimId, quoteKind? }`.

### Taxonomy / frequency context blocks

- **Taxonomy context structure type**
- Define an abstract `ContextBlock` API that can represent different kinds of side content: `claimGroup`, `taxonomyList`, etc.
- For this iteration, **stub a `TaxonomyBlock` component** that can be rendered alongside certain themes:
    - Displays a heading (e.g., “Most common motivations”) and a list of items: label + frequency count.
    - Each item can be expandable to reveal quotes (later backed by `quantified_codes.json`).
- For now, hard-code a sample taxonomy list under one theme to validate layout and interactions, leaving full data wiring as a next step.

### Paragraph-to-context anchoring

- **Simple alignment strategy for v1**
- For each theme section rendered in `ReportBody`, assign a stable DOM `id` (e.g., `theme-q1-theme_1`).
- Pass theme metadata (including DOM id and its associated claims/taxonomy structures) down to the `ContextPanel`.
- In `ContextPanel`, use `document.getElementById(...).getBoundingClientRect()` on mount/resize to approximate the **top offset** of each theme block relative to the scroll container.
- Use these offsets to set each context block’s `margin-top` so the **top of the claim group appears horizontally aligned** with the associated theme heading.
- Defer fancier scroll-sync/IntersectionObserver behavior to a future iteration.

### Styling & visual polish

- **CSS organization**
- Create `ResearchReportPage.module.css` (and small module files for `ClaimCard`, `QuoteCard`, `ContextPanel`) to encapsulate styles.
- Reuse visual language from your screenshot: light backgrounds, subtle shadows on cards, muted accent color for primary actions and chips (e.g., an orange or teal), rounded corners.
- **Icons & micro-interactions**
- Add a minimal icon set (from `react-icons` or a similar lightweight library) for:
    - Claim type / insight badges
    - Expand/More buttons
    - Close icon in modals
- Implement hover states on cards (slight elevation, border-color change) and smooth transitions for arcs and modal opening.

### Integration with existing app

- **View switching**
- Add a simple top bar in `App.jsx` that lets you switch between `Whiteboard` (codes exploration) and `ResearchReportPage` (themes/claims/quotes report) so you can keep both experiences while iterating.
- Ensure data-loader errors are handled gracefully (empty states and error messages in the main report area).

### Future extensions (out of immediate scope but designed for)

- Wire full **taxonomy blocks** to `quantified_codes.json` so expanding a taxonomy item reveals the exact quotes.
- Use `mined_patterns.json` to surface patterns and drivers in an additional context structure type.