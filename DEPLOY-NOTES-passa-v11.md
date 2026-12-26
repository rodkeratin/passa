# PASSA! v1.1 "HOLO" — deploy notes

**What this is:** Face D's skin applied to the live PASSA! app + the foldable/big-screen
restructure (Rodrigo on Face D: "looks good, looks too busy — make some tabs hidden,
just the name; make a big screen, huge screen in front, just like the other apps").
Staged at `~/workspace/passa-v11-git/` — deploy to the SAME repo/link as v1
(`rodkeratin/passa` → https://rodkeratin.github.io/passa/). v1 stays untouched in
`~/workspace/passa-app-git/` as the rollback. **BUILT-NOT-PROVEN until Rodrigo's phone.**

## The restructure

**First screen = ONE HUGE STAGE.** The hologram stage fills the first screen
(min-height 86dvh): light-cone void, perspective grid floor, scanline shimmer, the
Line as a glowing light beam with the hanging holo plates, and the DROP RING as the
hero center (segmented rings, bright core "DROP IT HERE"). On the stage, only:
the slim logo line (broken-rings mark + PASSA! + "share files by voice."), the
differentiator as ONE slim micro-line, the three pills ADD PHOTO · ADD FILE ·
ADD TEXT, the voice mic chip, and CLEAR THE LINE. Language/theme controls ride
the logo line. Nothing else competes.

**Everything else rests folded — slim bars, JUST THE NAME** (icon-free, name +
count + chevron, HOLO chamfered): SEND · HISTORY · HELD — LOOKS SECRET ·
CONNECT A COMPUTER · HOW PASSA! WORKS. **THE HANGER is no longer a bar — the
stage IS the Hanger** (its read-out lives on the voice chip/commands; its clear
is the stage's CLEAR THE LINE; item actions stay on the items). One bar open at a
time; the open panel sits in its own band BELOW the stage and the stage SHRINKS
to 40dvh (never covered — geometry-proven); tap the bar again or tap the stage
to fold. Folded by default on every open. The SEND panel holds create-a-code +
enter-a-code; creating a code shows code + QR in the panel AND fires the ring
UNFOLD on the stage.

**Skin + motion (from face-d.html):** near-black blue void, hologram cyan,
magenta ONLY for the code (+ one magenta node/accent in the marks, as in Face D),
chamfered panels, HUD micro-labels, scanline shimmer, broken-rings logo. The
PWA icons were regenerated from the new mark (portal-arrow retired). Motion is
CSS-only: ring arcs rotate slowly (46 s / −32 s layers) + the core breathes;
code creation plays a one-shot UNFOLD (~900 ms: segments spread + core flash);
`prefers-reduced-motion` disables rotation AND unfold (JS also refuses to fire it).
Day theme = a light hologram variant (pale ice, deepened cyan) — genuinely
readable, verified by screenshot. Night is now the default for new visitors
(v1's violet day is gone); a saved theme choice still wins.

## Fold inventory (what moved where)

| v1 location | v1.1 location |
|---|---|
| Top bar (own row above the stage) | Slim logo line INSIDE the stage (mark + wordmark + lang/theme) |
| 3 differentiator chips (own row) | One slim micro-line on the stage |
| HANGER hero bar (read-out + clear) | **Gone as a bar** — stage IS the Hanger; read-out → voice, clear → stage button |
| SEND hero bar | Folded SEND bar (name only); create/enter code inside its panel |
| HISTORY / HELD / CONNECT / HOW bars | Same bars, HOLO skin, short name-only heads (new EN/ES/PT short-name strings) |
| — (new) | DROP RING hero at the stage's center; unfolds on code creation |
| Item sheet / clear confirm / held cards / outbox / history rows | Same ids, flows, and content — re-skinned to HOLO |

## Function law — everything survived

All 40 v1 checks migrated and green: secrets quarantine (12 text shapes + secret
names/content), SHA-256 dedupe, clear = shelf-only (Held untouched, history
written, NO delete-originals anywhere), hang-anyway/discard, IndexedDB
persistence, PASSA door vs the mock agent (byte-exact send, offset resume at the
agent-reported offset, honest hash-mismatch failure, text push, outbox hang,
bad-token honesty), SEND state machine over the mock transport (consent gate =
zero bytes before RECEIVE, hash verify, tamper refusal), lane selection
(>200 MB → iPhone = agent/refused), voice routing EN/ES/PT + spoken-YES clear +
15 s silence cancel, full EN/ES/PT string parity (9 new v1.1 keys × 3 languages),
Pro = locked door only, SW house law (shell precache incl. vendored libs,
cross-origin never intercepted; cache bumped to passa-v11, assets ?v=passa11).

## Suite (~/workspace/passa-v11-test/test-passa.mjs)

46 checks = 40 migrated + N1 first-screen/folded-default + N2 fold geometry
(320×568 / 390×844 / 717×846: stage shrinks, panel ∩ stage = 0, one-open rule,
stage-tap folds) + N3a ring unfold on code creation + N3b reduced-motion
refusal + N3c CSS rules + N4 icons/manifest new mark — plus the 12-width fit
matrix in both fold states (G2).
**Run 1: 46/46 · Run 2: 46/46 · Run 3 (after two cosmetic CSS fixes): 46/46.
Zero flakes.** One honest note: N2 measures SETTLED geometry — the stage shrink
is a .35 s CSS transition, so the check waits 500 ms per state (verified by hand:
closed 737 px → open 338 px = 40dvh at 390×844).

## MD5s (final tree)

- app.js `df91d2814792ebbf7da8fd540e2ed957`
- index.html `3d4a9e0e27eaaa68e997f91c2c0c1446`
- styles.css `16b9455e949286e50ed2ff5b84bb7ae7`
- sw.js `c930c0c1a995d382ef664ceb8dedf646`
- manifest.json `176c29e05c5463a56da0800d63b665a8`
- icon-192.png `1bc76e581e2798995434c2f464c7e6c7` · icon-512.png `7300d4847b9360ec4cb46981d2fa3282` · apple-touch-icon.png `448450e5c4c8cab1e740d9843f9a597a`
- peerjs.min.js / qrcode.min.js unchanged from v1.

## Honest limits

- The stage shrink is animated (.35 s); during the animation the panel is
  already below the stage (never over it) — settled geometry is what's proven.
- In the shrunk (bar-open) stage, the empty-state 3 beats hide and the ring's
  HUD callouts hide — deliberate compression so the panel gets the room.
- The differentiator micro-line is one line by law; under 430 px it drops to a
  smaller tracking so all three promises stay visible (no ellipsis cut).
- HUD micro-labels (SECTOR 07 etc.) are decorative English in every language,
  exactly as in the approved Face D mockup; all functional text is EN/ES/PT.
- Icons are drawn programmatically (PIL arcs echoing the SVG mark) — same
  geometry, raster-rendered; the in-app logo is the true SVG.
- Deploy = replace the repo files with this tree (keep the same repo/link);
  service-worker cache name bumps itself to passa-v11 on install.
