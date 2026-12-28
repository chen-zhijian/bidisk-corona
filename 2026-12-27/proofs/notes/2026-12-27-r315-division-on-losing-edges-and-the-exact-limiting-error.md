# R315. Division on losing edges and the exact limiting error

27 December 2026, endpoint. Conditional working proof. Assume \(s=S_z(m,\delta)\le1\) and hypothetical failure at those parameters. Use algebra parents on the **closed bidisk** with Euclidean bounds \(\delta\le |F|\le1\), normalized measures and the test hypotheses specified in each case.

## 1. Approximation convention

At a fixed finite bipartite graph write \(F_e\) for the row at edge \(e\) and \(F_S=\bigotimes_{e\in S}F_e\) for a fixed nonempty subset \(S\), in a fixed order. Each endpoint orders its incident samples. A **winner** is strictly latest at both ends, with the comparison vacuous at degree one. A **loser** has a strictly later competitor at a common endpoint. Ties can leave a third possibility, of vanishing mass in the limiting statements. Write \(W\) for the set of winners.

For scalar targets \(T\) of modulus at most one write \(T\in\mathscr R(S)\) if for each \(\epsilon>0\) there is a finite \(K\) and for all sufficiently late tests an admissible column \(G\) satisfying
\[
 \|G\|_\infty\le K,\qquad
 \|\operatorname{dist}(F_S G,[0,1])\|_\infty\le\epsilon,\qquad
                 \|F_S G-T\|_{L^2}\le\epsilon .                  \tag{LD1}
\]
The uniform norms are over the full torus. For shared variables use algebra columns in the vertex variables. For independent samples with common rotations use the uniform closure of Laurent polynomials with nonnegative summed powers at each vertex, the constraints of [R306 (SFR10)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) at each vertex separately. This is a unital algebra including ordinary analytic functions. Pairings are bilinear.

Finite unions of indicators in \(\mathscr R(\{e\})\) are again there. For \(B_i=F_e G_i\) use \(1-\prod(1-B_i)\), lifting by the telescoping columns \(G_i\prod_{j<i}(1-B_j)\). For intersections of one event from each \(\mathscr R(\{e\})\), \(e\in S\), take the tensor product of the columns to obtain membership in \(\mathscr R(S)\). Take sufficiently small tolerances for the fixed finite products. The real cube maps into the segment and telescoping controls both the range and the second norm. One may then approximate an indicator by these indicators to arbitrarily small limiting symmetric difference, choosing the finite approximation first. There is no charge of the column budget on the missed part, since the row pairing itself is bounded there.

## 2. Shared physical variables

At a vertex of type \(z\) with variable \(z\), let two incident edges \(e,f\) have other variables \(w_e,w_f\). Each edge marginal is assumed equal up to \(o(1)\) in variation to the regular law \(\mu\) of [R180](2026-12-26-order-on-conditional-fiber-samples.md) satisfying [P01 (19)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). Use its first physical labels \(U_e,U_f\). For fixed rational \(0<t<1\),
\[
                 \mathbf1_{\{U_e\le t<U_f\}}\in\mathscr R(\{e\}).
                                                                    \tag{LD2}
\]
No conditional independence is needed for this comparison.

Indeed let \(\beta_t\) be the first-hit distribution for level \(t\) in R180. For each accuracy \(\alpha>0\) choose the filters \(Q_b=FH_b\), \(Q_b(b,w)=1\), with uniform distance to \([0,1]\) at most \(\alpha\) and \(\sup_b\|H_b\|_\infty\le C_\alpha\) depending only on \(m,\delta,\alpha\), using (11) at \(0,1\), a disk automorphism and the polynomial of (16) on the residual. Use Borel choices as in R180 §5. Put
\[
    G_{ef,t}=\int P_b(z) H_b(z,w_e)
                       (1-Q_b(z,w_f))\,d\beta_t(b).              \tag{LD3}
\]

The factor \(P_b(z)=(1-|b|^2)z/((z-b)(1-\bar b z))\) has its pole canceled by the last factor. Thus the integral belongs to the graph algebra, using the compact hit set in the individual disk and Bochner integration as in (OSF11). By (OSF4) its norm is at most \((1+\alpha)C_\alpha\). The pairing has distance \(O(\alpha)\) to the segment, for \(\alpha<1\), since it is a probability average on the torus of \(Q_b(z,w_e)(1-Q_b(z,w_f))\).

