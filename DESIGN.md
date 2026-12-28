---
name: Addu Development Plan
description: The website's own look. Water and land, one line with nodes on it, and twelve badges.
colors:
  navy: "#004d80"
  navy-deep: "#003a61"
  sky: "#00a2ff"
  ink: "#1c1d21"
  slate: "#4e5461"
  stone: "#6a6c69"
  mist: "#6e6a66"
  hairline: "#e6e8ec"
  paper: "#ffffff"
  shell: "#f6f7f9"
  sand: "#f2efe9"
  link-road: "#ff6a13"
  goal-teal: "#2fb2b5"
  goal-teal-ink: "#1f7879"
  goal-purple: "#82357e"
  goal-purple-ink: "#82357e"
  goal-orange: "#dc5818"
  goal-orange-ink: "#c04e14"
  goal-olive: "#9cb854"
  goal-olive-ink: "#627430"
  support: "#04a177"
  support-ink: "#147a5c"
  concern: "#94180d"
typography:
  hero-title:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "clamp(3.25rem, min(5.9vw, 11.7svh - 1.5rem), 6rem)"
    fontWeight: 700
  vision-figure:
    fontFamily: "Questrial, system-ui, sans-serif"
    fontSize: "clamp(4.25rem, 10.5vw, 8.75rem)"
    fontWeight: 400
  display-1:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "clamp(2.375rem, 6.8vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  display-2:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "clamp(1.875rem, 5vw, 3.875rem)"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.015em"
  display-3:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "clamp(1.5rem, 3.5vw, 2.625rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Questrial, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.26
    letterSpacing: "-0.005em"
  lead:
    fontFamily: "Google Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.35vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.62
  body:
    fontFamily: "Google Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.68
  small:
    fontFamily: "Google Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  eyebrow:
    fontFamily: "Questrial, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.14em"
rounded:
  badge: "26%"
  card: "24px"
  pill: "9999px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 6rem)"
  container: "104rem"
  reef: "4.5rem"
  reef-wide: "6.5rem"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.navy-deep}"
  button-on-navy:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
  goal-badge:
    textColor: "{colors.paper}"
    rounded: "{rounded.badge}"
    size: "64px"
  goal-card:
    rounded: "{rounded.card}"
    padding: "24px"
---

# Design System: Addu Development Plan

## Overview

**Creative North Star: "Coming ashore"**

This is the look of the website and of nothing else. The campaign's social posts
and the plan's designed PDF have a style of their own, and it does not apply here:
not their typefaces, not their flat fields of goal colour, not their ribbon. When a
page here needs something new, take it from the pieces below.

The site is about an atoll, so it is made of water and land. Every page opens on
water and comes ashore at a reef. What is read is read on land, on plain paper, in
a quiet serif and a lot of white space. The colour is the council's, and it belongs
to the twelve goals.

**What makes it this site:**

- The White Tern over navy, clear of the title, turned round in the Dhivehi edition.
- The reef: three swells where water meets land.
- One line with a node for each thing on it: the settlement timeline, the five
  pillars, the strategies of a goal.
- The twelve goal badges, which fly from a card into the page it opens.
- A soft slant of the goal's colour on its card, its targets and its page.
- The atoll: drone imagery round a pale lagoon, and its dark shape under the navy.
- Merriweather, Questrial and Google Sans. MV Aammu FK, MV Typewriter and MV Faseyha.
- Figures that count, and headlines whose lines rise from under their own edge.

## Colors

The brand colours are read out of the council's own slides. They live in `@theme`
in `app/globals.css`; the goals' are in `lib/plan.ts`.

- **Navy** (`#004d80`): deep water, display headings, the main button. **Navy deep**
  (`#003a61`) is its pressed state and the atoll's shape under it.
- **Sky** (`#00a2ff`): focus rings, selection, and the lagoon, mixed almost to white.
- **Ink, slate, stone, mist**: headings on light, text, captions, the quietest labels.
  Nothing smaller than `small` goes lighter than stone.
- **Paper, shell, sand**: the three grounds that count as land. **Hairline** parts them.
- **Orange road** (`#ff6a13`): the Link Road on the map, and only there.
- **Support and concern** (`lib/reactions.ts`): a light green and a dark red, chosen so
  that colour-blind readers tell them apart by lightness. For answers, and nothing else.

**The Two Forms Rule.** Every goal colour comes as a plate and an ink. The plate fills
shapes. The ink is what words and thin strokes are set in, because three of the four
plates fail as text. On the goal's own water the ink goes a step darker still
(`--goal-deep`).

**The Goals Own Colour Rule.** Teal, purple, orange and olive mean a goal. Nothing
else borrows them.

**The Flat Navy Rule.** Navy that carries text is one value, never a gradient, so its
contrast is a number and not a range. The hero is the exception, and the title sits
where its wash is solid.

