# Conditional separation after Poisson smoothing

26 December 2026. Endpoint track. This is conditional on
\(S_z(m,\delta)\le1\), at the **original** gap. It uses the
fractional projection bounds (FP2)–(FP5) in
[Fractional estimates](2026-12-26-fractional-projection-errors.md)
and the correction (LT3) of
[Localized tests](2026-12-26-localized-singular-tests.md).
Write \(A=A(\mathbb D^2)\), and
\[
 D_U(\lambda)=\sup_{\|G\|_\infty\le1,\ G\in A^m}
                            \left|\int UG\,d\lambda\right|.
\]
Variable rows \(F\) have \(\delta\le |F|\le1\) throughout
the closed bidisk. Let \(0<r<1\) vary arbitrarily,
\(U(z,w)=F(z,rw)\). Allow arbitrary torus probabilities
\(\lambda=d\lambda_1(z)d\lambda_z(w)\).

## 1. Conditional conclusion

Let \(\kappa_z\) be **any** Borel probability kernel on the
second circle such that all moments
\(\int w^j d\kappa_z,\ j\ge0\), are boundary functions of
\(H^\infty\) in \(z\) relative to Haar. Equivalently,
\(dm(z)d\kappa_z(w)\in\mathcal P_z\). No condition is imposed on
the choice of version on Haar-null sets. Write
\[
 d_r(\lambda_z,\kappa_z)=
    \sup_{\|f\|_\infty\le1,\ f\in A(\mathbb D)}
       \Re\int f(rw)\,d(\lambda_z-\kappa_z).
\]
This is measurable by a countable dense set. Then
\[
 \boxed{\quad D_U(\lambda)\to0\quad\Longrightarrow\quad
        \inf_{\kappa}\int d_r(\lambda_z,\kappa_z)\,d\lambda_1(z)
                                                  \to 2 .\quad} \tag{CS1}
\]
The first marginal in both terms of this distance is the
actual first marginal of \(\lambda\), with no density constants.
The testing function in the disk norm may depend measurably
on the terminal \(z\). The assertion is uniform over the rows,
the radii and the kernels.

As a consequence, (CS1) gives, writing
\(\alpha^r=P_r*\alpha\) for Poisson smoothing in \(w\),
\[
 \sup_\kappa\int
        \|(\lambda_z)^r\wedge(\kappa_z)^r\|\,d\lambda_1(z)=o(1),
                                                                  \tag{CS2}
\]
since analytic testing is bounded by the variation of the
smoothed difference. Only the implication from (CS1) is used.
In particular at \(r=e^{-1/N}\) for any grid of \(N\) equal
cells \(I_j\), and \(I_j^L\) enlarged by \(L\) neighbors on
each side for any fixed integer \(L\ge0\),
\[
 \sup_{\kappa}\int\sum_j\min\{\lambda_z(I_j),
                   \kappa_z(I_j^L)\}\,d\lambda_1(z)=o(1).         \tag{CS3}
\]
Indeed at every point of \(I_j\) the two smoothed densities
are at least \(c_L N\) times the respective masses, by the
Poisson kernel formula. Integrate the minimum over that cell.
The grid may even be chosen measurably for each \(z\).

One may assume \(D_F(\lambda)\to0\) and
\(c_F(w^N)\le B\) instead, by (CH1) of
[Changing a disk map](2026-12-26-small-changes-of-the-disk-map.md).
Thus \(N\) can be the degree bound in the second coordinate
when positive. With no degree assumption one still has the
conclusion of (CS1) at \(r=1\) for \(D_F(\lambda)\to0\).
For each row separately choose \(r<1\) sufficiently near one
that \(\|F-U\|_\infty=o(1)\), and use \(d_1\ge d_r\).

## 2. Proof for regular tests

First let \(\lambda=|x|^2\sigma\) with \(\sigma\) regular
(bounded positive density and bounded reciprocal, allowed
to vary), \(\|x\|=1\) in its analytic closure, and
\(\|M_U^*x\|\to0\). Use the first shift. With the notation of
(FP2) take the columns and near-interval functions for \(F\),
denoting the latter by \(Q_b^0\). Substitute \(rw\) for \(w\)
in both. The resulting \(Q_b=Q_b^0(z,rw)\) and columns satisfy
(FP2) for \(U\) with the same costs. Write \(X\) for the Wold
function of \(x\), \(d_b=\|X(b)\|^2\),
\(m_\zeta=\|X(\zeta)\|^2=d\lambda_1/dm\), and \(V_b\)
for the corresponding constant wandering function of norm
\(\sqrt{d_b}\) on a.e. fiber. Then \(d_0=o(1)\) by (FP3)
and the estimate for \(L_Q(0)\) in its proof, since \(L_Q(0)=0\).
Choose \(\eta\downarrow0\) slowly enough for (FP3)–(FP5)
and put \(p\in(1/2,1)\).

For a fixed \(0<t<1\) and each dyadic \(a=2^k,\ k\in\mathbb Z\),
take Brownian motion from \(0\) up to exit \(\zeta\). If
\(ta>d_0\), let \(H_a\) denote an interior hit of \(d_b=ta\)
and use the first hit \(b_a\). With expectations over paths,
\[
 \sum_a a\,\mathbb P(H_a)\le C_p/t,\qquad
 \sum_a a^{1-p}\mathbb E\big[\mathbf1_{H_a}
                 \|Q_{b_a}x-V_{b_a}\|_\zeta^{2p}\big]=o_t(1).   \tag{CS4}
\]
Sums omit \(ta\le d_0\). These are the bounds (AN4) in
[Nonconcentration](2026-12-26-all-level-nonconcentration.md):
the first follows from the geometric sum up to \(M^2/t\)
where \(M\) is the path maximum in (FP5). For the second,
condition at the hit before imposing any terminal restriction,
apply (FP3) and the triangle inequality, and bound
\(\sum_{a\le M^2/t} a^{1-p} M^{2p}\le C_{p,t} M^2\).
The expectation of \(M^2\) is uniformly bounded.

