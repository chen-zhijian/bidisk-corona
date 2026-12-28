# R311. A delayed kernel obstruction after contraction

27 December 2026, endpoint. Working proof. We test the passage from a prescribed smooth inverse to a holomorphic column with a moving delay in [R300 §§2–4](2026-12-27-r300-disk-division-preserving-variation.md). The single scale kernel is from [R016 §1](2026-12-26-frequency-variation.md). In [R304 §§3–4](2026-12-27-r304-branching-cost-of-the-jones-correction.md) contraction removes the obstruction for the displayed data. Here the correction has only one exterior coordinate, and an obstruction survives contraction along a single chain.

**Results.** Even for smooth exact lifts with summable changes and summable normalized derivatives, any correction preserving a common power of the second variable can require variation of order \(n^{1/q}\) after compensation for the delays. The integral of the maximum of the naturally scaled absolute kernels must then grow linearly in \(n\). There is also no universal linear solver on the derivative data giving a uniform variation estimate, even allowing operations in both variables. These results concern prescribed lifts. The constant row in the proof has a constant inverse.

## 1. Setup and statement

Use the closed bidisk for the smooth data, normalized Haar measure \(dm\) and ordinary area \(dA\). Write \(\bar\partial_z=\partial/\partial\bar z\). On a list of length \(n\) use
\[
 V_q(x)=\max_{\mathcal I}\left(\sum_{[l,r]\in\mathcal I}
                           |x_r-x_l|^q\right)^{1/q},\qquad
 \|x\|_{q,*}=\max_i|x_i|+V_q(x),                                  \tag{DK1}
\]
where \(\mathcal I\) ranges over edge-disjoint nondegenerate intervals of integer vertices and \(1\le q<\infty\). Always evaluate the list at one common point before taking variation. Holomorphic outputs may be bounded holomorphic on the open bidisk, in which case boundary norms use almost everywhere limits on the torus.

Take \(n\ge2,\ N_i=2^i,\ 1\le i\le n,\ A=9N_n\). All rows equal \(F_i=(1,0)\), of norm one on the closed bidisk. For \(Y_i=(1,h_i)^{\mathsf t}\) smooth in \(z\) and holomorphic in \(w\), the data \(z^{N_i}Y_i\wedge\bar\partial_z Y_i\) have just one scalar coordinate \(D_i=z^{N_i}\bar\partial_z h_i\). The desired correction satisfies
\[
 \bar\partial_z U_i=D_i,\qquad
 T_i=z^{N_i}h_i-U_i\in H^\infty(\mathbb D^2).                      \tag{DK2}
\]
Indeed \(\iota_{(1,0)}(e_1\wedge e_2)=e_2\), so the delayed column is \((z^{N_i},T_i)^{\mathsf t}\). The compensated column on the torus is \((1,z^{-N_i}T_i)^{\mathsf t}\). We allow distributional solutions, using the representative in (DK2). The formula makes \(U_i\) holomorphic in \(w\).

We give polynomials in \(z,\bar z,w\) satisfying
\[
 F_iY_i=1,\qquad
 \sup_{\overline{\mathbb D}^2}\sum_i\left(
 |h_i|+\frac{|\partial_z h_i|+|\bar\partial_z h_i|}{N_i}\right)
 \le C_0,\qquad D_i\in w^A\mathbb C[z,\bar z,w],\quad C_0=5040 .  \tag{DK3}
\]
In particular the one-variation of \(Y\) is at most \(2C_0\), and the normalized derivative lists have the same bound. For **every** solution of (DK2) with
\[
       [w^l]U_i(z,w)=0\qquad(0\le l<A,\ z\in\mathbb D),           \tag{DK4}
\]
one has
\[
 \begin{split}
 \operatorname*{ess\,sup}_{\mathbb T^2}
             V_q((z^{-N_i}T_i)_i)&\ge(n-1)^{1/q},\\
 \sup_{\mathbb D^2}\sum_i|T_i|&\ge n .
 \end{split}                                                       \tag{DK5}
\]
The coefficients in (DK4) are Taylor coefficients at \(w=0\). There is no linearity or causality assumption for (DK5), and the \(U_i\) can be chosen jointly after seeing the entire list. In §5 we remove (DK4) for a single linear rule applied to all rotations of the data. The example uses the matching derivative scales of R300 §2 with a different power at each step. It imposes no restriction on derivatives in \(w\).

