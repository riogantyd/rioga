---
version: alpha
name: Rioga-portfolio
description: Calm, readable portfolio for a product manager and IT business analyst. White canvas, near-black ink, one mint accent used sparingly, Inter for all prose, Geist Mono only for short metadata. A marketing-style home page with generous whitespace and documentation-style case studies (prose column plus a right-hand table of contents). Readability beats decoration everywhere.

colors:
  primary: "#0a0a0a"
  on-primary: "#ffffff"
  accent: "#00d4a4"
  accent-text: "#00785c"
  accent-soft: "#e6fbf5"
  canvas: "#ffffff"
  surface: "#f7f7f7"
  surface-soft: "#fafafa"
  hairline: "#e5e5e5"
  hairline-soft: "#ededed"
  ink: "#0a0a0a"
  charcoal: "#1c1c1e"
  slate: "#3a3a3c"
  steel: "#5a5a5c"
  stone: "#888888"
  on-dark: "#ffffff"
  error: "#c0392b"

typography:
  display:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.10
    letterSpacing: -1.5px
  heading-1:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -1px
  heading-2:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.5px
  heading-3:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.30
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
    fontFamily: Inter
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.00
    letterSpacing: -1px
  button-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.30
  meta-mono:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.40

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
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

A portfolio that reads like good documentation: quiet, white, and easy to scan. The home page uses generous whitespace so a recruiter or client understands who Rioga is, what he does, and the proof behind it within 30 seconds. Case studies switch to a documentation layout: one comfortable prose column with a sticky table of contents on the right, so long stories stay easy to read and easy to skim.

There is one accent color, a mint green. It marks small moments only: the active table-of-contents item, the line beside a key metric, a status chip. Everything else is black, white, and grays. Black pill buttons carry the main actions.

**Key characteristics**
- White canvas, near-black ink, light gray surfaces, 1px hairline borders, almost no shadows.
- One accent (`{colors.accent}`) used for marks and lines, never for text. Accent-colored text uses `{colors.accent-text}`, which passes WCAG AA on white.
- Inter for all prose and headings; Geist Mono only for short metadata (tool chips, dates in meta rows).
- Two page types: marketing-style home, documentation-style case study.
- Real screenshots and redrawn diagrams are the main visuals. No stock illustrations, no decorative drawings.

Credit: tokens and component language are adapted from the Mintlify-inspired DESIGN.md in VoltAgent/awesome-design-md (MIT License). This site is not affiliated with Mintlify and must not use its name, logo, wordmark, illustrations, or customer logos.

## Colors

### Accent
- **Accent** (`{colors.accent}`): marks only. Active TOC indicator, the left line on metric items, focus ring halo on dark surfaces, small dots. Contrast on white is about 1.9:1, so it must never carry text or be the only signal of state.
- **Accent text** (`{colors.accent-text}`): the only green allowed for text, such as inline links and status chip labels. About 5.5:1 on white.
- **Accent soft** (`{colors.accent-soft}`): background of status chips and a highlighted summary row.

### Surfaces
- **Canvas** (`{colors.canvas}`): page background and cards.
- **Surface** (`{colors.surface}`): case summary box, audience cards, tag chips.
- **Surface soft** (`{colors.surface-soft}`): diagram panels and alternating sections.
- **Hairline** and **Hairline soft**: 1px borders and dividers.

### Text
- **Ink** (`{colors.ink}`): headings, primary labels, button text on light.
- **Charcoal** (`{colors.charcoal}`): body prose.
- **Slate** (`{colors.slate}`): secondary text.
- **Steel** (`{colors.steel}`): captions, meta rows, nav links, footer. The lightest color allowed for any text (about 6.9:1 on white).
- **Stone** (`{colors.stone}`): borders of disabled controls and decorative icons only, never text.

## Typography

- **Inter** for everything. Fallbacks: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif.
- **Geist Mono** for tool chips (Jira, Laravel) and compact meta values. Fallbacks: "SF Mono", Menlo, Consolas, monospace. Never for sentences.
- Case-study prose uses `{typography.body-prose}` (18px, line-height 1.7) inside a column of 640–720px, which keeps lines at roughly 65–75 characters.
- UI text uses `{typography.body-md}` (16px). Nothing below 14px except `{typography.label-upper}` section labels.
- No italics for emphasis; use weight 500/600.

| Token | Size | Use |
|---|---|---|
| `display` | 56px | Home hero headline only |
| `heading-1` | 40px | Case-study title |
| `heading-2` | 28px | Section titles |
| `heading-3` | 22px | Card titles, subsections |
| `heading-4` | 18px | Small headings, summary labels |
| `lead` | 20px | Hero subtitle, case-study standfirst, quotes |
| `body-prose` | 18px | Case-study body |
| `body-md` | 16px | UI text, cards, forms |
| `body-sm` | 14px | Meta rows, TOC, tables |
| `label-upper` | 12px | Small uppercase section labels |
| `stat-number` | 44px | Numbers in stat tiles and metric rows |

