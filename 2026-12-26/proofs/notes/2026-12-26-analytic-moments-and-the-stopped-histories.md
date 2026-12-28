# Analytic moments and the stopped histories

26 December 2026. Conditional on \(S_z(m,\delta)\le1\).
Consider two sequences of regular simultaneous (19) tests
\(\mu,\nu\) with the **same** respective parents. Assume
\[
       \Delta=\sup_{g\in A,\ \|g\|_\infty\le1}
                     \left|\int g\,d(\mu-\nu)\right|=o(1).        \tag{AMS1}
\]
Mere weak convergence against each fixed function is
insufficient for the following proof. The assumptions
hold for the original and the corrected independent
continuation by (ITR6) of
[Interior tests](2026-12-26-interior-tests-on-label-rectangles.md)
and (RCE2) of
[Restoring both errors](2026-12-26-restoring-both-conditional-errors.md).
Use the labels and notation in
[Two stopped coordinates](2026-12-26-two-stopped-coordinates.md).

## 1. Profile and label stability

For a single ordinary Brownian path \(B\) in the first
coordinate up to exit \(T\),
\[
       \boxed{\quad
      \mathbb E\sup_{s\le T}|x^\mu(B_s)-x^\nu(B_s)|=o(1).
                       \quad}                                    \tag{AMS2}
\]
The analogous assertion holds for the second profile.
For the first assertion the first-coordinate hypotheses
alone suffice. Choose the same filters \(Q_b\) sufficiently
slowly for both tests. At any stop before exit with
stopped history \(h\), law \(\lambda\) and point \(b\),
(20) gives the two profiles within uniform \(o(1)\) of
the respective integrals of \(P_b Q_b\). For any measurable
\(|e(h)|\le1\),
\[
             \int e(h)P_b(\zeta)(1-Q_b(z,w))d\lambda(h)
\]
on the torus has uniform norm at most three, since
\(\int P_b d\lambda=1\) almost everywhere. Restricted
to \(|b|\le r<1\) it belongs to \(A\) by the pole
cancellation in (OSF11), with the same bound. Omission
of the other centers costs at most
\(3\lambda\{|b|>r\}\) in first norm for either law by
its first marginal. Let \(r\to1\) for each test. Thus
the difference of the integrals of this function is
at most \(3\Delta\). Apply this to the sign of the
profile difference, using also the identical marginals
for the terms without \(Q_b\). This proves an \(o(1)\)
first mean bound uniform over stops. Use continuity,
the common boundary value 1 and the first-discrepancy
argument of (CLL3) to prove (AMS2).

For each fixed rational level, use the **same** hit
of \(x^\mu\) in both laws. Then the indicator in
(CLL2) for \(\nu\) can be taken at that constant
level instead of \(x^\nu(b)\), at an integrated cost
\(o(1)\) by (AMS2) and conditional uniformity. It follows
by (OSF11) and its proof that the \(R_t\) built using
the first profile and common filters approximates both
respective prefixes in their own second norms. Slowly
refining the same grid gives common algebra realizations
\(U^0,V^0\) such that
\[
    \sum_{\xi=\mu,\nu}
      \big(\|U^0-U^\xi\|_{L^2(\xi)}
                  +\|V^0-V^\xi\|_{L^2(\xi)}\big)=o(1),          \tag{AMS3}
\]
with the same uniform distance to the real interval
as in (OSF10). In fact any uniformly bounded analytic
realizations for \(\mu\) with small imaginary parts
work for \(\nu\) too. The difference \(D\) from the
common one has \(\int |D|^2 d\mu=o(1)\), hence
\(\int D^2d\nu=o(1)\) by (AMS1). Its imaginary part
is uniformly small. Thus \(\int |D|^2d\nu=o(1)\).
Consequently the two joint label laws agree up to
\(o(1)\) on fixed continuous tests and fixed rectangles,
using polynomial approximation and their continuous
individual distributions.

## 2. The law up to both earlier times

Use the same two single-disk stopping rules for the two
tests, possibly varying with the sequence. Use the same
notation \(h,k,b,c\) for histories and stopped points,
and \(\Lambda_\xi\) for (TSC1) with physical law \(\xi\).
In each law put
\[
       L_\xi=\{U^\xi>x^\xi(b),\ V^\xi>y^\xi(c)\}.
\]
For any fixed bounded rectangle step function \(f\) on
the two labels or fixed continuous \(f\), and **all**
measurable choices of unit algebra functions \(G_{h,k}\),
\[
 \begin{split}
       &\int \mathbf1_{L_\mu} f(U^\mu,V^\mu)
                         G_{h,k}(\zeta,\omega)d\Lambda_\mu\\
       &\hspace{8mm}-
        \int \mathbf1_{L_\nu} f(U^\nu,V^\nu)
                         G_{h,k}(\zeta,\omega)d\Lambda_\nu
                                                     =o(1).       \tag{AMS4}
 \end{split}
\]
Indeed for a polynomial in the labels use (AMS3) and
replace the indicators by the product
\((1-Q_b)(1-R_c)\) of the two common residuals from
(TSC2), in joint first mean. The remaining expression
is the integral of the same bounded analytic function
against \(\mu-\nu\). It is obtained by integrating in
\(d\lambda(h)d\kappa(k)\) the product of the analytic
label polynomial, \(G_{h,k}\), and the two factors
\(P_b(1-Q_b),P_c(1-R_c)\). The torus bound is independent
of the rules by the separate Poisson identities. Truncate
the stopped points to compact subdisks for the algebra
membership, then remove the truncations by (TSC1), with
cost bounded by a constant times the sum of the two
omitted probabilities. This proves the assertion for
polynomials. Approximate the other allowed functions
as after (TSC2).

As a consequence take \(f\) to be a fixed label rectangle
indicator, and stop at its two lower levels using the
first law's profiles. On that rectangle one may drop
\(\mathbf1_{L_\xi}\) up to \(o(1)\) for each law, by
(AMS2), the first hit property and conditional uniformity.
At level zero use the initial point. Taking \(G_{h,k}\)
constant in the physical pair with arbitrary measurable
dependence on histories gives
\[
    \left\|\operatorname{law}_\mu(h,k;\text{box})
             -\operatorname{law}_\nu(h,k;\text{box})\right\|_{\rm TV}
                                                         =o(1).   \tag{AMS5}
\]
These are subprobability laws, restricted to the label
box without division by its mass. The stopping rules
must be identical in the two laws. Closeness of profiles
does not imply total variation closeness of paths cut at
two differently defined first hits.

Thus one may restart the exits independently **after**
the two labels, restore (19) at negligible variation cost
and retain the earlier stopped history laws in the sense
of (AMS5). The assertions do not extend the comparison
to general bounded functions of the two terminal points.
