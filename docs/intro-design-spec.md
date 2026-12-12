# Intro & House Identity Spec: *A Journey Into My World*

Owner: ui-ux-designer agent. This spec extends `docs/design-spec.md` and does not replace it.
Feature A covers the opening overlay (map intro). Feature B covers the subtle house identity inside the portfolio.

> **IP note (owner to confirm):** the copy below quotes franchise phrases as the owner requested ("Marauder's Map", "Messrs. Moony, Wormtail, Padfoot, and Prongs", "I solemnly swear…", "Hufflepuff").
> - All marks are original: no official crest, no real Hogwarts floor plan, no film typography.
> - The visible map title is the original *"A Journey Into My World"*. "The Marauder's Map" appears only in docs and code comments.
> - Neutral fallback copy is given in §A.9 in case the owner prefers to avoid the quotations.

---

## 0. File ownership (two parallel developers)

| Dev | Owns | Must not touch |
|---|---|---|
| **A: Intro** | `src/components/intro/*` (`Intro.tsx`, `FoldSheet.tsx`, `InkText.tsx`, `JourneyMap.tsx`, `Footprints.tsx`, `IntroControls.tsx`, `sound.ts`, `introBus.ts`, `fonts.ts`, `intro.css`), `src/app/page.tsx` (mount + wrapper), `src/app/layout.tsx` (pre-paint script only) | `globals.css`, section files |
| **B: Portfolio** | `src/app/globals.css` (tokens + house components), `src/components/ui/HufflepuffEmblem.tsx` (**deliver first**), `ui/Seal.tsx`, `Masthead.tsx`, `Footer.tsx`, `SiteNav.tsx`, `sections/*.tsx` | `src/components/intro/*` |

**Contracts between devs:**
- `introBus.ts` (Dev A) exports `replayIntro(): void`, which dispatches `window` event `"intro:replay"`. Dev B imports only this.
- Dev B exports `HufflepuffEmblem` (props in §B.2). Until it lands, Dev A uses a placeholder `<svg>` of the same viewBox.
- `intro.css` defines its own scoped variables (`.intro-root { --i-… }`) with the hexes below, so it doesn't depend on Dev B's tokens.

---

# FEATURE A: Opening experience

## A.1 Gating, layering, accessibility frame

**When the intro shows:**
- It shows on the first visit per browser session (`sessionStorage["intro-seen"] !== "1"`).
- It is skipped when the URL has a hash (deep link) or `?intro=0`.
- It shows again whenever `intro:replay` fires.

**Pre-paint (no flash):**
- An inline `<script>` at the top of `<head>` in `layout.tsx` adds `intro-pending` to `<html>` when the gate passes, wrapped in try/catch.
- `intro.css` rules:
  - `html.intro-pending { overflow: hidden }`
  - `html.intro-pending #site { visibility: hidden }`
  - `html.intro-pending body { background: #14110D }`
- Without JS the class is never set, so the portfolio shows normally.

**DOM and layering:**
- `page.tsx` wraps the existing skip-link, masthead, nav, main and footer in `<div id="site">`.
- `<Intro />` renders as a sibling *before* it.
- The overlay is `position: fixed; inset: 0; z-index: 90`. Controls sit at `z-index: 95`. This keeps it above the paper-grain layer (z 50) and the sticky nav (z 40).

**While open:**
- `#site` gets `inert` and `aria-hidden="true"`, and `html` gets `intro-open` (overflow hidden).
- The overlay is `role="dialog" aria-modal="true" aria-label="A journey into my world: introduction"`.
- Initial focus goes to the swear button. Focus is trapped inside the overlay. `Esc` = Skip.

**On close:**
- Set `sessionStorage["intro-seen"]="1"`.
- Remove `inert`, `intro-open` and `intro-pending`.
- Move focus to the target section's `<h2>` (tabindex -1, programmatic) or `#main`.

**Phase state machine:** `discovery → unfolding → ink → house → map → leaving → closed`. Each phase sets `data-phase` on `.intro-root`.

**Screen readers:**
- Each text line is real DOM text, and the text stage is `aria-live="polite"`.
- Decorative SVGs are `aria-hidden`.

## A.2 Intro tokens (scoped in `intro.css`)

| Var | Value | Use |
|---|---|---|
| `--i-desk` | `#14110D` | Desk base |
| `--i-wood` | `#2A1F16` | Grain stripes |
| `--i-cream` | `#F2E8D5` | Parchment face / text on desk (14.2:1 on `#1C1B18`) |
| `--i-paper-edge` | `#D9C7A3` | Burnt edges, back faces |
| `--i-ink` | `#493727` | All handwriting (9.29:1 on cream) |
| `--i-ink-wet` | `#6B4E2E` | Ink colour while "wet" (animates to `--i-ink`) |
| `--i-gold` | `#ECB939` | Wax, sparkles, markers (fills only on cream) |
| `--i-antique` | `#B58A35` | Footprints, flourishes, borders (decorative) |
| `--i-charcoal` | `#1C1B18` | Seal emboss, twine, Enter button |

**Fonts (`intro/fonts.ts`):**
- Load via `next/font/google` with `display: "swap"` and the `latin` subset.
- Apply the variables on `.intro-root` only.

