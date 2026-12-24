---
name: Raydio
description: "One blue, one line. Flat signage for a site's daily report and crew radio."
colors:
  background: "#ffffff"
  tint: "#edf3ff"
  mist: "#e3edfe"
  pale: "#cfe0fd"
  line: "#d3e0f5"
  line-strong: "#a9c2ea"
  ink: "#081a3a"
  heading: "#081a3a"
  foreground: "#16294b"
  muted: "#425373"
  faint: "#55668a"
  primary: "#0862e0"
  primary-hover: "#0751bd"
  deep: "#0b3a8f"
  navy: "#0a1f4d"
  night: "#061230"
  sky: "#a9d0ff"
  app-ink: "#0b0f17"
  app-muted: "#3d4451"
  app-surface: "#f2f3f5"
  app-border: "#d5d9e0"
  app-accent: "#1e4fa3"
  app-live: "#08662f"
  app-talk: "#ae1f17"
  app-busy: "#ffb000"
typography:
  display:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.875rem, 5.7vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.3vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: "Anek Latin, Anek Devanagari, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  tag: "6px"
  row: "8px"
  button: "10px"
  plate: "0.875rem"
  full: "999px"
spacing:
  gutter: "1.25rem"
  gutter-md: "2.5rem"
  section-y: "5rem"
  section-y-lg: "8rem"
  rail-indent: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.button}"
    padding: "0.1875rem 1.5rem 0"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.navy}"
  button-secondary:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.1875rem 1.5rem 0"
    height: "3.25rem"
  button-secondary-hover:
    backgroundColor: "{colors.pale}"
  button-light:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.1875rem 1.5rem 0"
    height: "3.25rem"
  button-light-hover:
    backgroundColor: "{colors.pale}"
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.background}"
    rounded: "{rounded.button}"
    padding: "0.1875rem 1.5rem 0"
    height: "3.25rem"
  button-navy-hover:
    backgroundColor: "{colors.night}"
  early-access-tag:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.background}"
    typography: "{typography.caption}"
    rounded: "{rounded.tag}"
    height: "2rem"
  early-access-tag-on-dark:
    backgroundColor: "{colors.background}"
    textColor: "{colors.navy}"
  message-plate:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.background}"
    rounded: "{rounded.plate}"
    padding: "0.625rem 0.875rem 0.5rem"
  message-plate-picked:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
  note-input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.plate}"
    height: "3.25rem"
---

# Design System: Raydio

## Overview

**Creative North Star: "One blue, one line"**

The look comes from metro signage and strip maps: big plain words, flat colour, and one thick line with stops on it. The line says what the product does. A site's messages are the stops, and the report is where they arrive.

The page is a stack of flat, full-width fields in white, pale tint, blue and navy. A single 12px line joins them. White plates sit on the fields and hold the report, the choices and the app screens. Nothing floats, glows or fades.

The page speaks in one bilingual type family. The app screens inside it keep the app's own fonts and colours, so people see the real product and not a restyled copy.

The home page uses the whole system. The invite and legal pages use the same tokens, type, buttons and plates, but they have no line.

**Key Characteristics:**
- One 12px line, with ringed stops, that runs down the home page.
- Flat fields: white, tint, blue and navy.
- Heavy, tight Anek headlines in English and Hindi.
- Small-radius plates with no shadow.
- Real app screens, in the app's own style.

## Colors

One blue taken from the logo, its darker and paler steps, and blue-black text. Names here match the CSS variables in `app/globals.css`. The names are older than this design. They were kept because the invite and legal pages use them too.

