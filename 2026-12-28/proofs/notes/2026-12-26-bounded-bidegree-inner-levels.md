# Uniform inversion on levels of stable reflections of bounded bidegree

26 December 2026. This is a working proof. It uses no endpoint
assumption. Maintain the parent row \(F\in A(\mathbb D^2)^{1\times m}\)
with \(\delta\le|F|\le1\) on the whole closed bidisk. For fixed
nonnegative integers \(d,e\) let \(Q\) range over polynomials of
bidegree at most \((d,e)\) nonvanishing on the **closed** bidisk.
Use reflection with the stated bidegree even if the actual degrees
are smaller. Write
\[
 P=\frac{\widetilde Q}{Q},\qquad
 \widetilde Q=z^d w^e\overline{Q(1/\bar z,1/\bar w)},\qquad
 \beta_c(v)=\frac{c-v}{1-\bar c v}.
\]
Then for all disk automorphisms \(\psi\) there are algebra solutions
\[
              FG+\psi(P)Y=1,\qquad
    \|G\|_\infty,\ \|Y\|_\infty\le C(m,\delta,d,e).              \tag{BI1}
\]
In particular, no bound on the condition number of \(Q\) is
required. Since \(Q-\bar c\widetilde Q\) is again stable and its
reflection is \(\widetilde Q-cQ\), it suffices to treat \(P\) at
zero level. For \(e=0\) this is disk division modulo a product
of \(d\) automorphisms as in (IP1). We assume \(e\ge1\).

The inputs within this project are
[Uniform division on moving levels](2026-12-26-uniform-division-on-moving-levels.md),
[Disk rows](2026-12-26-disk-rows-of-unbounded-length.md) and
[Selecting a regular boundary scale](2026-12-26-selecting-regular-boundary-scales.md).
The first two inputs use disk interpolation and disk corona.
The third gives localization without postulating physical
concentration of an arbitrarily selected adjoint vector.

## 1. A symmetric product bound

Consider a multiset \(b_1(z),\ldots,b_e(z)\) in the closed disk
for \(|z|\le1\), unimodular on the circle, given by a monic
polynomial in the root variable with rational coefficients
analytic on the closed disk. Assume the coefficients have a
common denominator and numerators of degrees at most \(d\),
including that denominator. No analytic labeling is needed.
For all \(\gamma\in\mathbb D\) the functions
\[
                  R_\gamma(z,w)=
                      \prod_{k=1}^e\beta_\gamma(w b_k(z))         \tag{BI2}
\]
admit inverses modulo \(F\) with **both** budgets bounded by a
constant depending only on \(m,\delta,d,e\). Symmetry and
nonvanishing of the denominator show that these are algebra
inner functions. The same uniform conclusion holds for a bounded
number of products of (BI2) by multiplying identities modulo \(F\).

Here is the power argument establishing the bound. For any
\(\alpha\in\mathbb D\),
\[
                 D_\alpha(z)=\prod_k\beta_\alpha(b_k(z))
\]
is a finite Blaschke product of degree at most \(d\), including
unimodular constants. Indeed the numerator after clearing the
common denominator has degree at most \(d\), and the denominator
is nonzero throughout the closed disk. The same degree conclusion
holds after precomposing by any disk automorphism.

Fix \(0<|\lambda|<1\). We claim that
\[
               h_{n,\lambda}(z)=\prod_k(b_k(z)^n-\lambda),
                        \qquad n\ge1                            \tag{BI3}
\]
has no zero local uniform limit after arbitrary precompositions.
Suppose this fails, absorbing the precomposition into the
multisets, and take \(|z|\le1/2\). Some \(v=b_k(z)\) has
\(|v^n-\lambda|=o(1)\) uniformly in the sense of the minimum.
Then some \(n\)-th root \(\alpha\) of \(\lambda\) satisfies
\(\rho(v,\alpha)=o(1)\), for disk pseudohyperbolic distance.
In fact one can write \(v=\alpha\exp(\log(v^n/\lambda)/n)\)
using the branch of log near 1, and
\(1-|\alpha|\ge(1-|\lambda|)/n\). Thus \(|D_\alpha(z)|=o(1)\).

