---
name: Maffia18 BarberShop
description: The stand itself, online - black walls, gold-foil sign, cold fluorescent tubes, a steel shutter that rolls up.
colors:
  muro: "#0a0b0f"
  muro-2: "#12141b"
  muro-3: "#1a1d26"
  linea: "rgba(233, 237, 248, 0.12)"
  linea-fuerte: "rgba(233, 237, 248, 0.24)"
  tubo: "#f1f5ff"
  texto: "#e9ebf2"
  texto-2: "#a9aebb"
  oro: "#e0b54c"
  oro-claro: "#f3d27a"
  letrero: "#1a120b"
  letrero-2: "#24190f"
  texto-letrero: "#c4b398"
  acero: "#24456f"
  piso: "#f0c419"
  error: "#ff8a7a"
  ok: "#5fd38a"
typography:
  display:
    fontFamily: "Big Shoulders Display, Barlow, sans-serif"
    fontSize: "clamp(4.25rem, 15vw, 10rem)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Big Shoulders Display, Barlow, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Big Shoulders Display, Barlow, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 800
    lineHeight: 1
  price:
    fontFamily: "Big Shoulders Display, Barlow, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 1.85rem)"
    fontWeight: 800
    fontFeature: "tnum"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  none: "0"
  hair: "2px"
  full: "50%"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(4.5rem, 10vw, 8rem)"
  container: "1240px"
components:
  button-oro:
    backgroundColor: "{colors.oro}"
    textColor: "#14100a"
    typography: "{typography.title}"
    rounded: "{rounded.hair}"
    padding: "0.85rem 1.35rem"
  button-oro-hover:
    backgroundColor: "{colors.oro-claro}"
  button-linea:
    backgroundColor: "transparent"
    textColor: "{colors.texto}"
    rounded: "{rounded.hair}"
    padding: "0.85rem 1.35rem"
  button-linea-hover:
    textColor: "{colors.oro-claro}"
  opcion:
    backgroundColor: "{colors.muro-2}"
    textColor: "{colors.texto}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  campo-input:
    backgroundColor: "{colors.muro-2}"
    textColor: "{colors.texto}"
    rounded: "{rounded.hair}"
    padding: "0.85rem 1rem"
  precios-letrero:
    backgroundColor: "{colors.letrero}"
    textColor: "{colors.texto}"
    rounded: "{rounded.none}"
    padding: "clamp(2rem, 5vw, 4rem)"
  ticket:
    backgroundColor: "{colors.muro-2}"
    textColor: "{colors.texto}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem 1.5rem"
  persiana:
    backgroundColor: "{colors.acero}"
    rounded: "{rounded.none}"
  confirmacion-sello:
    backgroundColor: "{colors.oro}"
    textColor: "{colors.muro}"
    rounded: "{rounded.full}"
    size: "72px"
---

# Design System: Maffia18 BarberShop

## Overview

**Creative North Star: "The Stand After Hours"**

The site is the stand at Av 10 de Junio, Stand D, rebuilt in CSS: near-black blue walls, a gold-foil sign, cold white fluorescent tubes, and the steel frame of the shutter. Every surface is a piece of that stall. The page opens with the shutter rolling up off the crew's photo, prices hang on a warm brown board copied from the stand's real sign, and the booking flow ends in a paper-like "turno" ticket.

Density is street-level and confident: huge condensed uppercase signage over quiet Barlow text, with gold doing the talking. Corners stay square, depth comes from tonal wall layers and hairline rules rather than shadows, and light only appears where a real tube or sign would put it.

The system expands the incumbent brand (the gold-foil logo and the stand interior); it does not rebrand. Gold belongs to the sign, so it marks prices, the primary action, selected state and headings set like sign lettering, and nothing else.

**Key Characteristics:**
- Near-black blue wall layers (`muro`, `muro-2`, `muro-3`) carry all depth.
- Gold foil (`oro`) is the single accent, used like sign lettering.
- Condensed uppercase signage (Big Shoulders Display) over plain Barlow body.
- Square corners; 2px hairline softening on controls; circles only for faces, the stamp and status lights.
- One glowing element: the fluorescent tube rule.
- Signature motion: the flat steel shutter wiping up on load.

## Colors

A dark, cool wall with one warm metal accent and one warm wooden board.

### Primary
- **Gold Foil** (`oro`): the sign lettering. Primary buttons, prices, the "18" in the hero mark, gold section headings, selected option borders, step numbers, the nav underline, the text-selection highlight.
- **Lit Gold** (`oro-claro`): gold catching the light. Hover on gold buttons and gold links, and the focus ring.

