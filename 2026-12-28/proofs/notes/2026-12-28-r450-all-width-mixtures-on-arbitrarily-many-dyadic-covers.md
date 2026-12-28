# R450. All width mixtures on arbitrarily many dyadic covers

28 December 2026, approximation. Working proof using [R449 (OA1)](2026-12-28-r449-ordered-angular-corrections-on-several-moving-covers.md). This extends [R262 (BD1)–(BD2)](2026-12-27-r262-broadened-laws-at-every-dyadic-scale.md). Both the measured conditional law and the reference counting measures may lack the initial moment gaps of that result. Widths can have arbitrary distributions at individual roots. There is still a packing assumption.

## 1. Statement and quantifiers

Use the data class, norms, closure and \(\pi_{u,T}\) of R449. Take integers \(d_i\ge1,\ d_{i+1}\ge2d_i\) and numbers \(a_i>0,\ \sum_i a_i\le1\). At level \(i\) take any monic cover as in R449 with at most \(b\) roots per equal half-open \(d_i\)-cell. For each first boundary point \(z\) allow a conditional subprobability \(\nu_{i,z}\) obtained by assigning each root mass \(\le B/d_i\), with any probability mixture of all \(\pi_{u,T}\) at that root, including \(T=\infty\). Take \(b,B\ge1\) fixed.

For each \(0<e<1\) there is \(K=K(m,\delta,b,B,e)\) for all such data, all rows \(F\) with \(\delta\le|F|\le1\) on the closed bidisk, and all finite numbers of levels. There exists a column \(G\) in the closure of R449, \(\|G\|_\infty\le K\), such that for a.e. \(z\), **simultaneously** for all assignments at that point,
\[
   \int |1-FG|^2(z,w)\,d\left(m+\sum_i a_i\nu_{i,z}\right)(w)
             \le e^2.                                          \tag{DW1}
\]
The column can depend on the covers and the \(a_i\), independently of the assignments. In particular for a given measurable law with absolutely continuous first marginal one gets a bidisk algebra column with the same integrated estimate, starting with slack and dilating in \(z\). Countably many levels are also allowed, by truncating a tail of the \(a_i\) after fixing the uniform budget at smaller tolerance. A component with center displaced by \(\le C/T\) for finite \(T\) is allowed at the cost of a fixed factor depending on \(C\), by kernel comparison.

