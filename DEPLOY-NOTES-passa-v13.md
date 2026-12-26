# PASSA! v1.3 "CLEAN" — deploy notes

Rodrigo's order on the live v1.2: *"too busy; hide things; smaller
modules/tabs; clean clean look."* The stage is now nearly empty —
void + beam + ring + pills — and everything that left the stage
lives inside the folded bars. **Nothing was deleted.** Base:
v1.2.1 (the delivery-bar two-part fix included: `#db-name` /
`#db-fact` spans were already in the base and are preserved).
$0. BUILT-NOT-PROVEN until his phone. EBai deploys to the same
repo → same link (rodkeratin.github.io/passa/).

## Before / after — the stage's visible-text inventory (empty state)

**BEFORE (v1.2), top to bottom:** logo + "PASSA!" + subtitle
"share files by voice." · big EN/ES/PT + theme buttons ·
"SENDS IN SECONDS · IT STAYS ON THE LINE · JUST SAY IT" ·
"THE HANGER — 3 · BEAM · ACTIVE" · the beam · 3 numbered beats ·
the ring + SECTOR 07 / LINK READY / RING · LIVE / DROP ZONE ·
status line · 3 pills · wide "Voice" button + wide
"CLEAR THE LINE" button · five 48px folded bars.

**AFTER (v1.3) — the stage's ENTIRE visible text, measured by the
suite (CL1 sample):**

```
PASSA! · EN ES PT · ☀ · CLEAR · Hang one thing — a photo, a
file, a text. · DROP IT HERE · OR CREATE A CODE · ADD PHOTO ·
ADD FILE · ADD TEXT · ◉
```

## What left the stage, and where it lives now

| Was on the stage | Now |
|---|---|
| Subtitle "share files by voice." (header) | How-it-works bar, 2nd line (`brand_sub`, EN/ES/PT) |
| Differentiator micro-line (3 chips) | How-it-works bar, **first line** (`#how-diff`, same chip keys) |
| "THE HANGER" + count + "BEAM · ACTIVE" header row | **Removed** — the beam speaks for itself; the count survives in the voice readout |
| Wide CLEAR THE LINE button | Tiny **CLEAR** chip at the beam's right end (`#clear-chip`) — same `openConfirm()`, same confirm wording, disabled while the Line is empty |
| Beats 2–3 of the empty state | How-it-works bar (after the subtitle); the stage keeps ONE line: beat 1, only while the Line is empty |
| Ring callouts SECTOR 07 · LINK READY · RING · LIVE · DROP ZONE | **Removed** — the ring keeps segments, rotation, breathing, unfold, and its core words only |
| Wide Voice button (stage-actions row) | Round **mic chip** (48px, ≥44px target) floating at the stage's bottom-right corner; the stage's bottom padding reserves its corner so nothing runs under it. Same `startListening()` flow |
| Header at full size | One slim line: 30px mark + compact PASSA!; lang chips 26px tall, theme chip 28px (≈60% of the old footprint) |
| Delivery bar (38px, .82rem) | Slimmer: 30px min-height, .76rem — measured **32px** tall in live states |
| Folded bars (48px heads, .92rem) | **40px heads**, .8rem titles, smaller chevrons (measured: exactly 40px ×5) |

Untouched: the three pills, every function (quarantine, dedupe,
consent gate, hash verify, both lanes, voice commands, sightings
of history, the PASSA door), EN/ES/PT parity (2 keys added ×3:
`brand_sub`, `clear_chip`; the dead `stage_hanger`/`stage_beam`
keys remain in all three tables, unreferenced, parity intact),
day/night (day = light hologram, same clean layout), the ring's
unfold on code creation, reduced-motion rules.

## The delivery bar's one-line physics (v1.3 flex fix)

