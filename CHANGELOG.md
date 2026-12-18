# Changelog

Changes after v0.2. App versions come from `versions.json`. Downloads are on the [releases page](https://github.com/SabitKadyr/docklet-playground-src/releases).

## Docklet Liquid

A separate app (`com.docklet.liquid.design`) for the Liquid search flow: the centre Pill flows into a search card, and tapping the field opens text input with a keyboard. Three keyboard layouts can be switched in Tweak Docklet → Centre button → Keyboard layout. Source: `Docklet Liquid.dc.html` with `docklet-liquid.js`, built by `build_liquid.py`.

### v0.2.41
Compared to v0.2.7, so this includes v0.2.8 to v0.2.40. Measured on a Galaxy A26 unless noted; what is new in v0.2.39 and v0.2.40 was checked in a desktop browser (a 6× slowed CPU where timed).

Onboarding (new in v0.2.41, checked on the Galaxy A26 with screenshots taken mid-swipe)
- **The background follows the finger again:** while the theme line was dragged, the text took the new colour but the background kept the old one until the finger let go. The layer meant to carry the background colour had been hidden by mistake since v0.2.38. Now the background changes with the text at every step, and the drag is as smooth as before (a frame every 8.9 to 9.8 ms).
Network indicator (new in v0.2.40)
- **"All fine" as one line breaks into dots:** with Tweak → All fine → Segment, the four network dots under the ring are one solid line while every network is fine. When one has trouble the line now breaks into the four dots where they stand (in 0.3 s) and the one in trouble takes its colour; once all are fine the dots join back into the line. Before, the line only faded out and the dots faded in. The default is still the four dots.
Themes and Settings (new in v0.2.39)
- **The first launch follows the phone's own light or dark setting:** the onboarding opens white by day and black by night, with the status bar icons to match. Android's WebView always reported dark, so the app now asks the system directly.
- **Settings → Theme is a page of its own:** the Theme row shows the current theme and opens a Theme page with the onboarding's line (three capsules, the sun and moon, the colour rising over the finger). The app recolours as you drag, at most every 80 ms (a full recolour costs about 22 ms on a 6× slowed CPU), and the last pick always lands. Back returns to Settings.
- **By night the names read as in the app:** Berlin Night, Custom Night.

Dock and top bar (new in v0.2.39)
- **Light themes get real glass again:** the dock and the top bar's buttons were all but solid white (92 %) with a white rim, a white plastic bar. Now they are clear enough to show what passes under them (the theme's surface at 48 % over a 10 px blur), their edge catches light at the top left and bottom right and darkens a little along the sides, and the buttons float on a soft shadow. Berlin Night and the dark hues are unchanged.
Onboarding (new in v0.2.38, measured on the Galaxy A26 with a swipe across the theme line)
- **The theme line keeps up with the finger:** a frame every 12 ms instead of every 31.5 ms, and the screen answers the finger in about 32 ms instead of about 95. The page's colour is now a layer of its own that the phone fills without redrawing the screen (it redrew about ten tiles a frame), and the app under the onboarding is not drawn while the onboarding covers it; it shows again as the onboarding fades.
- **The onboarding's own fonts:** Archivo Expanded (the name), Inter, Manrope and Martian Mono ship in the app (110 KB). The app has no network, so the links to Google Fonts drew the system font.


Onboarding theme line (new in v0.2.37)
- **The line drags at half the cost:** a step of the finger took 8 to 9.5 ms on a 6× slowed CPU, now 4.5 ms. The theme's colours are kept per half degree and filled in while idle, the line and the keyboard are repainted only when day or night changes, and the drag moves once a frame.
- **15% larger:** the pill is 116 × 42 pt (was 101 × 36), the sun, moon and knob 34 pt (30), the line 9 pt (8).
- **Larger to press:** the line takes a press 12 pt above and below it (66 pt tall), the sun and moon 38 × 50 pt.
- **Press and drag anywhere on the pill, the sun and moon too:** the pill follows the finger from where it was taken. Press and let go on the sun or moon (moving under 6 pt) picks day or night.
- **While dragging, the knob's colour rises over the finger** (58 pt up, 1.4×), so the colour under the thumb stays in sight; it drops back on release.


Onboarding (new in v0.2.36)
- **The app opens on an onboarding screen:** pick a theme and a name, then Continue fades it off onto the app already painted in that theme. The name goes to the ID card in Pocket. Settings → Replay onboarding shows it again.
- **The keyboard is up from the start** with a random name already in the field, focused, the caret blinking at its end; the theme picker and Continue wait under the keyboard. The dice beside the name draw a new one; a long name breaks onto a second line, its number stays below with the dice beside it.
- **The theme line covers every hue,** in three capsules: colours on the left and right, a narrow white one in the middle (black by night) that is Berlin Day or Night. The knob is Liquid glass, it no longer snaps back to white, and it gives a short squash against either end. The colours on the line are bright and end in colour, not in white.
- **Day and Night buttons press into the line;** the moon by day takes the theme's darkest shade, the sun by night its lightest. The status bar is the app's own (time, signal, battery).

Themes and Settings (new in v0.2.36)
- **Any hue is a theme,** by day and by night, from the one-colour rule of the Polkadot app design system; the five designed themes stay where their hues are.
- **Settings → Theme is the onboarding's line,** and the theme picked there stays after a reload.
- **Payments Privacy Mode is gone from Settings,** and the switches take the theme's colours.
- **Products read in every theme:** by day their colours come at tones that read on a light ground (figures and letters in the games were too pale).

Pocket (new in v0.2.36)
- **The cards sit in the theme's light:** the ID card, the wallet and the Collectibles book catch a soft light of the theme's colour along their edges, top included. Not in dark themes. A long press on the battery in the status bar switches it off and on.

Dock and top bar (new in v0.2.36)
- **A tab's title (Chats, Pocket) no longer looks like a button:** it blends into the page, with a soft backing only when content scrolls under it. A product's title keeps its glass, it opens a menu.


Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.40
Compared to v0.2.7, so this includes v0.2.8 to v0.2.39. Measured on a Galaxy A26 unless noted; what is new in v0.2.39 and v0.2.40 was checked in a desktop browser (a 6× slowed CPU where timed).

Network indicator (new in v0.2.40)
- **"All fine" as one line breaks into dots:** with Tweak → All fine → Segment, the four network dots under the ring are one solid line while every network is fine. When one has trouble the line now breaks into the four dots where they stand (in 0.3 s) and the one in trouble takes its colour; once all are fine the dots join back into the line. Before, the line only faded out and the dots faded in. The default is still the four dots.
Themes and Settings (new in v0.2.39)
- **The first launch follows the phone's own light or dark setting:** the onboarding opens white by day and black by night, with the status bar icons to match. Android's WebView always reported dark, so the app now asks the system directly.
- **Settings → Theme is a page of its own:** the Theme row shows the current theme and opens a Theme page with the onboarding's line (three capsules, the sun and moon, the colour rising over the finger). The app recolours as you drag, at most every 80 ms (a full recolour costs about 22 ms on a 6× slowed CPU), and the last pick always lands. Back returns to Settings.
- **By night the names read as in the app:** Berlin Night, Custom Night.

Dock and top bar (new in v0.2.39)
- **Light themes get real glass again:** the dock and the top bar's buttons were all but solid white (92 %) with a white rim, a white plastic bar. Now they are clear enough to show what passes under them (the theme's surface at 48 % over a 10 px blur), their edge catches light at the top left and bottom right and darkens a little along the sides, and the buttons float on a soft shadow. Berlin Night and the dark hues are unchanged.
Onboarding (new in v0.2.38, measured on the Galaxy A26 with a swipe across the theme line)
- **The theme line keeps up with the finger:** a frame every 12 ms instead of every 31.5 ms, and the screen answers the finger in about 32 ms instead of about 95. The page's colour is now a layer of its own that the phone fills without redrawing the screen (it redrew about ten tiles a frame), and the app under the onboarding is not drawn while the onboarding covers it; it shows again as the onboarding fades.
- **The onboarding's own fonts:** Archivo Expanded (the name), Inter, Manrope and Martian Mono ship in the app (110 KB). The app has no network, so the links to Google Fonts drew the system font.


Onboarding theme line (new in v0.2.37)
- **The line drags at half the cost:** a step of the finger took 8 to 9.5 ms on a 6× slowed CPU, now 4.5 ms. The theme's colours are kept per half degree and filled in while idle, the line and the keyboard are repainted only when day or night changes, and the drag moves once a frame.
- **15% larger:** the pill is 116 × 42 pt (was 101 × 36), the sun, moon and knob 34 pt (30), the line 9 pt (8).
- **Larger to press:** the line takes a press 12 pt above and below it (66 pt tall), the sun and moon 38 × 50 pt.
- **Press and drag anywhere on the pill, the sun and moon too:** the pill follows the finger from where it was taken. Press and let go on the sun or moon (moving under 6 pt) picks day or night.
- **While dragging, the knob's colour rises over the finger** (58 pt up, 1.4×), so the colour under the thumb stays in sight; it drops back on release.


