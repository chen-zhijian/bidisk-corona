# Normalized directions and the boundary distribution of energy

26 December 2026, endpoint track. Assume the hypotheses of
[Directional energy](2026-12-26-directional-energy.md), in particular
the non-strict endpoint and a bounded singular sequence. Work with
the same Wold functions \(X\). No pointwise bound on \(X\) is assumed.

## 1. A normalization estimate

Suppose \(V(b):W\to W\otimes E\) is an arbitrary analytic contraction
and write \(V_i(b)\) for its components. Then
\[
 \boxed{\quad\int_{\mathbb D}\ell\sum_i
       \frac{|\langle X',V_i X\rangle|^2}{\|X\|^2}\,dA=o(1).\quad}   \tag{NE1}
\]
Set the integrand to zero at zeros of \(X\). In particular
\(H=\|X\|\) has
\[
                         \int\ell|\nabla H|^2\,dA=o(1).           \tag{NE2}
\]
Indeed away from zeros \(|\nabla H|^2=|X^*X'|^2/\|X\|^2\).

Choose the scalar outer function \(f\) with
\(|f|=(1+\|X\|^2)^{1/2}\) on the boundary. It has uniformly bounded
\(H^2\) norm and \(1/f\) is bounded by one. Thus \(a=X/f\) is an
analytic vector of norm at most one. We use the bound
\[
               \int_{\|a\|\le\tau}\ell\|X'\|^2dA\le C\tau
                            \qquad (0<\tau<1).                 \tag{NE3}
\]
In fact
\(\partial\bar\partial(\|a\|^2+\epsilon)^{1/2}\ge
\|a'\|^2/(4\sqrt{\|a\|^2+\epsilon})\).
Applying Green at each disk center and letting \(\epsilon\downarrow0\)
shows that \((1-|b|)\|a'\|^2/\|a\|\,dA\) is Carleson with bounded
constant. Use the Green lower bound on each tent as in (DE4).
With \(\ell\) in place of \(1-|b|\) this is still true, by the
center-zero Green bound on the compact interior. Integrate against
\(|f|^2\) and use \(X'=fa'+f'a\) to obtain (NE3), with the identically
zero case immediate.

On \(\{\|a\|>\tau\}\) bound the left integral in (NE1) by
\(\tau^{-2}\int\ell\sum_i|\langle X',V_i a\rangle|^2dA\).
The columns \(V_i a\) form a Hilbert–Schmidt operator of norm at most
one analytic in that norm. The adjoint acts on \(X'\).
The proof of (DE7) applies also to the adjoint of an analytic
Hilbert–Schmidt contraction, by approximating the original operator
and then taking adjoints label by label. This gives \(o_\tau(1)\)
for fixed \(\tau\). On the complement the integrand is dominated
by \(\ell\|X'\|^2\) by contractivity. Use (NE3) and then decrease \(\tau\).

One can replace \(V_i X\) in (NE1) by any analytic array \(Y_i\)
satisfying \(\sum_i\|Y_i(b)\|^2\le\|X(b)\|^2\) everywhere, since the
argument needs only the bound for \(Y_i/f\) and the pointwise domination
on the small set. Analogous extensions hold for arrays given by a
common uniformly continuous function of bounded analytic Hilbert
observations after normalization.

## 2. A uniform Poisson formula in norm

For every analytic self-map \(\phi\) of the disk with \(\phi(0)=0\)
put \(Z=X\circ\phi\). Then, uniformly in these maps,
\[
 \boxed{\quad\left\|\|Z(\eta)\|^2-
      \int_{\mathbb D}\ell(b) P_b(\eta)\|Z'(b)\|^2dA(b)
          \right\|_{L^1(dm(\eta))}=o(1).\quad}                  \tag{NE4}
\]
The square on the first term is the boundary norm squared, and there
is no square on the \(L^1\) error. This includes every concentric
circle with its own rescaled Poisson kernel, via \(\phi(b)=r b\).
It is a uniform norm estimate for the separate choices.

Indeed \(Z\) has bounded Hardy norm by subordination. The left
integral of (NE2) with \(Z\) substituted is no larger than for \(X\).
For nonconstant \(\phi\), the area change of variables uses
\(\sum_{\phi(t)=b}\ell(t)\le\ell(b)\) for \(b\ne0\), counting
multiplicities. This follows from Jensen's formula on the bounded
disk map \((b-\phi)/(1-\bar b\phi)\) at zero. The constant case is
immediate.

Test against any real boundary function of norm at most one, with
Poisson extension \(u\). Use Green for \(u\|Z\|^2\). The term with
\(\partial\bar\partial\|Z\|^2\) is exactly
\(\int\ell u\|Z'\|^2dA\). The center term is bounded by \(\|X(0)\|^2=o(1)\).
The remaining term is bounded in modulus by
\[
    C\left(\int\ell\|Z\|^2|\nabla u|^2dA\right)^{1/2}
     \left(\int\ell|\nabla\|Z\||^2dA\right)^{1/2}=o(1).
\]
The first factor is uniformly bounded. Apply the Green argument for
Carleson measures from Section 1 to \(u^2\), then the scalar embedding
coordinatewise. These bounds also justify taking radii up to one,
using radial Hardy convergence and bounded a.e. convergence for \(u\)
on the boundary. Take the supremum of the pairings to prove (NE4).

For the original \(\phi(b)=b\), and any scalar disk row \(a\) of
pointwise norm at most one, put \(Y=M_{a(p)}^*X\). Then
\[
   \left\|\|Y(\eta)\|^2-
      \int_{\mathbb D}\ell(b) P_b(\eta)|a(b)|^2
                                      \|X'(b)\|^2dA(b)\right\|_1=o(1).
                                                                  \tag{NE5}
\]
Indeed \(Y\) is singular collectively, by adjoint commutation and
the array norm. Use (NE4) on the direct sum, and replace \(Y'\)
by the array \(\bar a X'\) using (P9) and Cauchy–Schwarz.
The estimates on amplified singular sequences follow either by
running the scalar disk argument with the enlarged multiplicity
or by squared summation of the uniform singular-sequence bounds.
For \(a(t)=t^N\), (NE5) gives the angular distribution of the squared
norm of the tail at **every moving cutoff**, with the weight
\(|b|^{2N}\) in the integral. The angular variable is the chosen
Wold coordinate. This does not identify a pointwise distribution
in both physical coordinates.

Neither (NE2) nor (NE4) eliminates motion of the vector in its many
directions. The operator-norm difficulty in (P15) is unresolved.
