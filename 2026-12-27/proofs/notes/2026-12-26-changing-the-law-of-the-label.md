# Changing the law of the label at the same parent

26 December 2026. Assume \(S_z(m,\delta)\le1\) and the sequence
(19) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
with positive trigonometric polynomial laws. Use the notation of
[Ordered samples](2026-12-26-order-on-conditional-fiber-samples.md)
and [Labels and energy](2026-12-26-labels-and-derivative-energy.md).
All assertions here are conditional. The row \(F\) is unchanged.
Norms of measures below are variation norms without a factor \(1/2\).

## 1. A distribution change

Let \(h\ge0\) be any fixed \(L^1[0,1]\) function of integral one,
and put \(H(t)=\int_0^t h(r)dr\). There are new regular laws
\(\nu=d\nu_\zeta\,dm(\zeta)\) and errors satisfying (19) for
the **same** \(F\), such that
\[
 \begin{split}
   \|\nu-h(U)\mu\|_{\rm TV}&=o(1),\\
   \int|U^\nu-H(U)|d\nu&=o(1),\\
   \mathbb E\sup_{s\le T}|x^\nu(B_s)-H(x(B_s))|&=o(1).
 \end{split}                                                    \tag{CLL1}
\]
Here \(x^\nu,U^\nu\) are the usual projection profile and uniform
label for \(\nu\), constructed afresh. For example one may retain
only a fixed interior interval, renormalizing the law and the
profile. In (CLL1) one may require strictly positive polynomial
densities for each new test. There is also a useful stability
claim. If another sequence for the same row already satisfies
(19) with regular polynomial laws and the **first** conclusion,
the other two follow. No bound on the densities relative to one
another is assumed. The proof first treats this stability claim.

## 2. Reading the label at arbitrary stopping times

Write \(q_c\) for the indicators in (OSF3), using a common
sufficiently slow accuracy whenever there are multiple laws.
For any stopping time \(\sigma<T\) of the first disk Brownian
motion from 0, possibly moving with the test, we have
\[
   \mathbb E\int
    |q_{B_\sigma}(\zeta,w)-\mathbf1_{\{U(\zeta,w)\le x(B_\sigma)\}}|
                                 d\mu_\zeta(w)=o(1) .            \tag{CLL2}
\]
Here \(\zeta=B_T\). All estimates in (CLL2) are uniform over
such \(\sigma\). Changing to any slower common filters is allowed
by (OSF3), since the same \(V_c\) works for both, also for
\(c=B_\sigma\) by the conditional exit law.

For proof, use a fixed finite rational grid of mesh \(d\)
including 0 and 1. Let \(\sigma_v\) be the first hit of \(x=v\)
at the interior grid points, with \(\sigma_0=0,\sigma_1=T\).
Except on a set of path probability \(o(1)\), (LE2) gives
\(v-2d\le x(B_s)\le v+d\) between any two successive hits
starting at \(v\), using also \(x(0)<d\). The upper bound
uses continuity and the first hit of the next level.
For each fixed interior grid point, set \(b_v=B_{\sigma_v}\).
By (OSF6) and conditional uniformity,
\[
     \mathbb E|\langle X(\zeta),X(b_v)\rangle-v|^2=o(1).
\]
Indeed condition on the path and integrate the physical
pairing between 1 and \(V_{b_v}\) on that fiber. By Doob's
inequality the same holds with the supremum between
\(\sigma_v\) and \(T\) in place of terminal evaluation of
the first argument. The stopped scalar process is a martingale
on that interval with its initial direction frozen. At 0 the
analogous bound follows from \(x(0)=o(1)\).

