# Labels and derivative energy

26 December 2026. This is conditional on the assumptions of
[Ordered samples](2026-12-26-order-on-conditional-fiber-samples.md)
(note 180, with notation (OSF3)–(OSF11)). Use the pure \(z\)
model with \(X\) representing 1, \(x(b)=\|X(b)\|^2\), and
\[
        u=\max(0,\min(1,\Re U^0)),\qquad
        \ell=\log(1/|b|^2),\quad dA=d(\Re b)d(\Im b)/\pi .
\]
Thus \(u-U=o(1)\) in \(L^2(\mu)\). For **any moving scalar
contraction** \(g\) in the algebra let \(y_g=M_g^*1\) and
let \(Z_g\) denote its Wold function. The following identity
holds uniformly over all intervals \(I\subset[0,1]\) and such \(g\):
\[
 \boxed{\quad
 \int_{x\in I}\ell\|Z_g'\|^2dA
       =\int_{u\in I}|y_g|^2d\mu+o(1)\le |I|+o(1).
 \quad}                                                        \tag{LE1}
\]
For \(g=1\) the upper bound is attained to within \(o(1)\).
This controls the sum through every region selected by the
norm of \(X\), regardless of how many radial scales it meets.
On the right we use \(u\), the real clipping of the analytic
realization. Closeness of \(u,U\) in the original second norm
alone does not justify switching the two for arbitrary \(y_g\).

## 1. An increasing clock