Responsive sizes: `display` 56 → 44 (tablet) → 36 (mobile); `heading-1` 40 → 32 → 28; `body-prose` stays 18px, drops to 17px below 480px.

## Layout

- Base unit 4px; use spacing tokens only.
- Home: max width 1120px, 24px side padding on mobile, 32px on desktop. Sections separated by `{spacing.section-lg}` on desktop and `{spacing.section}` on mobile.
- Case study, desktop (≥1024px): prose column max 720px plus a sticky TOC column of about 220px on the right, 64px gap. Below 1024px the TOC becomes a collapsible "On this page" block under the title.
- Grids: stat tiles 3-up → 1-up on mobile; project cards 2-up → 1-up; audience cards 2-up → 1-up.
- Every image and diagram fits its column; tables scroll horizontally inside their own container, never the page.

## Elevation

Flat by default with hairline borders. The only shadow is on `figure-frame`, so screenshots look like real product windows. No hover lifts or glows.

## Shapes

- Cards, figures, panels: `{rounded.lg}` (12px).
- Inputs, tables, details items: `{rounded.md}` (8px).
- Chips: `{rounded.sm}` (6px) for tags, `{rounded.full}` for status chips.
- All buttons are pills (`{rounded.full}`).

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
- **Stat tiles** (`stat-tile`): `stat-number` value, `body-sm` label in steel, optional `label-upper` note.
- **Project cards** (`project-card`): screenshot or diagram on top (16:10, cropped, `{rounded.lg}` top corners), then `heading-3` title, a meta row (role · timeline) in `body-sm` steel, one-line problem, one outcome line with its number in `body-md-medium`, and a "Read case study" `text-link`.
- **Audience cards** (`audience-card`): two side-by-side cards, "Hiring for a product or analyst role?" and "Need a manual process turned into a system?", each with one sentence and one button.
- **Quote** (`quote-card`): quote text in `lead`, translation first, original language below in `body-sm` steel, attribution in `body-sm-medium`.

### Case-study blocks
- **Header:** `label-upper` client category, `heading-1` title that states the outcome or decision, `lead` standfirst of one or two sentences.
- **Summary box** (`case-summary`): a definition-list grid with Problem, My role, What I did, Outcome (one sentence each), then Team, Timeline, Tools. Tools render as `tag-chip`s. Status (for example "In daily use", "Validated, not deployed", "Staging") renders as a `status-chip`.
- **Key metrics** (`metric-row-item`): three items in a row, each with `stat-number` and a `body-sm` label; the accent line sits on the left of each item.
- **Figures** (`figure-frame` + `figure-caption`): real screenshots. Caption says what the reader should notice, and notes when data is masked.
- **Diagrams** (`diagram-panel`): inline SVG built from text content (as-is / to-be flows, role and access matrix, sprint timeline). Text inside diagrams is real text, at least 14px, using ink and steel; the accent marks the changed step only. Caption: "Diagram redrawn for this case study."
- **User story** (`story-card`): `label-upper` "User story" plus a label such as "Illustrative example", the story in `body-md-medium`, acceptance criteria as a short list in `body-md`.
- **Details** (`details-item`): native `<details>`/`<summary>` for long material such as full feature lists.
- **Table** (`data-table`): header row in `label-upper` steel on surface, rows divided by hairline-soft.
- **TOC** (`toc-item`, `toc-item-active`): steel links; the active one becomes ink with the accent line on its left.
- **Next case** and closing actions: a full-width card linking to the next case study, then `button-primary` "Download CV" and `button-secondary` "Get in touch".

### Forms
`text-input` with a visible label above every field (no placeholder-only labels). Focus state: 2px `{colors.ink}` outline with 2px offset. Errors in `{colors.error}` text plus an icon, never color alone.

### Footer
`footer-region`: name, one-line positioning, email, LinkedIn, WhatsApp, and the year. No other labels.

## Accessibility

- Contrast: all text meets WCAG AA (4.5:1, or 3:1 for 24px+). Use steel or darker for text.
- Focus: every interactive element shows a 2px ink outline with 2px offset; never remove outlines.
- One `h1` per page, headings in order, landmarks (`header`, `nav`, `main`, `footer`).
- Decorative graphics get `aria-hidden="true"`; informative images and diagrams get alt text that states the point, not just the subject.
- Respect `prefers-reduced-motion`; transitions are 150–200ms opacity or color only.

## Do

- Let real work carry the page: screenshots, redrawn diagrams, numbers with their source.
- Keep one primary button per view.
- Keep prose columns narrow and line height generous.
- Use the same case-study template on every case study.

## Don't

- Don't use the accent for text, large areas, or backgrounds of buttons.
- Don't add a second accent color, gradients, or illustrations.
- Don't use decorative labels that read like content (coordinates, "Detail A", "Drawn by", "Revision", "Rev A").
- Don't put text in images; don't shrink body text to fit.
- Don't use Mintlify's or any other brand's name, logo, wordmark, imagery, or customer logos.

## Known gaps

- No dark mode is defined. Build light only unless asked.
- Syntax-highlighting colors are not defined; the site does not need code blocks.
