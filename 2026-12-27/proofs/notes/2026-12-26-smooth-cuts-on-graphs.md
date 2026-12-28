# Failure of uniform square estimates for smooth Fourier cuts

26 December 2026. Explicit examples for the extension of
[(FRa10)](2026-12-26-separated-frequency-rectangles.md).
The positive result in that note takes whole rectangles. Here
the square estimate can fail even for the same rows when the
cut passes through a rectangle.

## 1. Two simultaneous tests for any choice of directions

Fix an integer \(C\ge16\). Take a smooth nonincreasing function
\(\chi\), equal to one up to \(C-5\), zero from \(C+3\) on,
with constant slope \(-\lambda<0\) on \([C-4,C+2]\).
Such a function follows by integrating a smooth nonnegative
density constant and positive on this interval. For
\(a,b\ge0,\ a+b=1\), let
\[
 D^{a,b}_k:\quad (u,v)\longmapsto
    \chi((au+bv)/2^k)-\chi(2(au+bv)/2^k) .                \tag{SC1}
\]
We use this notation for the Fourier multiplier with the
displayed symbol in the analytic quadrant. For each \(J\ge1\)
let \(n_j=16^j,\ 1\le j\le J\), and set
\[
 h_n(\xi)= (1-\xi^n)\frac{1+\xi+\cdots+\xi^{n-1}}{n},
 \qquad
 D(z,w)=\sum_{c=1}^2 \sum_{j=1}^J
      (zw)^{C n_j} h_{n_j}(w/z^c) .                      \tag{SC2}
\]
The terms are polynomials with both exponents in
\([(C-4)n_j,(C+2)n_j]\). We may make this cone about
the diagonal arbitrarily narrow. There is an absolute \(A\)
such that \(\|D\|_\infty\le A\) for every \(C,J\). Indeed
\(|h_n(\xi)|\le \min(n|1-\xi|,4/(n|1-\xi|))\) on the unit
circle, with zero at \(1\). The sum is bounded by two geometric
series. One may take \(A=16\).

Let \(\sigma_c\) be the law of \((t,t^c)\) for Haar \(t\),
and \(\sigma=(\sigma_1+\sigma_2)/2\). These are origin
representing probabilities. On \(\sigma_c\), the \(c\)-summand
of (SC2) vanishes, yet after \(D^{a,b}_{4j}\) it is exactly
\[
           \lambda(b-ac)t^{(1+c) C n_j}.                  \tag{SC3}
\]
Indeed the multiplier sees just index \(j\), with second
cutoff zero and first cutoff linear at \(C+(b-ac)r/n_j\),
\(0\le r<2n_j\). The coefficients of \(h_n\) sum to zero
and those coefficients times \(r/n\) sum to \(-1\).
The other summand has squared norm at most \(2/n_j\) on this
graph, since its \(2n_j\) exponents are distinct. Also
\(\max(|b-a|,|b-2a|)\ge1/5\), seen by minimizing the maximum
of \(|1-2a|,|1-3a|\) on \([0,1]\). Thus for every choice of
the directions \((a_j,b_j)\), even with full knowledge of
the law and row, we have
\[
     \sum_{j=1}^J \|D^{a_j,b_j}_{4j} D\|_{L^2(\sigma)}^2
              \ge (\lambda^2/100)J-O(1).                  \tag{SC4}
\]
For instance \(\|u+v\|^2\ge\|u\|^2/2-\|v\|^2\) suffices.
The constant input \(x=1\) is fixed by every projection onto
\(H\ominus (zw)^sH,\ s\ge1\), for \(H\) the analytic closure,
by the representing property.

## 2. Strictly positive densities and semigroup transfer

The same lower bound up to a fixed positive factor holds for
strictly positive trigonometric polynomial densities. With
\(K_M\) the Fejér kernel of mass one and frequencies
\(|r|<M\), take
\[
          \rho_M=\tfrac12+\tfrac14 K_M(w\bar z)
                             +\tfrac14 K_M(w\bar z^2).
                                                                  \tag{SC5}
\]
Every such probability is origin representing by its Fourier
support. As \(M\to\infty\) these laws tend weakly to
\(\tfrac12 m^2+\tfrac12\sigma\) with \(m^2\) product Haar.
For fixed \(J,C\) the approximation is uniform over directions,
by finite Fourier support and bounded coefficients. Choose
\(M=M(J,C)\) so the total error in (SC4) is less than one.
After this choice take the semigroup order \(N\) arbitrarily
large, so the finitely many integrals of squared cuts against
\(\rho_M\) are unchanged under
\((z,w)=(t^N,t^{N+1})\). Indeed every nonzero resonance
has first exponent of magnitude at least \(N+1\).
This also accommodates any fixed divergent envelope on the
degree and upper and reciprocal lower density bounds. For
large enough \(N\) the input \(1\) is still orthogonal to all
positive shifted analytic monomials on this law. To see this,
for any fixed multiplier frequency of \(\rho_M\) a resonant
analytic monomial has total degree bounded in terms of \(M\)
by the equality of its nonnegative substituted exponent to
the negative of that frequency's substituted exponent. This
reduces the assertion once again to finitely many equalities.

The row \(F=(1/2,D/(2A))\) always has gap \(1/2\) on the
closed bidisk and inverse \((2,0)^t\). This disproves a uniform
smooth square estimate in place of (FRa10), including for
the allowed polynomial and semigroup tests. It gives no
counterexample to (3) or to uniform corona division. For just
one law \(\sigma_c\), taking \(b=ac\) groups all frequencies
of the same restricted degree. Mixing the two laws is important
for (SC4) with arbitrary choices of direction.