## 2. The lifts and their size

Write \(N=N_i\) and define
\[
 \begin{split}
 P_N(z,w)&=\frac1N\sum_{v=0}^{N-1}z^v w^{N-1-v},\\
 h_i^+&=P_N^2(5z^{4N}w^{A-8N}-4z^{5N}w^{A-9N}),\\
 h_i^-&=P_N^2(-5\bar z^{4N}w^A+4\bar z^{5N}w^{A+N}),\\
 h_i&=h_i^++h_i^-,\\
 D_i&=-20N z^N P_N^2\bar z^{4N-1}w^A(1-(\bar z w)^N).
 \end{split}                                                       \tag{DK6}
\]
The smallest \(w\)-exponent in the two brackets defining \(h_i^+,h_i^-\) is \(A-9N\ge0\). The derivative formula follows by differentiation. The minus superscript denotes the part using \(\bar z\), with its signs included.

Put \(d=|z-w|+1-|w|\). The geometric sum gives
\[
 |P_N|\le\min(1,3/(Nd)),\qquad |\partial_z P_N|\le N/2.
\]
In fact \(N|z-w||P_N|\le2\) by telescoping and \(N(1-|w|)|P_N|\le1\) by summing absolute values. The derivative estimate follows by summing \(v/N\).

Let \(B\) denote the sum of the two brackets multiplying \(P_N^2\) in (DK6). Factor out \(w^{A-9N}\). The remaining four terms have degrees \(5N,5N,13N,15N\) in \(z,\bar z,w\) and vanish in sum at \(z=w=\omega\in\mathbb T\). Choose \(\omega=w/|w|\) for \(w\ne0\) and any unit \(\omega\) at zero. Both \(|z-\omega|,|w-\omega|\) are at most \(d\). Telescoping each monomial gives
\[
 |B|\le170\min(1,Nd)
\]
since \(5\cdot5+4\cdot5+5\cdot13+4\cdot15=170\), and the absolute coefficient sum is 18. Also
\[
 \partial_z B=20N z^{4N-1}w^{A-9N}(w^N-z^N),\quad
 \bar\partial_z B=-20N\bar z^{4N-1}w^A(1-(\bar z w)^N).
\]
Each has modulus at most \(40N\min(1,Nd)\), using \(|1-\bar z w|\le 2d\). Consequently the summand in (DK3) is bounded by
\[
 \min(1,Nd)(250|P_N|^2+170|P_N|)
       \le1260\min(Nd,(Nd)^{-1}).
\]
At \(d=0\) use zero by the formulas. At \(d>0\) the sum of the last minima over dyadic \(N\) is at most four, by splitting at \(Nd=1\). This proves (DK3).

### Separate Carleson estimates

Even before applying the delays, for every fixed \(w\) the density
\[
                 \sigma_w(z)=\sum_i|\bar\partial_z h_i(z,w)|
\]
satisfies the two bounds of R304 (BJC3) uniformly in \(w,n\). For \(r=|z|\) each summand is bounded by \(40N r^{4N-1}|P_N|^2\). The sum without \(|P_N|^2\) is \(O((1-r)^{-1})\) by \(r^{4N-1}\le e^{-N(1-r)}\) and dyadic summation, splitting at \(N(1-r)=1\). On a Carleson box of normalized arc length \(u\) and radial depth \(u\), the terms with \(N\le 1/u\) have sum at most \(80/u\), and the area is at most \(2\pi u^2\). For larger \(N\) integrate over the whole disk. Orthogonality gives \(\int|P_N(r\zeta,w)|^2\,dm(\zeta)\le1/N\). The radial integral of \(r^{4N-1}r\) is at most \(1/(4N)\), so each term costs at most \(20\pi/N\). The sum over \(N>1/u\) is at most \(40\pi u\).