Use standard planar Brownian motion \(B_s\) from zero, with
generator \(\Delta/2\), stopped at the first exit \(T\). Write
\(\zeta=B_T\). For each individual test \(X\) is a polynomial.
Itô's formula gives
\[
 a_s=2\int_0^{s\wedge T}\|X'(B_v)\|^2dv,\qquad
 x(B_{s\wedge T})=x(0)+a_s+M_s,\qquad
 \mathbb E\sup_{s\le T}|x(B_s)-a_s|^2=o(1).                    \tag{LE2}
\]
Indeed \(x(0)=o(1)\), and the terminal second moment of
the real martingale \(M\) equals
\(\tfrac12\int\ell|\nabla x|^2dA=o(1)\) by (NE2) in
[Normalized energy](2026-12-26-normalized-energy.md),
since \(\|X\|\le1\). Apply Doob's inequality. Here
\(2\mathbb E\int_0^T f(B_v)dv=\int\ell f\,dA\) for positive
functions by the disk Green formula. In particular \(a_T\to1\)
in second norm. Push forward \(da_s\) by \(a_s\) path by path
to obtain Lebesgue measure on \([0,a_T]\). By (LE2), pushforward
of \(\ell\|X'\|^2dA\) by \(x\) therefore tends weakly to uniform
measure, also on intervals uniformly by a finite grid.

Let \(b_t=B_{\sigma_t}\) be the first hit of \(x=t\), for
\(x(0)<t<1\). The comparison of time cutoffs
\[
 \mathbb E\int_0^T
       |\mathbf1_{\{s<\sigma_t\}}-\mathbf1_{\{x(B_s)\le t\}}|da_s
                                                       =o(1)    \tag{LE3}
\]
is uniform in \(t\). Indeed on a path with supremum error \(d\)
in (LE2) the discrepancy requires \(|a_s-t|\le d\) and costs
at most \(2d\).

## 2. The image of a prefix of the label

For fixed rational \(t\in(0,1)\), let \(Y_t\) be the Wold
function of \(R_t\) from (OSF11). With the conditional terminal
sample drawn from \(\mu_\zeta\), (OSF6) and (OSF11) give
\[
             \mathbb E\|Y_t(\zeta)-X(b_t)\|^2=o(1).
\]
In detail the conditional squared norm of a physical analytic
function agrees with that of its Wold function on the circle.
Use a common full-measure set for \(R_t\) and the finite span
of the \(V_b\)'s. The terminal function of \(X(b_t)\) in this
comparison is \(V_{b_t}\) with \(b_t\) held fixed. Since the
indicator is real, the conjugation in (OSF6) makes no difference.
For \(JY=(Y(0),Y')\), the Green isometry, it follows that
\[
           JY_t=(0,\mathbf1_{\{x\le t\}}X')+o(1)               \tag{LE4}
\]
in the full direct sum with \(L^2(\ell dA)\). Indeed the
squared norm of the preceding boundary difference is, after
expectation, the sum of \(\|Y_t(0)-X(0)\|^2\) and
\(2\mathbb E\int_0^T\|Y_t'(B_s)-\mathbf1_{s<\sigma_t}X'(B_s)\|^2ds\)
by the martingale isometry, with the two real directions
\(1,i\). For an analytic Hardy function one can pass to the
terminal value from inner circles by the Green isometry or
polynomial approximation in \(H^2\). Use (LE3).

Consequently for every fixed polynomial \(p\), in Wold notation,
\[
       J(M_{p(U^0)}X)=(0,p(x)X')+o(1).                          \tag{LE5}
\]
Approximate \(p\) uniformly on the real interval by linear
combinations of the rational prefixes and the constant, with
coefficients fixed at any prescribed tolerance. Use (OSF10)–(OSF11)
on the physical side and (LE4) on the derivative side. The same
argument applies to any analytic vectors within \(o(1)\) in
second norm of \(h(U)\) for fixed continuous \(h\).

## 3. Passing through the adjoints

Let \(\Pi\) be analytic projection for \(\ell dA\), and set
\(V_\theta=J^{-1}(0,\Pi\theta\,\partial)\), where \(\partial\)
means analytic differentiation of the input vector. From (L2),
(L5) in [Scalar localization](2026-12-26-scalar-localization.md)
we may use \(\theta=p(x)\) for fixed \(p\), with
\[
 \|M_g^* V_\theta X-V_\theta Z_g\|=o(1),\qquad
       JV_\theta Z_g=(0,\theta Z_g')+o(1).                     \tag{LE6}
\]
Here \(X,Z_g\) satisfy (P1) since \(M_F^*1=o(1)\) in norm
by (19), and analytic adjoints commute.

For clarity on the allowable symbols, \(X\) is an analytic
Hilbert space contraction, so the stops of [020, Section 6,
(11)–(13)] approximate \(X\) to any fixed tolerance by the
last dyadic boundary mean, outside a family of exceptional
boxes of bounded packing. The argument uses the sum of the
squared increments of Hilbert space martingales. On each
exceptional box subdivide by a fixed factor depending on
the tolerance and use values of \(X\) at the subbox centers,
using Cauchy's estimate. Apply \(v\mapsto p(\|v\|^2)\) to the
assigned constants and smooth on balls of radius a fixed
small fraction of the depth. This uniformly approximates
\(p(x)\) by uniform continuity and Cauchy's estimate.
The changed boxes have bounded packing by the edge count in
Section 2 of Scalar localization, and the first derivative
is bounded by a fixed multiple of the reciprocal depth.
This gives (L1) after constant rescaling, with constants
independent of the Hilbert space dimension. Apply (L2),(L5)
before sending the tolerance to zero.

If \(p^\#\) is obtained by conjugating coefficients, then
\(M_{p(U^0)}=M_{p^\#(U^0)}^*+o(1)\) in operator norm, by
(OSF10) and compression of multiplication. Thus it commutes
to \(o(1)\) with \(M_g^*\). Applying (LE5)–(LE6) gives
\[
           J(M_{p(U^0)}Z_g)=(0,p(x)Z_g')+o(1).                 \tag{LE7}
\]
Taking squared norms proves the measure comparison for weights
\(|p|^2\) on both sides of (LE1), since \(p(U^0)-p(u)=o(1)\)
uniformly. The upper bound for that weight is
\(\int_0^1|p(t)|^2dt+o(1)\), by commuting the two operators
and using contractivity of \(M_g^*\) and (OSF10). Approximate
square roots of nonnegative continuous functions, then sandwich
each fixed interval between continuous cutoffs and use the
upper bound on neighborhoods of the endpoints. A finite grid
gives uniformity over intervals with arbitrary endpoint
conventions, including moving singletons. This proves (LE1).

## 4. A stopped version

For any fixed \(t\in(0,1)\) we also have
\[
 \mathbb E\|Z_g(b_t)\|^2
           =\int_{u\le t}|y_g|^2d\mu+o(1).                     \tag{LE8}
\]
To check the clock change with this different derivative, set
\(dA_s^g=2\|Z_g'(B_s)\|^2ds\) up to exit. The harmonic extension
of \(A_g^* X\) has norm at most one and analytic derivative
\(Z_g'\). By the martingale isometry for that harmonic function
its conditional future expected \(A^g\) increment is at most
one at each time, since the other Wirtinger derivative only
adds to the squared variation. Consequently
\(\mathbb E(A_T^g)^2\le2\mathbb E A_T^g\le2\), by integrating
the conditional bound against the adapted density of \(dA_s^g\).
Paths with (LE2) error above fixed \(\epsilon\) therefore cost
\(o(1)\) by Cauchy–Schwarz. On the other paths the discrepancy
in (LE3) requires \(|x(B_s)-t|\le 2\epsilon\), costing at most
\(4\epsilon+o(1)\) in expectation by (LE1). Let \(\epsilon\)
decrease. Since \(\|Z_g(0)\|=o(1)\) by (P3), the stopped
isometry proves (LE8). Equivalently the physical analytic
vector obtained by multiplying \(y_g\) by a sufficiently
slow continuous polynomial approximation to the prefix in
\(u\) has Wold terminal value within \(o(1)\) in second mean
of \(Z_g(b_t)\), by (LE7) and the same comparison. This
last statement uses a diagonal approximation to the step,
with (LE1) controlling its transition band.

These conclusions concern tests already satisfying (19) and
the non-strict endpoint. They give no lower bound on the
energy of a chosen adjoint and no contradiction by themselves.

