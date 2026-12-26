# PASSA! v1.4 "ONE-TAP SEND + ORIGINAL, PIXEL FOR PIXEL" — deploy notes

Two Rodrigo orders in one build. (A) His steps, made law (15:26):
**1)** tap ADD, pick a photo/video/file → it hangs. **2)** tap THE
RING — the middle button. **3)** it flies to the remembered
destination and the bar says DELIVERED. (B) His full-quality order
via Crazy Ideas (15:49): **original, pixel for pixel** — the
receipt must prove it. Also carried in this build: the SIDE-FOLD
law for PASSA!'s panels (side drawer, ordered for all apps in the
One Room 2026-12-26) and batch-as-files SEND ALL.

Base: v1.3 CLEAN (LIVE; app.js e6654570… · index.html 2a3851f5… ·
styles.css 0e8a2420… · sw.js f05e93d7…). $0. BUILT-NOT-PROVEN
until his phone. EBai deploys to the same repo → same link
(rodkeratin.github.io/passa/).

Suite: **73/73, two consecutive clean full runs** (60 migrated +
13 new: BA0, RING1, OT1, OT2, BX1, BX2, RC1, RC2, RC3, BA1, BA2,
BA3, PR1). No check was weakened; three checks were re-aimed at
v1.4's intended behavior (named below).

## PART A — ONE-TAP SEND

**The ring is the send button.** Its core words are state
(`renderRing()`, repainted whenever the Line, the lane, or the
language changes):

| State | Core words | Tap does |
|---|---|---|
| Nothing hanging | DROP IT HERE · OR CREATE A CODE | Opens SEND (as before) |
| Hanging + destination remembered | **TAP TO SEND** · **→ MY COMPUTER** / **→ LAST DEVICE** | Sends the most recently hung item |
| Hanging, no destination | DROP IT HERE · OR CREATE A CODE | Opens SEND (the code flow) |

