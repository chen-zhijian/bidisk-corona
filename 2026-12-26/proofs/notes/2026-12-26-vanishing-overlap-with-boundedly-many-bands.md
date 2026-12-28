# Vanishing overlap with boundedly many bands

26 December 2026. Approximation. This family is covered by
[Multiple widths](2026-12-26-multiple-widths-in-the-separated-sampling-estimate.md),
(MW1)–(MW3). It escapes (10) and does not even have a
positive uniform overlap after sampling with any fixed
number of the majorants in
[Singular bands](2026-12-26-singular-bands-and-direct-semigroup-sampling.md),
(SB3). The latter statement concerns that sufficiency
criterion only.

For \(n\ge4,\ 1\le i\le n\), set
\[
 d_i=2^{ni},\quad M=n^{10}d_n,\quad
        \sigma_{i,z}=\text{uniform law on }w^{d_i}=z^{d_i+1}.
\]
Choose \(N\) divisible by \(d_n\), with \(N\ge n^3 M\)
and \(L(N)\ge 2M\) for the divergent envelope of (3).
Use the curve measure with density
\[
   \rho(z,w)=\frac1n+
     \left(1-\frac1n\right)\frac1n\sum_{i=1}^n
                (\Phi_{M-1}*\sigma_{i,z})(w).                    \tag{VO1}
\]
It is between \(1/n\) and \(M\); the \(w\)-degree is below
\(M\), the \(z\)-degree below \(2M\). Its conditional moments
are analytic because the nonzero positive ones before
smoothing are powers of \(z^{d_i+1}\). On the sampled grid
the total mass is one by the degree bound. Hence it is a
test in (3). For each fixed tolerance (MW2) gives one
budget on the entire tail of this sequence, since the
ratios tend to infinity. Finitely many initial \(n\) can
use the product Haar approximation (MB2) with the fixed
density upper bound and the sampling argument (SB4),
using \(J_N*\lambda_z\le C M\). These bounds are uniform
in all the allowed choices of \(N\) and parent rows.

Fix a conditional fiber. Let \(\lambda_i\) be the
probability given by the \(i\)-th smoothed summand sampled
at the grid points, with masses divided by \(N\), and let
\(f_i=J_N*\lambda_i/\int J_N\,dm\). The normalizing integral
is bounded above and below absolutely. Let \(E_i\) be the
union of arcs of radius \(n/M\) about the \(d_i\) centers.
Then
\[
       \lambda_i(E_i^c)+\int_{E_i^c} f_i\,dm\le C/n,\qquad
       m(E_i)\le C n d_i/M.                                     \tag{VO2}
\]
In fact outside arcs of half this radius the sampled
Fejér tail is \(O(1/n)\) by summing \(C/(Mt^2)\) on
successive angular shells on a grid of spacing \(2\pi/N\).
Convolving with the normalized \(J_N\) adds \(O(M/(nN))\).
The union of the \(E_i\) has grid fraction at most
\(C(n/M+1/N)\sum_i d_i=o(1)\) and carries \(1-O(1/n)\)
of the sampled law \(\lambda_z\). For every fixed threshold
\(A\), grid nodes in this union with \(N\lambda_z\le A\)
carry at most \(A\) times that fraction. Thus the mass
above each fixed threshold tends to one in (10).

For any fixed \(A_0,C_1\), and any strict band density
\(p=\Re((1+\Theta)/(1-\Theta))\) of relative degree
\(D/s\le A_0\) on this fiber, we claim
\[
   \int \min\{J_N*\lambda_z,\ C_1 p\}\,dm
                        \le C(A_0,C_1)/n .                      \tag{VO3}
\]
The bound includes \(p=1\). By subadditivity of the
minimum in either nonnegative argument it suffices to
bound and sum the overlaps for \(C f_i/n\), with the
background already costing \(O(1/n)\).

* If \(s\ge n^2 d_i\), (VO2) costs \(O(1/n^2)\)
outside \(E_i\). Inside, the first \(s-1\) moments of
\(p\) vanish, so its integral is at most
\(C d_i(n/M+1/s)=O(1/n^2)\) by the arc estimate of (FR3).

* If \(s\le d_i/n^2\), let \(E=\{p>n\}\). This has
length at most \(1/n\) in normalized units and at most
\(2D\) components by clearing the squared denominator.
The density \(f_i\) is invariant under multiplication by
a \(d_i\)-th root of unity, since \(d_i\) divides \(N\).
The mass of each arc is therefore at most its normalized
length plus \(2/d_i\), by counting full periods. Hence
\(\int_E f_i\,dm\le 1/n+4D/d_i\).
With its factor \(C/n\) this costs \(O_{A_0}(1/n^2)\).
Off \(E\), pay \(C_1 n\,m(E_i)\) and the \(O(1/n^2)\)
tail. This has the required size.

* The remaining case \(d_i/n^2<s<n^2 d_i\) occurs at
most once for all sufficiently large \(n\), by the ratios.
Use \(C/n\) there.

This proves (VO3) uniformly in the fiber, the band and
its height. Since \(J_T*\nu_z\) in (SB3) is comparable
to a strict band density by the Poisson comparison, the
same vanishing overlap holds for any fixed finite sum
with bounded coefficients, including the Haar background.
In particular no such majorant dominates the left side
of (MW1) for this sequence. No necessity claim for (SB3),
or negative conclusion concerning unrestricted (3),
is involved.