### Secondary
- **Sign Board Brown** (`letrero`): the price board background, sampled from the stand's real sign (img/local.jpeg). Only the price board uses it.
- **Board Brown, Pressed** (`letrero-2`): hover and selected rows on the price board.
- **Board Text** (`texto-letrero`): notes and descriptions printed on the board; warm, never the cool `texto-2` there.

### Tertiary
- **Shutter Steel** (`acero`): the stand's steel frame, used only for the full-bleed shutter panel in the hero.
- **Floor-Line Yellow** (`piso`): the gallery floor marking. Defined and reserved for small markers; not used on any surface yet.

### Neutral
- **Wall** (`muro`): page background, text on gold, the shutter handle.
- **Wall, Second Coat** (`muro-2`): alternate section band (team), option tiles, inputs, ticket, confirmation, map backing.
- **Wall, Third Coat** (`muro-3`): avatar and photo placeholders, phone prefix cell, scrollbar thumb.
- **Tube White** (`tubo`): the fluorescent tube rule only.
- **Text** (`texto`): primary text.
- **Text, Dim** (`texto-2`): secondary text, captions, labels, unselected metadata.
- **Hairline** (`linea`): section dividers and resting tile borders.
- **Hairline, Strong** (`linea-fuerte`): input borders, hovered tiles, ghost-button borders, dashed ticket rows.

### Status
- **Error Coral** (`error`): invalid field borders and messages.
- **Open Green** (`ok`): the live "Abierto" status light and its text.

### Named Rules
**The Sign Lettering Rule.** Gold is the sign, not decoration. It appears on prices, the primary action, selection, and headings set as sign lettering; never as a background wash or a section fill.

**The Real Sign Rule.** `letrero` brown exists because the stand's real sign is that brown. It belongs to the price board alone; a new warm surface needs its own source in the real stand.

## Typography

**Display Font:** Big Shoulders Display (with Barlow, sans-serif), weights 700/800/900
**Body Font:** Barlow (with system-ui, sans-serif), weights 400/500/600

**Character:** Condensed industrial signage against a plain, slightly technical grotesque. Display type is always uppercase and tight; body type never is, except small tracked labels.

### Hierarchy
- **Display** (900, clamp(4.25rem, 15vw, 10rem), 0.82, -0.02em, uppercase): the "MAFFIA 18" hero mark only.
- **Headline** (800, clamp(2.6rem, 6vw, 4.5rem), 0.92, -0.01em, uppercase, balanced): section titles; the price section's title is set in gold.
- **Title** (700-800, 1.65-1.75rem, ~1, uppercase): service names on the board, booking step legends, barber names, the confirmation heading (2.2rem).
- **Price** (800-900, tabular figures, gold): board prices (clamp 1.5-1.85rem), the ticket total (2.5rem, 900), the mobile bar total (1.6rem).
- **Body** (400, 1.0625rem, 1.6; 1rem under 760px): running text, kept to 60-62ch.
- **Label** (600, 0.78-0.9rem, 0.08-0.1em, uppercase): top strip notices, contact-list terms, time-group labels, weekday on day tiles. Board group headings ("Cortes", "Barba") track wider (0.18em) in the display face with a 2px gold underline.

### Named Rules
**The Tabular Price Rule.** Every price and time slot uses tabular figures so columns line up like a printed board.

## Layout

A single centered column capped at 1240px (`container`), with fluid side gutters (`gutter`) and fluid section padding (`section`). The hero is full-bleed (up to 100svh, max 980px) with content anchored bottom-left over a two-direction wall-colored scrim; the header is sticky, transparent over the hero and turning solid wall with blur after scroll.

Sections alternate between plain wall and the `muro-2` band, separated by `linea` hairlines. The price board is a bordered panel in two columns (one under 760px). The work section pairs text with two 9:16 videos offset vertically (3.5rem stagger). The team is a 3/2/1-column grid of 4:5 portraits (1:1 on phones). Booking is a steps column beside a 380px sticky ticket; under 1020px the ticket drops below and a sticky bottom bar carries the total and the send action. The location section is a three-column photo / info / map strip collapsing to two, then one.

Gaps step through 0.5 / 0.75 / 1 / 1.25rem inside components; larger gaps use clamp(2rem, 5-6vw, 4-5rem). Breakpoints: 1020px, 860px (nav becomes full-screen overlay), 760px.

## Elevation & Depth

Flat. Depth is tonal (`muro` → `muro-2` → `muro-3`) and drawn with hairlines, never with drop shadows. Light is emitted, not cast: the tube glows, the open-status dot has a soft ring. The only cast shadow is on the floating WhatsApp button, which sits above the page by necessity.