| Family | Import | Role |
|---|---|---|
| IM Fell English (400, normal + italic) | `IM_Fell_English` | All handwriting lines and annotations. Readable at 15px+. |
| IM Fell English SC (400) | `IM_Fell_English_SC` | Map room labels, buttons, controls |
| Pinyon Script (400, `preload: false`) | `Pinyon_Script` | **The name only** (display, ≥44px). Fallback: `"IM Fell English", Georgia, serif` italic. |

## A.3 Discovery screen (phase `discovery`)

This must read as a desk at night, not a landing page. There's no headline, logo bar or centred CTA block.

**Desk background** (stacked `background` layers on `.intro-root`):
```
radial-gradient(ellipse at 50% 46%, rgba(236,185,57,.10) 0, transparent 38%),     /* magical glow under parchment */
radial-gradient(circle at 20% 16%, rgba(236,185,57,.10), transparent 42%),        /* candle light, top-left */
radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,.78) 100%),        /* vignette */
repeating-linear-gradient(92deg, rgba(42,31,22,.55) 0 2px, transparent 2px 11px), /* wood grain */
#14110D
```
- Add the existing SVG noise data-URI on `::before` (opacity .18, `mix-blend-mode: screen`).
- **Glow breath:** the first layer lives on `::after` with opacity `.75 ↔ 1`, 6000ms ease-in-out alternate, infinite *only in this phase*.

**Dust:**
- 8 `<span class="dust">` elements, 2–3px, `rgba(242,232,213,.35)`, `filter: blur(.6px)`.
- Each drifts `translate(±12–24px, -70px)` with opacity `0 → .6 → 0` over 14–22s (vary per element via `--d`, `--x`), infinite, linear.
- Spread them across the central 60% of the screen. Remove them after `discovery`.

**Folded parchment packet:**
- The packet is the folded state of the fold sheet (§A.4).
- Desktop size is 400×320, `rotate(-2deg)`, centred and lifted 4vh above centre.
- Face: `radial-gradient(ellipse at 50% 45%, #F2E8D5 55%, #D9C7A3 100%)` + noise.
- Shadows: `0 30px 60px -20px rgba(0,0,0,.85), 0 0 0 1px rgba(73,55,39,.45)`.
- Paper thickness: two offset under-layers (`translate(2px,3px)` and `(4px,6px)`, colour `#CDBB96`).
- Small inscription at the top of the face, IM Fell italic 15px `--i-ink`: *"For the curious traveller"*.

**Twine and seal:**
- A horizontal 9px band across the packet at its centre in `--i-charcoal`, with two 1px `rgba(236,185,57,.35)` stripes. This is the black of "yellow and black".
- Wax seal: 88px desktop, 72px mobile, centred on the twine.
  - Fill: `radial-gradient(circle at 35% 30%, #F7D36A, #ECB939 45%, #B58A35 80%, #6E5016)`.
  - Rim: `border-radius: 48% 52% 50% 50% / 50% 47% 53% 50%`.
  - Shadows: `inset 0 -3px 6px rgba(73,55,39,.5), 0 3px 8px rgba(0,0,0,.5)`.
  - Inner ring: 2px `--i-charcoal` at 78% diameter.
  - Contents: `HufflepuffEmblem variant="mono" simplified` at 52% size in `--i-charcoal`, opacity .85.
  - Engraved highlight: `drop-shadow(0 1px 0 rgba(255,240,200,.5))`.

**Primary interaction:**
- A `<button>` sits 28px below the packet: *"I solemnly swear that I am up to no good."*
- Type: IM Fell English italic, `clamp(1.125rem, 2vw, 1.5rem)`, `--i-cream`.
- No box. Below the text is a 1px `--i-antique` flourish line (an SVG swash, 70% of the text width).
- Min height 48px, padding `.5rem 1rem`.
- Hover: the flourish scales to 100% (300ms) and `text-shadow: 0 0 12px rgba(236,185,57,.35)`.
- Focus-visible: `outline: 2px solid #ECB939; outline-offset: 4px` (9.5:1 on desk).
- Clicking the packet or seal also triggers it, as a mouse convenience. It is not a second tab stop.

## A.4 Unfold (phase `unfolding`), CSS 3D

**Opened sheet sizes:**
- Desktop/tablet (≥640): `W = min(92vw, 1080px, (100svh - 140px) * 1.5625)`, `H = W * 0.64`. This matches map viewBox 1000×640.
- Mobile (<640): `W = min(92vw, 440px)`, `H = min(78svh, W * 1.45)`.

**Structure (desktop), 2 rows × 3 columns:**
```
.stage   perspective: 1800px; perspective-origin: 50% 40%
 .sheet  preserve-3d; W×H; grid
  .row.top     (y 0–50%)   transform-origin: 50% 100%   contains .p.l .p.c .p.r
  .row.bottom  (y 50–100%)                              contains .p.l .p.c .p.r
   .p.l  x 0–30%   transform-origin: 100% 50%
   .p.c  x 30–70%  (static)
   .p.r  x 70–100% transform-origin: 0% 50%
   each .p has .face (front, map/text content slice) + .back (rotateY(180deg), plain #D9C7A3 + noise); backface-visibility: hidden
```

