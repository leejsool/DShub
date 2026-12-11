---
name: DS 앱 허브
description: A school snack vending machine that hands out one teacher's self-made apps.
colors:
  school-blue: "#0f74ad"
  school-blue-deep: "#0b5a87"
  price-yellow: "#f5c400"
  sticker-orange: "#f26a2e"
  glass-sky: "#36b3e6"
  cabinet-night: "#0d1b26"
  cabinet-well: "#081620"
  screen-black: "#05111a"
  tray-black: "#040c12"
  sign-navy: "#0b4f78"
  machine-rail: "#083f61"
  keycap-white: "#f4f8fb"
  label-ink: "#1d2730"
  paper: "#ffffff"
  paper-dark: "#0a131a"
  ink: "#14212b"
  ink-dark: "#e4ecf2"
  muted: "#4a5c69"
  muted-dark: "#9db0bd"
  line: "#d3dde5"
  line-dark: "#243440"
  soft: "#eef5fa"
  soft-dark: "#15242f"
  panel-dark: "#101c25"
typography:
  display:
    fontFamily: "Do Hyeon, Pretendard Variable, sans-serif"
    fontSize: "clamp(32px, 4vw, 44px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Do Hyeon, Pretendard Variable, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 42px)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Do Hyeon, Pretendard Variable, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Pretendard Variable, Pretendard, Malgun Gothic, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    lineHeight: 1.2
  key-caption:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "12.5px"
    fontWeight: 650
    lineHeight: 1.2
  figure:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    fontFeature: "tnum"
rounded:
  tag: "5px"
  plate: "7px"
  key: "10px"
  tray: "14px"
  module: "16px"
  back: "18px"
  sign: "20px"
  sticker: "50%"
spacing:
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "16px"
  xl: "22px"
  section: "clamp(40px, 5vw, 76px)"
components:
  key:
    backgroundColor: "{colors.keycap-white}"
    textColor: "{colors.sign-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.key}"
    padding: "8px 14px"
    height: "44px"
  key-pressed:
    backgroundColor: "{colors.price-yellow}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.key}"
  key-dark:
    textColor: "#e4f3fb"
    rounded: "{rounded.key}"
  download-main:
    backgroundColor: "{colors.price-yellow}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.key}"
    padding: "7px 14px"
    height: "50px"
  download:
    backgroundColor: "{colors.keycap-white}"
    textColor: "#0b3f60"
    rounded: "{rounded.key}"
    padding: "7px 14px"
    height: "50px"
  price-strip:
    backgroundColor: "{colors.price-yellow}"
    textColor: "{colors.label-ink}"
    padding: "7px 10px 8px"
  slot-code:
    backgroundColor: "{colors.label-ink}"
    textColor: "{colors.price-yellow}"
    rounded: "{rounded.tag}"
    padding: "4px 6px"
  slot-code-selected:
    backgroundColor: "{colors.sticker-orange}"
    textColor: "{colors.paper}"
  sticker-new:
    backgroundColor: "{colors.sticker-orange}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sticker}"
    size: "48px"
  new-tag:
    backgroundColor: "{colors.sticker-orange}"
    textColor: "{colors.paper}"
    rounded: "{rounded.tag}"
    padding: "1px 7px"
  ad-screen:
    backgroundColor: "{colors.screen-black}"
    rounded: "{rounded.module}"
    padding: "9px"
  pickup-tray:
    backgroundColor: "{colors.tray-black}"
    rounded: "{rounded.tray}"
    padding: "22px 16px 16px"
  package-back:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.back}"
---

# Design System: DS 앱 허브

## Overview

**Creative North Star: "The School Snack Vending Machine"**

The hub is drawn as the vending machine in the school hallway, not as an app store. The whole first viewport is the machine: a school-blue body that runs to both screen edges, a lit marquee sign on top, a wide ad screen showing the newest release, a keypad column with a "DS 매점" maker plate, a dark glass cabinet of six products on spiral coils, and a pickup tray holding the download buttons. You press a slot, it lights up, the package falls into the tray, and the tray fills with that app's files. Below the machine, the page turns into the backs of the packages: white paper with a zigzag crimp, a nutrition-label style "앱 정보" table, and numbered install steps printed like the recipe on a ramen packet.

