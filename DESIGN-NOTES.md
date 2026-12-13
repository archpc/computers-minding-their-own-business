# Design notes — evidence broadside

## Direction

The register now treats hardware as the exhibit and the page as a working service diagram. The opening is an asymmetric evidence spread: oversized, cropped machine photographs; a narrow reading column; a vertical specimen index; and diagram marks that point to real details. Photocopy grain and engraving texture come from the machine plates, not from decorative overlays.

The previous version is retained as the baseline in the design review, not as the target. Its stacked display type, neon color fields, repeated stickers, and decorative type-as-ornament made the interface louder than the machines.

## Primary reference set (John Galt)

These five pieces were opened at full size and used as construction references. They are not published on this site. No reuse permission was verified for John Galt’s images, so they remain references only; the machine plates here are new transformations of separately licensed hardware photographs.

Sein’s later project-side approval allows publication where source terms or rightsholder permission permit it. It does not grant the artist’s rights. The rights check found no license or permission statement on the Nekoweb page and no license metadata on the selected Are.na block. Each image-specific gap is recorded in `sources.html`; none of the five is copied or hotlinked. If a specific grant is obtained later, that piece can be added with the required credit.

## Local source and private preview

The canonical local source is **`/Users/sein/.local/share/iicr-reference-images`**, an owner-only copy of the full `~/Desktop/Images` tree. It contains 195 original images: 40 portfolio images at the root and 155 Are.na originals in the subfolder. Both `Sources.tsv` indexes were present and hash-verified at the initial check, but were absent on a later check; the collection was left untouched and the earlier verified scratch copies are the provenance reference. The root index marks the five Hermes picks used here: `16-qqh9zfE.png`, `19-k0XeOx1.png`, `33-5qDUrtr.png`, `35-7gSiweU.png`, and `40-randomforge01.png`.

Direct `read_file` access now succeeds at this durable path, so the reference workflow no longer uses Desktop. The retry opened `Sources.tsv` directly and verified `19-k0XeOx1.png` at 2480×3508, 987,954 bytes, with SHA-256 `41f4da22…`, matching the index. Earlier, when only the Desktop path was available, direct file-tool reads were blocked by the global personal-directory protection; scoped imports matched source and imported hashes exactly. Sein’s authorized exception was never used to change the global directive, code, or gateway.

The private preview at `/Users/sein/.hermes/cache/scratch/iicr-desktop-images/private-preview/` now references the five originals directly from the durable local path and documents their role in the hero and visual system. The source folder was not modified, the collection was not uploaded, and no Galt original is in Git or the public deployment. The TSVs provide provenance and hashes, not reuse licenses; all five remain uncleared. Public plates instead use the CC0, CC BY, and public-domain hardware sources documented in `assets/evidence/SOURCES.md`.

| Reference | Construction studied | What changed in this register |
|---|---|---|
| John Galt, Nekoweb image 19, `k0XeOx1.png` (https://i.imgur.com/k0XeOx1.png) | A heavy-framed vertical specimen field, shared orientation, generous gaps, then a strong title and explanatory text below. | The four featured machines sit in one ruled evidence field with shared labels and different image scales. The reference’s subject matter is not carried over; only its catalog logic is used. |
| John Galt, Nekoweb image 35, `7gSiweU.png` (https://i.imgur.com/7gSiweU.png) | Engraved mechanical parts enter from opposite edges, with black negative space separating the type from the detail. | The hero lets the ThinkPad and Wii remote enter from the edges and crops the workstation rather than shrinking every machine into a tidy thumbnail. |
| John Galt, Nekoweb image 33, `5qDUrtr.png` (https://i.imgur.com/5qDUrtr.png) | A modular research page: vertical labels, a featured panel, supporting columns, and dense but distinct zones. | A narrow vertical index anchors the page; the machine field and the reading/ledger columns have separate jobs. On mobile the rail becomes a normal inline header. |
| John Galt, Nekoweb image 16, `qqh9zfE.png` (https://i.imgur.com/qqh9zfE.png) | An oversized cropped illustration presses against a narrow, readable text column; the image exceeds the page while the prose stays controlled. | The opening copy is short and readable while the machine images run past the frame. Text never sits on busy texture. |
| John Galt, Are.na block 29910339, `randomforge01.png` (https://www.are.na/block/29910339) | Framed diagram zones, node marks, thin connectors, small labels, and a clear division between controls, schematic, and artifact. | The evidence map uses explicit labels, leader lines, and framed zones to identify real machine details. Every connector has a text equivalent. |

## Secondary references

- Official Nous first-edition brand booklet: page 3 for software windows and dithered texture, page 12 for callouts and the index, page 13 for mission-specific artifacts. The register borrows the separation of display identity, technical microtype, and artifact framing, not the wordmark, characters, or trade dress.
- Topiary’s Nous/Psyche portfolio: the wide product view alternating with close detail, and light/dark comparisons as evidence. The register uses wide machine plates followed by tight ledger rows instead of a stack of identical mockups.

## Machine plates

The four featured subjects are Honk, Lando2, Nintendo Wii, and the missing Xeon workstation. Their details come from the owner-supplied register, not from the reference artwork. The exact source photographs and licenses are recorded in `assets/evidence/SOURCES.md`.

Honk and Lando2 use representative chassis photographs because no openly licensed photographs of the owner’s exact units were available. The plates and manifest say so explicitly; they do not turn a representative M3 chassis into an M5 Pro or a T490 into an L590. The Wii and Xeon plates use model-specific photographs, with the Xeon caption noting that the CPU is not visible beneath the cooler.

## Interface decisions

- Opening: the machine field occupies most of the first viewport. The title is a compact identifier, not a giant headline.
- Register link: the primary “Open the 13-machine register” link sits immediately after the opening blurb. A second link opens Lando2’s measured receipt.
- Evidence map: small functional labels, leader lines, and plate numbers. No decorative technical-looking marks without a referent.
- Ledger: 13 records remain in source order. Search, filters, count, and row affordances are visible at normal text size. Expanded rows expose the same evidence fields and uncertainty as before.
- Receipt: Lando2’s measured result is linked from its ledger row and the opening. The receipt keeps `n=3` at `-j8`, the 15 total trials across five job counts, the historical FreeBSD 14.4-RELEASE-p13 benchmark host, and the 15.2-RC2 build source tree distinct from the owner-supplied current OS.
- Static: no runtime framework, external request, database, or service. A no-JavaScript fallback renders all 13 records.
- Accessibility: keyboard-native controls, visible focus, text labels for condition, labeled search/filter groups, sufficient contrast, and reflow at 320 CSS pixels and 200% text.

## Review baseline

Baseline screenshots of the live site were captured at 1440×1000 and 390×844 before this redesign, including full-page captures. The final comparison uses the same viewports and checks the first screen, the evidence field, the ledger, and the receipt.