**Content slicing:**
- The opened content (text stage, later the map) is rendered **once** in a layer *above* the panels. That layer becomes visible when the unfold completes.
- Panel faces carry only the paper texture, crease shading and faint pre-printed edge ornaments. Don't duplicate the map across six panels.

**Folded state:**
- `.row.top { rotateX(-180deg) }`, `.p.l { rotateY(180deg) }`, `.p.r { rotateY(-180deg) }`.
- `.sheet { translateY(-25%) scale(.98) }`, which keeps the visible packet (centre column, bottom row = 400×320 at W=1000) centred.
- If a flap swings *behind* the sheet mid-turn, invert its sign so it lifts toward the viewer.

**Timeline** (ms from click; easing `cubic-bezier(.45,.05,.2,1)` unless noted):

| t | Action |
|---|---|
| 0–350 | Seal cracks. The two halves (`clip-path` left/right of a jagged centre line) translate ±10px, rotate ∓12deg and fade. Twine slides out sideways (`translateX(±60%)`, opacity 0). Sound: crack + rustle. |
| 350–1050 | `.row.top` rotateX −180→0. `.sheet` translateY −25%→0 in parallel. |
| 950–1550 | Right flaps (`.row .p.r`) rotateY →0. |
| 1100–1700 | Left flaps rotateY →0. Second, softer rustle. |
| 1700–1800 | Content layer opacity 0→1. Desk glow fades to .5. Dust removed. |

**Crease shading:**
- Each panel has `::after` with `linear-gradient` toward its hinge: `rgba(73,55,39,.45)` → transparent over 35%.
- Its opacity animates `.6 → 0` with the panel's rotation. This darkens the panel mid-turn.

**Permanent creases** on the opened sheet (one `::before` over the sheet, `pointer-events: none`):
```
linear-gradient(90deg, transparent calc(30% - 8px), rgba(73,55,39,.10) 30%, rgba(255,250,235,.25) calc(30% + 1px), transparent calc(30% + 8px)),
linear-gradient(90deg, transparent calc(70% - 8px), rgba(73,55,39,.10) 70%, rgba(255,250,235,.25) calc(70% + 1px), transparent calc(70% + 8px)),
linear-gradient(0deg,  transparent calc(50% - 8px), rgba(73,55,39,.10) 50%, rgba(255,250,235,.25) calc(50% + 1px), transparent calc(50% + 8px))
```
Each panel also gets a burnt edge on the outer sheet border: `box-shadow: inset 0 0 40px rgba(122,90,40,.35)`.

**Ground shadow:**
- `.sheet-shadow` sits under the sheet: `background: rgba(0,0,0,.55); filter: blur(28px)`.
- It animates `scale(.4,.5) → scale(1.02)` over 350–1700ms.

**Mobile variant (<640):**
- 3 rows, no columns: `.row.top` (0–33%, origin bottom), `.row.mid` (static), `.row.bottom` (67–100%, origin top).
- Folded: top `rotateX(-180deg)`, bottom `rotateX(180deg)`, `.sheet` scale .96. Visible packet = middle row.
- Timeline: seal 0–300, top 300–950, bottom 750–1400, content 1400–1500.

## A.5 Ink handwriting reveal (phases `ink` → `house`)

The text stage is centred on the opened sheet, `max-width: 62ch`, centre aligned, 1rem row gap. Lines **accumulate** stacked, then sink out together.

**Ink effect (`InkText`):**
- Split the text into words (`<span class="ink-w">`), so wrapping never breaks the effect. Each word reveals left to right with a soft nib edge:
```css
@property --ink { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
.ink-w { --ink: 0%;
  -webkit-mask-image: linear-gradient(90deg, #000 calc(var(--ink) - 12%), transparent var(--ink));
          mask-image: linear-gradient(90deg, #000 calc(var(--ink) - 12%), transparent var(--ink));
  color: var(--i-ink-wet); filter: blur(1.2px); text-shadow: 0 0 1px rgba(73,55,39,.35); }
.ink-w.on { animation: ink-write var(--dur) cubic-bezier(.4,.1,.6,1) forwards, ink-dry 600ms ease-out var(--dur) forwards; }
@keyframes ink-write { to { --ink: 112%; filter: blur(0); } }
@keyframes ink-dry  { to { color: var(--i-ink); } }
```
- Per-word duration is `chars × msPerChar`, clamped to 120–520ms. The next word starts when the previous one is 75% done.
- JS computes `--dur` and the delays from the line's total budget below.
- Fallback without `@property`: animate `clip-path: inset(0 100% 0 0) → inset(0)`.

**Sequence** (t = 0 at the end of the unfold):

