# R392. Different covers, parameter disks and high root orders

27 December 2026. Endpoint. Working proof. The angular variables can be the roots over the **outer** Blaschke maps. This keeps the count independent of the inner power orders. A single common product of critical factors suffices even though every equation can have a different cover. It can itself be transferred by constant root graphs. We use [R377 §§2–8](2026-12-27-r377-ordered-cuts-by-effective-graph-count.md), [R379 §§2–4](2026-12-27-r379-ordered-estimates-on-unordered-sheets-and-root-graphs.md), the matrix evaluation [R384 (ASC2)](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md) and the exact summation of [R389 §3](2026-12-27-r389-growing-unions-of-graphs-on-finite-covers.md).

## 1. Statement

Use the bidisk algebra, Euclidean norms, fixed \(m,\delta\) and \(\delta\le |F|\le1\) on the closed bidisk. Choose \(p=1\) or \(2\) axes \(x\), with \(y\) the opposite coordinate in each orientation. On each take finitely many labels \(j\), at least one. Take finite Blaschke products \(B_{xj},A_{xj}\) of positive degrees \(d_{xj},e_{xj}\), disk algebra contractions \(t_{xj}(\tau)\), integers \(a_{xj}\ge1,\ h_x,\ell_x\ge0\). Define
\[
 \begin{split}
    P&=\prod_x x^{h_x},\qquad
    J=\prod_x\left[x^{\ell_x}\prod_j\prod_{A_{xj}(\tau)=y}
                   (B_{xj}(x^{a_{xj}})-t_{xj}(\tau))\right],\\
    b&=\sum_{x,j}d_{xj}e_{xj},\qquad
    T=\max_x\frac{\ell_x+\max_j a_{xj}}{1+h_x}.
 \end{split}
\]
Use multiplicity throughout. Take \(K\ge1\) bounding the analytic operator right inverses of R384 §1 with parent \(F\) at \(y=A_{xj}(\tau)\), cover \(x\mapsto B_{xj}(x^{a_{xj}})\), parameter \(t_{xj}(\tau)\). Thus
\[
                K\le C_\delta\log(2+\max_{x,j}d_{xj})             \tag{DCP1}
\]
is available, by [R383 (LCV2)](2026-12-27-r383-logarithmic-matrix-inverses-on-all-finite-blaschke-covers.md). Indeed the critical values are among those of \(B_{xj}\) and the single value \(B_{xj}(0)\), independent of the power order. Use the unitary case of R384 for unimodular constants.

With \(s\ge1,\ \gamma>1-(2/\pi)\arcsin(1/s),\ \epsilon>0\) and \(B_p^*\) as in R389 §1,
\[
 \boxed{\quad P(1-Q)=F G,\qquad Q\in JA,\qquad
      \|Q\|_\infty\le B_p^*+\epsilon,\qquad
      \|G\|_\infty\le C_{\epsilon,\gamma}
            \left(K[\log(2b)]^\gamma+[1+\log(1+T)]^\gamma\right).\quad} \tag{DCP2}
\]
Here \(A\) without indices denotes the bidisk algebra, both \(Q,G\) are in it, and constants also depend on \(m,\delta\). Thus \(B_1^*=s\), \(B_2^*=1\) for \(s=1\), and \(B_2^*=s^2/\sqrt{1+t_0^2}\) for \(s>1\) with \(t_0\) from [R366 §1](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md). For \(s<1\) one can take \(Q=0\). No bound is imposed on \(Q/J\).

## 2. A common target on all sheets

