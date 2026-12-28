# R379. Ordered estimates on unordered sheets and root graphs

27 December 2026. Endpoint. Working proof. We combine the count recursion of [R377](2026-12-27-r377-ordered-cuts-by-effective-graph-count.md) with the scale changes and initial transfer of [R378](2026-12-27-r378-growing-root-lists-in-both-coordinates.md). This removes the extra power of the logarithm in (BRL1) and permits nontrivial monodromy.

## 1. Inputs and bound

Use the parent, closed-bidisk gap, constants \(s,B_p,\epsilon,\gamma\), and axes of R378 §1. Take \(s\ge1\) as before. For each axis \(x\) with other coordinate \(y\), use a finite nonempty collection indexed by \(j\), consisting of

* a finite Blaschke product \(B_{xj}(\tau)\) of degree \(b_{xj}\ge1\),
* a disk algebra contraction \(t_{xj}(\tau)\),
* a positive integer \(a_{xj}\).

An ordinary graph parameter is given by \(B_{xj}(\tau)=\tau\). Define
\[
 \begin{split}
   P&=\prod_x x^{h_x},\qquad
   g=\prod_x\left[x^{\ell_x}\prod_j
      \prod_{\tau:\,B_{xj}(\tau)=y}
        (x^{a_{xj}}-t_{xj}(\tau))\right],\\
   b&=\sum_{x,j} b_{xj},\qquad
   T=\max_x \frac{\ell_x+\max_j a_{xj}}{1+h_x},\qquad h_x,\ell_x\ge0
                                      \text{ integers}.
 \end{split}
\]
Every sheet is counted with its multiplicity. The product is in \(A\) by symmetry, removability at finite branch values and continuity on the boundary. Then
\[
 \boxed{\quad P=F G+P Q,\quad Q\in g A,\quad
   \|Q\|_\infty\le B_p+\epsilon,\qquad
   \|G\|_\infty\le C_{\epsilon,\gamma}
             [1+\log(1+b+T)]^\gamma .\quad}                      \tag{UOS1}
\]
The constant can depend on \(m,\delta\). There is no bound on the quotient by \(g\). When \(s<1\) take an exact inverse.

In particular both the full product and repeated factors from the curves \((y,x)=(B(\tau),t(\tau))\) are allowed at cost logarithmic to the power \(\gamma\) in the total number of sheets, even if an inverse on each parameter disk has incompatible values at self-intersections. Under \(s=1\) any fixed \(\gamma>0\) works. With \(a_{xj}=1\) one can also use the same bound for a monic polynomial with disk algebra coefficients if its roots can be treated as sheets with uniformly bounded analytic solutions on them, in the precise sense in §5.

## 2. The two types of sheet data

