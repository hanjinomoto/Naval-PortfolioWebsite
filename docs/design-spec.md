# Design Specification: *The Naval Chronicle*

Owner: ui-ux-designer agent. Scope: visual system, components, and responsive layout for the single-page portfolio.
Stack: Next.js 15 static export, React 19, Tailwind 4 (`@theme` tokens in `src/app/globals.css`), lucide-react, next/font/google.
References: `DesignReferences.png` (masthead, dark-academia library, collaged clippings, owl-post envelope), CLAUDE.md §3, 4, 6, 7.

---

## 1. Publication identity

### 1.1 Name options
| Option | Notes |
|---|---|
| **The Naval Chronicle** (recommended) | Puns on the surname and reads like a period broadsheet. The tagline makes clear it's about a person, not the navy. |
| The Thomasian Courier | Ties to UST, but readers might take it for an official UST paper (UST already has a student paper). Avoid. |
| The Avryll Gazette | Fine fallback. Less memorable. |
| The Quill & Ledger | Neutral and evocative ("ledger" fits Business Analytics). Could be a section name instead. |

**Recommended tagline:** *"A True & Faithful Record of Studies, Service & Stagecraft"*
Alternates: *"All the News Fit to Analyse"*, *"Data, Dance & Diligence Since MMXXII"* (use only if the start year is confirmed; otherwise drop the year).

**Meta strip copy (masthead top line):** `VOL. I · NO. 1` · `MANILA EDITION` · `[current year] Portfolio Issue` · `PRICE: ONE KNUT OF CURIOSITY` (use "One Moment of Your Time" if "Knut" reads as too derivative). Don't print a fake calendar date. Use "Portfolio Edition" plus the year.

### 1.2 Emblem ("the Compass-Quill roundel")
This is an original mark drawn as inline SVG at 64x64 viewBox, single colour `currentColor`, stroke-based, and it must read at 32px.
- An outer circle (r=30, stroke 1.5) and an inner circle (r=26, stroke 0.75): a double ring like a seal.
- An eight-point compass star centred in the ring: four long points (r=22) and four short points (r=12). Long points are filled, short points are outlined. The star is a nod to "Naval".
- A quill crosses diagonally from the lower-left to the upper-right, over the star. It's a simple feather path with a nib line.
- Small serif initials **J · A · N** run along the bottom arc via `<textPath>`, 5px, letter-spacing 2. Leave them out below 48px.
- Use it in the masthead (both sides of the title on desktop, centred above the title on mobile), on the wax seal (embossed variant) and as the favicon.
- Don't use a heraldic shield, animals or house colours. Don't imitate any real crest, including UST's.

---

## 2. Design tokens

### 2.1 Colour (light "broadsheet" theme is the default)
| Token | Hex | Role |
|---|---|---|
| `--color-parchment` | `#E8E2D5` | Page background |
| `--color-paper-aged` | `#D8D0C0` | Inset blocks, clippings, nav bar |
| `--color-paper-fresh` | `#F5F1E8` | Raised paper (envelope, form fields, photo mat) |
| `--color-ink` | `#171717` | Headlines, body text, heavy rules |
| `--color-ink-brown` | `#40382E` | Secondary text, decks, captions |
| `--color-ink-faded` | `#5C5246` | Meta text (dates, bylines) |
| `--color-gilt` | `#A58B54` | **Decorative only**: ornaments, rule accents, emblem tint. Never use it for text. |
| `--color-gilt-ink` | `#6B5628` | Gold-toned **text** (kickers, link hover) |
| `--color-seal` | `#6E1F1A` | Wax seal, ribbons, a single "EXTRA" accent |
| `--color-rule-soft` | `#8A7F6E` | Hairline rules and input borders (3.05:1 on parchment, meets the 3:1 non-text minimum) |
| `--color-library` | `#1C1915` | Dark "library" sections |
| `--color-library-raised` | `#2A241D` | Panels inside a library section |
| `--color-candle` | `#C2A66B` | Gold text/ornament on library backgrounds |