| t (ms) | Line | Style |
|---|---|---|
| 0–1500 | *"Messrs. Moony, Wormtail, Padfoot, and Prongs are proud to present..."* | IM Fell italic, `clamp(1.0625rem, 2vw, 1.5rem)` |
| 1700–2300 | *"A new journey awaits."* | same |
| 2500–3500 | *"The map reveals the whereabouts of..."* | same |
| 3700–4900 | **`portfolio.person.fullName`** ("Jertz Avryll M. Naval") | Pinyon Script `clamp(2.75rem, 7vw, 5.25rem)`, line-height 1.1, `--i-ink`, margin-block 0.25em |
| 4800–5200 | Name flourish below the name: `<svg viewBox="0 0 610 30"><path d="M10 20 C120 6 260 30 390 14 S560 8 600 18"/></svg>`, stroke `--i-antique` 1.5, drawn via `stroke-dasharray/offset` (pathLength=1) | width `min(80%, 520px)` |
| 5300–6500 | *"An Information Systems student navigating the intersection of technology, business, creativity, and continuous learning."* | IM Fell **roman** `clamp(1rem, 1.6vw, 1.25rem)`, max 46ch. Faster: word fade (opacity 0→1, blur 2→0, translateY 2→0, 400ms, 50ms stagger) instead of the mask |
| 6500–7100 | hold | |
| 7100–7500 | All lines sink: opacity →0, blur →1.5px, translateY 4px | |

The tagline is presentation copy. It must be confirmed by the owner, because "creativity" is not stated on the CV.

**House message** (t continues):

| t | Action |
|---|---|
| 7500–7850 | `HufflepuffEmblem variant="duo"` 72px (56 mobile) fades in, scale .9→1 |
| 7800–9000 | *"Some journeys are guided by ambition. Others are shaped by loyalty, patience, and the courage to keep going."* IM Fell italic, same size as line 1, max 44ch |
| 9150–9850 | *"Welcome to the world of a Hufflepuff."* IM Fell English SC `clamp(1.25rem, 2.4vw, 1.75rem)`, letter-spacing .04em, then a 1px `--i-antique` hairline 120px wide draws beneath it (200ms) |
| 9850–10500 | hold |
| 10500–10850 | sink out (as above) |

**Map draw:** 10850–12200 (§A.6). The total from click to an interactive map is about **14.0s**.

## A.6 Interactive map (phase `map`)

The map is a single inline SVG, `viewBox="0 0 1000 640"`, `aria-hidden="true"`, filling the opened sheet with 3% padding.
- Strokes: `--i-ink` (`#493727`) 1.5. Secondary detail is the same colour at opacity .55.
- Fills: none, except room highlights.
- Room labels use IM Fell SC 17 units. Annotations use IM Fell italic 14 units, each rotated −2 to −4deg.

**Composition (original fortress, not any real plan):**
- **Curtain wall** (double line):
  ```
  M150 90 H850 V250 H960 V350 H850 V590 H150 V350 H40 V250 H150 Z
  ```
  Draw it twice: stroke 12 `#493727`, then stroke 9 `#F2E8D5` on top. This produces a hollow wall.
- **Corner turrets:** circles r=22 at (150,90), (850,90), (150,590), (850,590). Each has an inner r=14 dotted circle (`stroke-dasharray 2 4`).
- **Corridors:** use the same double-line trick (outer 14, inner 10):
  ```
  M330 170 H470 V240 · M670 170 H530 V240 · M350 445 H440 V360 · M650 450 H560 V360 · M500 470 V360 · M580 300 H835
  ```
- **Garden paths** (single dashed line `4 6`):
  ```
  M40 610 C150 570 180 480 230 445 · M960 30 C930 80 900 120 890 245
  ```
- **Small stair hatching:** 5 short parallel lines inside corridors at (470,200) and (700,300).
- **Compass rose** at (95,520), outside the wall:
  - Rings r=56 and r=48 (stroke 1).
  - 8-point star: long points to r=46, filled `#493727`; short points to r=24, outlined.
  - Labels N/E/S/W in IM Fell SC 14.
  - A tiny badger mask at the centre (r=8).
  - Draw-in: `rotate(-30deg → 0)`, 600ms.
- **Title cartouche** at top centre:
  - Rect 340–660 × 18–70, scroll ends drawn as spirals at x=340/660.
  - Text (IM Fell SC 22): *"A Journey Into My World"*. Sub-line (italic 12): *"Being a faithful map of one student's whereabouts"*.
  - Small two-tone emblem (24 units) on each side.
- **Hufflepuff touches:**
  - A honeycomb hex pattern (`<pattern>`, hex r=9, stroke .6, opacity .12) fills the Hearth Room floor.
  - A 30-unit emblem above the keep door at (500,262).
  - Tiny badger paw prints (4-toe) at (610,560), (180,320) and (820,140), opacity .45.

**Rooms (destinations).** Each is a `<g class="room" data-room="{id}">` containing the shape and the label. The marker position is where the HTML button goes.

| # | Dest. label (button) | Room name (always on map) | Shape | Marker (x,y) | Annotation (hover/focus) | Target |
|---|---|---|---|---|---|---|
| 1 | ABOUT ME | The Hearth Room | rect 420,240 160×120 (the keep) | 500,300 | *"Where the story begins"* | `#about` |
| 2 | MY EDUCATION | The Reading Room | rect 200,120 130×100 | 265,170 | *"Lessons learned, pages turned"* | `#education` |
| 3 | MY SKILLS | The Workshop | rect 230,400 120×90 | 290,445 | *"Tools sharpened by practice"* | `#skills` |
| 4 | MY EXPERIENCES | The Stage Door | rect 670,120 130×100 | 735,170 | *"Where the cues are called"* | `#experience` |
| 5 | MY ORGANIZATIONS | The Practice Hall | rect 650,400 140×100 | 720,450 | *"Forty members, one troupe"* | `#organizations` |
| 6 | MY PROJECTS | The Drafting Tower | circle (890,300) r=55 | 890,300 | *"Tested, built, improved"* | `#projects` |
| 7 | MY ACHIEVEMENTS | The Hall of Seals | rect 440,470 120×90 | 500,515 | *"Small honours, kept with care"* | `#achievements` |

