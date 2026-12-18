# Computers That Were Minding Their Own Business

**Institute for Involuntary Computing Research — Institutional Hardware Register**
Revision: December 18, 2026
Live site: https://archpc.github.io/computers-minding-their-own-business/

This dependency-free static site is an institutional hardware register wearing the visual language of an impossible classical research publication. It is not a performance leaderboard. No synthetic scores are generated, and source order is not a ranking.

The register contains the owner-supplied inventory: 15 individually catalogued machines, four recorded operational (not a live availability check), one confirmed deceased, six awaiting verification or repair, two historical, and two missing or inaccessible. The December 17 asset audit reconciled the former AOBI and Mystery Dell entries as one device and superseded the earlier Xeon W-3175X identification with w9-3475X. The register is a curated exhibit, not a complete infrastructure inventory. Confirmed hardware, owner recollection, reference specifications, inference, and missing assets remain distinct states. Uncatalogued storage assets are excluded from the census. Lando2’s FreeBSD build result is reported only within its original workload and configuration; the historical benchmark host (FreeBSD 14.4-RELEASE-p13) is distinguished from the 15.2-RC2 build source tree and from the owner-supplied current OS entry.

## Visual direction

Cyber-classical computational archaeology: an artificial institution’s dream of antiquity, hardware, and clerical error.

The site deliberately uses generative-art associations rather than conventional technology illustration: transformed historical grotesques of Picart’s Sisyphus, Schongauer’s demons, Goya’s Saturn, Blake’s flea, Bosch’s surgeons, and the Laocoön group are fused with real hardware imagery. Distorted anatomy, impossible burdens, and ambiguous symbols belong to the artwork. Ink and damage support expressive figures rather than substituting for them. The underlying records, measurements, and uncertainty labels stay literal.

Gonzo field illustration supplies the hand that objects to the machine: scratchy ink, splatter, distorted anatomy, red correction strokes, and handwritten notes. The cover and Lost Colossus carry the heaviest marks. The register remains typographically disciplined.

The graphic system uses acid yellow, ultramarine, vermilion, bone paper, black ink, system serif for display, sans-serif for reading, and monospace for measurements. Layouts are asymmetric broadside compositions rather than dashboard cards. The SVG machine sigils, institutional seal, and meander ornaments are original. The raster plates transform public-domain and openly licensed historical artworks and hardware photographs; their complete source and license manifest is linked from `sources.html`. General editorial cues come from Nous Research’s classical imagery, scale contrast, blue plates, and distressed print treatments; the credited John Galt Atlas and diagram plates were restored in a later revision. Their reuse permission is not established by credit alone; verify before broader redistribution.

## Files

- `index.html` — publication index and institutional cover
- `register.html` — searchable hardware archive and static fallback
- `notices.html` and `memorial.html` — corrections, awards and Memorial Affairs
- `edition.css`, `theme.js`, `anchors.js` — publication layout, appearance and legacy links
- `site.css` — responsive editorial system, light/dark surfaces, reduced-motion and print rules
- `atlas.css` — editorial typography and plate layout overrides
- `register-data.js` — owner-supplied inventory, preserving unknowns
- `register.js` — record rendering, search, filters, and theme behavior
- `sources.html` — source imagery, licenses, transformations, references, and artistic direction
- `assets/` — raster-transformed historical plates with source/license manifest, source-derived glyphs, original SVG symbols, and source records

No package manager, build step, runtime service, database, or external request is required.

## Accessibility

Target: **WCAG 2.2 Level AA**.

The site includes a skip link, semantic landmarks and headings, native disclosure controls, labeled search and filter groups, an `aria-live` result count, visible dual-color focus indicators, non-color status labels, meaningful image alternatives, reduced-motion handling, and mobile reflow. It is designed to remain usable at 320 CSS pixels and with text resized to 200%. A complete static no-JavaScript fallback renders all 15 records when scripting is unavailable.

Historical verification performed during earlier development (before the December 18 reconciliation; not a new certification):

- axe-core 4.10.2: zero violations in light and dark themes at 1440px, 390px, and 320px; source manifest also clean at 320px
- Keyboard traversal: skip link, theme control, search, filters, and disclosure summaries reachable with visible focus
- Native controls: disclosure toggling with Space, filter and theme activation with Enter or Space; visible theme label is contained in its accessible name
- Reflow: no horizontal document overflow at 390px, 320px, or 320px with root text at 200%, including a pass with overflow clipping disabled
- No-JavaScript: the then-current register rendered in a static fallback
- Visual review: desktop and narrow sections inspected as images, including title bounds, image masks, and rendered typography
- Independent visual review: Claude Sonnet 5.5 accepted the transformed historical raster plates and their integration against the revised grotesque-art brief (distinct from functional and accessibility checks)
- Local asset integrity: 56 referenced assets/fragments resolved, all raster plates decoded, no runtime external requests

Automated checks do not prove complete accessibility; manual keyboard and visual checks remain part of the review.

## Run locally

Open `index.html` directly, or serve the directory with any static file server.

## Provenance

See `sources.html` for the full asset manifest, including public-domain and Creative Commons source records, transformations, typeface licenses, and reference material. Creative interpretations are labeled as such; they are not technical findings.

### Editorial rule

The joke is institutional, not technical. The machines are the subjects of an absurdly serious research archive; the narrator is management. Treat the catalogue like a museum accession ledger, evidence like a laboratory receipt, and mythology like a separate exhibit. Retain the deadpan vocabulary, hierarchy, generous whitespace, and restrained captions. Do not invent benchmarks, upgrade unknowns to facts, or add decorative pseudo-data.
