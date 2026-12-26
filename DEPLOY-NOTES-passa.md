# PASSA! — share files by voice.

**STAGED ONLY — NOT DEPLOYED.** Desk build, 2026-12-26, $0 spent.
EZBot untouched; this is a NEW standalone app in its own tree.

**Deploy target (EBai deploys):** repo `rodkeratin/passa` →
https://rodkeratin.github.io/passa/

Staged tree: `~/workspace/passa-app-git/` · Suite:
`~/workspace/passa-app-test/test-passa.mjs`

## MD5s

| file | MD5 |
|---|---|
| index.html | `bfd837f0e5c5cfd8a41cf3698865c2cd` |
| app.js | `e9b9895c8c2646bee78128ecfef29f57` |
| styles.css | `839ff485b4dae65fd068518df8f5f9a6` |
| sw.js | `b5fa847e53b2fba1295c5c33ecd22a6a` |
| manifest.json | `54d4c8d3429711ba65097ba50cc07b34` |
| peerjs.min.js (vendored, MIT) | `a1470acbb66175bd975c7568c5b4b804` |
| qrcode.min.js (vendored, MIT) | `517b55d3688ce9ef1085a3d9632bcb97` |
| icon-192.png | `0cdf0e6adc35b7e261faee565607650d` |
| icon-512.png | `53f8620d53e55250afe9f78dc235e0d8` |
| apple-touch-icon.png | `d4cb7eff55cba0ca4e955468a56cc693` |

## Suite — 40/40, two consecutive full runs, zero flakes

`node ~/workspace/passa-app-test/test-passa.mjs` — Playwright
(Chromium headless shell) against a local static server + a
mock PASSA agent implementing the real protocol. Coverage:
branding/manifest/icons/SW source law (10) · EN/ES/PT parity ·
3-beat empty state · quarantine: 12 secret texts + 3
secret-named/content files hang NOTHING and land sealed, 6
innocent texts + 3 innocent files hang normally · SHA-256
dedupe (text + file) · readout excludes held (counted only as
"N held, sealed") · clear empties the shelf, Held untouched,
history written · hang-anyway + discard · IndexedDB
persistence across reload · fold geometry (one bar open at a
time, open bar never covers the stage) · fit matrix 12 widths
(320–1280) × stage + every bar open · voice routing fixtures
EN/ES/PT incl. clear-requires-confirm and send-this · spoken
YES executes a clear · PASSA door vs mock agent
(prepare/chunk/finish byte-exact, offset resume starting at
the agent-reported 500000, honest hash-mismatch failure at
finish, text push, outbox list + fetch hangs on the Line, bad
token = honest failure) · SEND: 6-digit code format, QR URL
carries the code, landing parses `?code=` and `#code=` · lane
selection (>200 MB → iPhone: agent lane or refused; else
direct) · SEND state machine over a mock transport (consent
gate: manifest only before RECEIVE — zero bytes, zero starts;
after RECEIVE: chunked transfer, SHA-256 match, items hang on
the receiver's Line; tampered byte → item refused, not on the
Line, history says so) · zero page errors.

First run was 36/40: one real bug — a JSON file carrying
`"api_key": "…"` slipped the quarantine because the assignment
pattern didn't allow the quote between key and colon. Pattern
fixed (optional quote either side of `:`/`=`); the four
failures were all that one cascade. Re-runs: 40/40 ×2.

## What a tester can do

ONE HOME: one stage (the Line), two hero bars over it — SEND
and THE HANGER — one tap apart, never two apps. Below them:
History · Held · Connect a computer · How PASSA! works, all
folded by default, one open at a time, never covering the
stage. Day/night, EN/ES/PT everywhere, voice in all three.

THE HANGER (the Line): the stage IS the line — items hang
from a visible wire, newest first. Feed it by hand: ADD PHOTO
· ADD FILE · ADD TEXT pills, paste anywhere on the stage
(clipboard text/image hangs), drag-and-drop on desktop.
Images, files and texts persist in IndexedDB across reloads.
Duplicates collapse by SHA-256 ("already on the line").
Tap an item: Share out (Web Share with the file where the
browser allows, else download), Copy, Send to computer,
Text-push (text items), Remove. CLEAR THE LINE empties the
shelf behind one confirm — a spoken YES inside the confirm
executes; NO or silence cancels.

SECRETS QUARANTINE: anything whose text, filename or (for
text-like files) content matches the secret family — sk-…,
ghp_/gho_/github_pat_…, AKIA…, xox[bap]-…, AIza…, PEM private
keys, JWT shapes, `api_key=`/`password=`/`token=`-style
assignments (quotes either side), secret-looking filenames
(id_rsa, *.pem, credentials, .env), and ≥32-char high-entropy
runs (3+ character classes, entropy ≥ 4.3 — plain hex hashes
stay innocent) — never hangs. It lands in Held as a SEALED
card (kind + time only, no content ever rendered), with
Hang-it-anyway (explicit tap) and Discard. Held items are
excluded from share-out and from "what's hanging?" readouts
(counted only as "N held, sealed").

