# Positive-frequency labels on porous sets

26 December 2026. Working proof by a real-line uniqueness argument.
All distances on the circle in this note are angular in radians.
A compact nonempty set \(E\) is \(a\)-porous if each arc of length
\(0<s\le1\) contains an open subarc disjoint from \(E\) of length
at least \(a s\), where \(0<a<1\) is fixed. Conditions formulated
with arcs centered on the support give this version with a smaller
constant, by considering the middle half of the testing arc.

## 1. A uniqueness argument on the real line

Let \(S\subset\mathbb R\) be closed and have a hole of length at least
\(a'|J|\) in each bounded interval \(J\), with \(a'>0\).
For integer \(D\ge1\) and \(c>0\), restrictions to \(S\) of
\[
        f(x)=\int_0^c e^{i t x}\,q(t)\,dt,\qquad
                          q\in C_c^\infty((0,c))                 \tag{P16}
\]
are dense in the space of continuous functions \(h\) on \(S\) with
\((1+|x|)^D h(x)\to0\) at infinity, in the weighted supremum norm.

Otherwise a nonzero complex Radon measure \(\rho\) on \(S\) with
\(\int(1+|x|)^{-D}d|\rho|<\infty\) annihilates all of (P16), by
Hahn–Banach and the representation of continuous functionals on
\(C_0(S)\). Turn it into a finite nonzero measure by multiplying
by a Schwartz function \(g\) with frequencies in
\((-c/8,c/8)\) and nonzero at a point of its support. One can translate
the inverse transform of a nonnegative smooth bump to do this.
Also multiply by \(e^{icx/2}\). The result \(\mu\) satisfies
\[
            \int e^{itx}\,d\mu(x)=0\qquad (|t|\le c/4),
\]
since each test before multiplication by \(d\rho\) is of type (P16).
Set \(J(z)=\int (x-z)^{-1}d\mu(x)\).
Writing the Cauchy kernel by a one-sided exponential integral and
using Fubini gives
\[
       |J(z)|\le\|\mu\|e^{-(c/4)|\Im z|}/|\Im z|,
                              \qquad \Im z\ne0.                 \tag{P17}
\]
For instance on the upper half-plane use
\(i\int_0^\infty e^{i(z-x)t}dt\). The function is analytic also
through the open gaps of \(S\).

