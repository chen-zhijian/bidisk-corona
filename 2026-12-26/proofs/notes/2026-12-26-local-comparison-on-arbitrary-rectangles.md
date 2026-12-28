# Local comparison on arbitrary rectangles

26 December 2026. Approximation and endpoint. No assumption on
the slice endpoint or the polynomial degrees. This combines
a local inverse with a moment law for a product ideal, even
if the inverse has no small error off the specified rectangle.
It compares all Borel tests inside at once, not only products.

## 1. A localization for the product of the coordinate ideals

Use \(A=A(\mathbb D^2)\), \(U=\beta_b(z), V=\beta_c(w)\)
with \(b,c\in\mathbb D\). Write \(I=UV A\).
Suppose \(\nu\) is a probability on the torus and
\(R\) is a complex measurable function with
\[
    R\nu\perp I,\qquad |R|\le K,\qquad |R-1|\le d<1
                            \quad\text{on }\operatorname{supp}\chi .
\]
Here \(K\ge1\) bounds \(|R|\) everywhere up to null sets and
\(\chi\ge0\) is smooth in the two circle coordinates \(U,V\).
Put
\[
  C_\chi=4\sum_{j,k\in\mathbb Z} (1+|j|)(1+|k|)
                                             |\widehat\chi(j,k)|.
\]
For \(\alpha=1-(2/\pi)\arcsin d,\ \beta=1-\alpha\) there
exists a single probability \(\sigma\perp I\) with
\[
 \boxed{\quad
  \int_E\chi\,d\nu\le
        2^\beta\alpha^{-\alpha}\frac{K C_\chi}{1-d}
                                   \,\sigma(E)^\alpha
                              \quad(E\ \text{Borel}).\quad}      \tag{LCR1}
\]
At \(d=0\) the right side is interpreted literally.
For a constant or a zero cutoff the claim holds with the
same convention.

To see the localization, let \(H\in a+I,\ \Re H>0,\ a>0\).
At each fixed value of the second coordinate the analytic
function in the first has real part positive and constant
coefficient \(a\). Its nonconstant Taylor coefficients are
bounded by \(2a\), using the Fourier coefficients of the
real part. The analogous fact holds in the second coordinate,
and hence also for all double coefficients. For a monomial
\(U^j V^k\) multiplying \(H\), delete from \(H\) all rows
of indices \(0,\ldots,-j\) if \(j\le0\), likewise the
columns \(0,\ldots,-k\) if \(k\le0\). The remainder after
multiplication lies in \(I\), by division in the disk algebra
along each axis. The deleted part has norm at most
\(4a(1+|j|)(1+|k|)\). Indeed the union is the sum of the
two strips minus their intersection. For both indices
nonpositive the zero row and column are constant \(a\)
and the other entries on the axes vanish. This gives the
bound \(a(1+2|j|+2|k|+2|jk|)\) in that case.
By absolute convergence of the smooth Fourier expansion,
\[
       \left|\int \chi H R\,d\nu\right|\le a K C_\chi ,
 \qquad
       \int \chi(\Re H-d|H|)\,d\nu\le a K C_\chi .             \tag{LCR2}
\]
This uses no positivity of \(R\) outside the cutoff.

For \(Z\in1+I,\ \Re Z>0\), use (LCR2) with \(H=Z^\alpha\)
and \(H=(Z/(t+Z))^\alpha\). As in
[Critical weak exponent](2026-12-26-one-law-at-the-critical-weak-exponent.md)
one obtains, with \(\tau=\chi\nu,\ A_0=K C_\chi/(1-d)\),
\[
  \int \Re Z |Z|^{-\beta}d\tau\le A_0,\qquad
  \tau(|Z|\ge t)\le 2A_0(1+t)^{-\alpha}.
\]
The layer argument (CWE3) and its finite-list separation
apply to any finite positive \(\tau\), without normalization.
They give (LCR1). At \(d=0\) integrate a majorant \(H\)
directly against \(\tau\), use (LCR2), and repeat separation
for the linear tests.