A single majorant for all \(w\) already has total mass at least a constant times \(n\). On \(1/(4N)\le1-r\le1/(2N)\) take \(z=r\zeta,\ w=\zeta\). Then \(|P_N|\ge r^{N-1}\), \(1-r^N\ge1-e^{-1/4}\) and \(r^{6N-3}\ge e^{-6}\) by \(\log(1-x)\ge-2x\) for \(0\le x\le1/2\). The \(i\)-th density is at least a fixed positive multiple of \(N\) throughout this annulus with that choice of \(w\). The annuli have disjoint interiors and area comparable to \(1/N\). Continuity also permits using the supremum over the open \(w\)-disk. Thus the separate bounds alone cannot supply a common density.

## 3. Diagonal coefficients after the correction

By (DK4) and (DK6) the holomorphic function \(T_i-z^{N_i}h_i^+\) is divisible by \(w^A\). This follows by taking the first \(A\) Taylor coefficients, even though the two terms \(z^{N_i}h_i^-\) and \(U_i\) making up the difference are only smooth in \(z\). On the diagonal \(P_N(t,t)=t^{N-1}\), and the two terms of \(h_i^+\) combine to \(t^{A-2N_i-2}\). Hence
\[
 \begin{split}
 T_i(t,t)&=t^{A-N_i-2}+O(t^A),\\
 Q_i(z,w)&=z^{N_n-N_i}T_i(z,w),\\
 Q_i(t,t)&=t^{A+N_n-2N_i-2}+O(t^{A+N_n-N_i}).
 \end{split}                                                       \tag{DK7}
\]
The displayed orders refer to Taylor expansions at zero. They are all nonnegative, and each remainder starts strictly above the displayed leading term.

For \(0<r<1\), coefficient extraction gives
\(\int|T_i(r\zeta,r\zeta)|\,dm(\zeta)\ge r^{A-N_i-2}\).
Sum over \(i\) and let \(r\) tend to one to obtain the second assertion of (DK5). For the first, put \(b_i=A+N_n-2N_i-2\). The \(b_i\) decrease strictly, so for \(i\ge2\) the coefficient of \(t^{b_i}\) in \(Q_i(t,t)-Q_{i-1}(t,t)\) equals one. Hölder's inequality gives
\[
 \sum_{i=2}^n\int |Q_i(r\zeta,r\zeta)-Q_{i-1}(r\zeta,r\zeta)|^q
                        \,dm(\zeta)\ \ge\ \sum_{i=2}^n r^{q b_i}. \tag{DK8}
\]
The \(\ell^q\)-norm of this vector of differences at any interior point is bounded by the essential supremum of its boundary norm. Apply the scalar maximum principle for bounded holomorphic functions to each norm-one dual pairing, or use product Poisson integration. On the torus the common unimodular factor \(z^{N_n}\) identifies these differences with the consecutive changes of \(z^{-N_i}T_i\). Those changes are an allowed family in (DK1). Letting \(r\) tend to one proves (DK5). In particular this argument never restricts almost everywhere boundary values to a diagonal of zero Haar measure.

The order in \(n\) of both bounds is sharp for these data. Take \(U_i=z^{N_i}h_i^-\), so \(T_i=z^{N_i}h_i^+\). Conditions (DK2) and (DK4) hold and \(|T_i|\le9\). A collection in (DK1) has at most \(n-1\) intervals, giving an upper bound \(18(n-1)^{1/q}\) in the first estimate, and the sum in the second is at most \(9n\).

### The same bounds for the primitives