On a single edge, in the joint law \(P_b(z)d\beta_t(b)d\mu(z,w)\),
\[
 \lim_{\alpha\downarrow0}\limsup_{\rm tests}
      \mathbb E|Q_b-\mathbf1_{\{U\le t\}}|^2=0.                 \tag{LD4}
\]
This order of limits follows from (OSF3), (OSF6) and R180 §5. Indeed if it failed, take \(\alpha_j\downarrow0\) with bad tests arbitrarily late, so late that the conditional error in (19) times \(C_{\alpha_j}\) tends to zero. The projection comparison (20) then applies to these filters, with the same physical wandering functions as (OSF6), contradicting the supposed errors. The factor \(P_b(z)d\beta_t(b)\) is a probability kernel even for the perturbed marginal and (LD4) transfers by boundedness. Use Jensen in that kernel in (LD3), then telescope the two bounded factors using the two marginal estimates. This proves (LD2) at a fixed accuracy chosen before the sequence index.

Use the symmetric construction with \(V\) at vertices of type \(w\) under the symmetric hypotheses. Suppose that at each relevant vertex the probability of a pair of incident labels in the same bin of an equal rational grid tends to zero in the iterated limit, first the sequence and then mesh to zero. Then by taking finite unions of (LD2) on a fine grid, and intersecting over \(S\), we obtain
\[
               \mathbf1_{\{S\cap W=\emptyset\}}\in\mathscr R(S).
                                                                    \tag{LD5}
\]
Indeed a strict loss is witnessed by a separating cut unless the pair belongs to the same bin, up to null endpoints in the limit. At degree one there is no comparison, and the empty union is lifted by zero. This applies on stars of R180, on the actual two-axis tree laws of [R302](2026-12-27-r302-ordered-conditional-samples-on-alternating-trees.md) by conditional uniformity and independence at a vertex, and on the special simple graph laws of [R312](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md) by their marginal and label limits.

## 3. Independent pairs and common rotations