## 2. The original parent and a moving pair of arcs

Let \(F\) have the original gap \(\delta\) and norm at most
one on the closed bidisk. Suppose
\((F-E)\mu\perp A^m,\ |E|\le\epsilon\le1\).
Take two arcs \(J,L\) in the original variables of lengths
\(h,k\) in turns, with \(0<h,k\le1\). For a full circle one
may use any center. With central points \(\xi,\eta\), put
\[
    b=(1-h)\xi,\qquad c=(1-k)\eta,\qquad
    W_{J,L}=hk\int P_b(z)P_c(w)\,d\mu .
\]
This is strictly positive. Assume a single algebra column
\(Y\) with \(\|Y\|_\infty\le B\) satisfies
\[
          |1-FY|\le t\ \text{ on } J\times L
                 \quad\mu\text{-a.e.},\qquad d=t+\epsilon B<1.
\]
Then there exist \(\sigma\perp U V A\) and an absolute \(C\)
such that
\[
 \boxed{\quad
 \mu(S)\le C\frac{1+B}{1-d}\,W_{J,L}\,\sigma(S)^\alpha
       \qquad(S\subset\tfrac12 J\times\tfrac12 L\ \text{Borel}).
       \quad}                                                   \tag{LCR3}
\]
For a full circle the half may be replaced by the whole
circle. Indeed \(U P_b(z),V P_c(w)\) are analytic in their
respective coordinates. Use the probability proportional
to \(P_bP_c\mu\), with \(R=(F-E)Y\) and \(K=1+2B\).
On the original arcs one has \(P_b\asymp1/h,\ P_c\asymp1/k\)
by the formula for the Poisson kernel. In the transformed
circle variables, the half arcs are separated from the
complements of their parent arcs by an absolute positive
distance, since the change of variable has derivatives
\(P_b,P_c\) in turns. Choose smooth cutoffs equal to one
on the half arcs and supported in the arcs, with bounded
\(C_\chi\) in the transformed variables. Constants absorb
\(2^\beta\alpha^{-\alpha}\). This proves (LCR3), including
when the Poisson normalizer is arbitrarily small.

The law in (LCR3) is itself dominated by a sum of one
\(U\)-slice and one \(V\)-slice law by (SRB1) of
[Sharp rectangles](2026-12-26-sharp-rectangle-bounds-for-product-ideals.md).
In particular for \(S=S_1\times S_2\) inside the half arcs,
\[
     \mu(S)\le C\frac{1+B}{1-d} W_{J,L}
                   (|S_1|/h+|S_2|/k)^\alpha .                 \tag{LCR4}
\]
The power of the sum agrees with the global critical exponent
for that value of \(d\). The same estimate controls nonproducts
by their exact-law capacities, as in (LCR3).

For fixed lengths \(h,k\) and separated grids of centers
of mesh comparable to \(h,k\), the sum of \(W_{J,L}\) is
bounded by an absolute constant. This follows on each axis
from \(h P_b\le C(1+\operatorname{dist}(z,\xi)/h)^{-2}\)
in angular distance. One may sum (LCR3) with different
inverses on each rectangle. A column frozen at a single
point has cost at most \(1/\delta\) and works whenever the
row oscillation in the rectangle is at most \(t\delta\).
For polynomials of bidegree at most \((N,M)\) one can thus
use \(h\asymp t\delta/(1+N),\ k\asymp t\delta/(1+M)\)
with sufficiently small absolute prefactors by Bernstein.
Alternatively a slice inverse may permit a full arc in
one coordinate. This uses only the gap of the parent.

The sum of these Poisson weights over many different
scales is not controlled by the elementary fixed-grid
argument. Also, even for identical scales, a positive
analytic graph can have full mass under a slice law.
These are two separate limitations of (LCR3).
