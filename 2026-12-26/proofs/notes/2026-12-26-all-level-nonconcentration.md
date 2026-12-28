# Nonconcentration at all projection levels

26 December 2026. Endpoint track. This is conditional on \(S_z\le1\).
We use [Fractional projection errors](2026-12-26-fractional-projection-errors.md)
for a **single** sequence of test probabilities and vectors, including
arbitrary marginals. The proof treats all absolute levels of the
projection norm, without a uniform upper or lower density bound.

## 1. Result

Fix \(m,\delta\) and suppose \(s(m,\delta)\le1\).
Let \(F\in A(\mathbb D^2)^{1\times m}\), \(\delta\le|F|\le1\)
on the closed bidisk, and let \(\mu\) be any torus probability,
both allowed to vary. Suppose
\[
        \left|\int FG\,d\mu\right|
                   \le \rho\|G\|_{L^2(\mu)}\quad(G\in A^m),
                   \qquad \rho\longrightarrow0 .               \tag{AN1}
\]
Disintegrate \(\mu=d\mu_1(\zeta)\,d\mu_\zeta(w)\).
Then
\[
           \boxed{\ \int\sup_{\omega\in\mathbb T}
                  \mu_\zeta(\{\omega\})\,d\mu_1(\zeta)=o(1).\ }   \tag{AN2}
\]
There is a stronger polynomial assertion. Suppose \(F\) has degree
at most \(D\) in \(w\), unrestricted in \(z\), and assume
\(s(m,\delta/4)\le1\). For the \(D+1\) equal angular cells \(I_l\)
with any fixed endpoint convention,
\[
           \boxed{\ \int\max_l\mu_\zeta(I_l)\,d\mu_1(\zeta)
                                             =o(1).\ }           \tag{AN3}
\]
This includes the largest moving arc of length at most
\(2\pi/(D+1)\), by covering with at most three cells. Both
conclusions hold in the exchanged direction on **the same laws**,
with the corresponding degree. The unrestricted estimate (19)
in [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
implies (AN1) by Cauchy–Schwarz.

We first prove the assertions for the law \(\mu=|x|^2\sigma\)
of [Fractional projection errors](2026-12-26-fractional-projection-errors.md),
where the regular base \(\sigma\) is equivalent to product Haar
with bounded density and reciprocal for each test,
\(\|x\|_2=1\), \(\|h\|_2=\|M_F^*x\|_2\to0\) on the analytic
closure in that base. This implies (AN1) by testing on \(xG\).
In particular one can take \(x=1\) for regular laws satisfying
(AN1). We use \(d_b=\|X(b)\|^2\) as there. Then \(d_0=o(1)\)
by the disk right inverse evaluated on the other coordinate
at 0 and \(A_F(0)^*X(0)=o(1)\) from (P7) or (FP2)–(FP3).
For the latter alternative, \(L_Q(0)=0\) and
\(\|L_Q(0)-X(0)^*\|\le C_p\eta^{1/r'}U_0\).

## 2. Passage through all heights

Use planar Brownian motion from 0 up to exit at \(\zeta\);
the exit law is normalized Haar. The conditional exit law at
any interior stopping point \(b\) is Poisson at \(b\).
Write \(M=\sup_b U_b\) along this path.
By (FP5), \(\mathbb E M^2\le C_p\). Also \(d_b\le U_b^2\)
and \(d_b\to m_\zeta=\|X(\zeta)\|^2\) almost surely along the
path, by continuous harmonic extension in the interior and
martingale convergence to the boundary variable \(X(\zeta)\).
The terminal mass is integrable with mean one. With a polynomial
density for the base and \(x=1\), \(X\) is even a polynomial as
in [Rescaling a projection level](2026-12-26-rescaling-a-projection-level.md).

The following bound will be used for each fixed \(t>0\).
At each dyadic \(a=2^k\), \(k\in\mathbb Z\), let \(b=b(a,t)\)
be the first interior hit of \(d_b=ta\), considering only levels
strictly above \(d_0\). Write \(H\) for the event of a hit.
As in (FP3) put
\[
       R_b(\zeta)=\|q_b x-V_b\|_\zeta+
                                \|(Q_b-q_b)x\|_\zeta .
\]
With \(r=2p\), by (FP3), conditional expectation and the geometric
sum on each path,
\[
 \begin{split}
 \sum_a a^{1-p}\mathbb E[\mathbf1_H R_b^r]
    &\le C_p \eta^{p^2/r'}\,\mathbb E\sum_{a:\,ta\le M^2}
                                              a^{1-p} M^r\\
    &\le C_{p,t}\eta^{p^2/r'}\mathbb E M^2=o(1).                  \tag{AN4}
 \end{split}
\]
The constants can depend on \(t\). A hit is a stopping event
before exit, so no conditioning on the future terminal norm
precedes the use of (FP3). Similarly
\(\sum_a a\,\mathbb P(H)\le C_t\mathbb E M^2\).
For \(0<t<t'\) and the two successive hits \(b,b'\) at levels
\(ta,t'a\), (FP4) gives
\[
        \sum_a\mathbb E[\mathbf1_{H'}\|(1-q_{b'})V_b\|_\zeta^2]
                                   \le C_t\eta\mathbb E M^2 .    \tag{AN5}
\]
Here \(H'\) is the hit of the second level and both are above
\(d_0\). Apply (FP4) conditionally at \(b'\) with the already
chosen wandering vector of norm \(\sqrt{ta}\). All wandering
functions and their evaluations in a fiber may be chosen jointly
measurably by a countable orthonormal basis and the almost
everywhere isometry of the fiber map on its countable span.
This also justifies the conditional use for random centers.

## 3. Splitting the terminal fiber

Fix \(J\ge2\). On \(\{a\le m_\zeta<2a\}\) omit the paths with
\(a/J\le d_0\). Their combined terminal mass is at most \(2Jd_0\).
For the remaining paths take \(t=j/J\), \(j=1,\ldots,2J\),
at the levels \(ta<m_\zeta\). There is at least one such level,
and each is hit in order before exit by continuity. Fix
\(0<\gamma<1/8\). Apart from paths of total terminal mass \(o(1)\)
all the following conditions hold at the chosen levels:
\[
       R_{b_j}(\zeta)\le\gamma\sqrt a,\qquad
       \|(1-q_{b_{j+1}})V_{b_j}\|_\zeta\le\gamma\sqrt a .
\]
Indeed use \(m_\zeta<2a\) in the estimate for the exceptional
paths, then (AN4)–(AN5) and Markov for the fixed finite list of
\(t\)'s. All limits here are along tests at fixed \(J,\gamma\).

At such a terminal fiber let \(\lambda_\zeta=|x|^2\sigma_\zeta^0\),
of mass \(m_\zeta\). Each selector \(q_j=q_{b_j}\) now satisfies
\[
  \left|\lambda_\zeta(q_j=1)-ja/J\right|\le4\gamma a,\qquad
       \lambda_\zeta(q_j=1,q_{j+1}=0)\le4\gamma^2 a .
\]
Use the reverse triangle inequality for the norm of \(q_j x\)
in the first estimate, and insert \(V_{b_j}\) in the second.
Discard from this fiber the union of the latter exception sets
and the sets \(|Q_{b_j}-q_j|>1/8\), at total cost
\(C J\gamma^2 a\) by the bound on \(R\).
On what remains the selectors increase, and each fixed binary
pattern has mass at most
\[
                   a/J+C\gamma a+C J\gamma^2 a .                \tag{AN6}
\]
For the two extreme patterns use the first and last chosen level,
whose distances to 0 and \(m_\zeta\) are at most \(a/J\).
For an interior pattern take the corresponding adjacent difference.
In particular any one atom has at most the bound (AN6) plus
the discarded mass.

For (AN3) we arrange that a fixed number of subarcs per cell
suffices to make every good point of each subarc have the same
binary pattern. Indeed there is a fixed \(c_\delta>0\) such that
on \(|w|\le1+c_\delta/(D+1)\), uniformly in \(|z|\le1\), the row
has norm between \(\delta/2\) and 2. This follows by the polynomial
growth bound and Cauchy's estimate as in
[Concentrated cell masses](2026-12-26-concentrated-cell-masses.md),
Section 2. Apply (FP2) to \(F(z,(1+c_\delta/(D+1))w)/2\), then
restrict the lifts back, absorbing the scaling in the columns.
The resulting \(Q_b\) are bounded by 2 throughout the enlarged
disk, and their \(w\)-derivatives on the original disk by
\(C_\delta(D+1)\). On each of a fixed number \(C'_\delta\) of
subarcs of \(I_l\), the oscillation of each \(Q_b\) is below \(1/2\).
Good points on that subarc cannot have different selectors.

Integrate the resulting bounds and use \(a\le m_\zeta\) on the
layer with that value of \(a\). The atom or cell maximum depends
only on the exit point, so it is legitimate that the selectors
also depend on the path. The limsup is at most
\(C_\delta(1/J+\gamma+J\gamma^2)\).
Let \(\gamma\downarrow0\), then \(J\to\infty\).

## 4. Removing regularity

For (AN3) use a shifted cell grid with all endpoints null for
the second marginal, and compare with any grid by at most three
adjacent cells. For a finite partition of this kind the formula
\[
   \int\max_l\mu_\zeta(I_l)\,d\mu_1(\zeta)
     =\sup\int\sum_l a_l(\zeta)\mathbf1_{I_l}(w)\,d\mu
\]
holds with the supremum over continuous functions into the
probability simplex. Indeed the measurable maximizing selector
can be approximated in first norm for the finite marginal,
for instance by continuous extension on a compact set of large
measure followed by projection to the simplex.

Convolve each \(\mu\) by a strictly positive trigonometric
approximate identity in both variables. For each fixed test
(AN1) persists up to an arbitrarily small addition to \(\rho\).
To see this, apply (AN1) to the rotated columns, integrate over
the rotation and use Cauchy–Schwarz. The difference of the two
row values costs at most the root mean square of their uniform
difference at this rotation, which tends to zero by continuity
of that particular row. For the fixed partition and a fixed
continuous near-maximizer the displayed integral converges, since
the boundaries are null. Choose the smoothing separately in
each test. This proves (AN3) for arbitrary laws.

For (AN2) with arbitrary rows, one additional point is necessary.
A smooth measure has no conditional atoms. **We do not transfer
the atom conclusion by weak convergence.** At each test instead
choose the column families in (FP2) before smoothing, with
\(\eta\to0\) slow enough for (AN1). They may be chosen jointly
equicontinuous in \(w\) over all \(b\), for this test. Start with slack, using \(\eta/4\). For a single
\(u<1\) close enough to one replace \(G_b\) by
\[
             G_b(z,uw)/[F(b,w)G_b(b,uw)] .
\]
The denominator is uniformly close to one by (FP2) and
\(K_{\eta/4}\sup|F(z,w)-F(z,uw)|\to0\) as \(u\uparrow1\)
for this test. The new pairing differs uniformly from
\(Q_b(z,uw)\) by an arbitrarily small error. The column cost
is at most \(2K_{\eta/4}\), and Cauchy's estimate on the
dilated columns and uniform continuity of \(F\) give the
required equicontinuity. Use the adjusted cost in (FP3).

Choose a finite equal grid with null endpoints so fine that
each \(Q_b(\zeta,\cdot)\) oscillates by less than \(1/2\)
on its cells for all \(\zeta,b\). The proof of Section 3 applies
to the maximum on this grid with one subarc per cell. Transfer
this finite-grid estimate by smoothing as before. It bounds
the largest atom, proving (AN2). In fact it bounds a maximum
at the chosen row-dependent scale. This scale need not be
comparable to the reciprocal degree under the weaker hypothesis
\(s(m,\delta)\le1\) alone.

An arbitrary singular first marginal is permitted, as the formula
with continuous selectors was in its own first norm. No passage
from averaged errors at one radius to a supremum over all radii
was used. The conclusions constrain possible laws of failure and
do not give a uniform lower bound in (AN1) for unrestricted laws.