**Contrast ratios (WCAG 2.x, computed):**
| Foreground on background | Ratio | Use |
|---|---|---|
| ink `#171717` / parchment | **13.89** | body, AAA |
| ink / paper-aged | 11.70 | AAA |
| ink / paper-fresh | 15.90 | AAA |
| ink-brown `#40382E` / parchment | **8.92** | decks, captions, AAA |
| ink-brown / paper-aged | 7.52 | AAA |
| ink-faded `#5C5246` / parchment | **5.92** | meta, AA |
| ink-faded / paper-aged | 4.98 | AA (small text OK) |
| gilt-ink `#6B5628` / parchment | **5.45** | kickers, AA |
| gilt-ink / paper-aged | 4.59 | AA (borderline; prefer bold or large) |
| seal `#6E1F1A` / parchment | 8.68 | ribbon text alternative, AAA |
| paper-fresh on seal | 9.94 | text on ribbons/seal, AAA |
| gilt `#A58B54` / parchment | 2.53 | **fails**, decoration only |
| parchment `#E8E2D5` / library | **13.57** | library body, AAA |
| candle `#C2A66B` / library | **7.47** | library headings/kickers, AAA |
| candle / library-raised | 6.55 | AA+ |
| gilt `#A58B54` / library | 5.35 | AA, allowed as text on dark only |

**Dark "library" variant:** use it for exactly **two** full-bleed bands: **Education** (the reading room) and **Contact / Owl Post** (the envelope sits on a dark desk, like reference 4). Everything else stays on parchment. Don't build a site-wide dark mode for v1.

### 2.2 Typography (next/font/google)
| Role | Family | Weights / axes | Usage |
|---|---|---|---|
| Masthead only | **UnifrakturMaguntia** | 400 | Publication title, and nothing else (also skip it in the compact nav, see §3.2) |
| Display / headlines | **League Gothic** | variable `wdth` 75–100, 400 | Headlines, section numerals, classified headers. Always uppercase. |
| Body / text | **EB Garamond** | 400, 500, 600, 700, italic 400/500 | Body, decks (italic), captions (italic), kickers (small caps), nav |

- Kickers and the nav use EB Garamond 600 with `font-variant-caps: all-small-caps; letter-spacing: 0.12em`. Fallback is uppercase at 0.8em if small caps fail.
- Expose them as CSS variables `--font-masthead`, `--font-display`, `--font-serif` and map them in `@theme` (`--font-display: var(--font-league-gothic), "Arial Narrow", sans-serif`).
- Use `display: "swap"` and only the `latin` subset. Preload League Gothic and EB Garamond. Don't preload UnifrakturMaguntia, it's a single use.
- Body copy uses `font-variant-numeric: oldstyle-nums proportional-nums`. Dates in timelines use `lining-nums tabular-nums`.

**Type scale (rem, base 16px; clamp for fluid display sizes):**
| Token | Size | Line-height | Use |
|---|---|---|---|
| `text-masthead` | `clamp(2.75rem, 9vw, 7.5rem)` | 0.9 | Masthead title |
| `text-headline-xl` | `clamp(3rem, 7vw, 6rem)` | 0.92 | Front-page lead headline |
| `text-headline-lg` | `clamp(2.25rem, 4.5vw, 3.75rem)` | 0.95 | Section feature headlines |
| `text-headline-md` | `clamp(1.75rem, 3vw, 2.5rem)` | 1.0 | Article headlines, project title |
| `text-headline-sm` | `1.5rem` | 1.05 | Dispatch entries, classified headers |
| `text-deck` | `1.25rem` (mobile 1.125) | 1.4 | Standfirst, italic |
| `text-body` | `1.125rem` (mobile 1.0625) | 1.6 | Column text |
| `text-small` | `0.9375rem` | 1.5 | Captions, bylines, meta |
| `text-kicker` | `0.875rem` | 1.2 | Small-caps labels, nav |
| `text-micro` | `0.75rem` | 1.3 | Masthead meta strip only (keep it ≥12px) |