- Room names sit inside each room's top edge: y = top + 22, centred.
- Markers are ≥200 units apart, which stays ≥64px at the smallest interactive width (640px).

**Decorative labels and annotations** (non-interactive, italic, opacity .7):

| Text | Position |
|---|---|
| "Honey Cellar" | (330,560) |
| "Lantern Stair" | (600,215) |
| "Greenhouse Walk" | along the left garden path at (120,470), rotate −50deg |
| *"Keep to the path; mind the creaky step"* | (210,625) |
| *"Kindness opens most doors"* | (640,620) |
| *"Mischief managed? Not yet."* | (900,610), rotate −4deg |

**Markers:**
- HTML `<button>`s absolutely positioned over the SVG in a wrapper with `aspect-ratio: 1000/640`, at `left: x/10 %`, `top: y/6.4 %`, `translate(-50%,-50%)`.
- Each is 44×44px regardless of map scale.
- Visual: an 18px wax dot (`#ECB939` fill, 2px `#493727` ring, 6px `#1C1B18` centre dot).
- Visible label below: the destination label in IM Fell SC 14px `#493727`, with a cream halo (`text-shadow: 0 0 3px #F2E8D5, 0 0 6px #F2E8D5`).
- Group them in `<nav aria-label="Map destinations"><ul>` in table order.
- Accessible name: `"My Education. The Reading Room: Lessons learned, pages turned."`

**Hover/focus on marker *n*** (set `data-active` on the matching `.room`):
- Room shape: `fill: rgba(236,185,57,.22)`, stroke-width 2.5, `filter: drop-shadow(0 0 6px rgba(236,185,57,.55))`, transition 250ms.
- Annotation (an HTML `<span>` beside the marker, offset +28px y below the label) ink-wipes in with the same `--ink` mask, 450ms.
- Sparkle: three 4-point stars (8px, `#ECB939` fill, `#493727` 0.5 stroke) at (−18,−16), (20,−10), (6,22) px from the marker. Keyframes `scale(0) rotate(0) → scale(1) rotate(45deg) → scale(0)`, 700ms, delays 0/120/240ms, once per enter.
- Dot `scale(1.15)`.
- Focus ring: `outline: 2px solid #1C1B18; outline-offset: 2px; border-radius: 50%`.

**Golden footprints (`Footprints.tsx`):**
- One foot is a `<g>` of a sole ellipse (cx 0, cy −3, rx 3.6, ry 5) and a heel ellipse (cy 6, r 2.6).
- Fill `#B58A35`, stroke `#493727` .6, size 1:1 in map units.
- Sample points every 22 units along a hidden path (`getPointAtLength`). Feet alternate ±5 units perpendicular to the path and are rotated to the tangent.
- Trail A:
  ```
  M40 610 C150 570 180 480 230 445 H440 V300 H835
  ```
- Trail B:
  ```
  M960 30 C930 80 900 120 890 245 V300 H580 V240 H530 V170 H735
  ```
  Trail B starts 3s after A.
- Each foot: opacity `0 → .9` (150ms), hold, `→ 0` by 2600ms. Stagger 260ms per step.
- After a trail finishes, pause 2500ms, then repeat. Pause when `document.hidden` or when the overlay closes.

**Map draw-in** (t = 0 at 10850):

| t (ms) | Action |
|---|---|
| 0 | Chime |
| 0–900 | Walls/corridors draw (`pathLength="1"`, dashoffset 1→0) |
| 500–1000 | Room names fade in |
| 600 | Compass rotates in |
| 900–1300 | Markers pop (`scale .6→1`, opacity, 60ms stagger) |
| 1300 | Footprints start |
| 1400–2200 | Below the map, the line *"The map has revealed your destination."* writes in (IM Fell italic, `clamp(1rem, 1.8vw, 1.375rem)`) |
| 2200 | "Enter My World" fades in |

**"Enter My World" button:**
- `#1C1B18` background, `#F2E8D5` text (14.2:1), 1px `#B58A35` border with a `3px` inset cream ring.
- IM Fell English SC 1.125rem, letter-spacing .06em, min-height 48px, padding `.75rem 1.75rem`.
- Hover: background `#493727`, text `#ECB939` (6.2:1). Focus uses the global ink outline.

**Responsive map:**
- **≥1024 + hover:** as specified.
- **640–1023, or `(hover: none)`:**
  - Same map with interactive markers.
  - Below the map, add an **"Index of Destinations"** ledger (see mobile) so touch users see the annotations.
  - Markers stay tappable.
