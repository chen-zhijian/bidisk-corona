# R262. Broadened conditional laws at every dyadic scale

27 December 2026, approximation. Working proof. In [R253](2026-12-26-multiple-widths-in-the-separated-sampling-estimate.md) (MW1)–(MW3) the ratio of consecutive moment scales can be taken to be two. The number and ratios of the broadening widths are unrestricted. This uses the polynomial bound in [R260](2026-12-27-r260-parallel-poisson-corrections.md), not a passage to an unbounded list in that estimate.

## 1. Statement

Use normalized Haar, Euclidean norms, \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) throughout the closed bidisk. Take a finite family of probabilities \(\sigma_i\in\mathcal P_z\) with conditional moments \(1,\ldots,d_i-1\) zero, conditionally supported on at most \(b\) points per equal half-open angular \(d_i\)-cell. Let
\[
 d_{i+1}\ge 2d_i,\qquad a_i>0,\qquad\sum a_i\le1,\qquad
       1\le T_i\le\infty .
\]
Let \(\nu_i\) be the convolution in the second angle of \(\sigma_i\) with the Poisson probability of radius \(1-1/T_i\), using no convolution for \(T_i=\infty\). For every \(0<e<1\) there is \(K=K(b,m,\delta,e)\) such that
\[
       \exists G\in A^m,\quad \|G\|_\infty\le K,\quad
        \|1-FG\|_{L^2(m_2+\sum a_i\nu_i)}\le e.                \tag{BD1}
\]
In particular point laws and broadened ones may be combined. In the sampling assertion use \(1\le T_i\le N\), \(J_T(e^{it})=T/(1+T|t|)^2\) for \(|t|\le\pi\), and a law \(\lambda\) on \(w^N=z^{N+1}\) with first marginal Haar. Then
\[
 \begin{split}
 J_N*\lambda_z\le C_1\left(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\right)
 \quad\Longrightarrow\quad
 &\exists g\in A_{\Gamma_N}^m,\quad \|g\|_\infty\le K',\\
 &\|1-(F\circ\gamma_N)g\|_{L^2(\lambda)}\le e,
 \end{split}                                                   \tag{BD2}
\]
where \(K'=K'(C_1,b,m,\delta,e)\) and the norm on the curve uses its usual parametrization.

For (BD1) it suffices to prove the estimate with a smaller absolute multiple of \(e\) using the polynomial densities \(V_T\) of (MW1)–(MW4) with \(T=\lceil T_i\rceil\) for each finite parameter. Indeed the squared modulus of \(\sum_{l=0}^{T-1}\exp(-l/T)w^l\) divided by \(\sum_{l=0}^{T-1}\exp(-2l/T)\) is comparable to \(J_T\) by the geometric sum and \(T\asymp\lceil T_i\rceil\) with \(T_i\le\lceil T_i\rceil\le2T_i\). Both kernels are comparable to the original Poisson density. Below use rounded \(T_i\) and keep the notation \(\nu_i\) for these polynomial convolutions or the original atomic laws. All still have the moment gap. Couple a sample \(w\) with its original center \(u\) from \(\sigma_{i,z}\). For \(s>0\) the probability of angular displacement \(>s\) is \(\le C/(T_i s)\), also at infinite \(T_i\) by convention.

## 2. Concentrated indices and local estimates

Use the weights of [R256](2026-12-26-all-dyadic-scales-of-conditional-atoms.md)
\[
 t_j=\sum_i2^{-|i-j|/2}a_i,\qquad x_i=t_iT_i/d_i .
\]
Then \(a_j\le t_j\le1,\ \sum t_j\le6\), and \(d_j/t_j\) increases by factors at least \(\sqrt2\). Fix a threshold \(R'>1\). Call the indices with \(x_i>R'\) active. Keep the original \(t_j\) and indices when taking this subset. Fix \(p\ge1,\ P=p+1,\ h=2^{-p-4}\). Use only active indices in
\[
 J_i=\{j\le i:d_i\le 2^p d_j\},\qquad
 E_j=\{(z,w):{\rm dist}(w,\operatorname{supp}\sigma_{j,z})\le h/d_j\}.
\]
There are at most \(P\) choices in each direction of the relation \(j\in J_i\).

Here are the patch details for \(j\) fixed. For each \(d_j\)-cell \(I\) take \(I^*\), its union with both neighbors, without repetitions. For every \(i\) with \(j\in J_i\), retain the centers \(u\) of \(\sigma_{i,z}\) within \(h/d_j\) of \(I^*\) and within \(2h/d_j\) of the support of \(\sigma_{j,z}\). There are at most \(C b\) possible reference centers of \(\sigma_{j,z}\) in the \(3h/d_j\) enlargement of \(I^*\). Each of their \(2h/d_j\) neighborhoods has length at most \(4h\,2^p/d_i<2\pi/d_i\) and hence meets at most two \(d_i\)-cells. Thus across the nearby levels there are at most \(C b^2 P\) retained centers and at most \(P\) finite widths. These finite selections are measurable, for instance by ordering atoms by argument.