Onboarding (new in v0.2.36)
- **The app opens on an onboarding screen:** pick a theme and a name, then Continue fades it off onto the app already painted in that theme. The name goes to the ID card in Pocket. Settings → Replay onboarding shows it again.
- **The keyboard is up from the start** with a random name already in the field, focused, the caret blinking at its end; the theme picker and Continue wait under the keyboard. The dice beside the name draw a new one; a long name breaks onto a second line, its number stays below with the dice beside it.
- **The theme line covers every hue,** in three capsules: colours on the left and right, a narrow white one in the middle (black by night) that is Berlin Day or Night. The knob is Liquid glass, it no longer snaps back to white, and it gives a short squash against either end. The colours on the line are bright and end in colour, not in white.
- **Day and Night buttons press into the line;** the moon by day takes the theme's darkest shade, the sun by night its lightest. The status bar is the app's own (time, signal, battery).

Themes and Settings (new in v0.2.36)
- **Any hue is a theme,** by day and by night, from the one-colour rule of the Polkadot app design system; the five designed themes stay where their hues are.
- **Settings → Theme is the onboarding's line,** and the theme picked there stays after a reload.
- **Payments Privacy Mode is gone from Settings,** and the switches take the theme's colours.
- **Products read in every theme:** by day their colours come at tones that read on a light ground (figures and letters in the games were too pale).

Pocket (new in v0.2.36)
- **The cards sit in the theme's light:** the ID card, the wallet and the Collectibles book catch a soft light of the theme's colour along their edges, top included. Not in dark themes. A long press on the battery in the status bar switches it off and on.

Dock and top bar (new in v0.2.36)
- **A tab's title (Chats, Pocket) no longer looks like a button:** it blends into the page, with a soft backing only when content scrolls under it. A product's title keeps its glass, it opens a menu.


Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.39
Compared to v0.2.7, so this includes v0.2.8 to v0.2.38. Measured on a Galaxy A26 unless noted; what is new in v0.2.39 was checked in a desktop browser (a 6× slowed CPU where timed).

Themes and Settings (new in v0.2.39)
- **The first launch follows the phone's own light or dark setting:** the onboarding opens white by day and black by night, with the status bar icons to match. Android's WebView always reported dark, so the app now asks the system directly.
- **Settings → Theme is a page of its own:** the Theme row shows the current theme and opens a Theme page with the onboarding's line (three capsules, the sun and moon, the colour rising over the finger). The app recolours as you drag, at most every 80 ms (a full recolour costs about 22 ms on a 6× slowed CPU), and the last pick always lands. Back returns to Settings.
- **By night the names read as in the app:** Berlin Night, Custom Night.

Dock and top bar (new in v0.2.39)
- **Light themes get real glass again:** the dock and the top bar's buttons were all but solid white (92 %) with a white rim, a white plastic bar. Now they are clear enough to show what passes under them (the theme's surface at 48 % over a 10 px blur), their edge catches light at the top left and bottom right and darkens a little along the sides, and the buttons float on a soft shadow. Berlin Night and the dark hues are unchanged.
Onboarding (new in v0.2.38, measured on the Galaxy A26 with a swipe across the theme line)
- **The theme line keeps up with the finger:** a frame every 12 ms instead of every 31.5 ms, and the screen answers the finger in about 32 ms instead of about 95. The page's colour is now a layer of its own that the phone fills without redrawing the screen (it redrew about ten tiles a frame), and the app under the onboarding is not drawn while the onboarding covers it; it shows again as the onboarding fades.
- **The onboarding's own fonts:** Archivo Expanded (the name), Inter, Manrope and Martian Mono ship in the app (110 KB). The app has no network, so the links to Google Fonts drew the system font.


Onboarding theme line (new in v0.2.37)
- **The line drags at half the cost:** a step of the finger took 8 to 9.5 ms on a 6× slowed CPU, now 4.5 ms. The theme's colours are kept per half degree and filled in while idle, the line and the keyboard are repainted only when day or night changes, and the drag moves once a frame.
- **15% larger:** the pill is 116 × 42 pt (was 101 × 36), the sun, moon and knob 34 pt (30), the line 9 pt (8).
- **Larger to press:** the line takes a press 12 pt above and below it (66 pt tall), the sun and moon 38 × 50 pt.
- **Press and drag anywhere on the pill, the sun and moon too:** the pill follows the finger from where it was taken. Press and let go on the sun or moon (moving under 6 pt) picks day or night.
- **While dragging, the knob's colour rises over the finger** (58 pt up, 1.4×), so the colour under the thumb stays in sight; it drops back on release.


Onboarding (new in v0.2.36)
- **The app opens on an onboarding screen:** pick a theme and a name, then Continue fades it off onto the app already painted in that theme. The name goes to the ID card in Pocket. Settings → Replay onboarding shows it again.
- **The keyboard is up from the start** with a random name already in the field, focused, the caret blinking at its end; the theme picker and Continue wait under the keyboard. The dice beside the name draw a new one; a long name breaks onto a second line, its number stays below with the dice beside it.
- **The theme line covers every hue,** in three capsules: colours on the left and right, a narrow white one in the middle (black by night) that is Berlin Day or Night. The knob is Liquid glass, it no longer snaps back to white, and it gives a short squash against either end. The colours on the line are bright and end in colour, not in white.
- **Day and Night buttons press into the line;** the moon by day takes the theme's darkest shade, the sun by night its lightest. The status bar is the app's own (time, signal, battery).

Themes and Settings (new in v0.2.36)
- **Any hue is a theme,** by day and by night, from the one-colour rule of the Polkadot app design system; the five designed themes stay where their hues are.
- **Settings → Theme is the onboarding's line,** and the theme picked there stays after a reload.
- **Payments Privacy Mode is gone from Settings,** and the switches take the theme's colours.
- **Products read in every theme:** by day their colours come at tones that read on a light ground (figures and letters in the games were too pale).

Pocket (new in v0.2.36)
- **The cards sit in the theme's light:** the ID card, the wallet and the Collectibles book catch a soft light of the theme's colour along their edges, top included. Not in dark themes. A long press on the battery in the status bar switches it off and on.

Dock and top bar (new in v0.2.36)
- **A tab's title (Chats, Pocket) no longer looks like a button:** it blends into the page, with a soft backing only when content scrolls under it. A product's title keeps its glass, it opens a menu.


Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.38
Compared to v0.2.7, so this includes v0.2.8 to v0.2.37. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.37 was checked by coordinates, computed colours and a 6× slowed CPU in a headless browser, not measured on the phone:

Onboarding (new in v0.2.38, measured on the Galaxy A26 with a swipe across the theme line)
- **The theme line keeps up with the finger:** a frame every 12 ms instead of every 31.5 ms, and the screen answers the finger in about 32 ms instead of about 95. The page's colour is now a layer of its own that the phone fills without redrawing the screen (it redrew about ten tiles a frame), and the app under the onboarding is not drawn while the onboarding covers it; it shows again as the onboarding fades.
- **The onboarding's own fonts:** Archivo Expanded (the name), Inter, Manrope and Martian Mono ship in the app (110 KB). The app has no network, so the links to Google Fonts drew the system font.


Onboarding theme line (new in v0.2.37)
- **The line drags at half the cost:** a step of the finger took 8 to 9.5 ms on a 6× slowed CPU, now 4.5 ms. The theme's colours are kept per half degree and filled in while idle, the line and the keyboard are repainted only when day or night changes, and the drag moves once a frame.
- **15% larger:** the pill is 116 × 42 pt (was 101 × 36), the sun, moon and knob 34 pt (30), the line 9 pt (8).
- **Larger to press:** the line takes a press 12 pt above and below it (66 pt tall), the sun and moon 38 × 50 pt.
- **Press and drag anywhere on the pill, the sun and moon too:** the pill follows the finger from where it was taken. Press and let go on the sun or moon (moving under 6 pt) picks day or night.
- **While dragging, the knob's colour rises over the finger** (58 pt up, 1.4×), so the colour under the thumb stays in sight; it drops back on release.


Onboarding (new in v0.2.36)
- **The app opens on an onboarding screen:** pick a theme and a name, then Continue fades it off onto the app already painted in that theme. The name goes to the ID card in Pocket. Settings → Replay onboarding shows it again.
- **The keyboard is up from the start** with a random name already in the field, focused, the caret blinking at its end; the theme picker and Continue wait under the keyboard. The dice beside the name draw a new one; a long name breaks onto a second line, its number stays below with the dice beside it.
- **The theme line covers every hue,** in three capsules: colours on the left and right, a narrow white one in the middle (black by night) that is Berlin Day or Night. The knob is Liquid glass, it no longer snaps back to white, and it gives a short squash against either end. The colours on the line are bright and end in colour, not in white.
- **Day and Night buttons press into the line;** the moon by day takes the theme's darkest shade, the sun by night its lightest. The status bar is the app's own (time, signal, battery).

Themes and Settings (new in v0.2.36)
- **Any hue is a theme,** by day and by night, from the one-colour rule of the Polkadot app design system; the five designed themes stay where their hues are.
- **Settings → Theme is the onboarding's line,** and the theme picked there stays after a reload.
- **Payments Privacy Mode is gone from Settings,** and the switches take the theme's colours.
- **Products read in every theme:** by day their colours come at tones that read on a light ground (figures and letters in the games were too pale).

Pocket (new in v0.2.36)
- **The cards sit in the theme's light:** the ID card, the wallet and the Collectibles book catch a soft light of the theme's colour along their edges, top included. Not in dark themes. A long press on the battery in the status bar switches it off and on.

