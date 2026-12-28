# Energy comparison over all adaptive intervals

26 December 2026. Endpoint. Assume the slice coefficient
\(S_z(m,\delta)\le1\) and a sequence of regular dual tests
as in [Adaptive pairs](2026-12-26-adaptive-pairs-of-stopped-histories.md).
Only global second norm smallness of the row error is used,
together with the disintegration (APH1). Use the nested spaces
and exact projections of
[One fixed subspace](2026-12-26-one-fixed-subspace-for-all-pairs-of-centers.md).
All probabilities and norms below use the tilted path law.

## 1. An all-interval lower bound

For each test choose any finite increasing chain of joint
observations \(\mathcal F_i\), \(0\le i\le n\), with no
bound on its length as the tests vary. Require the history
and reference conditional exit assumptions at each index.
They pass to observations selected by stopping times of
the chain by partitioning into their possible indices.
Let \(Q_i\) be the orthogonal projection onto
\(\mathcal K_i\) and put
\[
       X_i=Q_i1,\qquad Z_i=Q_i F^*,
\qquad
       A_i^Y=\sum_{l=1}^i
            \mathbb E[|Y_l-Y_{l-1}|^2\mid\mathcal F_{l-1}]
                                \quad (Y=X,Z).
\]
The projections are joint-space projections. In particular
\(X_i,Z_i\) as physical values need not be measurable in
the history alone. Let \(K_0\ge1\) be a disk corona bound
with slack at the original gap and length, and put
\(c_*=(2K_0+K_0^2)^{-1}\). Then uniformly in these choices,
\[
 \boxed{\quad
 \mathbb E\max_{0\le i\le j\le n}
    \big\{c_*^2(A_j^X-A_i^X)-(A_j^Z-A_i^Z)\big\}_+=o(1).
       \quad}                                                   \tag{EAI1}
\]
The clocks are sums of **conditional expected** squares,
not the individual realized squares. The same estimate
holds for the single first coordinate with \(K=H\ominus zH\),
no tilt on the other axis, and \(c_*=K_0^{-1}\), or with
the roles reversed. In the single coordinate case the
upper endpoint of the first clock accounts for the increase
of the profile in (20) in expectation when the observations
run out to the boundary.

## 2. Comparing two arbitrary stops

Let \(i\le j\) be two stopping times of the chain. At
each use the analytic residual \(q_i,q_j\) of (APH2),
bounded by \(1+o(1)\) with imaginary parts uniformly \(o(1)\).
In the full square norm,
\[
    R_i1=q_i+o(1),\qquad R_i1=1-X_i.
\]
Indeed \(q_i\in D_i\mathcal H_i\), and the second line of
(APH2) shows that the projection of \(1-q_i\) on this
space is \(o(1)\) by the indicator approximation. The
single-coordinate proof uses \(q_i=1-Q_{b_i}^{\rm slice}\)
and only its single pole cancellation.

If a scalar multiplication \(M_q\) preserves a closed
subspace, the commutator with its orthogonal projection
has norm at most \(2\|\Im q\|_\infty\). In fact one
off-diagonal block vanishes and the other is bounded by
\(\|M_q-M_q^*\|\). For \(q_i\), this applies both to
\(\mathcal H_j\) and \(D_j\mathcal H_j\), so that
\(\|[Q_j,M_{q_i}]\|=o(1)\). Also \(q_i Z_i=o(1)\) in
joint second norm. In fact \(q_i\mathcal H_i\subset
D_i\mathcal H_i\), so \(Q_i q_i Z_i=0\), and use the
commutator. These facts also apply at \(j\).
It follows that
\[
 \boxed{\quad
     q_i(Z_j-Z_i)=Q_j F^*(X_j-X_i)+o_{L^2}(1).
                 \quad}                                        \tag{EAI2}
\]
Here the expression on the right means projection of
pointwise multiplication of the scalar increment by the
column \(F^*\). To see the identity replace \(X_j-X_i\)
by \(q_i-q_j\), commute each multiplier and use the two
vanishing terms just proved.

The map \(u\mapsto Q_j F^*u\) is bounded below by \(c_*\)
on \(\mathcal K_j\). To check it at the current centers
choose two disk columns \(Y_b(w),Y_c(z)\) of norm at most
\(K_0\), inverting the slices. The column
\(Y=Y_b+(1-FY_b)Y_c\) satisfies \(1-FY\in D_j A\)
and \(\|Y\|_\infty\le c_*^{-1}\). Choices may be made Borel
by local correction for each parent. Compression to the
orthogonal complement of the invariant subspace
\(D_j\mathcal H_j\) inside \(\mathcal H_j\) respects
products of analytic multipliers. Equivalently their
adjoints on \(\mathcal H_j\) preserve \(\mathcal K_j\).
The compressed product is the identity, giving the lower
bound by adjoints. Use a single column in the one-axis
case. Since \(\mathcal K_i\subset\mathcal K_j\),
(EAI2) yields
\[
 c_*^2\|X_j-X_i\|^2\le\|Z_j-Z_i\|^2+o(1)
                                                     \tag{EAI3}
\]
uniformly for arbitrary pairs of stops. This argument
does not replace the later adjoint by the earlier one.
All small errors are on one pair of stops, without a
factor counting the possible values.