Measure: keep body columns between 45 and 75 characters. Paragraph spacing is `0.9em`. Use `text-align: left`, not justified (avoids rivers on mobile). Justified + `hyphens: auto` is allowed only at ≥1024px inside multi-column text.

### 2.3 Spacing (4px base)
`--space-1: 0.25rem` · `2: 0.5rem` · `3: 0.75rem` · `4: 1rem` · `5: 1.5rem` · `6: 2rem` · `7: 3rem` · `8: 4rem` · `9: 6rem` · `10: 8rem`.
- Section vertical padding: mobile `space-7`, tablet `space-8`, desktop `space-9`.
- Gap between articles inside a section: `space-6`.

### 2.4 Rules and borders
| Token | Spec | Use |
|---|---|---|
| `rule-hair` | 1px solid `rule-soft` | Column dividers, list separators |
| `rule-thin` | 1px solid `ink` | Article frames, caption tops |
| `rule-medium` | 2px solid `ink` | Section header top, nav bottom |
| `rule-heavy` | 4px solid `ink` | Masthead bottom (part of the double rule) |
| `rule-double` | `border-top: 4px solid ink` + 3px gap + 1px `ink` (two elements, or `box-shadow: 0 5px 0 -4px ink`) | Below the masthead, above the footer |
| Column gutter rule | 1px `rule-soft`, centred in the gutter | Desktop multi-column only |
Corners stay at `border-radius: 0` everywhere. The one exception is the wax seal, which is a circle.

### 2.5 Grid
- **Desktop (≥1024):** 12 columns, gutter `2rem`, outer margin `3rem`, max content width `1240px` (container `max-w-[1240px] mx-auto px-12`). Vertical column rules sit in the gutters between article blocks.
- **Tablet (640–1023):** 6 columns, gutter `1.5rem`, margin `2rem`.
- **Mobile (<640):** 1 column (4-col sub-grid allowed for meta), margin `1.25rem`, no column rules.
- Tailwind breakpoints: use the default `sm` (640) and `lg` (1024), and add `xl` 1280 only for the masthead ornaments.

---

## 3. Component patterns

### 3.1 Masthead (`<header>`, appears once)
1. **Meta strip:** `text-micro` small caps in ink-faded, three cells split by `rule-hair` verticals. Left: `VOL. I · NO. 1`. Centre: `MANILA EDITION · PORTFOLIO ISSUE [YEAR]`. Right: the price label. A `rule-thin` sits above and below. On mobile, show the centre cell only.
2. **Title row:** `[emblem] The Naval Chronicle [emblem]`. UnifrakturMaguntia, `text-masthead`, ink, centred. The emblems are 72px at ≥1280, 56px at lg, hidden below lg (a single 40px emblem goes above the title instead). Small "ear" boxes left and right of the title at ≥1024 hold `rule-thin` framed text, like the reference's side boxes: left *"Late Edition: Now Seeking Internships"* (only if the user confirms), right *"Weather: Clear Skies over España Blvd."* Both are optional, so cut them if unconfirmed.
3. **Tagline:** EB Garamond italic, `text-deck`, ink-brown, centred, with small ornament dashes `—❦—` in gilt.
4. **Double rule:** `rule-double` across the full container.
The title is the `<h1>`? **No.** The `<h1>` is the front-page headline, which carries the owner's name. Mark up the title as `<p class="masthead-title">` inside `<header>` with `aria-label="The Naval Chronicle"`.

