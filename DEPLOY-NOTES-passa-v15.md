# PASSA! v1.5 "BOTTOM SHEETS" — deploy notes

**Status: BUILT, suite-proven 83/83 ×2 consecutive clean runs. BUILT-NOT-PROVEN until Rodrigo's phone. EBai deploys.**
Base: v1.4 LIVE (MD5s verified before staging: index `8f44ed28…` · app.js `6a2cc192…` · styles `6a98d951…` · sw `3dbace37…` — all matched).
Staged: `~/workspace/passa-v15-git/` · suite `~/workspace/passa-v15-test/test-passa.mjs`. $0. Rollback = v1.4 files, untouched.

## Why
Rodrigo's law change (House 3D room, 2026-12-26 16:33, ALL builds): his phone photo showed the v1.4 side drawer eating ~55% of the screen. *"Make the tabs in the bottom. Don't put in the side. Everything that has like that — recreate it. Everything."* v1.5 is that law applied to PASSA!: **no side drawers, tabs at the bottom, panels as bottom sheets.**

## What changed, file by file

### index.html (`passa14` → `passa15` asset versions)
- **Deleted:** the `#bars` section (five folded bar strips) and the `#drawer` aside — gone from the file entirely.
- **Added `#panel-park`** (hidden): the five panel bodies (SEND · HISTORY · HELD · CONNECT · HOW) park here. The bodies were moved **byte-identical** (verified by re-extraction after the rebuild) — every control, id and flow inside them is untouched.
- **Added `#tabbar`**: one floating glass bar, five tabs (inline SVG icon + one-word label span `data-t="tab_*"`; the HELD count and computer-lane dot survive as `.tab-badge` spans keeping their original ids `held-count` / `lane-state`).
- **Added `#grab-handle`**: the slim pill that never leaves the bottom edge.
- **Added `#bsheet`**: grab strip + head (full panel title + ✕) + `#bsheet-body` slot.

### app.js
- The drawer machinery (`drawerBar`, `drawer-open`, `$("drawer")`…) is **removed**. `openBar/closeBars/toggleBar` now drive the sheet: the open panel's body node MOVES into `#bsheet-body`; closing parks it back in `#panel-park`; one sheet at a time; tab `.on` state follows.
- **Auto-hide**: `pokeBar()` shows the bar and arms a 4000 ms timer; `hideBar()` hides it only when `barSuppressed()` is false. Suppressed while: a sheet is open · the delivery bar is in **sending/waiting** · a stage INPUT/TEXTAREA holds focus (keyboard up) · voice listening is **fresh** (<20 s — see Fixes). Any stage/bar touch (`pointerdown`) and the grab handle reset the timer.
- **Swipe-down**: pointer drag >48 px down on the sheet's grab strip or head closes it. ✕ and stage-tap closes kept from v1.4; Escape kept.
- **Receipt rule (syncSheetCap)**: while the delivery bar is visible in ANY state, the sheet's max-height is **measured in JS** — `min(50dvh, viewport − receipt.bottom − 8px)` — so the sheet can never reach the receipt, at any size, whatever the Line holds. Re-synced on every Delivery render, on open, and on window resize.
- **One-word tab strings** `tab_*` × EN/ES/PT with full parity (send ENVIAR…): EN SEND·HISTORY·HELD·COMPUTER·HOW / ES ENVIAR·HISTORIAL·RETENIDO·COMPUTADORA·CÓMO / PT ENVIAR·HISTÓRICO·RETIDO·COMPUTADOR·COMO. Full panel names (`bar_*_name`) live on as the sheet titles, re-titled live on language switch.
- **Test hooks**: `window.__passa.sheet` {open, el, title, bodyHas, parked} + `window.__passa.tabbar` {el, hidden, poke, hideNow, show, suppressed, idleMs, handle}.

### styles.css
- Removed: `#bars`, `.bar`, `.bar-head`, `.bar-count`, `#drawer` and its keyframes.
- `#tabbar`: fixed, centered, floating glass (`backdrop-filter: blur(14px) saturate(1.35)` + translucent gradient, day theme variant), radius 20px, **resting height 41px** (measured, all widths). `.bar-hidden` slides it down + fades; under `prefers-reduced-motion` the transform is pinned — **fade only**.
- `#grab-handle`: 76×14px pill, always at the bottom edge (z above the bar), holo grip line.
- `#bsheet`: fixed bottom sheet, glass (`blur(16px)`), radius 22px top, `max-height: 58dvh`, slide-up-in animation (off under reduced motion); `.with-receipt` class marks the receipt state (the px cap itself is set inline by `syncSheetCap`).
- Stage bottom padding 4.4rem → 5.9rem so the pills/mic chip never sit under the fixed bar + handle zone.