By Schwarz-Pick, such a root has \(|D_\alpha(0)|\le3/4\)
for all sufficiently late instances. The list of these candidates
has bounded size, uniformly in \(n\). Indeed some \(b_k(0)\) has
distance at most \((3/4)^{1/e}\) from \(\alpha\). A fixed
pseudohyperbolic disk around any such \(\alpha\) has Euclidean
diameter at most \(C_e(1-|\alpha|)\) for this radius. Equivalently,
\(\rho(u,\alpha)\le r<1\) implies
\(|u-\alpha|\le 2r(1-|\alpha|)/(1-r)\). Also
\(1-|\alpha|\le\log(1/|\lambda|)/n\). Distinct roots have mutual
Euclidean distance at least \(c_\lambda/n\), so each \(b_k(0)\)
allows boundedly many. Multiplying \(D_\alpha\) over the candidate
list would give finite Blaschke products of bounded degree tending
uniformly to zero on the half disk. Passing to limits of their
individual disk factors gives a contradiction. This proves the claim.

By (DR2), applied to (BI3) divided by \(2^e\), these disk
functions are uniformly invertible modulo \(F\). Indeed if the
quantity \(r\) of (DR2) were zero one could recenter disks of
radii tending to one to get the excluded limit. Equivalently
apply just the scalar packing and interpolation argument there.
We use this conclusion only for fixed \(\lambda\).

If the budgets for (BI2) were unbounded, choose a sequence
with budgets tending to infinity. As in (UL2), take a character
\(\chi\) on \(\ell^\infty(A(\mathbb D^2))\) killing the parent
entries and \((R_{\gamma_j})\). We pass first to subsequences
on which the scalar parameters used below converge. Such a
character cannot be supported at a single index, since each
individual parent has an inverse. Thus it takes the ordinary
limit on convergent scalar sequences.

For **any** positive integers \(n_j\), applying \(\chi\) to
the coefficients of
\(\prod_k(X-b_{j,k}^{n_j})\) gives a monic polynomial all of
whose roots have modulus zero or one. Roots outside the unit
disk are excluded by pointwise bounded inverses at every fixed
\(|X|>1\). Interior nonzero roots are excluded by (BI3).
Also \(|\chi((w^{n_j}))|\in\{0,1\}\) by (UL2). Thus the same
root conclusion holds for the polynomial with roots
\(w^{n_j}b_{j,k}^{n_j}\), by homogeneity of its coefficients.
For \(n_j=1\), zero is excluded too, since \(w\) and \(\prod b_{j,k}\)
are uniformly invertible modulo \(F\), by the coordinate inverse
and the bounded degree disk factorization.

If \(\gamma_j\to0\), (BI2) differs in norm by \(o(1)\) from
\((-w)^e\prod b_{j,k}\), which is impossible. Otherwise pass
to a subsequence with \(|\gamma_j|\) bounded below and choose
\(n_j\) as in (UL3) so that \(\gamma_j^{n_j}\) tends, on a further
subsequence, to a point in the open punctured disk. The identity
\[
 \prod_k\big((w b_{j,k})^{n_j}-\gamma_j^{n_j}\big)
   = R_{\gamma_j}\prod_k D_{n_j,\gamma_j}(w b_{j,k})
\]
uses the disk polynomial quotient of (UL3), of norm at most two.
The last product is symmetric, analytic and uniformly bounded.
After application of \(\chi\) the left side is nonzero and
the right side is zero. This proves the symmetric product bound.

## 2. Boundary levels and a finite exceptional set

Use \(q(z)=Q(z,0)\). For \(|z|=1\) factor
\[
 Q(z,w)=q(z)\prod_{i=1}^e(1-a_i(z)w),\qquad |a_i(z)|<1 .
\]
In fact the reciprocal-root multiset is defined throughout the
closed disk, allowing zeros in the list. With
\(\tau(z)=(-1)^e z^d\overline{q(1/\bar z)}/q(z)\),
on \(|z|=1\) we have
\[
               P(z,w)=\tau(z)\prod_i\beta_{\overline{a_i(z)}}(w).
                                                               \tag{BI4}
\]
In particular \(P(z,0)\) has modulus strictly below one on
the closed disk by the maximum principle. For \(t\in\{1,-1\}\)
define
\[
   \frac{tQ(z,w)-\widetilde Q(z,w)}
        {tQ(z,0)-\widetilde Q(z,0)}
                    =\prod_k(1-b_{t,k}(z)w).                    \tag{BI5}
\]
The denominator does not vanish. For \(|z|=1\) these are the
reciprocals of the boundary level points of the degree \(e\)
Blaschke product (BI4), all distinct by strict angular
monotonicity and nonvanishing angular derivative. For \(|z|<1\)
there are no roots with \(|w|<1\), by the maximum principle.
Consequently (BI5) gives multisets as in Section 1.