### 3.2 Sticky compact nav + mobile menu
- `<nav aria-label="Sections">` sits below the masthead and becomes `position: sticky; top: 0` with background `paper-aged`, a `rule-medium` bottom border and z-index 40.
- **Desktop:** nine links in a centred row, EB Garamond small caps `text-kicker`, separated by `·` in gilt (`aria-hidden`). Once the masthead scrolls out, a compact title "The Naval Chronicle" fades in on the left. Use League Gothic 1.25rem uppercase here, not blackletter, so the face stays reserved for the masthead.
- **Active section:** IntersectionObserver sets `aria-current="true"`, styled as an ink 2px underline offset 6px and weight 700. Colour is never the only cue.
- **Hover:** underline `text-decoration-thickness: 1px; text-underline-offset: 6px`, colour `gilt-ink`.
- **Tablet/mobile (<1024):** the bar shows the compact title on the left and a "Sections" button on the right (lucide `Menu` icon + visible label, `aria-expanded`, `aria-controls`). It opens a full-width dropdown panel on `paper-fresh` with links stacked at 48px row height, each separated by `rule-hair` and prefixed with its section letter (`A  Front Page`). Escape and link clicks close it, and focus returns to the button.

### 3.3 Kicker
EB Garamond 600 small caps, `text-kicker`, `gilt-ink`, letter-spacing 0.12em, often with a leading `rule-thin` 24px dash. Examples: `EXCLUSIVE`, `FROM THE REGISTRAR`, `DISPATCH`, `CLASSIFIEDS`.

### 3.4 Headline
League Gothic uppercase, ink, `letter-spacing: 0.01em`, `text-wrap: balance`. Use a size token per the hierarchy. On the front page lead, set `font-stretch: 85%` for a taller, narrower look.

### 3.5 Deck / standfirst
EB Garamond italic 400, `text-deck`, ink-brown, max 60ch, `space-3` below the headline.

### 3.6 Byline
`text-small`, small caps, ink-faded. Format: `BY J. A. NAVAL · STAFF CORRESPONDENT · MANILA`. `rule-hair` lines above and below, with `space-2` padding.

### 3.7 Drop cap
First paragraph of feature articles only (Front Page, About, Project). `::first-letter` uses League Gothic, `float: left`, `font-size: 4.2em`, `line-height: 0.8`, `padding: 0.08em 0.1em 0 0`, ink. At ≥1024, add a 1px `rule-thin` box around it with 4px padding (engraved-initial feel). Don't add a box on mobile.

### 3.8 Column text
`.columns` uses CSS multi-column: `column-count: 2` at ≥1024 (3 for long About copy at ≥1280), `column-gap: 2rem`, `column-rule: 1px solid var(--color-rule-soft)`. Below 1024 it's 1 column. Avoid breaking short items across columns (`break-inside: avoid` on lists and quotes).

### 3.9 Framed photo with caption (`<figure>`)
- Mat: `paper-fresh` padding 8px, `rule-thin` border, plus an outer 1px `rule-soft` border at a 4px offset (double frame via `outline: 1px solid rule-soft; outline-offset: 4px`).
- Image filter: `grayscale(1) sepia(0.25) contrast(1.05)`. On hover at ≥1024 only, ease to `grayscale(0.6)` over 400ms. Respect reduced motion.
- `<figcaption>`: a `rule-thin` top border, then EB Garamond italic `text-small` ink-brown. Start with a small-caps lead-in ("PICTURED:"), then a factual caption.
- Portrait aspect is 4:5, via `next/image` with `unoptimized` (static export), `sizes` set and `priority` on the front page.
- Missing image: render a frame with a centred emblem and the caption *"Photograph forthcoming"*. Never leave a broken image.

### 3.10 Pull quote
League Gothic `text-headline-md` or EB Garamond italic 1.75rem. **Pick EB Garamond italic** for warmth. `rule-medium` top and bottom, centred, with an opening `"` in gilt at 3rem. Attribution in small caps. Use at most two on the page. The text must be the owner's real words or a factual summary, not an invented quotation. When nothing confirmed exists, use a factual line ("Secretary, UST Salinggawi Dance Troupe") styled as a "highlight" without quotation marks.

