# R435. The exact one-coordinate test on a family of templates

28 December 2026. Endpoint. A quantitative construction for every row length. This gives the limiting value of the one-disk-column supremum, including its simultaneous low and high input constraint, on a subfamily of the laws in [R351](2026-12-27-r351-one-family-of-interior-laws-for-ordered-words.md). The coefficient at the square-root scale is also measurable directly on each of the circles. The strict gain needed for inversion is unresolved.

## 1. Quantifiers and definitions

Let \(A=A(\mathbb D^2)\), with normalized Haar on circles, Euclidean norms and matrix operator norms. Throughout \(m\ge1,\ 0<\delta<1\) and both the initial and the eventual rows satisfy \(\delta\le|F|\le1\) on the **whole closed bidisk**. Use \(C_F=\inf_{FG=1}\|G\|_\infty\) over algebra columns. Denote the one-coordinate test by
\[
 T_z(F,\nu)=\sup_{H,b}\left|\int FH\overline{b(z)}\,d\nu\right|,
\]
where \(b\) is a finite disk algebra column and \(H\) a compatible bidisk algebra matrix with \(m\) outputs, both contractions. One common pair is used at all radii. This notation is local.

First, the quantifiers of [R347, ICT4](2026-12-27-r347-a-mixed-test-on-interior-circles.md) suffice with a **single** \(k>4\). If the infimum of its tensor test over all the indicated \(F,\nu\) at this \(k\) is at least \(2/\sqrt k+\tau\), then fixing \(F_*\) and applying (ICT4) with each \(\epsilon>0\) gives \(1/C_{F_*}\ge\tau-\epsilon\). The row and law on which the test is made can both vary with \(\epsilon\). Hence \(C_{F_*}\le1/\tau\) for every \(F_*\). A lower bound \(c k^{-1/2+\eta}\) on an unbounded sequence, \(c,\eta>0\), suffices by choosing a single member with \(c k^\eta>2\). The analogous argument for \(T_z\) uses coefficient one in (OWC3). Individual finiteness and passage between the uniform algebra and holomorphic assertions are as in R434 §1.

Fix an arbitrary initial row \(F_*\), torus probability \(\sigma\), and \(a\in\mathbb D\). Define the closed algebra
\[
 \mathcal L_a=\{d\in C(\mathbb T\times\overline{\mathbb D}):
       d(u,\cdot)\in A(\mathbb D),\quad d(\cdot,a)\in A(\mathbb D)|_{\mathbb T}\}.
\]
All matrix bounds below are pointwise on the torus, hence on the corresponding slice disks. For nonnegative \(p,q\) put
\[
 C(p,q)=\sup\Re\int F_*(pG+qD)\,d\sigma,\qquad
 G\in A^m,\quad D\in\mathcal L_a^m,\quad \|[G,D]\|_\infty\le1.
 \tag{OCT1}
\]
Set \(\lambda_0=C(1,0),\ L=C(0,1)\). The two integrals can be individually phased to be nonnegative, so \(C\) is increasing in each variable and is 1-Lipschitz for Euclidean distance by the matrix bound. In particular
\[
 \sqrt{\lambda_0^2p^2+L^2q^2}\ \le C(p,q)
   \le\min\{\lambda_0p+Lq,L\sqrt{p^2+q^2}\}.
 \tag{OCT2}
\]
For the first bound, scale two separate almost optimizers by nonnegative scalars whose squares sum to one. For the last, \(A\subset\mathcal L_a\).

Take \(k\ge1\) and the simplex \(x_j\ge0,\ \sum_{j=0}^k x_j=1\). Define
\[
 p_i=\sqrt{\sum_{j<i}x_j},\quad q_i=\sqrt{x_i},\qquad
 V_k=\max_x\frac1k\sum_{i=1}^k C(p_i,q_i).
 \tag{OCT3}
\]
For a law with radii \(r_i\) and densities \(\rho_i\), define an observable using the physical samples
\[
 L_i(F,\nu)=\sup_d\Re\int F(r_i\zeta,r_i\omega)
                        d(\zeta,r_i\omega)\rho_i(\zeta,\omega)\,dm_2,
 \tag{OCT4}
\]
where \(d\) is a continuous contractive column on \(\mathbb T\times\overline{\mathbb D}\), analytic in the second variable only. There is no trace condition in (OCT4). This supremum is separate on each circle.