**The remembered destination** (`currentDestination()`): the
computer lane if one is saved on this device; else the last
device paired this session. A pairing is remembered the moment a
receiver accepts (the code flow's `accepted` state) and lives
while the sender page lives **and its link stays open** — the
link carries a liveness flag (`peerLink.dead` / mock `closed`,
read via `isOpen()`); a dead link forgets the destination and the
ring honestly reverts. Killing the code (`stopSend`) forgets it
too. Repeat sends reuse the live link: `SendSession.attachOpen()`
announces the manifest on an already-open link (the open event
never refires), and the receiver's consent gate still applies
per send — the receiver taps RECEIVE, the sender never taps a
code again (proven by OT2: second send flies with
`sendUI.session === null` and the code panel never shown).

The ring sends `S.items[0]` — the Line is newest-first, so that
is the most recently hung item. The SEND panel keeps per-item
send for everything else. Voice **"send this"** now calls the
same `oneTapSend()` — same destination rule, no panel detour.
If a panel send is mid-flight on the link, a ring tap opens SEND
instead of fighting over the link (busy guard).

**His three steps** are now the How-it-works steps, big and
simple (`.how-steps`, 1.08rem/700), EN/ES/PT (`how_step_1..3`):
"1 — Tap ADD. Pick a photo, a video, a file. It hangs on the
Line." / "2 — Tap the ring in the middle." / "3 — It flies to
your computer, or to the other device. The bar says DELIVERED."

## PART B — ORIGINAL, PIXEL FOR PIXEL

### The audit (both lanes, picker → shelf → chunks → wire → landing)

Grepped and read the whole travel path. **There is no canvas, no
`createImageBitmap`, no `toDataURL`/`toBlob`, no `drawImage`, no
quality parameter anywhere in app.js** (the only "encode" hits
are `TextEncoder` for hashing text and `encodeURIComponent` for
URLs). Step by step:

- **Picker → shelf:** `addFile()` stores the picker's own `File`
  object as `rec.blob` in IndexedDB, untouched. (The 64 KB
  `_peek` for the secrets check is a read-only `slice().text()`
  on a copy — the stored blob is never written back.)
- **Display:** thumbnails are `URL.createObjectURL(it.blob)` —
  display only; nothing ever reads a thumbnail back into a send.
- **Agent lane:** `passaSend()` hashes the file, then posts
  `itemBlob(item).slice(...)` — raw byte ranges of the original
  blob — as 1 MiB chunks; `itemFile()` only re-wraps the same
  bytes in a `File` (name/mime), it does not transform them.
- **Device lane:** `SendSession` sends `blob.slice(...).arrayBuffer()`
  chunks raw over the data channel; `ReceiveSession` reassembles
  `new Blob(parts)` and SHA-256-verifies before hanging.
- **Outbox (computer → phone):** the fetched blob is wrapped in
  a `File` as-is.
- **Nothing needed removing** — the travel path was already
  byte-clean; v1.4's work was proving it and making the receipt
  say so.

### Proof — byte-exact fixtures (BX1 + BX2, both runs)

Three fixtures through BOTH mock lanes — 150,000 random bytes, a
real PNG, a fake-HEIC header file (ftyp/heic box + patterned
tail) — each chosen so any transcode would break the hash:
SHA-256 in == SHA-256 out and byte counts equal, on the agent
lane (sender hash vs the mock agent's landed bytes, compared in
Node) and on the device lane (sender hash vs the receiver-hung
blob + the receiver's verified-ack `true`). Device-lane hashes
from run 1 (fixtures are re-randomized each run):

- dev-random.bin (120,000 B): `77edcaca868c199b32ce41fee56e1dc20476f8c54035af86ec9430fe29b38314` in == out
- dev-real.png (95 B): `3eb10792d1f0c7e07e7248273540f1952d9a5a2996f4b5df70ab026cd9f05517` in == out
- dev-fake.heic (4,200 B): `e979ccc1a32fa02a8bbba8c14e77617fa7ad253bb80a905c098ea1b5f32b583d` in == out

### The receipt proves it

The DELIVERED bar gains a second slim line (`#db-sub`), shown
**only** on a delivered receipt:

- Hash verified → **"ORIGINAL — arrived identical, pixel for
  pixel"** (EN/ES/PT). Device lane: the receiver's verified-ack
  carries the verdict. Agent lane: `/passa/finish` success is the
  agent's hash check (it holds the sha256 from `prepare`;
  `passaSend` returns ok only on a landed finish, and now logs
  its History entry with the mark).
- A lane that cannot check → **"Arrived — original quality not
  verified"**. The one such lane is the clipboard **text-push**
  (no hash exists in that protocol): RC2 proves it flips
  DELIVERED with `verified: false` and the honest line — it does
  not borrow the ORIGINAL claim.
- Hash mismatch → NOT DELIVERED, and the ORIGINAL line never
  renders (RC3: sub-line empty + hidden).
- **History carries the same mark:** send entries logged with
  `mark: "original"` render "· ORIGINAL ✓" — agent-lane sends
  (inside `passaSend`) and every batch file (below).

### The promise line

Inside the SEND panel only (Clean Screen law — PR1 asserts its
absence from the stage in all three languages): **"Sent as a
file. Every pixel arrives."** EN/ES/PT (`send_promise`).

### Batch-as-files — SEND ALL

A SEND ALL button in the SEND panel sends **every hanging item
as its own file** at original quality — no album shortcut, no
merging, no recompression. Lane = the destination rule
(computer → remembered device → code flow with everything
pre-picked and batch mode armed). The bar follows the batch:
`SENDING · {i} of {n} · {name} · {pct}%` → **`DELIVERED ✓ {n}
files — all original · {time}`** plus the ORIGINAL sub-line.
Each verified file gets its **own** History story with the
ORIGINAL mark (the device session's joined log is suppressed in
batch mode so stories are per-file, never doubled). A failure
mid-batch flips the bar to NOT DELIVERED with the lane's reason;
files already landed keep their stories.

## SIDE-FOLD — the panels are a drawer now

`openBar()` **moves** the bar's body node into `#drawer` (fixed,
right edge, `min(430px, 94vw)`, slide-in .28s, ✕ in its head with
the bar's name as the drawer title); `closeBars()` parks the body
back inside its bar. One drawer at a time; the bars remain the
slim resting strips under the stage; **the stage is never
shrunk, moved, or covered by a band again** — every `body.bar-open`
CSS rule (stage shrink, ring shrink, thumb shrink, status shrink)
is deleted. ✕ closes, tapping the stage closes (the stage's
tap-to-fold handler now excludes the ring), Escape closes.
G1/N2 were rewritten from fold geometry to drawer geometry
(right edge settled, stage height identical open vs closed at
320×568 / 390×844 / 717×846, bodies parked back on close).

## Migrated-check adaptations (named, none weakened)

- **G1 / N2** — rewritten for the drawer (above); the old
  "stage shrinks, panel below stage" assertions contradict the
  SIDE-FOLD order by design.
- **CL1** — the "moved into How" list now names his three steps
  instead of retired beats 2–3 (the beats' strings remain in the
  tables, parity intact; beat 1 still stands alone on the stage).
- **CL5** — DELIVERED receipts may stand two lines tall (the
  ORIGINAL sub-line, ≤68px); sending/waiting keep the strict
  one-line ≤46px, and the fact span must still show in full in
  every state.

## Flakes, named honestly

- **CL2** flaked once (run 1): the fixed 150 ms sample raced the
  async clear under load. The check now polls for the settled
  state; the behavior proven is unchanged.
- **BA2** failed runs 1–3 on a **test-side stale receipt**: the
  previous test's DELIVERED receipt stays pinned by design, so
  the wait matched the old flip and sampled mid-flight. The app
  was proven correct by an isolated probe; the check now
  dismisses the old receipt and waits for this batch's own
  `batch.done === 3`. Runs 4–5: 73/73 clean, twice in a row.
- **G1/N2** initially measured the drawer's edge mid-slide
  (transform in flight); they now poll for the settled edge —
  the same settled-geometry philosophy the v1.3 fold checks used.

## Honest limits

- **The picker caveat (the standing one, confirmed by the
  audit):** PASSA! can only guarantee the file it RECEIVES. If a
  phone's own photo picker converts a photo before handing it
  over (some iOS picker paths hand a JPEG where the library
  holds HEIC), that happens before PASSA! ever sees a byte. The
  Files-app route hands the true original. This is stated here
  and in the report — **nowhere on the stage**, per the Clean
  Screen law.
- The pairing memory is session-only by design: reload the page
  and the device destination is forgotten (the computer lane,
  saved on-device, survives). One receiver per code, sender page
  open — the v1 limits stand.
- A batch's per-file stories are written for verified arrivals;
  a file the other side refuses is storied on the receiver's
  side ("Refused — arrived changed") and on the bar, not as a
  sender-side send entry — a refused file was never "sent".

## Files (final tree)

- index.html `8f44ed28d068500e3a6f99785333e570`
- app.js `6a2cc1921b1d38c54fe919c223447b20`
- styles.css `6a98d9517fbfb9ee0204ebbbf5f2d12d`
- sw.js `3dbace372edcce1ad29a59aa454ad5e7` (cache `passa-v14`, assets `?v=passa14`)
- manifest.json + icons + vendored libs unchanged from v1.3.

Staged: ~/workspace/passa-v14-git/ · suite ~/workspace/passa-v14-test/test-passa.mjs.
v1.3 tree (~/workspace/passa-v13-git/) untouched = the rollback.