We will apply (RS1) with a list of at most \(L(d,e)\) points.
The following details explain the list and the uniformity after
recentring. The roots \(a_i,b_{t,k}\) are defined by monic
equations over \(\mathbb C(z)\) of bounded degrees. For these
equations include all coefficient poles and the zeros and poles
of discriminants of their square-free parts. Include the poles
of the latter coefficients as well. Repeated factors of an
equation are allowed. The square-free part can be computed by
dividing by the gcd with its derivative over \(\mathbb C(z)\)
and making the result monic. The number of rational operations
and the degrees of the resulting numerators and denominators
are bounded in terms of \(d,e\), since the degrees in the root
variable decrease in the Euclidean algorithm and the input
degrees are bounded. Away from this finite list the distinct
roots have analytic labels on any simply connected disk there,
by the simple root theorem and continuation. Multiplicities
are locally constant by the original equation. Include the
reflected list under \(z\mapsto1/\bar z\) to label also
\(a_i^\sharp(z)=\overline{a_i(1/\bar z)}\) near a circle arc.

For the following functions of these local branches,
\[
              \tau,\quad b_{t,k},\quad 1-a_i^\sharp b_{t,k},      \tag{BI6}
\]
include all zeros and poles of every **nonzero** coefficient
of their monic equations, including zeros and poles at infinity.
Use the polynomial having all the indicated values as its
roots, for each of the three types and each \(t\) where relevant.
The last polynomial is obtained by multiplying over all pairs
\((i,k)\), so its coefficients are separately symmetric in the
two lists. Their degrees as rational functions of \(z\) are
bounded in terms of \(d,e\), by the elementary symmetric
polynomial theorem, with only boundedly many terms of bounded
degree. No root type has an identically vanishing constant
coefficient because on the unit circle every value in (BI6)
is nonzero. Include \(\infty\) too. This finishes the original
exceptional list.

Write \(Z=Z_j(z)\) for the charts of (RS1). On a fixed
sufficiently small disk about the limiting circle point
\(\zeta\), all the equations now admit the stated local
labels and coefficient bounds **relative to their values at**
\(\zeta\). In fact each nonzero rational coefficient in (BI6)
is composed with \(Z_j^{-1}\). Its finite zeros and poles
stay a fixed distance from \(\zeta\), and their total number
with multiplicities is bounded. Factoring the rational function
gives uniform upper and lower comparison with its value there.
Reflection is compatible with the change of chart.

Here is an elementary justification of relative derivative
control for any branch \(v\) in (BI6). In its equation
\(\sum_{k=0}^l c_k(Z)v^k=0\) two terms must have comparable
modulus, within a factor \(l\), by considering the largest
term. Thus \(|v|\) lies in one of boundedly many intervals
with bounded endpoint ratio, centered geometrically at
\[
          (|c_p(\zeta)|/|c_q(\zeta)|)^{1/(q-p)},\qquad p<q,
\]
using the coefficient comparisons for the nonzero terms.
A connected component of their union still has bounded endpoint
ratio. By continuity the modulus stays in a single such
component. Cauchy's estimate on a smaller disk now gives
\[
              |v(Z)-v(\zeta)|\le C |Z-\zeta|\,|v(\zeta)| .       \tag{BI7}
\]
The constant may depend on the positive separation in (RS1),
which need only hold on this particular subsequence. No
assumption of a uniformly simple root or of a fixed lower
bound for \(1-|a_i|\) is made.

## 3. Matching a moving zero locally

Suppose (BI1) fails at zero level. Apply (RS1) with \(J=P\)
and the preceding lists. In the chart variable write
\(a_i,b_{t,k},P\) also for the corresponding composed functions.
At \(Z=\zeta\) choose for each \(i\) a sign \(t_i\) and a
branch \(b_i=b_{t_i,k_i}\) such that
\[
          |1-\overline{a_i(\zeta)} b_i(\zeta)|
                              \le 5(1-|a_i(\zeta)|).            \tag{BI8}
\]
Indeed write \(r=|a_i(\zeta)|\). The arc about the direction of
\(\overline{a_i(\zeta)}\) with angular half-width
\(2\arctan(2(1-r)/(1+r))\le4(1-r)\) has Poisson mass
\(2\arctan(2)/\pi>1/2\) at that zero. This follows by
integrating the Poisson kernel using \(\tan(\theta/2)\).
If the zero is 0 choose any direction. The argument of its
Blaschke factor increases by more than \(\pi\) on the arc.
Every other factor has nonnegative argument increase, so the
slice takes at least one of the values \(1,-1\) there.
That level point is \(1/b_i(\zeta)\), giving (BI8).
Selections may repeat.

