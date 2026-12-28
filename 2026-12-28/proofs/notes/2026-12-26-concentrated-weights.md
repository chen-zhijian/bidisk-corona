# Concentrated densities on the numerical semigroup curves

Research draft, 26 December 2026. The reference for (3) and (10) is
[Moving fibers and the bidisk corona endpoint](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Numbered notes refer to [the preceding collection](../../output/pdf/bidisk-corona-2026-12-24/proof-map.md).
Throughout, \(F\in A(\mathbb D^2)^{1\times m}\), with
\(\delta\le |F|\le1\) on the closed **bidisk**, and all vector norms are Euclidean.
Write \(b_K(F,\mu)\) for the infimum of \(\|1-FP\|_{L^2(\mu)}\) over algebra columns
with \(\|P\|_{L^2(\mu)}\le K\). Passing to their closure leaves the infimum unchanged
for \(K>0\), by scaling slightly before approximation. All Haar measures have mass one.

## 1. A finite two-space estimate

Let \(N\ge2\), let \(\tau_N\) be the image of Haar probability under
\((z,w)=(t^N,t^{N+1})\), and suppose \(\rho\) is positive, of integral one,
with both trigonometric degrees less than \(N\). Assume
\[
             \sup_{\zeta}\|\partial_\theta \rho(\zeta,e^{i\theta})\|_\infty
                          \le A N\min_{\mathbb T^2}\rho .                 \tag{C1}
\]
In particular this holds with \(A=1\) under the envelope in Theorem 1 of the
supplement with \(L(N)=N^{1/3}\), including its degree restriction, by Bernstein.
The same is true with any slower divergent envelope. Set
\(\lambda=\rho\,dm_2,\ \nu=\rho\,d\tau_N\). Both are probabilities by the
frequency calculation of that theorem. For some \(C=C(A,m,\delta)\) and all \(K>0\),
\[
             b_{C(1+K)}(F,\nu)\ \le\ C\, b_K(F,\lambda).              \tag{C2}
\]
There is no modulus of continuity or degree of \(F\) in this inequality.
The moment constraint on \(\rho\) is unnecessary for (C2).

**Weighted sampling.** Use a smooth cutoff in \(w\) alone, with multiplier
\(\chi(k/N)\), equal to one for \(|k|\le N\), zero for \(|k|\ge 2N\),
from a fixed smooth compactly supported \(\chi\). Call the operator \(T\).
Its kernel \(L_N\) satisfies
\[
 |L_N(e^{i\theta})|\le C N(1+N|\theta|)^{-4}\quad (|\theta|\le\pi)
\]
by four finite differences and the trivial bound. The conditional support of
\(\tau_N\) over \(\zeta\) is the uniform grid \(\lambda_i^N=\zeta^{N+1}\).
For any \(u\in\mathbb T\), (C1) gives
\[
 \rho(\zeta,\lambda_i)\le \rho(\zeta,u)
          (1+A N\,\operatorname{dist}_{\rm ang}(\lambda_i,u)).
\]
Each annulus of angular distances \([j/N,(j+1)/N)\) contains at most an
absolute number of grid points. Consequently
\[
 N^{-1}\sum_i\rho(\zeta,\lambda_i)|L_N(\lambda_i/u)|
                         \le C(1+A)\rho(\zeta,u).
\]
Cauchy–Schwarz with the absolute kernel followed by integration gives
\(\|Th\|_{L^2(\nu)}\le C_A\|h\|_{L^2(\lambda)}\), also for columns.

**Correction.** Given a feasible algebra column \(P\), put \(J=TP\),
\(h=T(1-FP)\), \(k=1-FJ-h\). Since \(T\) retains the initial Taylor segment
and \(F\) has only nonnegative \(w\)-powers, \(k\in w^{N+1}A(\mathbb D^2)\).
Write a tilde for restriction to the numerical semigroup curve. Choose an
ordinary disk algebra inverse \(Y\) of \(\widetilde F\), with
\(\|Y\|_\infty\le C_{m,\delta}\), by the disk corona theorem and dilation
with division by the new pairing. The column
\[
                         g=\widetilde J+Y\widetilde k
\]
belongs to \(A_{\Gamma_N}^m\). Indeed the second summand vanishes to order
at least \((N+1)^2\), and every integer at least \(N(N-1)\) lies in
\(\Gamma_N=\langle N,N+1\rangle\). The latter assertion follows by writing
\(n=qN+r,\ 0\le r<N\), so \(q\ge N-1\ge r\). Apply polynomial approximation
to the remaining disk factor. Now \(1-\widetilde Fg=\widetilde h\).
The sampling bound and \(\|1-FP\|_\lambda\le1+K\) give (C2), since
\(\|\widetilde k\|_{L^2(\widetilde\rho\,dm)}\le1+\|J\|_\nu+\|h\|_\nu\).
Every polynomial in the semigroup lifts to a bidisk polynomial. One may
allow one extra unit of budget for the final lift.

In particular an exact \(H^2(\lambda)\) solution with bounded norm gives
zero infimum at a common budget on the curves. No pointwise restriction
of an arbitrary product \(H^2\) vector to a singular curve was used.

## 2. Fixed peaks

If \(\rho\) depends only on \(w\), let \(a(w)\) be an invertible disk
outer factor with \(|a|^2=\rho\) on the circle. The product Hardy
division bound with input \(a\) gives \(FV=a\), \(\|V\|_2\le C_{m,\delta}\).
Thus \(P=V/a\) solves the equation in the weighted space with the same
bound. This handles every positive polynomial density in \(w\) subject to
(C1) on the curves. In particular it handles the example on page 12 of
the supplement with a half Fejér peak and a half Haar background.
The bound is independent of the weight and of its minimum. The factors
and individual approximation rates can depend on both.

The product Hardy input used here and below can be obtained from the
boundary fields of 036, Lemma 3, lines 253–272. In every exterior degree
write \(D=\iota_F\). For \(Dh=0\) put
\[
 T_Fh=H_z\wedge h+D P^w_{<0}(B\wedge h)
      =H_w\wedge h-D P^w_{\ge0}(B\wedge h).
\]
Here \(D B=H_w-H_z\) and \(B\) has no strictly negative-negative
coefficients. The first expression is analytic in \(z\) and the second in
\(w\), first by polynomial approximation of \(h\) in the support assertion.
Both are in \(L^2\), and \(D T_Fh=h,\ \|T_Fh\|_2\le C_{m,\delta}\|h\|_2\).
This argument uses ordinary Fourier projections in product Haar measure.
It does not require commutation of weighted projections.

## 3. An arbitrary number of moving Poisson peaks

Write \(y=w^d\) with **no upper bound on \(d\ge1\)**. Let
\(q\in H^\infty(\mathbb D)\), \(\|q\|_\infty<1\), and write
\[
 W_q(\zeta,w)=\frac{1-|q(\zeta)|^2}{|w^d-q(\zeta)|^2}.
\]
This density belongs to \(\mathcal P_z\) after multiplication by \(dm_2\),
since the conditional moment at \(w^k\) is zero unless \(k=jd\), in which
case it is \(q^j\). We prove the uniform bound
\[
 FV=h,\qquad \|V\|_{L^2(W_q)}\le C_{m,\delta}\|h\|_{L^2(W_q)}
 \qquad(h\in H^2(\mathbb D^2)).                                      \tag{C3}
\]
The weighted spaces have the same elements as \(H^2\) for this individual
\(q\). The bound is independent of \(d,q\) and the distance to the unit circle.

Group \(w\)-powers by residue modulo \(d\), identifying
\[
              h=\sum_{a=0}^{d-1}w^a h_a(z,y)
              \quad\longleftrightarrow\quad H=(h_a)_{a=0}^{d-1}.
\]
Averaging over roots of \(w^d=y\) identifies the squared norm with
\(\int |H(\zeta,y)|^2 P_{q(\zeta)}(y)\,dm(\zeta)dm(y)\), where
\(P_\lambda(y)=(1-|\lambda|^2)/|y-\lambda|^2\). Multiplication by \(w\)
becomes \(S_d(y)e_a=e_{a+1}\) for \(a<d-1\), \(S_d(y)e_{d-1}=y e_0\).
The row becomes \(R(z,y)=F(z,S_d(y))\), of norm at most one by evaluation
on the unit circle and the maximum principle. In this notation
\[
 \|H\|_{W_q}^2=\|H(z,q(z))\|_{H^2_z}^2+
             \|b(z)(H-H(z,q(z)))/(y-q(z))\|_{H^2_{z,y}}^2,            \tag{C4}
\]
where \(|b|^2=1-|q|^2\) and \(b\) is invertible outer in \(z\).
Indeed the difference vanishes at the center of each Poisson integral.
The evaluations and quotients are bounded operations for each fixed
\(\|q\|_\infty<1\), for instance by the geometric series in the backward
shift in \(y\).

Use the bounded analytic matrix right inverse of \(R(z,q(z))\) in 021,
Theorem A, or the argument in section 4 below. Applying it to \(H(z,q(z))\)
gives \(V_0(z)\), viewed as constant in \(y\), with
\(\|V_0\|_{W_q}\le C_{m,\delta}\|H\|_{W_q}\). Now \(U=H-RV_0\) vanishes
on \(y=q(z)\). Solve \(RV_1=bU/(y-q)\) in ordinary product Hardy space
using the unitary grouping above and section 2. Its cost is at most
\(C_{m,\delta}\|U\|_{W_q}\) by (C4). Then
\(V_0+(y-q)V_1/b\) proves (C3). No analytic labeling of the peaks is needed.

For constant-modulus centers one can keep a background of arbitrary size.
More precisely, if \(q=r\alpha,\ 0\le r<1\), with \(\alpha\) inner in \(z\)
(including unimodular constants), (C3) holds for every weight
\[
                    W=(1-\gamma)+\gamma W_q,\quad 0\le\gamma\le1,    \tag{C5}
\]
with one constant. If \(Y(z)\) is the matrix right inverse of
\(R(z,q(z))\), this time take \(V_0(z,y)=Y(z)H(z,y)\). Its norm is
controlled by the matrix norm for the whole mixed weight. The residual
\(U=H-RV_0\) vanishes on \(y=q(z)\) exactly as before. On the subspace
of functions divisible by \(y-q\) the remaining weight is
\[
 |y-q|^2 W=(1-\gamma)|y-r\alpha|^2+\gamma(1-r^2)
                          = c |y-s\alpha|^2,                       \tag{C6}
\]
for \(c>0,\ 0\le s<1\). Indeed set
\(a=(1-\gamma)(1+r^2)+\gamma(1-r^2)\), \(u=(1-\gamma)r\),
\(c=(a+\sqrt{a^2-4u^2})/2,\ s=u/c\). Since \(a>2u\), these choices
work also for \(u=0\). Section 4 gives the uniform product bound on the
ideal \((y-s\alpha)H^2\). Apply it to
\((y-s\alpha)U/(y-q)\), and multiply the solution by
\((y-q)/(y-s\alpha)\). Equation (C6) preserves the bound even when
\(c\) is small.

## 4. The graph ideal bound

We give the argument for the exterior complexes. This also explains why a
noncommuting right inverse suffices in section 3. In grouped coordinates let
\(D(z,t)=\iota_{R(z,t)}\) on \(\bigoplus_{k=0}^m\bigwedge^k\mathbb C^m
\otimes\mathbb C^d\). It squares to zero since the matrices commute.
We use the following extension of the method in 021, sections 3–5.
For any holomorphic \(p:\mathbb D\to\mathbb D\), put \(D_p(z)=D(z,p(z))\).
There exists an analytic operator \(S(z)\) of exterior degree \(+1\) with
\[
             D_p S+S D_p=I,\qquad \|S\|_\infty\le C_{m,\delta}.          \tag{C7}
\]
The bound is independent of \(d,p\). We include details of the extra
steps for exterior degrees beyond the scalar right side.

**At \(t=0\).** The complex on \(H^2_z(\mathbb C^d)\) with differential
\(D(z,0)\) is the product complex modulo \(yH^2\). It has uniform bounds
for solving all cycles. In fact lift a degree \(k\) cycle to its constant
\(y\)-coefficient \(h\). For \(k>0\), write \(Dh=yv\), with \(Dv=0\)
and \(\|v\|\le \|D\|\|h\|\). Solve \(Db=v\) in the product complex by
section 2, and replace \(h\) by \(h-yb\). It is closed with comparable
norm. In degree zero the first correction is unnecessary. Solve on the
product and pass to the quotient. At top degree a closed product vector
is zero, which gives the top-degree assertion too.

These estimates give an analytic homotopy by induction. Write \(D_k\)
for the frozen differential from degree \(k\) to \(k-1\). Suppose \(S_{k-1}\)
has been constructed, and set \(P_k=I-S_{k-1}D_k\), starting with \(P_0=I\).
The previous identities give \(D_kP_k=0\). The cycle estimates imply
\[
 M_{P_k}M_{P_k}^*\le C_{m,\delta}^2 M_{D_{k+1}} M_{D_{k+1}}^* .
\]
Indeed each \(P_k h\) has a preimage of norm at most \(C_{m,\delta}\|h\|\),
absorbing the preceding bound for \(P_k\). The disk multiplier argument
of 021, lines 274–300, gives analytic \(S_k\) with \(D_{k+1} S_k=P_k\)
and this bound. In that argument replace \(cI\) by \(P_k/C_{m,\delta}\)
in the positive kernel and its adjoint in the input-output identity.
At top degree \(P_m=0\) by exactness. Only \(m\) steps are used.

**Local homotopies.** Let \(S^0(z)\) be the preceding homotopy. If
\(|p(z)|<r_0(m,\delta)\) sufficiently small, then
\(B=D_pS^0+S^0D_p\) satisfies \(\|B-I\|\le1/2\) by the Taylor series
in \(t\) and \(\sup\|D(z,t)\|\le C_m\). Since \(B\) commutes with \(D_p\),
\(S^0 B^{-1}\) works on that region. On a simply connected region
with \(|p|\ge r_0/4\), take a branch \(u=p^{1/d}\). The matrix \(S_d(p)\)
is similar to \(u S_d(1)\) via \(\operatorname{diag}(1,u^{-1},\ldots,
u^{-(d-1)})\), with condition number at most \(4/r_0\). A constant
Fourier change of basis diagonalizes \(S_d(1)\). The disk corona
theorem on each branch \(F(z,\omega u(z))\), using a Riemann map,
gives bounded wedge homotopies. Their direct sum followed by undoing
the similarity is a local homotopy with a common bound.

**Joining.** We use exactly the scalar partition estimate (8) and
the normed-space Cauchy integral immediately following it in 021,
lines 395–506. For clarity, take oscillation \(<r_0/16\) for \(p\).
For each label, a disk of radius \(r_0/8\) about a value of \(p\)
covers its support in the range. If that center has modulus \(<r_0/2\)
use the first construction. Otherwise use the second on each component
of the inverse image of the disk. The components are simply connected
by applying the maximum principle inside each Jordan curve. The
partition sum \(S_*\) satisfies the homotopy identity and
\(\|\bar\partial S_*\|\le C_{m,\delta}\sigma\), with \(\sigma\) as in
021 (8).

On degree \(j\) operators put \(\partial_D X=D_pX-(-1)^jXD_p\).
Then \(\partial_D^2=0\), \(\partial_D S_*=I\), and
\(\partial_D\bar\partial S_*=0\). Thus
\(\partial_D(S_*\bar\partial S_*)=\bar\partial S_*\). Apply that
Cauchy integral to obtain a bounded degree \(+2\) operator \(V\)
with \(\bar\partial V=S_*\bar\partial S_*\). The operator
\(S=S_*-\partial_D V\) has an analytic representative and proves
(C7). The same construction allows the norm bounds to depend on \(m\).
No transposition or commutation of the chosen inverse entries is used.

**Ideal.** For \(\|p\|_\infty<1\), let \(\mathcal I_p=(y-p(z))H^2\)
in grouped product space. This equals the kernel of evaluation at
\(y=p(z)\) by the divided difference estimate following (C4).
Given a closed vector \(h\in\mathcal I_p\), solve \(Db=h\) on the
product. Since \(b(z,p(z))\) is a cycle, \(b-D(S(z)b)\) vanishes
on the graph by (C7). Its norm is bounded by \(C_{m,\delta}\|h\|\),
and its differential is \(h\). This proves the bound required in
(C6), in all exterior degrees. In these formulas \(D\) without
subscript denotes multiplication by \(D(z,y)\).

## 5. Transfer, examples, and scope

More generally the same argument works with any fixed number of factors
\((y-p_j(z))\) in the numerator or denominator of a weight of the form
\[
        W=|b(z)|^2
          \frac{\prod_{j=1}^s |y-p_j(z)|^2}
               {\prod_{j=1}^t |y-q_j(z)|^2},                     \tag{C8}
\]
where the centers are analytic strict contractions, \(b,1/b\in H^\infty\),
and \(y=w^d\) is common to all factors. The bound can grow with \(s+t\).
All weighted product spaces have the same elements for the particular
data. Start with the scalar multiplier \(b\) and the product complex.
If cycle bounds hold for a weight \(W_0\), to adjoin a numerator
\(|y-p|^2\), solve on the ideal in \(W_0\) exactly as in section 4,
then divide by \(y-p\). To adjoin a denominator \(|y-q|^2\), for
\(Dh=0\) take the first lift \(S(z)h\) from (C7) with center \(q\).
The difference \(h-D(S(z)h)\) is a cycle divisible by \(y-q\).
Divide it by this factor, solve in \(W_0\), and multiply the new lift
by the factor. The degree \(+1\) operator on grouped coefficients is
bounded because \(W_0\) and the new weight depend only on \(z,y\).
These operations give a cost at most \(C_{m,\delta}^{1+s+t}\), enlarging
the constant once. Repeated centers cause no change in the argument.

If \(\rho\) as in section 1 satisfies \(\rho\le C_0 W\) with \(\int W\le C_1\)
for a weight of (C3), (C5), or (C8), apply the product result to the
constant 1 and then use (C2). Thus the infimum in (3) of the supplement
is zero with a single budget depending only on \(m,\delta,A,C_0,C_1\)
and, for (C8), a bound on \(s+t\). Each of (C3) and (C5) has integral one.
Here \(d\), the locations, the individual amplitudes of the peaks,
\(N\) and the row are free.

For example let \(\mathcal F_M(u)=M^{-1}|\sum_{j=0}^{M-1}u^j|^2\),
\(M\ge2\), take any integers \(b\ge0,d\ge1\), and use
\[
              \rho=\tfrac12(1+\mathcal F_M(w^d\bar z^b)).
                                                                    \tag{C9}
\]
The positive frequencies in \(w\) have nonpositive \(z\) frequency,
so this is a probability density in \(\mathcal P_z\). With
\(r=1-1/M,\ \alpha(z)=z^b\), it is bounded above by a fixed multiple
of (C5) with \(\gamma=1/2\), since
\(\mathcal F_M(e^{it})\lesssim M/(1+M^2 t^2)\lesssim P_r(e^{it})\)
for \(|t|\le\pi\). Take \(N\) large enough that \((M-1)\max(b,d)\)
and \((M+1)/2\) are bounded by \(N^{1/3}\). This meets the envelope and
(C1). The bound for (3) is independent of all three integers.
These weights escape (10). Indeed there are \(d\) arcs with
\(|\arg(w^d\bar z^b)|\le1/M\), of total length comparable to \(1/M\).
The density is at least \(cM\) there. For arbitrarily large \(N\) with
\(N/(Md)\) sufficiently large the grid has at least \(c'N/M\) points
in those arcs for every \(\zeta\). Each such point contributes at least
\(cM/N\) to its cell, so the total probability in cells above any fixed
threshold has a uniform positive lower bound for some members of this family.

**Limit of this step.** The finite-space estimate (C2) still requires an
estimate on the continuous density. A general positive density with the
mixed Fourier restriction has no demonstrated majorant of type (C8) with
a bounded factor count and bounded integral. In particular the argument
has yet to prove \(B_z=0\), and the endpoint and full corona question
remain separate.
