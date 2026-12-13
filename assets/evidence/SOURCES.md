# Evidence Plates — Sources & Provenance

Six raster assets (WebP, PIL + NumPy only, no SVG, no vector figures).
Every pictorial element is transformed from one of the four local source
photographs below; bone paper, grain, hatching, torn masks, diagram
strips, plate numbers and leader lines are original raster work.
Palette: bone paper, carbon black, restrained ultramarine, tiny
vermilion marks. Common treatment: oversized cover-crop, luminance
remap through a bone/carbon/ultramarine LUT, edge emphasis,
luminance-modulated engraving hatching/cross-hatching, subtle
halftone, photocopy grain/speckle, ragged torn masks with bleed
off at least one edge, mounted on generated bone paper.

## `honk.webp` (1400×1100) — Plate I

- **Source:** "Apple MacBook Pro (M3).jpg" — MacBook Pro with M3,
  closed lid on a marble counter. Author **Xkalponik**, own work.
- **License:** CC0 1.0 — http://creativecommons.org/publicdomain/zero/1.0/
- **File page:** https://commons.wikimedia.org/wiki/File:Apple_MacBook_Pro_(M3).jpg
- **Original file:** https://upload.wikimedia.org/wikipedia/commons/4/40/Apple_MacBook_Pro_%28M3%29.jpg
- **Representative vs. actual:** This is an **M3 MacBook Pro chassis,
  NOT the owner's M5 Pro unit.** Used only as a representative
  Apple-silicon chassis. The lid is closed in the source; no keyboard
  or screen is visible.
- **Transformation:** tight oversized crop on the lid's right
  corner/edge and slab seam (crop fractions x 0.42–0.845,
  y 0.325–0.552 of source) so the Apple logo is cropped out and is
  not the subject; engraving/photocopy treatment as above; small
  printed diagram inset ("EXT 4 TB — USB-C / WORKSTATION LINK") with
  leader line to the slab edge for the 4 TB external-workstation
  context. Plate bleeds off the left and bottom edges.

## `lando2.webp` (1400×1100) — Plate II

- **Source:** "Lenovo ThinkPad T490.jpg" — open ThinkPad T490 showing
  "Streetcar 504, at King St West & Portland" by Raysonho (CC0) on
  its screen. Author **P2u111**, own work (Nikon D3100).
- **License:** CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/
  Attribution: "Lenovo ThinkPad T490.jpg" by P2u111, CC BY 4.0, via
  Wikimedia Commons. Screen photograph by Raysonho, CC0 1.0.
- **File page:** https://commons.wikimedia.org/wiki/File:Lenovo_ThinkPad_T490.jpg
- **Original file:** https://upload.wikimedia.org/wikipedia/commons/0/06/Lenovo_ThinkPad_T490.jpg
- **Representative vs. actual:** This is a **ThinkPad T490, NOT the
  owner's L590.** Used only as a representative ThinkPad chassis.
  The plate itself is captioned "T490 SOURCE".
- **Transformation:** bold diagonal crop (x 0.04–0.96, y 0.08–0.845)
  keeping keyboard, TrackPoint, trackpad and screen; saturated
  source reds (TrackPoint nub, trackpad-button rules, the streetcar's
  red band on screen) preserved as vermilion in the duotone; small
  printed plate-notation strip ("$ make -j8" / "15.2-RC2") drawn as
  original diagram notation with border, rules and leader line —
  **not a terminal screenshot and not taken from the source photo.**
  Plate bleeds off the left and bottom edges.

## `wii.webp` (1200×1500) — Plate III

- **Source:** "Wii-console.jpg" — Nintendo Wii console in its stand
  with Wii Remote and wrist strap, studio shot. Author **Evan-Amos**
  (Vanamo Media), 2010-08-28.
- **License:** **Public domain** (PD-self; author released the work
  into the public domain for any purpose).
