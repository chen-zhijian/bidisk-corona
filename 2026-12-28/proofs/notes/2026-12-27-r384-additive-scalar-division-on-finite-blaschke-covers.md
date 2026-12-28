# R384. Additive scalar division on finite Blaschke covers

27 December 2026. Endpoint. Working proof. The matrix inverse on the cover need not commute with the coordinate. A normalized evaluation gives an identity for the inner factor of the derivative. A summation by parts allows the cost of this identity to enter **additively** in the sharp scalar estimate. Both orientations are allowed.

## 1. Statement

Use the bidisk algebra \(A\), fixed \(m,\delta\), the closed-bidisk hypothesis \(\delta\le |F|\le1\), Euclidean norms and uniform function norms throughout. Take one or both axes \(x\), writing \(y\) for the remaining variable for each test. Let \(B_x\) be any finite Blaschke product of degree \(d_x\ge1\) and \(t_x(y)\) any disk algebra contraction. Write
\[
      J=\prod_x(B_x(x)-t_x(y)),\qquad d=\max_x d_x,\qquad p=\#\{x\}.
\]
Let \(K_x\ge1\) bound a right inverse in analytic operator norm of
\(F(y,S_{B_x}(t_x(y)))\), taking \(x\) as the operator variable, as in [R383 (LCV1)](2026-12-27-r383-logarithmic-matrix-inverses-on-all-finite-blaschke-covers.md). For the unimodular constant case one can instead use the uniform disk bound by diagonalizing the fixed unitary.

For \(s=S_x\ge1\), take \(B_1^*=s\), \(B_2^*=1\) at \(s=1\) and \(B_2^*=s^2/\sqrt{1+t_0^2}<s^2\) at \(s>1\), with \(t_0\) as in [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md). For \(\epsilon>0,\ \gamma>1-(2/\pi)\arcsin(1/s)\),
\[
 \boxed{\begin{split}
       1-FG&=J H,\qquad \|1-FG\|\le B_p^*+\epsilon ,\\
       \|G\|&\le C_{\epsilon,\gamma}
               \left(\max_x K_x+[\log(2d)]^\gamma\right).
 \end{split}}                                                       \tag{ASC1}
\]
All coefficients are in \(A\). The constants also depend on \(m,\delta\). There is no uniform estimate asserted on \(H\). For \(s<1\) take a uniform inverse. In general the budget is at most \(C_\epsilon\log(2d)\) by R383, choosing \(\gamma<1\). When the critical-value parameter in (LCV2) is bounded, the budget has logarithmic power \(\gamma\) alone. In particular in this last case at \(s=1\) any positive power suffices. The exponent loss from large critical-value sets concerns the matrix step.

## 2. Matrix evaluation

