# PASSA! v1.6 "GLANCE" — deploy notes

**Status: BUILT + suite-proven 98/98 ×2 consecutive clean runs. NOT DEPLOYED — EBai deploys after verification.**
Base: v1.5 LIVE, all four MD5s verified before staging (index `b4674ce6…` · app.js `b065bda8…` · styles `d99554d1…` · sw `12561b85…`).
Staged: `~/workspace/passa-v16-git/` · Suite: `~/workspace/passa-v16-test/test-passa.mjs` (83 migrated v1.5 checks + 15 new GL checks).
Final MD5s — index `85c9f0df90ca893b034cf38824b12024` · app.js `fb93c06c272762d8b59eab3cc11faf45` · styles `18bfc9ad3e0d1eb1405994964b13c97d` · sw `9e1b05871a899b627d453da527f20be0` (cache `passa-v16`, `?v=passa16`). $0.

Research input: `~/workspace/research_notes/three-reels-combined-hunt-20261227/hunt1-glance-passa.md` (Adds 2, 4, 7, 8 — web halves) + `report.md` Hunt 1. PATTERN ONLY from rivals; all code is ours. No rival code, art, style names, or wording used.

## What landed

### 1. The status object + publishing
- ONE object, exactly `{ lineCount, newest: {name, kind, at} | null, lastDelivery: {state, name, at} | null, light, updatedAt }`, maintained by `refreshStatus()` and refreshed on:
  - every **Line change** — via a third wrap layer on `renderLine` (the choke point every hang/remove/clear/hang-anyway/discard/boot-reload already flows through);
  - every **delivery-state change** — via wrappers on `Delivery`'s public methods (`begin`, `beginBatch`, `waiting`, `delivered`, `batchDelivered`, `failed`, `dismiss`). `progress`/`batchProgress` are deliberately NOT triggers (not state changes; the object carries no pct). `lastDelivery` records the last non-hidden transition — dismissing a receipt does not erase the record.
- Persisted to localStorage (`passa_status`) on every refresh. `window.__passa.status()` returns a deep copy.
- **Publishing:** when the computer lane is connected, the object is POSTed as JSON to the agent's `/passa/status` route (same lane base + `?token=` as the PASSA door, via the existing `passaFetchJson`). Deduped on (lane base + body). A 404/error/dead host is swallowed silently — no user-facing error, no retry until the next change. The agent-side endpoint is being built in parallel; the app degrades silently until it exists (proven in-suite against both a recording mock route and a 404 mode).
- **status.json affordance:** the HOW sheet gains a note + a "Download status.json" button (EN/ES/PT) that downloads the CURRENT object as a file named exactly `status.json` (the Übersicht pattern).

### 2. Peeks
- `#peek`: a glass pill at the top-center of the stage (icon + ≤4 words + the file name; the name is the only truncating part). Fires on **transitions only**:
  - send-start (`Delivery.begin`/`beginBatch`) → "↑ Sending"
  - incoming arrival — a verified receive completing in `ReceiveSession._onData`, and a successful outbox fetch → "↓ On your Line"
  - delivered (`delivered`/`batchDelivered`) → "✓ Delivered"
  - failed → "! Not delivered" (magenta border/icon)
- ~2.5 s auto-dismiss (measured 2547 ms in-suite); a new peek replaces a showing one; tap dismisses early and opens History. Reduced motion: fade only (opacity transition, no slide — suite-asserted via computed style). The Delivery Bar's logic, render, and pulse are untouched — peeks are driven purely by wrapping its public methods, and `window.__passa.delivery` was re-pointed at the wrapped methods so every road in (app, hooks, suite) is heard exactly once.

### 3. One light, three meanings (web half)
- `#glance` in the slim header (between brand and top actions): a 9 px dot + at most 2 words ("Ready" / "Working" / "Needs you" — EN/ES/PT parity, word budgets suite-asserted).
- calm = slow breathe (4.6 s) · working = soft pulse (1.15 s) while the bar is sending/waiting · needs-you = **steady amber** (`#ffb02e`, no animation) while a consent request waits on this side or a delivery stands FAILED.
- The dot reads `statusObj.light` — one source of truth. Consent is derived live: a `ReceiveSession` in `offered` state with a live link (tracked at the `_onData` seam, cleared by `accept()`), or the joinCode session (`sendUI.recv`). Dismissing a FAILED receipt returns the light to calm while `lastDelivery` keeps the record.
- Fit guard: at ≤380 px wide the word hides and the dot alone speaks, so the slim header never overflows (suite fit matrix passes at all 12 widths).

### 4. Everything else
Behaviour-identical to v1.5: ring + one-tap send, delivery bar + ORIGINAL receipt, bottom sheets, auto-hide tab bar, secrets quarantine, voice, both lanes, SW house law (version bump only: cache `passa-v16`, shell `?v=passa16`). New strings ×11 in EN/ES/PT with full parity (migrated L1 parity check covers them).

## Suite: 98 checks, 98/98 in two consecutive full clean runs
- 83 migrated v1.5 checks, verbatim (only the ROOT path changed). Mock agent extended with a recording `/passa/status` route + a switchable 404 mode.
- 15 new GL checks: GL0 source · GL1 shape/persist/mirror · GL2 Line tracking · GL3 lastDelivery + light mapping incl. dismiss · GL4 header placement + word budgets ×3 languages · GL5 POST shape on a Line change · GL6a 404 swallowed · GL6b dead host swallowed · GL7 peek send-start/replace/auto-dismiss · GL8 peek failed + tap→History · GL9 arrival peek over the real mock transport · GL10 consent amber + accept clears · GL11 status.json download (real download event, filename + content) · GL12 12-width fit with a peek showing · GL13 reduced-motion fade-only.
- No flakes in either run; no assertion weakened anywhere.

## Honest limits (headless cannot prove)
- **Backdrop-blur glass** on the peek and its entrance feel on a real phone (Safari) — geometry and state are proven; the look is not.
- **Consent amber on peer disconnect:** the light re-derives on every status refresh; if a sender vanishes mid-consent with no other event, the amber clears at the next refresh (any hang/send/accept) rather than the instant of disconnect — the derivation itself requires a live link, so any refresh reads the truth.
- **The real agent's `/passa/status` route** is a parallel build; this half is proven against the contract (recording mock + 404 + dead host), not against the finished agent.
- The status object's `newest.name` for a text item is the Line's own truncated preview name — the same words the app itself displays; held/sealed items never enter the object (they are not on the Line).
