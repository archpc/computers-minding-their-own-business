# Art Sources — Raster Plates

Five raster plates (WebP, 1192×1550) built exclusively from transformed
public-domain and openly licensed source rasters. No SVG, no vector
drawing, and no procedurally drawn figures: every pictorial element comes
from the source photographs/artworks below, transformed with raster
operations only (PIL + NumPy). The production generator is retained in
the project’s working papers and is not required to serve or view the plates.

Common transformations applied to every plate: cover-crop/resize to
1100×1400, luminance remapping through a bone-paper / black-ink /
ultramarine / acid-yellow / vermilion palette LUT, smooth-displacement
local warping, ragged torn masks (noise-thresholded, feathered),
engraving-tonality transfer over hardware patches, luminance-derived
phase-modulated hatching, ink-bleed pooling in darks, photocopy grain,
subtle chromatic misregistration, torn-edge mounting on aged bone paper
with a small engraved plate number. Per-plate specifics are listed below.

**v8 revision (this commit):** Plates I, II, IV and V reworked after review —
eroded irregular masks, engraving cross-hatching printed over the Sisyphus
hardware, multiply/opacity-blended distressed Wii with an ink-mass flame (no
flat orange fill), darkened/sharpened Dell grille, and a heavily distressed
Laocoön with the mechanism multiply-blended into the torso. **Plate III
(Colossus) is unchanged from v7** (byte-identical file).

## Plate I — `sisyphus-xserve.webp` (Sisyphus · The Cluster)

1. **Bernard Picart (1673–1733), *Sisyphus Pushing His Stone up a Mountain* (1731), engraving.**
   - License: **Public domain** (artist died 1733; Commons PD marking).
   - Source page: https://commons.wikimedia.org/wiki/File:Sisyphus_Pushing_His_Stone_up_a_Mountain_(486x640).jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/3/31/Sisyphus_Pushing_His_Stone_up_a_Mountain_%28486x640%29.jpg
   - Transformation: base plate (cover-crop, ultramarine duotone, shadow lift). The
     low-resolution original (486×640) is upscaled; photocopy grain and hatching
     mask the softness.
2. **Apple Xserve G5 cluster "ROCKY" at USGS (NASA Invasive Species Forecasting System photo).**
   - License: **Public domain** (U.S. federal/NASA work, as marked on Commons).
   - Source page: https://commons.wikimedia.org/wiki/File:Xserve_cluster_NASA.jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/e/e9/Xserve_cluster_NASA.jpg
   - Transformation: crop inside the Xserve RAID unit (drive-bay/vent texture,
     x 0.22–0.78, y 0.34–0.52 of frame), enlarged, rotated 27°, palette-remapped
     dark with vermilion-warm shadows, warped, and placed as the boulder mass
     under a heavily eroded ragged torn mask (roughness 0.8, breaking the
     chassis rectangle) with an offset cast-shadow copy. Figure-shaped holes
     are cut in the mask at the head, raised hand, lower gripping hand, shoulder
     and thigh (the thigh hole breaks the patch seam across the leg) so the
     engraved figure stays in front of the server boulder where hands/head must
     touch it. Engraving cross-hatching/tonality is printed strongly over the
     patch (strength 0.75) so the hardware belongs to the boulder.

## Plate II — `prometheus-wii.webp` (Prometheus · Stolen Fire)

1. **Martin Schongauer, *Saint Anthony Tormented by Demons*, c. 1470–75, engraving (MET DP819996).**
   - License: **CC0 1.0** (Metropolitan Museum of Art Open Access donation via Wikimedia Commons).
   - Source page: https://commons.wikimedia.org/wiki/File:Saint_Anthony_Tormented_by_Demons_MET_DP819996.jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/b/b2/Saint_Anthony_Tormented_by_Demons_MET_DP819996.jpg
   - Transformation: base plate darkened (contrast 1.3, ×0.85) so demon linework
     holds at 300px; a darkened ultramarine copy of itself forms a textured ink
     halo behind the console. Demon ink (dark engraved lines only, paper made
     transparent) from the top-right demon and bottom dragon is printed over the
     console corners so demons lunge onto the hardware. **v8:** the stolen flame
     is a repeated exposure of the top-right demon multiplied into the plate top
     as a dark textured ink/tonal mass — the engraving's own ink, no flat
     colour fill (the v7 vermilion/orange blob was removed).