Label the sheets over regular \(y\) by \(i\), temporarily suppressing \(x\). Thus \(a_i=a_{xj}\) on the sheets of \(B_{xj}\), and write \(t_i=t_{xj}(\tau)\) there. Use \(D,D_i,c_i,v_i,d_i\) of R378 §2. In all expressions the labels are local, permuted together with their data. We require the identity
\[
 x^{2D}=F U'_i + D'_i,\qquad D'_i=\sum_k D_{ik}
                                  +\text{arbitrarily small error}, \tag{UOS2}
\]
with the bounds and divisibilities of (BRL5), in particular \(D_{ik}\) divisible by \(x^{r_k},\ r_k=Dk/2\), and \(\|U'_i\|\le C\).

To obtain it, on each parameter disk replace the original parent by \(F\) with \(y=B_{xj}(\tau)\). It satisfies the identical closed-bidisk gap. Apply the individual construction of (BRL3) through (BRL5) on that disk, using the matrix inverse of [021, Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) for \(x^{a_{xj}}=t_{xj}(\tau)\). Use the same solution and polynomial approximation on every sheet over this one disk, evaluated at the respective \(\tau\). Pad any finite sums by zero. This proves (UOS2). In particular it imposes no descent condition on the separate \(U'_i\). The power-transfer columns and masks in the rest of the proof are taken for the **original** \(F\) in \(x,y\).

Whenever we clear Laurent powers in \(x\) and obtain an invariant sum of algebra expressions on the sheets, the result belongs to the bidisk algebra. Indeed it is single valued off the finite set of exceptional \(y\) and locally bounded above them. A Cauchy integral in \(y\) on a small circle about each such value extends the function, continuously also for \(|x|=1\) and analytically in the open bidisk. The inverse branches are regular at the circle since a finite Blaschke product has strictly positive derivative of its phase there. Values on colliding sheets are obtained by continuity on the parameter disks. In particular all estimates made for regular values at \(|y|=1\) suffice. For a symmetric polynomial divisible by \(\prod_i(1-v_i)\), its quotient after removing the factors is again invariant under the label permutations, so the same reasoning applies to literal divisibility.

## 3. Scaled count and the prefactor in the recursion

Use R377 §§1–4 with the following modifications. Write \(P_0\) for its fixed smoothing parameter, \(u\ge1\) for the real scale and \(t\in\mathbb R\) for the integration variable. In (ESG3) replace the phase, denominator and reference denominator by
\[
  \zeta_i=e^{it/(P_0 u c_i)},\qquad
  A_i=1+u c_i(1-\zeta_i v_i),\qquad
  A_{*,i}=1+u c_i(1-\zeta_i).
\]
Take \(h_i=(1+u d_i)^{-\alpha}\) and all subsequent counts \(Y,Z\) and thresholds using \(d_i=c_i|1-v_i|\) as in R378. Use \(A_{*,i}/A_i\) for sheet \(i\) in (ESG8). The following details check (ESG4)–(ESG5) and (ESG8)–(ESG9) in these variables.

* At \(u=n\) averaging against the same bandlimited density as in R377 gives weighted degree at most \(P_0 n\) for weights \(1/c_i\). Indeed before substitution each formula uses variables \(\zeta_i v_i,\zeta_i\) analytically on their closed polydisk. An extra power of a free phase increases its weighted frequency. The surviving monomials in \(v\) have negative \(x\)-power at most \(D P_0 n\). The formulas for the \(C\)'s are permutation invariant with the orders transported, and the \(W\)'s permute with the sheet data.
* At \(t=0\) the complex numbers \(A_i\) are \(1+u c_i(1-v_i)\), so their negative \(\alpha\)-powers still have decreasing modulus and monotone argument of absolute value at most \(\pi\alpha/2\). The argument in R377 §2 for the first norm \(1+\xi\) is unchanged, including the bound on variation of the imaginary part on every tail. The initial counts can be anywhere in \((0,b]\).
* For general \(t\), the two differences from \(t=0\) for \(A_i\) and \(\dot A_i\) are bounded by \(|t|/P_0\) and \(t^2/(2P_0^2 u c_i)\), respectively. These also hold at \(v_i=1\), giving the estimates for \(A_{*,i}\), and \(|A_i-A_{*,i}|=u d_i\). Thus all bounds used for (ESG5) and (ESG8) hold with the same polynomial growth in \(1+|t|\). In particular, with \(H>h>0\) allowing \(H=\infty\), \(W_{i,n}\) as modified above and \(T_n=[C_H-C_h]_n-\sum_i W_{i,n}\),
\[
  \sum_n |T_n|+
  \sum_{i,n} \left(|\Delta W_{i,n}|+
           n d_i (|W_{i,n}|+|\Delta W_{i,n}|)\right)\le C L ,      \tag{UOS3}
\]
where \(L=1+\log(H/h)\) for \(H<\infty\) and \(1+\log^+(b/h)\) otherwise. In the latter integral \(Y(1)\le b\) suffices.

Use powers \(r_n=Dn/2\) at **all** indices in (ESG2), with delays \(DK n,\ K=2P_0+4\), and cost \(C_{\xi,\beta}[1+\log(1+K)]^\beta\), where \(\gamma_0<\beta<\gamma\) as in R377. The identity \(x^{r_n}(1-q_n)=FG_n\) uses (EOC1) and eventual \(q_n=0\) by the high-power lift. Put \(p_h=\sum_n q_n c_{h,n}\) as there. The lift (ESG6) of \(p_h(1-p_H)\) holds without any prefactor since \(DKn\ge DP_0(n+m)+r_m\) for \(m\le n\).

The adjacent lift (ESG7) now concerns **\(x^{2D}(p_H-p_h)\)**. For the summation by parts term with \(T_n\) use the same column as there with denominator powers \(r_n,r_{2n}\), multiplied by \(x^{2D}\). For the other term replace \(x^{2D}\) by (UOS2) in each \(q_n\Delta W_{i,n}\) term. The sum with \(U'_i\) gives an analytic column of norm \(C L\), and the approximation error is \(O(L/B')\) for chosen accuracy \(1/B'\), \(B'\ge2\) dyadic. For the rest insert masks \(a'_k\) of delay \(D(P_0+2)B' k\), with \(x^{r_k}(1-a'_k)=F J_k\). The columns used are
\[
 \sum_{i,n,k} q_n\Delta W_{i,n}(D_{ik}/x^{r_k})J_k,\qquad
 -\sum_{i,k,\ n\le B'k}D_{ik} a'_k\Delta W_{i,n}G_n/x^{r_n}.
\]
Powers are sufficient in the second sum even at \(n=1\), and both sums are invariant after summing in \(i\). Their bounds are \(C L[1+\log B']^\beta\) by (UOS3) and (BRL5). The omitted terms are bounded by
\[
 C\sum_{i,k} k d_i |W_{i,B'k}|
    +C\sum_{i,n}|\Delta W_{i,n}|\sum_{k<n/B'} k d_i
                              \le C L/B'
\]
by (UOS3). Only the linear bound of (BRL5) is needed here, including for \(k=1\).

Multiply each ordered-product lift by \(x^{2D}\) as well. The recursion of R377 §4 is a linear combination of the adjacent and strict ordered-product lifts with analytic coefficients in the cuts. Thus multiplying its underlying telescoping identities throughout by \(x^{2D}\) gives the same bounds for \(x^{2D}(p_\infty-p_{h_*})\). In detail, at each interior index \(j\) omit \(k=1\) in (EOC4) and use constant endpoint weights as in R377. The divided differences then involve only strict ordered products, and the absolute sum of weights is at most \(N^\sigma\) for a fixed sufficiently large arity \(N\), with \(\gamma_0<\sigma<\min(1,\gamma)\) after choosing the slack. For any fixed \(0<h_*<1/4\) use the threshold list in R377 §6 with dyadic ratio \(T'\) comparable to \(T_0(2+\log b)^4\), \(B'=T'\). The cost and error bounds are
\[
 C l^\sigma(1+\log T')^{1+\beta},\qquad C l^\sigma/\sqrt{T'},
       \qquad l=1+\lceil\log_{T'}(b/h_*)\rceil .
\]
The error is arbitrarily small at fixed sufficiently large \(T_0\). The cost is \(O([\log(2b)]^\gamma)\). Since \(p_\infty=q_1\), the additional lift of \(x^{2D}(1-q_1)\) is \(x^{2D-r_1}G_1\).

## 4. Terminal representatives

In R377 §5 use \(L_{c_i n}(v_i)\) for sheet \(i\) with the common \(b\) in the logarithm. Set \(\mathcal L_n=\prod_i L_{c_i n}(v_i)\) and \(L_{x,n}=c_{h_*,n}\mathcal L_n\). Then
\[
 \sum_n |L_{x,n}|\le1+\xi+C\sqrt{h_*},\qquad
           \deg_{\rm weighted} L_{x,n}\le(K_*-1)n
\]
for an integer \(K_*=O(P_0+b\log(20b))\), increased to at least \(K+1\). Indeed \(|1-L_{c_i n}(v_i)|\le C/(n d_i)\), and the prefix \(Y_n>\sqrt{h_*}\) costs \(O(\sqrt{h_*})\) by (ESG4). Off that prefix the sum of the individual deficits costs \(O(Y_n^{1/\alpha})\), since \(n d_i\ge1\). Choose terminal masks \(q^*_{x,n}\) by
\[
 x^{r_n}(1-q^*_{x,n})=FG^*_{x,n},\qquad
 q^*_{x,n}\in x^{D K_* n+\ell_x} A,\qquad
 \|q^*_{x,n}\|\le s+\xi,\quad \|G^*_{x,n}\|\le C[\log(2b)]^\beta .
\]
We used \(\ell_x\le D\); choose these masks eventually zero. By the comparison in (ESG10), using the column
\(c_{h_*,n}(q_n G^*_{x,n}-q^*_{x,n} G_n)/x^{r_n}\), we get
\[
 x^{2D}(1-Q_x)=F V_x+E_x,\qquad Q_x=\sum_n L_{x,n} q^*_{x,n},
 \qquad \|V_x\|\le C [\log(2b)]^\gamma,\quad \|E_x\|\le\eta       \tag{UOS4}
\]
for any prescribed \(\eta>0\) by taking \(h_*\) small and then \(T_0\) large. Here \(Q_x\) carries the entire specified divisor on this axis. The sums in \(Q_x\) are invariant and use only the angular data and original power transfers.

For two axes multiply (UOS4) in the form \(x^{2D_x}=F V_x+x^{2D_x}Q_x+E_x\) by telescoping differences of products. As in (ESG11), replace the terminal product of masks for each pair \(n,k\) by the single joint mask \(Q_{nk}\) of R366 (DAG2) at preceding powers \(r_{z,n},r_{w,k}\), adding \(D_x K_* n_x+\ell_x\) on each axis where \(n_z=n,n_w=k\). Its bound is \(B_2+\xi\), and the column costs \(C[\log(2b)]^\beta\). Use only the finite lists retained in \(Q_z,Q_w\). The difference of the two versions lifts by the identity
\[
 q q'-Q_{nk}=q q'(1-Q_{nk})-Q_{nk}[(1-q)+q(1-q')]
\]
for the individual terminal masks \(q,q'\). The coefficients \(L_{z,n}L_{w,k}\) cost at most \(D_x(K_*-1)n_x\) negative powers in each axis, leaving enough for \(r_{x,n_x}\). Their summed absolute values stay bounded. No sheet-dependent \(U'_i\) occurs in this comparison.

Writing \(P_*=\prod_x x^{2D_x}\), this proves for either number of axes
\[
      P_*(1-Q_0)=F V_*+E_*,\quad Q_0\in gA,\quad
      \|Q_0\|\le (B_p+\xi)(1+\xi+C\sqrt{h_*})^p,\quad
      \|V_*\|\le C[\log(2b)]^\gamma,\quad \|E_*\|\le C\eta .
\]
The transfer \(P=FX+P_* H\) of R378 §5 costs \(C[1+\log(1+T)]^\gamma\). Then \(P(1-Q_0)=F V'+E'\) with \(\|E'\|\le C\eta\). As there, use \(P=F Z+P^2 L\) with common bounds and divide
\[
 P(1-LE')=F[Z(1-Q_0)+PLV']+P Q_0
\]
by \(1-LE'\). Choosing first the slack \(\xi\) for the recursion and terminal coefficient, then \(\eta\) small, \(h_*\) sufficiently small and \(T_0\) sufficiently large gives (UOS1). This also confirms that the common prefactor in §3 is never cancelled in an absolute-error estimate.

## 5. General monic families and a limit check

In place of one of the families \(B_{xj},t_{xj}\), let the \(t_i(y)\) be the roots, with multiplicity, of a monic polynomial of degree \(b_{xj}\) in \(t\) with coefficients in the disk algebra in \(y\). Assume all roots lie in the closed disk, and off a relatively closed discrete set in the open \(y\)-disk the roots are locally holomorphic lists related by permutations. Suppose the following data exist there with common bound \(C_0\), permuted together with the labels:
\[
 x^{a_i}=F U_i+H_i(y,x,t_i(y))-H_i(y,x,x^{a_i}),
\]
where \(U_i\) is analytic in \(y,x\) on each chart, and \(H_i\) is analytic with the last two variables on the full bidisk, **with uniform polynomial approximation in those two variables** by bounded polynomials with analytic coefficients on the charts, respecting permutation. Require the same uniform approximability in \(x\) of \(U_i\). Then (UOS1) holds with constants allowed to depend on \(C_0\). In particular for \(a_i=1\) it suffices to have analytic \(U_i(y)\) bounded by \(C_0\) with \(F U_i=1\) at \(x=t_i(y)\), since \(H_i(y,x,v)=x F|_{x=v}U_i(y)\) and the column in the displayed identity is \(x U_i(y)\). Polynomial approximation there follows directly from the parent algebra assumption.

Indeed the angular polynomials invariant in each family are symmetric polynomials in its roots, hence have disk algebra coefficients by the elementary symmetric polynomial theorem, including after removing the divisor factors. All \(p_h,Q_x\) are thus in the bidisk algebra. The sums using the additional sheet data may initially belong only to \(H^\infty\). The same estimates apply on \(|x|=1\) at regular \(y\) in the open disk, as all \(v_i\) are then contractions. Use the maximum principle in \(x\) and removable singularities in \(y\) as in §2. Thus (UOS4) first holds with bounded holomorphic \(V_x,E_x\). For each individual choice of data, replace \(V_x\) by \(V_x(rz,rw)\) with \(r<1\) close enough to one. The discrepancy of the new pairing from \(x^{2D}(1-Q_x)\) is bounded by
\[
 \eta+\|F-F_r\|_\infty\|V_x\|_\infty+
 \|x^{2D}(1-Q_x)-(x^{2D}(1-Q_x))_r\|_\infty .
\]
The last two terms tend to zero, so the new error is in \(A\) with norm at most \(2\eta\). The terminal \(Q_x\) has not changed. Combine orientations only after this step.

For the curve \(y=\tau^N,\ x=\tau^{N+1}\), the disk-parameter case gives a cost \(C_{\epsilon,\gamma}[1+\log(1+N)]^\gamma\) at target one and residual divisible by \(x^N-y^{N+1}\). The monomial-root description in R378 already gives this order for this example. For general monic families no bound on their sheet inverses is deduced from the coefficients alone. The cost in (UOS1) still grows even for the constant zero graph repeated arbitrarily many times. Neither the unrestricted weighted estimate nor the strict endpoint follows.