### 3.11 Clipping / notice block
`paper-aged` background, `rule-thin` border, padding `space-5`, a slight rotation (`rotate(-0.6deg)` / `0.4deg` alternating at ≥1024 only, 0 on mobile), and a soft shadow `0 1px 0 rgba(23,23,23,.15), 0 6px 14px -8px rgba(23,23,23,.35)`. Optional torn edge: a bottom edge `clip-path` polygon with 12–16 jagged points (≤4px amplitude). Content order: kicker, `text-headline-sm`, body `text-small`, meta line.

### 3.12 Seal / ribbon (sparing: at most 3 on the page)
- **Wax seal:** a 72–96px circle, `radial-gradient(circle at 35% 30%, #8A2B24, #6E1F1A 55%, #4E1512)` with an irregular rim (`border-radius: 48% 52% 50% 50% / 50% 47% 53% 50%`). The emblem is embossed inside in `paper-fresh` at 70% opacity plus a 1px dark inner stroke. Used on the Contact envelope (required) and optionally on the Project feature.
- **Ribbon:** a `seal` background band with `paper-fresh` text (9.94:1), small caps, notched ends via `clip-path: polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%)`. Used for "Featured Project" and maybe "Front Page".

### 3.13 Ornamental divider
Inline SVG, 240px wide max: a thin line, a small diamond, a fleuron (❦), a diamond and a line, in `gilt`, with `role="presentation"`. Place one between major sections on parchment, or use a `rule-double` instead. Don't stack an ornament and a section header back to back without `space-6` between them.

### 3.14 Section header
```
──────────────────────────────── (rule-medium)
SECTION B                          PAGE 3   ← kicker row, small caps, ink-faded
EDUCATION                                  ← League Gothic text-headline-lg, <h2>
The Reading Room: Academic Record          ← deck, italic
──────────────────────────────── (rule-hair)
```
Section letters: A Front Page, B About, C Education, D Skills, E Experience, F Organizations, G Projects, H Achievements, I Contact. "Page n" is decorative, so mark it `aria-hidden`. Desktop alignment is left. Mobile stacks it with the same order.

### 3.15 Timeline / dispatch entries (Experience)
Each entry is an `<article>` in a two-part row:
- **Dateline column** (desktop 3/12): small caps `text-small` ink-faded, tabular nums, for example `MANILA, 2024`, then the organisation name in EB Garamond 600.
- **Body** (9/12): kicker (the type, e.g. `STAGE MANAGEMENT`), `text-headline-sm` role title, then 2–4 bullet points in body text with an en-dash marker (`list-style: "– "`).
- A vertical `rule-hair` divides the two columns, with a small filled diamond (gilt, 7px) where each entry starts. This is the timeline spine.
- `rule-hair` separates entries. On mobile the dateline stacks above the body, with no spine and a left 2px `rule-soft` border instead.
- Use `[CONFIRM DATE]` placeholders verbatim if a date is unknown. Style it in italic ink-faded so it isn't mistaken for real data.

### 3.16 Skill "classifieds"
These look like a newspaper classifieds page. There are no ratings, bars or percentages.
- The container is framed with `rule-thin`, with a top header bar showing `CLASSIFIEDS: SKILLS & COMPETENCIES` in League Gothic on `ink` with `parchment` text (13.89:1).
- Each category is a classified block. The header is League Gothic `text-headline-sm` uppercase (e.g. "ANALYTICAL ARTS", "TOOLS OF THE TRADE", "STAGE & SOCIETY", "PERSONAL VIRTUES"), with friendly flavour names only beside the factual category label (`ANALYTICAL ARTS: Business & Analytical Skills`).
- Items are run-in text separated by ` ■ ` (gilt square, `aria-hidden`). Markup is `<ul>` with inline `<li>`s so screen readers get a list.
- Layout uses CSS columns: 4 at ≥1280, 3 at ≥1024, 2 at tablet, 1 on mobile, with `column-rule` hairlines and `break-inside: avoid` per block.
- Optional "Box No." flavour in micro text (`Inquire: Box I, Owl Post`), with a link to #contact.

