---
version: alpha
name: Rioga-portfolio
description: Swiss-grid portfolio for a product manager and IT business analyst (direction A). White canvas, near-black ink, one cobalt accent, Space Grotesk for headings and big numbers, Inter for prose. Strong 2px ink rules instead of cards and shadows, square corners, numbered project rows. Documentation-style case studies (prose column plus a right-hand table of contents). Readability beats decoration everywhere.

colors:
  primary: "#111111"
  on-primary: "#ffffff"
  accent: "#2b3ff5"
  accent-hover: "#1a2bd0"
  accent-text: "#2b3ff5"
  accent-soft: "#eef0fe"
  canvas: "#ffffff"
  surface: "#f7f7f7"
  surface-soft: "#fafafa"
  hairline: "#e5e5e5"
  hairline-soft: "#ededed"
  ink: "#111111"
  charcoal: "#1c1c1e"
  slate: "#3a3a3c"
  steel: "#5a5a5c"
  stone: "#888888"
  on-dark: "#ffffff"
  error: "#c0392b"

typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 80px
    fontWeight: 700
    lineHeight: 1.00
    letterSpacing: -0.03em
  heading-1:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.03em
  heading-2:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.03em
  heading-3:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  heading-4:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.40
  lead:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-prose:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.70
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.60
  body-md-medium:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.60
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  body-sm-medium:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.55
  caption:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label-upper:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.40
    letterSpacing: 0.6px
  stat-number:
    fontFamily: Space Grotesk
    fontSize: 104px
    fontWeight: 700
    lineHeight: 1.00
    letterSpacing: -0.05em
  button-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.30
  meta-mono:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.40

rounded:
  xs: 0
  sm: 0
  md: 0
  lg: 0
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  xxxl: 40px
  section-sm: 48px
  section: 64px
  section-lg: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: "12px 22px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: "12px 22px"
    border: "1px solid {colors.hairline}"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.accent-text}"
    typography: "{typography.body-md-medium}"
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.steel}"
    typography: "{typography.body-sm-medium}"
    height: 64px
    border: "0 0 1px {colors.hairline-soft} solid"
  stat-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "1px solid {colors.hairline}"
  project-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0"
    border: "1px solid {colors.hairline}"
  audience-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
  case-summary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  metric-row-item:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "{spacing.md} 0"
    border: "0 0 0 2px {colors.accent} solid"
  figure-frame:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: "0"
    border: "1px solid {colors.hairline-soft}"
    shadow: "rgba(0, 0, 0, 0.08) 0px 12px 32px -8px"
  figure-caption:
    backgroundColor: "transparent"
    textColor: "{colors.steel}"
    typography: "{typography.caption}"
    padding: "{spacing.xs} 0 0"
  diagram-panel:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "1px solid {colors.hairline}"
  story-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    border: "1px solid {colors.hairline}"
  quote-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
    border: "1px solid {colors.hairline}"
  tag-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.steel}"
    typography: "{typography.meta-mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  status-chip:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-text}"
    typography: "{typography.body-sm-medium}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  details-item:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    border: "1px solid {colors.hairline-soft}"
  data-table:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    border: "1px solid {colors.hairline}"
  toc-item:
    backgroundColor: "transparent"
    textColor: "{colors.steel}"
    typography: "{typography.body-sm}"
    padding: "{spacing.xxs} 0"
  toc-item-active:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm-medium}"
    border: "0 0 0 2px {colors.accent} solid"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm} {spacing.md}"
    border: "1px solid {colors.hairline}"
    height: 44px
  footer-region:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.steel}"
    typography: "{typography.body-sm}"
    padding: "{spacing.section-sm} {spacing.xl}"
    border: "1px 0 0 0 {colors.hairline} solid"
---

## Overview

Direction A, Swiss grid. The page is built from type and rules, not boxes: a very large Space Grotesk headline, giant proof numbers, and 2px ink rules that open every section. The home page lets a recruiter or client understand who Rioga is, what he does, and the proof behind it within 30 seconds. Case studies switch to a documentation layout: one comfortable prose column with a sticky table of contents on the right.

There is one accent color, cobalt. It carries the main call to action, project numbers, the last proof number, links, the active table-of-contents item, and the line beside a key metric. Everything else is black, white, and grays.