### Primary
- **Primary blue** (`primary`, #0862e0): the blue field, the line on light fields, main buttons, links and marks. White text on it is 5.5:1.
- **Primary hover** (`primary-hover`, #0751bd): link hover on the legal pages only. Buttons do not use it.
- **Deep** (`deep`, #0b3a8f): message plates on the blue field.
- **Navy** (`navy`, #0a1f4d): the navy field, the traced part of the line, the early access tag, and primary button hover.
- **Night** (`night`, #061230): navy button hover.
- **Sky** (`sky`, #a9d0ff): secondary text on navy and deep. On the blue field, use white.

### Neutral
- **White** (`background`, #ffffff): the main field, and plates on other fields.
- **Tint** (`tint`, #edf3ff): the quiet field, used to separate two white ones.
- **Mist** (`mist`, #e3edfe): secondary buttons, picked rows, hover, and 2px rules on white.
- **Pale** (`pale`, #cfe0fd): secondary and light button hover, and 2px rules on tint.
- **Line** (`line`, #d3e0f5): thin 1px rules inside plates and menus. This is a rule colour, not the page line.
- **Strong line** (`line-strong`, #a9c2ea): input borders and the scrollbar.
- **Ink** (`ink`, #081a3a): the strongest text. `heading` is the same value, used for headings.
- **Foreground** (`foreground`, #16294b): default text.
- **Muted** (`muted`, #425373): supporting text on white, tint and mist.
- **Faint** (`faint`, #55668a): input placeholder only.

### App colours
These match the Android app (`android/src/theme/tokens.ts`). They are for app screens and the PDF only.
- **App neutrals** (`app-ink` #0b0f17, `app-muted` #3d4451, `app-surface` #f2f3f5, `app-border` #d5d9e0): text, chips and borders.
- **App accent** (`app-accent`, #1e4fa3): the app's own blue.
- **App states** (`app-live` #08662f, `app-talk` #ae1f17, `app-busy` #ffb000): free or heard, you are talking, someone else is talking.

### Named Rules
**The Flat Field Rule.** Every section sits on one flat colour: white, tint, blue or navy. No gradients.

**The App Colours Stay In The App Rule.** `app-*` colours appear only inside app-screen fragments and the PDF. Green, red and amber are never page colours.

## Typography

**Page font:** Anek Latin, with Anek Devanagari for Hindi, then the system sans.
**App fonts:** Inter for text and Space Grotesk 700 for app titles, only inside app screens. The PDF uses Inter alone.
**Code font:** Geist Mono, only for invite codes on the invite page.

Anek is a signage family made for Indian scripts, so English and Hindi look like they belong together. Set it bold and tight for headlines.

### Hierarchy
- **Display** (700, 46 to 84px, 0.98): the hero headline and the closing headline. The hero fits on one row from 1024px.
- **Title** (700, 36 to 60px, 1): section titles, up to 18 characters wide, and legal page titles.
- **Small title** (`title-sm`, 700, 32 to 40px, 1.05): the invite page title.
- **H3** (700, 26px, 1.15): step titles and sub-headings. Questions and the phone menu use weight 600.
- **Lead** (400, 21px, 1.45): the paragraph under a title, 32 to 36rem wide at most.
- **Body** (400, 18px, 1.5): normal text, up to 44rem wide.
- **Small** (400, 16px, 1.45): supporting text and report lines.
- **Caption** (400 to 600, 15px, 1.4): notes, tags and small labels.

Times, dates and totals that line up or change use tabular numbers.

### Named Rules
**The Two Voices Rule.** Anek is the page speaking. Inter and Space Grotesk are the app speaking. Never swap them.

**The Plain Words Rule.** The look comes from the metro, but the copy never says so. No metro, station or route talk. Write about messages, reports, sites and crews.

## Layout

Content sits in an 82rem container, with side padding of 1.25rem, or 2.5rem from 768px. Sections have 5rem of space above and below, or 8rem from 1024px. Two sections that share a white field drop the space between them, so they read as one.

The main layout change is at 1024px. From there, content moves 6rem right to make room for the line, and most sections become two columns: words on the left, a screen or plate on the right. Below it, everything stacks. Smaller steps are at 640px, 768px and 1280px.

The field order on the home page is white, blue, white, tint, navy, white, tint, white, blue, then a white footer.

### The page line
- **From 1024px:** one 12px line runs unbroken. It enters the hero from the left screen edge, passes the messages, reaches the report, leaves below it, curves over to the left edge, and runs down through every section to the big ring in the closing field.
- **Below 1024px:** the line runs down the hero and the three steps to the stop above the weekly report. After that, a short stub and a ringed stop sit at the top of each field. "Questions people ask" has none, because it shares the white field of the plan section.
- **Colour:** blue on white and tint, white on blue and navy. The field sets it.

### Named Rules
**The One Line Rule.** The home page has one page line. From 1024px it must never break between the hero and the closing ring. A new section must carry it.

## Elevation & Depth

There are no shadows. Depth comes from colour: a white plate on a blue, navy or tint field. On a white field, an app plate gets a 1.5px `app-border` outline instead. The header is plain white and stays at the top, with no shadow or blur.

### Named Rules
**The No Shadow Rule.** Nothing casts a shadow. If a plate gets lost, change the field or add the thin outline.

## Shapes

- **Plates** have gently rounded corners (14px, `--radius-plate`): message plates, the hero report, lists and inputs.
- **Buttons** are a little tighter (10px). Rows and menu links use 8px. Tags use 6px.
- **Stops** are full circles, 1.75rem wide, with a 7px ring in the line's colour. The middle shows the field's colour, so a stop looks like a hole.
- **The last stop** is twice as big: 3.5rem wide with a 12px ring.
- **Line bends** are wide curves (3rem radius). Its joins are square. The history strip in the weekly section has round ends.
- **The PDF page** has square corners, because it is paper.
- **Rules** are 2px between facts and questions, and 1px inside plates.

App screens keep the app's own shapes.

## Components

### Buttons
Flat plates, like the arrows on a sign.
- **Shape:** 10px corners, at least 3.25rem tall, 1.5rem side padding, Anek 650 at 18px. The small size is 2.75rem tall at 17px. A 3px top nudge centres the text, because Anek sits high.
- **Primary:** white on blue, navy on hover.
- **Secondary:** ink on mist, pale on hover. It sits next to a primary button on white.
- **Light and navy:** the pair for the blue field. Light is the main action there.
- **States:** colour changes in 0.18s. Pressing shrinks the button to 98%.

### Links
Blue, weight 600, with a 2px underline. Navy on hover, white on blue and navy fields. Legal text uses a thinner 1px underline.

### Focus
A 3px outline, 3px away from the control. It is blue on light fields, white on blue and navy, and the app's blue inside the Ask screen. Each field sets it through `--focus`.

### Early access tag
A small navy tag under a section title that says "Early access, not on Google Play yet". White on the navy field. It shows only while `REPORTS_LIVE` is false in `app/lib/plan.ts`.

### Field and title
`Field` sets the colour, the container, the spacing and the line. `FieldTitle` adds the heading and its stop. Use them for new sections.

### Hero strip map
The signature piece. Messages sit on the line, and the report sits at the end of it.
- **Messages:** white on `deep` plates, above and below the line by turns. Below 1024px they stack to its right.
- **Picking:** pick a report line or a message. Its plate turns white and its stop turns navy. The report row turns mist and its time gets a navy tag. From 1024px, the line between the two is drawn in navy. Below that, the message appears under the report line.
- **The report:** a white plate in the page's own font and colours. It is not an app screen.

### Small strips
The history strip and the free plan strip reuse the 12px line and stops to count things. They are drawings inside a section, not part of the page line. The plan strip thins to 8px on phones.

### Plates and lists
White plates on tint or navy, with 1px rules between rows. Tick rows are at least 3rem tall and turn mist on hover. A row that is off gets muted text with a line through it.

The Hindi and English sign in the steps is a navy plate. Hindi is on top, a thin rule sits between, and English is below.

### Inputs
A white plate, 3.25rem tall, with a 2px `line-strong` border that turns blue on focus. The label sits above it.

### Question buttons
Used on the navy field. White at 10% normally, 20% on hover, and solid white with ink text when picked. An arrow sits at the right.

### Questions list
Rows at least 4rem tall with 2px mist rules. The question turns blue on hover, and the arrow turns over when it opens.

### Navigation
A white bar, 4.5rem tall, that stays at the top. Links have a mist hover. Below 1024px a menu button opens a full white sheet with large rows. The invite and legal pages use the same bar with only the logo and one action.

### App screens
Five places show the app: the step plates, the weekly report, Ask, the talk phone, and the PDF. They use Inter, Space Grotesk and `app-*` colours. In the talk phone, colour, icon and words always change together, so colour is never the only sign.

### Motion
Motion shows where something came from.
- **Hero, once, from 1024px:** the line runs in (0.7s), messages land 70ms apart, then the picked line is traced. All of it is over in about 1.2s.
- **Picking a report line:** the trace redraws in 0.45s.
- **PDF lines:** they fold away in 0.35s when unticked.
- **Curve:** the page's own moves use `--ease-line`, a fast start with a soft stop.
- **Reduced motion:** the hero intro does not play, and other changes are near instant or fade only.

## Do's and Don'ts

### Do:
- **Do** keep the page line unbroken from 1024px, from the hero to the closing ring.
- **Do** build new sections with `Field` and `FieldTitle`, so the line, stops and focus colour come with them.
- **Do** put two sections on one field when they belong together, and use a new field colour when they do not.
- **Do** set Hindi in Anek Devanagari and mark it with `lang="hi"`.
- **Do** keep the existing token names. The invite and legal pages depend on them.
- **Do** say on the page that example sites, people and messages are made up.
- **Do** keep touch targets at least 44px tall.

### Don't:
- **Don't** add shadows, gradients or blur.
- **Don't** use `app-*` colours, Inter or Space Grotesk outside app screens and the PDF.
- **Don't** use green, red or amber on the page itself.
- **Don't** use metro words in the copy.
- **Don't** draw a second page line, or add a line to the invite and legal pages.
- **Don't** use `sky` for text on the blue field. Use white.