### 3.17 Project feature article (expandable)
- Feature layout: ribbon "FEATURED PROJECT", kicker `ACADEMIC CAPSTONE`, `text-headline-lg` title, deck, byline-style role line (`ROLE: QUALITY ASSURANCE`), and a 2-column body.
- With no screenshots, use a **typographic "plate"** instead of an image: a framed `paper-aged` box with a large League Gothic project initial or title fragment, the emblem watermark at 8% opacity, and the caption *"Plate I: [Project title]. Illustration withheld pending publication."* Don't fake screenshots.
- **Expandable details:** a `<details><summary>` styled as `Continued on page G2 ▸` (small caps, `rule-thin` button frame, 44px min height, lucide `ChevronDown` rotating 180° on open). Inside go a "Key Features" list, a "Technologies" line (only confirmed tools), and "Contributions". Using native `<details>` gives keyboard and screen-reader support for free. Optionally animate height with `interpolate-size: allow-keywords` where supported.
- Links (GitHub/demo) only appear if they exist. Otherwise omit them, and never show `#` links.

### 3.18 Achievements as notices / clippings
A collage of 4 training/seminar clippings (§3.11), each with a kicker (`SEMINAR`, `TRAINING`, `CERTIFICATE`), a title, the issuing body, a date and an optional one-line description. The certificate items carry a small "NOTICE" stamp: a 1px `seal` rotated −8° outline box in `seal`-coloured small caps (8.68:1). Use at most one stamp style.

### 3.19 Owl-post contact envelope
- On a **library** band, an envelope composed in CSS: a `paper-fresh` rectangle (aspect ~1.6:1, max 720px wide), the flap as a `clip-path` triangle in `paper-aged` with a 1px `rule-soft` edge, and the wax seal (§3.12) centred on the flap point. A small inline-SVG quill lies diagonally at the lower right in `ink-brown`, decorative and `aria-hidden`.
- The "address block" on the envelope front, EB Garamond italic: *"To: J. A. Naval, care of The Naval Chronicle, Manila"*, then the verified contact lines (email, LinkedIn, GitHub only if verified), each with a lucide icon (`Mail`, `Linkedin`, `Github`) at 18px and a text label.
- **Primary CTA:** a `mailto:` link styled as a button reading "Dispatch an Owl (Email)". Ink background, parchment text, `rule-double` inset, 48px min height.
- **Form (front-end only):** Name, Email and Message fields on `paper-fresh`. Labels sit above in small caps, with 1px `rule-soft` underline-style inputs plus a 2px `ink` bottom border on focus. Validation runs on blur and submit. Errors show as an italic seal-coloured message plus a lucide `AlertCircle` icon, linked via `aria-describedby`, so the cue isn't colour alone. On submit the form opens a pre-filled `mailto:` (subject and body encoded). A visible note under the button reads: *"This form opens your email app; no message is stored or sent by this site."*
- On mobile the envelope becomes a straight paper sheet: flap hidden, seal at the top centre, and the form below.

### 3.20 Footer
`rule-double`, then a 3-cell strip like the meta strip: `© [year] J. A. Naval` · `Printed on the World Wide Web, Manila` · `Back to Front Page ↑`. A colophon line credits the fonts.

### 3.21 Links and buttons
- Inline links: ink with an underline (`1px`, offset `3px`, `text-decoration-color: gilt`). On hover the colour becomes `gilt-ink` and the underline thickens to 2px. Never rely on colour alone.
- **Primary button:** ink background, parchment text, League Gothic 1.25rem uppercase, padding `0.75rem 1.5rem`, square. Hover inverts it to a parchment background with ink text and a 1px ink border.
- **Secondary button:** transparent, `rule-thin` border, EB Garamond small caps.

---

## 4. Section layouts