Form a measure on the patch by integrating in \(z\) and keeping the **whole** Poisson probabilities at the retained centers (or point masses), with their original atomic weights times \(a_i\). For \(w\in E_j\cap I^*\) and \({\rm dist}(u,w)\le h/d_j\), the coupled contribution is dominated by an absolute multiple of this measure. Its mass summed over \(I\) is \(\le C\sum_{i:j\in J_i}a_i\) by bounded multiplicity. Apply (PC1) to each normalized positive measure at tolerance \(c_0\tau\) with \(0<\tau<1\), using zero on null measures. The first marginal after selection may change. The ambient bound \(K_p\ge1\) is polynomial in \(P,1/\tau\) up to a logarithm for fixed \(b,m,\delta\).

Blend the patch columns using \(\mathbf1_I*\Phi_L\) as in [the patch lemma](2026-12-26-bounded-extension-on-patches.md) (BP3), with Fejér degree \(L=\lceil C d_j(1+K_p)^2/\tau^2\rceil\). Their sum is one and the total weight from \(w\notin I^*\) is at most \(C d_j/L\). Squared convexity, the mass bound and the displacement tail give Laurent columns \(Q_j\in w^{-r_j}A^m\), \(r_j\le C_{p,\tau}d_j,\ \|Q_j\|_\infty\le K_p\) on the torus, with
\[
 \sum_i a_i\sum_{j\in J_i}
      \int_{E_j}|1-FQ_j|^2d\nu_i
   \le C P\left(\tau^2+\frac{(1+K_p)^2}{h R'}\right).
 \tag{BD3}
\]
Indeed the bad displacements for each pair have probability \(\le C d_j/(hT_i)\le C/(hR')\). Charge these once per pair with the global bound before using the patches. Applying (PC1) directly to kernels truncated to an event would require a justification of the changed measure.

## 3. The analytic corrections

We give the details that permit use of (DA3)–(DA8) of R256 after broadening. References for the mask estimates are [R251](2026-12-26-summing-separated-conditional-corrections.md) (SC4)–(SC7) and [R252](2026-12-26-fixed-ratios-for-many-conditional-laws.md) (FR3)–(FR4).

Choose \(0<\gamma,\eta<1/4,\ A_0>1,\ \rho_0=\gamma^2/(2b)\), and
\(0<c<\min(1/10,\gamma\rho_0\eta\exp(-A_0)/4)\). For active \(j\) use
\[
 H_j(z,v)=1+2\sum_{l\ge1}\sigma_{j,z}(w^l)v^l,\qquad
 C_j=\frac{\beta t_j H_j}{1+\beta t_j H_j},
 \qquad\beta=\eta\exp(-x),\quad 0\le x\le A_0.
\]
Analyticity in \(z\) follows by testing \(z^k w^l\) for \(k\ge1\), and \(\Re H_j\ge0\) by the Poisson formula. Evaluate at \(v=(1-c t_j/d_j)\bar w\) and smooth in \(v\) by the same positive polynomial averages as in (SC4), independent of \(x\), to error \(\le\gamma\) and degree \(N_j\le C_{\gamma,c} d_j/t_j\). Cauchy's derivative estimate and a normalized squared Fejér kernel suffice. With the resulting \(A_j\), write \(b_j=1-A_j,\ B_j=\prod_{k<j}b_k,\ S_j=B_j A_j^2\) over active indices. The convex disk \(|A_j|^2+|1-A_j|^2\le1\) gives
\[
  \sum_{j=l}^r |S_j|\le 2(|B_l|-|B_{r+}|),\qquad
    \int\sum |S_j|\,dm_2\le\sum_j(A_j)_0\le6\eta .
\]
Here \(B_{r+}\) includes the factor \(b_r\), and the zero subscript denotes the constant in \(v\).

* At a center of mass at least \(\rho_0/d_i\), if the displacement is at most \(ct_i/d_i\) then \(\Re H_i\ge\rho_0/(2ct_i)\) by the Poisson lower bound. Hence \(|1-C_i|\le\gamma/2\). The exception has mass at most \(b\rho_0+C/(cR')\le\gamma^2\) once \(R'\ge 2C/(c\gamma^2)\). Thus \(\|b_i\|_{\nu_i}\le3\gamma\) uniformly in \(x\).
* For \(l=\min J_i\), \(B_l\) is a convex average of contractive rational functions in \(v\) of degree at most \(b\sum_{j<l}d_j\le2b\,2^{-p}d_i\) and constant term \(\ge1-6\eta\). This uses independent rotations in the smoothing of the rational functions for the original atomic laws. By the moment gap, \(\nu_{i,z}(I)\le C(m(I)+1/d_i)\) on every arc, by a centered Fejér kernel and covering. The level sets of \(1-\Re R\) for a rational function of degree \(D\) in this average have at most \(2D\) arcs unless trivial, by clearing the nonzero denominator. Integration over levels as in (FR3) gives \(\|1-B_l\|_{\nu_i}\le C\sqrt{\eta+b\,2^{-p}}\). The sum of \(|S_j|\) outside \(J_i\) therefore costs \(C(\sqrt{\eta+b\,2^{-p}}+\gamma)\) in that norm.
* Off \(E_j\), \(|A_j|\le C\eta/h^2+\gamma\) by (DA4) applied to the **reference** \(\sigma_j\). Specifically \(H_j\) is bounded at radius \(1-1/d_j\) by Schwarz's lemma of order \(d_j\) on its Cayley transform. The integrand difference to the working radius at angular distance \(t>0\) is bounded by \(C/[d_j t(t+1/d_j)]\). Use the arc mass bound for \(\sigma_j\) from \(h/d_j\) to \(1/d_j\) and on dyadic shells beyond.
* Before smoothing, \(|C_j(1-C_j)|\le\min(y,1/y)\) with \(y=\eta t_j|H_j|\exp(-x)\) (zero for \(y=0\)). Its \(x\)-integral is at most two. The radius is fixed during this averaging. Smoothing changes the product by at most \(2\gamma\), so for one common \(x\) the sum \(\sum_{j\in J_i}|A_j b_j|\) in the direct sum of \(a_i\nu_i\) costs at most \(C P\sqrt{1/A_0+\gamma}\) by Cauchy–Schwarz. Subtracting these errors from the telescoping sum \(\sum_{j\in J_i} B_j A_j=B_l-B_{i+}\) proves (DA6) with the same parameters.

Choose \(U\) by [P01, Appendix A](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with \(H=1-FU,\ \|H\|_{m_2}\le\xi,\ \|H\|_\infty\le C_0,\ \|U\|_\infty\le C_\xi\), where \(C_0\) is independent of \(\xi\). Put
\[
          G=U+\sum_j S_jQ_j(H-\mathcal T_j H)
\]
using the smooth cutoffs at \(M_j=\lceil C_*d_j/t_j\rceil\) in \(w\), equal to one through \(M_j\) and zero from \(2M_j\). Choose \(C_*\) so successive ratios are at least \(6/5\) and \(M_j\ge r_j+2N_j+\sum_{k<j}N_k\), possible by geometric growth. The missing low powers make this analytic. The bound on the column is \(C_\xi+C C_0 K_p\), and the residual is bounded by \(R_*=C_0(1+C K_p)\). By (SC7) the finite sum can be dilated in \(z\) into the algebra without increasing the column bound, with convergence for every \(w\) at a.e. \(z\) by the finite coefficient representation. All measures have first marginal Haar. Apply this at the end with slack.

For completeness the shell estimate for each original offset \(0\le l\le p\) is
\[
      \sum_{j:\ j\in J_{j+l}}a_{j+l}
           \|\mathcal T_jH\|_{\nu_{j+l}}^2\le C_{*,p}\xi^2 .
\]
Frequencies below \(d_j\) cost at most \(C\xi^2\) after summing by the gap. Partition the remaining part of each dyadic shell \([2^k,2^{k+1})\) into blocks of length at most \(d_j\), orthogonal within each block conditionally. The shell norm coefficient including \(\sqrt{a_{j+l}}\) is bounded by \(C_{*,p}(2^k/M_j)^{1/2}\mathbf1_{2^k<2M_j}\) since \(a_{j+l}\le2^{p/2}t_j\). Its row and column sums are bounded by geometric growth. This proves the assertion by the matrix Schur test.

On \(\nu_i\) the residual is the sum
\[
 H(1-\sum_{J_i}S_j)+H\sum_{J_i}S_j(1-FQ_j)
 +\sum_{J_i}S_j FQ_j\mathcal T_jH
 -\sum_{j\notin J_i}S_jFQ_j(H-\mathcal T_jH).
\]
Bound the first and fourth terms by the mask estimates. In the second use (BD3) with \(\sum|S_j|\le2\) on \(E_j\), and the off-set bound outside. Apply the shell estimate to the third. With \(\mathcal E\) the error norm on the active mixture, this gives
\[
 \begin{split}
 \mathcal E\le C C_0\big[&
 (1+K_p)(\sqrt{\eta+b2^{-p}}+\gamma)
 +P\sqrt{1/A_0+\gamma}+\sqrt P\,\tau\\
 &+(1+K_p)\sqrt{P/(hR')}
 +P(1+K_p)(C\eta/h^2+\gamma)^2\big]+C_{*,p,K_p}\xi .
 \end{split}                                                   \tag{BD4}
\]
The Haar error is at most \(\xi+C C_0 K_p\sqrt\eta\), by integration of the sum of masks.

## 4. All choices before the laws

For the dilute part \(x_i\le R,\ R\ge1\), its density \(p_R\) including the weights satisfies \(\|p_R\|_2\le C\sqrt R\) as in (MW5). Indeed truncate a test \(u\in L^2(m_2)\) at \(M_i=\lceil 8R d_i/t_i\rceil\) without changing its integral against the polynomial density. Apply Cauchy–Schwarz over the indices and the preceding shell proof to this truncation on both frequency signs, using \(a_i\le t_i\) and the two initial blocks of length \(\le d_i\). The shell coefficient is at most \(C\sqrt R\,(2^k/M_i)^{1/2}\) on the retained shells, and \(M_i\) increases by factors at least \(8\sqrt2/9\). Duality gives the claim.

Allowing the initial kernel comparison and final dilation, let \(e_0\) be a sufficiently small absolute multiple of \(e\). Take \(\tau=c_1 e_0/(C_0P)\). The bound in (PC1) for the patches is polynomial in \(P\) up to logarithms for fixed \(e_0,b,m,\delta\). Choose \(c_1\) small, then \(p\) large to make the contribution of \((1+K_p)\sqrt{b2^{-p}}\) below \(e_0/20\). This fixes \(R_*\) before the next choices.

Take \(J\) so large that \(R_*/\sqrt J<e_0/10\). Starting at \(R_0=1\), given \(R_s\) choose \(\eta,\gamma\) sufficiently small and \(A_0\) sufficiently large to make their terms in (BD4) and the Haar bound below \(e_0/10\) in total, and
\[
       C\sqrt{R_s}\, R_* C C_0K_p\sqrt\eta < e_0^2/200.
\]
Fix \(\rho_0,c\), then choose \(R'=R_{s+1}>R_s\) sufficiently large for both the concentration estimate and the leakage term in (BD4) at cost \(e_0/20\). Fix the smoothing and cutoff constants for this choice. After \(J\) steps take \(\xi\) small enough for all finitely many estimates, including \(C\sqrt{R_s}R_*\xi<e_0^2/200\).

Some \((R_s,R_{s+1}]\) has total weight \(\le1/J\). Use the construction for \(x_i>R_{s+1}\). The omitted interval costs \(R_*/\sqrt J\). On the dilute part the squared error costs at most
\[
  \|p_{R_s}\|_2\|1-FG\|_{L^4(m_2)}^2
             \le C\sqrt{R_s} R_* \|1-FG\|_{L^2(m_2)} .
\]
These estimates prove (BD1), also with an empty active family. Countable families follow by finite truncation with slack using the common ambient bound on the remaining mass.

## 5. Sampling and scope

Use [R249](2026-12-26-singular-bands-and-direct-semigroup-sampling.md) (SB4) and [R001](2026-12-26-concentrated-weights.md) (C2). A smooth cutoff \(\mathcal T\) in \(w\) equal to one through \(N\) and zero from \(2N\) has kernel dominated by \(C J_N\) by finite differences. Cauchy–Schwarz and (BD2)'s hypothesis bound \(\|\mathcal T u\|_\lambda\) by \(C\sqrt{C_1}\|u\|_{m_2+\sum a_i\nu_i}\) using the original Poisson laws. Use (BD1) with adjusted tolerance, and set
\(U=\mathcal T G,\ H=\mathcal T(1-FG),\ k=1-FU-H\in w^{N+1}A\).
Take a disk algebra inverse \(Y\) of the restricted row with common disk bound. With tildes denoting restriction,
\(g=\widetilde U+Y\widetilde k\) is in the semigroup algebra because the second term starts at \((N+1)^2\ge N(N-1)\). All its factors are bounded in the supremum norm, and the residual is \(\widetilde H\). This proves (BD2).

For example the sampled Fejér mixture (MW3) obeys the hypothesis by the grid kernel calculation in (SB5). In particular [R254](2026-12-26-vanishing-overlap-with-boundedly-many-bands.md) (VO1) is included without using its eventual large separation. The argument uses the count per cell and the moment gaps on **separate** reference laws. It does not supply a decomposition for arbitrary admissible densities.
