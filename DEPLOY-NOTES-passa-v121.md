# PASSA! v1.2.1 — the receipt never loses its facts

Surgical fix on v1.2 (the Delivery Bar build). One defect, caught by
EBai reading the live DELIVERED-state photo at 390×844: the bar's line
was a single string —

  DELIVERED ✓ family-photo.jpg — on your computer · 3:20 PM

— painted into one nowrap span, so at phone width it truncated to
"…— on y…", cutting the DESTINATION and the TIME: the two facts a
delivery receipt exists to prove.

## The fix

The bar's text is now two spans inside #db-text:

- **#db-name** — "DELIVERED ✓ {name}" (and the SENDING / SENT /
  NOT DELIVERED heads). The ONLY truncating element: flex-shrink with
  min-width 0 + ellipsis. A long filename gives up its tail so the
  facts survive.
- **#db-fact** — " — on your computer · {time}" /
  " — reached the other device · {time}" / " · {pct}%" /
  " · WAITING FOR THE OTHER SIDE TO CONFIRM" / " — {reason}".
  It NEVER truncates. If name + fact cannot share one line at a
  narrow width, the fact wraps (words intact) and the bar grows
  taller — most visibly for FAILED, whose reason may take a second
  line, exactly as specified; at 320px the long WAITING sentence and
  the device-lane destination wrap for the same reason. Nothing is
  ever cut.

Strings: the five combined db_* templates were split into
db_*_name / db_*_fact pairs in EN, ES and PT (9 keys: sending,
waiting, delivered head + fact_pc + fact_dev, failed head + fact).
The fact strings carry their own leading separators (" — " / " · "),
so the two spans concatenate to exactly the v1.2 wording, and
Delivery.state().text is unchanged for every consumer. EN/ES/PT key
parity (suite L1) covers the split keys.

## Touched

- index.html — #db-text now holds #db-name + #db-fact spans;
  asset refs ?v=passa12 → ?v=passa121.
- app.js — split db_* strings ×3 languages; Delivery.render() paints
  the two spans (all call sites, incl. the language-switch re-render,
  go through render()).
- styles.css — #db-text becomes the flex row (baseline, min-width 0);
  #db-name truncates; #db-fact wraps-instead-of-cutting. Delivered /
  failed colors still land via #db-text inheritance.
- sw.js — CACHE passa-v12 → passa-v121; shell refs bumped.

Nothing else moved: lanes, protocol, honesty rules, pulse, fold
geometry, icons — all v1.2, untouched.

## Suite

passa-v121-test (migrated 55 + DB10): DB10 drives the bar through
SENDING (0% and 57%), WAITING, DELIVERED (computer + device lanes)
and FAILED with the long filename
"family-photo-from-the-reunion-2026-final-version.jpg" at 320px and
390px, asserting the fact span's full text is present and
scrollWidth ≤ clientWidth in every state, and that the name span is
the element truncating in both delivered lanes.
