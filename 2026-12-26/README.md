# The bidisk corona problem

## Research record through 26 December 2026

Open [index.html](index.html) in a browser. If you received the ZIP, extract **the entire folder** first. No server, installation or network connection is required. The [30-page guide](bidisk-corona-research-record-2026-12-26.pdf), [chronological proof map](proof-map.md), original texts and [CSV catalog](catalog.csv) also work independently of the interactive reader.

The research was paused after **R259** on 26 December 2026. The collection contains working proofs and examples, with editorial summaries of their hypotheses and limits. It has not received independent mathematical verification. The full bidisk corona problem remains unresolved in this work.

### Reading the conclusions

- Start at [G03](index.html#G03). For fixed length and gap, vanishing uniform quadratic error \(B_z=0\) is equivalent to \(S_z\le1\). The strict bound \(S_z<1\) is equivalent to uniform bounded inversion. Under hypothetical failure, the first assertion would leave \(S_z=1\).
- [G04–G05](index.html#G04) specify the curve test, the parent row on the entire closed bidisk and the uniform mass tail. The requested budget must precede the choice of degree, row and density. In [P01](index.html#P01), the starting pages are [5](output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.pdf#page=5), [12](output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.pdf#page=12), [20](output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.pdf#page=20) and [28](output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.pdf#page=28).
- [G06–G14](index.html#G06) organize the positive results beyond that tail. [R254](index.html#R254) gives a solvable family missed by a proposed cover. [R255](index.html#R255) gives a polynomial cost for conditional points with a quantitative bound on missed mass. [R256](index.html#R256) treats dyadic scales of atomic laws subject to the stated counts and moments. [R257](index.html#R257) uses a prescribed marginal. [R259](index.html#R259) allows arbitrary ratios of Poisson widths while keeping two list bounds fixed.
- [G15–G21](index.html#G15) give finite-budget duality, the two different moment tolerances, one universal test law, finite matrix models and the role of additional row or delay restrictions.
- [G22–G28](index.html#G22) distinguish a gain above one from the unresolved equality case. [R235](index.html#R235) rules out the extra saturation hypothesis of [R058](index.html#R058) in its regime. At equality, [R002](index.html#R002) supplies a necessary derivative lower bound. The one-sided comparison in [R225](index.html#R225) does not control the total adjoint energy from above.
- [G29](index.html#G29) records the separate limit in Theorem D. [G30](index.html#G30) identifies the three remaining questions and the precise scope of the examples against intermediate statements.

### Printed working proofs

The [818-page proof volume](bidisk-corona-working-proofs-2026-12-26.pdf) contains the full text of R001–R259. Its [standalone TeX source](bidisk-corona-working-proofs-2026-12-26.tex) is editable. Each part opens with a linked list. A draft’s footer returns to its part and links to adjacent drafts. The printed volume ends with [R259 on pages 816–818](bidisk-corona-working-proofs-2026-12-26.pdf#page=816). The paper and guide identifiers point to separate works in this collection.

The reader, proof map and catalogs give the page ranges. The TeX uses bold calligraphic letters when a separate script font is unavailable. The shaded reading notes, part descriptions and bracketed cross-references are editorial aids. Consult the original Markdown to check the source wording, formulas and external links.

### How the reader works

Use the search box or press **/**. Search by identifier, label, literal TeX or a phrase in double quotation marks. Space-separated words are combined. With one result, Enter opens it. Examples include **R259 CW1**, **R255 PB8**, **P01 "The curve reduction"** and **A098 \tag{30}**. Use a series prefix for unambiguous identifiers. Equations can share the same label across drafts. A bracketed three-digit citation in a proof refers to the A series. Inside a draft, select a section or equation to link directly to it. Large formulas scroll horizontally on narrow screens.

| Series | Contents | Source location |
| --- | --- | --- |
| [G01–G30](index.html#guide) | 30 guide sections with hypotheses, formulas, proof outlines and open steps | [Markdown](guide.md) and [TeX](bidisk-corona-research-record-2026-12-26.tex) |
| [P01–P04](index.html#papers) | Four supplements, 92 pages with PDF page links | Individual PDFs and TeX in the output/pdf folder. P02–P04 also have source packages. |
| [R001–R259](index.html#drafts) | Working texts, 964 headings and 1,641 equation labels in 14 chronological groups | [Original session list](proofs/notes/2026-12-26-research-index.md) and Markdown in the same folder |
| [A001–A098](index.html#archive) | The 98 earlier papers, 1,780 pages, plus their 24-page guide | [December 24 collection](output/pdf/bidisk-corona-2026-12-24/index.html) and [proof map](output/pdf/bidisk-corona-2026-12-24/proof-map.md) |

The short code after the number sign in the address is a stable reference. For instance [R259 (CW1)](index.html#R259-eq-CW1) opens a specific estimate. The **Files** view links all nine finite calculation scripts and the two December 24 working notes that connect the collections.

### Files and checks

The [JSON catalog](catalog.json) records links, source digests, page headings, cross-references, tags and group descriptions. A related link is for navigation and need not be a logical dependence. The [SHA-256 manifest](SHA256SUMS.txt) lists the other files in this folder. The [original December 24 manifest](output/pdf/bidisk-corona-2026-12-24/SHA256SUMS.txt) is preserved with that collection. The earlier guide and index describe their own date.

The reader uses local KaTeX 0.16.22 and its fonts under the [included license](assets/katex/LICENSE). TeX display tags are placed outside aligned environments for rendering. In five two-label displays the reader separates the two formulas. The average-integral sign in R047 uses a display equivalent. The Markdown originals keep the source notation. The guide and explanatory notes are editorial additions.

Structural checks concern files, links, PDF pagination and typesetting. The scripts in the tmp/pdfs folder are the calculations cited in the working record. They are optional for reading and do not establish limiting statements. External references inside a paper or a proof require network access only if followed.
