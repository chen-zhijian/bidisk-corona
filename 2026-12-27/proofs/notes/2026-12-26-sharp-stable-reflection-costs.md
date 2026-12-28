# Sharp stable reflection costs assuming the non-strict endpoint

26 December 2026. Work with the same \(m,\delta,d,e,F,Q,P\)
as [Bounded bidegree inner levels](2026-12-26-bounded-bidegree-inner-levels.md).
Assume \(S_z\le1\) for the parent class. Then
\[
         \mathcal S(\{\psi(P):Q\text{ as there},\
                     \psi\in{\rm Aut}(\mathbb D)\})\le1,         \tag{SR1}
\]
with equality if uniform division by the parents fails.
Here \(\mathcal S\) is the limiting cost of the auxiliary
coefficient with uniform finite primary budget for each fixed
slack. The proof uses (P9) and the packing argument after (P10)
in [Frequency projections](2026-12-26-physical-projections.md)
for the disk coordinates, and the arguments (IP3)–(IP5) in
[Inner products and automorphisms](2026-12-26-inner-products-and-automorphisms.md).
No normality statement for the whole scalar multiplier algebra
is required.

Work throughout with regular probabilities \(\sigma_j\) and
singular sequences \(x_j\), meaning bounded analytic vectors
with \(\|M_{F_j}^*x_j\|\to0\). Dimensions in this note are fixed
unless indicated. For an inner function \(P\) put
\[
        h_P(x)=\bar P x-M_P^*x,\qquad
        d_P(x)=\|h_P(x)\|^2=\|x\|^2-\|M_P^*x\|^2 .
\]
The two expressions concern physical \(L^2\) and the analytic
closure, respectively. By the criterion of [098, Proposition 1]
and the passage to regular probabilities after (P10), it suffices
to show \(d_P(x)\to0\) on all such sequences. We absorb \(\psi\)
in the stable denominator as in (BI1). The case \(e=0\) follows
from (IP6).

## 1. A matrix realization of the boundary roots

Use the roots \(b_k=b_{t,k}\) from (BI5) for one fixed sign.
There is a rational matrix \(B\) of size \(e\), analytic on
the closed disk and unitary on the circle, with characteristic
polynomial \(\prod_k(X-b_k(z))\). For clarity, a construction
is given here. Let \(C(z)\) be the matrix of multiplication by
the root variable on the monomial basis modulo this monic
polynomial. For \(|z|=1\) evaluation at the roots gives an
invertible Vandermonde matrix \(V=(b_k^l)_{k,0\le l<e}\),
and \(VC=\operatorname{diag}(b_k)V\). Hence
\(G=V^*V\) is positive definite and \(C^*GC=G\) there.
The entries of \(G\) on the circle are rational without circle
poles, by the power sums for positive and negative exponents,
using the unimodular roots.

One can write \(G=S^*S\) there with \(S,S^{-1}\) rational and
analytic on the closed disk. First obtain a rational factor
free of poles and determinant zeros on the circle by triangular
elimination. A positive scalar rational pivot on the circle
has the form \(|s|^2\) with \(s\) rational, by pairing the
divisor under reflection in the circle, including 0 and
infinity. Indeed reflection fixes the rational function after
conjugation, the total multiplicities on either side balance
separately, and the remaining scalar ratio on the circle is
positive. Taking the first row \(s,\,G_{1,2:e}/\bar s\)
on the circle leaves the positive Schur complement. Continue
inductively. Clear interior poles of the resulting factor by
scalar Blaschke factors on the left. At any remaining interior
determinant zero \(a\), rotate the rows by a constant unitary
to make one row vanish there, then divide that row by
\(\beta_a\). This removes one determinant zero without adding
poles or changing the boundary Gram matrix. The process is finite.
Now \(B=S C S^{-1}\) has the asserted properties, and is
contractive on the closed disk. No uniform bound on \(S\)
or its inverse is used.

## 2. Powers of the matrix on singular vectors