Take \(R=2^l\) large and a hole of length \(b\ge a'R\) in
\([R,2R]\). At points \(x\) of its middle half apply the submean
inequality for \(\log|J|\) on the circle about \(x+i\) of radius
\(b/8\). The closed disk misses \(S\). The mean absolute imaginary
part on the circle is \(\ge c_1 b\) for large \(b\); the mean of
\(\log|1+(b/8)\sin t|\) is \(\log(b/16)\) for \(b\ge8\), by factoring
the associated quadratic on the unit circle (both roots have modulus
one) and the elementary circle mean of the logarithm. The two real
points on the circle have zero arc measure. Hence (P17) implies
\[
                \log|J(x+i)|\le C-c_2 R .
\]
The integral of \(\log^-|J(x+i)|/(1+x^2)\) over all these disjoint
middle halves diverges. Yet \(J\) is bounded on \(\Im z\ge1\).
If nonzero there, choose an interior point with nonzero value and
apply the disk mean inequality for \(\log|J|\) after a half-plane
automorphism from the disk taking zero to that point. Fatou on a
constant minus the logarithm gives a finite negative-part integral
on the line against its Poisson probability, comparable with
\(dx/(1+x^2)\). This is impossible. The same proof on the lower
line gives \(J=0\) in both half-planes. Their difference gives
vanishing Poisson convolutions of \(\mu\), so \(\mu=0\), a
contradiction. This proves the density, without an assumption about
the masses of potential measures in small cells.

## 2. A uniform local polynomial construction on the circle

Fix \(b>0,\ c>0,\ e>0,\ D\ge1\) an integer for the exponent.
For every sufficiently small \(\sigma>0\), let a nonempty compact
cell \(I\subset E\) have diameter \(\le\sigma\) and separation
\(\operatorname{dist}(I,E\setminus I)\ge b\sigma\). Fix any \(\xi\in I\).
There is a polynomial \(L_I\) of degree at most \(c/\sigma\) with
\[
 \begin{split}
  |L_I(v)-\mathbf1_I(v)|&\le e(1+\operatorname{dist}(v,\xi)/\sigma)^{-D},
                                           && v\in E,\\
  |L_I(u)|+\sigma|L_I'(u)|&\le C(1+\operatorname{dist}(u,\xi)/\sigma)^{-D},
                                           &&u\in\mathbb T .
 \end{split}                                                       \tag{P18}
\]
The smallness threshold for \(\sigma\) and \(C\) depend only on
\(a,b,c,e,D\). No chosen reference tree enters the constants.

If no such threshold and constant existed, take a countersequence
with \(\sigma_j\downarrow0\) and trial constants tending to infinity.
Pull both \(I_j\) and \(E_j\setminus I_j\) to the real interval
\([-\pi/\sigma_j,\pi/\sigma_j]\) by \(x\mapsto\xi_j e^{i\sigma_j x}\).
Pass to closed local limits \(S_1,S_0\) respectively, allowing an
empty second limit. For example pass to a subsequence of their
distance functions truncated at one, uniformly on compacts, with
the empty set giving the constant one. Bounded subsequential limits
of points lie in the respective closed sets and every limiting point
can be approximated by such points. We have \(0\in S_1\subset[-1,1]\),
the two sets are separated by at least \(b\), and \(S=S_0\cup S_1\)
has the hole condition of Section 1 with a fixed smaller \(a'\).
Indeed in a fixed bounded interval choose the gaps in its middle
half for large \(j\), pass to a subsequential limit of the gap
endpoints, and take a smaller open interval inside the resulting gap.
This can be done separately for each testing interval since \(S\)
has already been fixed.

By Section 1 there is an \(f\) of type (P16), with the given \(c\),
approximating the continuous compactly supported indicator of \(S_1\)
on \(S\) within \(e/4\) in weighted norm. On the rescaled sets the
error is \(<e/2\) for all large \(j\), by convergence on bounded sets
and Schwartz decay outside a fixed large interval.
Periodize \(f\) to period \(2\pi/\sigma_j\):
\[
            f_j(x)=\sum_{k\in\mathbb Z} f(x+2\pi k/\sigma_j).
\]
Direct calculation of the Fourier coefficients, by unfolding the
integral, gives only frequencies \(m\sigma_j\) with integers
\(0<m<c/\sigma_j\). Thus \(f_j\) is the pullback of an analytic
polynomial in \(u\). On the indicated central interval the sum of the
terms with \(k\ne0\), and the corresponding sum of derivatives, are
\(o(1)\) in the weighted norm, by taking a Schwartz exponent
larger than \(D+2\). This proves (P18) for a constant depending on
that fixed \(f\), contradicting the trial constants. This compactness
argument yields uniform existence, with no effective degree threshold.

## 3. A hierarchy and its weighted estimate

For \(p\ge1\) put \(\sigma_p=2^{-p}\). Use the equivalence classes
of chains in \(E\) of successive angular steps at most \(b\sigma_p\),
where \(b=a/16\). These are finite partitions of \(E\) into compact
sets separated by at least \(b\sigma_p\), nested as \(p\) increases.
Every class has diameter at most \(\sigma_p\). Indeed on each side
of a point in the class, in an interval of length \(\sigma_p/2\),
there is an empty open arc longer than a chain step. The chain
cannot leave the arc between these two gaps. Finiteness and closedness
follow from separation on the circle. Start at level zero with
the whole support.

Let \(\nu\) be a probability with support \(E\), doubling on its support
with bound \(D_0\), meaning
\(\nu(B(\xi,2r))\le D_0\nu(B(\xi,r))\) for every \(\xi\in E,r>0\).
Then \(m_I=\nu(I)>0\) and
\[
       \nu(B(\xi,R\sigma_p))\le C_b(1+R)^{D_1} m_I ,
                             \qquad R\ge1,\quad \xi\in I,        \tag{P19}
\]
with constants depending on \(D_0,b\), since the ball of radius
\(b\sigma_p/2\) is contained in the cell relative to \(E\).
Take \(D>D_1+3\) in (P18). For \(0<c,\tau<1\) and all sufficiently
large \(p\), each \(l\ge0\) admits polynomials \(L_{I,l}\) of degree
\(\le c\,2^{p+l}\) such that, for Hilbert space labels \(x_I\),
\[
 \begin{split}
 &\left\|\sum_I (L_{I,l}(u)-\mathbf1_I(v))x_I\right\|_{L^2(v,u)}\\
 &\quad\le \frac{\tau}{(1+l)^2}
                 \left(\sum_I m_I\|x_I\|^2\right)^{1/2}
       + C(1+l)^A\sqrt{\eta 2^p}\ \max_I\|x_I\|.                \tag{P20}
 \end{split}
\]
Here \(v\) has law \(\nu\), and \(u\) has conditional Poisson law
at \((1-\eta)v\), including \(u=v\) when \(\eta=0\).
In contrast to (E1), the last term uses a maximum, so no restriction
on the size of the doubling exponent is needed.

Use the polynomials
\(T_n(x)=\sum_{j=n}^{2n-1}\binom{2n-1}j x^j(1-x)^{2n-1-j}\)
as in (E6) of [Local Cantor labels](2026-12-26-local-cantor-labels.md).
Compose (P18) with \(T_n\), \(n=1+\lfloor\log(1+l)\rfloor\),
starting with \(c\) divided by a fixed constant so the degree bound
is preserved. The error on \(E\) is at most
\(e_0\tau(1+l)^{-2} k_I\), and the bound on the whole circle for
the function and its \(\sigma_p\)-scaled derivative is at most
\(C(1+l)^A k_I\), where
\(k_I=(1+\operatorname{dist}(\cdot,\xi_I)/\sigma_p)^{-D}\).
These follow from \(|T_n(x)|\le(5|x|)^n\) for \(|x|\le1/100\),
\(1-T_n(x)=T_n(1-x)\), and an exponential bound in \(n\) for
\(T_n,T_n'\) on a fixed bounded disk. Take \(e\) small enough for
the desired fixed \(e_0\).
Separation gives \(\sum k_I\le C\), and (P19) gives
\(\int k_I\,d\nu\le C m_I\) by dyadic summation. The first term of
(P20) follows by weighted Cauchy–Schwarz for the sum of errors at \(v\).
The polynomial sum with labels has supremum and scaled derivative
bounded by \(C(1+l)^A\max_I\|x_I\|\) on the whole circle. Its change
from \(v\) to \(u\) is bounded by this quantity times
\(C\min(1,\operatorname{dist}(u,v)/\sigma_p)\). Integrate the
squared minimum against the Poisson law to obtain \(\le C\eta/\sigma_p\).
This proves (P20), also for the conjugate bases.

For each bounded set of earlier levels one can approximate their
indicators on \(E\) to any fixed uniform tolerance with a common
finite degree and whole-circle derivative and norm bound. Indeed
a contrary sequence has a Hausdorff convergent subsequence of the cells
and complements with a fixed positive separation. The limit support
still misses a fixed arc by porosity. The continuous indicator on that
compact subset of a proper arc is uniformly approximable by analytic
polynomials, by polynomial approximation on a compact set with connected
complement and empty interior (or Runge applied to a locally constant
function on neighborhoods of the separated pieces). The same fixed
polynomial then works along the subsequence. Only finitely many cells
occur at each such level, with a common bound on their number.

