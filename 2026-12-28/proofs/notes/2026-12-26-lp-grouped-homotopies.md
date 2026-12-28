# Grouped homotopies and reciprocal weights for every finite Hardy exponent above one

26 December 2026. Working proof, extending
[(PR1)–(PR7)](2026-12-26-polynomial-relations-on-grouped-variables.md)
and using the unweighted product formula in
[the base estimate](2026-12-26-lp-paraproduct-weights.md).
The estimates below are for fixed \(1<p<\infty\). The constants
can depend on \(p\); there is no endpoint assertion at \(p=\infty\).

## 1. A norm on the slots of the grouped variable

Keep \(D(z,t),S_d(t),P(z,t),m,\delta,k\) as in (PR1).
In particular \(t=w^d\), the polynomial \(P\) is monic of
degree \(k\) with bounded analytic coefficients in \(z\) and
all its roots are in a disk of individual radius \(r<1\).
Use the norm
\[
       \|(x_j)_{0\le j<d}\|_{E_{d,p}}=
                  \Big\|\sum_{0\le j<d}x_j w^j\Big\|_{L^p_w}.
\]
For any \(|a|=1\), evaluation on the roots of \(w^d=a\)
is an isomorphism onto \(\ell^p\) with uniform probability
norm and both bounds depending only on \(p\). This is the
classical Marcinkiewicz-Zygmund inequality for degree \(d-1\)
on \(d\) roots, e.g. [Ortega-Cerdà and Saludes, (1), p. 1](https://arxiv.org/pdf/math/0507533#page=1),
followed by rotation. The case \(d=1\) is immediate. One
can also derive the lower sampling estimate by duality:
pair the polynomial with a function of norm one in \(L^{p'}\),
cut the latter to frequencies \(0,\ldots,d-1\) by the Riesz
projections, and use exact quadrature for the pairing and the
upper sampling estimate at \(p'\). The upper estimate follows
by the submean inequality on disjoint disks of radius \(c/d\)
at the nodes: the radial \(p\)-means up to \(1+c/d\) are
bounded by \(e^{cp}\) times the boundary mean by reversing
the polynomial outside the disk.

Consequently the grouped operators \(R=F(z,S_d(t))\) and
\(D=\iota_R\) are uniformly bounded on the corresponding
finite direct sums of these spaces, first for \(|t|=1\)
and then in the disk by the maximum principle. Direct sum
norms in the exterior indices can change by constants depending
only on \(m,p\). Furthermore, for any individually bounded
positive weight \(W(z,w)=V(z,w^d)\) with bounded reciprocal,
grouping identifies the analytic product spaces with
equivalence constants depending only on \(p,m\):
\[
  \Big\|\sum_{j<d}w^j h_j(z,w^d)\Big\|_{L^p(W)}
          \asymp_p \|(h_j)_{j<d}\|_{L^p(V;E_{d,p})}.            \tag{GH1}
\]
For the scalar assertion average over the \(d\) roots
at each \((z,t)\) and integrate. Polynomials give density
and onto-ness in the analytic closures.

## 2. The zero parameter without Hilbert space lifting

There exists a bounded analytic homotopy \(S^0(z)\) for
\(D_0(z)=D(z,0)\), with norm bounded by \(C_{m,p,\delta}\)
on these spaces independently of \(d\). This construction is
simultaneous for every finite list of exponents, in fact the
same formulas apply to all \(p\).

Use the unweighted product operator on cycles
\[
         Lh=H_z\wedge h+\iota_F P_{<0}^w(B\wedge h).
\]
It acts at each fixed first-coordinate boundary point with
\(L^p_w\) norm bounded by \(C_{m,p,\delta}\), by the Riesz
projection bound, and sends analytic cycles to analytic solutions
by Section 4 of (LP1). Write \(\partial=\iota_F\) before
grouping. Lift an analytic \(D_0\)-cycle \(u(z)\) to the
polynomial \(h(z,w)\) of degree below \(d\) that its entries
describe. Then
\[
            v=w^{-d}\partial h,\qquad
            h'=h-w^d Lv,\qquad
            {\cal R}u=P_{[0,d)}^w Lh'                           \tag{GH2}
\]
are analytic. Indeed \(\partial h\) is divisible by \(w^d\)
by the cycle assumption in the quotient, \(\partial v=0\),
and \(\partial h'=0\). At degree zero take \(v=0\).
Thus \(D_0{\cal R}u=u\) in the quotient, identifying the last
polynomial with its list of coefficients. At top degree a
closed \(h'\) vanishes, forcing \(u=0\). All maps are linear
on the indicated inputs, with a pointwise-in-\(z\) bound
\(\|{\cal R}u(z)\|_{E_{d,p}}\le C_{m,p,\delta}
\|u(z)\|_{E_{d,p}}\) for a.e. boundary \(z\). The last
projection is the difference of two shifted Riesz projections.
The formula also makes clear the pointwise dependence in \(z\),
including for nonconstant analytic inputs.

Build the homotopy successively from degree zero. If identities
through degree \(j-1\) have been arranged, the operator
\(Q_j=I-S^0_{j-1}D_{0,j}\) has range in the \(j\)-cycles
and equals the identity there; start at \(Q_0=I\).
Apply (GH2) to its finitely many columns, viewed as analytic
functions of \(z\). The resulting matrix has analytic entries
and solves \(D_{0,j+1}S^0_j=Q_j\). By the pointwise linear
bound for every constant input vector, using a countable
dense set of vectors, its a.e. operator norm is bounded by
\(C_{m,p,\delta}\|Q_j\|_\infty\). This gives the same analytic
bound in the disk by scalar pairings. There are at most \(m\)
steps. In particular no estimate obtained by summing over
\(d\) columns is used. The boundary fields are chosen once
for this row, independently of \(p\) and of the inputs.

## 3. All parameters modulo the relation

There is an analytic degree \(+1\) operator \(S\) with
\[
    D S+S D=I+P E,\qquad E\in H^\infty,\qquad
        \|S\|_{\infty,E_{d,p}}\le C(m,k,\delta,p).                \tag{GH3}
\]
Use the product algebra and central-element test of Sections
2–4 of (PR4)–(PR6), with matrices normed on \(E_{d,p}\).
The scalar quotient division (PR3) is unchanged. The matrix
ideals are closed as there, by the individual annular scalar
bound. Here are the details that depend on the choice of norm.

For \(0<|a|\le1\), diagonal matrices in the coefficient basis
with diagonal entries \(\gamma_j\) have norm at most
\[
   C_p\big(|\gamma_{d-1}|+
                    \sum_{j<d-1}|\gamma_{j+1}-\gamma_j|\big)
\]
by writing them as sums of initial projections. In particular
the matrices \({\rm diag}(1,u^{-1},\ldots,u^{-(d-1)})\) and
their inverses are bounded for \(u=\exp(\log a/d)\) with a
fixed choice of the logarithm at this nonzero \(a\), with
bounds depending on \(p,a\) alone. Conjugation takes \(S_d(a)\)
to \(u S_d(1)\). The sample map at 1 diagonalizes \(S_d(1)\)
and is uniformly invertible by Section 1. The disk homotopies
on the \(d\) scalar branches therefore have bounded direct
sum in this norm. At \(a=0\) use Section 2. For a fixed interior
\(a\) the difference \(D(z,t)-D(z,a)\) is \((t-a)\) times a
uniformly bounded operator by the Cauchy estimate. This is
(PR4) at the interior parameters.

At \(|a|=1\) use samples at \(a\) instead, and near \(a\)
choose \(u=\exp(\log(t/a)/d)\) with logarithm zero at 1.
The same variation estimate bounds the two conjugating
operators **minus the identity** by \(C_p|t-a|\).
In sample coordinates the diagonal entries of the conjugated
row are the scalar rows \(F(z,u\lambda_j)\) with
\(\lambda_j^d=a\). They have length between \(\delta\) and
one for \(t\) in the disk. Returning from the near-identity
conjugation changes the row by \(O_{p,m}(|t-a|)\).
Extracting the diagonal in the sample coordinates is
contractive with matching direct \(\ell^p\) sums over the
nodes. This proves the estimates of (PR6) in these norms.
As there, the diagonal scalar rows \(h_j\) of the original
row in fixed sample coordinates give gapped rows
\((h_j,t-a)\) on the whole bidisk. Apply (PR3) and take
the direct sum of the wedge homotopies modulo \(P,t-a\).
The off-diagonal quotient by \(t-a\) is bounded by these
estimates and the global bound away from \(a\).

The central-element test now gives (GH3). For a fixed finite
set of exponents one can use the maximum of the corresponding
operator norms in the product algebra. Every step above works
simultaneously, with the maximum of the finitely many constants
at each step. The result supplies bounded representatives,
with no asserted uniform bound on \(E\).

## 4. Weighted transfer

Suppose \(W\) as in (GH1) has all-degree solution bound \(K\)
in the analytic \(L^p(W)\) closure. Then
\[
       W|P(z,w^d)|^{p},\qquad W|P(z,w^d)|^{-p}
       \quad\text{have bound } C(m,k,\delta,p)(1+K).             \tag{GH4}
\]
In grouped coordinates \(S\) acts boundedly on all three
spaces by (GH1). For a cycle \(h\) in the denominator weight
solve \(Da=(h-DSh)/P\) in the base and take \(Sh+Pa\).
For the numerator solve \(Da=Ph\) in the base and take
\((a-DSa)/P\). Analytic divisibility follows from (GH3) in
both cases, exactly as for (PR7). Multiplication or division
by \(P\) transfers the norms since the exponent is \(p\).

Under the same rotation symmetry, one can start from (LP2).
Allow finitely many positive or negative powers of monic
polynomials as in (PR1), all in the **same** grouped variable
and with bounded total degree and bounded absolute exponents.
For a negative exponent \(-a\), put \(|P|^{np-a}\) into
the base with integer \(n\ge a/p\), and use \(n\) denominator
steps. Positive powers belong to the base. Factor pointwise
in \(z\), using \(|t-\lambda|=|1-\bar\lambda t|\) on the
circle. The bound is independent of the radii and collisions.
In particular for
\[
                  W=\frac{U(z,w^d)}{|P(z,w^d)|^2}               \tag{GH5}
\]
where \(U\) is a measurable family of positive trigonometric
polynomials of bounded degree with individual two-sided bounds,
factor \(U\) in the circle variable as in (PR7) and apply
the preceding result. When there is no uniform lower bound
in a family, the estimates are still uniform so long as each
individual weight satisfies its own two-sided bounds. The cost
depends on the fixed degrees, exponent, length and gap.

By Section 4 of [the conditional moment note](2026-12-26-rational-conditional-moments.md),
using Jensen in \(L^p\) and reflexivity, (RM2) holds in the
analytic \(L^p(\nu)\) closure for every \(1<p<\infty\).
This includes singular laws. There is no claim of boundedness
as the exponent, rank, or starting index tends to infinity.