## 3. Passing from optional pairs to cumulative drift

Write \(B_i^Y=\mathbb E[|Y_i|^2\mid\mathcal F_i]\).
These two processes are submartingales in \([0,1]\)
by conditional projection and the pointwise bounds on
the inputs. Their predictable increasing parts are exactly
\(A_i^Y\). Indeed orthogonality of the projection difference
to the earlier space can be tested also against earlier
bounded scalar history multipliers. This proves the assertion
by conditional expansion of the square.

For \(B=B^Z-c_*^2 B^X\), (EAI3) says
\[
    \sup_{\tau\le\sigma}
           \mathbb E(B_\tau-B_\sigma)\le\varepsilon,\qquad
                        \varepsilon=o(1).
\]
For clarity the following argument keeps all constants
independent of the finite horizon. Define a bounded
submartingale \(L\) backwards by
\[
  L_n=B_n,\qquad
  L_i=\min(B_i,\mathbb E[L_{i+1}\mid\mathcal F_i]).
\]
At a stopping time \(\tau\), the first contact \(L=B\)
at or after \(\tau\) attains the conditional infimum of
future stopped means. This follows from the recursion and
optional sampling of the process stopped at contact.
Consequently \(D=B-L\ge0\) has \(\mathbb E D_\tau\le
\varepsilon\) at every stop. Stopping at its first crossing
of \(t\) gives \(\Pr(\max_i D_i\ge t)\le\varepsilon/t\).
In particular \(\mathbb E\max_i D_i^2\le4\varepsilon\),
using \(D\le2\).

For any submartingale \(S\) with \(|S|\le1\) and increasing
predictable part \(A_0=0\), one has
\(\mathbb E A_n^2\le8\). Indeed
\[
  \mathbb E A_n^2\le 2\mathbb E\sum_{i=1}^n A_i\Delta A_i
       =2\mathbb E\sum_{i=1}^n A_i\Delta S_i
       \le4\mathbb E A_n\le8
\]
by predictability and summation by parts. Thus the drift
\(V=A^Z-c_*^2 A^X-A^L\) of \(D\) has total variation
bounded in second norm. Expand the scalar squares of \(D\)
and use \(D_n=0\) to obtain
\[
  \mathbb E\sum_i|\Delta D_i|^2
       \le 2\mathbb E\left[\max D_i
                        \sum_i|\Delta V_i|\right]\le C\sqrt\varepsilon .
\]
The martingale part after subtracting its initial value
has final squared norm bounded by the same quantity, since
conditional centering decreases second norm. Doob's inequality
therefore gives \(\mathbb E\max_i|V_i|\le C\varepsilon^{1/4}\).
As \(A^L\) is increasing, (EAI1) follows. This step avoids
summing the separate error terms of (EAI3).

## 4. Scope

The same proof gives (EAI1) for each moving row with
uniform compressed right inverse bound at the chosen
product ideals, in place of \(F\) in the definition of
\(Z\). The filters and law must still be supplied by the
original hypothesis. Nothing in (EAI1) forces the second
clock to have small total mass. For example the corrected
row has the complementary description (FSP5) as an exact
new component orthogonal to all earlier analytic choices,
and its total input norm need not be small. A bound forcing
small energy for enough of these tests would be needed
to deduce strictness.

### Checks

Independent finite checks used \(w=z^r\),
\(r\in\{1,2,3,5,12\}\), with 150 normalized complex
polynomials of degree at most 36. In the ordinary Hardy
realization \(T_w=T_z^r\), quadrature of the two Poisson
weights on 1024 points checked the residual norm, first
\(r+1\) weighted moments, fixed complement, and composition
in (FSP1)–(FSP2). A one-step check of (FSP4) used the mean
over 56 disk-automorphism images of a circle of radius 0.4
in one coordinate selected at each pair. The maximum
absolute discrepancies were below \(10^{-12}\). On 300
binary trees of depth at most 12, backwards construction
of two bounded submartingales and the contact recursion
checked the displayed fourth-root rate against enumeration
of the maximal cumulative deficit along every branch.
These are diagnostics, not proofs or tests of the corona
conjecture.