### sw.js
Cache `passa-v14` → `passa-v15`; shell URLs `?v=passa15`. House SW law unchanged.

## Geometry (measured headless, settled state)
| viewport | tab bar | handle | sheet: send / history / held / connect / how | with receipt (how) |
|---|---|---|---|---|
| 320×568 | 41px | 14px | 58% / 24% / 31% / 58% / 58% (329px cap) | 42% (236px), receipt gap 9px |
| 390×844 | 41px | 14px | 52% / 16% / 21% / 58% / 58% (490px cap) | 50% (422px), gap 114px |
| 717×846 | 41px | 14px | 41% / 16% / 18% / 57% / 58% (491px cap) | 50% (423px), gap 115px |

Short panels size to their content; tall panels stop at the 58dvh cap with the stage visible above (sheet top ≥40% of viewport height, asserted). Fit matrix: 12 widths × every sheet open — no side-scroll, controls reachable (G2).

## Receipt-vs-sheet behaviour (chosen)
**The receipt always wins the top band.** The delivery bar lives in the stage's top band and is never moved, hidden or re-styled. While it shows — pinned DELIVERED/FAILED or a send in flight — an opening sheet is capped to the measured space below it (never more than 50dvh, with 8px of air). Proven as BS9 at 320×568 / 390×844 / 717×846 in both DELIVERED and SENDING states: capped, no overlap, receipt visible.

## Suite — 83 checks (73 migrated + 10 new BS), 83/83 ×2 consecutive
- Migrated: G1/N2 rewritten from drawer geometry to sheet geometry (bottom edge, ≤60% cap, stage visible above + unmoved, one-open, ✕ / stage-tap / **swipe-down** closes); G2 fit matrix now opens every sheet; N1/CL1/CL4 restated for the tab bar (bar ≤44px — measured 41px; handle ≤14px); B9 restated (tab bar + sheet present, drawer/bars absent); RING1/DB7/DB9 panel calls unchanged (same `openBar` contract).
- New BS1–BS10: no side-entry element (DOM+CSS+JS token audit) · tab-driven open/swap/toggle + full-name titles · auto-hide fires after idle, handle stays · never during sending/waiting, resumes after · never with a sheet open · recall by handle + stage touch · one-word labels ×3 languages with parity · keyboard suppression (+ voice guard in source) · the receipt rule · reduced-motion fade-only.
- **Fixes found by the suite (real app changes, not test changes):**
  1. *Hung voice recognition pinned the bar forever* (probe-proven in headless Chrome: a recog that never ends kept suppression on indefinitely). Fix: `startListening` stamps `recog._startedAt`; suppression counts voice as active only while fresh (<20 s). A hung recog is not a conversation.
  2. *Fixed 50dvh receipt cap overlapped the receipt by 4px at 320×568* (BS9). Fix: the measured cap above.
  3. *Tab bar 46px* > the law's ≤44px target (CL4). Fix: tab min-height 36→33px, bar padding trimmed → **41px**.
- **Named flakes (assertions never weakened):** S4 failed run 1 on its fixed 900 ms sample racing the receiver under load (sender done, receiver events not yet landed) — converted to the settle-poll pattern this suite already uses elsewhere (poll sender-done + both events, ≤5 s); assertions identical. BS10 failed run 1 on the recog defect (fix 1 above) and run 2 on a test-side ordering bug (it re-poked the bar before reading the hidden state) — corrected in the test.
- Run history: 80/83 → 80/83 (different failures, all diagnosed) → **83/83 → 83/83**.

## Honest limits
- BUILT-NOT-PROVEN until Rodrigo's phone: backdrop-blur glass, the swipe feel, and Safari's handling of the fixed bar/handle are headless-verified only in Chromium.
- Voice-active suppression is proven for the keyboard/send/sheet legs live; the voice leg itself is source-proven plus the freshness-cap probe (headless Chrome's recognition never ends, which is exactly the case the cap covers).
- The grab handle is 14px tall by the law's own spec (slim pill) — narrower than the 44px tap-target rule; its 76px width and the whole bottom edge zone (stage touch also recalls) are the compensation.
- Everything else in v1.4 is behaviour-identical: the ring + one-tap send, the delivery bar + ORIGINAL receipt, the Hanger, secrets quarantine, voice commands, both send lanes, SEND ALL.
