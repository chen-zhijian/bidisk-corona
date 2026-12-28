# Exponential angular degree reduction on a porous support

26 December 2026. An elementary polynomial estimate for use in
[Orthogonal angular blocks](2026-12-26-orthogonal-angular-blocks.md).
The norms in this argument are uniform on the compact support,
with **no control on the polynomial outside the support**.

Let \(E\subset\mathbb T\) be nonempty compact and \(a\)-porous:
every arc of length \(0<s\le1\) contains an open subarc of length
at least \(as\) disjoint from \(E\). Cut the argument at the center
of one such fixed gap of length \(\ge a\). We use a contour \(\Gamma_h\)
around \(E\) consisting of the circles at radii \(1\pm h\) except in
a smaller interval of angles in that gap, joined by radial segments.
For specificity take the missing angles at distance \(<a/8\) from
the cut. The conclusions concern functions holomorphic in a neighborhood
of the closed region bounded by this contour, including Banach-valued
functions.

For fixed \(c,L>0\), there are \(h,\alpha>0\) depending only on
\(a,c,L\) such that, for every sufficiently large integer \(N\), there
is a scalar-node interpolation operator \(\mathcal I_N\) of degree
at most \(cN\) satisfying
\[
        \|f-\mathcal I_N f\|_E
           \le e^{-\alpha N}e^{-L N h}\max_{\Gamma_h}\|f\| .
                                                                    \tag{AC1}
\]
The threshold is uniform in \(E\). In particular Laurent polynomials
of degree \(O(N)\) bounded on the entire circle admit approximants
of degree at most \(cN\) with exponentially small error on \(E\).
So do \(u^\lambda,\ |\lambda|\le1\), on the chosen branch. If the
positive degree range should start at 2, use (AC1) on \(u^{-2}f\)
with smaller \(c\), then multiply by \(u^2\). To obtain degrees
from \(-cN\) to \(-2\), use the analogous substitution \(u\mapsto
u^{-1}\) and the reflected support. All approximation operations
are linear combinations of evaluations, so an additional bounded
analytic variable and its divisibility conditions are preserved.

## A direct estimate using extremal nodes

Put \(n=\lfloor cN\rfloor\). If \(E\) has at most \(n\) points,
exact interpolation suffices. Otherwise choose \(n\) distinct
\(x_j\in E\) maximizing the absolute Vandermonde product and put
\(P(z)=\prod_{j=1}^n(z-x_j)\). Every fundamental polynomial
\(l_j=P/((z-x_j)P'(x_j))\) has norm at most one on \(E\), by
replacing just its node. Hence \(\|P\|_E\le2\min_j|P'(x_j)|\).
Interpolating \(1,z^{n-1}\) at these nodes gives
\[
  \frac{|P(z)|}{\|P\|_E}
      \ge\frac{\operatorname{dist}(z,E)}{2n}
                     \max(1,|z|^{n-1})\qquad(z\notin E).          \tag{AC2}
\]
Here distances off the circle are Euclidean. The function
\(g=n^{-1}\log(|P|/\|P\|_E)\) is harmonic off the chosen nodes.

We claim that, for all sufficiently small fixed \(h>0\) and then
all sufficiently large \(n\), with thresholds depending only on
\(a,h\),
\[
            \min_{\Gamma_h}g\ \ge\ c_a h\log(1/h),               \tag{AC3}
\]
with \(c_a>0\) independent of \(h,n,E\). First take a point \(t\)
of the circle at distance \(\ge b\) from \(E\), \(0<b\le1/2\).
On the disk centered at \(t\) of radius \(b/2\) the function
\(g+\log(4n/b)/n\) is nonnegative harmonic by (AC2).
At \(t(1+b/4)\) the second factor of (AC2) gives a lower bound
\(c_1 b\) for this function when \(n\ge2\). By the disk Harnack
inequality, on the smaller disk of radius \(b/8\),
\[
                   g\ge c_2 b-\log(4n/b)/n .                    \tag{AC4}
\]
This handles the two joining segments for small \(h\), taking
\(b\) a fixed multiple of \(a\).

For the outer circle use first the auxiliary circle of radius
\(1+h^2\). On that circle \(g\ge-\log(2n/h^2)/n\).
At an arbitrary argument \(\theta\), use disjoint intervals
\([\theta+s,\theta+2s]\) for dyadic \(s\) between \(h\) and \(1/4\).
Each contains a subinterval of length \(\ge as/2\) whose points on
the unit circle have distance \(\ge c_3 as\) from \(E\), by taking
the middle half of a gap. Apply (AC4) with \(b=c_3 as\), so the
corresponding subarc on the auxiliary circle has \(g\ge c_4 as\)
if \(h\) is small in terms of \(a\) and \(n\) sufficiently large
in terms of \(a,h\). The Poisson integral from this auxiliary
circle into its exterior is a lower bound for \(g\). Indeed subtract
\(\log(|z|/(1+h^2))\) to get a harmonic function regular at
infinity and having the same boundary data. At \((1+h)e^{i\theta}\)
the Poisson density on a testing interval is at least \(c_5 h/s^2\).
Each subarc thus contributes at least \(c_6 a^2 h\), and the negative
part costs at most \(\log(2n/h^2)/n\). This gives (AC3) on the outer
circle. The same proof works for outer distances between \(h\) and
\(2h\), with the same auxiliary circle. For the inner circle use
\(g(z)=\log|z|+g(1/\bar z)\), since all roots have unit modulus.
The loss at most \(2h\) is absorbed for small \(h\). This proves
(AC3).

For \(z\in E\) the interpolation remainder is
\[
       \frac{1}{2\pi i}\int_{\Gamma_h}
                 \frac{P(z)}{P(\xi)}\frac{f(\xi)}{\xi-z}\,d\xi .
\]
At nodes the formula holds by continuity. Use the bounded contour
length and distance \(\ge c_a' h\) from \(E\), then (AC3), and
choose \(h\) so small that \((c/2)c_a\log(1/h)>L+2\).
After increasing the threshold for \(N\) this gives (AC1), for
example with \(\alpha=h\). No capacity theorem or mass estimate
for an equilibrium measure is used.

## Scope

For a Laurent polynomial of degree \(\le C N\) the norm on the
contour costs at most \(\exp(2C N h)\) times the whole-circle
bound by the maximum principle, using either \(u^{CN}\) or
\(u^{-CN}\) with integer rounding. The same argument applies to
a polynomial of degree \(C d N\) evaluated at \(\xi u^{1/d}\),
\(|\xi|=1\), with no loss in the exponent depending on \(d\).
More generally the last estimate holds uniformly over
\(|\xi|\le1\). The estimate (AC1) therefore applies in these cases
after choosing a sufficiently large fixed \(L\). It cannot simply
be applied in the norm of a positive-width Poisson smoothing,
which puts mass in the gaps.