Drop the axis subscript, put \(B'=C O\) with \(C\) inner and \(O\) zero-free on the closed disk, and use the row \(E=(e_j)/\sqrt O\) from [R381 (NED1)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md). Here \(e_j\) are an orthonormal basis of the model space \(K_B\). There is a column \(E^\#\), also contractive, with
\[
                E E^\#= C .
\]
Indeed the circle formula \(\tilde e_j=B\overline{x e_j}\) defines an orthonormal basis of the same space. It has no negative coefficients by \(e_j\perp BH^2\) and is orthogonal to \(BH^2\) by \(e_j\in H^2\). Take \(E^\#=(\tilde e_j)^{\mathsf T}/\sqrt O\). On the circle the pairing is \(B |B'|/(x O)=C\) by the positive phase formula in R381. The identity extends throughout.

Write \(T(v)=S_B(v)\). By [A021 (2)–(3)](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex), \(E(x)T(B(x))=x E(x)\), and \(T\) is contractive and continuous up to the circle. For boundary continuity, all roots over a circle point are regular, and the \(d\) evaluation rows there are independent by the same kernel formula as in A021 since their pairwise inner products vanish and their squared norms are \(|B'|>0\). Thus local inverse branches in (3) give the extension. Polynomial approximation and compression of the multiplication row, or the matrix von Neumann inequality, give
\[
       A(y,v)=F(y,T(v)),\qquad \|A\|\le1
\]
in the matrix algebra on the closed bidisk. We may take \(A(y,t(y))Y(y)=I\) with \(Y\) a disk algebra operator column of norm at most \(2K_x\). Dilate an analytic solution for this single instance and right multiply by the inverse of the pairing, which tends uniformly to identity by continuity of the row. For \(|t|=1\) constant, \(T(t)\) is unitary because multiplication in the Wold representation is isometric, with continuous symbol. The scalar one-disk theorem on each diagonal entry gives the claimed bound.

Put \(U=(I_m\otimes E)Y E^\#\), and
\[
 \begin{split}
 C &= F U+D,\qquad \|U\|\le2K_x ,\\
 D &= H_0(y,x,t(y))-H_0(y,x,B(x)),\\
 H_0(y,x,v)&=E(x) A(y,v)Y(y)E^\#(x),\qquad \|H_0\|\le 2K_x .
 \end{split}                                                       \tag{ASC2}
\]
In particular \(H_0\) is an algebra function in three variables. The last assertion is useful because a bound for \(D\) alone does not give a decomposition adapted to the cover.

## 3. Uniform intermediate coefficients

On the torus set \(v=t(y)/B(x)\), \(a=|1-v|\). All indices \(k,l,n\) below are positive dyadic integers. Put \(r_1=0,\ r_n=n\) for \(n\ge2\). Given any accuracy, \(D\) has a finite uniform approximation \(\sum_k D_k\) with
\[
          D_k\in B^{r_k} A,\qquad
          |D_k|\le c K_x h(ka),\qquad
          h(u)=\min(u,u^{-1}),\quad h(0)=0 .                     \tag{ASC3}
\]
Use Fejér approximation of \(H_0\) in its last variable. Apply [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md) there, with the other two variables as parameters, and substitute \(B(x)\). Its index zero becomes one, using \(a\le2\).

Fix \(\xi>0\) small, and take the polynomial partition \(\Theta_n(v)\) from [R375 (QUG3)](2026-12-27-r375-a-logarithmic-power-budget-on-growing-unions-of-graphs.md) at count one. Thus \(\sum_n|\Theta_n|\le1+\xi\), each has degree \(\le M n\) and is divisible by \(1-v\), with \(M=M_\xi\) a positive integer. For \(Z_n=\sum_{l\le n}\Theta_l\),
\[
       |Z_n|\le c_\xi\min(1,na),\qquad
       |1-Z_n|\le c_\xi\min(1,(na)^{-\alpha})                   \tag{ASC4}
\]
for some \(\alpha>0\), with the second right side \(c_\xi\) at zero. Use the derivative bound for bounded polynomials of degree \(Mn\) on the closed disk and the tail estimate in (QUG3).

Set \(L=M+3\). There exist \(u_n\in B^{Ln}A\) with
\[
       B^{r_n}(C-u_n)=F J_n,\qquad
       \|u_n\|+\|J_n\|\le c_\xi,\qquad
       u_n=0\quad\text{eventually}.                               \tag{ASC5}
\]
Indeed apply (NED4)–(NED5) at starting exponent \(r_n\) and terminal exponent \(r_n+Ln\). The ratio \((r_n+Ln)/(1+r_n)\) is bounded solely in terms of \(L\). For eventual vanishing use the following observation also for other masks. For fixed \(F,B\), all sufficiently large \(n\) admit \(B^n=F X_n\) at a uniform cost. As in R375 after (QUG2), use the disk theorem and a partition on the \(x\)-circle to get a continuous inverse there analytic in \(y\), with common bound (or use arbitrary accuracy). Take a finite Fejér approximation in \(x\). After multiplication by \(B^n\) its finitely many negative frequencies tend uniformly to zero since each fixed Taylor coefficient of \(B^n\) tends to zero by local uniform convergence. Discard them. Choose the initial accuracy and then \(n\) so the remaining error can be corrected at cost at most one by an individual algebra inverse. For (ASC5) multiply this identity by \(C\).

Define \(U_0=\sum_n\Theta_n u_n\). It belongs to \((B-t)A\) since the negative powers are cleared, and \(\|U_0\|\le c_\xi\). We claim
\[
          C^2(C-U_0)=F V,\qquad \|V\|\le c_\xi K_x .              \tag{ASC6}
\]
Use (ASC2) for one \(C\) on the left. The only term to handle is \(C D(C-U_0)\). Replace \(D\) by the finite approximation and split
\[
        D_k(C-U_0)=D_k(C-u_k)+D_k(u_k-U_0).
\]
For the first part (ASC5) and (ASC3) give the desired summed cost since \(\sum_k h(ka)\le c\). For the second use the finite identity
\[
 u_k-U_0=\sum_{l<k}Z_l(u_{2l}-u_l)
              +\sum_{l\ge k}(1-Z_l)(u_l-u_{2l}).
\]
Here \(u_n\) vanishes eventually, so this identity holds even at \(a=0\). Use
\[
      C(u_l-u_{2l})=u_l(C-u_{2l})-u_{2l}(C-u_l).
\]
After applying (ASC5), each term still clears the degree \(M l\) of either weight since \(Ll-r_{2l}\ge M l\). All columns are analytic. On the torus the cleared powers have modulus one. For \(a>0\) the resulting column has norm at most
\[
 c_\xi K_x\sum_k h(ka)
     \left(\sum_{l<k}|Z_l|+\sum_{l\ge k}|1-Z_l|\right)
 \le c'_\xi K_x\sum_k h(ka)(1+|\log(ka)|)\le c''_\xi K_x .
\]
Split at \(la=1\) in (ASC4) and use geometric summation at either end. At zero every \(D_k=0\). Finally choose the approximation error small enough to correct at cost one with an individual inverse. This proves (ASC6). It also proves \(C E(C-U_0)=F V_E\) at the same cost in Euclidean array norm by omitting \(E^\#\) in (ASC2) and using vector-valued (AS1), which follows by taking scalar projections.

## 4. Sharp scalar residual

By (DAG1) there are masks
\[
     q_n\in B^{Ln}A,\quad \|q_n\|\le s+\xi,\qquad
     B^{r_n}(1-q_n)=F G_n,\qquad
           \|G_n\|\le c_{\xi,\gamma}[\log(2d)]^\gamma .             \tag{ASC7}
\]
List the \(d_x\) zeros with repetitions, each with preceding multiplicity \(r_n\) and additional multiplicity \(Ln\). The parameter \(T\) is bounded by \(2L d^{1/\alpha'}\) with the exponent \(\alpha'\) of (DAG1). If grouping identical zeros, the same bound follows since \(r_1=0\) and \(\alpha'<1\). As in §3 take \(q_n=0\) eventually. Set \(Q=\sum_n\Theta_n q_n\), so \(Q\in(B-t)A\) and \(\|Q\|\le(1+\xi)(s+\xi)\). We have
\[
       U_0-C Q
       =\sum_n\Theta_n\big[u_n(1-q_n)-q_n(C-u_n)\big].
\]
This has a lift through \(F\) at cost \(c_{\xi,\gamma}[\log(2d)]^\gamma\) using (ASC5),(ASC7), since \(Ln-r_n\ge M n\) and the absolute sum of the weights is bounded. Combine with (ASC6) to lift \(C^3(1-Q)\) at the budget in (ASC1).

Use (DAG1) again to write \(1=F X+C^3 H_1\) with \(\|X\|\le c_{\xi,\gamma}[\log(2d)]^\gamma\) and \(\|H_1\|\le s+\xi\), since \(\deg C=d_x-1\). If \(C\) is constant take \(X=0\). Multiply by \(1-Q\) and use the last lift. This proves (ASC1) for one orientation with residual \(Q\), by taking \(\xi\) sufficiently small. The budget contains no product of \(K_x\) with a growing scalar budget.

## 5. Both orientations

Index the one-axis arrays by \(x=z,w\). The product \(Q_z Q_w\) is a residual at the desired budget by substituting the second identity into the first. To improve its norm, use (DAG1) jointly for each pair of indices in the finite expansions, giving
\[
 \begin{gathered}
   P=B_z^{r_n} B_w^{r_k},\quad P(1-q_{nk})=F G_{nk},\quad
   q_{nk}\in B_z^{Ln} B_w^{Lk} A,\quad \|q_{nk}\|\le B_2^*+\xi,\\
                  \|G_{nk}\|\le c_{\xi,\gamma}[\log(2d)]^\gamma .
 \end{gathered}
\]
With \(q=q_{z,n},\ q'=q_{w,k}\),
\[
       qq'-q_{nk}=qq'(1-q_{nk})
                         -q_{nk}\big[(1-q)+q(1-q')\big].
\]
Multiply by \(\Theta_{z,n}\Theta_{w,k}\). The two angular degrees and every preceding power needed for the lifts on the right are cleared on their respective axes. The total column cost after summation is \(O_{\xi,\gamma}([\log(2d)]^\gamma)\) since the sum of absolute products of weights is at most \((1+\xi)^2\). The new residual is in \(J A\) and bounded by \((1+\xi)^2(B_2^*+\xi)\), as required. This is the two-axis comparison of [R377 §7](2026-12-27-r377-ordered-cuts-by-effective-graph-count.md) with the covers replacing the coordinates.

**Scope and checks.** At \(B=x^d,t=0\) the graph condition is exact divisibility by \(x^d\). A bound independent of degree even here would yield the full problem by normal limits and dilation. In this case the matrix inverse is already bounded, and (ASC6) retains powers of \(x^{d-1}\). When \(B=t\) at torus points all the angular masks vanish. The constructed residual vanishes there by literal polynomial factors, including for repeated or coincident factors across orientations. No scalar solution on separate branches was glued. The next issue is whether an arbitrary number of graph factors over the same cover can share the intermediate estimates without repeatedly paying the degree cost.