**Key characteristics**
- White canvas, near-black ink, 2px ink rules for structure, 1px rules inside lists, no shadows.
- One accent (`{colors.accent}`), about 6.7:1 on white, so it may carry text.
- Space Grotesk for headings, project titles and big numbers; Inter for prose and UI; Geist Mono only for short metadata.
- Square corners everywhere except the status chip.
- Real screenshots, framed with a 1px ink border, and redrawn diagrams are the main visuals. No stock illustrations, no decorative drawings.
- Phones get their own arrangement, not a shrunken desktop: portrait beside the role line, full-width buttons, numbers as rows, screenshots under the text, tables as stacked cards.

Credit: the token structure and component language started from the Mintlify-inspired DESIGN.md in VoltAgent/awesome-design-md (MIT License). This site is not affiliated with Mintlify and must not use its name, logo, wordmark, illustrations, or customer logos.

## Colors

### Accent
- **Accent** (`{colors.accent}`): primary call to action, project numbers, links, the last proof number, active TOC indicator, the left line on metric items, focus ring.
- **Accent hover** (`{colors.accent-hover}`): hover state of the accent button.
- **Accent soft** (`{colors.accent-soft}`): background of status chips.

### Surfaces
- **Canvas** (`{colors.canvas}`): page background.
- **Surface** (`{colors.surface}`): case summary box, tag chips.
- **Surface soft** (`{colors.surface-soft}`): diagram panels and the Approach band.
- **Ink rules**: 2px at the top of sections, the nav, the proof numbers and the summary box; 1px between project rows and table rows.
- **Hairline**: 1px dividers inside the phone layout of the proof numbers and forms.

### Text
- **Ink** (`{colors.ink}`): headings, primary labels, button text on light.
- **Charcoal** (`{colors.charcoal}`): body prose.
- **Slate** (`{colors.slate}`): secondary text.
- **Steel** (`{colors.steel}`): captions, meta rows, footer. The lightest color allowed for any text (about 6.9:1 on white).
- **Stone** (`{colors.stone}`): decorative icons only, never text.

## Typography

- **Space Grotesk** (700) for h1–h3, project titles, project numbers and proof numbers.
- **Inter** for prose, UI, labels and buttons. Fallbacks: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif.
- **Geist Mono** for tool chips (Jira, Laravel) only. Never for sentences.
- Case-study prose uses `{typography.body-prose}` (18px, line-height 1.7) inside a column of 640–720px.
- Nothing below 14px except `{typography.label-upper}` labels (12px, tracked 0.1em).

| Token | Phone / tablet / desktop | Use |
|---|---|---|
| `display` | 42 / 60 / 80px | Home hero headline only |
| `heading-1` | 34 / 44 / 56px | Case-study title |
| `heading-2` | 30 / 38 / 48px | Section titles |
| `heading-3` | 24px | Project titles, subsections |
| `heading-4` | 18px | Small headings, summary labels |
| `lead` | 20px | Hero subtitle, section intros, standfirst, quotes |
| `body-prose` | 17 / 18px | Case-study body |
| `body-md` | 16px | UI text, forms |
| `body-sm` | 14px | Meta rows, TOC, tables |
| `stat-number` | 56 / 80 / 104px | Home proof numbers (case-study metrics use 44 / 56px) |

## Layout

- Base unit 4px; use spacing tokens only.
- Home: max width 1120px, 24px side padding on mobile, 32px on desktop. Sections separated by `{spacing.section-lg}` on desktop and `{spacing.section}` on mobile.
- Case study, desktop (≥1024px): prose column max 720px plus a sticky TOC column of about 220px on the right, 64px gap. Below 1024px the TOC becomes a collapsible "On this page" block under the title.
- Home hero: from 768px a text column plus a portrait column (200px, 260px from 1024px). Below 768px a 72px portrait sits beside the role line and the buttons go full width.
- Proof numbers: three ruled columns from 768px; below that, one row each, number on the left and label on the right.
- Projects: numbered rows. From 768px number, text and a screenshot side by side; below that the screenshot goes full width under the text.
- Every image and diagram fits its column. Tables become stacked label-and-value cards below 768px, so nothing scrolls sideways on a phone.

## Elevation

Flat. No shadows, no hover lifts or glows. Depth comes from 2px ink rules and 1px ink frames on screenshots.

## Shapes

- Everything is square: cards, figures, inputs, tables, buttons.
- The status chip is the one pill (`{rounded.full}`).
- Buttons: accent fill for the main action, ink fill for Download CV in the nav and the audience cards, 2px ink outline for secondary actions.

## Components

### Navigation
`nav-bar`: sticky white bar, 64px, name on the left, links (Work, About, Approach, Services, Contact) and a `button-primary` "Download CV" on the right. Collapses to a menu button below 768px. Keep the skip link as the first focusable element.