Dock and top bar (new in v0.2.36)
- **In light themes the dock is white,** almost solid, as a tab bar on a white feed.
- **A tab's title (Chats, Pocket) no longer looks like a button:** it blends into the page, with a soft backing only when content scrolls under it. A product's title keeps its glass, it opens a menu.


Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.37
Compared to v0.2.7, so this includes v0.2.8 to v0.2.36. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.37 was checked by coordinates, computed colours and a 6× slowed CPU in a headless browser, not measured on the phone:

Onboarding theme line (new in v0.2.37)
- **The line drags at half the cost:** a step of the finger took 8 to 9.5 ms on a 6× slowed CPU, now 4.5 ms. The theme's colours are kept per half degree and filled in while idle, the line and the keyboard are repainted only when day or night changes, and the drag moves once a frame.
- **15% larger:** the pill is 116 × 42 pt (was 101 × 36), the sun, moon and knob 34 pt (30), the line 9 pt (8).
- **Larger to press:** the line takes a press 12 pt above and below it (66 pt tall), the sun and moon 38 × 50 pt.
- **Press and drag anywhere on the pill, the sun and moon too:** the pill follows the finger from where it was taken. Press and let go on the sun or moon (moving under 6 pt) picks day or night.
- **While dragging, the knob's colour rises over the finger** (58 pt up, 1.4×), so the colour under the thumb stays in sight; it drops back on release.


Onboarding (new in v0.2.36)
- **The app opens on an onboarding screen:** pick a theme and a name, then Continue fades it off onto the app already painted in that theme. The name goes to the ID card in Pocket. Settings → Replay onboarding shows it again.
- **The keyboard is up from the start** with a random name already in the field, focused, the caret blinking at its end; the theme picker and Continue wait under the keyboard. The dice beside the name draw a new one; a long name breaks onto a second line, its number stays below with the dice beside it.
- **The theme line covers every hue,** in three capsules: colours on the left and right, a narrow white one in the middle (black by night) that is Berlin Day or Night. The knob is Liquid glass, it no longer snaps back to white, and it gives a short squash against either end. The colours on the line are bright and end in colour, not in white.
- **Day and Night buttons press into the line;** the moon by day takes the theme's darkest shade, the sun by night its lightest. The status bar is the app's own (time, signal, battery).

Themes and Settings (new in v0.2.36)
- **Any hue is a theme,** by day and by night, from the one-colour rule of the Polkadot app design system; the five designed themes stay where their hues are.
- **Settings → Theme is the onboarding's line,** and the theme picked there stays after a reload.
- **Payments Privacy Mode is gone from Settings,** and the switches take the theme's colours.
- **Products read in every theme:** by day their colours come at tones that read on a light ground (figures and letters in the games were too pale).

Pocket (new in v0.2.36)
- **The cards sit in the theme's light:** the ID card, the wallet and the Collectibles book catch a soft light of the theme's colour along their edges, top included. Not in dark themes. A long press on the battery in the status bar switches it off and on.

Dock and top bar (new in v0.2.36)
- **In light themes the dock is white,** almost solid, as a tab bar on a white feed.
- **A tab's title (Chats, Pocket) no longer looks like a button:** it blends into the page, with a soft backing only when content scrolls under it. A product's title keeps its glass, it opens a menu.


Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.36
Compared to v0.2.7, so this includes v0.2.8 to v0.2.35. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.36 was checked by coordinates and computed colours in a headless browser, not measured on the phone:

Onboarding (new in v0.2.36)
- **The app opens on an onboarding screen:** pick a theme and a name, then Continue fades it off onto the app already painted in that theme. The name goes to the ID card in Pocket. Settings → Replay onboarding shows it again.
- **The keyboard is up from the start** with a random name already in the field, focused, the caret blinking at its end; the theme picker and Continue wait under the keyboard. The dice beside the name draw a new one; a long name breaks onto a second line, its number stays below with the dice beside it.
- **The theme line covers every hue,** in three capsules: colours on the left and right, a narrow white one in the middle (black by night) that is Berlin Day or Night. The knob is Liquid glass, it no longer snaps back to white, and it gives a short squash against either end. The colours on the line are bright and end in colour, not in white.
- **Day and Night buttons press into the line;** the moon by day takes the theme's darkest shade, the sun by night its lightest. The status bar is the app's own (time, signal, battery).

Themes and Settings (new in v0.2.36)
- **Any hue is a theme,** by day and by night, from the one-colour rule of the Polkadot app design system; the five designed themes stay where their hues are.
- **Settings → Theme is the onboarding's line,** and the theme picked there stays after a reload.
- **Payments Privacy Mode is gone from Settings,** and the switches take the theme's colours.
- **Products read in every theme:** by day their colours come at tones that read on a light ground (figures and letters in the games were too pale).

Pocket (new in v0.2.36)
- **The cards sit in the theme's light:** the ID card, the wallet and the Collectibles book catch a soft light of the theme's colour along their edges, top included. Not in dark themes. A long press on the battery in the status bar switches it off and on.

Dock and top bar (new in v0.2.36)
- **In light themes the dock is white,** almost solid, as a tab bar on a white feed.
- **A tab's title (Chats, Pocket) no longer looks like a button:** it blends into the page, with a soft backing only when content scrolls under it. A product's title keeps its glass, it opens a menu.


Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.35
Compared to v0.2.7, so this includes v0.2.8 to v0.2.34. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.35 was checked frame by frame and by coordinates in a headless browser, not measured on the phone:

Autumn Fortress (new in v0.2.35)
- **Search, typing and the launcher stand the interface up.** On its side the keyboard couldn't be used, and the search card and the launcher lay sideways. Now, while any of them is open, the top bar's title stands at the top, the status button and the dock's icons turn upright (480 ms), and a game that is playing is paused ("Pause" across the field). When they close, everything lies down again (the icons turn in 576 ms, without waiting as after the splash) and the game stays paused until you press play.


Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.34
Compared to v0.2.7, so this includes v0.2.8 to v0.2.33. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.34 was checked frame by frame and by coordinates in a headless browser, not measured on the phone:

Collapsed dock (new in v0.2.34)
- **The collapsed button shows a double chevron** (« or », pointing where the dock opens; down for the player in Autumn Fortress). The play triangle is still there: Tweak Docklet → Collapsed icon → Triangle. Collapsing to the left, the glyph now points right, where the dock opens (it pointed left, for the triangle too).
- **Collapsing, the glyph knocks against the button's edge:** it runs to the side the dock went, squashes against the edge, and springs back to the centre without wobbling; about 500 ms from the tap.

Top bar (new in v0.2.34)
- **The product menu is rebuilt and quieter.** At the top, in a light frame: the product's .dot address (the largest line), its publisher, a row of badge icons (Certified, Audited, Open Source, Reproducible, No Trackers; a missing one is drawn faint, and a tap on any shows what it means), and two tiles, Permissions ("4/7") and Usage ("7%"), that open a list of what is behind the number. Under the frame: Always Update and Keep in Apps as switches, then Close. Reload, Share, Pin and the product's own buttons (Collectibles' Cart and Filter) are gone from the menu. One typeface in three sizes.
- **The menu grows from the start of the title,** not from its middle.
- **In Autumn Fortress the menu has two columns and never scrolls:** the framed info on the left; the switches and, at the foot of the column, Close on the right. It opens right by the title, 8 pt from it (it opened about 95 pt away).
- **The status popover, Networks and Usage, is rebuilt** in the same style. Each network ends in phone-style signal bars (4 grey when fine, 2 yellow when slow, empty red when offline, filling one by one while it connects) with no state word. Usage (it was "vouchers") shows Files, Transactions and Messages as the percentage still left, with a small arch open at the bottom, like the status button's ring, and "Resets in 6 h". A network or a type in trouble goes first, is coloured all through (icon, name, the line saying what it means) and doesn't blink. The colours match the status button.
- **Two or more networks connecting show signal bars in the status button,** not the ✕ (the ✕ stays for two or more offline).
- **The status button stays round** while pressed and while its popover is open (it turned into a rounded square).
- **8 pt before the status button,** as between the other buttons (it was 4): in a chat Video, Call and the indicator are evenly spaced.
- **On an inner page the bar shows the page's name** and, if it has one, its own subtitle (a story's section and time, a photo's date); Back brings the product's name back at once.

Collectibles (new in v0.2.34)
- **The search field opens under the top bar,** not behind it.


Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons. (Changed in v0.2.34: a double chevron by default.)

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.33
Compared to v0.2.7, so this includes v0.2.8 to v0.2.32. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.33 was checked frame by frame and by coordinates in a headless browser, not measured on the phone:

Collapsed dock (new in v0.2.33)
- **It collapses to the right by default** (Tweak Docklet → Dock → Collapses to). On the right, a single button above the dock stays up there, over the dock's button: the product button (Gallery's Filter, Tally's +, News' Listen) and the new chat + in Chats, which no longer moves to the left. Only the context pill drops into the row, as wide as before. Collapsing to the left is unchanged.
- **Collectibles' menu goes to the left of the button** when the dock collapses to the right (it slid under the button).
- **The product button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).
- **A swipe up on the collapsed button no longer opens the recent apps;** a tap still opens the dock.
- **The collapsed button shows a play triangle pointing back** (◀, up in Autumn Fortress, where it turns with the game) instead of the tab's or the app's icon, in Chats, Pocket and every app. The open dock keeps its icons.

