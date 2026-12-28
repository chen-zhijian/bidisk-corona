# A moving interior zero at the last gap

26 December 2026. A counterexample to replacing the full
parent gap in (3) by any of several weaker assumptions.
It also checks [the inner scalar criterion](2026-12-26-inner-scalar-tests-for-the-last-gap.md)
(IST1)–(IST6) on concentrated admissible densities.
**The rows have a common zero inside the bidisk.** No
counterexample to the stated corona estimate is obtained.

## 1. Uniform gaps that are retained

Fix \(0<\alpha<1\). For integers \(l\to\infty\) let
\[
 \beta=1-1/l,\quad L=l^2,\quad
 B_b(x)=\frac{b-x}{1-bx},\qquad
 F=\frac1{\sqrt2}\big(B_\alpha(z),B_\beta(w)\big).
\]
Use \(N\ge 2L+2\), and let \(z=t^N,\ w=t^{N+1}\) on the disk.
This parent has norm at most one and norm one on the entire
distinguished boundary. It has both of the following properties
with a fixed positive gap depending only on \(\alpha\),
for all sufficiently large \(l\).

* There is a gap on **both boundary faces** \(|z|=1\)
  or \(|w|=1\), on the two axes and on the whole region
  \(|w|\le |z|\), in particular on the entire restricted disk.
* For each fixed \(r<1\), the same gap holds on the entire
  region \(|w|\le r\) once \(l\) is sufficiently large
  depending on \(r\).

Indeed \(B_\beta(w)\to1\) uniformly on every such smaller
disk. Split \(|w|\le |z|\) at \(|z|=(1+\alpha)/2\)
and use a lower bound on \(|B_\alpha|\) on the outer
annulus. At \(z=0\) use \(\alpha>0\), and on either face
the corresponding entry has modulus \(1/\sqrt2\).
The missing hypothesis is precisely the full parent gap,
since \(F(\alpha,\beta)=0\).

## 2. A concentrated inherited weight

For \(0<b<1\) set \(X_b(x)=\sum_{i=0}^L b^i x^i\), which
has no zeros on the closed disk. Write
\[
  c_\beta=\left(\frac{1-\beta^2}{1-\beta^{2(L+1)}}\right)^{1/2},
 \quad a(t)=c_\beta X_\beta(w),\quad
    \rho(z,w)=c_\beta^2 |X_\beta(w)|^2,\qquad p=|a|^2 .
\]
The density is strictly positive of mean one in \(w\)
and independent of \(z\), hence \(\rho m_2\in\mathcal P_z\).
For all sufficiently large \(l\), its values are between
\(c/l\) and \(C l\) for absolute positive constants.
This follows from
\(X_\beta=(1-(\beta w)^{L+1})/(1-\beta w)\),
\(\beta^{L+1}\le e^{-l}\). Its degree is \(L<N\).
For any prescribed divergent envelope \(M(N)\) in (3)
one can take \(N\) sufficiently large at every \(l\)
for all its bounds, even with \(L/N\to0\).

The tail probability in (10) tends to one for every fixed
threshold. Indeed for the \(N\) roots at each first coordinate
the weights are \(\rho/N\), and the equal cells carry one
root each with half-open endpoints. On the arc
\(|\arg w|\le l^{-3/4}\), the density is at least
\(c\sqrt l\). The integrated probability of its complement
is \(O(l^{-1/4})\), by the usual elementary bound
\(C l^{-1}/(l^{-2}+|\arg w|^2)\) and the fact that the
unweighted marginal in \(w\) is Haar. This proves the claim.

## 3. An explicit test of degree d

Write \(d=N(N-1)-1,\ X=X_\alpha(z),\ f=F(z,w)\) on the
circle. Define
\[
     B=t^d\frac{\overline{a X}}{aX}.
\]
The degree of \(aX\) is at most \(L(2N+1)\le d\), and its
zeros are exterior. Thus \(B\) is a finite Blaschke product
of degree \(d\). The coefficient in (IST1) is
\[
       m_a(B)=\int p\,\bar X/X\,dm=1-\alpha^2.                  \tag{MIZ1}
\]
In fact a contributing index of \(p\) in \(w\) must be
divisible by \(N\) and is at most \(L\) in modulus, hence
zero. The constant term of \(\bar X/X\) is \(1-\alpha^2\)
by \(1/X=(1-\alpha z)/(1-(\alpha z)^{L+1})\).

To bound \(e_a(B)\), use
\[
 (b-x)\overline{X_b(x)}=b^{L+1}\bar x^L-x,\qquad |x|=1.
\]
For the first entry of \(a^2 B f\), the term involving
\(-z\) is supported in \(\Gamma=\langle N,N+1\rangle\)
since \(t^d z p\in H^\infty_\Gamma\) by the moments.
For the second, the term with \(-w\) is supported there
because \(t^d w\bar X\) is. Indeed the reflected indices
\(iN-(N+1)\), \(0\le i\le L\), never belong to \(\Gamma\).
All factors multiplying these good terms are analytic
with support in \(\Gamma\).