- **<640, mobile (chosen: simplified map + list):**
  - The opened sheet scrolls internally (`overflow-y: auto; overscroll-behavior: contain`).
  - The map shows full width at the top (≈330px wide). Drop the decorative annotations and the trail B footprints.
  - Markers become numbered wax dots 1–7. They are non-interactive: `aria-hidden`, `tabindex=-1`, `pointer-events: none`.
  - Beneath sits the ledger: `<ol>` of 7 rows, each a full-width `<button>` at min-height 52px. Each row has:
    - the numeral in a 24px wax dot
    - the destination label (IM Fell SC 1.0625rem)
    - the annotation (italic .9375rem)
    - a `rule-hair`-like 1px `rgba(73,55,39,.35)` separator
  - Then the "revealed" line and "Enter My World" (full width).
  - **Why:** at ~0.33 scale the hover labels and annotations can't fit, and a list gives large, unambiguous targets in reading order. The map stays as the visual anchor.

## A.7 Leaving transitions (phase `leaving`)

"Enter My World" lands at `#front-page`. A destination click lands at that section. Both run the same transition:

| t (ms) | Action |
|---|---|
| 0–350 | Sheet tilts `rotate(-1.2deg) translateY(-4px) scale(1.01)`, ease-out |
| 0–700 | Exit trail: 6 quick steps (90ms stagger) from the chosen marker (or the keep) straight down to beyond the sheet's bottom edge (`V 680`) |
| 450–850 | Map ink sinks: SVG and text opacity →0, blur →1.5px. Blank cream parchment remains. |
| 700–1300 | Sheet straightens and scales to cover the viewport (`scale(max(100vw/W, 100svh/H) * 1.05)`, `cubic-bezier(.7,0,.2,1)`). Its colour animates `#F2E8D5 → #E8E2D5` (the portfolio parchment). The desk fades out. |
| 1300 | Behind the now-solid parchment: unhide `#site`, then `scrollTo` the target instantly (`behavior: "auto"`, respecting `scroll-padding-top`) |
| 1300–1600 | Overlay opacity →0. Remove it. Move focus to the target heading. |

**Skip intro** (from any phase) runs a short version: a 300ms fade to parchment colour, then the 1300–1600 step. It lands at `#front-page`.

## A.8 Controls and sound

**Controls cluster:**
- Placement: fixed top-right, `top/right: max(12px, env(safe-area-inset-*))`, gap 8px. Visible in every phase.
- Buttons: min 44×44, padding `.5rem .875rem`, EB Garamond 600 all-small-caps 1rem.
  - Colours: `#F2E8D5` on `rgba(28,27,24,.72)` with a 1px `#B58A35` border.
  - Hover: border and text `#ECB939`.
- **Skip intro:** lucide `SkipForward` 16px + text "Skip intro".
- **Sound toggle:** `aria-pressed`, lucide `VolumeX`/`Volume2` + text "Sound off"/"Sound on".
  - Muted by default. Persist the choice in `localStorage["intro-sound"]`.
  - Create the `AudioContext` lazily on the first toggle-on (a user gesture).
- Mobile: same cluster with text kept. The sheet's top offset reserves 64px.

**Sound (`sound.ts`, Web Audio only, no assets):**
- Master gain is 0.8 when on. Everything routes through a `DynamicsCompressor`.

| Cue | When | Recipe |
|---|---|---|
| Seal crack | t=0 of unfold | 40ms white-noise burst → lowpass 1200Hz, gain .08, exp decay |
| Paper rustle | 350ms & 1100ms | 600ms noise buffer → bandpass 3000Hz Q .8. Gain envelope of 7 random micro-bursts (20–60ms, peaks .03–.06). Second rustle at 70% level. |
| Quill scratch | during each ink line | Every 180–320ms (random) while a line writes: 70–120ms noise → highpass 2800Hz → bandpass 5000Hz Q 2, gain .02–.03 |
| Chime | map draw t=0 | Sines 1046.5 / 1318.5 / 1568Hz, starts staggered 80ms. Attack 10ms, exp decay 1.8s, peak .05 each. Feedback delay 220ms, feedback .25, wet .3. |

Stop all scheduled nodes on skip or close.

**Replay intro** (in the portfolio, Dev B):
1. **Masthead meta strip**, left cell (≥1024): after "Vol. I · No. 1", add ` · ` then a text button "Replay the map". Style: kicker, `link-ink`, `min-h-11`, lucide `Map` 14px.
2. **Footer**, centre cell, below the publication line: a `btn-secondary` reading "Replay the intro" with the `Map` icon.
3. **Mobile Sections panel:** a last row, "✦  Replay the intro", same 48px row style. Use `gilt-ink` for the glyph.

All three call `replayIntro()`. The desktop nav row is left untouched because it's already at capacity.

## A.9 Reduced motion (`prefers-reduced-motion: reduce`)

- **Discovery:** static desk with no dust and no glow breath.
- **Swear button:** 300ms crossfade to the opened sheet. There's no 3D fold and no seal crack (the seal just fades).
- **Text:** all text lines plus the house message appear at once, statically. A **"Show the map"** button follows; there's no auto-advance timer.
- **Map:** appears instantly. Footprints are static: trail A's feet are all visible at opacity .6. No sparkles. The hover highlight stays (colour and stroke only).
- **Leave:** a 300ms crossfade to the portfolio.
- **Sound:** still available if toggled on.

