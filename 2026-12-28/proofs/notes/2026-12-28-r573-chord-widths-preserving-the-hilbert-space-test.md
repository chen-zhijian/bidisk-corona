# R573. Chord widths preserving the Hilbert space test

28 December 2026. Endpoint and approximation. Working proof. The mixed perturbation in R572 can be chosen with explicit geometric support and density arbitrarily close in **ratio on that support** to a constant. The polynomial nature of the chord, rather than an angular width proportional to the density, preserves the required annihilators. We include a test for moving columns.

## 1. Exact formula

Take a strictly positive real trigonometric polynomial \(\rho\) of mean one on the torus, degrees at most \(d\) in each variable. Write
\[
 T=(\bar z w)^N=e^{i\theta},\quad -\pi<\theta\le\pi,\quad
 B>\max\rho,\quad
 E=\{|\sin(\theta/2)|<\rho/B\}.
\]
For \(N>3d\), set
\[
 \sigma=\tfrac{\pi B}2|\cos(\theta/2)|\mathbf1_E=\rho p,\qquad
                       p=1+u .                                 \tag{CW1}
\]
Then \(u\) has only frequencies with strictly opposite signs and both absolute values at least \(N-2d\). The same holds for \(\sigma-\rho\) with bound \(N-3d\). Hence \(\sigma\) has mean 1, has the same analytic moments as \(\rho\), and has the same marginals. All assertions use product Haar density. The correction relative to \((\pi B/2)\mathbf1_E\) on the support lies in \([\sqrt{1-(\max\rho/B)^2},1]\).

For the proof first treat the angle as independent of \(x=(z,w)\). With \(r=\rho(x)/B\) and \(s=\sin(\theta/2)/r\), the density \(p\) in \(d\theta/(2\pi)\) becomes \(ds/2\) on \((-1,1)\). Thus its coefficient of index \(j\in\mathbb Z\) is
\[
 c_j(x)=\tfrac12\int_{-1}^1
          \mathcal T_{|j|}(1-2r^2s^2)\,ds,                       \tag{CW2}
\]
where \(\mathcal T_l(\cos v)=\cos(lv)\) is the Chebyshev polynomial. It has bidegree at most \(2|j|d\) and \(c_0=1\). After substitution the \(j\)-th block is \(T^j c_j\). For \(j\ne0\) its center is \((-jN,jN)\); multiplication by \(\rho\) increases each width by at most \(d\). Use Fejér sums in the independent angle to justify substitution. They are bounded by \(\pi B/(2\min\rho)\) for fixed data. They converge at all points off the two edge curves; the edge equation \(1-\Re T=2(\rho/B)^2\) has Haar-null zero set as a nonzero trigonometric polynomial by \(N>2d\). Dominated convergence gives the support statements. This also permits any joint growth of \(B,N\) by proving the identity for each pair separately.

## 2. Direct relative application

For \(F,\rho,H\) from R572 (US3), choose \(N>2d+\deg H\) as well as \(N>3d\), using the largest degree of the entries. Then for every \(B>\max\rho\), \(H p\) annihilates all algebra columns, so
\[
 |\int FJ\sigma\,dm_2|\le(\lambda_F+\epsilon)\int |J|\sigma\,dm_2. \tag{CW3}
\]
The **same \(N\)** works for all sufficiently large \(B\). For constant density on \(E\), putting \(l=\sqrt{1-(\max\rho/B)^2}\), the relative quotient is at most \(\lambda_F+\epsilon+1-l\) by subtracting the cosine factor and using \(|F|\le1\). Thus the sets for an arbitrarily accurate version of R572 (US2) can even be open trigonometric sublevel sets. Normalizing the constant does not affect the quotient. For large \(B\) each section at fixed \(z\) is a union of \(N\) arcs about \(w=\xi z,\ \xi^N=1\). Indeed the edge is confined to \(|\theta|\le2\arcsin(\max\rho/B)\) in each cell and the derivative of the sine on each half in the positive distance direction is at least \(Nl/2\), exceeding the angular derivative of \(\rho/B\) there.

## 3. The weighted analytic operators

More generally let \(\sigma_j=\rho p_j\) be probabilities with \(p_j\ge0\), \(u_j=p_j-1\) supported in opposite-sign frequencies with both absolute values at least \(D_j\to\infty\). Measures \(p_j\,dm_2\) can also be used in place of densities, with the support assumption on the difference from Haar. This covers R572, (CW1) at \(N\to\infty\) and the singular ray law in R572 §4. No upper bound on the densities is assumed.

