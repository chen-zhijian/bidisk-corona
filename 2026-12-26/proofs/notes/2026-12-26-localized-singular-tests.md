# Localized tests on the high projections

26 December 2026. Conditional on \(s(m,\delta)=S_z(m,\delta)\le1\).
Use regular tests (P1), (P3), (P11)–(P14) of
[Frequency projections](2026-12-26-physical-projections.md)
and [Scalar localization](2026-12-26-scalar-localization.md),
Section 4. Thus \(A=A(\mathbb D^2)\), \(\delta\le|F|\le1\)
on the closed bidisk, \(\mathcal H\) is the closure of \(A\)
in \(L^2(\sigma)\) for a probability of bounded positive density
and bounded reciprocal, and \(x\in\mathcal H\), \(\|x\|\le1\),
\(\|M_F^*x\|\to0\) along a sequence. The bounds on the
densities can vary without restriction.

## 1. A local first-norm estimate

For \(p=z,w\) write \(E_k^p=M_{p^k}M_{p^k}^*\) on \(\mathcal H\).
At arbitrary moving integers \(S,R\ge1\) put
\[
        y=E_S^z E_R^w x,\qquad \lambda=|y|^2\sigma,\qquad
        D_F(\kappa)=\sup_{\|G\|_\infty\le1,G\in A^m}
                                     \left|\int FG\,d\kappa\right|.
\]
For a grid of \(S\) equal half-open arcs in \(z\) and \(R\)
in \(w\), translated independently and uniformly in the two
angles, the rectangles \(B\) satisfy
\[
           \boxed{\quad \mathbb E\sum_B D_F(\lambda|_B)=o(1).\quad}
                                                               \tag{LT1}
\]
Here and below the conclusions hold for **every** pair of
moving scales, equivalently with a supremum over scales of the
nonnegative errors. One coordinate projection and grid can be
omitted together. The order of the projections can be reversed.

For each fixed integer \(k>0\), the vector \(z^{kS}w^{kR}y\)
has adjoint error \(o(1)\). Indeed in the limiting null space
the two projections commute, and on their intersection each
power acts as the inverse of its adjoint and preserves both
projections by (P12)–(P14) and (P3). One can take any
subsequence and free ultrafilter in this argument. It follows
that
\[
    \sup_{Q\in z^{-kS}w^{-kR}A^m,\ \|Q\|_{\infty,\mathbb T^2}\le1}
                         \left|\int FQ\,d\lambda\right|=o_k(1),
                                                               \tag{LT2}
\]
by pairing \(M_F(z^{kS}w^{kR}Qy)\) with \(z^{kS}w^{kR}y\).
The notation on the right means a limit along the tests at fixed \(k\).

Replace each indicator \(\mathbf 1_B\) by its convolution
\(\psi_B\) with a product of normalized squared Fejér kernels
of degrees at most \(kS,kR\), respectively, taking \(k\ge4\).
They have first absolute angular moments \(O(1/(kS))\)
and \(O(1/(kR))\). This follows from the pointwise bound
\(CL(1+L|t|)^{-4}\) at order \(L\). Their translates form
a positive averaging operator and \(\sum_B\psi_B=1\).
At a fixed torus point, a displacement \((t,u)\) changes
the cell with probability at most \(C(S|t|+R|u|)\) over the
grid shifts. Hence
\[
       \mathbb E\int\sum_B|\psi_B-\mathbf1_B|d\lambda\le C/k .
\]
For a given grid choose unit ball columns \(G_B\) and phases
to approximate the sum of suprema. Then \(Q=\sum_B\psi_B G_B\)
satisfies the constraints in (LT2). The approximation slack
can be arbitrary, and the suprema are measurable by separability.
Take the upper limit at fixed \(k\) and then \(k\to\infty\).
No factor from the number of rectangles occurs.

## 2. Converting the test and measuring conditional concentration