ID bar (new in v0.2.33)
- **The open app's icon is back before its title,** in a glass button, whatever the Right slot mode (it was in Second pin only). A tap opens the app's menu. The hotseat in the dock still shows the open app.
- **In Autumn Fortress the icon lies along the edge with the title,** as one line: the icon at the top, where the title began, and the title after it, with the same blur as the title. Pressed, the highlight runs along the whole line.


Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left (changed in v0.2.33: it stays at the right, above the button).
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.32
Compared to v0.2.7, so this includes v0.2.8 to v0.2.31. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.32 was checked frame by frame and by coordinates in a headless browser, not measured on the phone:

Classic dock (new in v0.2.32)
- **The dock can't be torn off and carried about the screen.** Swiping it toward the edge (Drawbridge, the default), it used to follow the finger up almost to the top of the screen; now it meets resistance from the first pixel and rises no more than about 24 pt, then springs back. Pivot Turn, Reverse Park and Slide never did this.
- **A press on the edge glow does nothing:** it no longer lights up under a still finger, only once the swipe that brings the dock back has moved 8 pt.
- **The strip at the frame is no wall:** a still, short tap on it goes through to what's under it (a chat row, the new chat +), and only a swipe brings the dock back. The handle that stayed at the dock's pivot in the bottom corner (56 pt) no longer catches taps, Slide's and a free dock's catch zones are the same 10 pt strip, and a tap on the edge of the dock peeking out in Slide no longer brings it back.

Settings (new in v0.2.32)
- **No back button and no second "Settings" title:** the name is in the ID bar only, in every mode and ID bar form, and the list starts right under it.


Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left.
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.31
Compared to v0.2.7, so this includes v0.2.8 to v0.2.30. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.31 was checked frame by frame and by coordinates in a headless browser, not measured on the phone:

Games and sideways apps (new in v0.2.31)
- **The dock steps aside in a game even with Auto-hide Docklet off:** it collapses after the splash, a tap on the game field sends it and the ID bar away, and a swipe in from the edge brings them back, as with the switch on. Everywhere else the switch works as before.
- **Classic in a game:** swiping the dock off the side takes the ID bar with it (title and indicator), and the swipe that brings the dock back brings the bar too.

Classic hidden dock (new in v0.2.31)
- **Only a swipe from the phone's frame brings the hidden dock back,** never a tap. Its zone is now a 10 pt strip along the edge instead of about 46 pt reaching into the screen, so the list's right column under the glow (times, likes, counters) takes taps again. The soft and bar marks at the edge no longer take touches.

ID bar (new in v0.2.31)
- **The network indicator takes a tap 8 pt past its edge** on every side, in every form (56 × 56 for a 40 pt button).


Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left.
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not on Back or a tap elsewhere; only a tap on the current tab collapses it (games and other sideways apps still get the whole screen, changed in v0.2.31). A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.30
Compared to v0.2.7, so this includes v0.2.8 to v0.2.29. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 to v0.2.30 was checked frame by frame and by coordinates in a headless browser, not measured on the phone:

Autumn Fortress (new in v0.2.30)
- **The game's interface never leaves on its own.** Only a tap on the game field sends the dock and the ID bar away; there is no timer any more. A tap on the dock's sliver no longer brings it back: only a swipe that starts at the very edge of the screen does. The swipe zone is 216 pt tall (8 more at the top and the bottom), and its bottom, inside the screen's rounded corner, now takes the swipe too.
- **The icons turn with the game.** Opening it, the icons in the dock (open and collapsed), the launcher and the recents turn 90° with the logo (576 ms), the app names with them; closing it, they turn back (480 ms). The names fit their tab ("…" past it) and no taller than the bar.
- **The ID bar lies down with the phone.** The title blurs out and blurs in again lying along the left edge, 24 pt off it and 16 pt up toward the status bar; the network indicator turns on its own axis. The title's menu opens "up" from the title and fits on the screen, and the Networks popover turns too, opening beside the indicator.
- **No dark gradient at the top of the game,** only a soft darkening right under the title, which moves and turns with it.
- **The title goes off the screen in full** when the bar slides away (it stayed visible down to 128 pt).
- **A bigger tap area for the title:** 58 × 188 pt in the game (the text is 28 pt wide), the bar's full height (44 pt) on the other screens. In the game the bar's empty row no longer catches taps meant for the game; its title and indicator still take them.
- **The mint button in the corner plays:** play turns into pause and back, with a cartoon squash on press, a rubbery bounce, a spinning glyph and a ring bursting out. "Battle" pops up across the field on play and flies off; "Pause" pops up and stays, the field dimmed, until play.

Collapsed dock (new in v0.2.30)
- **Right-handed:** Tweak Docklet → Dock → Collapses to Left or Right. On the right everything is mirrored: the button, the context pill and the product button to its left, the recents, the tuck behind the right edge with its swipe, and the new chat + at the left.
- **Settings → Auto-hide Docklet.** Off, the dock never collapses or hides on its own: not on a scroll, not in a game, not on Back or a tap elsewhere; only a tap on the current tab collapses it. A tap on the switch itself no longer collapses the dock.
- **The collapsed button takes a tap 8 pt past its edge** on every side (66 × 66 pt for a 50 pt button).

Context pill (new in v0.2.30)
- **A tap on the context pill opens what it's about:** Gallery's upload (three photos with progress, Pause and Cancel), Timer (4:32 with Pause / Resume, +1 min, Stop), Calc's last results, and sheets for Paint, Dice and BPM; News opens the story being read. A tap anywhere else closes the sheet.
- **Its second line is readable over bright content:** a denser glass (74 % instead of 50 %, blur 22 instead of 10) and brighter text.

Search and launcher (new in v0.2.30)
- **A close button in the top right corner** of the typing step (the names list over the keyboard): one tap folds the search back into the Pill.
- **The Pill's search card speaks the open app's language:** its placeholder and recent items come from the app (News stories that open the article, Gallery photos, Timer, Calc, the game's waves and towers).
- **8 pt more between the launcher's last row of icons and the input button.**

News and Gallery (new in v0.2.30)
- **Inner pages:** a story in News and a photo in Gallery open a page of their own, with a back chevron in the ID bar; Back closes the page before the app.
- **Gallery no longer repeats its title** in the app's body.

Network indicator (new in v0.2.30)
- **Split ring, all fine:** Tweak Docklet → Networks → All fine: the four dots (as before), nothing, or one even segment where the dots were. Any trouble brings the dots back.
- **Two or more networks slow (yellow): an exclamation mark** in the middle instead of the x. The x stays for offline or connecting ones.


Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses): a tap on the game field sends the collapsed button behind the edge, leaving a 9 pt sliver, and the ID bar up off the screen; a swipe in from the very edge brings both back (changed in v0.2.30: no timer and no tap on the sliver any more, see below). Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.29
Compared to v0.2.7, so this includes v0.2.8 to v0.2.28. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 and v0.2.29 was checked frame by frame in a headless browser, not measured on the phone:

Autumn Fortress (new in v0.2.29)
- **A new app, Autumn Fortress,** in the launcher: a game screenshot shown as if the phone were held sideways, the picture turned 90° and filling the screen edge to edge. The ID bar and the dock keep their usual rules.
- **It opens with a splash:** the game's logo on black stands upright, turns 90° to landscape, fades, and the game comes out of a blur; 2.4 s in all.
- **The dock and the ID bar get out of the way** (Dock → Mode → Collapses). Right after the splash the dock collapses, and about 0.9 s later the collapsed button slides behind the left edge, leaving a 9 pt sliver, while the ID bar slides up off the screen. A swipe in from the left edge, or a tap on the sliver, brings both back; they leave again 3 s after the last touch, or at once (in about 30 ms) on a tap on the game field. Other apps keep the button where it is. Switch: Tweak Docklet → Dock → Mode → Tuck in full-screen apps.

Collapsed dock (new in v0.2.29)
- **A tap on the active icon collapses the open dock.** The tab's menu, which that tap used to open, is now on a long press. Classic is unchanged.
- **Collectibles opened from Pocket keeps the collapsed dock** (it disappeared), and the glow at the right edge no longer lights up there.

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.28
Compared to v0.2.7, so this includes v0.2.8 to v0.2.27. Measured on a Galaxy A26 unless noted; what is new in v0.2.28 was checked frame by frame in a headless browser, not measured on the phone:

Chat (new in v0.2.28)
- **No dock in an open chat,** neither the full dock nor the collapsed button. The composer has the bottom to itself, and Back in the ID bar leads out. Opening a chat, the dock goes down and out in about 250 ms; back on the list it returns in about 400 ms. The switch is Tweak Docklet → Dock → No dock in a chat (on by default).
- **The composer is glass:** the + and photo buttons and the message field are the same glass as the ID bar's buttons, so the messages blur under them as they scroll by.
- **Picking a name in the new chat card,** the Docklet fades out together with the dock: gone in about 0.3 s instead of landing in the middle and trailing the dock down for 0.6 s.
- **No edge glow in an open chat.** The hidden dock's glow lit up at the right edge because the dock had gone off screen (down); it now stays off while the dock is away on purpose and while it comes back, also under a product in Another Approach. Hiding the dock with a swipe still shows it.