| # | Section | Desktop ≥1024 (12-col) | Tablet 640–1023 (6-col) | Mobile <640 |
|---|---|---|---|---|
| 1 | **Masthead + Nav** | Full meta strip, title flanked by emblems and ear boxes, tagline, double rule. Sticky nav row of 9 links. | Meta strip shows only the centre cell; title without ear boxes; one emblem above the title. Nav becomes the "Sections" menu. | Title at ~2.75rem, emblem 40px above, tagline 1rem, a single meta line. The whole masthead is ≤ 220px tall. Sticky bar is 56px. |
| 2 | **Front Page (A)** | Lead story on cols 1–8: kicker `EXCLUSIVE`, `headline-xl` (e.g. "THOMASIAN ANALYST TAKES THE STAGE", built from real facts), deck, byline, 2-col text with drop cap, then actions ("Read My Story", plus "Download CV" only if the file exists). Portrait on cols 9–12 as a framed photo with caption. Below, a 3-up "In This Issue" strip of mini-teasers (Education / Experience / Projects), each a kicker, a `headline-sm` and one line, separated by column rules. These are teasers, not cards. | Headline full width; portrait (cols 1–3) and text (cols 4–6) side by side; teasers 3-up become a 1-col list with hairlines. | Kicker, headline, portrait (full width, max 360px, centred), deck, text, buttons stacked full width, teasers as a list. |
| 3 | **About (B)** | Section header. Cols 1–8: feature article in 2 columns (intro, interests, aspirations). Cols 9–12: sidebar with a pull quote/highlight, then a "Fact Box" clipping (Name, Programme, University, City), and an "Off the Record" interests list if confirmed. | Article 1-col on cols 1–6, with the sidebar below as a 2-col grid of fact box and highlight. | Stacked; the fact box comes first after the header for scannability. |
| 4 | **Education (C)** (library band) | Dark band, header in candle/parchment. Two "register" entries side by side (cols 1–6, 7–12), each framed by a 1px `candle` border at 40% opacity with institution in `headline-md`, programme, dates, and coursework/accomplishments as an en-dash list. A `candle` ornament sits at the top. Optional faint radial "candlelight" gradient in a corner (`rgba(194,166,107,.08)`). | Entries stacked, full width. | Stacked; same treatment; borders kept at 1px. |
| 5 | **Skills (D)** | Classifieds frame (§3.16), 3–4 columns of blocks. | 2 columns. | 1 column; header bar text wraps. |
| 6 | **Experience (E)** | Dispatch timeline (§3.15): dateline 3 cols, body 9 cols. The most significant role may get a `headline-md` and a 2-col body. | Dateline 2 cols, body 4 cols. | Dateline stacked above body with a left border. |
| 7 | **Organizations (F)** | A single-org "society page" feature. Cols 1–7: article (UST Salinggawi Dance Troupe, Secretary, duties). Cols 8–12: a "Masthead of the Troupe" box (role, term) as a clipping plus a highlight. Stage-management work can be cross-referenced. | Article, then the clipping below on the 6 cols. | Stacked. |
| 8 | **Projects (G)** | Feature article (§3.17): plate on cols 1–5, text on cols 6–12; details expand to full width below. | Plate above, text below, full width. | Plate (aspect 4:3) then text; `<details>` button full width. |
| 9 | **Achievements (H)** | Collage of 4 clippings in an asymmetric 12-col arrangement: spans 5 / 7 on row 1 and 7 / 5 on row 2, with alternating small rotations. | 2 x 2, rotations kept at ≤0.4deg. | 1 column, no rotation. |
| 10 | **Contact (I)** (library band) | Section header in parchment/candle. Envelope centred (max 720px) with the address block and mailto CTA. The form sits as a "letter" sheet to the right (cols 8–12) or below the envelope; **choose below** at 1024–1279 and side-by-side at ≥1280. | Envelope full width; form below. | Flat sheet variant (§3.19). |

Order in the DOM: masthead → nav → `<main id="main">` → sections A–I → footer. Each section is a `<section id="front|about|education|skills|experience|organizations|projects|achievements|contact" aria-labelledby>` with `scroll-margin-top: 72px` to clear the sticky nav.

---

## 5. Texture