Use either the original law of R306 (SFR1) or its positive replacements (SFR3), (FC3) of [R310](2026-12-27-r310-preserving-the-degree-in-the-budget-measure.md), on independent pairs \(x_e=(z_e,w_e)\). Use a slow grid in R306 with \(k\to\infty\) through factorials, and the global frequency marks there, recovered or actual. In the original law use the physical marks \(I_i,I'_j\). Ensure on the diagonal that all finitely many fixed-grid comparisons used in (SFR6)–(SFR9), summed over that grid, have error tending to zero. The marginal bin masses have total discrepancy from uniform tending to zero. Thus for each fixed rational \(t\in(0,1)\), a first-coordinate cut after bin \(kt\) is defined eventually. With \(n=N_{kt}\) the high indicator for this cut agrees in second mean with the mask \(q_n\) of (SFR5). On the original law use first entry and nesting. On the smoothed cells apply (SFR9) to the analytic test \((q_n-c)^2\) with the desired constant \(c\) on each cell and use the uniformly small imaginary part. The correction (FC3) preserves the result.

For a **fixed** tolerance \(\alpha\) use (11), (16) at powers \(n,2n\) to choose
\[
      u_n\in z^n A,\quad z^n(1-u_n)=FJ_n,\quad
         \|J_n\|_\infty\le C_\alpha,\quad
         \|\operatorname{dist}(u_n,[0,1])\|_\infty\le\alpha .
\]
These masks read the same high indicator in the sense of the iterated limit (LD4). Indeed on the original law both \(q_n(1-u_n)\) and \(u_n(1-q_n)\) have integral tending to zero for fixed \(\alpha\) by (SFR1) and cancellation of the powers. Their distances to the nonnegative segment are \(O(\alpha)+o(1)\). Subtract and use boundedness to obtain the second-mean claim. On the new laws apply (SFR9) to \((u_n-c)^2\) on each cell as above and take \(\alpha\downarrow0\). For a second-coordinate cut use the primed array.

For a first-coordinate competitor \(f\) the column
\[
                 G_{ef,t}=z_e^{-n} J_n(x_e) u_n(x_f)             \tag{LD6}
\]
is admissible because the factor on \(f\) supplies all \(n\) powers in the **sum** at the common vertex. The column has norm at most \((1+\alpha)C_\alpha\), and \(F_e G_{ef,t}=(1-u_n(x_e))u_n(x_f)\) approximates the indicator that \(e\) is early and \(f\) late at the cut. Finite unions over both types of competitors give (LD5) for these laws, including parallel edges. Indeed any fixed coarse grid can be used before the limit, and the probability of two independent marks agreeing on it in one coordinate is the reciprocal of its size plus \(o(1)\). The construction reads the phases through allowed Laurent powers and does not use a measurable choice of a column by the marks.

## 4. The exact limiting squared error

Write \(p=\Pr(S\cap W\ne\emptyset)\), allowed to vary with the sequence. Put \(d_K\) equal to the infimum of the integrated squared error \(\mathbb E|1-F_S G|^2\) under either \(\|G\|_\infty\le K\) or \(\|G\|_2\le K\) on the full law. In the second case one may take the corresponding analytic closure. We claim
\[
              \lim_{K\to\infty}\limsup_{\rm tests}|d_K-p|=0      \tag{LD7}
\]
in these settings.

1. The star of R180, with any \(S\). Here \(p=|S|/h\) exactly for \(h\) edges.
2. The special physical simple graph laws of R312, with any \(S\), using its diagonal and both physical orders.
3. The independent samples with common phase rotations of §3 **after** the (FC3) correction, with any \(S\). For the earlier (SFR3) smoothing alone we claim (LD7) for the uniform budget.

The upper direction follows from (LD5) by the triangle inequality against the complement. For the lower direction we prove at every fixed \(K\)
\[
              \mathbb E\,\mathbf1_{\{S\cap W\ne\emptyset\}}F_S G
                            =o(1)                               \tag{LD8}
\]
uniformly on the indicated ball. Expanding the squared error on the event gives \(d_K\ge p-o(1)\).

On a star the latest sample is unique almost surely. For each possible latest edge in \(S\), contract the column with all other tested rows. This gives an analytic column with norm at most the original budget. Apply R180 (OSF1) and sum. In case 2 work first on the marks and split according to the first winner in \(S\) in a fixed enumeration, not the first in label order. Use R312 (SG4) for that single edge with the other rows contracted as before, and average using Cauchy–Schwarz. Pass to the physical comparisons with \(o(1)\) cost at fixed full budget by R312 §3. In case 3 use the same disjoint splitting, now applying R310 (FC6) on any marked subset of the winning event. With the outside variables and phase ratios fixed all the other row factors are analytic in the two common rotations. For (SFR3) alone one can instead use its shifted uniform pairing after integrating the other variables of a fixed mark assignment. The surviving negative powers in the root variables are allowed by (SFR2), exactly as in (SFR11), and the uniform norm costs at most \(K\) times the other masses. Sum over the assignments at a fixed grid, choosing the slow diagonal so this total error still tends to zero. This proves (LD8) and (LD7).

## 5. Consequences and limits

For two independent parallel edges with common phase rotations, both rows and their tensor product admit (LD1) on the crossed event in the following precise sense. Its indicator belongs to \(\mathscr R(\{1,2\})\) by (LD5), since ties cost \(o(1)\). For each individual edge one can also lift exactly that indicator to arbitrary accuracy. Intersect the loss in the first coordinate of one edge with the loss in the second of the other by multiplying the corresponding scalar approximations, retaining a column for the desired row, and take the union of the two orientations. This upper construction already works on the original law. On the corrected law the limiting optimal tensor squared error is the probability of concordance up to \(o(1)\) in the sense of (LD7). For opposite orders the error tends to zero, for identical orders to one. Such joint limits are available by [R307](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md) and the R306 comparison. On the original law (LD8) for one winning edge is not generally available, as illustrated by [R308](2026-12-27-r308-mixed-frequencies-in-the-original-cycle-test.md).

On the actual trees of R302, (LD5) holds for every \(S\). For a single edge with both endpoints incident to other vertices, the construction does not remove R302's further order hypotheses from its lower bound on a general tree. In particular we have not asserted (LD7) there in the absence of the additional hypotheses.

For one edge of a star the error can be made arbitrarily small by first choosing enough samples. This does not yield an inverse on the original pair. The other variables are drawn from a conditional law whose analytic moments need not be analytic in the common vertex. For example integrating (LD3) in \(w_f\) leaves a conditional factor multiplying a Poisson pole. Analyticity of the averaged result does not follow from the pointwise cancellation before taking that conditional expectation. A next test is to quantify the loss under this averaging for the actual limiting order decomposition. The unrestricted approximation and strict endpoint remain open.
