# Top bar brief

> **A living document.** The top bar goes through periodic reviews, and this page is updated and extended after each of them.

The top bar (the ID bar) is the strip under the phone's status bar on every screen of Polkadot App. On a product it says **which product you are in** and **how the networks are doing**, and gives the product **up to two buttons** of its own. The app draws the bar; the product only fills in what the contract below allows.

The screenshots come from the Docklet Liquid prototype after v0.2.33 (unreleased; no APK matches it yet). The certification shield is hidden in them on purpose: the certification system may not ship, and the bar has to work without it (see [Certification](#certification-optional)). Collectibles, News, Gallery, Calc and the game Autumn Fortress are placeholder products; ignore what they do and how they look.

## Scope

| In this brief | Not in it |
| --- | --- |
| The bar on the app's own screens: Chats, Pocket, Settings, a chat, Cash | The dock, search and hiding the dock (R1, R2) |
| The bar on a product: icon, title, subtitle, buttons, status button | The expanded view, the app switcher, pinning (R3) |
| Inner navigation inside a product: how Back appears and works | A game's own interface |
| The product menu that opens from the title | |
| The status button and the Networks and Usage popover it opens | |
| The zone at the top that every product must leave free | |
| Full-screen and sideways products (games) | |
| Motion for all of the above | |

## The bar on the app's own screens

<table><tr>
<td><img src="img/own-chats.png" width="170"><br><sub>Chats</sub></td>
<td><img src="img/own-pocket.png" width="170"><br><sub>Pocket</sub></td>
<td><img src="img/own-settings.png" width="170"><br><sub>Settings</sub></td>
<td><img src="img/own-chat.png" width="170"><br><sub>A chat</sub></td>
<td><img src="img/own-cash.png" width="170"><br><sub>Cash, from Pocket</sub></td>
</tr></table>

The bar belongs to the app first. Chats and Pocket (the dock's tabs), Settings, and the screens opened from them use the same bar with the same geometry; a product, further down, fills in more of it.

| Screen | Left | Buttons | A tap on the name |
| --- | --- | --- | --- |
| Chats, Pocket, Settings | The screen's name in a pill: no icon, no subtitle | None | Nothing |
| A chat | Back, then a pill with the person's avatar and name | Video, Call | The chat's menu (placeholder items): View Profile, Search in Chat, Pin Chat, Share Contact; Close Chat |
| Cash | Back, then "Cash" | None | Cash's menu (placeholder items): Send, History, About Cash; Close Cash |

<table><tr>
<td><img src="img/own-chat-menu.png" width="260"><br><sub>A chat's menu (placeholder items)</sub></td>
<td><img src="img/own-cash-menu.png" width="260"><br><sub>Cash's menu (placeholder items)</sub></td>
</tr></table>

- **The same geometry as on a product:** the bar is 44 pt tall under the phone's status bar; every control is a 40 pt glass shape, 10 pt from the screen's sides and 8 pt from the next one, the status button included; the status button is always at the right end. Measured: the name's pill starts at x 10 (Chats 79 pt wide, Pocket 87, Settings 98); in a chat Back is at 10, the pill at 58, Video at 256, Call at 304 and the status button at 352.
- **Chats, Pocket and Settings have no Back:** people move between them with the dock. A product's first page follows the same rule.
- **A screen opened from a tab** (a chat, Cash) has Back at the left end. An open chat also sends the dock away so the composer has the bottom (it goes down and out in about 250 ms and comes back in about 400 ms on the list).
- **On Chats, Pocket and Settings the name isn't a button.** In a chat and in Cash it opens that screen's menu: the same glass, 238 pt wide, 40 pt rows, growing from the name like the product menu, with Close at the foot after a divider. These menus have no address, publisher, permissions or switches: that part belongs to products. **Their items are placeholders for now** and will change when these screens are designed.
- **No second title:** the screen doesn't repeat its name under the bar; its content starts right under it. Settings lost its own header and Back for this in v0.2.32.
- **The status button and its popover** are the same on every screen, the app's and the products'.
- **Moving between tabs** the bar stays where it is and the name fades over (324 ms), as between products.
- **The zone at the top** below applies to the app's own screens too.

## On a product: what's on it

![The top bar on a product, its parts numbered](img/anatomy.png)

| # | Part | Who decides it | Tap |
| --- | --- | --- | --- |
| 1 | **Product icon** | The product supplies a single-colour glyph; the app draws and tints it | Opens the product menu. On an inner page this place is the **Back** button |
| 2 | **Title**: the product's name on its first page, the page's name on an inner page | First page: the app, from the product's manifest; the product can't change it. Inner page: the product | Opens the product menu |
| 3 | **Subtitle** (optional) | The product: any one line of text, or nothing | Opens the product menu |
| 4, 5 | **Product buttons**: none, one or two | The product declares them; the app draws them | Sends the button's id to the product |
| 6 | **Status button**: networks and usage | The app. The product can't hide or change it | Opens the Networks and Usage popover |

The icon, the title and the subtitle are **one control**: a glass pill with the icon's circle in its left end. Buttons and the status button are separate glass circles.

## Layout

The reference column is the 402 × 874 pt canvas the prototype is drawn on. Use it to check an implementation, not as sizes to hard-code.

| Element | Rule | Reference |
| --- | --- | --- |
| Bar top | Right under the system status bar (its safe-area inset) | 54 |
| Bar height | 44 pt, fixed | 54–98 |
| Side margins | 10 pt, as the dock (382 of 402) | 10 |
| Product buttons | 40 pt glass circles, 8 pt apart | x 256 and 304 |
| Status button | 40 pt glass circle, 10 pt from the right edge, 8 pt after the last product button | x 352 |
| Title pill | 40 pt tall; 44 pt with a subtitle; as wide as its text, up to the space left (table below) | 10–221 on News |
| Icon circle | Inside the pill, 4 pt in from its top, bottom and left (concentric with the pill's left end); 10% of the primary colour | 32 (36 with a subtitle) |
| Icon glyph | Centred in the circle, primary colour | 22 |
| Title | 17 pt semibold, one line, ellipsis; 8 pt after the icon's circle, 16 pt before the pill's right end | x 58 |
| Subtitle | 13 pt regular, one line, ellipsis, under the title; colour halfway between the primary and the secondary text colour | |
| Gap between the pill and the buttons | 8 pt at least; the pill shrinks first, buttons never | |
| Hit areas | 44 × 44 pt for every circle (they are drawn at 40; the bar is 44 tall and the circles are 8 apart, so this fits) | proposal |

### Width: what fits

The pill gets what the buttons leave. Measured in the prototype:

| Product buttons | Title pill, at most | Text inside it, at most |
| --- | --- | --- |
| None | 334 pt | about 270 pt |
| One | 286 pt | about 222 pt |
| Two | 238 pt | about 174 pt, roughly 18 characters of title |

![Two buttons with a long title and subtitle: both end in an ellipsis, the buttons keep their size](img/bar-long.png)

A long title and a long subtitle each end in an ellipsis on their own. The buttons and the status button never shrink or move.

## The product doesn't draw its own title

**The app shows the product's name in the bar, so a product no longer needs a title of its own at the top of its page.**

- **On the product's first page the title is the product's name.** It comes from the manifest, not from the page's `<title>`, and the product can't change it: there the bar is how a person knows which product they are in.
- **On an inner page the title is that page's name,** set by the product (an article's headline, a photo's name). See [Inner navigation](#inner-navigation-and-back).
- **Recommended to remove from the page,** since the bar now does all of these: the product's name or logo as a header, its own top bar, its own Back button at the top, its own "more" (⋯) or menu button at the top right.
- **Keep:** headings of the content itself ("Today", "Animals", a section name). They are content, not the product's identity.
- **Example:** Collectibles had its own header with its name and a search button. With the bar, that header is gone and its search moved into the bar as a product button; its search field now opens 68 pt lower, under the bar.

### Subtitle

<table><tr>
<td><img src="img/bar-calc.png" width="300"><br><sub>No subtitle: a 40 pt pill</sub></td>
<td><img src="img/bar-collect.png" width="300"><br><sub>With a subtitle: the pill grows to 44 pt</sub></td>
</tr></table>

- **Optional.** A product can leave it out; then the pill is 40 pt tall and the title is centred in it.
- **Free text, one line.** Anything the product wants to say about where you are: "171 pieces to find", "Thursday, 27 November", "48 photos", "Your move", "2 running". It ends in an ellipsis when it doesn't fit.
- **Live.** The product can change it at any time, for example as a count changes or on an inner page ("Article").
- **Plain text** in the bar's colour and font. Whether the app strips emoji or limits anything else is a proposal; see Open questions.

## Product icon

- **What the product gives:** a single-colour SVG glyph on a 24 × 24 grid (proposal: a file of its own, since a coloured launcher icon can't be tinted). The app tints it with the bar's primary colour in every theme; the product's own colours are never used in the bar.
- **Where:** in the title pill's left end, in a 32 pt circle (36 with a subtitle) 4 pt in from the pill's edge, the glyph 22 pt.
- **What it does:** together with the title it is the product's control. A tap on either opens the product menu.
- **Pressed:** the whole pill swells 3 pt all round and lights up a little, and stays so while the menu is open.
- **On an inner page** the icon's place becomes Back (see below).
- **No glyph supplied:** the Polkadot logo in the circle.

## Product buttons: none, one or two

<table><tr>
<td><img src="img/bar-calc.png" width="260"><br><sub>None</sub></td>
<td><img src="img/bar-gallery.png" width="260"><br><sub>One</sub></td>
<td><img src="img/bar-news.png" width="260"><br><sub>Two</sub></td>
</tr></table>

- **A product chooses**: no buttons, one or two. Two is the limit: the manifest has room for two, there is no overflow menu, and the product menu holds no product actions.
- **Order:** as declared, left to right.
- **The app draws them:** the same glass as the status button and the dock, a 20 pt glyph in the primary colour.
- **What the product declares for each:**
  - an id, returned on tap;
  - a glyph, from the app's set or the product's own single-colour SVG;
  - a label, read by the screen reader, required;
  - optionally a dot badge;
  - optionally disabled.
- **What a product can't put there:** text, its own colours, or a glyph that looks like the app's own marks (a shield, a check mark, a lock, the Polkadot logo).
- **They can change at runtime**, for example a different pair on an inner page. A change fades in with the screen (see Motion).
- **Pressed:** the circle swells 3 pt all round and lights up a little.

## Inner navigation and Back

<table><tr>
<td><img src="img/nav-0-root.png" width="190"><br><sub>The product's first page: its icon in the pill</sub></td>
<td><img src="img/nav-1-in-120.png" width="190"><br><sub>120 ms after opening an inner page: Back appears, the page slides in</sub></td>
<td><img src="img/nav-2-inner.png" width="190"><br><sub>Inner page: Back on its own, then the page's name and its description</sub></td>
<td><img src="img/nav-3-back-150.png" width="190"><br><sub>150 ms after Back: the icon returns, the page slides out</sub></td>
</tr></table>

- **On the product's first page there is no Back at all.** Its place is the product's icon. The system Back and the edge swipe do nothing there either: Back exists only after a person has gone into the product's inner pages. A person leaves the product by the dock. (The prototype still closes the product on the system Back from its first page; that changes.)
- **As soon as the product goes one page deeper**, the icon's place turns into Back: a 40 pt glass circle of its own at the left edge, with the title pill 8 pt after it. The icon fades out as Back fades in, in one motion with the new page sliding in from the right.
- **The title becomes the page's name,** given by the product: an article's headline, a photo's name. It fades in with the new page.
- **The subtitle is the page's description, only if the product needs one** ("Ecosystem · 2 h ago", "Today · 9:10"). Without it the pill is 40 pt, as on a first page without a subtitle.
- **The buttons** can stay or change for the inner page; the status button is always there.
- **Back works the same three ways:** the Back button, the system Back on Android, and a swipe from the left edge on iOS (proposal). Each takes the product one page back.
- **Back to the first page:** Back turns into the icon again, the product's name and its subtitle return at once (with the slide, not after it), and the pill slides back to the left edge.
- **A tap on the title** still opens the product menu on an inner page.

**What the product has to tell the app.** The app can't see inside a product, so the product reports how deep it is:

1. When it opens an inner page, it tells the app it can go back (or its depth).
2. When Back is used in any of the three ways, the app sends the product a `back` event; the product goes back and reports where it now is.
3. When it reaches its first page, it reports that it can't go back, and the app puts the icon back.

A product that uses browser history can have the app follow it instead; either way the app needs one source of truth. See Open questions.

## Product menu

<table><tr>
<td><img src="img/menu-open.png" width="230"><br><sub>Open. The prototype still draws Certified (faint: not certified) and Audited in the badge row; without certification they go</sub></td>
<td><img src="img/menu-perm.png" width="230"><br><sub>Permissions opened: the tile turns solid, the list appears under it</sub></td>
</tr></table>

<table><tr>
<td><img src="img/menu-60.png" width="230"><br><sub>60 ms: it grows out of the title's left end</sub></td>
<td><img src="img/menu-120.png" width="230"><br><sub>120 ms</sub></td>
<td><img src="img/menu-out-100.png" width="230"><br><sub>Closing, 100 ms: back toward the title</sub></td>
</tr></table>

- **Opens** from a tap on the icon, the title or the subtitle.
- **Where:** 280 pt wide, 10 pt from the left edge, 6 pt under the bar. It grows out of the title's left end, where the icon is.
- **What's in it, top to bottom.** No product actions here: those are the product buttons in the bar.
  - **Info block**, in a light frame:
    - the product's **.dot address**, largest;
    - **who publishes it**;
    - a row of **badges** (see Certification);
    - two tiles: **Permissions** ("4/7") and **Usage** ("7%"). A tap on a tile turns it solid and lists under it what is behind the number: the permissions granted, or how its usage splits between Messages, Files and Transactions. One list at a time; a second tap closes it.
  - **Always Update**, a switch. On: "Latest stable · 3.2.0". Off: "Off · stays on 3.2.0", so it's clear what turning it off does.
  - **Keep in Apps**, a switch: keeps the product at the top of the app list.
  - **Close**, after a line: closes the product.
- **Switches don't close the menu.** It closes on Close, a tap outside it, a second tap on the title, or Back.
- **Too tall:** it stops 12 pt above the dock and scrolls inside.

### Certification (optional)

The certification system may not ship. The bar and the menu must work without it.

| | Without certification | With certification |
| --- | --- | --- |
| Bar | No mark after the title | A 14 pt shield 4 pt after the title, drawn only by the app; the title is shortened, the shield never |
| Menu badge row | Only attestations the product has (Open source, Reproducible, No trackers), or no row at all | Certified and Audited as well |
| Badge tooltip | A tap on a badge says what it means: "Open source", or "Closed source" for a missing one; gone after 2.5 s | Also "Certified" / "Not certified" |

![With certification: the shield after the title](img/bar-news-shield.png)

## Status button

<table><tr>
<td><img src="img/ind-fine.png" width="72"><br><sub>All fine</sub></td>
<td><img src="img/ind-slow.png" width="72"><br><sub>Hub slow</sub></td>
<td><img src="img/ind-offline.png" width="72"><br><sub>Store offline</sub></td>
<td><img src="img/ind-connecting.png" width="72"><br><sub>Bulletin connecting</sub></td>
<td><img src="img/ind-two-slow.png" width="72"><br><sub>Two slow</sub></td>
<td><img src="img/ind-two-offline.png" width="72"><br><sub>Two offline</sub></td>
<td><img src="img/ind-two-connecting.png" width="72"><br><sub>Two connecting</sub></td>
<td><img src="img/ind-low.png" width="72"><br><sub>Files low</sub></td>
<td><img src="img/ind-empty.png" width="72"><br><sub>Files empty</sub></td>
</tr></table>

The status button is one glass circle (40 pt) at the right end of the bar, always there while the bar is. Inside it, a 24 pt **split ring** says in one glance how the networks and the free usage are doing; a tap opens the popover with the details.

- **The ring is usage.** It is open at the bottom. A half-tone arc shows the middle one of the three usage types, and a solid arc over it the one with the least left. Both start at the gap's left end and run clockwise, so as usage is spent they shrink back counter-clockwise. The solid arc turns yellow at 20% or less left; with a type empty, the track turns red.
- **The gap holds the networks:** four dots, People, Hub, Bulletin, Store from left to right. White when fine; a network in trouble takes its colour (yellow slow, red offline, grey connecting).
- **The middle says what is worst:**

| Networks | In the middle |
| --- | --- |
| All fine | Nothing |
| One in trouble (or one worse than the others) | That network's icon in its colour; grey and pulsing while it connects |
| Two or more slow | A yellow ! |
| Two or more offline | A red × |
| Two or more connecting | Grey signal bars lighting up one after another, the same as in the popover |

## Networks and Usage popover

<table><tr>
<td><img src="img/popover.png" width="230"><br><sub>All fine</sub></td>
<td><img src="img/popover-bad.png" width="230"><br><sub>Problems first, each says what it means</sub></td>
</tr></table>

- **Opens** from the status button: 260 pt wide, right edge 10 pt from the screen's, 6 pt under the bar, growing out of the button.
- **One kind of row for both sections:** a 16 pt icon, the name (14 pt), and on the right one column 14 pt wide for the indicator (signal bars or an arch), so every row ends on the same edge. A row with a problem adds a line under the name (12 pt); that line stops 12 pt short of the indicator and wraps rather than run under it. Rows are 32 pt; 48 with the line, 64 when it wraps to two. Section titles ("Networks", "Usage") are 12 pt semibold.
- **Networks:** People, Hub, Bulletin, Store. No state word: each row ends in signal bars like a phone's, in the same column as the usage arches. All four bars when it is fine (in grey); two in yellow when it is slow; none, the empty bars red, when it is offline; the bars filling one after another in grey while it connects. A network with a problem goes first and says in one line what it means for the person ("Payments may take longer."). The screen reader still reads the state.
- **Usage:** Files, Transactions, Messages, each as the percentage still left with a small arch after it: the status button's ring in small, open at the bottom, filled clockwise from the gap's left end, so it shrinks back counter-clockwise as it is spent; and one line saying when it resets ("Resets in 6 h"). No "left" or "used" is written: the ring says it. A type running low or empty goes first and says so.
- **A row in trouble is its colour all through:** the icon, the name and the line under it, still (no pulse). A network that is fine and a type with plenty left stay plain, with grey icons. Coloured text is mixed toward the primary colour so it keeps 4.5:1.
- **Colours** match the status button: yellow is slow or running low (20% or less left), red is offline or used up, grey is connecting.
- **The product can't hide, cover or restyle** the status button or the popover.

## The zone at the top every product leaves free

![The top zone: the system status bar, the 44 pt bar, an 8 pt gap, then the product's content](img/safe-zone.png)

**Top inset = the system status bar + 44 pt bar + 8 pt gap** (the gap is a proposal). On the reference canvas that is 54 + 44 + 8 = 106 pt. On Android the status bar has its own height, so never hard-code 106.

- **At rest, nothing of the product sits above the inset:** no text, no control, no field, no fixed header, no sheet edge. Collectibles' search field opened behind the bar until it was moved down; this rule prevents that.
- **Scrolling content may pass under the bar.** The bar doesn't move on scroll. A scrim fades the screen colour from 62% at the top to nothing at 102 pt, with a light blur, so the bar stays readable.
- **Anything sticky or fixed** sticks at the inset, not at the top of the screen.
- **The app gives the inset as a value** and tells the product when it changes (proposal: a CSS variable and an event):
  - **The bar leaves:** in a game, after a tap on its field, the bar goes off the screen with the dock, and the free zone shrinks to what stays (see [Full-screen and sideways products](#full-screen-and-sideways-products-games)).
  - **The phone is on its side** (a game): the bar's parts sit in four places instead of one strip; see [What a sideways product leaves free](#what-a-sideways-product-leaves-free).
- **At the bottom** the product leaves room for the dock, as in R2.

Today the placeholder products start their content anywhere from 104 to 113 pt; real products follow the inset.

## Full-screen and sideways products (games)

A product can ask for the whole screen, and can ask to be held on its side. The prototype's example is Autumn Fortress, a tower defence game played with the phone turned. Everything here except the turning applies to an upright full-screen product too (a video, a camera); the prototype has no such product, so for those it is a proposal.

### Opening

<table><tr>
<td><img src="img/game-open-1.png" width="200"><br><sub>0.8 s: the game's splash; the bar is still upright</sub></td>
<td><img src="img/game-open-2.png" width="200"><br><sub>1.4 s: the logo turns, and the title lies down along the edge</sub></td>
<td><img src="img/game-open-3.png" width="200"><br><sub>2.6 s: the game is in (it came out of a blur at about 2 s)</sub></td>
</tr></table>

- **The game's splash comes first** (it is the game's, shown here because the bar follows it): the logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **While the logo is upright, so is the bar**, as on any product. When the logo turns, the title blurs out and blurs back in lying along the edge, and the status button turns on its own axis.
- **The dock turns too:** its icons turn 90° with the logo (576 ms) and turn back when the game closes (480 ms). Once the splash is over the dock collapses into its button.

### Where everything is, as the player sees it

![Autumn Fortress as the player sees it, the phone turned to the left](img/game-player.png)

The phone is turned to the left: the screen's left edge is the player's bottom, its top edge the player's left. The pictures in this section are turned the same way; [this is how the screen draws it](img/game-screen.png).

| Part | Where, for the player | Size |
| --- | --- | --- |
| The phone's status bar | Along the left edge | 54 pt |
| Status button | Top left, by the status bar, upright | 40 pt circle |
| Icon and title | One pill lying along the bottom edge at the left, 24 pt off it: the icon first, then the name, reading left to right | 40 pt thick, as long as the name (194 pt for "Autumn Fortress") |
| Collapsed dock | Top right corner; its double chevron points down, where the dock opens | 50 pt circle |
| Product buttons | None in the prototype. Proposal: in the bar's row, down the left side under the status button, each glyph upright | 40 pt circles |
| Subtitle | None in the prototype. Proposal: none on the side; the title alone | |

- **Only the title and the status button take taps.** The title's tap area is 174 × 72 pt. The rest of the bar's row is no wall: a tap on it goes to the game.
- **No dark gradient over the game:** only a soft darkening right under the title (206 × 72 pt), which moves and turns with it, so the name reads over any scene.

### The bar steps aside

<table><tr>
<td><img src="img/game-player.png" width="330"><br><sub>Playing, the bar there</sub></td>
<td><img src="img/game-away.png" width="330"><br><sub>After a tap on the game field: the bar and the dock are gone, a 9 pt sliver of the dock's button stays at the top edge</sub></td>
</tr></table>

- **A tap on the game field sends the bar and the dock away:** the bar slides off to the left (272 pt, 574 ms); the dock's button slides up behind the top edge and leaves a 9 pt sliver.
- **Nothing leaves on its own:** there is no timer. Only that tap sends the bar away.
- **Only a swipe brings them back:** one that starts at the very top edge by the sliver (the zone is 216 × 10 pt) and pulls down; the bar slides back in 649 ms. A tap on the sliver does nothing, so a tap meant for the game near the edge never brings the bar back by mistake. Measured: after a tap on the sliver the bar stayed off; after an 84 pt swipe it was back.
- **The same with Auto-hide Docklet off:** a game always gets the whole screen; everywhere else that setting decides.
- **While the bar is away** the game has the screen to itself, and the free zone shrinks to what stays (see below).

### Search, typing and the launcher stand the interface up

The dock's search card, its keyboard and the launcher (a swipe up on the dock) are drawn upright: on its side the keyboard can't be used. So while any of them is open, the whole interface stands up as on an upright product: the bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused. When they close, the interface lies down again (the title blurs back along the edge, the icons turn in 576 ms) and the game stays paused until the player resumes it. The game's own picture doesn't turn: the player turns the phone.

### Product menu and popover on the side

<table><tr>
<td><img src="img/game-menu.png" width="330"><br><sub>Product menu: two columns, no scrolling</sub></td>
<td><img src="img/game-pop.png" width="330"><br><sub>Networks and Usage, beside the status button</sub></td>
</tr></table>

- **The product menu** grows up from the title, 8 pt above it and level with the start of the name, and is laid out in two columns, 560 × 183 pt, so it never scrolls: the info block in its frame on the left; Always Update, Keep in Apps and, at the column's foot, Close on the right. With a tile's list open it grows to 294 of the 328 pt there is.
- **The popover** turns with the status button and opens beside it, level with its top, 260 × 299 pt. It scrolls only if everything is wrong at once and it doesn't fit.
- **Both close** as on any product.

### What a sideways product leaves free

![The five places a sideways product leaves free](img/game-zone.png)

1. **The left edge, 54 pt:** the phone's status bar and its camera.
2. **The top left corner by it, 50 × 58 pt:** the status button.
3. **The bottom left, 80 pt up from the edge, from the status bar to the end of the title's tap area** (12 pt past its pill; 266 pt from the left edge for "Autumn Fortress"): the title.
4. **The top right corner, 99 × 76 pt:** the dock's button.
5. **The last 216 pt of the top edge, 10 pt deep:** where the swipe that brings the bar back starts. Nothing in the game starts a drag there.

When the bar is away, 2 and 3 are free for the game; 1 and 5 stay, and 4 shrinks to the 9 pt sliver.

The placeholder game wasn't drawn for this and shows what goes wrong: the title covers its 2× button and its first tower card, the status button sits on the wave counter, and the dock's button on the gem counter. A real game keeps its own controls out of these places. Proposal: the app gives a sideways product these places as rectangles, with the inset, and tells it when they change.

### Inner pages in a game

The same rule as on any product: no Back on the first page, and Back in the icon's place on an inner page. Proposal: a game keeps its own menus (levels, settings, the shop) inside its field and leaves the bar alone.

## Motion

Durations and curves as the prototype plays them. **Spring** below is one spring throughout: response 0.5 s, damping 1 (it settles without overshoot); the duration given is how long it takes to settle.

| What | Motion | Duration and curve |
| --- | --- | --- |
| Another screen or product, or a page's name on an inner page | The bar stays put; the title, subtitle and buttons fade in | 324 ms, spring |
| Press on the title | The pill swells 3 pt all round and lights up (brightness 1.2); it stays so while its menu is open | 424 ms, spring; the light 200 ms |
| Press on a button or the status button | The circle swells 3 pt all round and lights up (brightness 1.2); the status button stays so while its popover is open | 340 ms, cubic-bezier(.3, 1.25, .5, 1), a slight overshoot; the light 180 ms ease |
| Menu or popover opens | From its control: fades in, scales from 0.84 to 1, rises 6 pt | 299 ms, spring |
| Menu or popover closes | The same, backwards, toward its control; taps already pass through | 200 ms, cubic-bezier(.4, 0, 1, 1) |
| Inner page opens | The page slides in from the right over the page below, which dims to 32% black | 524 ms, spring |
| … at the same time in the bar | The icon fades into Back; the pill's left end moves over | fade 249 ms, pill 424 ms; spring |
| Back | The page slides out to the right, the dim lifts; in the bar the same, backwards | 424 ms, spring |
| Switch in the menu | The knob slides 18 pt; the track's colour changes | knob 299 ms, track 249 ms; spring |
| Permissions or Usage tile | Turns solid; its list fades and slides in under the tiles | tile 224 ms, list 274 ms; spring |
| Badge tooltip | Fades and slides in under the badge; disappears at once after 2.5 s or on the next tap | 199 ms, spring |
| A network connecting | Its signal bars light up one after another, each 150 ms after the one before (in the popover's row, and in the status button when two or more connect); nothing else in the row moves | 1.2 s, repeating |
| A sideways product opens | When its splash turns, the title blurs out and back in lying along the edge; the status button turns on its own axis; the dock's icons turn 90° | icons 576 ms, back upright on closing 480 ms |
| The bar leaves (a game, after a tap on its field) | Slides off to the player's left, 272 pt | 574 ms, spring |
| The bar comes back (a swipe from the edge) | Slides back into place | 649 ms, spring |

Haptics: a light tap on every press in the bar.

With Reduce Motion the swell on press and the list and tooltip animations are off. Proposal for the rest: no scale and no slide, only fades.

## The contract

| | The app | The product |
| --- | --- | --- |
| Title | Draws it; on the first page from the manifest | First page: can't change it. Inner page: sets the page's name |
| Subtitle | Draws it, one line, ellipsis | Sets any text, changes it any time, or leaves it out |
| Icon | Tints and draws it; Back takes its place on inner pages | Supplies a single-colour glyph |
| Buttons | Draws 0–2 in its glass and colour | Declares id, glyph, label, badge, disabled; receives taps |
| Back | Shows it when the product says it can go back; sends `back` | Reports its depth; goes back on `back` |
| Product menu | Draws all of it | Supplies the facts (address, publisher, permissions, version) through the manifest and the registry |
| Status button and popover | Draws them; always there when the bar is | Can't hide or change them |
| Certification | Checks it itself, draws the shield and badges | Can't claim it |
| Top inset | Computes it, sends changes | Keeps its content below it |
| Full screen and orientation | Gives the whole screen, turns the bar, tucks the dock, sends the free places as rectangles | Asks for it in the manifest; keeps its controls out of those places |

API sketch, only to have something to talk about:

```js
// manifest
"name": "News",
"fullScreen": false,              // a game: true
"orientation": "portrait",        // a game: "landscape"
"glyph": "glyph.svg",            // single colour, 24 × 24
"topBar": {
  "subtitle": "Thursday, 27 November",
  "actions": [
    { "id": "search", "icon": "search", "label": "Search" },
    { "id": "share",  "icon": "share",  "label": "Share", "badge": false }
  ]                               // at most 2
}

// at runtime
polkadotApp.topBar.setSubtitle("12 new")      // or null: no subtitle
polkadotApp.topBar.setTitle("IMG_2401")       // inner pages only
polkadotApp.topBar.setActions([...])
polkadotApp.topBar.on("action", (id) => {...})
polkadotApp.topBar.setCanGoBack(true)
polkadotApp.topBar.on("back", () => {...})
polkadotApp.topBar.on("inset", ({ top, left }) => {...})   // also as CSS variables
```

## Accessibility

The prototype doesn't label the bar for screen readers yet; these are requirements.

- **Labels:** the icon and the title read as one button, "News, product menu" (on an inner page, the page's name) (with certification: "News, certified, product menu"). Back reads "Back"; the status button reads "Networks and usage", followed by any problem. Product buttons read their declared label.
- **Hit areas** of 44 × 44 pt, though the circles are drawn at 40.
- **Larger text:** the bar stays 44 pt and the title and subtitle are truncated rather than wrapped; the full name is in the screen reader label and the menu.
- **Contrast:** the title and subtitle have to read over the glass on any content under it, at least 4.5:1, which is what the scrim is for. The subtitle's colour needs checking over a bright product.

## Open questions

1. **Certification.** Does the system ship? If not, the badge row shows attestations only, or goes.
2. **The source of truth for depth:** the product reports it, or the app follows the product's browser history.
3. **What the app refuses in a subtitle.** It's free text in a zone people trust. Should it refuse words like "Verified" or "Official", or limit length and how often it changes?
4. **The Usage tile in the product menu.** It shows the share this product spent ("7%"), while the popover shows what is left of the whole allowance. Keep it, rename it, or drop it.
5. **Buttons and a subtitle on a sideways product.** The prototype has neither. The proposal: buttons down the left side under the status button, no subtitle.
6. **An upright full-screen product** (a video, a camera). The prototype has none; the proposal is the game's rules without the turning.