- **Paper grain:** a `body::before` fixed overlay with an inline SVG data-URI noise layer (`pointer-events: none; z-index: 0; opacity: .35; mix-blend-mode: multiply`):
  ```
  <svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .15  0 0 0 .22 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>
  ```
  It's tiled at 240px and comes to about 0.4 KB.
- **Foxing/vignette:** background layers on `body`, `radial-gradient(ellipse at 50% 0%, transparent 60%, rgba(64,56,46,.10))` plus `radial-gradient(circle at 85% 20%, rgba(165,139,84,.06), transparent 40%)`.
- **Library bands:** the same noise at opacity .15 with `mix-blend-mode: screen`, plus one soft corner glow.
- Don't use raster textures, stain PNGs or large background images. Under `prefers-contrast: more`, disable the grain and vignette.

---

## 6. Motion

The allowed animations (and only these):
1. **Smooth scroll** for in-page anchors (`scroll-behavior: smooth` on `html`, inside a `prefers-reduced-motion: no-preference` query).
2. **Section reveal:** opacity 0→1 and translateY 12px→0, 500ms `cubic-bezier(.2,.7,.2,1)`, triggered once via IntersectionObserver. Content must be visible without JS: add the hidden state only after hydration (a `.js-reveal` class on `html`).
3. **Hover/focus micro-states:** link underline thickness and colour, button inversion, photo de-saturation. 150–250ms.
4. **Nav compact-title fade** when the masthead leaves the viewport (200ms).
5. **Project details** chevron rotation (200ms) and optional height transition.
6. **Envelope flap** (optional): on first view of Contact, the flap lifts via `rotateX(0→-160deg)`, 700ms, once. The seal stays put. No looping.
7. **Optional floating quill:** a single 3s vertical drift of ≤4px with at most 2 iterations, then rest. Never infinite.

`@media (prefers-reduced-motion: reduce)`: set every `animation-duration`/`transition-duration` to `0.01ms`, `scroll-behavior: auto`, skip reveal (content shown immediately), keep the flap static and closed, and render the quill static.

---

## 7. Accessibility

- **Skip link:** the first focusable element, "Skip to main content" → `#main`. It's visually hidden until focused, then appears top-left on `ink` with `parchment` text, padding `0.75rem 1rem` and z-index 100.
- **Focus style (global):** `:focus-visible { outline: 2px solid var(--color-ink); outline-offset: 3px; box-shadow: 0 0 0 5px var(--color-paper-fresh); }`. In library bands, the outline is `candle` (7.47:1) with box-shadow `library`. Never use `outline: none` without a replacement.
- **Contrast minimums:** body ≥ 7:1 (achieved), meta and small text ≥ 4.5:1, large display ≥ 3:1, UI borders and focus ≥ 3:1. `gilt #A58B54` is never used for text on light backgrounds.
- **Links:** always underlined in body copy. Nav links rely on position and small caps plus underline on hover and current state. External links get a lucide `ExternalLink` icon (14px, `aria-hidden`) and visually hidden text "(opens in new tab)" if `target="_blank"`.
- **Headings:** one `<h1>` (front-page headline with the owner's name), `<h2>` per section, `<h3>` for articles and entries. Kickers are `<p>`, not headings. Decorative glyphs (❦, ■, ·) get `aria-hidden`.
- **Touch targets** are ≥ 44x44px (nav rows 48px, buttons 48px). There's no horizontal overflow at 320px: masthead title clamp minimum 2.75rem, and `overflow-wrap: anywhere` on long emails and URLs.
- **Images:** the portrait's alt is its factual description ("Portrait of Jertz Avryll M. Naval"). Emblems, ornaments and the quill are `aria-hidden`. The emblem gets `<title>` only where it's the sole content of a link.
- **Forms:** visible `<label>`s, `required` + `aria-invalid`, error text linked via `aria-describedby` with icon and text, and a polite live region for the submit result.
- **Rotations and the blackletter** are decorative only. All factual text uses EB Garamond or League Gothic for legibility.