### Shadow Vocabulary
- **Tube glow** (`box-shadow: 0 0 1px #fff, 0 2px 18px rgba(255, 255, 255, 0.35)`): the fluorescent tube rule only.
- **Status ring** (`box-shadow: 0 0 0 4px rgba(95, 211, 138, .18)`): the open-status dot when open.
- **Float** (`box-shadow: 0 6px 18px rgba(0, 0, 0, .45)`): the fixed WhatsApp button.

### Named Rules
**The Emitted Light Rule.** Glow belongs to light sources (the tube, the status light). Cards, tiles and panels never get shadows; they sit on a different coat of wall.

**The Double Frame Rule.** The price board is framed twice, like a mounted sign: a 1px gold border at 35% and a 1px gold outline at 12% offset 8px (5px on phones).

## Shapes

Square corners throughout. Panels, tiles, the price board, the ticket, the confirmation box, the shutter and photos have no radius. Interactive controls (buttons, inputs, step numbers, the tube, the shutter handle) take a 2px hairline softening (`rounded.hair`) that still reads as square. Circles (`rounded.full`) are reserved for photographic avatars and their icon placeholders, the confirmation stamp, and the live-status dot; the floating WhatsApp button is round because it is WhatsApp's mark.

Dotted and dashed lines are part of the form language: dotted leaders between service name and price, dashed rows in the ticket, a dashed box for the empty time list.

## Components

### Buttons
Signage you can press: display face, uppercase, heavy.
- **Shape:** near-square (2px), 2px border, padding 0.85rem 1.35rem; large variant 1.3rem type, 1.05rem 1.7rem padding.
- **Gold (primary):** gold fill, dark ink; hover lifts to lit gold.
- **Line (secondary):** transparent with strong hairline border; hover turns the border gold and the text lit gold.
- **Text (tertiary):** dim underlined text, offset 4px; hover to full text color.
- **States:** press nudges down 1px; disabled at 45% opacity; focus is the global 2px lit-gold outline, offset 3px.

### Option tiles (opcion)
The booking choices (service, barber, day, time) are square `muro-2` tiles with a hairline border; hover strengthens the border; checked turns the border gold, warms the tile, and turns metadata gold. Day tiles stack weekday / large display numeral / month. Unavailable times fade to 35% with a strikethrough.

### Inputs / Fields
- **Style:** `muro-2` fill, strong hairline border, 2px radius, 0.85rem 1rem padding; labels in Barlow 600.
- **Focus:** border turns gold (no outline).
- **Error:** border and message in error coral. Phone field carries a `muro-3` prefix cell.

### Navigation
Barlow 500 links with a 2px gold underline that wipes in from the left on hover, plus a compact gold "Reservar" button. Under 860px it becomes a full-screen wall overlay with 2.4rem display-face links; the two-bar menu toggle crosses into an X.

### Price board (precios / letrero)
The stand's sign as a component: `letrero` brown, double gold frame, two columns of rows. Each row is name (display, uppercase) · dotted leader · gold tabular price, with a board-text description below. Rows are toggle buttons; pressed rows take `letrero-2` and a gold check before the name.

### Turno ticket
A sticky receipt: `muro-2` panel with the tube rule bleeding across its top edge, logo and label header, dashed-ruled data rows, a solid 2px text-color rule over the gold total.

### Fluorescent tube (tubo)
A 3px tube-white bar with the tube glow. Used as the rule across the hero's base and the top edge of the ticket. It is the system's only glowing line.

### Shutter (persiana)
A flat `acero` panel covering the hero that wipes up (translateY -101%) over 1.5s on the system ease after a 0.35s delay, with a small wall-colored handle near its base. Removed entirely under reduced motion.

### Confirmation stamp
A 72px gold circle with a check that stamps in (scale 0.4 and -20deg to rest over 0.6s), centered over the confirmation box framed in gold at 45%.

## Do's and Don'ts

### Do:
- **Do** keep gold to prices, the primary action, selection and sign-lettered headings (The Sign Lettering Rule).
- **Do** build depth from the three wall coats and hairlines; tiles and panels stay flat.
- **Do** keep corners square; use the 2px hairline only on controls and circles only for faces, the stamp and status lights.
- **Do** set display type uppercase and tight; set every price and time in tabular figures.
- **Do** use the tube rule as the one glowing line, and the system ease `cubic-bezier(0.16, 1, 0.3, 1)` for motion.
- **Do** respect reduced motion: no shutter, no reveal offsets, no smooth scroll.

### Don't:
- **Don't** reuse `letrero` brown outside the price board (The Real Sign Rule).
- **Don't** put drop shadows on cards, tiles or panels (The Emitted Light Rule).
- **Don't** round panels, tiles or photos.
- **Don't** add a second accent hue; `acero` is the shutter and `piso` is reserved for small markers.
