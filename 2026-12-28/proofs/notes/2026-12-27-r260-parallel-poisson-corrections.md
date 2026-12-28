# R260. Polynomial cost for a list of Poisson widths

27 December 2026, approximation. Working proof. This replaces the sequential use of (UL3) in [R259](2026-12-26-a-fixed-list-of-conditional-poisson-widths.md) by a sum applied to the original residual. The determinant selection is from [R255](2026-12-26-a-polynomial-budget-for-conditional-points.md). The resulting budget is polynomial in all three varying parameters below, up to a logarithm.

## Statement

Let \(A=A(\mathbb D^2)\), use Euclidean norms and normalized Haar measures and assume \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk. All \(C\)'s can depend on \(m,\delta\). Let \(\mu\) be a probability on the torus with arbitrary first marginal. At almost every first coordinate let the conditional law be a mixture of at most \(d\ge1\) points or Poisson laws with centers \(u\in\mathbb T\) and radii \(1-1/T\), the latter from a common list of \(q\) parameters in \([1,\infty)\). The selections, centers and weights need only be measurable. Put \(Q=q+1,\ D=dQ\). For \(0<e<1\) there is \(G\in A^m\) with
\[
 \|1-FG\|_{L^2(\mu)}\le e,\qquad
 \|G\|_\infty\le C Q^8 D^8 e^{-4}\log^4(\mathrm e QD/e).
 \tag{PC1}
\]
Here \(\mathrm e\) is Euler's number. No ratios enter the bound. When \(q=0\) use the stronger (PB1) directly.

## Inputs and checks

Use [R257](2026-12-26-ambient-approximation-for-product-probabilities.md) (AP1) with \(p=4\) and [R258](2026-12-26-uniform-local-errors-for-a-delayed-target.md) (UL1)–(UL2). Only the unweighted product solution of [A036, Lemma 3](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex) and the splitting in [P01, Appendix A](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) are needed for (AP2) here. Indeed \(U=h(H_z+\iota_F P^w_{<0}B)\) is analytic by the two boundary formulas, \(FU=h\), and one can instead use \(U=hH_z+\iota_F P^w_{<0}(hB)\) to get \(\|U\|_4\le C\|h\|_4\) by the circle Riesz projection. For \(\|h\|_\infty\le4\), the measurable squared graph error on \(|U|>M\) is at most \(C M^{-4}\int |U|^4\), so the simultaneous splitting gives (AP2). R257 sums the two outer partitions with weights \(2^{j+k}\) and \(2^{-j-k}\) in (AP5)–(AP7), then separates over the first marginals with the second probability fixed. This allows distinct columns for the finitely many grid probabilities used in (UL1). The partition in (UL1) is nonnegative of degree \(\le n\), including \(n=0\) when it is just 1. For \(T<n+1\) the smaller-radius Poisson law is a positive average of rotations of the larger-radius law. For \(T\ge n+1\), compare the two Poisson densities pointwise at cost \(C T/(n+1)\).

Write \(P_n\) for R258's smooth cutoff, obtained for \(n\ge1\) from a fixed even smooth multiplier equal to 1 on \([-1,1]\) and zero outside \((-2,2)\), sampled at \(k/n\). Its kernel has bounded first norm by two finite differences. Use the constant coefficient when \(n=0\). For \(r=1-FU\), \((r-P_nr)/w^n\in A\) by the missing Taylor coefficients, with supremum at most \(C\|r\|_\infty\), also on each individual \(z\)-fiber. Thus the single update (UL3) is analytic, preserves every zero fiber of \(r\), and can cost a fixed factor in residual norm per repetition. In the proof below the quotients are taken on separate differences.

## Sum over frequency bands

Sort \(T_1<\cdots<T_q\) after removing repetitions. Put \(n_j=\lfloor cT_j\rfloor\), \(0<c<1\), and
\[
 \Delta_j=P_{n_{j+1}}-P_{n_j}\quad(j<q),\qquad
 \Delta_q=I-P_{n_q}.
\]
Choose one \(Y_j\) from (UL1) at \(n_j,M\) for each \(j\), common to every frozen column. On the circle set \(b_j=w^{-n_j}(w^{n_j}-FY_j)\). They have norm \(\le C\). For any \(U\) use
\[
 \widehat U=U+\sum_{j=1}^q Y_j(\Delta_j r)/w^{n_j},
 \qquad 1-F\widehat U=P_{n_1}r+\sum_{j=1}^q b_j\Delta_j r .
 \tag{PC2}
\]
The quotients are analytic, even when cutoffs coincide or start at zero. The second identity is a boundary identity by telescoping. It makes no claim that \(b_j\) is analytic. On each fiber the new residual supremum is \(\le C Q\|r\|_\infty\) using the old fiber supremum on the right. Also \(\|\widehat U\|_\infty\le\|U\|_\infty+CqM\|r\|_\infty\).

Start with any finite set of norm-\(\le M_0\) frozen disk inverses \(U_i(w)\) as in (PB4), where \(M_0\ge1\) depends only on length and gap. Set \(B=C_0Q\) large enough that \(V_i=\widehat U_i/B\) satisfy
\[
 \|FV_i\|_\infty\le1,\qquad\|V_i\|_\infty\le L=C M,\qquad
 \forall t\in\overline{\mathbb D}\ \exists r_0:
 \quad\|1-BF(t,\cdot)V_{r_0}(t,\cdot)\|_\infty\le\beta .
 \tag{PC3}
\]
The last assertion uses a finite cover chosen with original errors \(\le\beta/(CQ)\). No bound on the cover size is used.