The two error entries, after division by \(a^2\), are
\[
  E_1=\frac{t^d\bar a\,\alpha^{L+1}\bar z^L}
                      {\sqrt2\,a(1-\alpha z)X},\qquad
  E_2=\frac{t^d c_\beta\bar X\,\beta^{L+1}\bar w^L}
                {\sqrt2\,a X(1-\beta w)} .
\]
Both are analytic by the degree bound \(L(2N+1)\le d\).
Consequently
\[
 e_a(B)\le\|E\|_\infty
  \le\frac1{\sqrt2}\left[
      \left(\frac{\alpha^{L+1}}{1-\alpha^{L+1}}\right)^2+
      \left(\frac{\beta^{L+1}}{1-\beta^{L+1}}\right)^2
       \right]^{1/2}\to0 .                                    \tag{MIZ2}
\]
This uses the radius-dependent finite polynomials and
does not discard the error term at their highest coefficient.

## 4. Exact limiting costs at every sufficiently large fixed budget

Let \(D_K,b_K\) be the mean absolute and quadratic norm
errors on these individual tests, using their respective
budgets. By (MIZ1)–(MIZ2) and the direct lower half of
(IST2), \(D_K\ge1-\alpha^2-o(1)\) at every fixed \(K>0\).
The same lower bound holds for \(b_K^2\). For example use
\(D_{2K}\le b_K^2\) from Section 5 of that note. This
argument needs no lower bound away from the restricted disk.

The constant column \(G=(\sqrt2\alpha,0)^t\) gives the residual
\(r=(1-\alpha^2)/(1-\alpha z)\), of squared norm exactly
\(1-\alpha^2\) by the Haar first marginal. The column
\(G(1+r)\) has residual \(r^2\) and first norm at most
\(\sqrt2\alpha(2+\alpha)\). Thus
\[
 \boxed{\qquad
         \lim_l b_K^2=\lim_l D_K=1-\alpha^2
                       \quad(K\ge\sqrt2\alpha(2+\alpha)).
         \qquad}                                                \tag{MIZ3}
\]
For every finite test the curve itself has a gapped row,
and all the support and moment conditions hold. In particular
a proof of coefficient vanishing needs more than these
conditions and the boundary faces. It must exploit the
absence of simultaneous interior zeros quantitatively.

## 5. Which parents are detected by this particular test?

Retain \(a,X,B\). For **any** parent row \(H\) of norm at most
one, write \(e_{a,H}\) for (IST1) using its restriction. Then
\[
   \left|e_{a,H}(B)-|H(\alpha,\beta)|\right|
     \le 2\sum_{b=\alpha,\beta}\frac{b^{L+1}}{1-b^{L+1}} .          \tag{MIZ4}
\]
The constant is independent of the degree of \(H\), its length
and the size of the moving region.

Indeed multiply the required semigroup difference in (IST1)
by \(X^2\), and take coefficient \(d\). This yields
\[
     e_{a,H}(B)\ge
       \left|\int |aX|^2 H(z,w)\,dm(t)\right|/\int|aX|^2\,dm.
\]
Here the integral of the numerator equals its independent
two-circle counterpart, even for arbitrarily high parent
degrees. An alias would require \(iN+j(N+1)=0\) with both
\(i,j\ge-L\), hence \(i=j=0\). Apply polynomial approximation.
The normalized density of \(|X_b|^2\) differs from the Poisson
density at \(b\) by a relative error bounded by
\(2b^{L+1}/(1-b^{L+1})\). Telescope the two probability
integrals to get the lower bound.

For the reverse bound expand
\[
 H=H(\alpha,\beta)+B_\alpha(z)H_1(z,w)+B_\beta(w)H_2(w)
\]
by subtraction first at \(z=\alpha\), then at \(w=\beta\).
The quotient rows have norm at most two, by the maximum
principle. Use \(B H(\alpha,\beta)\) for the constant part
of the error in (IST1) and the respective two scalar errors
in Section 3 without the factors \(1/\sqrt2\), multiplied by
the restricted quotient rows, for the other terms.

Thus the same last-gap phase gives \(e_{a,H}(B)\ge\delta-o(1)\)
for every admissible parent. This excludes only this specific
test and its small perturbations. The supremum in (IST3)
permits **all** inner phases of degree at most \(d\).

A [numerical diagnostic](../../tmp/pdfs/check_moving_zero_20261226.py)
at \(\alpha=1/3,\ l=3,5,8,12,\ N=2(L+1)\) checks (MIZ1),
all the forbidden coefficients after subtraction and the
quadratic residual formula with observed errors below
\(10^{-14}\). It also tests the integral in (MIZ4) on \(zw\).
These finite checks do not justify the limits.
