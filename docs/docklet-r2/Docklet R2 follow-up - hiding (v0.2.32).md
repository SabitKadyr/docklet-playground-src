# Docklet R2 follow-up: hiding the Docklet

> A follow-up to the [R2 brief](Docklet%20R2%20brief.md) after review. It replaces the **Hiding the Docklet → Drawbridge** section. Everything else in the brief stands.

After review, the hidden Docklet got stricter in three ways:
- it can't be torn off and dragged around the screen;
- only a swipe in from the very edge of the phone brings it back;
- the edge doesn't take taps away from the screen any more.

In full-screen sideways products, the product's top bar now hides together with the Docklet.

The screenshots come from the prototype, Docklet Liquid v0.2.32 ([APK](https://github.com/SabitKadyr/docklet-playground-src/releases/tag/liquid-v0.2.32)), in the Classic Docklet with the Drawbridge hide and the Berlin Night theme. The finger is drawn as a grey circle. The pink strip in one screenshot was added to show the catch area; it isn't in the product.

## What changed

| | R2 brief (before) | Now |
| --- | --- | --- |
| **Lifting while you swipe it away** | Follows the finger up to the top of the edge glow, and only resists past that | Resists from the first point and rises no more than about 24 pt. It settles back when you let go |
| **Where the hidden Docklet is caught** | The glow area, about 46 pt into the screen, plus a 56 pt square at the pivot in the bottom corner | A 10 pt strip along the phone's frame, as tall as the glow. Nothing else |
| **Tap on the glow** | Brings the Docklet back | Does nothing to the Docklet. The tap goes to whatever is under it |
| **Content under the edge** | Blocked: the end of a chat row or a button near the edge couldn't be tapped | Tappable. Only the 10 pt strip catches touches, and a still tap goes through it |
| **The glow on touch** | Brightens and shimmers as soon as you touch it | Stays as it is until your finger has moved 8 pt, then brightens |
| **Sideways full-screen product (a game)** | The product's top bar stayed when the Docklet hid | The top bar hides with the Docklet and comes back with it |

## Gestures at a glance (updated rows)

These rows replace the "Right edge" row in the brief's table.

| Where | Gesture | Result |
| --- | --- | --- |
| Docklet | Swipe right | The Docklet hides into the right edge |
| Docklet | Drag up or away from the edge | It resists, then settles back. It never comes off |
| Right edge, Docklet hidden | Swipe in from the very edge | The Docklet comes back |
| Right edge, Docklet hidden | Back key, or a Back swipe from that edge outside the strip | The Docklet comes back (on a tab) |
| Right edge, Docklet hidden | Tap | Goes to what is under it; the Docklet stays hidden |
| Right edge, Docklet hidden | Press and hold without moving | Nothing |

```mermaid
flowchart LR
  Rest["Docklet<br/>at rest"] -- "swipe right past halfway,<br/>flick, or auto-hide" --> H["Hidden<br/>glow at the edge"]
  Rest -- "drag up or away" --> R["Resists<br/>(max ~24 pt)"]
  R -- let go --> Rest
  H -- "swipe in from the<br/>10 pt edge strip, Back" --> Rest
  H -- "still tap on the strip" --> C["The tap goes to<br/>the content below"]
  C --> H
```

## Swipe it away

<table><tr>
<td><img src="img/20-hide-swipe.png" width="220"><br><sub>Swipe right: the Docklet swings toward the edge</sub></td>
<td><img src="img/21-lift-resists.png" width="220"><br><sub>The finger is 330 pt up; the Docklet has barely risen</sub></td>
</tr></table>

- **Swipe right** anywhere on the Docklet and it swings up and out into the right edge, like a drawbridge. This is unchanged.
- **Toward the edge it moves freely.** It stays under your finger, also if you swipe right and then down.
- **It can't be torn off.** If you drag it up, it resists from the first point. The resistance grows with the distance and stops at about 24 pt, however far the finger goes. In the screenshot the finger is 330 pt above where it started, and the Docklet's top edge is about 30 pt higher than at rest; the swing toward the edge adds the rest. Pulled away from the edge, it resists from the start, as before.
- **Let go** past halfway, or with a quick flick, and it hides. Otherwise it settles back. Lifting it and letting go never hides it; only the swipe to the right does.

## Hidden: the glow and the catch strip

<table><tr>
<td><img src="img/22-hidden.png" width="220"><br><sub>Hidden: a soft glow marks the right edge</sub></td>
<td><img src="img/23-hidden-strip.png" width="220"><br><sub>The catch strip, shown in pink: 10 pt wide, as tall as the glow</sub></td>
</tr></table>

- **Hidden**, a soft glow marks the edge it went into. The glow is only a mark: it doesn't take touches.
- **The catch strip** is a 10 pt band along the phone's frame, as tall as the glow (200 pt; in the prototype, from y 420 to 620 on an 874 pt screen). It is the only place that catches the hidden Docklet. With the Docklet on the left (left-handed), it is on the left edge.
- **What used to catch touches and no longer does:**
  - the area about 46 pt into the screen around the glow;
  - the 56 pt square at the Docklet's pivot in the bottom corner.
- **The glow reacts only to a pull.** Touching it changes nothing. Once your finger has moved 8 pt, the glow brightens and shimmers, and the Docklet starts coming out.

## Taps go through

<table><tr>
<td><img src="img/24-tap-strip.png" width="220"><br><sub>A tap right on the strip, over the fred.11 chat row</sub></td>
<td><img src="img/25-tap-went-through.png" width="220"><br><sub>The chat opens; the Docklet stays hidden</sub></td>
</tr></table>

- **A still tap on the strip goes to whatever is underneath**: a chat row, the new chat button, a product's control. The tap counts if the finger doesn't move more than 8 pt and lifts within 600 ms.
- **The Docklet stays hidden** after such a tap.
- **A finger that moves more than 8 pt is a pull**, and the Docklet comes out. A press held longer than 600 ms without moving does nothing: it is neither a tap nor a pull.

## Bringing it back

<img src="img/26-pull-from-edge.png" width="220"><br><sub>Swipe in from the very edge: the Docklet turns out about its pivot toward the finger</sub>

- **Swipe in from the very edge** of the phone, starting on the strip. A swipe that starts even a little way into the screen doesn't catch it; it goes to the screen, such as scrolling the list.
- **Dragged out, it turns about its pivot at the edge to point at your finger**, as before: low and far from the edge it is fully out, high at the edge fully in. Let go past halfway, or flick, and it comes out; otherwise it goes back into the edge.
- **Back still works.** On a tab, the Back key brings it back, and so does a Back swipe from that edge outside the strip. Inside a product, Back belongs to the product (see the brief's open questions). A Back swipe from the other edge is a plain Back and leaves it hidden.
- **Tapping the glow no longer brings it back.** This is the main change for anyone used to R2.

## Full-screen sideways products

<table><tr>
<td><img src="img/27-game-shown.png" width="220"><br><sub>A sideways game with the Docklet and the top bar shown</sub></td>
<td><img src="img/28-game-hidden.png" width="220"><br><sub>Docklet hidden: the top bar goes with it, only the game's own controls stay</sub></td>
</tr></table>

- In a product that runs sideways and full screen (a game in the prototype), hiding the Docklet also hides the **top bar**: the product's name and the connection status.
- They come back together when the Docklet comes back.
- The product's own controls stay: in the game, the speed, the pause, the wave counter, the tower slots and the play button.
- The same catch strip and tap-through rules apply.

## Unchanged

- The swipe right to hide, and "past halfway or a flick" to decide.
- The floor at the bottom of the screen: it can't be pushed down.
- When pulled out, the Docklet turns about its pivot toward your finger.
- Back from that edge brings it back on a tab; Back inside a product belongs to the product.
- The auto-hide rules: it hides on a tap outside it and after 3 seconds without a touch, and stays while search or a tip is open.

## For implementation

| What | Value |
| --- | --- |
| Catch strip | 10 pt wide along the frame, on the side the Docklet hid to; as tall as the glow (200 pt) |
| Tap vs pull | Moved ≤ 8 pt and lifted within 600 ms: a tap. Moved > 8 pt: a pull |
| Tap delivery | Re-deliver the tap at the same point to the view under the strip, skipping the strip and the hidden Docklet |
| Long still press | Nothing: no tap, no pull |
| Glow brightens | After 8 pt of movement, not on touch down |
| Lift while hiding | Elastic resistance from the first point, approaching 24 pt |
| Away from the edge | Resists from the start (unchanged) |
| Android Back gesture | Off only over the 10 × 200 pt strip while hidden (before: over the whole glow). While the Docklet is shown, unchanged |
| Sideways full-screen product | The product's top bar hides and returns with the Docklet, using the same motion |

The strip takes the touch first. If it turns out to be a tap, the app hands it to whatever is under it. If it is a pull, the strip keeps the touch and the Docklet follows the finger. This way the edge never blocks the screen, and the Docklet can still be reached with one swipe.

## Open questions

- **A 10 pt strip on phones with curved edges or thick cases.** It may be hard to start a swipe that close to the frame. It needs a check on real devices; 12 to 16 pt may be the safer value.
- **Discoverability.** With the glow no longer tappable, the only hint is the glow itself and the first-time auto-hide tip. The tip's text should say "swipe in from the edge", not "tap".
- **Top bar in sideways products.** While it is hidden, the product's name and the connection status are off screen. Is that fine for the whole session, or should a bad connection bring the bar (or just the status) back on its own?