### Buttons and links
- `button-primary`: the main action in each view (Download CV, Send message).
- `button-secondary`: the second action (See my work, LinkedIn).
- `text-link`: inline links in prose, `{colors.accent-text}` with an underline that is always visible in prose.
- Minimum touch target 44px on mobile.

### Home page blocks
- **Hero:** `display` headline, `lead` subtitle (max 2 lines), two buttons, portrait on the right on desktop and above the text on mobile.
- **Proof numbers** (`stat-tile`): `stat-number` value in Space Grotesk (the last one in accent), a `body-md-medium` label, optional note in steel; set between 2px ink rules, no boxes.
- **Project rows** (`project-card`): numbered rows divided by 1px ink rules: a two-digit number in accent, a `label-upper` category, a `heading-3` title that links the whole row, the outcome line, role · timeline, and the screenshot (16:10, 1px ink frame).
- **Audience cards** (`audience-card`): two side-by-side boxes with a 2px ink border, "Hiring for a product or analyst role?" and "Need a manual process turned into a system?", each with one sentence and one button.
- **Quote** (`quote-card`): quote text in `lead`, translation first, original language below in `body-sm` steel, attribution in `body-sm-medium`.

### Case-study blocks
- **Header:** `label-upper` client category, `heading-1` title that states the outcome or decision, `lead` standfirst of one or two sentences.
- **Summary box** (`case-summary`): a definition-list grid with Problem, My role, What I did, Outcome (one sentence each), then Team, Timeline, Tools. Tools render as `tag-chip`s. Status (for example "In daily use", "Validated, not deployed", "Staging") renders as a `status-chip`.
- **Key metrics** (`metric-row-item`): three items in a row, each with `stat-number` and a `body-sm` label; the accent line sits on the left of each item.
- **Figures** (`figure-frame` + `figure-caption`): real screenshots. Caption says what the reader should notice, and notes when data is masked.
- **Diagrams** (`diagram-panel`): inline SVG built from text content (as-is / to-be flows, role and access matrix, sprint timeline). Text inside diagrams is real text, at least 14px, using ink and steel; the accent border plus a "Changed" label marks the changed step. Caption: "Diagram redrawn for this case study."
- **User story** (`story-card`): `label-upper` "User story" plus a label such as "Illustrative example", the story in `body-md-medium`, acceptance criteria as a short list in `body-md`.
- **Details** (`details-item`): native `<details>`/`<summary>` for long material such as full feature lists.
- **Table** (`data-table`): header row in `label-upper` steel on surface, rows divided by hairline, 1px ink frame. Below 768px each row becomes a stacked card of label and value pairs.
- **TOC** (`toc-item`, `toc-item-active`): steel links; the active one becomes ink with the accent line on its left.
- **Next case** and closing actions: a full-width card linking to the next case study, then `button-primary` "Download CV" and `button-secondary` "Get in touch".

### Forms
`text-input` with a visible label above every field (no placeholder-only labels). Focus state: 2px `{colors.ink}` outline with 2px offset. Errors in `{colors.error}` text plus an icon, never color alone.

### Footer
`footer-region`: name, one-line positioning, email, LinkedIn, WhatsApp, and the year. No other labels.

## Accessibility

- Contrast: all text meets WCAG AA (4.5:1, or 3:1 for 24px+). Use steel or darker for text.
- Focus: every interactive element shows a 2px accent outline with 2px offset; never remove outlines.
- One `h1` per page, headings in order, landmarks (`header`, `nav`, `main`, `footer`).
- Decorative graphics get `aria-hidden="true"`; informative images and diagrams get alt text that states the point, not just the subject.
- Respect `prefers-reduced-motion`; transitions are 150–200ms opacity or color only.

## Do

- Let real work carry the page: screenshots, redrawn diagrams, numbers with their source.
- Keep one primary button per view.
- Keep prose columns narrow and line height generous.
- Use the same case-study template on every case study.

## Don't

- Don't use the accent for large areas or body text; it is for actions, numbers, links and marks.
- Don't add a second accent color, gradients, shadows, rounded cards, or illustrations.
- Don't use decorative labels that read like content (coordinates, "Detail A", "Drawn by", "Revision", "Rev A").
- Don't put text in images; don't shrink body text to fit.
- Don't use Mintlify's or any other brand's name, logo, wordmark, imagery, or customer logos.

## Known gaps

- No dark mode is defined. Build light only unless asked.
- Syntax-highlighting colors are not defined; the site does not need code blocks.
