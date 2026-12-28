# R366. Analytic weights for arbitrary Blaschke delays

27 December 2026. Endpoint, working proof. The exponent in [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) passes to [R323 (MB1)–(MB2)](2026-12-27-r323-sharp-residuals-for-moving-blaschke-products.md). More generally we allow different preceding and added multiplicities at every point. We use a weighted average of **analytic fractional powers of derivatives of disk automorphisms**. This permits a single use of the monomial exponent even when the zeros have arbitrarily different depths.

## 1. Statements

Use the bidisk algebra \(A\), Euclidean norms and fixed \(m,\delta\), with \(\delta\le |F|\le1\) on the closed bidisk. Write \(s=S_z(m,\delta)=S_w(m,\delta)\). For \(s<1\) a uniform inverse follows by dividing a column by its pairing, so all the lifts below hold with last coefficient zero and uniform budget. Assume \(s\ge1\). Set
\[
 \gamma_0=1-\frac2\pi\arcsin(1/s),\qquad B_1=s,\qquad
 B_2=\begin{cases}
       1,&s=1,\\
       s^2/\sqrt{1+t_0^2},&s>1 ,
     \end{cases}
\]
where \(t_0>0\) is from [R237 (DG11)](2026-12-26-a-degree-independent-gap-after-the-budget-limit.md), the same constant as in [R240 (MDG1)](2026-12-26-strict-gain-for-two-moving-delays.md). Thus \(B_2<s^2\) if \(s>1\).

Take \(p=1\) or \(2\) distinct coordinate axes \(x_h\), \(1\le h\le p\), and finite nonconstant Blaschke products \(Q_h(x_h)\). Write \(Q=\prod_h Q_h(x_h)\). Given \(\epsilon>0,\ \gamma>\gamma_0\), choose \(0<\alpha<1/2\) sufficiently small in terms of \(s,\epsilon\). For each axis write
\[
  \phi_b(x)=\frac{x-b}{1-\bar b x},\qquad
  Q_h=c_h\prod_i\phi_{b_{hi}}^{D_{hi}},\quad
        |c_h|=1,\quad D_{hi}\ge1 .
\]
The points \(b_{hi}\) are interior. Let \(k_{hi}\ge0\) be arbitrary integers. Let \(P\in A\) be a contraction divisible in \(A\) by the product of the \(\phi_{b_{hi}}^{k_{hi}}\) over both indices. Then
\[
\begin{split}
  P &= FG+P Q H,\qquad \|H\|_\infty\le B_p+\epsilon ,\\
  \|G\|_\infty&\le C_{\epsilon,\gamma}
   \big[1+\log(1+T)\big]^\gamma,\qquad
  T=\max_h\left(\sum_i
       \left(\frac{D_{hi}}{k_{hi}+1}\right)^\alpha\right)^{1/\alpha}.
\end{split}
                                                               \tag{DAG1}
\]
All functions are in the algebra. Constants can depend on \(m,\delta\), and on the fixed choice of \(\alpha\). The estimates precede the choices of all rows, products, degrees, points and multiplicities. In §5 we give a geometric version in which the auxiliary points need not coincide with any zero of \(Q_h\).

For \(P=1\) and total degree \(n\) use all \(k_{hi}=0\), so \(T\le n^{1/\alpha}\). This proves (MB1) and (MB2) with **every** \(\gamma>\gamma_0\) and the original residual bounds. For repeated products it matters that one can group all copies of a zero before computing \(T\). No optimality of \(\gamma_0\) is asserted.

## 2. The monomial input on two axes