Write \(X_s=\overline A^{L^2(s)}\), \(A=A(\mathbb D^2)\), \(R_s=M_F:X_s^m\to X_s\), for the corresponding law \(s\). The limit law below is \(s=\rho\,dm_2\); use the same letters for densities where convenient. For a fixed analytic polynomial \(x\), the adjoint vectors \(R_{\sigma_j}^*x\) are approximated in their own second norms by the same analytic polynomials as \(R_\rho^*x\), in the following sense. For any \(\epsilon>0\) there exists an analytic polynomial column \(y\) with
\[
 \|R_\rho^*x-y\|_{2,\rho}<\epsilon,\qquad
 \limsup_j\|R_{\sigma_j}^*x-y\|_{2,\sigma_j}<\epsilon .          \tag{CW4}
\]
First take \(F\) polynomial. In ordinary \(H^2\), \(Y=R_\rho^*x\) solves
\[
               T_\rho Y=P_+(\rho F^*x),\qquad
               T_\rho f=P_+(\rho f).
\]
It is continuous and in the algebra. Indeed for \(L\ge\max\rho\) use the Neumann series in \(I-T_\rho/L\) of norm at most \(1-\min\rho/L<1\). Its \(n\)-th term has bidegree \(O(1+n)\), so its supremum is bounded by \(O(1+n)\) times its second norm, with constants at the fixed data. Thus the series converges uniformly. Now \(V=\rho(F^*x-Y)\) is continuous with zero \(P_+\) projection. Approximate it uniformly by a trigonometric polynomial \(V_0\) with the same missing quadrant using Fejér means. Then \(V_0/\rho\) is exactly orthogonal to \(X_{\sigma_j}^m\) for large \(j\), since \(V_0(1+u_j)\) has no frequencies with both entries nonnegative. Dividing the uniform error by \(\min\rho\) proves \(\|R_{\sigma_j}^*x-Y\|_{2,\sigma_j}\to0\). Approximate \(Y\) uniformly. For general \(F\in A\) approximate it uniformly first, using the multiplication norm bound in every law. Notice that checking only the low coefficients of \(\sigma_j-\rho\) would omit the divisor \(\rho\) in this argument.

The same conclusion holds for each fixed finite word in fixed algebra multipliers and their adjoints between fixed finite column spaces, applied to polynomial vectors. For induction insert common polynomial approximants after each step and use uniform boundedness of the operators. Gram matrices of polynomial vectors agree eventually by the support gaps. Thus inner products of any two such outputs converge. In particular, for \(R_s R_s^*\) and a continuous function of it on \([0,1]\) the same scalar convergence holds when \(\|F\|\le1\), by uniform polynomial approximation.

## 4. Exact finite-budget transfer

For \(K\ge0\) write
\[
 b_K(F,s)=\inf_{\|J\|_{2,s}\le K,\ J\in A^m}\|1-FJ\|_{2,s}.
\]
At each fixed \(F,K\) one has
\[
                      b_K(F,\sigma_j)\longrightarrow b_K(F,\rho). \tag{CW5}
\]
Use the dual distance formula on a Hilbert ball
\[
       b_K(F,s)=\sup_{\|x\|_{2,s}\le1}
           \big(\Re\langle1,x\rangle_s-K\|R_s^*x\|_{2,s}\big).
\]
The Hilbert ball gives the same infimum by density and rescaling. The formula follows by separating its image from a smaller open ball around 1, and the reverse by Cauchy–Schwarz. At \(\rho\) use fixed polynomial test vectors with arbitrarily small slack. Equation (CW4) and convergence of the norms of polynomial vectors give the lower limit. For the upper limit use a fixed near-best polynomial column with budget slack when \(K>0\) and weak convergence of the laws from the support hypothesis. The case \(K=0\) is direct.

Consequently the supremum in \(B_z(K)\) from R266 can be tested at every fixed budget on densities (CW1) with \(\rho\,dm_2\in\mathcal P_z\), \(B/\max\rho\) arbitrarily large and \(N\) arbitrarily large after the low data. Indeed positive trigonometric \(\mathcal P_z\) laws suffice for the original supremum. For clarity, smooth any \(\mathcal P_z\) law \(s\) by the product Poisson kernel of radius \(r\). A column \(J\) of smoothed cost \(K\) gives \(J(r\,\cdot)\) of original cost at most \(K\). Jensen and the estimate \(\|F(r\,\cdot)-F\|_\infty K\) bound its error by the smoothed error plus a quantity tending to zero. Positive trigonometric approximants to the fixed smooth density preserving the moments follow by Fejér convolution. For passage at the fixed budget use uniform density ratios tending to 1 and rescale the column. This proves the claimed sufficiency, with the other inequality by inclusion.

The new arc count is unbounded. In general the low conditional moments are those of \(\rho\), so a high first-moment gap for the entire density does not follow from the gap for its difference. The next test is an exact uniform density on a mixed rational inner arc, preserving \(\mathcal P_z\) without the cosine factor.