For any torus probability \(\kappa\) with \(D_F(\kappa)=b\)
there is a probability \(\kappa'\) satisfying
\[
 \|\kappa'-\kappa\|_{\rm TV}\le2b,\qquad
   \left|\int FG\,d\kappa'\right|\le
          2\sqrt b\,\|G\|_{L^2(\kappa')}\quad(G\in A^m).       \tag{LT3}
\]
The variation norm here is the mass of the variation.
In fact Hahn–Banach and the vector measure representation
give a row measure \(\xi\) representing the functional
on algebra columns, \(\|\xi\|=b\). Set
\(\kappa'=(\kappa+|\xi|)/(1+b)\). The functional in (LT3)
is represented on these columns by
\((\xi+F|\xi|)/(1+b)\), giving both estimates.

In particular for each fixed \(d\) the mass-weighted mean
of the covering errors of the restrictions in (LT1) satisfies
\[
  \mathbb E\sum_{B:\lambda(B)>0}
       \lambda(B)e_d(F,\lambda|_B/\lambda(B))
                          \ge c_{m,\delta,d}\|y\|^2-o(1)      \tag{LT4}
\]
in both orientations, with \(c_{m,\delta,d}>0\).
Indeed (BP1) of [Bounded extension on patches](2026-12-26-bounded-extension-on-patches.md)
with tolerance \(1/2\) gives \(D_F\ge1/(2K)\) if \(e_d\)
is at most its threshold. This implication does not need (LT3).

Here is a complementary upper estimate for a single selected
atom or degree cell per coarse cell. Write \(d\lambda=d\lambda_1(z)
\,d\lambda_z(w)\) with probability conditionals when the mass
is positive. For **any** grid of \(R\) equal arcs \(I\),
\[
       \int\sum_I\sup_{\omega\in I}\lambda_z(\{\omega\})
                                             d\lambda_1(z)=o(1).
                                                               \tag{LT5}
\]
If the row has degree at most \(D\) in \(w\), and
\(s(m,\delta/4)\le1\), then
\[
       \boxed{\quad \int\sum_I\max_l\lambda_z(I\cap J_l)
                                             d\lambda_1(z)=o(1),\quad}
                                                               \tag{LT6}
\]
where \(J_l\) is any grid of \(D+1\) equal arcs. This bounds
selection of any arc of that length per \(I,z\) up to a factor
three. The corresponding results hold with the variables
exchanged and the projections unchanged. In this regular
setting (LT5) itself is automatic from absolute continuity.
The proof below gives the analogous estimate for restrictions
with singular marginals whenever (LT1) is known.

Indeed for a probability with \(D_F\to0\), (LT3) and
(AN2)–(AN3) of [Nonconcentration at all projection levels](2026-12-26-all-level-nonconcentration.md)
give the vanishing of the integrated largest conditional
atom or degree cell. Both quantities are Lipschitz for
variation norm. For the cells use the supremum over Borel
selectors, and for atoms take the decreasing limit for nested
dyadic partitions, by compactness and continuity from above
on shrinking balls. For every tolerance the implication
therefore holds below some fixed threshold on \(D_F\).
Apply this to normalized restrictions. The other rectangles
have total expected mass \(o(1)\) by (LT1). Summing the
unnormalized estimates over the first-coordinate arcs just
integrates over the first marginal, leaving exactly the
expressions above for a randomly shifted second grid.
Each arc of a shifted grid meets at most two arcs of the
given grid, using consistent half-open conventions. Splitting
the intersections and bounding each chosen mass by the
appropriate maximum on the shifted grid proves the assertion
for any fixed grid with a factor of at most two.

A uniformly bounded number of comparable adjacent cells
per selector is harmless. In particular, (LT6) forces
\(\|E_R^w x\|\to0\) for \(R\ge c(D+1)\) with fixed \(c>0\).
The estimates do not bound sums over varying cutoff scales,
and they do not exclude a distribution of mass over
arbitrarily many well separated scales.