**Claim.** For any \(\epsilon>0,\ 0<\alpha<1\) one can choose a composed \(F\) with \(C_F\le C_{F_*}\), a strictly positive trigonometric polynomial probability density \(\rho_0\) with both marginals Haar, and \(0<r<1\), so for \(J_i=R^i,\ r_i=r^{1/J_i},\ \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i})\) and the equal mixture of the \(k\) resulting circles,
\[
  1-\alpha<r_1<\cdots<r_k<1,\qquad
  |T_z(F,\nu)-V_k|<\epsilon,\qquad
  \max_i|L_i(F,\nu)-L|<\epsilon .
 \tag{OCT5}
\]
The template and \(r\) work for every sufficiently large integer \(R\), with \(F\) allowed to vary. The proof uses the coordinate case of the template construction. It requires no assertion for general ordered words.

## 2. Choice of parameters and composition

Write \(o(1)\) for errors that can be made arbitrarily small with all the initial data including \(k\) fixed. Choose a maximizing \(x\) in (OCT3), finitely many almost optimizers in (OCT1) there and at \((0,1)\). The scalar gates of R351 §2, here denoted by \(b_0,c_0\), are
\[
 b_0(t)=\left(\frac{(1-s)(1+t)}{2(1-st)}\right)^2,\qquad
 c_0(t)=\left(\frac{(1+s)(1-t)}{2(1-st)}\right)^2,\qquad 0<s<1 .
\]
They satisfy \(|b_0|+|c_0|\le1\) by the circle identity, and \(b_0(1)=1\). Take \(s\) sufficiently close to one to make the Haar mean of \(g=|b_0|+|1-c_0|\) small, by dominated convergence. Choose an automorphism \(\xi\) concentrating the first marginal of \(\sigma\) close to 1, so the mean of \(h=|1-b_0|+|c_0|\) there is small. The maps \((s'+\kappa t)/(1+s'\kappa t)\) work as \(s'\uparrow1\) with the exceptional input off the atoms. Fix a disk automorphism \(\psi\) taking \(a\) to zero. Put
\[
 \widetilde\sigma=(\xi,\psi)_\#\sigma,\qquad
 f=F_*(\xi^{-1},\psi^{-1}).
\]
The transported classes in (OCT1) are \(A,\mathcal L_0\) exactly. In particular the second column can be uniformly approximated by Laurent polynomials of frequencies
\[
          (u,v)\in\mathbb Z^2,\qquad v>0
             \quad\hbox{or}\quad v=0,\ u\ge0 .                  \tag{OCT6}
\]
Indeed use product Fejér means of the full matrix on the torus, preserving its contraction bound. The first column retains the analytic quadrant. Approximate the chosen finite tests this way.

Convolve \(\widetilde\sigma\) with a sufficiently high product Fejér kernel and mix in a small proportion of Haar to get a strictly positive polynomial probability \(P\). Ensure that the mean of \(h\) in the first variable stays small and that the finite chosen test integrals with \(f\) change by \(o(1)\). Uniformly over **all** matrix tests the new supremum with \(f,P\,dm_2\) is at most \(C(p,q)+o(1)\) for \(0\le p,q\le1\). Indeed, move the two random rotations to the tests after replacing the rotated \(f\) by its original value. The replacement costs at most \(\sqrt2\) times the mean uniform translation error for \(f\), and rotations preserve the two classes at zero. The small Haar mixture contributes \(o(1)\).

Fix next a product Fejér kernel \(K\) of degree \(N\) in each axis, with \(\|K*(fP)-fP\|_\infty=o(1)\). Choose an integer \(M>1\) larger than \(N\), the degrees of \(P\), and the absolute indices of all the finite polynomial tests. Set
\[
      \Pi(z,w)=(z^M w,zw^M),\quad \rho_0=P\circ\Pi,\quad
      (X_i,Y_i)=\Pi(z^{J_i},w^{J_i}).
\]
This torus map preserves Haar because its integer matrix has nonzero determinant. Every nonconstant frequency of \(P\) maps to two nonzero indices, so both marginals of \(\rho_0\) are Haar.

Use **one gate for both outputs**. With terminal pair \((0,0)\) at \(k+1\), form the recursion
\[
 (\phi_l,\chi_l)=b_0(X_l)(\xi^{-1}(X_l),\psi^{-1}(Y_l))
                       +c_0(X_l)(\phi_{l+1},\chi_{l+1}),\qquad
 F=F_*(\phi_1,\chi_1),\quad
 e_i=b_0(X_i)\prod_{l<i}c_0(X_l).
 \tag{OCT7}
\]
Each component is contractive, ensuring the whole gap and the inverse cost by composition. Also \(\sum_i|e_i|\le1\) by telescoping. Take \(r\) sufficiently close to one after all finite tests and powers specified in §4, then \(R\) sufficiently large. Write \(\mathbb E_i\) for angular expectation with density \(\rho_i\), and \(x'=(\zeta,\omega)\). Then
\[
 \mathbb E_i\big|F(r_i x')-f(X_i(x'),Y_i(x'))\big|^2=o(1),\qquad
 \mathbb E_i|1-e_i(r_i x')|=o(1).                                \tag{OCT8}
\]
For each output, the sum of errors to its target before the application of \(F_*\) is bounded by \(\sum_{l<i}g(X_l)+h(X_i)\) at the sampled point, plus the small radial error in the target. On the torus the last mean is small by \(P\). For \(l<i\) the first means are close to Haar by approximating \(g\circ X\), \(X=z^Mw\), by a fixed trigonometric polynomial and using the gap \(J_i\) after taking powers \(J_l\). For all \(l\le i\) the radial arguments are at radii \(r^{J_l/J_i}\in[r,1]\), so continuity for the fixed functions suffices. Use uniform continuity of the original \(F_*\), boundedness and Markov's inequality, choosing the initial gate errors accordingly. The product formula for \(e_i\) proves the other estimate. No concentration of the second marginal was used.

## 3. A compression that preserves the joint matrix bound

Take any test \(H,b\) for \(T_z\). At the \(i\)-th radius split \(b(r_i\zeta)=l_i(\zeta)+u_i(\zeta)\) by ordinary Fourier truncation at degrees \(<J_i\) and \(\ge J_i\). Put \(P_i=\|l_i\|_2,\ Q_i=\|u_i\|_2\) in circle Haar. Define the two output columns on the angular torus by
\[
 [A_i,B_i]=H(r_i x')\,[\overline{l_i}/P_i,\overline{u_i}/Q_i],
\]
using zero for a zero denominator. At \(y\in\mathbb T^2\) take the average of this matrix against
\[
                K(y/(X_i(x'),Y_i(x')))\,dm_2(x') .
\]
Call the result \([G_i,D_i](y)\), with division componentwise. For every fixed \(\zeta\), integration of the kernel in \(\omega\) is **exactly one**. In fact \(u+Mv\ne0\) for all nonzero indices in its box. The two normalized input columns thus have averaged Gram matrix at most \(I_2\) by Fourier orthogonality in \(\zeta\). Jensen applied to each numerical linear combination, followed by contractivity of \(H\), proves \(\|[G_i,D_i]\|_\infty\le1\). No uniform norm estimate for the Fourier truncation is needed.

At index \((u,v)\) of this average the original frequency tested is
\[
                     J_i(Mu+v,\ u+Mv).
\]
In the second column the second coordinate must be nonnegative by analyticity in \(w\), forcing (OCT6). In the first column the first coordinate must also exceed \(-J_i\), forcing \(u\ge0\) and then \(v\ge0\) in this box. Thus \(G_i\in A^m,\ D_i\in\mathcal L_0^m\). Moving \(K\) to \(fP\) in the integral gives
\[
 \left|\mathbb E_i F(r_i x')H(r_i x')\overline{b(r_i\zeta)}\right|
        \le C(P_i,Q_i)+o(1).
\]
Indeed (OCT8) is applied to the **original** contractive test, and the Fejér error is paired with \(P_i A_i+Q_i B_i=H\overline b\) of norm at most one. Phase rotation and §2 give the bound. For (OCT4) the same compression with just one column \(d(\zeta,r_i\omega)\) gives \(L_i\le L+o(1)\).

Put \(x_j=\sum_{J_j\le n<J_{j+1}}\|\widehat b(n)\|^2\) for \(1\le j\le k\), \(J_{k+1}=+\infty\), and \(x_0=1-\sum_{j\ge1}x_j\). Then \(P_i\le p_i,\ Q_i^2\le q_i^2+r^{2R}\), since \(r_i^{J_{i+1}}=r^R\) for \(i<k\). Monotonicity and the Lipschitz estimate now give the upper bound in (OCT5), uniformly over dimensions.

## 4. Matching lower bound with one common analytic matrix

Use the maximizing simplex point and the finite polynomial tests \([G_i,D_i]\) of §2 at \((p_i,q_i)\) in the transported variables. Choose \(n\ge1\) so large that for every chosen second column
\[
         z^n D_i(\Pi(z,w))
\]
is analytic polynomial. The \(w\)-indices are already nonnegative by (OCT6) and the choice of \(M\). Include the test for \(L\) in this choice. Take
\[
          b(z)=(\sqrt{x_0},\sqrt{x_1}z^{nJ_1},\ldots,
                                      \sqrt{x_k}z^{nJ_k})^{\mathsf T}.
\]
At cell \(i\) form an \(m\)-by-\((k+1)\) analytic matrix \(H_i\). In positions \(j<i\) put \(G_i(X_i,Y_i)b_j(z)/p_i\), using zero when \(p_i=0\). In position \(i\) put \(z^{nJ_i}D_i(X_i,Y_i)\) and put zero beyond. On the torus the first group of input coefficients has squared norm at most one, and the last coefficient is a phase in a disjoint position. Hence the full matrix is a contraction there and throughout the closed bidisk. Use \(H=\sum_i e_i H_i\), still contractive. On cell \(i\) the mean norm cost of replacing \(H\) by \(H_i\) is bounded by \(2\mathbb E_i|1-e_i(r_i x')|\).

On the torus the pairing with \(\overline b\) for this \(H_i\) is exactly \((p_iG_i+q_iD_i)(X_i,Y_i)\). On the corresponding interior circle the difference from that torus formula is uniformly small by taking \(r\) close to one, since all the powers used are at scales \(J_j\) with \(j\le i\) and the polynomials are fixed. Apply (OCT8) and preservation of Haar, then the finite test estimates of §2. The real part of the average reaches \(V_k-o(1)\). For \(L_i\) alone use its chosen column \(z^{nJ_i}D(X_i,Y_i)\) at \(z=r_i\zeta\), multiplied by \(\bar\zeta^{nJ_i}\). This is an admissible test in (OCT4), achieving \(L-o(1)\). All parameters except \(R,F,\nu\) and the physical tests were fixed before the final lower bound on \(R\). This proves (OCT5).

## 5. Consequences and checks

On an inverse norming law of R347 §2, \(\lambda_0=1/C_{F_*}\), by the annihilation there and normalized near-inverses. Since disk slices admit uniformly bounded disk algebra inverses of cost \(C_{\rm disk}(m,\delta)\), we also have \(L\ge1/C_{\rm disk}\). For instance on each physical circle, choose a disk inverse of \(F(r_i\zeta,\cdot)\) at finitely many nearby first coordinates, with slack, and interpolate with a continuous partition of unity in \(\zeta\). Uniform continuity at the fixed row controls the pairing error. Normalize and pass through (OCT5). This uses no uniform modulus over rows.

The formula gives \(V_1=L\) and, taking \(x_0=0,\ x_j=1/k\) for \(j\ge1\) in the lower bound,
\[
 \frac1{k\sqrt k}\sum_{i=1}^k\sqrt{L^2+(i-1)\lambda_0^2}
    \le V_k\le \lambda_0+L/\sqrt k .
 \tag{OCT9}
\]
For a constant row of norm \(d\), \(C(p,q)=d\sqrt{p^2+q^2}\), hence \(V_k=d\) by \(x_0=1\), as the original test requires. Under hypothetical failure and for fixed \(k\), norming data with \(\lambda_0\to0\) give templates with
\[
              T_z(F,\nu)-\frac1{k\sqrt k}\sum_i L_i(F,\nu)\to0 .
\]
Consequently **any** uniform positive lower bound for this difference at **one** \(k\ge2\) on the templates of (OWC2) implies full inversion for that class. Quantitatively the bound \(\tau\) implies \(C_{F_*}\le1/\tau\) by (OCT5) and (OCT9). This uses the observable in (OCT4), not an arbitrary bidisk conjugate. It is a sufficient condition. No assertion that inversion implies that difference bound is needed.

The calculation shows why paying only the actual one-variable slice coefficient still leaves a strictness issue. A high part with exactly that leading coefficient can be synthesized using the analytic selectors on these very laws. Independent scalar masks of R349 and the product restrictions in R354–R355 do not enforce this joint optimization. The computation does not give dimension-independent bounds for ordered products of many matrices, for which R361 exhibits a different growth. A next test is to compress both conjugate factors at once. For a monomial map the separate Gram identities in §3 need not hold jointly. One must control the joint Gram error and analytic frequency leakage simultaneously.