Collapsed dock (Dock → Mode → Collapses, new in v0.2.28)
- **A product button.** Some products bring one button of their own that the ID bar doesn't have: News "Listen", Gallery "Filter", Tally "Count". It stands at the right end above the dock, beside the context pill, and drops into the dock's row with the pill when the dock collapses. It never repeats an action the ID bar already has. Switch: Tweak Docklet → Dock → Mode → Product button.
- **Closing the new chat card on Chats, the dock collapses at once** as the card shrinks back into it. Before, it stood open about 350 ms and only then began to close: the tabs are now gone by about 200 ms and the dock is the collapsed button by 455 ms (was 785 ms).
- **Collectibles opened while the dock is collapsed** (a swipe on its dock icon) puts its menu into the dock's row right away; it stayed above the row.
- **Recents closes cleanly:** opening another app from them, the list fades out in about 240 ms and holds still while it goes, instead of shrinking under the finger and lingering at the end.
- **Switching apps from recents,** the highlight no longer plays its pop while the dock collapses, so the dock keeps up with the app's arriving pill; the icons cross over in 80–215 ms.


Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.27
Compared to v0.2.7, so this includes v0.2.8 to v0.2.26. Measured on a Galaxy A26 unless noted; what is new in v0.2.27 was checked in the browser, not measured on the phone:

Network and voucher indicator (new in v0.2.27)
- **Nine forms of the indicator** in Tweak Docklet → Networks → Indicator, from the Figma "ID Bar · Network × vouchers indicator". One allowance: Dot + bar, Ring and Pill, as before (Messages only). Every voucher type: Two-grade (the type with the least left solid, the median one at 50 %), Battery (the same two grades in a battery) and Equalizer (one bar per type, the network as a line under them). Network detail: Chain icons (one white dot when all four networks are fine, else the icon of each network with a problem), Joined X (four circles melted into one that snap apart when any network has a problem) and Ticker.
- **Three voucher allowances:** Messages (50), Files (40) and Transactions (10), each with its own slider in Tweak plus five presets (Full, Mixed, One low, All low, One out). With the newer forms the popover lists all three, the least left first (the Equalizer keeps a fixed order), and puts the networks with a problem at the top.
- **The newer forms use the Figma network colours:** red for slow, grey for offline or connecting (pulsing). Dot + bar, Ring and Pill keep the old ones.

Ticker (new in v0.2.27)
- **A 5-row dot matrix in the ID bar** (Figma 12B). Each new problem runs through it as text (BUL OFF, HUB SLO, MSG 12%, NO MSG, PPL ...), then folds into a 3 × 3 dot in its colour, one dot per problem, in the order networks offline, slow, connecting, then the allowance with the least left. When a problem clears, "HUB OK" runs in white and its dot goes. All fine: one white dot.
- **The matrix widens to the text** instead of scrolling it, up to 16 pt short of the window's name (or a chat's name, or Tweak's buttons), so it never covers them; only a text longer than that scrolls, once.
- **Nothing blinks.** A connecting network's "..." fills in one dot at a time, and its dot pulses softly (100 → 40 → 100 %, 1.2 s).

Back in the ID bar (new in v0.2.27)
- **A 1:1 chat:** the back chevron, a 20 pt avatar and the name move into the ID bar, the name centred (Figma "ID Bar / Lockup · Back" and "ID Bar / Person"). The chat's own toolbar is gone; video and phone stay as the 44 pt glass group, 8 pt under the bar at the right. The history runs under the status bar and the ID bar with the usual scrim and plate; in a chat the bar doesn't slide away.
- **Pocket with the Cash card open:** "‹ CASH" replaces "Pocket", and the chevron closes the card.
- **In an SPA a ⋮ replaces the Polkadot logo** (Figma "ID Bar / Lockup", Type=SPA). The lockup takes a 10 % plate while it is pressed and while its menu is open.

Collectibles in Pocket (new in v0.2.27)
- **A Collectibles book at the bottom of Pocket.** A tap, or a drag up, lifts it under the ID bar; its cover opens onto a shimmering skeleton of the SPA (1.3 to 1.8 s on a healthy network, longer when the network simulator says a network is slow or offline), then the page grows to full screen. Leaving Collectibles plays it backwards.

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the name of the open window (in an SPA with a ⋮ in front, the Polkadot logo until v0.2.26): Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.26
Compared to v0.2.7, so this includes v0.2.8 to v0.2.25. Measured on a Galaxy A26 unless noted:

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the Polkadot logo and the name of the open window: Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **The ID bar slides away up as you scroll down** and comes back after a short scroll up, or at the top: in an SPA (new in v0.2.25) and on Chats, Pocket and Settings (new in v0.2.26). Measured on the A26 on all four: 40 pt up on the way down, back after 16 pt up.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.25
Compared to v0.2.7, so this includes v0.2.8 to v0.2.24. Measured on a Galaxy A26 unless noted:

ID bar and the top of the screen (new in v0.2.25)
- **An ID bar under the status bar,** from the Figma Status Bar / Id Bar design. On the left the Polkadot logo and the name of the open window: Chats, Pocket, Settings, Tweak, or the SPA's name (inside an SPA it replaces the app's own name row). On the right a network and voucher indicator. The old Tweak Docklet button and the three header icons are gone.
- **The indicator:** the dot shows the worst of four networks (People Chain, Hub Chain, Bulletin Chain, Statement Store): any offline in fg/error, any connecting in fg/tertiary with a 1.2 s pulse, any slow in fg/warning, otherwise fg/primary. The bar shows the vouchers left of 50: fg/warning at 20 % and below; at 0 no fill and the track turns fg/error at 40 %. The design's two other forms, Ring and Pill, are in Tweak Docklet → Networks → Indicator. fg/warning and fg/error are new tokens in all five themes.
- **A tap on the indicator opens the Networks and Vouchers popover:** each network with Connected, Slow, Offline or Connecting…, and the vouchers ("6 of 50 left", 12 %, a bar, "Running low · resets in 6 h").
- **A tap on the logo opens the window's menu.** In an SPA: Reload, Share, About app and Close app (Share and About only show a toast for now). The design has no menu for the tabs, so there it holds the prototype's tools: Tweak Docklet and Network simulator. Back closes the menu or the popover, and the Docklet doesn't auto-hide while one is open.
- **A network simulator** in Tweak Docklet → Networks: scenarios (Healthy, Slow, Offline, Syncing), the state of each network, the vouchers left, and a live simulation where networks drop, slow down and reconnect on their own while vouchers run down. Each chat message you send uses a voucher; at 0 sending is blocked and the vouchers popover opens.
- **No black band at the top.** Every screen now scrolls under the status bar and the ID bar instead of starting below a band. A light scrim of the screen's own colour keeps them readable: 55 % at the very top, gone by 80 pt where the first row starts, with a 4 px blur. The design system's navigation-overlay token (80 % black or white) read as a dark band, and as a pale one on Tokyo, Malta and Lisbon.
- **A barely visible plate under the logo and the name** (5 % darker, a soft blur, no outline), shown only while something has scrolled up under the bar.
- **In an SPA the ID bar slides away** up as you scroll down and comes back after a short scroll up, or at the top.
- **Dark status bar icons on the light themes** (the app now asks Android for them; they stayed white on Berlin Day).
- **An iPhone status bar (9:41)** in the browser version. The Android app keeps the system's own.

New chat (new in v0.2.25)
- **A + button at the bottom right of Chats,** a 44 pt glass circle from the Start New Chat design, 16 pt further in than in the design so it stays out of the hidden Docklet's pull-out zone. It rides 15 pt above the Docklet; when the Docklet hides it drops to its own place, following it frame by frame, and goes back up when the Docklet returns.
- **A tap opens the name search** with the keyboard, the second step of the Pill's search. If the Docklet is hidden it comes back and the card starts growing out of the Pill 140 ms later, at twice the Pill's speed. In headless Chrome from a hidden Docklet: the card starts after 161 ms and is fully open after 411 ms (it was 437 and 921 ms). On the phone with the Docklet shown: 157 and 493 ms. The button hides while the search is open.