SEND (device to device): pick items from the Hanger and/or
fresh files → CREATE A CODE → big 6-digit code + a QR encoding
the PASSA! URL carrying the code + the offered list. The
receiving phone's ordinary camera opens the QR; the app
auto-joins from the URL (no in-app scanner in v1), sees the
offered items (names, sizes), taps RECEIVE, and the transfer
runs — chunked, progress on both screens, SHA-256 verified at
the receiver before anything lands; verified items hang on
the receiver's Hanger automatically, with a History entry.
Nothing moves before consent. Voice: "send this" opens SEND
with the newest Hanger item preselected (plus the original
three: share this / what's hanging? / clear the line).
The lane line says "Direct — device to device"; if the direct
connection can't be established the panel says so in words
and offers the same-Wi-Fi hint and, when a computer lane is
saved, VIA YOUR COMPUTER (the PASSA door below as relay).

THE PASSA DOOR (folded bar "Connect a computer"): the real
PASSA! protocol against a Watch agent — address + session
token, stored on this device only, presence shown, never the
value. Sends mirror the proven ux64 client exactly:
POST /passa/prepare {name, size, sha256, mime, lang} →
1 MiB chunks from the agent-reported offset (409's true
offset adopted, 3 attempts) → POST /passa/finish; text items
can TEXT-PUSH to the computer's clipboard; GET
/passa/outbox lists what the computer offers back — one tap
downloads it AND hangs it on the Line. No agent connected:
one plain sentence says the Line works fully without a
computer. A failed send says it failed.

FREEMIUM SHAPE: personal use free forever — transfer, the
Line, voice, history; NO account, NO ads, NO caps, and the
first send / voice / clear-all are never paywalled. Pro
($12/mo, work use) exists ONLY as one greyed, clearly-locked
row inside "How PASSA! works", named as future. No payment
code, no pricing page, nothing charges.

PWA: manifest (PASSA!, standalone, PASSA palette) + generated
portal-arrow icons (192/512 + apple-touch-icon 180, drawn from
the app's own motif, no external assets). The service worker
precaches the app shell (incl. the vendored libraries) for
offline open and follows the house SW law: it returns early
for anything not same-origin (agent traffic is never
intercepted), documents network-first, static assets
cache-first with exact URL match. (One deliberate exception,
documents only: the navigation fallback matches the cached
index ignoring the query string, so a scanned `?code=` link
still opens the shell offline; no data response is ever
matched that way.)

## The honest boundaries

- **No delete-originals.** A web app cannot delete files from
  a device. PASSA! has NO such action and fakes none: clearing
  the Line removes PASSA!'s copies only. Stated in-app
  (How-it-works line 3 and the clear confirm itself).
- **Feeding is by hand.** Phones don't let a web page reach
  into the photo library by itself — pickers, paste and the
  typed box are the only doors, on every phone, native shelves
  included. Stated in-app (How-it-works line 2).
- **Transport truth (SEND).** File bytes flow peer-to-peer
  over WebRTC data channels (DTLS-encrypted). Only the first
  hello — signaling — passes through the free public PeerJS
  broker; your files never touch it. The code lives while the
  sender's page stays open: closing that page kills the code.
  **One receiver per code in v1.** Hard NAT can defeat the
  direct lane; the app says so and offers fallbacks instead of
  failing silently. A file over ~200 MB heading to an iPhone
  browser is refused on the direct lane, in words, with the
  computer lane offered when available.
- **No background AirDrop-style discovery.** A web app cannot
  discover nearby devices in the background; the code/QR is
  the bridge. On Rodrigo's own devices, the computer lane
  (PASSA door) gives the near-zero-setup feel instead.
- **The PASSA door needs the agent.** Without a Watch agent
  running at the saved address, sends honestly fail; the Line
  and SEND sides are unaffected.
- **Voice** rides the browser's own recognition where offered
  (webkitSpeechRecognition); every command also works by tap.
  Recognition audio is the browser vendor's lane, as in EZBot.
- PeerJS broker + STUN are the free public defaults; if the
  broker is down, SEND can't signal — the Hanger and the
  computer lane still work.

## Fold-ins applied (2026-12-26)

1. NAME = PASSA! (hunt fold): title/branding PASSA!
   everywhere, subtitle exactly "share files by voice.";
   staged paths renamed (passa-app-git / passa-app-test /
   DEPLOY-NOTES-passa.md). The rename is TOTAL — suite check
   B2 verifies no "Share" app branding remains (the word
   survives only as a verb: "share files by voice.", the
   "Share out" action).
2. Freemium funnel: free-first as above; Pro = one locked
   greyed row in How-it-works; suite B7 verifies no payment
   machinery exists.
3. PWA first: manifest + generated icons + offline app
   shell; How-it-works carries the iOS Add-to-Home-Screen
   line (check B8).
4. Differentiator lead: the triple as one slim chip line
   under the header ("Sends in seconds · It stays on the
   Line · Just say it", ×3 languages); the empty Line IS the
   demo — three beats (hang one thing → connect or share out
   → done) with the ADD pills live, no tutorial screens
   (checks B8/F1).
5. Deploy target: repo rodkeratin/passa →
   https://rodkeratin.github.io/passa/ (named here; EBai
   deploys).
6. TWO IN ONE (14:21 fold): SEND side as above — hero bars
   SEND + HANGER over the one stage; WebRTC via VENDORED
   PeerJS (local file, no runtime CDN); receiver consent
   gate; SHA-256 verify before landing; lane honesty +
   ~200 MB iPhone rule; voice "send this". Suite S1–S5.
