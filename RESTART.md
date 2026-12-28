# The bidisk corona problem

**Research checkpoint · 20 December 2026**  
**Status** — Work paused. The full bidisk theorem is unresolved in these drafts. No counterexample is claimed.

## What to open

1. [Research guide](bidisk-corona-research-guide.pdf) gives the principal estimates and exact remaining problem in 12 pages. Start on pages 2, 5 and 12.
2. [Selected proofs](bidisk-corona-selected-proofs.pdf) collects the guide and six readings, with one excerpt from note 006. Its bookmarks and the table below use the original note IDs.
3. [Searchable index](index.html) covers all 89 notes. Search for a three-digit ID, title, summary or section name. For offline use, extract the whole archive first.
4. [Collected notes](bidisk-corona-collected-notes.pdf) contains the guide followed by the 89 complete notes in ID order. The combined PDF has 1,599 pages including the guide. The separate guide and note PDFs preserve their printed page numbers.
5. [CSV catalog](catalog.csv) lists the original PDF and LaTeX filenames, short descriptions and checksums. The [JSON catalog](catalog.json) includes outlines, page ranges and URL strings extracted from the drafts. The URLs have not been revalidated as part of the compilation.

| Selected PDF pages | Note | Where to start |
|---|---|---|
| 1–12 | [Guide](bidisk-corona-research-guide.pdf) | Page 12 gives the restart question |
| 13–30 | [008](corona-estimates.pdf) | Theorem D in §7, then the rescaling |
| 31–41 | [006](bidisk-theorem-D.pdf) | Pages 1–11 only in this volume, with the full note in the archive |
| 42–68 | [087](right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf) | Equation (9) on local page 6, then §§20–24 |
| 69–96 | [085](the-power-of-the-logarithm-in-finite-corona-tests.pdf) | Theorem 1 and §§17–22 |
| 97–120 | [088](a-sublinear-bound-for-moving-slices-in-the-bidisk-corona-problem.pdf) | Lemma 3 and §§10–19 |
| 121–132 | [089](combining-vertical-and-horizontal-slices-in-the-bidisk-corona-problem.pdf) | Theorem 2 and §§6–10 |

## The exact question to resume

Write $p=zw$, $s(t)=(1+t)/(1-t)$ and $h=\exp(-s(p))$. Fix a finite row $R$ on the open bidisk with $0<\delta\le |R|\le1$. Use the same self-map $\Psi$ for every row as in note 087 §23. Set $F=R\circ\Psi$. For $a>0$ let $M_a$ be the least $H^\infty$ column norm for

$$ F G_a+h H_a=h^a=\exp(-a s(p)). $$

Composition and normal families give $M(R)=M((F,h))=\lim_{a\downarrow0} M_a$. The cost $M(R)$ is the infimum for $RY=1$. Thus it suffices to obtain bounded columns along some sequence $a_j\downarrow0$ for each fixed $R$. Bounds may depend on the row for this existence statement.

Note 087 has a uniform bound for $H_a$ and a bound for $G_a$ of order $[x(1+\log x)]^\gamma$ with $x=1+\log(1/a)$ and $0<\gamma<1$. This improves the logarithmic bound in 006. It still permits growth. A bound that diverges gives no lower estimate for the actual optimum. In the quotient construction of 006, $hE=FD$ yields $F(EG_a+DH_a)=h^a E$. A norm approximation of $E$ by that ideal would suffice, but the convergence $h^a\to1$ is only local on the bidisk.

### Direct analytic route

Read 087 §§3–6 before using any formula from the interpolation argument. In (9), the term supported on the cutoff transition controls the coefficient of $h$. The remaining integral with $e_c W Z$ against $V^\natural$ is the place where the bound grows. The absolute embedding estimate has infinite parameter $N$ for a constant right side, as witnessed by half-plane Hardy kernels in §§20 and 24. A uniform signed estimate would have to use more information, for example $V=D^* M_A^* x$ and the commuting pencils with product $tI$. There is no such estimate in these notes.

### Equivalent and related tests

- **Finite matrices.** Note 085 controls ratios of ordered singular values in terms of the ratio of their indices. Taking the smallest index still leaves dependence on the dimension. Note 084 concerns general analytic complexes and records extra restrictions on realizing them by scalar bidisk data.
- **Boundary measures.** Note 088 §19 identifies the reciprocal of the optimal inverse norm with the infimum over all probability measures for continuous data. Theorem D permits using normalized radial dilations of the composed row. Note 088 improves 086 by replacing the exponent one with $\beta=1/2+\arccos(\kappa)/\pi<1$.
- **Most recent result.** Note 089 obtains one column controlling all analytic moments of the residual. The identity $1-F(G_1+(1-FG_1)G_2)=(1-FG_1)(1-FG_2)$ then handles a convex combination of a vertical and a horizontal moving-slice test. If the first marginal is Haar, it also suffices for one direction to have rank bounded by $d$ on a fixed positive fraction of that circle. No decomposition with controlled orders for all probabilities is known here.
- **Do not conflate three different tests.** The weighted Hardy cost in 061 or 075, the scalar constant-pairing cost in 088 and the full residual seminorm in 089 have different quantifiers and right sides. A probability representing the origin has constant-pairing norm $|F(0,0)|$ with the Euclidean convention, even when a different weighted Hardy right side is difficult.

## Corrections and scope

- The archived 085 §12 and 087 §8 include the derivative of the conjugate transpose of an anti-analytic test vector. The extra term is controlled by Green's identity and the positive-resolvent energy estimate. The reflected derivative is also included in the one-variable disk proofs of 085–088.
- The product rescaling in 079 §9 uses the factor of two. Note 036 §8 explains why a projection identity for pointwise kernel subspaces must be handled separately from ordinary Hardy division.
- The labels are project identifiers assigned for this collection. They are not publication numbers or a claim of chronological priority. Hypotheses and norms vary. Use the precise statement in the original PDF before transferring an estimate.
- These are working proof drafts. Compilation, checksums and cross-reference checks do not establish mathematical correctness. There has been no independent review or formal verification of the full collection.
- The source files are adjacent to their PDFs. The volumes concatenate the already-rendered documents, with bookmarks and page labels added. There is no separate mathematical source needed for the volumes. The archive includes the source of the guide.

## Suggested first check next time

Re-derive note 087 (9) from its definitions, preserving the sign, the reflected Fourier index and the order of the two pencils. Check whether a cancellation estimate on those specific inputs can avoid the absolute parameter $N$. The fallback question is whether (9) of note 089 can control an unrestricted family of probabilities with constants independent of the two slice orders.