On \(A_a=\{a\le m_\zeta<2a\}\) with \(ta>d_0\) the hit occurs
almost surely by continuity and convergence at exit. On this
set \(\|Q_{b_a}x-V_{b_a}\|_\zeta\le C\sqrt a\), so (CS4)
implies
\[
   \sum_a\mathbb E\big[\mathbf1_{A_a}
                    \|Q_{b_a}x\|_\zeta^2\big]\le 2t+o_t(1).
                                                                  \tag{CS5}
\]
Indeed the error squared is bounded by \(Ca^{1-p}\) times
its power \(2p\), and \(\sum_a a\mathbb P(A_a)\le1\).
The omitted layers have total terminal mass at most \(2d_0/t\).

For the comparison kernel the function
\(z\mapsto\int Q_b(z,w)d\kappa_z(w)\) is analytic in the
boundary sense, with value 1 at \(b\). In fact
\(Q_b-1\in(z-b)A\); use the moment condition and uniform
polynomial approximation on the other factor. Hence
\[
    \mathbb E_b\int |1-Q_b(\zeta,w)|^2\,d\kappa_\zeta(w)
            \le C\eta
\]
by the near-interval bound \(|1-Q_b|^2\le1-\Re Q_b+C\eta\).
At the hit, condition on the past and bound \(m_\zeta\)
on \(A_a\) by \(2a\) before dropping that restriction. This
gives, by (CS4),
\[
 \sum_a\mathbb E\left[\mathbf1_{A_a} m_\zeta
       \int|1-Q_{b_a}(\zeta,w)|^2\,d\kappa_\zeta(w)\right]
                                                 \le C_p\eta/t . \tag{CS6}
\]
Borel center choices as in (FP2) justify these conditionings.

At exit use \(f(w)=(1-2Q_{b_a}^0(\zeta,w))/(1+2\eta)\)
in the definition of \(d_r\). The choice can depend on the
path since the upper bound \(d_r\) depends only on the exit.
Equations (CS5) and (CS6) and Cauchy–Schwarz give the lower
limit \(2-C\sqrt t\) for the integral, uniformly in \(\kappa\).
Send \(t\downarrow0\). There is no summation of a constant
error per dyadic scale.

## 3. Removing regularity

We give the details because a supremum of disk tests could
increase on passing to smooth measures. Put \(d=D_U(\lambda)\).
Hahn–Banach gives a row measure \(\xi\) of variation \(d\)
representing integration against \(U\,d\lambda\) on algebra
columns. The singular part of \(\lambda_1\) has mass
\(\le C_{m,\delta}d\). To see this, push
\(w^j(U\,d\lambda-d\xi)\) to the first coordinate for each
\(j\ge0\). These measures annihilate analytic polynomials,
hence have no singular part by the one-variable F. and M.
Riesz theorem. On a Haar-null support of the singular marginal
disintegrate against the sum of \(\lambda_1\) and the marginal
of \(|\xi|\). Almost everywhere the fiber functionals agree
on every analytic polynomial in \(w\) and then on the disk
algebra. Use a bounded disk inverse of \(U(z,\cdot)\) there,
of uniform cost by the disk theorem, and integrate the resulting
inequality. No measurable choice of disk inverses is needed.
Remove the singular part and renormalize, at variation cost
\(O(d)\), retaining \(D_U=o(1)\).

For a fixed kernel the integral on the left of (CS1) is
Lipschitz with constant two for the variation norm in \(\lambda\).
Indeed take a supremum over measurable choices of disk functions
from a countable dense list and integrate the two linear terms
against \(\lambda\) and \(\lambda_1\), respectively. Thus this
removal and subsequent variation changes cost \(o(1)\).

Now \(\lambda_1\ll m\). Use (LT3) to change \(\lambda\) to
a probability \(\lambda'\) at variation cost \(o(1)\) satisfying
\[
    \left|\int UG\,d\lambda'\right|\le o(1)\|G\|_{L^2(\lambda')}.
\]
Convolve both by the same strictly positive polynomial
approximate identity in both coordinates. For the convolution
of \(\lambda'\) the last inequality persists with an arbitrarily
small extra error, by applying it to rotations of \(G\), using
Cauchy–Schwarz, and bounding the root mean square change in
the fixed row \(U\) by continuity. This gives a regular test
with \(x=1\). Its variation distance to the convolution of
\(\lambda\) is still \(o(1)\).

Finally for each individual \(\lambda,r<1\) the integrated
distance for its convolution converges to the original one
uniformly in \(\kappa\). Truncate \(f(rw)\) uniformly after
\(J\) terms at cost at most \(r^{J+1}/(1-r)\). For each
\(0\le j\le J\), the measure on the first circle obtained by
pushing \(w^j\lambda\) forward has an \(L^1\) density.
The corresponding smoothed densities converge in first norm
by convolution and the scalar Fourier factors tending to one.
This controls even arbitrary measurable choices of the
coefficients of \(f\), since they are bounded by one. The term
with \(\kappa\) only requires convergence of the first marginal
in variation. Choose \(J\) and then the smoothing separately
in each test. This proves (CS1) without a common bandwidth.

These results are necessary conditions on failure tests.
They do not give the non-strict endpoint or exclude failure.