Everything is physical and countable. Keys have a keycap bottom edge and sink 1px when pressed. Price strips are bright yellow and carry a slot code, name, version, date and device marks in the same place in every slot. Light is rationed: only the selected slot and the newest arrival are lit, and only the newest arrival gets the orange "신상" sticker. The machine is a solid object, so it keeps its colors in both light and dark schemes. Only the paper around it (log, package backs, FAQ) changes with the theme.

Density is moderate and tuned for distance reading on electronic boards: 44px minimum key height, 50px download buttons, a 16px/1.6 body, and Do Hyeon display type that reads like signage on packaging.

**Key Characteristics:**
- Full-bleed school-blue machine face holding screen, keypad, cabinet and tray in the first viewport
- Yellow price strips with dark slot codes (A1, A2, ... newest first)
- SVG snack packages: crimped bags for installed apps, cans for web apps
- Lit-slot and 신상 sticker on the newest arrival only
- Package-back guides with a nutrition-label spec table and numbered ramen-style steps
- Light/dark scheme on the paper only; the machine does not change

## Colors

A school-identity palette (blue plus the emblem's orange, sky and yellow) painted onto a machine, with near-black glass interiors and plain paper around it.

### Primary
- **School Blue** (school-blue): the machine body. Painted as a horizontal metal sheen (`#0b629a → #0f74ad → #1381bf → #0f74ad → #0b629a`). Also the "이 기기" tag, the square bullets of feature lists, and the scrollbar thumb.
- **Deep School Blue** (school-blue-deep): the keypad panel gradient, the footer band, and the focus ring on light paper.

### Secondary
- **Price-Label Yellow** (price-yellow): the price strip under every slot, the pressed state of keypad keys, the main download button, the yellow call-to-action key, the text-selection highlight, and the focus ring inside the machine and in dark mode. It is the color that says "press here" or "this is the one".

### Tertiary
- **Sticker Orange** (sticker-orange): the round "신상" sticker on the newest slot, the "새 앱" tag (shown for 45 days after an app's first release), and the slot code of the selected slot. Also the top band of the marquee's three-stripe mark.
- **Glass Sky** (glass-sky): square bullets on the ad screen, the selected row in the ad-screen playlist, and the middle stripe of the mark.

### Neutral
- **Cabinet Night** (cabinet-night): the unlit bay behind each product. A lit bay turns to `#14293a` with a warm top glow.
- **Cabinet Well** (cabinet-well), **Screen Black** (screen-black), **Tray Black** (tray-black): the three recessed openings in the machine face, darkest at the tray.
- **Sign Navy** (sign-navy): marquee frame and text, and text on white keycaps.
- **Machine Rail** (machine-rail): the 6px dark rail between the marquee and the machine face.
- **Keycap White** (keycap-white): keypad keys and secondary download buttons.
- **Label Ink** (label-ink): text on yellow, and the slot-code chip.
- **Paper / Ink / Muted / Line / Soft** (paper, ink, muted, line, soft, with `-dark` pairs): the page outside the machine. Defined once with `light-dark()` on `:root`; `:root[data-theme=light|dark]` can force a scheme. `panel-dark` is the package-back paper in dark mode.

### Per-app package colors
Each app carries its own package color and ink in `apps.js` (`color`, `ink`). They paint that app's package, its package-back header, its zigzag crimp and its numbered step circles. They are product colors, not system colors.

### Named Rules
**The Rationed Light Rule.** Only two slots may be lit at once: the selected slot and the newest arrival (A1). Unlit packages sit at `brightness(.8) saturate(.9)`. Filtered-out slots fade to 22% grayscale with a red "해당 없음" lamp.

**The Fixed Machine Rule.** The machine (sign, face, screen, keypad, cabinet, tray) and the footer use fixed colors and do not follow the color scheme. Only paper surfaces use the `light-dark()` tokens.

**The Yellow Means Press Rule.** Yellow marks the one thing to press or the one thing chosen: the pressed key, the main download, the "이 앱 받기" key, the price strip. Don't use it as decoration.

## Typography

**Display Font:** Do Hyeon (Google Fonts), falling back to Pretendard Variable
**Body Font:** Pretendard Variable (jsDelivr dynamic subset 1.3.9), falling back to Pretendard, Malgun Gothic, Apple SD Gothic Neo, system-ui

**Character:** Do Hyeon is a condensed, rounded Korean display face that looks printed on snack packaging and vending-machine signs. Pretendard carries everything that needs to be read or compared, including all version numbers and dates.

### Hierarchy
- **Display** (Do Hyeon 400, `clamp(32px, 4vw, 44px)`, 1.05): section heads (업데이트 기록, 앱 설명서, 설치가 안 될 때) and the marquee title (`clamp(30px, 3.4vw, 38px)`, 1). The ad-screen app name runs smaller (`clamp(26px, 2.4vw, 32px)`, sky-tinted) so the tagline under it leads.
- **Headline** (Do Hyeon 400, `clamp(32px, 3.6vw, 42px)`, 1.05): app name on each package back.
- **Title** (Do Hyeon 400, 24px, 1.15): package-back column heads (이런 앱이에요, 설치 방법, 처음 쓰는 법). Also the tray app name (26px), FAQ questions (20px), slot names on the price strip (20px, 18px on phone), and slot codes (16px).
- **Tagline** (Pretendard 750, `clamp(21px, 2.1vw, 28px)`, 1.32, white, balanced): what the app is, on the ad screen. It is the largest text on the screen.
- **Body** (Pretendard 400, 16px, 1.6): running text. Section intros run at 17px with a 62ch cap; ad-screen update bullets at 14px with a 72ch cap. Korean text breaks at word boundaries (`word-break: keep-all`).
- **Label** (Pretendard 650, 15px, 1.2): keys, download-button titles (750), group labels (14px).
- **Figure** (Pretendard 600-750, 13-20px, tabular numerals): every version, date and count. Versions next to a Do Hyeon name switch back to Pretendard 700.

### Named Rules
**The Tabular Figures Rule.** Every version number, date and count uses `font-variant-numeric: tabular-nums` so the slots and the log rows line up.

**The Packaging Voice Rule.** Do Hyeon only for names, codes, headings, sticker text and step numbers, always at weight 400. Never for paragraphs or running text.

## Layout

The page is the machine followed by paper bands. The machine reaches both screen edges (side padding `max(3vw, 12px)`), and its contents sit in a 1240px column. Paper bands use `max(5vw, 16px)` side padding, `clamp(40px, 5vw, 76px)` vertical padding, and the same 1240px column.

**Desktop (1061px and up).** The machine face is a two-column grid (`1fr | 340px`) with 16px gaps: ad screen top-left, keypad panel top-right, cabinet bottom-left, pickup tray bottom-right under the keypad. The tray sits beside the cabinet so the download buttons stay in a 1440x900 first viewport. The ad screen splits into the news (left) and a 216px playlist of recent releases (right). The cabinet is a 3x2 grid of slots, newest first. Package backs lay out in three columns (intro and spec table, install, first use).

**1060px and below.** The face stacks into one column: screen, keypad, cabinet, tray. Keys switch to an auto-fit grid (`minmax(7.6em, 1fr)`). The tray becomes two columns (package and name, then buttons in a wrapping row). Package backs go to two columns with the intro spanning both, and the header's download buttons wrap below the name.

**760px and below.** The playlist moves under the news as a horizontal scrolling row. Each keypad group (분류, 기기) becomes one horizontally scrolling row with its label inline, so the cabinet starts in the first viewport. Log rows go to two columns and the FAQ to one.

**600px and below (phone).** Slots go to two columns, with smaller bays (124px) and packages (102px). The price strip drops its separate version column and shows the version in the meta line. The maker plate is hidden. The ad screen keeps the tagline and the update title and drops the update bullets. After a pick, the tray sticks to the bottom of the screen while the machine is in view, collapsed to package, name and main download, with a "다른 파일 N" key to expand it. Package backs go to one column, and download buttons stack full width.

**Rhythm.** Gaps step 8 / 10 / 14 / 16 / 22px. Package backs are 44px apart.

## Elevation & Depth

Depth is physical. Openings in the machine are inset (screen, cabinet, tray get darker toward the inside), and things that stick out (keys, plate, sticker, packages) cast small, soft shadows. The paper below the machine is nearly flat: a 1px line plus one soft lift on package backs.

### Shadow Vocabulary
- **Keycap** (`inset 0 -3px 0 rgba(8,63,96,.32), 0 2px 5px rgba(0,0,0,.22)`): resting keypad key. Pressed: `inset 0 -1px 0 rgba(8,63,96,.3), 0 1px 2px rgba(0,0,0,.2)` plus `translateY(1px)`.
- **Ad-screen bezel** (`inset 0 0 0 2px #0a2535, 0 6px 16px rgba(0,0,0,.28)`).
- **Cabinet well** (`inset 0 0 0 2px #04101a, inset 0 10px 20px rgba(0,0,0,.5)`), with a diagonal glass glint over it.
- **Pickup tray** (`inset 0 12px 20px rgba(0,0,0,.75), 0 1px 0 rgba(255,255,255,.14)`). When sticky on a phone it adds `0 -10px 24px rgba(0,0,0,.45)`.
- **Sticker** (`0 3px 8px rgba(0,0,0,.35)`).
- **Package back** (`0 0 0 1px var(--line), 0 10px 28px rgba(10,30,45,.07)`).

### Mouse response
With a mouse (`hover: hover` and `pointer: fine`) the machine answers the cursor; touch screens get none of this.
- **Pointer light:** a 90px soft spot follows the cursor across keys, download buttons, playlist rows and sign links: sky on white keycaps, white on yellow, faint white on dark keys.
- **Lift:** keys and download buttons rise 2px with a deeper shadow (`0 7px 14px rgba(0,0,0,.28)`), and sink 1px when pressed. Playlist rows slide 3px right. The download icon bobs down once, suggesting the drop.
- **Turn toward the cursor:** packages in a slot or a package-back window lift and turn toward the mouse (up to 12deg around Y, 5deg around X, 520-640px perspective). An unlit package brightens while hovered; the 신상 sticker tips -4deg.
- **Glass:** a faint sky glare follows the cursor on the ad screen, and the cabinet's diagonal glint slides against the mouse (.7s ease-out).
- **Reduced motion:** no turning, no glint slide, no icon bob, no transitions.

### Named Rules
**The Recessed Machine Rule.** The machine's openings are inset, never lifted. A new machine part is either a recess (dark, inner shadow) or a fitting (light, small drop shadow and an inner highlight).

## Shapes

Rounded rectangles, sized by part: 5px tags and slot codes, 7px maker plate, 10px keys, buttons and slot bays, 14px tray, 16px machine modules, 18px package-back bottom corners, 20px top corners on the marquee. The machine face rounds only its bottom (22px), and the sign only its top, so the two read as one cabinet.

Signature forms:
- **Spiral coil**: two SVG ellipse-arc strokes (back at 42% opacity, front over the package) in `#b9c7d2`, 2.6px.
- **Crimped bag**: 120x162 SVG pillow pack. The film body bulges at the sides and pinches into two flat seals with zigzag edges and embossed serrations; fold creases run from the seals into the body. Light comes from the upper left: a cylindrical shade with a dark right edge and reflected rim, dark pinch shadows at top and bottom, a soft gloss band and a sharp highlight on the left. A white badge with a ring in the app color holds the icon, the name sits on a ribbon in the app ink (text in the app color, folded tails), and a small three-stripe mark sits top right. A thin dark outline keeps the silhouette on any background. Used for apps you install.
- **Can**: 120x162 SVG drink can with an aluminium neck and base (brushed metal gradient, necking ridges), a lid with rim, recess, score line and pull tab with rivet, and a printed sleeve in the app color whose edges curve with the cylinder. The sleeve carries a white icon tile with a soft shadow, the name, curved school-color bands, a few condensation drops, and a crisp specular line. Used for web apps. The dsrock can carries the orange/sky/yellow emblem stripes.
- **Package-back crimp**: an 8px zigzag edge (14px teeth, `conic-gradient`) in the app color on top of each package back.
- **Three-stripe mark**: orange 34px, sky 27px and yellow 20px bars, 6px tall, as the hub's emblem on the sign and in the footer.
- **신상 sticker**: a 48px orange circle rotated -12deg in the top-left of the newest bay.

## Components

### Keypad Keys
Chunky physical buttons.
- **Shape:** 10px corners, at least 44px tall, 8px 14px padding.
- **Default:** keycap white with sign-navy label text. Optional count in a smaller 13px label at 75% opacity.
- **Hover / Pressed:** hover goes to pure white. Pressed (`aria-pressed=true`) turns price-yellow, sinks 1px and loses most of its bottom edge. 120ms transform and background transitions.
- **Yellow key:** the main call to action on the ad screen and in the footer.
- **Dark key:** 10% white fill with a 1px 22% white inner line, for secondary actions on dark machine parts.
- **Focus:** 3px yellow outline, 2px offset, inside the machine.

### Download Buttons
- **Shape:** 10px corners, at least 50px tall, device icon (20px) + title (750 15px) + size and note line (550 13px).
- **Main:** the first file for the visitor's device is price-yellow. If the device is detected, the button gets a small blue "이 기기" tag.
- **Default:** keycap white with a 3px keycap bottom edge. Hover brightens 5%, and the button sinks 1px when pressed.

### Cabinet Slot
The signature product slot, rendered as one button.
- **Bay:** 138px tall (124px on phone), cabinet night with a faint cool top glow, a back coil, the SVG package, then a front coil. Packages lift 4px on hover and 6px when selected (250ms, `cubic-bezier(.2,.8,.2,1)`).
- **Price strip:** price-yellow, bottom corners 10px, a 2px inner white highlight. Row 1: slot code chip, name (Do Hyeon 20px, ellipsis), version. Row 2: date "M.DD 업데이트" and device icons (17px) pushed right.
- **Slot code:** a dark chip with yellow Do Hyeon letters. It turns orange when that slot is selected. Codes run A1-A3, B1-B3 in date order, newest first.

### Ad Screen
A dark glass display inside a bezel. What the app is comes first, what changed second. Left: an 84px app icon beside the app name (Do Hyeon, sky-tinted, with the version and the "새 앱" tag) and the tagline in large white type. Under a faint rule, a smaller update block: a sky date chip ("12.10 업데이트") with the update title, then three or four small sky-square bullets. Then a yellow "이 앱 받기" (or "바로 열기" for web apps) key and a dark "설명서 보기" key. Right: a playlist of every app by date. The selected row gets a 20% sky fill and a sky inner line.

### Maker Plate
A brushed-metal nameplate ("DS 매점", Do Hyeon, 0.08em tracking) with two screw heads, heading the keypad column. Hidden on phones.

### Pickup Tray
A tray-black recess with a smoked flap along its top edge (14px translucent sky gradient with a lighter lip). It holds the selected package (72px), the name in Do Hyeon with the version, the tagline (15px), the download buttons with this device's files first, and a "설치·사용 설명 보기" link. If no file matches the device filter, a coral message and a "모든 기기 보기" key take its place.

### Drop Animation
When a slot is pressed, a clone of its package rises 10px and then falls into the tray (Web Animations API, 560ms, `cubic-bezier(.5,0,.86,.45)`), scaling to the tray size and turning 9deg. The tray package then settles with a small bounce (260ms, `cubic-bezier(.2,.8,.2,1)`). Under `prefers-reduced-motion: reduce` the drop is skipped, all CSS transitions are off, and smooth scrolling is off.

### Update Log Row
A full-width ordered list under a 2px ink rule. Each row is a four-column grid (date 6.5em, app icon and name 10.5em, version 9em, change text), divided by 1px lines. Versions show `old → new` with the old version muted. New apps get the orange "새 앱" tag.

### Package Back
One article per app, in the app's own color.
- **Header:** app color background with app ink, a zigzag crimp on top, a display window holding the package (176x188, package 166px; 116x128 on phones), the name (headline), the tagline, and download buttons aligned right.
- **Display window:** a recessed rounded box in the package's own hue at the opposite lightness, so the package never sits on its own color: light packages (relative luminance above 0.3) get a dark window (24% app color into `#0a1620`) with a warm lamp glow; dark packages get a pale window (13% app color into white) with a white glow. A 20px shelf runs along the bottom.
- **Body:** three columns. The first has the intro, square-bulleted features and the **앱 정보** table. The second has install steps, and the third has first-use steps plus muted dash-bulleted notes.
- **앱 정보 table:** a nutrition-facts box with a 2px ink frame, a 19px weight-850 title over a 7px ink bar, and 1px ink rules between rows. Keys go left, values right.
- **Ramen steps:** numbered 30px circles in the app color with the number in Do Hyeon and a darker 2px inner ring.

### FAQ
A two-column definition list on the soft band. Each question is Do Hyeon 20px under a 2px ink rule, and key UI words in the answer are bold.

### Side Keypad
A navy fitting (`#0b4f78 → #083f61`, left corners 16px/14px, flush with the right edge of the window, a 1px light inner edge and a neutral drop shadow `-3px 8px 22px rgba(0,0,0,.3)`) that carries the page's anchors as keys, so the visitor can jump between sections from anywhere. It is a machine part, so it keeps its colors in both schemes.
- **Keys:** a keycap-white **맨 위** key with an up-arrow, then **앱 고르기**, **업데이트 기록**, **앱 설명서**, **설치 도움말** as dark keys, each with a drawn 24px-grid line icon (2x2 slots, bulleted list, open book, question mark). The section in view is the one yellow key (`aria-current`); 맨 위 is an action and never lights.
- **Wide (1340px and up, at least 600px tall):** a vertical rail centred on the right edge, always visible. Keys are 56px wide, icon over a 12.5px label (two lines where needed); the four section keys share one height (70px) and sit under a seam below 맨 위. At 1340px the rail fits the right margin beside the machine and the paper column.
- **Narrow (below that):** two 50px keys, **맨 위** and **목차** (12.5px labels), dock at the bottom right. They slide in only once the machine has scrolled above them, so they never cover the keypad or the phone's sticky pickup tray, and they rest 12px above the footer when it comes into view. 목차 opens the four section keys as a labelled panel to its left (15px, 46px tall); a key, a click outside or Escape closes it.
- **States:** hover, pointer light and press follow the keypad keys; focus is the yellow ring; no slide under reduced motion; hidden in print.

### Footer
A deep-blue sheen band with the three-stripe mark and "DS 앱 허브" in Do Hyeon 30px, one sentence, a yellow "자판기로 돌아가기" key and a dark GitHub key.

### Filter Note
When a category or device filter is on, a soft rounded note above the log and above the package backs says what is shown and offers "모두 보기". The keypad filters the slots, log rows and package backs together.

### Data-driven rendering
Slots, codes, the 신상 sticker, the ad screen, the playlist, the tray, the log and the package backs all render from `window.HUB` in `apps.js`. For a release, change the app's `version`, `date`, `downloads` (url, size), `news` (title plus 3-4 points), `info` if needed, and the top-level `updated`, then add one row to the front of `log`. Slot order and codes update on their own. `shape` is `bag` for installed apps and `can` for web apps. Each app's `color` and `ink` paint its package and its package back.

## Do's and Don'ts

### Do:
- **Do** keep the first viewport as the machine: screen, keypad, cabinet and tray on a full-bleed school-blue face.
- **Do** put the same facts in the same places on every price strip: code, name, version, date, device marks.
- **Do** light only the selected slot and the newest arrival, and give the 신상 sticker only to A1.
- **Do** use price-yellow for the one thing to press or the one thing chosen.
- **Do** set every version, date and count in tabular figures.
- **Do** give new machine parts either a recess (dark, inset shadow) or a fitting (light, small drop shadow, keycap edge).
- **Do** keep keys at least 44px and download buttons at least 50px tall.
- **Do** write install and first-use help as numbered ramen-style steps on a package back.
- **Do** keep the drop and every transition off under `prefers-reduced-motion`.

### Don't:
- **Don't** turn the hub into an app-store landing page (hero banner, tab strip, white card grid).
- **Don't** let the machine follow the dark scheme. Only paper surfaces use the `light-dark()` tokens.
- **Don't** set paragraphs or running text in Do Hyeon, or use it at any weight other than 400.
- **Don't** add a third lit slot or more than one 신상 sticker.