Suppress the axis index. Set \(D\) to be the least dyadic integer at least \(\max(2,h_x,\ell_x,\max_j a_j)\), and \(c_j=D/D_j\), where \(D_j\) is the least dyadic integer at least \(a_j\). Write \(C_j\) for the Blaschke product of interior critical points of \(B_j\) with multiplicity. Put
\[
              C_*=\prod_j C_j(x^{a_j}),\qquad Z=x^{2D}C_* .
\]
One factor per label suffices regardless of \(e_j\). The inner derivative factor of \(B_j(x^{a_j})\) is \(x^{a_j-1} C_j(x^{a_j})\) with phases chosen consistently. Apply (ASC2) on the parameter disk, multiplying by
\[
             L_j=x^{2D-a_j+1}\prod_{j'\ne j} C_{j'}(x^{a_{j'}}).
\]
For each \(\tau\) over \(y\) and each root \(\lambda\) of \(B_j(\lambda)=t_j(\tau)\), use the label \(i=(j,\tau,\lambda)\) and write \(c_i=c_j,\ a_i=a_j\). We get
\[
  Z=F U_i+D_i,\qquad
  D_i=L_j\,[H_j(\tau,x,\lambda)-H_j(\tau,x,x^{a_j})],
       \qquad \|U_i\|,\|H_j\|\le2K .                               \tag{DCP3}
\]
Here \(H_j\) is the algebra function of (ASC2) composed in the last variable with \(B_j\), and \(U_i\) is independent of the chosen root at the given \(\tau\). All data use a common solution for each label \(j\). No independent inverses on branches are assumed.

Use \(v_i=\lambda/x^{a_i}\), \(d_i'=c_i|1-v_i|\) on the torus. By the grouped decomposition of R377 §8, each \(D_i\) admits finite uniform approximations \(\sum_k D_{ik}\) at arbitrary accuracy with positive dyadic indices, where
\[
 r_k=Dk/2,\qquad x^{r_k}\mid D_{ik},\qquad
     \sum_k |D_{ik}|\le C K,\qquad |D_{ik}|\le C K k d_i'.        \tag{DCP4}
\]
Indeed approximate \(H_j\) by a common Fejér polynomial in the last variable and apply [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md) there with \(\lambda\) free. Use scales through \(c_j\) at \(k=1\), and scale \(c_j k\) at \(k>1\). The first group has at least \(2D-a_j+1\) powers from \(L_j\), the others at least \(a_j c_j k\ge r_k\). Geometric summation gives (DCP4). After the powers are cleared the expressions are polynomials in \(\lambda\) with algebra coefficients in \((\tau,x)\).

Symmetric expressions in the roots at fixed \((j,\tau)\) descend without choosing holomorphic branches. Write \(B_j=N_j/M_j\) in product form. The leading coefficient \(l_j(\tau)\) of \(N_j-t_j(\tau)M_j\) is invertible in the disk algebra since the degree-\(d_j\) coefficient of \(N_j\) is unimodular and that of \(M_j\) has modulus strictly smaller than one. Thus
\[
   \prod_\lambda(x^{a_j}-\lambda)
       =(B_j(x^{a_j})-t_j(\tau))M_j(x^{a_j})/l_j(\tau) .           \tag{DCP5}
\]
Every symmetric polynomial in the roots has algebra coefficients by the elementary symmetric polynomial theorem. Subsequent sums invariant in \(\tau\) descend by removability for the finite map \(A_j\) as in R379 §2. They are analytic off finitely many exceptional \(y\), bounded there, and extend continuously also for \(|x|=1\) by the Cauchy integral on small surrounding circles. Boundary values of \(y\) are regular for \(A_j\). This includes permanent root collisions.

## 3. Ordered lifts with this target

Use R379 §3 with \(v_i,d_i'\) above, smoothing integer \(P_0\), \(K_0=2P_0+4\) and original parent power masks
\[
 q_n\in x^{DK_0 n}A,\quad x^{r_n}(1-q_n)=F G_n,\quad
    \|q_n\|\le s+\xi,\quad \|G_n\|\le C,\quad q_n=0
                            \ \text{eventually}.
\]
With its angular polynomials \(c_{h,n}\) put \(p_h=\sum_n c_{h,n}q_n\). A lift at cost \(V_0\) and error \(e_0\) means an expression \(F V+E\) with \(\|V\|\le V_0,\|E\|\le e_0\) in the algebra. The strict product \(p_h(1-p_H)\), \(0<h<H\le\infty\), has a lift at cost \(C\) and error \(C\sqrt{h/H}\) by R379. Multiply by \(Z\). Moreover
\[
       Z(p_H-p_h)=F V,\quad \|V\|\le C K \Lambda,\qquad
   \Lambda=\begin{cases}
   1+\log(H/h)& H<\infty,\\
   1+\log^+(b/h)& H=\infty .
   \end{cases}                                                      \tag{DCP6}
\]
Use (UOS3) and the decomposition of the difference into \((q_n-q_{2n})T_n\) and \(q_n\Delta W_{i,n}\) in R389 §3. Thus
\[
   \sum_n |T_n|+\sum_{i,n}\big(|\Delta W_{i,n}|+n d_i' |W_{i,n}|\big)
                          \le C\Lambda .
\]
The first sum lifts after multiplication by \(Z\) by the identity \(q_n-q_l=q_n(1-q_l)-q_l(1-q_n)\) for \(l=2n\). Substitute (DCP3) in the other sum. The \(U_i\) term costs \(C K\Lambda\). For terms using (DCP4) use
\[
 \sum_n q_n\Delta W_{i,n}
    =\sum_{n<k}(q_n-q_k)\Delta W_{i,n}
       +\sum_{n\ge k}(q_n-q_{2n})W_{i,n}.
\]
For \(n<k\), \(D_{ik}\) supplies \(r_k\) or \(r_n\) in the difference identity and the masks supply angular degree \(DP_0 n\). For \(n\ge k\) the mask delays suffice since \(DK_0 n\ge DP_0 n+r_{2n}\). The summed costs are bounded by
\[
  C\sum_{i,n}|\Delta W_{i,n}|\sum_k|D_{ik}|,\qquad
  C\sum_{i,n}|W_{i,n}|\sum_{k\le n}|D_{ik}|,
\]
each at most \(C K\Lambda\). The cleared sums descend by §2 since the weights permute with the labels. Absorb the arbitrary approximation error at cost one with an individual inverse. This proves (DCP6).

Use R377 §4 on the analytic \(p_h\), multiplying its identities throughout by \(Z\) just once. Take the thresholds of R389 §5 with the present \(b\), fixed small \(h_*\) and \(T_1=T_0(2+\log b)^4\). Choose \(\gamma_0<\sigma<\beta<\min(1,\gamma)\), \(\gamma_0=1-(2/\pi)\arcsin(1/s)\), with the radii in R377 §4 sufficiently close to \(s\). The \(l=1+\lceil\log_{T_1}(b/h_*)\rceil\) intervals give cost \(C K l^\sigma(1+\log T_1)\le C_{h_*,T_0} K[\log(2b)]^\beta\) and error \(C l^\sigma/\sqrt{T_1}\). Add \(Z(1-p_\infty)\) using \(Z G_1/x^{r_1}\). The error has no dependence on \(K\).

## 4. Terminal comparison and transfer

The terminal masks are precisely those of R379 §4. In each orientation, with \(K_*=O(P_0+b\log(20b))\) sufficiently large, form
\[
  Q_x=\sum_n q^*_{x,n} c_{h_*,n}\prod_i L_{c_i n}(v_i),\qquad
 q^*_{x,n}\in x^{D K_* n+\ell_x} A,\quad
 x^{r_n}(1-q^*_{x,n})=F G^*_{x,n}
\]
using eventually zero masks. The angular degree costs at most \(D(K_*-1)n\) negative powers of \(x\). Each factor \(1-v_i\) from \(L_{c_i n}\) is literal. On removing these factors one recovers enough powers to clear \(\prod_i x^{a_i}\) since \(a_i\le D/c_i\), using the weighted degree of R379. The remaining coefficients are symmetric in the \(\lambda\)'s and invariant in the \(\tau\)'s. Thus (DCP5) gives the required divisor, including \(\ell_x\). The sum of absolute angular weights is at most \(1+\xi+C\sqrt{h_*}\). The replacement of \(p_{h_*}\) by \(Q_x\) after multiplying by \(Z\) has cost \(C[\log(2b)]^\beta\) and error \(C\sqrt{h_*}\) by (UOS4), specifically the comparison using \(q_n G^*_{x,n}-q^*_{x,n}G_n\) and the estimate for inserting the \(L\)'s.

Write \(Z_*=\prod_x Z_x\) restoring the axis subscripts. Combine orientations by telescoping \(1-Q_z Q_w\), and replace every pair of masks by a joint mask as in R379 §4. This costs \(C[\log(2b)]^\beta\) since each delay ratio is at most \(2K_*+2\); each product of angular weights is cleared with the spare \(D n\) powers on its own axis. Multiply this comparison throughout by \(Z_*\). Hence for either number of axes
\[
  Z_*(1-Q_0)=F V+E,\qquad Q_0\in JA,\quad
  \|Q_0\|\le (B_p^*+\xi)(1+\xi+C\sqrt{h_*})^p,\quad
  \|V\|\le C_{h_*,T_0} K[\log(2b)]^\beta,\quad
  \|E\|\le C(\sqrt{h_*}+l^\sigma/\sqrt{T_1}) .                     \tag{DCP7}
\]

It remains to transfer \(P\) to \(Z_*\). Apply (ESG12) with preceding powers \(h_x\), added powers \(2D_x\), and the constant root graphs \(x^{a_{xj}}=\omega\) for all zeros \(\omega\) of \(C_{xj}\), counted with multiplicity. Insert a single zero graph of order one on any axis without such graphs. There are at most \(b+p\) graphs and the ratio is at most \(C(1+T)\). Their product times the added powers is divisible by \(Z_*\) by invertibility of the denominators. This gives
\[
       P=F X+Z_* H,\qquad \|H\|\le C,\quad
       \|X\|\le C\big([\log(2b)]^\beta+[1+\log(1+T)]^\beta\big).
\]
The norm assertion uses \(|Z_*|=1\) on the torus. In particular it is independent of \(K\) and of the total degrees of the composed critical products. Use also \(P=F Y+P^2 L\) with uniformly bounded coefficients by (DAG2), omitting zero exponents. Then with \(V'=X(1-Q_0)+H V,\ E'=H E\) we have
\[
       P(1-L E')= F\,[Y(1-Q_0)+P L V']+P Q_0 .
\]
Choose \(\xi\) with strict slack for the coefficient and recursion, then \(h_*\) sufficiently small and \(T_0\) sufficiently large using the fixed bounds for \(H,L\). Divide by \(1-L E'\) to obtain (DCP2). The transfer uses only constant graphs from the earlier result, and no cancellation of \(P\).

**Checks and scope.** Take \(B_j\) of bounded degrees, fixed total parameter degree and \(a_j\) growing proportionally to \(1+h_x\). Then (DCP2) has uniform budget, including for unrelated outer maps and arbitrary coincidences, in both orientations. For \(B_j\) the identity this recovers the root and disk-parameter case. For \(a_j=1\), the full sum of outer degrees weighted by parameter degrees enters \(b\). R389 can be better when a large single cover is shared. A lone graph \(x^N=0\) at \(h_x=0\) still costs a positive power of \(\log(2N)\). The unrestricted theorem remains unresolved. A further test is to eliminate the multiplier \(K\) from the ordered lifts by solving uniformly for high powers of the critical factor on the graph.