For \(v=(v_1,\ldots,v_e)\) a singular sequence componentwise,
we prove for \(T_B=M_{B(z)}^*\)
\[
  \|v\|^2-\|T_B v\|^2=o(1),\qquad
  \sup_{n\ge1}(\|T_B^n v\|^2-\|T_B^{2n}v\|^2)=o(1).              \tag{SR2}
\]
In the Wold model for the scalar coordinate \(z\), write
\(X\) for the function of \(v\). By (P9) applied to the fixed
number of scalar entries, for every matrix disk contraction
\(A(z)\) of size \(e\),
\[
 \|M_A^*v\|^2
    =\int_{\mathbb D}\|(A(u)^*\otimes I)X'(u)\|^2
                    \log(1/|u|^2)\,dA(u)+o(1).
\]
The measure \(\|X'(u)\|^2\log(1/|u|^2)dA(u)\) has total mass
\(\|v\|^2+o(1)\). For any bounded fixed list of scalar disk
functions, it is concentrated to within \(o(1)\) on the inverse
image of any fixed neighborhood of their simultaneous rescaled
constant limits, as proved after (P10). One may use all possible
limits over the given family, or pass to subsequences and use
subsequential limits for the sequence itself. In the latter
case the packing contradiction first discards a finite prefix.

Take any sequence \(n\ge1\). For bounded \(n\) we can take it
constant on a subsequence. In a simultaneous constant limit of
the entries of \(B\), the matrix limit is unitary, since its
determinant is a limit of degree at most \(d\) disk Blaschke
products by (BI5), and is constant. For \(n\to\infty\) write
\(n=e l+r,\ 0\le r<e\), with \(r\) fixed on a subsequence.
Use the entries of \(B,B^l\). At any simultaneous constant
limit \(U,C_0\), \(U\) is again unitary and the contraction
\(C_0\) has all eigenvalues in \(\{0\}\cup\mathbb T\).
Indeed an eigenvalue \(0<|\lambda|<1\) would give a zero
rescaled limit of \(\det(B^l-\lambda I)\), excluded by
(BI3). The unimodular eigenspaces of a contraction reduce
it, by equality in the norm inequality. On their orthogonal
complement the remaining operator is nilpotent of order
at most \(e\). Thus \(C_0^e\) is unitary on one summand
and zero on the other. As \(U\) commutes with \(C_0\),
it preserves this splitting. In particular
\(C_0^e U^r\) and its square have adjoints of identical
norm on each vector. This explains why the exponent \(l\)
is used, since information on the spectrum of a single
power would not remove its possible nilpotent part.

The limits just described enforce the two norm comparisons
in (SR2) by continuity of the finite matrix products and the
energy concentration, using \(B^n=(B^l)^e B^r\). More explicitly,
on any sufficiently small fixed neighborhood of the compact
set of constant limits the differences of the relevant positive
matrices are arbitrarily small in operator norm. Its complement
has energy \(o(1)\). First take the sequence limit and then
the neighborhood tolerance to zero. This proves (SR2).

## 3. From matrix powers to the symmetric product

The matrix \(W=w B(z)\) is inner on the bidisk. Its multiplier
is an isometry. The two comparisons (SR2) hold for \(T_W\),
by telescoping with the scalar powers in \(w\) as in (IP3)–(IP4).
Indeed all intermediate vectors are still singular
componentwise, by commutation with the parent adjoints.
The Wold proof of (IP5) works for this isometry, so uniformly
in \(\gamma\in\mathbb D\),
\[
                \|M_{\beta_\gamma(W)}^*v\|^2
                                      =\|v\|^2+o(1).             \tag{SR3}
\]
The rational functional calculus uses a scalar parameter and
commuting polynomials in the one matrix \(W\).

The same conclusion holds for the scalar determinant
\[
             \det\beta_\gamma(W)
                       =\prod_k\beta_\gamma(w b_k(z)).
\]
Here is a direct justification of taking the determinant.
Tensor a scalar singular vector with the unit alternating
tensor in \((\mathbb C^e)^{\otimes e}\). Apply the multiplier
adjoint matrix on one tensor factor at a time, each time
on the same analytic Hilbert space and leaving the other finite
factors unchanged. At each step the squared norm changes by
\(o(1)\) by (SR3) and all components are still singular.
The scalar multiplier adjoints of the entries commute.
The alternating tensor is therefore carried into itself
times the determinant of the transposed adjoint matrix of
entries, which is the adjoint of the determinant multiplier.
This proves \(d_{R_\gamma}(x)=o(1)\) for (BI2) from (BI5).
It follows for the product \(H\) in (BI10) by boundedly many
successive applications.

## 4. Selecting a scale with positive loss

We give the adaptation of (RS1) needed here. Suppose
\(\|x_j\|=1,\ \|M_{F_j}^*x_j\|\to0,\ d_{P_j}(x_j)\ge c>0\).
For any lists of at most \(L\) points there exist a subsequence,
charts \(Z_j\), a regular point \(\zeta\) as in (RS1), and
singular unit vectors \(y_j\) physically concentrated at
\(Z_j=\zeta\) as there, with
\[
                         d_{P_j}(y_j)\ge c'>0.                  \tag{SR4}
\]
This assertion works for arbitrary scalar algebra inner \(P_j\).

Use the charts and weights of (RS2) in
[Selecting a regular boundary scale](2026-12-26-selecting-regular-boundary-scales.md).
Write \(A_i=\xi_i D_i\), and note that in fact
\(\sum_i|A_i|\le C_L\) by the same two geometric series.
For each instance take a finite initial list so large that
\[
           \sum_i\int |A_i|^2 |h_P(x)|^2\,d\sigma
                                            \ge c_L c/2 .
\]
Indeed the lower bound in (RS2) holds on the circle off
finitely many points by the same argument, and the
probability is regular.

Every signed sum \(s=\sum_i\varepsilon_i A_i\),
\(\varepsilon_i=\pm1\), has norm uniformly bounded. There is
a scalar disk Blaschke product \(\Theta\) with zeros among
0 and the chart centers \(a_i\), with bounded multiplicity
per chart, for which \(\Theta\bar s\) on the circle extends
to a uniformly bounded disk algebra function. To see this,
each \(A_i\) for \(i\ne0\) has denominator
\((1-\bar a_i z)^{L+3}\) and numerator of degree at most
\(L+2\), allowing common factors, and \(A_0\) is polynomial
of degree at most \(L+1\). Clear the reflected poles separately
by corresponding Blaschke factors. The analytic extension
has the same boundary norm.

These products have no constant rescaled limits of modulus
less than one. First, the zeros are on a bounded number of
hyperbolic geodesics so the angular argument of (UL5)
excludes nonzero interior constants. Second, the zeros
satisfy
\[
             \sup_{u\in\mathbb D}\sum_\alpha
                        (1-\rho(u,\alpha)^2)\le C'_L .
\]
Indeed for a radial chain of depths \(t=2^{-k}\) each term
is bounded by \(4\min((1-|u|)/t,t/(1-|u|))\), using the
disk formula and \(|1-\bar\alpha u|\ge\max(t,1-|u|)\).
Equivalently the chains split into a bounded number of
uniformly interpolating groups by coloring as in (UL5).
For a direct exclusion of a local zero limit, after any
recentering there are at most \(C''_L\) zeros of modulus
below \(3/4\). Some point of the half disk stays a uniform
distance from all these zeros by the area bound. At that
point all pseudohyperbolic distances are bounded below,
so the sum of their negative logarithms is bounded by
the displayed estimate. Thus a locally uniform zero
limit is impossible.

It follows from (P10) and the packing argument that
\(\|\bar\Theta x-M_\Theta^*x\|=o(1)\). The same holds for
\(M_P^*x\), another singular sequence. Multiplying by
\(\Theta\bar s\) and projecting shows
\[
    \|M_s^*x-\bar s x\|
       +\|M_s^*M_P^*x-\bar s M_P^*x\|=o(1)
\]
uniformly in the signs. By commutation,
\(h_P(M_s^*x)=\bar s h_P(x)+o(1)\). Taking expectations
of squared norms for independent signs gives
\[
   \sum_i d_P(M_{A_i}^*x)
              =\sum_i\int |A_i|^2|h_P(x)|^2\,d\sigma+o(1)
              \ge c_L c/2+o(1).                                \tag{SR5}
\]
All sums here are finite with no uniform cardinality
assumption. A bounded squared sum of the main terms follows
from (RS2), so the norm errors give the stated squared errors.

Select \(v\) as the normalization of \(M_{\xi_i}^* x\)
on one chart as in (RS3), now using (SR5) in the last
sum. More precisely the total squared norms are bounded
and the sum of their squared parent errors is \(o(1)\).
The components with relative error above a sufficiently
slowly decreasing threshold have total squared norm \(o(1)\).
Their contribution to (SR5) is \(o(1)\) since \(\|D_i\|\)
is uniformly bounded. Thus the normalized selection is
singular and has \(d_P(M_{D_i}^*v)\) bounded below.

Pass to a subsequence on which the folded chart parameters
converge as in (RS4). Write \(Z\) for the selected chart,
\(D(z)=p_j(Z(z))\) for its corresponding polynomial expression,
and \(p_j\to p\) uniformly on the circle. Take weak limits
\[
              Z_*(|v|^2\sigma)\to\mu,\qquad
               Z_*(|h_P(v)|^2\sigma)\to\nu.
\]
For each fixed analytic polynomial \(q\), and also for
\(q=p_j\), one has
\[
   M_{q(Z)}^*v=\overline{q(Z)}v+o(1),\qquad
   h_P(M_{q(Z)}^*v)=\overline{q(Z)}h_P(v)+o(1).
\]
This follows from (IP6) for the automorphism, iterating
a fixed number of times or applying it to its bounded powers,
on \(v\) and \(M_P^*v\). Thus \(\int|p|^2d\nu>0\), and
\(\nu\le\mu\) by the contraction \(h_P\) tested on these
vectors for fixed \(q\). Every nonnegative continuous test
on the circle is uniformly approximable by such \(|q|^2\)
by approximating its square root with a Laurent polynomial
and shifting by a monomial.

Choose \(\eta>0\) sufficiently small that
\(\int|p|^2d(\nu-\eta\mu)>0\). The support of the positive
part of this signed measure contains some \(\zeta\) with
\(p(\zeta)\ne0\). In every neighborhood there is a
nonnegative continuous function \(f\) supported there
with \(\int f\,d\nu>\eta\int f\,d\mu\), by regularity.
Its \(\mu\)-integral is positive. For shrinking neighborhoods,
approximate \(f\) by \(|q|^2\) as above with errors arbitrarily
small relative to that integral and to the strict margin.
For each fixed choice take sufficiently late members and
normalize \(M_{q(Z)}^*v\). Diagonal selection gives singular
unit vectors physically concentrating at \(\zeta\) with
loss at least \(\eta/2\). The limit of the physical squared
distance for each polynomial is
\(\int |s-\zeta|^2|q|^2d\mu/\int|q|^2d\mu\), which can
be made arbitrarily small by the choices just specified.
Since \(p(\zeta)\ne0\), the point is separated from the
exceptional list after recentering. This proves (SR4).

## 5. Conclusion

Apply (SR4) with the exceptional lists for the stable
reflections. Make \(H,L,\theta\) as in (BI9)–(BI10).
All estimates in those steps use only the separated regular
point and physical concentration. In addition \(M_P^*y\)
is physically concentrated there in the unnormalized sense.
Indeed \(M_Z^*y-\bar\zeta y=o(1)\) by projection, so the same
relation holds with \(y\) replaced by \(M_P^*y\), by
commutation. Expanding the squared physical distance using
the pairing proves the assertion. Since \(|L|\le1+C|Z-\zeta|\)
on the torus by its approximation to \(V\),
\[
       \|M_H^*y\|\le \|M_L^*M_P^*y\|+o(1)
                   \le \|M_P^*y\|+o(1).
\]
The left side tends to one by Section 3. This contradicts
(SR4) and proves (SR1).

Consequently (IP3)–(IP6) and (P2)–(P15) extend to these
bounded bidegree reflections, and bounded expression
sizes formed from them, under the hypothesis stated in
each result. In particular the moving projection and
all-radii estimates now apply in these Wold models as well.
The proof uses bounded \(d,e\) in several places. It
does not establish \(S_z\le1\) or exclude failure at equality.