Set \(\gamma_i=\overline{a_i(\zeta)}b_i(\zeta)\in\mathbb D\).
By (BI7) applied to the last type of (BI6), and by (BI8),
on a fixed arc about \(\zeta\) we have
\[
       |\overline{a_i(Z)}b_i(Z)-\gamma_i|
                        \le C |Z-\zeta|(1-|\gamma_i|).
\]
For \(|b|=1\),
\(\beta_{\gamma}(w b)=b\beta_{\gamma/b}(w)\).
Also for \(u,v\in\mathbb D,\ |w|\le1\),
\[
             |\beta_u(w)-\beta_v(w)|
                       \le 2|u-v|/(1-|v|),
\]
by putting over the denominator \(1-\bar v w\) and using
\(|\beta_u|\le1\). Consequently on a fixed arc and uniformly
in \(w\) on the closed disk,
\[
  \left|\prod_i\beta_{\gamma_i}(w b_i(Z))-\theta P(Z,w)\right|
                     \le C_1|Z-\zeta|,
       \qquad \theta=\frac{\prod_i b_i(\zeta)}{\tau(\zeta)} .    \tag{BI9}
\]
This uses (BI7) on \(b_i,\tau\) and telescoping products of
contractions. Each selected factor is analytic and contractive
for \(Z\) on the inside of the fixed neighborhood and \(|w|<1\),
by (BI5). The estimate (BI9) itself is needed only on the
circle in \(Z\).

## 4. Restoring the other branches

Form the global symmetric product
\[
                 H=\prod_{i=1}^e\prod_{k=1}^e
                         \beta_{\gamma_i}(w b_{t_i,k}(Z)).
\]
By Section 1 it is uniformly invertible modulo the parent.
On the local neighborhood remove from each inner product the
one labeled factor used in (BI9). The remaining product \(V\)
is analytic and bounded by one on the local inside, continuous
up to the boundary for each fixed instance. We need an algebra
multiplier uniformly close to \(V\) on the concentrating part.

Choose a smooth cutoff \(\chi_0\) of the chart variable equal
to one about \(\zeta\), supported in the fixed neighborhood.
On the disk put
\[
   U(Z,w)=\frac1\pi\int_{\mathbb D}
       \frac{(\bar\partial\chi_0)(s)V(s,w)}{Z-s}\,dx_s\,dy_s,
 \qquad  L=\chi_0 V-U+U(\zeta,w).
\]
The cutoff products are defined by zero outside the neighborhood.
The Cauchy transform is continuous on the closed bidisk,
analytic in \(w\), bounded by a constant depending only on
the cutoff, and solves the indicated \(\bar\partial\) equation
in \(Z\). Continuity follows by the uniform local integrability
of the kernel and continuity away from the diagonal.
Near \(\zeta\), \(U\) is uniformly Lipschitz in \(Z\) since
the support of the derivative is separated. Thus \(L\) is
in the bidisk algebra, uniformly bounded, and
\(|V-L|\le C_2|Z-\zeta|\) near \(\zeta\). Composing with
the chart returns an algebra function in the original variables.
We have proved
\[
             |H-\theta P L|\le C_3|Z-\zeta|
                                     \quad\text{on }\mathbb T^2   \tag{BI10}
\]
by (BI9) locally and boundedness off a smaller arc.

For the vectors \(y_j\) of (RS1), multiplication adjoints are
compressions of conjugate multipliers. Hence (BI10) gives
\[
   \|M_H^*y_j\|\le \|L\|_\infty \|M_P^*y_j\|
          + C_3\|(Z_j-\zeta)y_j\|_{L^2(\sigma_j)}\longrightarrow0.
\]
But \(\|M_F^*y_j\|\to0\) also. Taking adjoints in the bounded
identities for \(F,H\) contradicts \(\|y_j\|=1\). This proves (BI1).

## Consequences and limits of the argument

By (UL1)–(UL6) all the nonzero level power conclusions and
the origin-law conditional inverse for \(P(0,0)=0\) apply.
The constant is independent of the parent coefficients,
the auxiliary coefficients and the measure. It can depend
on both degrees \(d,e\). The proof does not assert that
its cost at zero is one under \(S_z\le1\). In particular it
does not give unrestricted approximation, strictness at
the endpoint, or a uniform bound as the two degrees grow.