Here and below all adjoints act on the analytic closure in the second norm for arbitrary torus probabilities, as in R240. We first extend (MDG1) from bounded ratios to any \(u,v\ge0,\ D,E\ge1\), all integers. With
\[
    a=z^u w^v,\quad b=z^D,\quad c=w^E,\quad
    \Lambda=\left[1+\log\left(1+
       \max\left\{\frac{D}{u+1},\frac{E}{v+1}\right\}\right)\right]^\gamma
\]
one has for every \(\sigma>0\)
\[
      a=F X+a b c Y,\qquad
      \|X\|_\infty\le C_{\sigma,\gamma}\Lambda,\qquad
      \|Y\|_\infty\le B_2+\sigma .                            \tag{DAG2}
\]
The corresponding one-axis assertion with \(B_1\) is (EOC1) with terminal degree \(u+D\), using \(1+(u+D)/(u+1)\le 2+D/(u+1)\). At \(s=1\) multiply the two one-axis identities at smaller slack. If their columns are \(G_1,G_2\) and last coefficients \(H_1,H_2\), the combined column is \(w^v G_1+z^{u+D}H_1 G_2\).

For \(s>1\) take arbitrary sequences of data and unit vectors \(y\) with \(\Lambda\|M_F^*y\|\to0\). We show
\[
           \|M_a^*y\|^2\le B_2^2\|M_{abc}^*y\|^2+o(1).         \tag{DAG3}
\]
Pass to limits of the two norms. Only a positive limit of \(\|M_a^*y\|\) needs proof. Set \(x=M_a^*y/\|M_a^*y\|\), \(r=1/s\). For any fixed \(C_0\ge1\) and any prescribed integers \(1\le L\le C_0 D\), there is a Schur \(J\in z^L A\) with \(M_J^*x=rx+o(1)\). Indeed use
\[
    z^u=FG+z^{u+L}H,\quad
    \|G\|_\infty\le C_{\eta,\gamma,C_0}\Lambda,\quad
    \|H\|_\infty\le s+\eta
\]
from (EOC1). Multiply by \(w^v\), take adjoints on \(y\), divide by \(\|M_a^*y\|\), and take \(J=z^L H/(s+\eta)\) with \(\eta\downarrow0\) sufficiently slowly. This also works on all adjoint translates of \(x\) by contraction multipliers, with the same error, by commutation. The corresponding statement in \(w\) holds up to \(C_0 E\).

For precision about this use of R240, these are all the comparisons (MDG3) needed in §§1–3 there. With packet tolerance \(0<\tau<1\), the only additional completing powers for (MDG7) are \(z^{L'-1},w^{M'-1}\), \(L'=\lceil2D/\tau\rceil,\ M'=\lceil E/\tau\rceil\). Thus the comparisons for \(b,c,z^{D+L'-1},w^{E+M'-1}\) hold with fixed \(C_0=2+2/\tau\) before the sequence limit. The vector \(x\) is singular by commutation. The packet errors in (MDG5)–(MDG6) are at most \((E-1)/M'\) in the pairing and \(2D/L'\) in the squared profile approximation, respectively. Neither depends on the preceding powers. The array argument (MDG4)–(MDG7) now gives exactly (DG11) after sending \(\tau\) to zero, with \(t^2=\lim\|M_{bc}^*x\|^2/r^4-1\) along a convergent subsequence. In particular \(t\ge t_0\). This proves (DAG3). Only this application of R240 uses the strict gain.

To spell out the budget passage, for each \(\rho>0\) we get
\[
 M_a M_a^*\le (K_\rho\Lambda)^2 M_F M_F^*
             +B_2^2 M_{abc} M_{abc}^*+\rho^2 1
\]
uniformly. Otherwise take violating unit vectors with \(K_\rho\to\infty\) and apply (DAG3). Factor the right side as \(D_0D_0^*\) with the three scaled blocks. The vector \(D_0^*(D_0D_0^*)^{-1}M_a1\) has norm at most one. Approximate its first two blocks by algebra functions and return the equation error to the last block. Thus for every probability the infimum of the integral of
\[
  |X_0|^2/(K_\rho\Lambda)^2+|Y_0|^2/B_2^2+|E_0|^2/\rho^2
\]
over \(a=FX_0+abcY_0+E_0\) is at most one. For fixed data the continuous majorants of these costs on the torus form a convex upward closed set. Separation from the open set strictly below \(1+\rho\) would give a positive probability contradicting this bound. So there is one such algebra identity with cost at most \(1+\rho\) pointwise.