v1.2.1's rule — *the name truncates, the fact never does* — made
the fact **wrap** under a long name, growing the bar to 61–78px.
v1.3 restructures the flex: `#db-name` takes only the residual
width (flex-basis 0), `#db-fact` is incompressible + nowrap in
the live states → the bar is **one line (32px) with the fact in
full** at 320 and 390, in sending / waiting / delivered (both
lanes). FAILED is the exception by design: its name never shrinks
("NOT DELIVERED" always whole) and its reason wraps — 61px at
320px wide, fact still fully visible.

## Suite — ~/workspace/passa-v13-test/test-passa.mjs

60 checks: all v1.2.1 checks migrated (quarantine ×5, dedupe,
clear semantics, consent gate, hash + tamper refusal, PASSA door
byte-exact/resume/honest failures, voice EN/ES/PT + spoken-YES,
string parity, Pro locked door, SW law, fold geometry, 12-width
fit, delivery DB0–DB9) + F1 rewritten for the one-line empty
state + **5 new CLEAN checks**:

- **CL1** stage visible-text inventory = exactly the allowed set;
  every removed string absent from the stage, present in How;
  old elements (`#diff-line`, `#stage-label`, `#clear-btn`,
  `#mic-btn`, `.hud`, `.brand-sub`) gone from the DOM.
- **CL2** CLEAR chip: disabled when empty → click opens the same
  confirm (same body wording) → confirm clears → chip disables.
- **CL3** mic chip: 48×48 at the stage's bottom-right corner;
  click starts the same voice flow (status answers "Listening…").
- **CL4** slim chrome measured: bar heads 40px ×5, lang chip
  26px, theme chip 28px, logo 30px.
- **CL5** delivery bar at slim height: fact span fully visible
  (`scrollWidth ≤ clientWidth`) in sending/waiting/delivered×2/
  failed at 320 + 390; one-line height in the live states.

**Runs: 59/60 · 60/60 · 60/60 · 60/60 (CLEAN details run).**
The single failure was N2 at 717px ("shrink/send") in run 1 —
the stage's .35s shrink transition caught mid-flight under CPU
throttling; the same documented flake family as v1.2's run 2.
It passed in every other run, including both runs that followed.
No check was weakened.

## MD5s (final tree)

- app.js `e665457042ceadf62cfd9988eefcf4cf`
- index.html `2a3851f5b3fa263af44d39c36caacbea`
- styles.css `0e8a2420cb8f9fae77540452306bdbd5`
- sw.js `f05e93d735c7625a2ae13b61a2b2e535` (cache `passa-v13`, refs `?v=passa13`)
- manifest.json `176c29e05c5463a56da0800d63b665a8` (unchanged from v1.1)
- icons unchanged from v1.1 (broken-rings mark): 192 `1bc76e58…` · 512 `7300d484…` · 180 `448450e5…`
- peerjs.min.js / qrcode.min.js unchanged from v1.

## Honest limits

- At 320px wide, in the delivery bar's WAITING and device-
  DELIVERED states, the incompressible fact (294px / 245px)
  leaves ~0px for the name span: the file name — and with it the
  "SENT ·" / "DELIVERED ✓" prefix — ellipsizes away entirely.
  The state still reads from the fact itself ("WAITING FOR THE
  OTHER SIDE TO CONFIRM" / "reached the other device · time")
  and from the bar's state styling. The fact is never the thing
  that gets cut — that was the v1.2.1 law, kept. At 390px the
  name keeps 32–94px in those states.
- The mic chip floats over the stage's reserved bottom band; in
  the shrunk (bar-open) stage it stays in that band, clear of the
  pills, at the cost of a slightly taller bottom padding there.
- HUD micro-labels are gone entirely (they were decorative
  English in v1.1/v1.2); all functional text remains EN/ES/PT.
- BUILT-NOT-PROVEN until Rodrigo's phone: the desk suite proves
  layout, geometry and flows in headless Chromium; the real
  two-device drop and the agent lane on his Mac remain his test.
