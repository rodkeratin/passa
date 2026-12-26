# PASSA! v1.2 "DELIVERY BAR" — deploy notes

**What this is:** Rodrigo's order — a cool bar on the home screen (the stage) that
tells him the moment a send is DELIVERED, so both sides know it landed. One new
stage element in the HOLO skin, living in its own slim band in flow between the
Line beam and the pills (after `#line-empty`, before the drop ring). Everything
from v1.1 survives. Staged at `~/workspace/passa-v12-git/` — deploy to the SAME
repo/link as v1/v1.1 (`rodkeratin/passa` → https://rodkeratin.github.io/passa/).
v1.1 stays untouched in `~/workspace/passa-v11-git/` as the rollback.
**BUILT-NOT-PROVEN until Rodrigo's phone. EBai deploys.**

## The bar — states

- **HIDDEN** — nothing sent this session, no receipt pinned. (Default; the
  stage is exactly v1.1's.)
- **SENDING** — while any chunked send runs: a light sweep animates along the
  bar + live words `SENDING · {name} · {pct}%`. The percent is the lane's REAL
  chunk counter — the agent-reported `received` in the PASSA door's chunk loop
  (a new optional `hooks.onProgress` on `passaSend`), the byte counter in
  `SendSession`. Never simulated.
- **WAITING** (device lane only, the honest in-between) — bytes are gone but
  the other side has not confirmed: `SENT · {name} · WAITING FOR THE OTHER
  SIDE TO CONFIRM`, with a slow-blinking dot.
- **DELIVERED** (the receipt) — a bright settled glow + `DELIVERED ✓ {name} —
  on your computer · {time}` (computer lane) or `DELIVERED ✓ {name} — reached
  the other device · {time}` (device lane). It PINS: it stays until the next
  send replaces it or × is tapped.
- **FAILED** — magenta, never a fake green: `NOT DELIVERED — {reason}`, the
  lane's own reason (the agent's finish error verbatim, e.g. "disk full"; for
  a device-lane hash failure, "the other side's copy didn't check out"; for a
  connection that closes pre-confirmation, its own string). Also pins.

**The show:** on the flip to DELIVERED, one light pulse travels along the Line
beam (`#line-wire.beam-pulse`, ~700 ms) and the drop ring plays a single bright
pulse (`#drop-ring.pulse-once` — NOT the unfold; that stays reserved for code
creation). `prefers-reduced-motion`: JS refuses to add the pulse classes and
the CSS media query kills the animations anyway — the words still flip.

**Tap the bar → opens History** (the receipt is the door to the log).
**× dismisses the pinned receipt only** — the History entry stays; dismissing
never deletes the log. A language switch re-renders a pinned receipt in the
new words. Text-push flips the bar too: the agent's `landed` answer is its
delivery proof, so it goes straight to DELIVERED (no SENDING — a push has no
chunks, and no progress is ever faked).

## What counts as delivered (honesty law)

- **Computer lane:** only the agent's `/passa/finish` success response —
  `passaSend` returns ok only when finish answers `{landed}` (the agent
  hash-checks the assembled bytes first). Nothing else flips the bar.
- **Device lane — ACK PROTOCOL NOTE: the verified-ack ALREADY EXISTED in the
  v1 protocol; nothing was added.** After its SHA-256 check, the receiver's
  `ReceiveSession` sends `{t:"result", id, ok}` back over the data channel —
  on pass AND on fail — and `SendSession` surfaces it as `hooks.onResult`.
  v1.2's `deliveryHooksFor()` (the one wiring used by `createCode` and by the
  suite) consumes that hook: bytes-done with acks outstanding → WAITING; all
  acks ok → DELIVERED; any ack `ok:false` → NOT DELIVERED. A lane-skipped item
  (e.g. >200 MB to an iPhone) never counts as delivered and never blocks the
  others.

## Suite (~/workspace/passa-v12-test/test-passa.mjs)

55 checks = all 46 migrated v1.1 checks + 9 new (DB0 source · DB2 computer
finish→DELIVERED with wording/time/pulse · DB3 real chunk % — hook sequence
[29,57,86,100] for a 3.5 MiB file AND the bar's painted SENDING sequence
[0,29,57,86,100] captured by MutationObserver · DB4 finish failure→NOT
DELIVERED with the agent's reason, pinned, magenta · DB5 device lane gated-ack:
bar sits in WAITING, flips DELIVERED only on release of the receiver's
`{t:"result"}` · DB6 receiver hash-fail→NOT DELIVERED · DB7 receipt pins across
a panel open/close + stage fold cycle, tap opens History, × dismisses while the
log keeps the send · DB8 reduced motion: words flip, zero pulse classes · DB9
bar visible in SENDING + DELIVERED at 12 widths × 2 fold states: fits, never
overlaps ring or pills). EN/ES/PT parity (L1) covers the 8 new `db_*` keys ×3.

**Runs: 55/55 and 55/55 (two clean full passes).** Flakes, named honestly:
one earlier 54/55 where DB5's fixture released the gated ack before the
receiver had produced it (fixture race — the gate then honestly held the late
ack; fixture fixed to wait for the ack to exist before releasing); one 54/55
where the migrated N2 geometry check caught the stage's .35 s shrink
mid-transition at 717 px under heavy CPU throttling (passed in the other three
completed runs); one run aborted when the headless browser itself died at a
viewport step (infrastructure, no checks recorded). No check was weakened.

## Version bumps

Service-worker cache `passa-v11` → `passa-v12`; asset refs `?v=passa11` →
`?v=passa12` (index.html ×5, sw.js shell ×3). Manifest and icons unchanged
from v1.1.

## MD5s (final tree)

- index.html `5c58f9e7fb87eb94b7b861f122b8df0f`
- app.js `9785708df9302d8496eb630775c4c3a4`
- styles.css `f6316e8a849505ba24a446382ce80e04`
- sw.js `57533a9abe8d35dcea419cda6840ebcc`
- manifest.json `176c29e05c5463a56da0800d63b665a8` (unchanged from v1.1)
- icon-192.png `1bc76e581e2798995434c2f464c7e6c7` · icon-512.png `7300d4847b9360ec4cb46981d2fa3282` · apple-touch-icon.png `448450e5c4c8cab1e740d9843f9a597a` (unchanged from v1.1)
- peerjs.min.js / qrcode.min.js unchanged from v1.

## Honest limits

- The bar reflects the most recent send activity. Two sends running at once
  (possible only by stacking UI actions) share the one bar — the newest
  `begin` owns the display; each lane still logs its own History entries.
- A receipt dismissed during the device lane's WAITING window stays
  dismissed for that send (× only exists on terminal receipts, so this can
  only happen via a newer send replacing the bar — the ack still lands in
  History via the session's own send entry).
- The SEND panel's older status line still says "Done — everything arrived
  and checked." when a device send's bytes finish (v1 wording, untouched);
  the bar is the delivery receipt and is the surface that distinguishes
  sent from confirmed.
- The delivered time is the sender device's local clock, rendered at the
  flip — it is a receipt timestamp, not a synchronized one.
- Deploy = replace the repo files with this tree (same repo/link); the
  service-worker cache name bumps itself to passa-v12 on install.