On a component of width parameter \(T_i\), all terms \(j\ge i\) in (PC2) cost together at most \(Cq c^{-1/2}M^{-2}\) in conditional second norm since \(n_j+1>cT_j\). For \(j<i\), replace \(\Delta_j r\) by its center value. Its degree is at most \(2n_{j+1}\), its supremum bounded independently of the width, and its center variation in that norm is at most \(C\sqrt{n_{j+1}/T_i}\le C\sqrt c\) by Bernstein and integration of \(\min(1,n_{j+1}^2 t^2)\) against the Poisson density. This includes zero variation for degree zero. Apply the same replacement to \(P_{n_1}r\). After division by \(B\), each \(FV_l\) lies within
\[
 C(\sqrt c+c^{-1/2}M^{-2})
\]
of the common span of \(1,b_1,\ldots,b_{i-1}\) on this component. Use constants on point masses. Keeping separate mixture labels as in (CW2), the weighted direct sum has dimension at most \(D\), with the same error. For \(0<\theta\le1\) take \(c=(\theta/C_1)^2,\ M=C_2/\theta\) with successively large constants. Thus that error is at most \(\theta\) and \(L\le C/\theta\).

## Quantitative selection

Suppose the infimum at ambient budget \(K\) exceeds \(e/2\). As in (PB1)–(PB3), there are \(Y=y\mu,\ \|y\|_{L^2(\mu)}\le1\), and a row measure \(E\) with \(\|E\|\le1/K\), \(YF-E\) annihilating algebra columns and \(\Re\int dY>e/2\). The singular part over the first coordinate contributes at most \(M_0/K\) by the disk inverses and F. and M. Riesz as in (PB3). Let \(\rho\,dm\) be the absolutely continuous part of the first marginal and \(E_\zeta\) include the density of the corresponding disintegration of \(E\) over Haar. For \(0<\xi\le1\) use the outer function of modulus
\[
  1+\rho\|y\|_{L^2(\mu_\zeta)}+(L/\xi)\|E_\zeta\|,
  \qquad \|O\|_1\le2+L/(K\xi).
\]
Divide analytic densities by \(O\) to form \(\mathcal L\) as in (PB3), \(v_i=\mathcal L(V_i)\), \(H_{ij}=\mathcal L(V_i(FV_j))\). The entries vanish at zero and are bounded by 1. The symmetry defect is at most \(2\xi\). Freezing at interior \(t\) uses the \(z-t\) factor and \(\|\mathcal L(G)\|_\infty\le2\|G\|_\infty\). With \(\beta\le\xi/(2L)\), (PC3) gives \(|v_i-BH_{ir_0}|\le\xi\). On the boundary this follows directly with the same bound, and \(|Bv_{r_0}-\rho\int y\,d\mu_\zeta/O|\le(1+B)\xi\).

Put \(k=2D,\ 0<s\le1/(2D)\), and \(\theta=\xi=(s/(100k))^2\). Replacing the second factor \(FV_j\) in the \(Y\) part of each entry by the preceding approximants and omitting \(E\) gives rank \(\le D\) and entry error \(\le\theta+\xi\) by conditional Cauchy–Schwarz. Each \(k\)-minor is bounded by \(4^k k!(\theta+\xi)^{k/2}\le(s/2)^k\) by column expansion, hence also in the disk. No measurable choice of the approximants is needed for this pointwise bound.

In (PB6)–(PB8) maximize \(s^{-l}|\det H_{I,J}|\) over \(0\le l\le k\) including the empty minor. A minor within a factor \(\mathrm e\) of that maximum has \(l<k\). Replacing a row or column costs at most \(\mathrm e\), a cofactor ratio costs \(\mathrm e/s\), and the bordered ratio costs \(\mathrm e s\). Thus the error in approximating \(Bv_{r_0}\) by \(v_J^{\mathsf T}H_{I,J}^{-1}v_I\) is at most
\(C B^2(s+k\xi+k^2\xi^2/s)\le C' B^2s\), including the empty minor. The bonus in (PB8) with coefficient \(C''B^2\) and exponent \(1/(1+k\log(k/s))\) therefore has strict slack at the eligibility boundary. The same subharmonic maximum and radial \(H^1\) argument give
\[
 \left|\int dY\right|
 \le M_0/K+C B^2s D\log(\mathrm e D/s)(2+L/(K\xi)).
 \tag{PC4}
\]
Choose \(s=a e/[B^2D\log(\mathrm e BD/e)]\) with small fixed \(a>0\), then \(\theta,\xi,c,M,L,\beta\) as above. It suffices to take \(K\ge L/\xi+8M_0/e\). This contradicts separation and permits an algebra approximant with slack. Since \(L/\xi\le C(k/s)^4\), (PC1) follows.

## Scope of the gain

For disjoint first-coordinate sets of equal mass \(1/q\) with \(T_j=2^j\), a fixed sublist of \(k\) widths captures at most \(k/q\) of the labels. Even allowing replacement by one of \(k\) Poisson laws up to a fixed density factor \(A_0\), a dominating single kernel must have comparable width. Indeed integration on the arc of radius \(1/T\) at the original center forces \(T'\gtrsim T/A_0\), and on the complement of the arc of radius \(c/T\) at the new center, a small absolute \(c\) leaves at least half of the old mass, forcing \(T'\lesssim A_0 T\). Thus one replacement covers only \(O(1+\log A_0)\) dyadic indices. This rules out that simple reduction. The estimate (PC1) still grows with \(q\). It gives no lower bound on the optimal budget. Schur graphs in [R051](2026-12-26-all-graph-widths.md) supply analytic factors absent for arbitrary measurable centers.