## Typography

Three voices, told apart by size and not by section.

- **Display** is Merriweather, bold: page titles and section openers.
- **Heading** is Questrial, which has one weight. It carries card titles, labels,
  buttons and figures, and is set apart by size and colour. No bold is ever faked.
- **Body** is Google Sans: everything read in sentences, held to about 70 characters.

The eyebrow is a small tracked label in stone. It says something the heading does not,
such as "Goal 3 of 12". It is not put above every heading.

**Dhivehi** keeps the same sizes. Titles are MV Aammu FK, labels and actions
MV Typewriter, and text MV Faseyha. The leading opens by a third or more, words are
set further apart and letters never are, and Latin beside a Thaana title goes bold to
match its weight. All of it is in the `:lang(dv)` section of `app/globals.css`.

## Layout

One container, `shell`, at 104rem with a fluid gutter. Text carries its own limit in
`ch`, so nothing depends on the container for its measure.

**The opener.** From 80rem a section's heading stands beside the text it opens
(`opener`). Below that they stack. The two measurements behind the breakpoint are
written against the utility.

**The Reef Rule.** Water never meets the page in a straight line. Navy is water, and so
is the wash at the head of a goal's page: both end in `<ReefDivider />`, and land runs
into navy through `<ReefDivider into="navy" />`. Land meets land on a plain edge. The
reef is used for nothing else, so it never becomes a border.

**Every page opens on water.** Home has the tern. A goal has its own colour, with its
badge's drawing standing in it. The settlement history has deep navy with the atoll in
it. A page that opens on navy sets `data-dark-hero` and is listed in `OPENS_DARK` in
`site-header.tsx`, so that the bar is light from the first paint.

**One order.** The home page keeps the plan's own: turning point, atoll, vision,
pillars, goals, initiatives, and the reader's answer.

Everything is written for both directions: logical properties, `rtl:` where an arrow
points, and never a left or a right. Maps, charts and years are the exception. They
stay left to right.

## Elevation & Depth

Flat at rest. Depth comes from the ground a thing stands on, and from water lying under
land. A shadow is an answer to the pointer and takes the goal's colour
(`0 22px 44px -26px`). The one standing shadow is under the feedback pill, which floats.

## Shapes

Badges are rounded squares at 26%, as they are in the council's slides. Cards are 24px.
Buttons, dots, bars and progress marks are full rounds. Borders are one hairline.

## Components

- **Goal badge** (`goal-badge.tsx`). White glyph on the plate. One badge per goal on a
  page holds the view transition; any other sets `morph={false}`.
- **Goal card** (`goal-card.tsx`). Lies down on a phone and stands from `sm`. Number,
  name and counts, with no tagline. Under the pointer its own wash deepens, it lifts
  four pixels and the arrow fills. It does not tilt, and nothing wipes across it.
- **Goal dock** (`goal-dock.tsx`). The twelve badges at 44px as a way straight in.
- **Line and node.** `.pillar-rail`, `.timeline-*` and `.goal-strategy` are one device.
  Use it for things that are in order or joined, and not as decoration.
- **Actions.** The sentence, then its buttons on one row. The two reactions are icons,
  told apart by shape before colour, and each shows its colour under the pointer.
- **Figures** (`figures.tsx`). A target's quantity is set half as large again inside its
  own sentence. The words around it are the plan's and are not touched.
- **Counting figures** (`stat-counter.tsx`). Set to zero only while nobody can see them,
  and put back before a page is printed.
- **Share chart** (`migration-chart.tsx`). Each count stands at its own year, and each
  line is named where it ends.

**Motion** answers a scroll or a pointer, and moves only opacity and position. Three
things move by themselves: the reef and the tern, slowly, and the arrow that says there
is more below the opening. With reduced motion everything is simply there.

**Paper.** The Dhivehi PDF is this site printed, so `@media print` is part of the
design. Anything that is only there to be pressed carries `screen-only`. Anything a
script hides until it is scrolled to has to be uncovered in the print rules as well.

## Do's and Don'ts

### Do:

- **Do** keep the plan's words exactly as they are, in both languages. Design round them.
- **Do** check every change at 320, 390, 820, 1280 and 1920, in English and in Dhivehi.
- **Do** let the goals carry the home page. The pillars support them and stay quieter.
- **Do** keep the vision on flat navy, and its figure the largest thing in it.
- **Do** keep the map's north arrow small.

### Don't:

- **Don't** bring in the campaign's look: its typefaces, its ribbon, its colour fields.
- **Don't** end water on a straight edge, or put a reef between two pieces of land.
- **Don't** put a goal's plate colour on text, or white text on a plate other than a badge.
- **Don't** add a heading over the figure for registered residents. It is its own heading.
- **Don't** rotate, tilt or bounce anything on hover. This is a government document.