In fact the essential supremum on the torus of \(\sum_i|U_i|\) is at least \(n\), and that of \(V_q((z^{-N_i}U_i)_i)\) is at least \((n-1)^{1/q}\). To check this use \(h_i(\zeta,\zeta)=0\) for \(\zeta\in\mathbb T\), by (DK6). The boundary values of \(Q_i\) are
\[
                      z^{N_n}h_i-z^{N_n-N_i}U_i.
\]
Apply product Poisson integration to recover \(Q_i\). The Poisson extensions of the first terms tend to zero uniformly at \((r\zeta,r\zeta)\) as \(r\) tends to one, by continuity on the torus or the finite Fourier expansion. For each fixed \(n\) this convergence holds in both \(\ell^1\) and the \(\ell^q\)-norm of consecutive differences. The extensions of the second terms are bounded in these norms respectively by the two stated boundary suprema for \(U\), by convexity and the common unimodular factor \(z^{N_n}\). Use (DK8) for the second estimate. For the first use \(\sum_i\int|Q_i(r\zeta,r\zeta)|\,dm(\zeta)\ge\sum_i r^{b_i}\) from (DK7). Let \(r\) tend to one. Also \(\sup_{\mathbb D^2}\sum_i|U_i|\ge n\) by radial limits on the torus.

## 4. A lower bound for absolute kernel estimates

Suppose a correction satisfying (DK2) and (DK4) is represented by
\[
 U_i(z,w)=\sum_{j=1}^n\int_{\mathbb D}
                      K_{ij}(z,\xi,w)D_j(\xi,w)\,dA(\xi).
\]
Take absolutely convergent integrals. The usual kernels acting in \(z\) alone preserve (DK4) when integration commutes with extracting the first \(A\) coefficients. This also holds for kernels holomorphic in \(w\) under local integrable domination of the integrand on compact \(w\)-disks, by Cauchy's formula. For kernels depending on the input, the same condition suffices for the particular input (DK6).

Use the cost
\[
 \mathcal K=\sup_{z,w\in\mathbb D}\int_{\mathbb D}
       \max_j\left(N_j|\xi|^{N_j}\sum_i |K_{ij}(z,\xi,w)|\right)
                                                       dA(\xi).
\]
Then
\[
                     \mathcal K\ge n/C_0.                       \tag{DK9}
\]
Indeed summing the absolute integrals and using (DK3) inside gives \(\sum_i|U_i(z,w)|\le C_0\mathcal K\). Use the last estimate in §3. A representation on the torus alone with the same boundary values for \(U_i\) gives the same estimate for the boundary cost, using the essential supremum bound from below in §3. In that formulation one needs (DK4) for the interior representatives in (DK2).

In particular for kernels acting separately at each delay,
\[
 \sup_{z,w}\int_{\mathbb D}\max_i
                   N_i|\xi|^{N_i}|K_i(z,\xi,w)|\,dA(\xi)
                           \ge n/C_0 .                          \tag{DK10}
\]
On the torus the maximum inside the integral is the supremum part of (DK1) for the list \(k_i=z^{-N_i}\xi^{N_i}N_i K_i\). Thus no length-independent integral of the full list norm is possible. Even the integral of \(V_q(k)\) alone diverges with \(n\) if the first kernel has uniformly bounded absolute integral after this scaling, since \(\max_i|k_i|\le |k_1|+V_q(k)\). The scaling by \(N_i\) reflects the normalized derivative estimate supplied in (DK3).

For comparison, the R016 kernel
\[
           K_i(z,\xi)=\frac{1-|\xi|^2}{\pi(z-\xi)(1-\bar\xi z)}
\]
gives an upper bound \(O(n)\) in (DK10) for the interior cost. It solves (DK2) by the Cauchy fundamental solution with a holomorphic factor equal to one at the pole and preserves (DK4). Indeed on \(s/2<1-|\xi|\le s\) its absolute integral is \(O(s)\) uniformly in \(z\). Within distance \(s\) integrate \(2/(\pi|z-\xi|)\), using \(1-|\xi|^2\le 2|1-\bar\xi z|\). At dyadic distances \(R\ge s\) use \(O(s/R^2)\) on area \(O(Rs)\), since \(|1-\bar\xi z|\ge |z-\xi|\). The area bound follows by integrating arcs of length \(O(R)\) on the circles in the annulus. Thus the individual scaled integral is bounded by a constant times \(\sum_{s=2^{-l},\,l\ge0}Ns e^{-Ns/2}=O(1)\). Sum over \(i\) to bound the maximum integral. This also bounds each \(U_i\) individually for (DK6).

## 5. Linear solvers mixing both variables