**Neutral fallback copy** (if the owner opts out of quotations):
- "Messrs. … present" → *"The keepers of this chart are proud to present..."*
- Swear button → *"Break the seal and begin."*

---

# FEATURE B: Subtle house identity in the portfolio

Gold stays an accent. It never becomes body text on parchment, and there's no new colour block larger than a seal or ribbon.

## B.1 Tokens (add to `@theme` in `globals.css`)

| Token | Hex | Role |
|---|---|---|
| `--color-house-gold` | `#ECB939` | Fills (seals, dots, bars) and text on dark only |
| `--color-house-antique` | `#B58A35` | Decorative lines/ornaments on light; text on dark |
| `--color-house-charcoal` | `#1C1B18` | Ribbon and seal grounds, emblem dark |
| `--color-house-cream` | `#F2E8D5` | Text on charcoal, emblem light |
| `--color-house-brown` | `#493727` | Text and outlines on light (may replace `ink-brown` in house accents) |

**Contrast (computed, WCAG 2.x):**

| Pair | Ratio | Verdict |
|---|---|---|
| house-gold on parchment `#E8E2D5` | **1.41** | **Never** (text or meaningful UI). Gold fills on light *must* carry a `#1C1B18`/`#493727` outline. |
| house-gold on cream | 1.49 | Never |
| house-antique on parchment | 2.45 | Decorative only (below 3:1, even for UI) |
| house-gold on house-charcoal | **9.49** | AAA. Gold labels on dark ribbons. |
| house-gold on ink `#171717` | 9.87 | AAA. Skills header bar. |
| house-gold on library `#1C1915` | ≈9.5 | AAA |
| house-antique on charcoal | 5.45 | AA text on dark |
| house-cream on charcoal | 14.17 | AAA |
| house-brown on parchment | **8.75** | AAA text |
| house-brown on cream | 9.29 | AAA |
| house-gold on house-brown | 6.22 | AA |
| charcoal on house-gold | 9.49 | AAA (text *on* a gold seal) |

Gold-toned text on light continues to use the existing `--color-gilt-ink #6B5628` (5.45:1).

## B.2 `HufflepuffEmblem` (original badger-on-shield)

The official crest (helmet, mantling, rampant badger, vertically striped quarters, name scroll) is mood only. Ours is different on purpose:
- no helmet or mantling
- **horizontal** bars instead of vertical stripes
- quarters placed on the opposite diagonal
- a **front-facing badger mask** in a central roundel instead of a rampant badger

**Props:**
```ts
variant: "mono" | "duo"
simplified?: boolean
title?: string
className?: string
```
- It's decorative (`aria-hidden`) unless `title` is given.
- `viewBox="0 0 100 120"`.

**Geometry:**
- Shield: `M10 8 H90 V58 C90 88 70 106 50 114 C30 106 10 88 10 58 Z`. Stroke 3, `stroke-linejoin: round`.
- Quarter lines: `M50 8 V114` and `M10 56 H90`. Stroke 2, clipped to the shield (`<clipPath>`).
- Quarters:
  - **Top-left** (10–50 × 8–56): dark field with 4 horizontal bars at y = 15, 25, 35, 45 (h 5).
  - **Top-right:** plain light field.
  - **Bottom-left** (10–50 × 56–114): plain light field.
  - **Bottom-right** (50–90 × 56–114): dark field with bars at y = 63, 73, 83, 93 (h 5), clipped by the shield curve.
- Centre roundel: `circle cx50 cy58 r21`, light fill, stroke 2.5 dark. It overlaps all four quarters.
- **Badger mask** (inside the roundel):
  - Head: `M50 41 C60 41 66 49 66 57 C66 67 58 75 50 77 C42 75 34 67 34 57 C34 49 40 41 50 41 Z`, light fill, stroke 1.5.
  - Ears: circles r 4 at (38.5,44) and (61.5,44), dark.
  - Eye stripes (dark): `M40 45 C44 51 46 61 48.5 71 L45.5 72 C41 63 38 53 37 47 Z`, plus its mirror across x=50.
  - Eyes: r 1.3 light dots at (43.5,57) and (56.5,57).
  - Nose: ellipse (50,74) rx 3.2 ry 2.2, dark.

**Variants:**

| Variant | Dark | Light / gold | Notes |
|---|---|---|---|
| `duo` | `#1C1B18` | gold fields `#ECB939`, mask light `#F2E8D5` | Shield stroke `#1C1B18` |
| `mono` | `currentColor` | `transparent`, bars drawn as `currentColor` fills | Mask light = transparent with a currentColor outline |
| `simplified` (any variant, <40px) | | | Shield outline + roundel + mask only. Drops bars and quarter lines. Seal and favicon-size uses. |

## B.3 Placement by section

**Masthead:**
- Keep the left Compass-Quill emblem. On ≥1024, replace the **right** emblem with a **house seal**:
  - 72px circle (≥1280) / 56px (lg), rotated −6deg.
  - Outer ring 1px `house-brown`. Circular `<textPath>` in EB Garamond small caps 6.5 units: *"LOYAL · PATIENT · TRUE · DILIGENT ·"* in `house-brown`.
  - Centre: `HufflepuffEmblem duo simplified` at 55%.