For \(c=B_\sigma\), on paths with \(\sigma\) in the grid
segment starting at \(v\), the squared conditional distance
of \(V_c,V_{b_v}\) is exactly \(\|X(c)-X(b_v)\|^2\). For
the initial segment use \(b_0=0\). Summing over the finitely
many segments, this distance in squared mean is at most
\(d+o(1)\) by the preceding pairing estimate and the upper
bound on \(x(c)\). The finite span convention in (OSF3)
justifies evaluating the conditional equalities even at
path-dependent centers. Now use (OSF6) for each grid hit,
the first estimate of (OSF3) at \(c\), and the conditional
uniform law of \(U\) for the final change of thresholds.
The latter change costs at most \(2d+o(1)\) in first mean.
Let \(d\to0\). This proves (CLL2).

## 3. Comparing the profiles

Suppose \(\nu\) has the first property in (CLL1). Formula
(CLL2) for \(\mu\) also holds with integration against
\(\nu_\zeta\) **and the original threshold and label**,
since the errors are bounded, the exit has Haar law, and
\(\int_{\{h(U)>A\}}h(U)d\mu\to0\) uniformly as \(A\to\infty\).
By (OSF3) for the new law,
\[
 \mathbb E\left|
     x^\nu(B_\sigma)-\int q_{B_\sigma}d\nu_\zeta
                           \right|=o(1)
\]
uniformly in \(\sigma<T\). Indeed integrate the squared
modulus of the new wandering vector conditionally and use
Cauchy–Schwarz with (OSF3). The preceding comparison and
conditional uniformity give
\[
    \sup_{\sigma<T}
       \mathbb E|x^\nu(B_\sigma)-H(x(B_\sigma))|=o(1).           \tag{CLL3}
\]
This implies the path supremum comparison in (CLL1).
For fixed \(\epsilon>0\) stop at the first discrepancy
\(\ge\epsilon\), capped by the first exit of a concentric
disk of radius \(r<1\). Each profile is continuous on the
closed disk and equals 1 on the circle. Let \(r\uparrow1\)
for each test using the uniform stopping bound. This makes
the probability of any discrepancy greater than \(\epsilon\)
tend to zero, which suffices by boundedness.

Finally for any fixed interior rational \(t\), choose
\(v\in(0,1)\) with \(H(v)=t\). At the old first hit of
\(v\), (CLL2) holds in both readings. The new threshold
can be replaced by \(t\) by (CLL3) and conditional uniformity
of \(U^\nu\). The old event \(U\le v\) agrees with \(H(U)\le t\)
up to negligible \(\nu\) mass, since any additional plateau
has zero mass under \(h(U)\mu\). Thus each rational prefix
of \(U^\nu\) agrees in first mean with the same prefix of
\(H(U)\). A finite grid proves the label assertion in (CLL1).

## 4. An analytic conditional normalizer

For fixed rational \(t\in(0,1)\) use \(R_t\) of (OSF11).
There exists \(m_t\in H^\infty(\mathbb D)\) with
\[
 m_t(0)=t,\qquad
      \left\|m_t(\zeta)-\int R_t\,d\mu_\zeta\right\|_\infty=o(1).
                                                                  \tag{CLL4}
\]
Here the norm is essential supremum in the first coordinate.
For \(Q_b=FG_b\) used to construct \(R_t\), write
\[
     l_b(\zeta)=\int(F-E)G_b\,d\mu_\zeta.
\]
It is bounded analytic in the first coordinate with zero
constant by (19), and within \(\rho\sup_c\|G_c\|_\infty=o(1)\)
uniformly of \(\int Q_b\,d\mu_\zeta\). On the level \(x(b)=t\),
(20) gives \(l_b(b)=t+o(1)\) uniformly by Poisson integration.
Define
\[
       m_t(\zeta)=t+\int P_b(\zeta)(l_b(\zeta)-l_b(b))\,d\beta_t(b).
\]
The integrand is a bounded analytic boundary function
vanishing at 0 by the same cancellation as (OSF11).
For the fixed test the hit set is compact in the open disk,
and a jointly measurable version is provided by the Borel
choices of \(G_b\) and the conditional integrals. Fubini
on Fourier coefficients justifies the assertion without
norm measurability in \(H^\infty\). By (OSF4) the average
error is uniform independently of this compact set. This
proves (CLL4).