A single complex-linear rule \(D\mapsto U\) on the derivative data cannot yield a uniform variation bound on all these examples even if we drop (DK4) and allow mixing of the indices and both variables. It suffices that the rule is linear on the span of the following finite orbit for this fixed \(n\). It may depend on \(n\), the delays and the fixed row. Its input is the derivative data, with no further use of the prescribed lifts in selecting \(U\).

Choose an integer \(M>2(A+3N_n)\). For \(\omega^M=1\) set
\[
 h_i^\omega(z,w)=h_i(z,\omega w),\qquad
 D_i^\omega(z,w)=D_i(z,\omega w).
\]
These rotations keep (DK3) with the same constants. Let \(U^\omega\) be the outputs of the rule, and require (DK2) for each rotated input. Write \(T_i^\omega=z^{N_i}h_i^\omega-U_i^\omega\). We claim
\[
       \max_{\omega^M=1}\operatorname*{ess\,sup}_{\mathbb T^2}
               V_q((z^{-N_i}T_i^\omega)_i)\ge(n-1)^{1/q}.         \tag{DK11}
\]

Undo the rotations and average,
\[
 \widetilde U_i(z,w)=\frac1M\sum_{\omega^M=1}U_i^\omega(z,\bar\omega w),
 \qquad
 \widetilde T_i(z,w)=\frac1M\sum_{\omega^M=1}T_i^\omega(z,\bar\omega w).
\]
This gives (DK2) for the original data. In (DK6) all \(w\)-degrees of the \(D_i\) lie between \(A\) and \(A+3N_n-2\). Hence as functions of \(\omega\) the data have only these cyclic Fourier modes. Complex linearity gives the same mode restriction for \(U^\omega\), by finite Fourier projection on the orbit. Taking the coefficient of \(w^l\) in the average for \(\widetilde U_i\) multiplies the corresponding coefficient of \(U_i^\omega\) by \(\bar\omega^l\) before averaging. This vanishes for \(0\le l<A\). Thus (DK4) holds for the average. The variation of the compensated average is bounded by the largest variation in (DK11) by the triangle inequality and invariance of the torus measure. Apply (DK5) to conclude.

The same proof applies to real-linear rules on the real span of the orbit. In the real sine and cosine decomposition, the outputs may use the positive and negative modes of the data. Both sets avoid \(0,\ldots,A-1\) modulo \(M\) by the choice of \(M\). Coefficients and averages are legitimate even for distributional outputs by the representatives from (DK2), or by taking the finite Fourier projections distributionally first.

## 6. Scope and next test

The example has no row increments. With the prescribed \(h_i\), choosing \(U_i=z^{N_i}h_i\) gives \(T_i=0\) and a constant compensated inverse. That choice uses the undifferentiated lifts and discards (DK4). Alternatively one may start with \(Y_i=(1,0)^{\mathsf t}\) throughout. The obstruction therefore concerns a proof using arbitrary prescribed lifts and derivative corrections of the indicated kind. The estimates (DK3) alone do not suffice for that proof. No claim is made that the lifts in (DK6) arise from the particular sampling and partition in R300 §2.

The linearity restriction in §5 is substantive. For these constant rows there is even a selection using only \(D\) if one drops both linearity and (DK4). For each \(D\) admitting lifts as in (DK3), select one such list \(h'\) and put \(U_i=z^{N_i}h_i'\). For any other admissible list \(h\) giving that \(D\), the difference \(h_i-h'_i\) is holomorphic in both variables, by equality of the \(\bar\partial_z\) data away from zero and continuity of their derivatives at zero. Thus \(T_i=z^{N_i}(h_i-h'_i)\) obeys (DK2) and the compensated one-variation is at most \(4C_0\). This argument makes no assertion about varying rows.

The first open step for this approach is to exploit how local holomorphic inverses were selected before patching. A concrete test is whether one can choose them across scales so that a common high \(w\)-order of all the derivative data is accompanied by bounded variation of the lower \(w\)-coefficients of the compensated analytic parts, in the quotient by that high power. In (DK7) those lower coefficients alone force the large variation. The existence of coordinated delayed solutions in R300 (VP6), unrestricted bidisk division and strictness remain open.