- Meta strip centre cell: a 14px `duo simplified` emblem before the edition text.
- The tagline ornaments `—❦—` switch from `text-gilt` to `text-house-antique`.
- `rule-double` under the masthead gets a gold thread: add `.rule-double-house` = the existing 4px ink + 1px ink, plus a 1px `house-antique` line centred in the gap (via `background: linear-gradient(var(--color-house-antique),var(--color-house-antique)) center/100% 1px no-repeat`). Use it only under the masthead.

**About: "A Heart of Dedication"**
- A new full-width article after the existing grid, above a `rule-hair`.
- Desktop:
  - Cols 1–3: `duo` emblem 96px + kicker `HOUSE NOTES` (`gilt-ink`).
  - Cols 4–12: headline `text-headline-md` *"A Heart of Dedication"*, deck, body in `col-text`, then a run-in values line.
- Mobile: stacked, emblem 64px.
- Left border: 2px `house-antique` (decorative) on the body column.

Draft copy, **flagged: OWNER TO CONFIRM.** Every fact is from `portfolio.ts`. The values are framed as aspirations, not claims.

> **Deck:** *On loyalty, patience and the long work of getting things right.*
>
> **Body:** Much of the work in this record is the patient kind. As Secretary of the UST Salinggawi Dance Troupe, Jertz balances intensive daily training with academic responsibilities, works alongside a team of 40 members, and keeps the group's documents in order. As Quality Assurance on SmartFlow NLEX and E-Recruit, the task is careful checking: writing User Acceptance Testing cases and confirming that each system meets its requirements. As a stage manager, it is calling cues and coordinating with contestants so that the show runs for everyone else.
>
> The values Jertz aims to carry through each of these roles are loyalty, dedication, patience, hard work, fairness, kindness, collaboration and humility. The CV's own objective names the destination: honest service, and continuing to grow professionally and personally.
>
> **Values line:** `LOYALTY ■ DEDICATION ■ PATIENCE ■ HARD WORK ■ FAIRNESS ■ KINDNESS ■ COLLABORATION ■ HUMILITY`. Kicker style `gilt-ink`, with `■` in `house-antique` (`aria-hidden`). Markup is `<ul>` + inline `<li>`.

**Skills:**
- Deck becomes: *"Abilities developed through patience, practice and dedication, listed as they appear on the curriculum vitae. No ratings are given."*
- The header bar stays ink, with its text in `house-gold` (9.87:1).
- Flavour labels (`Tools of the Trade:`…) change from `ink-faded` to `gilt-ink`.
- `■` separators change to `house-antique`.

**Experience:**
- Only on entries whose highlights include coordination (both stage-manager entries), add one kicker line above the role: `IN CONCERT WITH OTHERS · COORDINATION` in `gilt-ink`.
- No ribbon. Other entries are unchanged.

**Organizations:**
- One `.ribbon-house` above the society feature: `TEAMWORK · 40 MEMBERS · SECRETARY`.
  - `house-charcoal` background, `house-gold` text (9.49:1).
  - Same notched `clip-path` as `.ribbon`.
- Replace the existing red ribbon here if one exists. Keep the total ribbon count across the page at ≤3.

**Achievements:**
- Replace the red `stamp` on the honours clipping with a **gold recognition seal** (`.seal-recognition`, 60px, rotated −8deg, absolute top-right of the clip, `aria-hidden`; the honours text remains in the clip). It's an SVG:
  - 24-point scalloped rosette (outer r 30, inner r 27), fill `house-gold`, stroke `house-charcoal` 1.2.
  - Inner ring r 22, stroke `house-charcoal` .8.
  - Centre text "HONOURS" (or the existing stamp label) in EB Garamond 600 small caps 9 units, `house-charcoal`.
  - Two short notched ribbon tails below (`house-charcoal`).
- Training clippings: add a folded gold corner, a 14px top-right triangle (`clip-path: polygon(100% 0,0 0,100% 100%)`), `house-antique` with a 1px `house-brown` hypotenuse line. Decorative only.

**Contact (owl post):**
- `Seal` gains `variant="house"`:
  - Background: `radial-gradient(circle at 35% 30%, #F7D36A, #ECB939 45%, #B58A35 80%, #6E5016)`.
  - Emblem: `HufflepuffEmblem mono simplified` in `house-charcoal` at 85% opacity, with a 2px charcoal inner ring.
  - Use it on the envelope.
- A 6px `house-charcoal` twine band runs horizontally across the envelope behind the seal, at ≥640 only.
- Kicker above the address block: `SEALED IN GOLD`.
- Everything else is unchanged (the library band already allows gold text: house-gold ≈9.5:1).

**Replay control:** see §A.8 (masthead meta strip, footer, mobile Sections panel).

## B.4 Guardrails

- At most four gold *fills* are visible per viewport: masthead seal, recognition seal, contact seal and wax dots. Never use gold for paragraph text, links on light, or large backgrounds.
- No house colours on section backgrounds. No badger illustrations beyond the emblem and mask.
- Every new decorative SVG is `aria-hidden`. Every new text uses existing type tokens.
- Reduced motion: the new house elements are static (none animate).