## 5. Construction for a prefix or tail

Use \(R=R_t,\ m=m_t\) or \(R=1-R_t,\ m=1-m_t\). Let \(r=\Re R\)
and \(M=\int r\,d\mu_\zeta\). With \(\alpha\to0\) bounding
the error in (CLL4) and the distance of \(R\) to the segment
\([0,1]\) in uniform norm, choose \(0<\eta\to0\) so slowly
that \((\rho+\alpha)/\eta^4\to0\). Set
\[
       a=\frac{r+\eta}{M+\eta},\qquad
       D=\frac{R+\eta}{m+\eta},\qquad d\nu=a\,d\mu .             \tag{CLL5}
\]
Then \(c\eta\le a\le C/\eta\), the first marginal is exactly
Haar, \(D\) is a bounded analytic multiplier, and
\(\|a-D\|_\infty\le C\alpha/\eta^2\). The analytic inverse
of \(m+\eta\) is bounded by the real-part lower bound,
which passes inside by Poisson integration. The error row
\[
                   E^\nu=F-(F-E)D/a
\]
satisfies (19) under \(\nu\). Indeed its conditional second
norm is at most
\[
       \rho/\sqrt{c\eta}+(1+\rho)\|a-D\|_\infty/\sqrt{c\eta}
                                                              =o(1)
\]
by writing \(aE^\nu=(a-D)F+DE\), or equivalently
\(aE^\nu=(a-D)(F-E)+aE\) with \(a\le C/\eta\)
and a suitably small absolute \(c\). The annihilation follows
by testing (19) against \(DG\), using radial approximations
for the bounded one-variable inverse and dominated convergence.
By (OSF11) the numerator \(r+\eta\) tends in first mean
to the indicator of the chosen prefix or tail. Its conditional
integral tends in first mean to the fixed positive mass of
that event. Dividing by the conditional integral therefore
gives convergence in variation to the normalized restriction.
Explicitly for a positive density \(d\) of conditional mass
\(m_d\), the conditional first norm of \(d/m_d-d/p\) equals
\(|m_d-p|/p\) for constant \(p>0\).

Smooth each new law and annihilating measure as in the proof
of (20), to variation error \(o(1)\) in the law. This is
possible by absolute continuity and test-by-test continuity
of \(F\). The conditional errors still tend to zero. Thus we
may apply Sections 2–3 to each normalized restriction.

## 6. Interior intervals and arbitrary distributions

First restrict to the prefix at a positive rational \(b<1\),
then in that law to the tail at rational \(a/b\), where
\(0<a<b\) are rational. In the intermediate law (CLL1)
has already identified its label with
\(\min(U/b,1)+o(1)\) in first mean. The two tail events
therefore agree in variation to \(o(1)\) with the corresponding
cut at \(U=a\), by uniform distribution of the intermediate
label. This constructs the normalized restriction to \((a,b]\).
Endpoint intervals use just the first construction.

Finite convex combinations retain (19) by adding the
annihilating measures with the same coefficients and taking
the conditional weighted average of the errors. Jensen
bounds the resulting conditional second norm by the largest
individual bound. The laws are still positive polynomials.
Approximate \(h\) in first norm by nonnegative probability
step functions on rational intervals. Choose successive
fixed approximants sufficiently slowly along the sequence.
The total variation error for the target change is the
first norm error of the approximant by uniformity of \(U\).
This gives the first claim of (CLL1), and the stability
argument completes the proof.

In particular a fixed fraction of the label can be removed
from either end, or both, while retaining the original bidisk
gap and the null test. This does not give a rate uniform in
shrinking interval lengths. The projection growth may occupy
arbitrarily many scales within each retained interval.