By (EOC1) at doubled powers in the two variables there is \(a=FZ+a^2 L_0\) with \(\|Z\|_\infty+\|L_0\|_\infty\le C\) independent of \(\rho\), using the trivial identity for a zero exponent. Put \(V=bcY_0\). Then
\[
 a(1-V)=F Z(1-V)+a L_0(FX_0+E_0).
\]
Move \(aL_0 E_0\) to the left and divide by \(1-L_0 E_0\). The last coefficient is \(Y_0/(1-L_0 E_0)\), within the bound in (DAG2) by taking \(\rho\) sufficiently small first. This proves (DAG2). Independent disk automorphisms on the two axes preserve the closed-bidisk gap, algebra and all supremum norms, so the same estimate holds with \(z,w\) replaced by any such automorphisms.

## 3. Partition by fractional powers

Work first on one disk with any finite list of interior points \(b_i\), integers \(k_i\ge0\) and weights \(\lambda_i>0\) summing to one. Write \(\phi_i=\phi_{b_i}\) and
\[
 \tau_i(x)=(k_i+1)(1-|\phi_i(x)|^2),\qquad
 d_i(x)=\frac{\lambda_i((k_i+1)\phi_i'(x))^\alpha}
             {\sum_j\lambda_j((k_j+1)\phi_j'(x))^\alpha}.
\]
Take the branch determined by
\(\phi_i'(x)=(1-|b_i|^2)/(1-\bar b_i x)^2\), with the logarithm of the denominator factor \(1-\bar b_i x\) real at \(x=0\). Each summand of the denominator has argument of modulus \(<\pi\alpha\) throughout the closed disk. Consequently \(d_i\) belong to the disk algebra, sum to one and satisfy, with \(A_\alpha=\sec(\pi\alpha)\),
\[
 \sum_i|d_i|\le A_\alpha,\qquad
 |d_i(x)|\le A_\alpha
       \frac{\lambda_i\tau_i(x)^\alpha}{\sum_j\lambda_j\tau_j(x)^\alpha}
                       \quad (|x|<1).                            \tag{DAG4}
\]
The second bound uses \((1-|x|^2)|\phi_i'|=1-|\phi_i|^2\). This common cancellation is the reason for using fractional powers of derivatives.

For a finite nonconstant Blaschke product \(Q_0\), set
\[
  R=\left(\inf_{|Q_0(x)|\le1/2}
                  \sum_i\lambda_i\tau_i(x)^\alpha\right)^{-1/\alpha}.
\]
The set is compact in the disk, so \(0<R<\infty\). For \(M\ge1\) put \(L_i=\lceil M(k_i+1)\rceil\). On that set
\[
 \sum_i |d_i(x)\phi_i(x)^{L_i}|
  \le A_\alpha\,(2\alpha/e)^\alpha (R/M)^\alpha.                \tag{DAG5}
\]
Indeed \(|\phi_i|^{L_i}\le \exp(-M\tau_i/2)\) and \(t^\alpha\exp(-Mt/2)\le(2\alpha/(eM))^\alpha\). The numerator after summation uses \(\sum\lambda_i=1\). The list length is absent from both (DAG4) and (DAG5).

## 4. A small correction modulo an inner factor

We use the following consequence of [A020 §6, (9)–(13)](../../output/pdf/bidisk-corona-2026-12-24/notes/020-local-corona-solutions.tex) and [A011 §2, (3)](../../output/pdf/bidisk-corona-2026-12-24/notes/011-corona-test-dimension.tex). For \(T_0\in A\) assume \(|T_0|\le e_0\) wherever \(|Q_0(z)|\le1/2\), uniformly in the second variable. Then for an absolute constant \(C_1\) there are \(U,T_1\in A\) with
\[
         T_0=U+Q_0 T_1,\qquad \|U\|_\infty\le C_1 e_0.          \tag{DAG6}
\]
No bound on the degree appears.

In (9) of A020 use the same scalar \(Q_0\) as both maps, with Hilbert norm bound one. The partition in (10) at oscillation \(1/8\) consists of smooth nonnegative functions summing to one. Sum the functions whose supports meet \(\{|Q_0|\le1/4\}\), calling the sum \(\theta\). Then \(0\le\theta\le1\), \(\theta=1\) on \(|Q_0|\le1/4\) and \(\theta=0\) on \(|Q_0|>3/8\). The sum is finite by local finiteness and compactness. The gradient is bounded by a density \(\omega\) with \((1-|z|)\omega\le C\) and integral at most \(C|I|\) on each Carleson box of normalized base length and depth \(|I|\). The constants are absolute, since in the stopping and exceptional box estimates of A020 the map has norm bound one and the tolerance is fixed.

Solve
\[
      \bar\partial_z y=T_0\,\bar\partial_z\theta / Q_0
\]
at cost \(C e_0\) by (3) of A011, using the zero extension near the zeros. The data are supported in \(1/4\le |Q_0|\le3/8\) and bounded there by \(4e_0\omega\). For \(e_0>0\) one can first divide the data by \(e_0\). When \(e_0=0\) use \(y=0\). The solution is continuous on the closed bidisk and holomorphic in the second variable. For continuity, the kernel in A011 can use a bounded majorant supported on this compact transition region for each individual product, by restricting the gradient density there. The exponential factor is bounded and continuous in \(z\) for each integration point, the Cauchy singularity has uniformly small integrals over sufficiently small neighborhoods for each fixed bounded density, and the \(w\) parameter enters only via the continuous data. Put
\[
  U=\theta T_0-Q_0y,\qquad T_1=(1-\theta)T_0/Q_0+y.
\]
Both are analytic by the equation, including at all zeros with their full multiplicities. This proves (DAG6).

For two axes suppose \(|T_0|\le e_0\) on the union of \(|Q_h|\le1/2\) over the axes. First apply (DAG6) in \(z\). On the second sublevel the quotient \(T_1\) is bounded by \((1+C_1)e_0\), by the modulus of \(Q_1\) on the \(z\)-circle and the maximum principle. Apply (DAG6) in \(w\) to \(T_1\) there. Adding the first correction to \(Q_1\) times the second gives
\[
     T_0=U+Q T_2,\qquad \|U\|_\infty\le C_2 e_0,\qquad
              C_2=C_1+C_1(1+C_1).                              \tag{DAG7}
\]
This step works for the union of the sublevels, which is why (DAG5) on only one axis at a time suffices.

## 5. The geometric bound and exact gluing

For each \(h\), choose **any** data \(b_{hi},k_{hi},\lambda_{hi}\) as in §3 for \(Q_0=Q_h\), and compute \(R_h\) there. Assume that for every tuple \(\mathbf i=(i_h)_h\), \(P\) is divisible by
\[
          a_{\mathbf i}=\prod_h\phi_{b_{h i_h}}(x_h)^{k_{h i_h}} .
\]
Only these individual divisibilities are needed. The quotients \(P/a_{\mathbf i}\) have norm at most one by the torus modulus. We prove (DAG1) with \(T\) replaced by \(\max_h R_h\). The choice of data precedes all lifts and is independent of their values.

Choose \(0<\sigma<1/2\) and then \(0<\alpha<1/2\) so small that for \(p=1,2\)
\[
          \frac{A_\alpha^p(B_p+\sigma)+\sigma}{1-\sigma}
                         \le B_p+\epsilon .
\]
For each axis take \(M_h=\max(1,C_* R_h)\) and the associated \(L_{hi}\) of §3. The finite constant \(C_*\ge1\) is chosen large below, depending only on \(s,\sigma,\alpha\). Use (DAG2) or its one-axis version to obtain
\[
  a_{\mathbf i}=F X_{\mathbf i}
                 +a_{\mathbf i} q_{\mathbf i}Y_{\mathbf i},\qquad
  q_{\mathbf i}=\prod_h\phi_{b_{h i_h}}(x_h)^{L_{h i_h}} .
\]
The last coefficient has norm at most \(B_p+\sigma\), and the column cost is at most \(C_{\sigma,\gamma,C_*}[1+\log(1+\max_h R_h)]^\gamma\), since \(L_{hi}/(k_{hi}+1)\le M_h+1\).

Set \(d_{\mathbf i}=\prod_h d_{h i_h}(x_h)\) using (DAG4), and sum the identities after multiplying by \(d_{\mathbf i} P/a_{\mathbf i}\). This yields
\[
         P=F G_0+P T_0,\qquad
    G_0=\sum_{\mathbf i} d_{\mathbf i}(P/a_{\mathbf i})X_{\mathbf i},
    \qquad T_0=\sum_{\mathbf i}d_{\mathbf i}q_{\mathbf i}Y_{\mathbf i}.
\]
The column bound is enlarged by at most \(A_\alpha^p\) and \(\|T_0\|_\infty\le A_\alpha^p(B_p+\sigma)\). On \(|Q_h|\le1/2\) use (DAG5) in that one factor and (DAG4) in the others. Hence on the union
\[
        |T_0|\le A_\alpha^p(B_p+\sigma)
                           (2\alpha/e)^\alpha C_*^{-\alpha}.
\]
Choose \(C_*\) so large that the right side is at most \(\sigma/\max(C_1,C_2)\). Equations (DAG6)–(DAG7) give \(T_0=U+Q H_0\) with \(\|U\|_\infty\le\sigma\). As \(\|H_0\|_\infty=\|T_0-U\|_\infty\), division by \(1-U\) yields (DAG1) in the geometric form, taking \(G=G_0/(1-U)\), \(H=H_0/(1-U)\). The correction acted on a coefficient of \(P\). No cancellation across a zero of the target was used.

## 6. Recovering (DAG1), grouped denominators and limitations

For each axis suppress \(h\) and take the points of §1. Put \(t_i=D_i/(k_i+1)\), \(\lambda_i=t_i^\alpha/\sum_j t_j^\alpha\). On \(|Q_0|\le1/2\),
\[
   \sum_i t_i\tau_i=\sum_iD_i(1-|\phi_i|^2)
           \ge 1-|Q_0|^2\ge3/4
\]
by the product inequality. Therefore
\[
    \sum_i\lambda_i\tau_i^\alpha
      \ge \frac{(3/4)^\alpha}{\sum_i t_i^\alpha},\qquad
    R\le\frac43\left(\sum_i t_i^\alpha\right)^{1/\alpha}.
\]
This proves (DAG1).

More generally, group the zeros \(a_j\) of \(Q_0\), with multiplicities \(D_j\), into nonempty groups \(J_i\). Take any points \(b_i\) with available preceding powers \(k_i\) as in §5. In (DAG1) we may use on this axis
\[
  \left(\sum_i t_i^\alpha\right)^{1/\alpha},
     \qquad t_i=\frac{1}{k_i+1}
       \sum_{j\in J_i}D_j
          \frac{1+|\phi_{b_i}(a_j)|}{1-|\phi_{b_i}(a_j)|}.      \tag{DAG8}
\]
Indeed \(1-|\phi_{a_j}(x)|^2\) is at most \(1-|\phi_{b_i}(x)|^2\) times the displayed distance factor. Apply the automorphism taking \(b_i\) to zero and use the lower bound \(1-|\phi_{b_i}(a_j)|\) on the modulus of the new denominator. This proves the same sublevel inequality. The formula also works with fractional assignments of each multiplicity to several groups, by linearity in that inequality. No fractional powers of Blaschke products are taken.

Some consequences and checks follow.

* For \(P=I^k,\ Q=I^D\), one axis with \(\deg I=n\), the budget is at most
\[
      C_{\epsilon,\gamma}
       [1+\log(1+n^{1/\alpha}D/(k+1))]^\gamma ,
          \qquad \|H\|_\infty\le s+\epsilon .
\]
  This follows by listing the \(n\) zeros with repetitions and using the same \(k,D\) at each. The bound is \(O_{\epsilon,\gamma}([\,\log(e+n)+1+\log(1+D/(k+1))\,]^\gamma)\). For a single zero of multiplicity \(n\), grouping first instead gives the ratio \(nD/(nk+1)\), as required by the monomial test. Two independent such delays on opposite axes use the maximum of the two parameters and retain \(B_2+\epsilon\).
* A sequence of products obtained by increasing the multiplicities of arbitrary factors can have uniform budgets independent of the number of factors and steps. For example, order the added roots in each step so that \(k_i+1\ge 2^i D_i\) on each axis. The sum of the \(\alpha\)-powers of the ratios is uniformly bounded. At each step the preceding product is the target and the enlarged product is the final multiplier. These are separate lifts at a common budget. Summing the lifts over arbitrarily many steps would require a further bound.
* For a denominator of degree \(n\) with all its zeros in \(|\phi_b|\le r_0<1\), a target divisible by \(\phi_b^k\) permits the single parameter \(C_{r_0}n/(k+1)\) by (DAG8), even without any common zero of the two products. Thus \(k+1\ge c n\) suffices for a bounded cost. More generally (DAG8) lets the locations of the available preceding powers be selected separately from the zeros to be added.
* The small correction in §4 alone gives no quantitative inverse if the input is small only at the zeros. Its hypothesis concerns an entire fixed sublevel. Likewise the proof of (DAG1) requires the preceding powers on the target \(P\), since \(P/a_{\mathbf i}\) occurs before summing. One cannot remove a common nonconstant inner factor by cancelling it from the final identity without knowing the corresponding divisibility of the column.

## 7. Using a matrix of pairwise distances instead of the number of roots

There is a refinement of the geometric parameter which pays no count at all on some infinite families. Fix \(0<\xi<\alpha\), put \(\beta=\alpha-\xi\), and replace \(R\) from §3 by
\[
  R'=\left(\sup_{|Q_0|\le1/2}
      \frac{\sum_i\lambda_i\tau_i^\xi}
           {\sum_i\lambda_i\tau_i^\alpha}\right)^{1/\beta}.    \tag{DAG9}
\]
In (DAG5) replace \((2\alpha/e)^\alpha(R/M)^\alpha\) by \((2\beta/e)^\beta(R'/M)^\beta\), since \(t^\alpha e^{-Mt/2}\le (2\beta/(eM))^\beta t^\xi\). This proves §5 with \(R'\), allowing dependence on \(\xi\). The original version corresponds to \(\xi=0\).

In the notation of §1 for one axis consider the real symmetric matrix with zero diagonal and off-diagonal entries
\[
     \mathcal M_{ij}=
       \left[D_iD_j(1-|\phi_{b_i}(b_j)|^2)\right]^\xi,\qquad
       C=\|\mathcal M\|_{\ell^2\to\ell^2}.
\]
Then for suitable probability weights one has
\[
   R'\le C_{\alpha,\xi}\,
     \max_i\frac{D_i}{k_i+1}\,
           (1+C)^{(1+\beta)/(\beta(1-2\xi))}.                  \tag{DAG10}
\]
This can be used independently on either axis and one may take the better bound there. In particular if the matrix norms are bounded for fixed \(\xi\), only the maximum of the individual ratios needs to be charged. The matrix norm may depend on the multiplicities, so this assertion does not follow just from separation.

To prove it put \(v_i=D_i(1-|\phi_{b_i}(x)|^2)\) at any point of the sublevel, \(m_0=\max_i v_i\). Moving \(x\) to zero gives \(v_i v_j\le 4 D_iD_j(1-|\phi_{b_i}(b_j)|^2)\), since the new denominator has modulus at most two. Test \(\mathcal M\) on the vector \((v_i^\xi)_i\). Its quadratic form is at least
\[
   4^{-\xi}\left[
       \left(\sum_i v_i^{2\xi}\right)^2-\sum_i v_i^{4\xi}\right].
\]
Since \(\sum_i v_i^{4\xi}\le m_0^{2\xi}\sum_i v_i^{2\xi}\),
\[
    \sum_i v_i^{2\xi}\le m_0^{2\xi}+4^\xi C,\qquad
    3/4\le\sum_i v_i\le m_0+4^\xi C m_0^{1-2\xi}.
\]
It follows that \(m_0\ge c_\xi(1+C)^{-1/(1-2\xi)}\).

Choose \(l=(1-\mathcal M/(1+C))^{-1}\mathbf1\), positive by the Neumann series, so \(\mathcal M l\le(1+C)l\) entrywise. Use probabilities proportional to \(l_i t_i^\alpha\), \(t_i=D_i/(k_i+1)\). The ratio in (DAG9) is at most
\[
    (\max_i t_i)^\beta\,
             \frac{\sum_j l_j v_j^\xi}{\sum_j l_j v_j^\alpha}.
\]
For \(i\) attaining \(m_0\), the numerator in the fraction is at most \(l_i[m_0^\xi+4^\xi(1+C)m_0^{-\xi}]\) by the pairwise bound, and the denominator is at least \(l_i m_0^\alpha\). Thus the fraction is at most \(m_0^{-\beta}+4^\xi(1+C)m_0^{-(2\xi+\beta)}\). Insert the lower bound on \(m_0\) and take the \(1/\beta\) power to prove (DAG10).

For example take \(D_i=1\) and the first \(n\) points \(b_i=\tanh(i d/2)\), \(d>0\) fixed. Then \(1-|\phi_{b_i}(b_j)|^2=\operatorname{sech}^2((i-j)d/2)\), so the row sums and hence the matrix norms are bounded for every fixed \(\xi>0\), uniformly in \(n\). Even \(P=1\) gives a uniform budget with coefficient \(s+\epsilon\). The older parameter \(R\) necessarily grows in this example with \(P=1\), even allowing arbitrary auxiliary points. Indeed all \(k_i\) must be zero. For any \(b\in\mathbb D\), \(1-|\phi_b(b_j)|^2\) is at most \(1-|\phi_{|b|}(b_j)|^2\), by comparing the denominators. Write \(|b|=\tanh(t/2)\), \(t\ge0\). The sum of \(\operatorname{sech}^{2\alpha}((t-jd)/2)\) over \(j\) is bounded by a geometric series uniformly in \(t,n\). Average over the \(n\) zeros and then over any auxiliary probability weights to get \(R\ge c_{\alpha,d} n^{1/\alpha}\). This tests the loss in (DAG5) separately from the validity of (DAG1).

## 8. Remaining question

For \(s=1\) the homogeneous estimate of R323 (MB18) and its final comparison have better worst-case dependence on the degree when the initial power is large. For \(s>1\) R323 (MB17) has an unspecified residual bound at uniform cost whenever \(k\ge D n^{a_0}\) for any fixed \(a_0>0\). The present general bound with coefficient \(s+\epsilon\) only gives that uniformity directly for \(a_0\ge1/\alpha\). A further test is to retain the coefficient for smaller \(a_0\) by improving the averaging on the sublevel where many terms in (DAG4) are small, beyond the cases controlled by (DAG10). For \(P=1,\ Q=z^n\) the budget still grows with \(n\). This leaves both unrestricted quadratic approximation and the strict endpoint open.