There is also the following version of (BD2). Suppose a law \(\lambda\) on \(w^N=z^{N+1}\) has first marginal Haar and
\[
 J_N*\lambda_z\le C_1\left(1+\sum_i a_i
                       \int J_T(w/u)\,d\omega_{i,z}(u,T)\right),
 \qquad J_T(e^{it})=T/(1+T|t|)^2,\quad |t|\le\pi .              \tag{DW2}
\]
Here \(\omega_{i,z}\) are the assignments above with \(1\le T\le N\). For every \(e\) there exists \(g\in A_{\Gamma_N}^m\) of supremum norm \(\le K'(m,\delta,b,B,C_1,e)\) and error \(\le e\) in \(L^2(\lambda)\) for the same parent on the curve. No moment relaxation or division by a negative power of the curve parameter is used.

## 2. Estimates for each fixed first coordinate

Put
\[
 t_j=\sum_i2^{-|i-j|/2}a_i,\quad L_j=d_j/t_j,\qquad
 t_j\le1,\quad\sum_j t_j\le6,\quad L_{j+1}\ge\sqrt2 L_j .
\]
Write \(x=T/L_i\) at a sample label of level \(i\). A restriction of the label measure means retaining full conditional kernels with their assigned masses. On labels \(T\ge d_i\), with any restriction, the resulting measure \(\lambda_i\) satisfies
\[
  \lambda_i(I)\le C(|I|+1/d_i),\qquad
  \|P\|_{\lambda_i}\le C\|P\|_{m}                              \tag{DW3}
\]
for arcs \(I\) and for polynomials supported on any interval of at most \(d_i\) consecutive integer frequencies. Unsubscripted measure norms in this note are second norms. Indeed a fixed \(d_i\)-cell receives \(O(1/d_i)\) mass by summing \(O((1+k)^{-2})\) kernel masses from centers \(k\) cells away, using the cell count and mass bound. For the polynomial estimate remove the first frequency by modulation. Bound the sum of cell suprema of \(|P|^2\) by \(d_i\|P\|_m^2+\operatorname{Var}(|P|^2)\) and use Cauchy–Schwarz and Bernstein.

For \(R\ge1\) the part \(x\le R\) of the mixture including the \(a_i\) has a density \(p_R\) satisfying
\[
                  \|p_R\|_m\le C\sqrt R.                        \tag{DW4}
\]
For \(T<d_i\), the mean of a nonnegative test against its kernel is at most \(C\mathcal M g\) at every point of the center cell, by doubled arcs; here \(g\) is the test and \(\mathcal M\) is the circle maximal operator. Smear each such mass uniformly on its center cell. The resulting density is bounded by \(bB\), so this part follows by the circle \(L^2\) maximal estimate. For \(d_i\le T\le R L_i\) dominate each kernel by a fixed multiple of the nonnegative probability polynomial
\[
 \frac{|\sum_{k=0}^{l-1} e^{-k/l}(w/u)^k|^2}
      {\sum_{k=0}^{l-1}e^{-2k/l}},\qquad l=\lceil T\rceil .
\]
The geometric sum gives comparison in both directions with the original Poisson kernel, so (DW3) still holds with a fixed constant. The new mixture on each level has degree \(\le R L_i\). Test it by truncating a trigonometric polynomial at \(M_i=\lceil 8R L_i\rceil\). The shell bound below with zero offset, on both signs, and Cauchy–Schwarz in the weighted sum prove (DW4) by duality and domination.

Here is the shell bound in the other needed form. Let \(M_j=\lceil C_* L_j\rceil,\ C_*\ge8\). Take any uniformly bounded Fourier multipliers \(\mathcal T_j\) in \(w\) supported in \(|n|\le2M_j\). For \(0\le l\le p\), using any measures from (DW3),
\[
   \sum_j a_{j+l}\|\mathcal T_j H\|_{\lambda_{j+l}}^2
                          \le C_p C_* \|H\|_m^2 .                \tag{DW5}
\]
Omit out-of-range indices. The part \(|n|<d_j\) needs at most two blocks in (DW3), giving the estimate after summation. For each sign and dyadic shell \(2^k\le |n|<2^{k+1}\) in the rest, use at most \(C2^k/d_j\) blocks of length \(\le d_j\), with Cauchy–Schwarz over the blocks. Including \(\sqrt{a_{j+l}}\), the coefficient on the Haar shell norm is at most
\[
 C_p\sqrt{C_*}\,(2^k/M_j)^{1/2}{\bf1}_{2^k\le2M_j}
\]
since \(a_{j+l}\le2^{p/2}t_j\). Row and column sums after the common factor are bounded by geometric series, since \(M_{j+1}/M_j\ge6/5\). This proves (DW5) by the matrix Schur test. For (DW4) take \(C_*=8R,\ l=0\) with sharp truncations. These estimates are pointwise in \(z\).

## 3. Windows and masks

For an integer \(p\ge1\) use
\[
 J_i=\{j\le i:d_i\le2^p d_j\},\quad P=p+1,\quad
                 |J_i|\le P .
\]
At level \(j\) use (OA1) on the **entire covers** with indices \(i\) satisfying \(j\in J_i\), at tolerance \(\tau>0\). There are at most \(P\) such covers, each with at most \(2b\) roots per equal \(D=2^p d_j\) cell. This gives \(Q_j\) and constants \(K_p=K(p,\tau),\ E_p=C\exp(C\sqrt P)\) satisfying
\[
 \|Q_j\|_\infty\le K_p,\quad w^{\lceil K_p d_j\rceil}Q_j
      \text{ in the closure},\qquad
 \|FQ_j\|_\infty+\|1-FQ_j\|_\infty\le E_p,
 \quad \|1-FQ_j\|_{\pi_{u,T}}\le\tau
 \tag{DW6}
\]
for every level \(i\) root \(u\) with \(j\in J_i,\ T\ge K_p d_j\). Absorb \(2^p\) in \(K_p\). The exceptional-mass estimates will use \(E_p\) alone.

Fix \(0<\eta,\gamma<1/4,\ A_0>1\) and a small \(0<c<1/10\). With \(0\le x_0\le A_0,\ \beta=\eta e^{-x_0}\) set
\[
 H_j(z,v)=d_j^{-1}\sum_{u\ {\rm on}\ j}\frac{1+uv}{1-uv},
 \qquad C_j(z,v)=\frac{\beta t_j H_j}{1+\beta t_j H_j}.
\]
Use every level for the masks. Power sums of the roots are analytic and bounded in \(z\), and \(\Re H_j\ge0\) by the root condition. Evaluate at \(v=(1-c/L_j)\bar w\) and smooth by a positive polynomial average to uniform error \(\le\gamma\) with degree \(N_j\le C_{\gamma,c} L_j\) in \(\bar w\), obtaining \(A_j\). Take a normalized squared Fejér kernel, since Cauchy's estimate at that radius is \(O(L_j/c)\) and the absolute first moment is \(O(1/N_j)\). Use the same smoothing for every \(x_0\). Put
\[
 b_j=1-A_j,\qquad B_j=\prod_{k<j} b_k,\qquad S_j=B_j A_j^2 .
\]
The closed disk \(|A|^2+|1-A|^2\le1\) is preserved by averaging. Consequently
\[
 \sum_{j=l}^r |S_j|\le2(|B_l|-|B_{r+1}|),\qquad
 \int\sum_j|S_j|\,dm\le \sum_j\Re(A_j)_0\le6 b\eta .            \tag{DW7}
\]
For the first inequality use \(|A_j|^2\le1-|b_j|^2\). For the second use \(|A_j|^2\le\Re A_j\) and \(H_j(z,0)\le b\).

Call labels with \(x=T/L_i>R'\) concentrated, where \(R'\ge K_p\) will be large. Write \(\lambda_i\) for this part of \(\nu_{i,z}\). At distance \(\le c/L_i\) from any level \(i\) root its own term gives \(\Re H_i\ge c_1/(c t_i)\) for an absolute \(c_1>0\). Take \(c\) sufficiently small depending on \(\eta,\gamma,A_0\). Then \(|1-C_i|\le\gamma\) there. The complementary mass of each concentrated kernel is \(\le C/(cR')\), so \(\|b_i\|_{\lambda_i}\le C\gamma\) for \(R'\) sufficiently large.

If \(l=\min J_i\), the function \(B_l\) is a convex average of contractive rational functions of \(\bar w\), of degree \(\le b\sum_{j<l}d_j\le 2b\,2^{-p}d_i\), with real constant term \(\ge1-6b\eta\). This follows by using independent rotations for the separate smoothings. For each such function \(U\), the level sets of \(1-\Re U\) have \(O(\deg U)\) arcs unless constant or the whole circle, by clearing denominators. Integrating (DW3) over levels gives
\[
 \|1-B_l\|_{\lambda_i}\le C\sqrt{\eta+2^{-p}} .
\]
Here \(|1-U|^2\le2(1-\Re U)\). The zero-degree case follows directly. By (DW7) the sum of \(|S_j|\) off \(J_i\) costs at most \(C(\sqrt{\eta+2^{-p}}+\gamma)\) in this norm.

Use expectation over uniform \(x_0\). For the unsmoothed function \(|C_j(1-C_j)|\le\min(y,1/y)\), \(y=\eta t_j |H_j|e^{-x_0}\), interpreted as zero for \(y=0\). Its \(x_0\)-integral is at most two and smoothing changes the product by at most \(2\gamma\). By the telescoping identity \(\sum_{j\in J_i}B_j A_j=B_l-B_{i+1}\) we obtain
\[
 \mathbb E\left\|1-\sum_{j\in J_i} S_j\right\|_{\lambda_i}
 \le C\left(\sqrt{\eta+2^{-p}}+\gamma+
                         P\sqrt{1/A_0+\gamma}\right).           \tag{DW8}
\]
The same bound holds for the expected norm in the direct sum with weights \(a_i\), by applying Cauchy–Schwarz in expectation and summing the squared bounds, or Minkowski in the joint space. These estimates have no terms for the number of widths.

## 4. The column and its estimates

By [R257 (AP1)](2026-12-26-ambient-approximation-for-product-probabilities.md) with the second law Haar, choose \(U\) of norm at most \(C_\xi\), with \(H=1-FU,\ \|H\|_\infty\le C_0,\ \|H(z,\cdot)\|_m\le\xi\) at every first boundary point. Use smooth cutoffs \(\mathcal T_j\) preserving through \(M_j=\lceil C_* L_j\rceil\), zero from \(2M_j\), of uniformly bounded convolution norm. Increase \(C_*\) after the previous choices so
\[
 M_j\ge\lceil K_p d_j\rceil+2N_j+\sum_{k<j}N_k .
\]
This is possible by geometric growth. Form
\[
             G_{x_0}=U+\sum_j S_jQ_j(H-\mathcal T_j H).
\]
All negative powers are canceled by actual missing coefficients. Thus \(G_{x_0}\) belongs to the claimed closure, with norm \(\le C_\xi+C C_0 K_p\) by (DW7). Its residual has supremum \(\le R_*=C C_0(1+E_p)\), and on each good fiber its Haar norm is \(\le\xi+C C_0 E_p\sqrt\eta\) by (DW7). These last two bounds involve \(E_p\), not \(K_p\). Take the average \(G'\) over \(x_0\), which remains in the closure by norm approximation by Riemann sums for the fixed finite family. Indeed the scalar Cayley cuts are uniformly Lipschitz in \(x_0\) by the product bound above.

On \(\lambda_i\) expand the residual of \(G_{x_0}\) as
\[
 H(1-\sum_{J_i}S_j)+H\sum_{J_i}S_j(1-FQ_j)
 +\sum_{J_i}S_jFQ_j\mathcal T_j H
 -\sum_{j\notin J_i}S_jFQ_j(H-\mathcal T_j H).
\]
Use (DW8) for the first term. For the second, each of the at most \(P\) full-law errors is \(\le\tau\) by (DW6), since \(T>R'L_i\ge K_p d_j\) for \(j\in J_i\). For the third use (DW5) for each offset and the multiplier bounds. The last uses the off-window bound from Section 3. In the norm for \(\sum_i a_i\lambda_i\), the error of \(G'\) therefore costs at most
\[
 C C_0\big[(1+E_p)(\sqrt{\eta+2^{-p}}+\gamma)
              +P\sqrt{1/A_0+\gamma}+P\tau\big]
       +C_{p,C_*,E_p}\xi .                                     \tag{DW9}
\]
On the part \(x\le R\), the **squared** error costs at most
\[
        C\sqrt R\, R_* (\xi+C C_0 E_p\sqrt\eta)                 \tag{DW10}
\]
by (DW4), Cauchy–Schwarz and the two residual bounds.

## 5. Uniformity and sampling

Fix \(p\) so the \(2^{-p/2}\) contribution in (DW9) is below \(e/20\), using (OA10). Take \(\tau\) sufficiently small for the \(P\tau\) term. These choices fix \(K_p,E_p,R_*\). Choose an integer \(J\) with \(R_*/\sqrt J<e/10\). Starting with \(R_0=1\), given \(R=R_s\), choose \(\eta,\gamma\) small and \(A_0\) large to make the remaining bracket contributions below \(e/10\), the Haar contribution from \(\eta\) below \(e/10\), and the \(\eta\) part of (DW10) below \(e^2/100\). Then choose \(c,R'=R_{s+1}>R_s\) and \(C_*\) as above. After these \(J\) choices take one \(\xi\) small enough to make all remaining terms below \(e/10\) in norm. Average the resulting \(J\) columns \(G'\) with equal weights. At each fiber the omitted label regions \(R_s<x\le R_{s+1}\) are disjoint, so the mean of their squared-error contributions is at most \(R_*^2/J\). Convexity for the squared error proves (DW1) with slack. This order of choices permits arbitrarily many levels. In particular \(J\) counts fixed threshold comparisons and does not depend on the conditional distributions.

For any one measured law as in Section 1 first take a sufficiently accurate polynomial approximation in \(w\) in the stated closure and then dilate its finitely many coefficients in \(z\). Convergence on a full set of first coordinates is uniform in \(w\) for this polynomial. The bound and dominated convergence give the algebra conclusion with slack. For (DW2) use this conclusion at adjusted tolerance for the full-law majorant including Haar, since \(J_T\) is comparable with the Poisson density there. As in R262 Section 5, a smooth cutoff \(\mathcal T\) in \(w\), preserving through \(N\) and zero from \(2N\), has kernel bounded by \(C J_N\). Cauchy–Schwarz and (DW2) bound the error \(\mathcal T(1-FG)\) in the sampled norm by the adjusted error times a fixed constant. Write
\[
 U_0=\mathcal T G,\quad H_0=\mathcal T(1-FG),\qquad
 k=1-FU_0-H_0\in w^{N+1}A .
\]
Use a disk algebra inverse \(Y\) of the restricted row with uniform disk bound. For restriction denoted by a tilde put \(g=\widetilde U_0+Y\widetilde k\). The second term starts at \((N+1)^2\ge N(N-1)\), so it belongs to \(A_{\Gamma_N}^m\) by the conductor and polynomial approximation. All suprema are bounded uniformly at this tolerance and the sampled error is \(\widetilde H_0\).

## 6. Stress tests and scope

* [R254 (VO1)](2026-12-26-vanishing-overlap-with-boundedly-many-bands.md) has the required covers. The Fejér-smoothed sampled law obeys (DW2) by the near/far grid estimate in [R263 §3](2026-12-27-r263-two-scales-of-concentrated-fiber-mass.md), separately at each center. The constants are unchanged under arbitrary mixtures of such smoothing widths from \(1\) to \(N\) at every center, with the cell mass budget. To see what the moment-gap removal permits on the torus, perturb the distinct regular \(d_i\)-th roots of \(z^{d_i}\) by distinct small constant rotations of size \(<1/(10d_i)\) and use unequal weights bounded by \(2/d_i\). The labeled roots are Schur functions; already a perturbation of just one regular root breaks the first moment cancellation when \(d_i>1\). The result also permits nonconstant measured weights where exact law moments need not hold.
* [R264 (NT1)](2026-12-27-r264-local-delayed-errors-and-a-nonzero-tensor-test.md) fits one cover after the same grid estimate. No smallness of its original complete tensor test was used. The new calculation estimates actual errors with specified columns and a sum over strictly ordered distances.
* The two-scale family (TC1) of R263 still escapes (DW2) uniformly. Indeed the count in (TC3) uses only \(b\) per cell at \(d_i\le n^{5/2}\). At larger \(d_i\) the same arc-mass conclusion for centers follows by counting and the mass bound \(B/d_i\). The rest of (TC3) already allows arbitrary width assignments. Thus the overlap still tends to zero. [R265 §5](2026-12-27-r265-arbitrary-widths-and-moving-clusters.md) treats these particular examples using a different, two-level argument.

For unrestricted approximation the missing requirement is a replacement for the packing and analytic-cover hypotheses, or a way of controlling a hierarchy of nested concentrations for which the per-cell bound deteriorates at each transition. An immediate next test is to place many children in the (TC1) windows at successively finer scales and see which estimates still hold for the smaller analytic targets of R265 (AC5). No uniform claim for arbitrary admissible densities follows here.