Test SPAs (new in v0.2.25)
- **News and Gallery,** two long placeholder SPAs in the launcher for trying the ID bar while scrolling: a feed of 16 stories and a grid of 48 tiles, some nearly white. Both follow the app's theme.


Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Get and Send under it** (new in v0.2.17; for now a tap on them only gives a haptic). A swipe down anywhere on Pocket, a tap on the wallet or Back closes it. The Purse header with its close button is gone (new in v0.2.25).
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.24
Compared to v0.2.7, so this includes v0.2.8 to v0.2.23. Measured on a Galaxy A26:

Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Pulling the hidden dock out, it points at your finger** (new in v0.2.24). The dock turns about its pivot at the edge to aim at the finger: its angle is atan(the finger's height above the pivot / its distance from the edge). Low and far out is fully shown, high at the edge fully hidden. Both directions count, so a swipe a third of the way in and then down brings it out fully; before, only the sideways travel counted, the dock lost the finger, and that swipe could tuck it away again. Works from the edge glow and from a Back swipe at the very edge: the app now passes the finger's height from Android's Back event too. Any direction grabs it, and the first 80 pt blend in from the hidden pose so nothing jumps. Measured on the A26 with an edge swipe a third in and then down: the angle runs from hidden to 0 and the dock stays out.
- **The ceiling is the top of the edge glow** (new in v0.2.24). Holding the dock, you can carry it up 1:1 with the finger to the top of the glow (396 pt above its row); only past that a soft resistance grows. It was a soft ceiling of about 200 pt that also counted the tilt of the dock as lift, so the dock could not be carried up to the glow. Letting go there still settles it back: only the sideways travel hides it.
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it follows the finger up to the top of the edge glow and meets a growing force only past that (new in v0.2.24; it was a soft ceiling of about 200 px). Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Purse** (new in v0.2.17). The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it.
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.23
Compared to v0.2.7, so this includes v0.2.8 to v0.2.22. Measured on a Galaxy A26:

Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names titleMedium as in the design system's Chat or Person Search row (Manrope 16 / 24, 600, was Inter on a 22 line; new in v0.2.23), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it meets a force that grows the higher it goes: a finger 300 px up lifts it about 120 px, never more than about 200. Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Purse** (new in v0.2.17). The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it.
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.22
Compared to v0.2.7, so this includes v0.2.8 to v0.2.21. Measured on a Galaxy A26:

Themes and colours (new in v0.2.20)
- **Search text uses the design system's typography tokens** (new in v0.2.22). The field placeholder is bodyMedium, the query bodyLarge (16 / 24, was 16 / 22), RECENTS / RESULTS captionMedium (12 / 16, 600, 1 pt tracking, was 500 and 0.06 em), contact names bodyLargeEmphasized (16 / 24, 500, was 600 on a 22 line), and the avatar initial headlineSmall as the app's letter avatar sets it at 40 pt (Manrope 24 / 32, 700, was Inter 20, 600).
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it meets a force that grows the higher it goes: a finger 300 px up lifts it about 120 px, never more than about 200. Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Purse** (new in v0.2.17). The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it.
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.21
Compared to v0.2.7, so this includes v0.2.8 to v0.2.20. Measured on a Galaxy A26:

Themes and colours (new in v0.2.20)
- **One outline token, strokeGlass, in every theme and both glasses** (new in v0.2.21). The dock, the Pill, the launcher and the search card all draw their 1 pt outline with it; a theme changes only its value, bgSurfaceContainerInverted at 12 %. On the light themes that is about 10 % darker than the dock, in the theme's hue; on Berlin Night a faint light line, which replaces the white rim that was brightest at the corners. The token is added to the Figma Design Tokens file as stroke/glass. The faint dark arc under the Pill is gone in every theme.
- **The search card's blur stays inside the card** (new in v0.2.21). With Glass → Tokens, opening search, and most visibly going on to text input, showed a square-cornered band of blur around and under the growing card. The full-screen layer of the morph had its blur forced on, and Android WebView does not clip a blur to that layer's outline. Glass settings now apply only to glass layers that are on.
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline about 10 % darker than the dock on the light themes, in the theme's hue.** Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it meets a force that grows the higher it goes: a finger 300 px up lifts it about 120 px, never more than about 200. Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Purse** (new in v0.2.17). The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it.
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.20
Compared to v0.2.7, so this includes v0.2.8 to v0.2.19. Measured on a Galaxy A26:

Themes and colours (new in v0.2.20)
- **Five Polkadot app themes: Berlin Night, Berlin Day, Tokyo, Malta and Lisbon.** The whole prototype, the dock and every screen behind it, now takes its colours from the design tokens of the iOS app (polkadot-app-design-system-ios v0.0.24) instead of fixed hex values. Switch in Tweak Docklet → Material → Theme, or tap Theme in the prototype's Settings to cycle through them. Berlin Night is the default and looks as before. Tweak itself stays in Berlin Night.
- **Two kinds of glass, switchable:** Tweak Docklet → Material → Glass. Liquid (the default) is the prototype's own glass. On the light themes it is frosted with white instead of the Night grey tint, so the dock and the launcher no longer look murky over a light background. Tokens is the native tab bar of iOS below 26: the theme's container colour at 70 % over a blur, with a token outline and no rim light, lens or specular.
- **An outline in the theme's own hue on the light themes**, about 10 % darker than the dock: the theme's inverted container colour at 12 % over the edge (green in Malta, pink in Tokyo, terracotta in Lisbon, grey in Day). It runs round the dock, the Pill, the launcher and the search card. Measured on the phone, the outline is 0.88–0.95 of the dock in each colour channel.
- **No shadow under the dock** in any theme.
- **Readable on every theme.** A contrast check of all text across the five themes and 14 states found and fixed: the chat composer under the dock (it took the bright accent colour and glowed through the glass), the time and quote in your own chat bubbles, Get and Send and the ID card in Pocket (light cards keep dark text), and Done in Tweak.
- **Theme switches no longer leave old colours behind.** After cycling through themes, a dock icon or the highlight could keep the colour of an earlier theme (Android WebView kept it on elements with a finished animation or a colour transition). A theme switch is now instant, and the dock's icon animations end cleanly. The repro that failed in 3 of 6 runs passed 8 of 8.
- Smoothness is unchanged: hide, bring back, search and launcher run with 12–13 % janky frames in Berlin Night and Malta, 14 % in v0.2.19.

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it meets a force that grows the higher it goes: a finger 300 px up lifts it about 120 px, never more than about 200. Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. It points at the right slot now, not the Pill, where a swipe up opens text input (new in v0.2.20). The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Purse** (new in v0.2.17). The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it.
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **The shade under the flap stays dark** (new in v0.2.19). With the phone tipped back and the light from above, the edge of the photo's own shadows caught the light; highlights now stay out of the photo's shadows and the 7 px around them. The shade reaches at most 31 instead of 96 (0–255). Costs about 1–2 points more GPU while the light moves.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.19
Pocket: the Cash wallet

- **The shade under the flap stays dark.** With the phone tipped back and the light from above, the edge of the photo's own shadows read as a steep slope and caught the light: the shade under the flap and the rim beside it lit up. Highlights now stay out of the photo's shadows and the 7 px around them, where the relief is also flattened. Measured across every tilt you reach in the hand: the shade at most 31 instead of 96 (0–255, the photo has under 22 there), the rim beside it at most 27 above the photo instead of 72. Creases away from shadows catch the light as before.
- Costs about 1–2 points more GPU while the light moves (13 % of the A26's GPU instead of 11–12 % with the open wallet drawing every frame); nothing while it is still.

### v0.2.17
Pocket: the Cash wallet

- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do.
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one. It fades across rather than moving.
- **Opening the wallet shows Purse.** The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it; Ready and Total Balance are gone from the card.
- **The wallet is far lighter to run.** It draws only when the light visibly moves, and at most 60 times a second (the A26's screen runs at 120 Hz, and it used to draw on every refresh). Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %; lying still it costs almost nothing.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch (in practice the tap that brings you to Pocket).

### v0.2.18
Compared to v0.2.7, so this includes v0.2.8 to v0.2.17. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Your finger stays on the dock while you hide it** (new in v0.2.18). The dock follows the finger the whole way, also when you swipe right and then down: while you hold it, it turns about your finger instead of the far pivot, and the full drawbridge turn finishes after you let go. The bottom of the screen is a floor: the dock tilts less rather than sink below it. A touch that catches the dock while it is still settling from the last swipe now holds it the same way; before, it fell back to the rigid turn.
- **The dock can't be dragged all over the screen** (new in v0.2.18). Lifted, it meets a force that grows the higher it goes: a finger 300 px up lifts it about 120 px, never more than about 200. Pulled the wrong way, away from the edge it hides to, it gives even less (150 px of finger, 31 px of dock). Towards the edge it is free.
- **Edge cue: how the dock shows it is heading for the edge** (new in v0.2.18), in Tweak Docklet → Hide gesture → While you drag. Pull (the default): the further you drag, the more the dock runs ahead of your finger towards the edge, up to 56 px. Pivot: the pivot starts at the pin slot and you turn the dock about it; as your finger nears the edge the pivot slides along with the dock. Lean: the drawbridge tilt shows while you hold it (the grabbed point lags the finger). Free: as before the bounds above, 1:1 up and back. Off: no cue.
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left. A thin line now separates them from the other apps, and they have no hearts any more (new in v0.2.18).
- **A tip for the swipe up in hotseat mode** (new in v0.2.18). The first time the Apps button in the hotseat gives way to an app, a tip says "Swipe up on the dock to see all your apps" and the expanded view peeks up 56 px and springs back. The dock does not auto-hide while the tip is up; a tap on it, a touch anywhere else or 6 s closes it.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android).
- **The CASH logo is pressed into the leather** and its edge catches the light as you tilt the phone, the way the creases do (new in v0.2.17).
- **The amount reads "$30 CASH"**: top right on the closed wallet, bottom left on the open one; it fades across rather than moving (new in v0.2.17).
- **Opening the wallet shows Purse** (new in v0.2.17). The header reads Purse with a close button, and Get and Send sit under the wallet (for now a tap on them only gives a haptic). The close button, a tap on the wallet or Back closes it.
- **The wallet is far lighter to run** (new in v0.2.17). It draws only when the light visibly moves, at most 60 times a second. Held in the hand on a Galaxy A26: 64 % of a CPU core instead of 133 %, 12 % of the GPU instead of 33 %.
- **Known:** Android WebView passes the phone's motion to the page only after the first tap on it, so the light starts moving after your first touch.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.16
Compared to v0.2.7, so this includes v0.2.8 to v0.2.15. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **The Pill shows only the scan icon, and it never turns into ✕** (new in v0.2.16). The plus is gone. When the search card opens, the same scan icon shrinks from 30 to 22 px and moves down into the card's bulge under the field; a tap on it still closes the card, and on close it grows back in the dock. The old frame with a plus that turns into ✕ is still in Tweak Docklet → Centre button → Icon → Plus.
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left, with their heart.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

Pocket
- **The Cash card is a leather wallet that catches the light as you tilt the phone** (new in v0.2.16). Leather, stitching and a brass stud each reflect the light in their own way, following the phone's gyroscope (no permission needed on Android). A tap opens it to show Ready and Total Balance while the ID card slides down out of the way; a tap on the open card closes it.

From the new Claude Design version
- **Auto-hide:** the dock hides as soon as you tap outside it and after 3 s of no touches (new in v0.2.16; it was 2 s and 10 s). Both times and a switch are in Tweak Docklet → Hide gesture → Behaviour. New in v0.2.14: the count starts at the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.15
Compared to v0.2.7, so this includes v0.2.8 to v0.2.14. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The right slot is a hotseat, and a menu opens from the highlighted icon** (new in v0.2.15, the default). A tap on the highlighted icon, the current product, opens its context menu. The right slot holds the open app, or the last one you opened unless it is pinned; a tap takes you back to it. With no app there (on first start, or after you pin the app from it) it is an Apps button that opens the launcher; nothing is filled in on its own. With the launcher open, the hotseat app stays in the slot and is left out of the grid. The other modes are in Tweak Docklet → Tabs → Right slot: Always menu (••• is always the current product's context menu and never opens the launcher; Chats and Pocket have placeholder menus) and Keep last app (no menu for Chats and Pocket; an app you leave for them stays in the slot).
- **Choose an app to pin** (the empty Pin slot's menu) now pins the app you tap and opens it (new in v0.2.15). Before, it just opened the launcher and the app landed in the right slot.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. With the launcher open, an open app that is not pinned stays highlighted in the hotseat (in the other Right slot modes, in the launcher).
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

Launcher, search and Tweak
- **Favourites are part of the grid** (new in v0.2.15): no separate box any more, they come first, top left, with their heart.
- **More air in the launcher** (new in v0.2.15): the grid keeps 12 px below the handle at the top and 12 px above the Pill (was 4).
- **The search card has the same handle** on both steps, camera and text input (new in v0.2.15).
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times). New in v0.2.14: the 2 s count from the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.14
Compared to v0.2.7, so this includes v0.2.8 to v0.2.13. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **Tweak is redrawn** (new in v0.2.14). The category rail stays at the top with a line on what the category is for, and only the settings below scroll. Calmer rows on one grid, thinner sliders that fill up to the thumb with a mark at the default, iOS-style segments, and explanations under the cards. The header reads Tweak and Done. Motion groups its curves into House & Material, iOS spring and Other systems; in Dock, Version is now Keyboard layout. Same categories in the same order.
- **••• is always the context menu of the current product** (new in v0.2.11). It never opens the launcher, by tap or long press; the launcher opens only with a swipe up. The right slot shows the current product's icon when it is nowhere else in the Docklet (an open app that is not pinned, launcher closed), otherwise •••. Chats and Pocket have placeholder menus for now (Chat settings, Pocket settings). The slot no longer keeps the last app you left.
- **Two ways for the right slot to compare** (new in v0.2.12), in Tweak Docklet → Tabs → Right slot. Always menu (the default) is the behaviour above. Keep last app: Chats and Pocket have no menu, and an app you leave for Chats or Pocket stays in the slot, not highlighted; a tap takes you back to it. Inside an app both work the same. In Keep last app, before any app was opened or with the launcher open, ••• in Chats or Pocket does nothing for now.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. An open app that is not pinned is highlighted in the launcher instead.
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times). New in v0.2.14: the 2 s count from the first tap outside the Docklet; more taps no longer push it back. The first time the dock hides on its own, a tip says so: "Docklet tucked itself away" (once).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.13
Compared to v0.2.7, so this includes v0.2.8 to v0.2.12. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **Quick swipes there and back no longer trigger Android's Back** (new in v0.2.13). While the dock was still flying to the edge, the app treated it as shown, so a fast swipe back from the edge went to the system. Now the glow, its grab zone and the Back pull switch over as soon as the dock leaves, and a swipe back catches the dock where it is.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **••• is always the context menu of the current product** (new in v0.2.11). It never opens the launcher, by tap or long press; the launcher opens only with a swipe up. The right slot shows the current product's icon when it is nowhere else in the Docklet (an open app that is not pinned, launcher closed), otherwise •••. Chats and Pocket have placeholder menus for now (Chat settings, Pocket settings). The slot no longer keeps the last app you left.
- **Two ways for the right slot to compare** (new in v0.2.12), in Tweak Docklet → Tabs → Right slot. Always menu (the default) is the behaviour above. Keep last app: Chats and Pocket have no menu, and an app you leave for Chats or Pocket stays in the slot, not highlighted; a tap takes you back to it. Inside an app both work the same. In Keep last app, before any app was opened or with the launcher open, ••• in Chats or Pocket does nothing for now.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. An open app that is not pinned is highlighted in the launcher instead.
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.12
Compared to v0.2.7, so this includes v0.2.8 to v0.2.11. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **••• is always the context menu of the current product** (new in v0.2.11). It never opens the launcher, by tap or long press; the launcher opens only with a swipe up. The right slot shows the current product's icon when it is nowhere else in the Docklet (an open app that is not pinned, launcher closed), otherwise •••. Chats and Pocket have placeholder menus for now (Chat settings, Pocket settings). The slot no longer keeps the last app you left.
- **Two ways for the right slot to compare** (new in v0.2.12), in Tweak Docklet → Tabs → Right slot. Always menu (the default) is the behaviour above. Keep last app: Chats and Pocket have no menu, and an app you leave for Chats or Pocket stays in the slot, not highlighted; a tap takes you back to it. Inside an app both work the same. In Keep last app, before any app was opened or with the launcher open, ••• in Chats or Pocket does nothing for now.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. An open app that is not pinned is highlighted in the launcher instead.
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.11
Compared to v0.2.7, so this includes v0.2.8, v0.2.9 and v0.2.10. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off where the dock is.** Android lets an app take 200 dp of each screen edge from its Back gesture (any 200 dp, not only the bottom). While the dock is shown, that is the bottom 200 dp across the full width. While it is hidden, the 200 dp go to the edge glow instead (new in v0.2.11).
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow shows only the part you can grab: the top 200 dp of the hidden dock** (new in v0.2.11). Back is off there, so you pull the dock straight from the glow, with no Back arrow. Before, the glow ran the whole length of the hidden dock, and above the bottom 200 dp it could not be pulled. The grab zone is about 47 px from the edge (it was a 24 px strip), and the glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Below the glow, a Back swipe also pulls the dock out** (Predictive Back, new in v0.2.10). From the glow down to where the dock was, the app takes the Back swipe: the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger there.
- **A swipe from the very edge of the screen reaches the glow** (new in v0.2.11). The prototype's screen is scaled to the height and is about 0.7 px narrower than the window. A swipe often starts in that sliver, where Chrome cancelled the touch.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **••• is always the context menu of the current product** (new in v0.2.11). It never opens the launcher, by tap or long press; the launcher opens only with a swipe up. The right slot shows the current product's icon when it is nowhere else in the Docklet (an open app that is not pinned, launcher closed), otherwise •••. Chats and Pocket have placeholder menus for now (Chat settings, Pocket settings). The slot no longer keeps the last app you left.
- **The Hide left / Hide right menu is gone** (new in v0.2.11). It opened on a long press on the dock. Hiding is a swipe only.
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted. An open app that is not pinned is highlighted in the launcher instead.
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.10
Compared to v0.2.7, so this includes v0.2.8 and v0.2.9. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off in the bottom 200 dp** across the full width, the most Android allows. Above that, Back can't be turned off.
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow is easier to grab:** the grab zone is now about 47 px from the edge along the whole glow, instead of the 24 px strip. The glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **Pull the hidden dock out from anywhere along the edge glow** (new in v0.2.10). Above the bottom 200 dp Android keeps edge swipes for its Back gesture, so the upper part of the glow could not be pulled. Now, while the dock is hidden, the app takes the Back swipe that starts at the glow (Predictive Back): the dock follows the finger, and when Android commits the gesture the dock comes back; if it cancels, the dock tucks away again. Samsung draws its own Back arrow at the finger meanwhile.
- **A Back swipe from the other edge leaves the hidden dock hidden** (new in v0.2.10). It is a plain Back. The Back key still brings the dock back when nothing else is open.
- **A rainbow shimmer runs along the edge glow while you hold it.** Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s, with a white core left at the screen edge. In v0.2.10 the colours are richer: the white under them is fainter and the colour reaches 24 px in from the edge. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **The highlight stays on the current product** (new in v0.2.10). With the launcher open it moved to •••; now it stays on Chats, Pocket or the open pinned app. ••• is never highlighted, as the app menu or as More. An open app that is not pinned is highlighted in the launcher instead.
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.9
Compared to v0.2.7, so this includes v0.2.8. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off in the bottom 200 dp** across the full width, the most Android allows. Above that, Back can't be turned off.
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow is easier to grab:** the grab zone is now about 47 px from the edge along the whole glow, instead of the 24 px strip. The glow brightens only when a touch lands there; before, any touch on the screen brightened it.
- **A rainbow shimmer runs along the edge glow while you hold it** (new in v0.2.9). Blue, violet, pink, orange, yellow, green and cyan flow along the glow, one cycle every 1.4 s. They brighten the white glow instead of covering it, are strongest at the screen edge and fade in over 22 px. On release the shimmer fades out over 320 ms. From the new Claude Design version. The app stays at 120 frames per second while you hold the glow.

Menus and taps
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.8
Compared to v0.2.7. Measured on a Galaxy A26:

Speed
- **The app launcher opens even more smoothly:** 120–128 frames in 1.4 s instead of 89–97, longest frame 25–33 ms; closing runs at 152–153. The cause was not the icon blur. The hidden dock glass of Playground v0.5 sat under the launcher at opacity 0, and its 18 px blur was still computed every frame. It is now hidden properly.
- **Auto-hide fades the dock by opacity only.** A blur on every element made the first frame of each auto-hide take 75–117 ms; now 33–75 ms.

Gestures
- **Launcher and hide no longer get mixed up.** On the dock, a swipe up steeper than 30° opens the launcher (on the Pill: text input). A near-horizontal swipe to the right, from 30° up to 45° down, hides the dock. Left and down do nothing.
- **Hide from anywhere on the dock.** From the last tabs there was too little room to the edge, so the dock didn't hide. The swipe needed now shrinks with the room left: about 34 px from the last tab, 150 px from the first.
- **Android's Back gesture is off in the bottom 200 dp** across the full width, the most Android allows. Above that, Back can't be turned off.
- **Letting go midway settles in one motion.** When you pulled a hidden dock about halfway out and let go, the dock jumped back to the edge and slid in over the whole way (554 ms). Now there is one animation, and it is faster: 90% of the way in 205–215 ms instead of 239–244.
- **A quick flick off the edge glow brings the dock back**, even a short one (about 50–70 px).
- **The edge glow is easier to grab:** the grab zone is now about 47 px from the edge along the whole glow, instead of the 24 px strip. The glow brightens only when a touch lands there; before, any touch on the screen brightened it.

Menus and taps
- **A pinned app has the full menu**: Unpin from the dock, favourites, Refresh, but no Close. Before, it had only Unpin.
- **Context menus open above the Pill** and above the highlighted app in the launcher.
- **A tap on ••• right after a fast swipe opened the launcher did nothing.** Chrome sometimes delivers such a tap without a click. A short, still tap on a dock tab or a launcher app now acts even then.

From the new Claude Design version
- **Auto-hide:** the dock hides 2 s after you tap outside it and after 10 s of no touches (Tweak Docklet → Hide gesture → Behaviour: a switch and both times).
- **Hiding the dock with the launcher open** folds the launcher away with it.
- The Boom gate hide gesture is now called **Drawbridge**.
- App data moved to `docklet-data.js`.

### v0.2.7
Compared to v0.2.5:
- **The app launcher opens smoothly.** Measured on a Galaxy A26: 98–100 frames in 1.4 s instead of 56–75, longest frame 42–50 ms instead of up to 100 ms (Playground v0.5: 108–117). The notched dock glass that grows into the launcher panel was resized, re-clipped and had its rim SVG rebuilt every frame. Now, once the Pill hole closes, the glass moves as one piece with a fixed mask for the bottom corners and the hole, and the rim is drawn on a canvas with the same paths and gradients.
- **One dock all the way.** The launcher panel stays the same notched glass as the dock, with the same rim and the glint around the Pill hole.
- **No glass outside the corners, no dark crescent under the Pill** in the last moments before the dock settles. On this WebView `clip-path` doesn't clip the blur, so that stretch is now masked to the exact shape.
- **The notch glint no longer jumps** when the dock comes to rest: while the dock grows it is drawn only along the notch, as at rest. After opening and closing the launcher the dock rim is back exactly as on first load; before, the notch glint spread over the whole outline.
- **The edge glow of a hidden dock fades smoothly** when you bring the dock back. It follows the dock while you pull and fades over 320 ms after you let go. Before, the tap feedback held it bright and it vanished in one frame.

Known: the first launcher open after starting the app still has one frame of about 100 ms.

### v0.2.5
First release. Docklet Liquid is a separate app; Docklet Playground v0.5 stays as it was.

**Compared to Docklet Playground v0.5:**

Search (the centre Pill)
- **The Pill turns into search.** Tapping it no longer expands the dock into search with a live camera. The Pill itself stretches up into a search card that floats above the dock, with a camera tile and a search field, and a ✕ in a small lobe under the card.
- **Text input is a second step.** Tap the field: the card grows into recent contacts, a scan button, the field and a keyboard. Swiping up on the Pill goes straight there.
- **Three keyboard layouts** (Tweak Docklet → Centre button → Keyboard layout): v1 Overlap, v2 Sink, v3 Hide.
- **Pill morph style:** Liquid, Shape or Fade. The "Pill morphs while typing" switch is gone.
- **Closing:** ✕ closes everything, Back goes one step back (text input → search card → closed), or swipe down from ✕.
- **No live camera:** the camera tile shows a still photo.
- **Shape check:** an overlay of the Figma outlines, to compare shapes on the phone.

Dock
- 382 pt wide instead of 378, and 27 pt from the bottom instead of 22.
- Tab labels: Off, Launcher only (default) or Everywhere, instead of an on/off switch. By default the dock shows icons without labels.
- The last tab is More (•••) by default instead of Apps; Apps icon can be More, Lines or Grid.
- The dock Shape setting (Rounded / Organic) is gone.

Hiding the dock
- Default hide gesture is Drawbridge (then called Boom gate) instead of Slide.
- New: how a hidden dock shows at the edge: Edge glow (default), Short glow, Bar or None.
- New: Hide dock when an app opens (on by default).
- New: Tester mode (Off / Tester 1). Tester 1 is tuned from the first tester's recorded sessions: a quick flick hides or brings back the dock even when it is short, more diagonal swipes count as sideways, Slide hides to whichever side you swipe, and pressing still on the dock for 0.4 s counts as a hold, not a swipe.
- Finger tracking reads every touch sample between frames, not only one per frame.

Kept from v0.5: Back closes one layer at a time and never the app, edge swipes don't trigger Android Back, the grabber on the open dock, swipe down to close follows the finger, no first-run onboarding.

**Fixes on top of the Claude Design export:**
- **✕ closes everything.** In text input, tapping ✕ on a phone used to stop at the camera step: the tap's click landed on the dock Pill that had moved under the finger and reopened it.
- **No live camera.** On the phone the live camera dropped the screen from 120 Hz to 60 Hz and stalled opening the Pill.
- **Smooth step into text input.** Measured on a Galaxy A26: 136–144 frames in 1.4 s instead of 103–117, longest frame 25–33 ms instead of up to 92 ms. Once the shape is a card, its glass is a rounded body plus a small lobe moved by transform, instead of a full-screen mask rebuilt every frame, and the rim is drawn only as large as the card.
- **Closing is one motion.** Swiping down from ✕ or tapping it no longer jumps the card up first and pauses before it shrinks. The card leaves at speed, lands in the dock together with it, and its content fades with the finger.
- The camera placeholder image never showed in the APK (`build.py` left `./` in front of inlined images).

Known: a swipe down that starts on the card body is taken by the browser as a scroll; start it from ✕.

## Docklet Playground

### v0.5
- **No first-run onboarding.** The 4 coach marks (Your apps live here, Tap to search or scan, Swipe up for all apps, the hide gesture) no longer appear. In the Tweak panel, "Replay onboarding" is now "Show tips again" and only brings back the small in-context tips.
- **Fix:** moving your finger back down during the swipe up that opens the app launcher no longer turns it into a close gesture.

### v0.4
- **Grabber on the open dock.** The expanded dock and the app launcher show a small handle at the top.
- **Swipe down to close follows your finger.** Closing the expanded dock or the launcher tracks the finger, like opening does. On release it snaps open or shut depending on where it would end up.

### v0.3
- **Edge swipes on the dock no longer trigger Android's system Back.** The prototype tells the app where the dock and its hidden edge are, and the app keeps the system Back gesture out of that area. A hidden dock can be pulled back in starting right at the screen edge.
- **Back never closes the app.** Back and the Back gesture close one layer at a time: menu, search, the expanded Pill, the app launcher, a card, a chat or mini app, then the Tweak panel. With nothing open, Back brings a hidden dock back. The Home gesture still leaves the app.

## Docklet Recorder

### v0.6
- **Session recording, now the default.** Tap the red dot once and use the prototype normally, for as long as you like, then tap Stop. There's no red border or finger trail while recording. The result is one "Session" in Takes: how many gestures of each kind you made, what each gesture changed in the prototype (for example the dock hiding or the launcher opening), and which gestures did nothing.
- **Take mode is still there.** Switch to it in the recorder settings, under Recording, to record one gesture per take with a snapshot and replay, as before.
- **Proper version numbers.** The app now reports version 0.6.0 (code 600) instead of 1.0, and installs as an update over older builds.

### v0.5
- Uses the Playground v0.5 prototype: no first-run onboarding, and the swipe-up fix.

### v0.4
- Uses the Playground v0.4 prototype: grabber on the open dock, and swipe down to close follows the finger.

### v0.3
- Uses the Playground v0.3 prototype.
- Edge swipes on the dock no longer trigger Android's system Back, so gestures that start at the screen edge are recorded instead of closing the app.
- Back never closes the app. It closes the prototype's layers one at a time, and with nothing open it brings a hidden dock back.
