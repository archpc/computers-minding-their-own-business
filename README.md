# Computers That Were Minding Their Own Business

**Institute for Involuntary Computing Research — Institutional Hardware Register**
Revision: December 13, 2026
Live site: https://archpc.github.io/computers-minding-their-own-business/

This dependency-free static site is an institutional hardware register wearing the visual language of an impossible classical research publication. It is not a performance leaderboard. No synthetic scores are generated, and source order is not a ranking.

The register contains the owner-supplied inventory: 13 individually catalogued machines, four confirmed operational, one confirmed deceased, and eight awaiting verification or missing. Confirmed hardware, owner recollection, reference specifications, inference, and missing assets remain distinct states. Uncatalogued storage assets are excluded from the census. Lando2’s FreeBSD build result is reported only within its original workload and configuration; the historical benchmark host (FreeBSD 14.4-RELEASE-p13) is distinguished from the 15.2-RC2 build source tree and from the owner-supplied current OS entry.

## Visual direction

The site is an evidence broadside: machine-centered engraving/photocopy plates, compact technical type, oversized crops, and original diagram marks. The opening puts Honk, Lando2, the Wii, and the missing Xeon workstation in the visual field before the reader reaches the full 13-machine ledger.

John Galt’s Nekoweb work and Are.na archive are the primary construction references: specimen framing, edge-entering mechanical parts, modular research columns, oversized crops beside narrow text, and framed diagram zones. Five specific references and the image-by-image rights check are in `DESIGN-NOTES.md` and `sources.html`. No Galt image is republished or hotlinked because no specific reuse license or permission was found.

The current machine plates use public-domain and openly licensed hardware photographs. Honk and Lando2 are explicitly labeled as representative chassis photographs, not the owner’s exact units. Earlier mythological plates remain documented as legacy work. The graphic system uses bone paper, carbon ink, a restrained ultramarine accent, GFS Didot, Bodoni Moda, and Courier Prime. The ledger stays literal; the mythology is a system of institutional labels, not a substitute for evidence.

## Files

- `index.html` — complete publication and accessible register shell
- `redesign.css` — self-hosted type, responsive evidence-broadside system, light/dark surfaces, reduced-motion and print rules
- `register-data.js` — owner-supplied inventory, preserving unknowns
- `register.js` — record rendering, search, filters, deep links, and theme behavior
- `sources.html` — source imagery, licenses, transformations, reference material, and image-specific rights checks
- `DESIGN-NOTES.md` — primary visual reference set and construction decisions
- `assets/evidence/` — current machine plates, hero broadside, paper grain, and provenance
- `assets/` — legacy raster plates and their manifest, original SVG symbols, fonts, and font licenses

No package manager, build step, runtime service, database, or external request is required.

## Accessibility

Target: **WCAG 2.2 Level AA**.

The site includes a skip link, semantic landmarks and headings, native disclosure controls, labeled search and filter groups, an `aria-live` result count, visible dual-color focus indicators, non-color status labels, meaningful image alternatives, reduced-motion handling, and mobile reflow. It is designed to remain usable at 320 CSS pixels and with text resized to 200%. A complete static no-JavaScript fallback renders all 13 records when scripting is unavailable.

Verification performed during development:

- axe-core 4.10.2: zero violations at 1440px light/dark, 390px dark, 320px light/dark, and the sources page at 320px dark
- Keyboard: real Tab + Enter activates the skip link; Space activates filters and native disclosure summaries with visible focus
- Reflow: no horizontal document overflow at 390px, 320px, or 320px with root text at 200%, including the sources page and a pass with overflow clipping disabled
- No-JavaScript: all 13 records render in the static fallback, including Lando2’s receipt link
- Visual review: final desktop and mobile captures compared with the live baseline at matching viewports; the four-plate hero and mobile specimen layout were corrected during review
- Local asset integrity: 22 referenced local assets/fragments resolved, six evidence WebPs decoded, no Galt source-image hashes found anywhere in the repository
- Independent visual review: no required defects remain; final reviewer returned **VISUAL ACCEPTANCE: ACCEPT** (adjacent notes: Honk is label-dependent, some collage annotations crop mid-word, filter wording differs from raw conditions, and the mobile search placeholder needed shortening)

Automated checks do not prove complete accessibility; manual keyboard and visual checks remain part of the review.

## Run locally

Open `index.html` directly, or serve the directory with any static file server.

## Provenance

See `sources.html` for the full asset manifest, including public-domain and Creative Commons source records, transformations, typeface licenses, and reference material. Creative interpretations are labeled as such; they are not technical findings.