- **File page:** https://commons.wikimedia.org/wiki/File:Wii-console.jpg
- **Original file:** https://upload.wikimedia.org/wikipedia/commons/1/14/Wii-console.jpg
- **Representative vs. actual:** **Actual hardware** — the genuine
  Wii console + remote model.
- **Transformation:** portrait crop (x 0.06–0.94, y 0.03–0.99);
  strong edge emphasis and shaded-facet hatching to preserve the
  white plastic contour against bone paper; wrist strap runs off
  the right edge. Small leader line to the disc-slot/front face,
  plate number and one vermilion registration cross.

## `xeon.webp` (1200×1500) — Plate IV

- **Source:** "XEON W-3175X.jpg" — "Computer with Intel Xeon
  processor": open workstation tower (AIO cooler, RAM, GPU, PSU
  shroud) on a build desk, with open test bench at left. Work by
  **Notdjey** (Flickr https://www.flickr.com/photos/notdjey/46578578594/),
  uploaded to Commons by PantheraLeo1359531.
- **License:** CC BY 2.0 — https://creativecommons.org/licenses/by/2.0/
  Attribution: "XEON W-3175X.jpg" by Notdjey, CC BY 2.0, via
  Wikimedia Commons (originally on Flickr).
- **File page:** https://commons.wikimedia.org/wiki/File:XEON_W-3175X.jpg
- **Original file:** https://upload.wikimedia.org/wikipedia/commons/e/ee/XEON_W-3175X.jpg
- **Representative vs. actual:** **Actual Xeon W-3175X workstation
  setup.** The CPU die itself is **not visible** — it sits under the
  AIO cooler block inside the tower; the plate does not claim
  otherwise. The "28 CORES · 56 THREADS / 8 SSD" strip is an
  original printed diagram caption about the machine class, with a
  leader line to the tower's rear exhaust-fan/cooler area.
- **Transformation:** portrait crop (x 0.28–0.88, y 0.04–0.97)
  centred on the tower interior/front glass; shadow-lifted
  engraving/photocopy treatment; plate bleeds off the left and
  bottom edges.

## `paper-grain.webp` (512×512)

Original generated texture; no source imagery. Tileable grayscale
paper/photocopy grain built by mirror-tiling a 256×256 generated
field (low-frequency tone, fine noise, speckles, short fibres) to
512×512 so edges wrap seamlessly. Subtle; intended as a tiled
overlay/background.

## `hero-board.webp` (1800×1400)

Original broadside composition built only from fresh raster crops
of the same four sources above (no diagram strips, no plate
captions). Oversized Honk closed-lid crop — lid surface, rounded
corner and dark slab edge band — presses off the left/top edges
across the left third (rotated −4°; its slab band sits above the
ThinkPad's torn top edge so it reads as a closed machine, not
blank paper); Xeon tower anchors the right edge (rotated +1.5°,
bleeding off right/top); Lando2 ThinkPad spans the lower middle
(rotated −1.5°, bleeding off the bottom); Wii Remote crop enters
diagonally from the bottom right (rotated +20°, tip/strap toward
the lower-right corner). Irregular torn-mask overlaps with offset
photocopy shadows; palette and grain match the individual plates.
The composite contains **no baked-in labels** — no plate numbers,
leader lines, registration crosses or other text are drawn into
the image (key legends etc. visible are part of the source
hardware photographs). Machine identities are supplied by the
parent page as accessible HTML, and all four hardware forms are
composed to read without any text.

## CC BY attribution summary (required by license)

- P2u111, "Lenovo ThinkPad T490.jpg", CC BY 4.0 — Plate II, hero.
  Screen content photo by Raysonho, CC0.
- Notdjey, "XEON W-3175X.jpg", CC BY 2.0 (via Flickr, uploaded by
  PantheraLeo1359531) — Plate IV, hero.

MacBook source is CC0 (no attribution required; credited above for
provenance). Wii source is public domain (credited above).
Derivative plates should retain this manifest alongside the WebP files.