2. **Nintendo Wii console with Wii Remote, photograph by Evan-Amos (2010).**
   - License: **Public domain** (PD-self; author released to the public domain for educational use via Vanamo Media).
   - Source page: https://commons.wikimedia.org/wiki/File:Wii-console.jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/1/14/Wii-console.jpg
   - Transformation: crop of console + remote, strong contrast remap with local
     contrast, acid-warm tint (×0.72), heavy grime + crackle noise and vertical
     falloff, warped and opacity-blended (alpha 0.82) under an eroded ragged
     mask (roughness 0.65) at centre (replacing the saint's body), then printed
     over with the engraving's tonal texture so demon linework shows through
     the plastic. **v8:** darker, more distressed crop than v7 (bias 0.36,
     grime 0.70+0.42·noise, crackle layer), so it reads as damaged hardware
     embedded in the engraving rather than a tidy product cutout.

## Plate III — `colossus-xeon.webp` (Colossus · Xeon)

1. **Francisco de Goya, *Saturn Devouring His Son*, 1819–1823 (Black Paintings, Museo del Prado P000763).**
   - License: **Public domain** (faithful reproduction of a PD artwork, PD-Art).
   - Source page: https://commons.wikimedia.org/wiki/File:Francisco_de_Goya,_Saturno_devorando_a_su_hijo_(1819-1823).jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/8/82/Francisco_de_Goya%2C_Saturno_devorando_a_su_hijo_%281819-1823%29.jpg
   - Transformation: base plate (tall painting cover-cropped, shadow-lifted so
     thighs/victim read). Saturn's head and gripping hands + victim torso are
     restored in front of the hardware patch. Vermilion accent is derived from
     the painting's own red excess (blood at the victim) and bled into the centre.
2. **Opened Intel Pentium III Xeon 700/100/2M cartridge board (SL49S), photograph by Stephan Wershoven.**
   - License: **CC BY 3.0** — https://creativecommons.org/licenses/by/3.0/
   - Author: **StephanWershoven** (Wikimedia Commons).
   - Source page: https://commons.wikimedia.org/wiki/File:Xeon_700_100_2m_open.jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Xeon_700_100_2m_open.jpg/1920px-Xeon_700_100_2m_open.jpg
   - Attribution: "Xeon 700 100 2m open.jpg" by StephanWershoven, CC BY 3.0, via Wikimedia Commons.
   - Transformation: two crops of the same photograph — (a) capacitor-column
     region of the cartridge PCB (x 0.58–0.97, y 0.22–0.88), ultramarine-heavy
     remap, rotated −16°, warped, torn-masked onto Saturn's right torso;
     (b) heat-spreader die region (x 0.32–0.60, y 0.32–0.60) as a bright chip block
     on the lower-right torso. Engraving tonality printed over both.

## Plate IV — `oracle-dell.webp` (Oracle · Dell)

1. **William Blake, *The Ghost of a Flea*, c. 1819–20, tempera and gold on mahogany (Tate N05889).**
   - License: **Public domain** (PD-Art; artist died 1827).
   - Source page: https://commons.wikimedia.org/wiki/File:William_Blake_The_Ghost_of_Flea_1819-20_Tempera_%26_gold_on_mahogany.jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/7/78/William_Blake_The_Ghost_of_Flea_1819-20_Tempera_%26_gold_on_mahogany.jpg
   - Transformation: tight crop on the upper body (big profile head = face #1),
     shadow-lifted duotone. The cup-bearing arm region is restored over the
     grille's left edge.
2. **Hieronymus Bosch, *Extracting the Stone of Madness* (The Cure of Folly), c. 1494–1516, oil on panel (Museo del Prado).**
   - License: **Public domain** (PD-Art; artist died 1516).
   - Source page: https://commons.wikimedia.org/wiki/File:Extraction_of_the_Stone_Hieronymus_Bosch.jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/6/60/Extraction_of_the_Stone_Hieronymus_Bosch.jpg
   - Transformation: two tight head crops grafted onto the torso's top corners,
     warped and tonal-matched — the patient's head thrown back
     (panel x 28.5–43%, y 43–52.5%) at left, the nun's head with the red book
     balanced on top (panel x 64.5–80%, y 35.5–48.5%) at right. Faces #2 and #3.
3. **Dell workstation tower front (diamond grille, badge plate, CD tray), photograph by Tony Webster.**
   - License: **CC BY 2.0** — https://creativecommons.org/licenses/by/2.0/
   - Author: **Tony Webster** (Minneapolis, Minnesota, via Flickr/Wikimedia Commons).
   - Source page: https://commons.wikimedia.org/wiki/File:Dell_PC_Computer_(49165128557).jpg
   - Original file: https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Dell_PC_Computer_%2849165128557%29.jpg/1920px-Dell_PC_Computer_%2849165128557%29.jpg
   - Attribution: "Dell PC Computer (49165128557).jpg" by Tony Webster, CC BY 2.0, via Wikimedia Commons.
   - Transformation: crop *inside* the diamond grille lattice (x 0.08–0.92,
     y 0.02–0.40), **inverted** luminance remap so the dark lattice prints as
     bone mesh with ink lines, rotated −12°, heavily warped (amp 34) as the machine
     torso, engraving tonality printed over it. **v8:** grille darkened (×0.70)
     with stronger local contrast (0.9) so the Dell lattice/features read;
     mask feather increased (blur 8, roughness 0.65) and the nun graft lowered
     to overlap the grille top, softening the patch edge at her chest.

## Plate V — `antikythera-engine.webp` (Antikythera Engine)

1. **Laocoön group (Hagesandros, Athanadoros and Polydoros of Rhodes, c. 170–150 BC), marble, Vatican Museums — photograph by Pilecka.**
   - License: **CC BY 3.0** — https://creativecommons.org/licenses/by/3.0/
   - Author: **Pilecka** (Ludmiła Pilecka; Wikimedia Commons "Own work").
   - Source page: https://commons.wikimedia.org/wiki/File:Laocoon_group.JPG
   - Original file: https://upload.wikimedia.org/wikipedia/commons/e/e2/Laocoon_group.JPG
   - Attribution: "Laocoon group.JPG" by Pilecka, CC BY 3.0, via Wikimedia Commons.
   - Transformation: base plate cover-cropped with focus shifted right so the
     right son's head survives; contrast-raised and darkened (×0.78) plus a
     scratch-streak/extra-grain distress layer and stronger finish warp (amp 10,
     hatch 0.36) so faces and serpents smear into the print instead of reading
     as a clean museum photograph.
2. **Antikythera Mechanism, Fragment A, National Archaeological Museum, Athens — photograph by Tilemahos Efthimiadis.**
   - License: **CC BY 2.0** — https://creativecommons.org/licenses/by/2.0/
   - Author: **Tilemahos Efthimiadis** (Athens; originally posted to Flickr, via Wikimedia Commons).
   - Source page: https://commons.wikimedia.org/wiki/File:The_Antikythera_Mechanism_(3471171927).jpg
   - Attribution: "The Antikythera Mechanism (3471171927).jpg" by Tilemahos Efthimiadis, CC BY 2.0, via Wikimedia Commons.
   - Transformation: crop of the fragment's circular rim / cross-spoke hub
     (x 0.08–0.92, y 0.08–0.88), strong local-contrast remap (pops rim, spokes,
     hub), rotated −16°, warped and torn-masked as ONE clockwork disc
     whose top sits at the group's waist — torsos and heads remain marble above,
     lower bodies become the mechanism mass. **v8:** disc is multiply-blended
     (0.70 multiply + 0.60 over) under a heavily eroded mask (roughness 0.7)
     with a darker remap (bias 0.44), so it replaces flesh and ghosts at the
     edges rather than sitting on top as a sticker. A smaller repeated-exposure ghost
     of the hub is multiplied in off the left shoulder to break disc symmetry.

## CC BY attribution summary (required by license)

- StephanWershoven, *Xeon 700 100 2m open.jpg*, CC BY 3.0 — Plate III.
- Tony Webster, *Dell PC Computer (49165128557).jpg*, CC BY 2.0 — Plate IV.
- Pilecka, *Laocoon group.JPG*, CC BY 3.0 — Plate V.
- Tilemahos Efthimiadis, *The Antikythera Mechanism (3471171927).jpg*, CC BY 2.0 — Plate V.

All other sources are public domain or CC0 as marked above. Derivative plates
should retain this manifest alongside the WebP files.
