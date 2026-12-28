# R389. Growing unions of graphs on arbitrary finite Blaschke covers

27 December 2026. Endpoint. Working proof. We combine [R377 (ESG3)–(ESG11)](2026-12-27-r377-ordered-cuts-by-effective-graph-count.md), [R384 (ASC2)–(ASC5)](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md) and [R386 (SDT1)](2026-12-27-r386-sharp-transfers-with-powers-of-the-inner-derivative.md). For a cover with bounded matrix cost we obtain the monomial exponent. An exact lift of the differences on an interval replaces the approximation in (ESG7). A polynomial recursion permits clearing all critical factors at the end.

## 1. Statement

Use \(A=A(\mathbb D^2)\), fixed \(m,\delta\), a parent \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\) on the closed bidisk, Euclidean norms, one or both axes \(x\), and write \(y\) for the other axis relative to \(x\). Let \(p\) denote the number of axes used. On each take a nonconstant finite Blaschke product \(B_x\) of degree \(d_x\) with inner derivative factor \(C_x\), and \(b_x\ge1\) arbitrary disk algebra contractions \(t_{xi}(y)\). Put
\[
     J_x=\prod_{i=1}^{b_x}(B_x(x)-t_{xi}(y)),\quad
     J=\prod_x J_x,\quad b=\max_x b_x,\quad d=\max_x d_x.
\]
Take \(K\ge1\) bounding the individual operator right inverses of R384 §1 for all these tests. It may be taken to be \(C_\delta\log(2d)\) by [R383 (LCV1)–(LCV2)](2026-12-27-r383-logarithmic-matrix-inverses-on-all-finite-blaschke-covers.md).

Use \(s=S_z=S_w\ge1,\ \gamma_0=1-(2/\pi)\arcsin(1/s)\), with \(B_1^*=s\) and \(B_2^*=1\) when \(s=1\), \(B_2^*=s^2/\sqrt{1+t_0^2}<s^2\) otherwise, as in R384. Fix \(\epsilon>0,\ \gamma>\gamma_0\). For \(s<1\) take a uniform inverse. We obtain
\[
 \boxed{\begin{split}
    1-FG&=J H,\qquad \|1-FG\|\le B_p^*+\epsilon,\\
    \|G\|&\le C_{\epsilon,\gamma}
         \big(K[\log(2b)]^\gamma+[\log(2d)]^\gamma\big).
 \end{split}}                                                     \tag{GBC1}
\]
All coefficients are in the algebra. Norms are uniform, constants can depend on \(m,\delta\), and there is no bound required on \(H\). The product is literal. At bounded \(K\) the cost is \(O_{\epsilon,\gamma}([\log(2bd)]^\gamma)\). For \(s=1\) every positive exponent works.

Take preceding products \(P_x\), each finite Blaschke or a unimodular constant. Write \(P_*=\prod_x P_x\). Fix \(\gamma_0<\beta<\min(1,\gamma)\). For a sufficiently small fixed \(\alpha>0\) from [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md), put
\[
  T=\max_{\substack{x\\V=B_x,C_x}}
   \left(\sum_{a:V(a)=0}
       \left(\frac{\operatorname{ord}_a V}
                       {1+\operatorname{ord}_a P_x}\right)^\alpha
                     \right)^{1/\alpha}.
\]
Zeros are grouped within each \(V\), with empty sum zero. Set \(D=\max_x\#\{a:B_x(a)=0\}\), counting **distinct** zeros. Then
\[
 \boxed{\begin{split}
    P_*-FG&=P_* J H,\qquad \|JH\|\le B_p^*+\epsilon,\\
    \|G\|&\le C_{\epsilon,\gamma}
        \big(K[\log(2b)]^\gamma+[1+\log(1+D+T)]^\beta\big).
 \end{split}}                                                       \tag{GBC2}
\]
We fix \(\beta\) in terms of \(s,\gamma\). The two sums per axis use \(P_x\) separately in different lifts whose columns are added. At \(P_*=1\) we have \(D\le d,\ T\le d^{1/\alpha}\), proving (GBC1) from (GBC2).

## 2. Masks on the torus

Work first on one axis, suppressing its subscript except on \(P_x\). Use \(v_i=t_i(y)/B(x)\), \(d_i=|1-v_i|\) on the torus. All angular estimates in R377 §§2–3 hold on the full \(v\)-polydisk, before substitution. Retain its notation \(P\) for the smoothing integer, distinct from \(P_x\). Use a small fixed slack \(\xi>0\) and the polynomials \(C_{h,n},c_{h,n}=\Delta C_{h,n}\) of (ESG3)–(ESG4) for \(0<h\le\infty\), of total degree at most \(Pn\). Here \(n\) runs over positive dyadic integers, \(\Delta f_1=f_1,\ \Delta f_n=f_n-f_{n/2}\) otherwise, and
\[
       \sum_n |c_{h,n}|\le1+\xi,\qquad
       \sum_{m\le n}|c_{h,m}|\le c\min(1,h/Y_n),\qquad
       |1-C_{h,n}|+\sum_{m>n}|c_{h,m}|\le c\min(1,Y_n/h).
\]
Here \(Y_n=\sum_i(1+nd_i)^{-a}\) for the fixed angular exponent \(a\) in (ESG3), and \(C_{\infty,n}=1\).

Put \(L=2P+4,\ r_1=0,\ r_n=n\) otherwise. Use (SDT1) with fixed ratio \(L+1\), preceding exponent \(r_n\), terminal exponent \(r_n+Ln\), and slack \(\xi\). There is a **single** power \(A_0=C^M\), with \(M\ge1\) fixed before \(b,d\), and
\[
   u_n\in B^{Ln}A,\qquad B^{r_n}(A_0-u_n)=F G_n,\qquad
             \|G_n\|\le c,\qquad \|u_n\|\le s+\xi .                \tag{GBC3}
\]
As in R384 §3 take \(u_n=0\) eventually for this instance. Use on the torus
\[
                        p_h=\sum_n c_{h,n} u_n/A_0 .
\]
Thus \(\|p_h\|\le(1+\xi)(s+\xi)\) there, \(p_\infty=u_1/A_0\) and \(A_0 p_h\in A\). These quotients are used only with denominators cleared. A lift of \(f\in A\) with bounds \(V,e\) means \(f=F X+E_0\) with algebra functions of norms \(\|X\|\le V,\ \|E_0\|\le e\).

For \(0<h<H\le\infty\),
\[
           A_0^2 p_h(1-p_H)
                  \quad\text{has bounds}\quad c,\ c\sqrt{h/H}.  \tag{GBC4}
\]
In (ESG6) replace \(q_n\) by \(u_n/A_0\). For \(m\le n\) the column term becomes
\(u_n c_{h,n}c_{H,m}G_m/B^{r_m}\), analytic since \(Ln\ge P(n+m)+r_m\). The residual terms are bounded by \(c\sum_n |c_{h,n}|\min(1,Y_n/H)\) as there. Split at \(Y_n=\sqrt{hH}\), using the prefix bound on the larger values. For \(H=\infty\) the error is zero.

## 3. An exact lift of the differences

For \(0<h<H\le\infty\), put \(\Lambda=1+\log(H/h)\) if \(H<\infty\), and \(\Lambda=1+\log^+(b_x/h)\) otherwise. We claim
\[
            A_0^3 (p_H-p_h)
                    \quad\text{has bounds}\quad c K\Lambda,\ 0 . \tag{GBC5}
\]
Use the polynomials \(W_{i,n},T_n\) of R377 §3 immediately before (ESG8). Thus
\[
  C_{H,n}-C_{h,n}=T_n+\sum_i W_{i,n},\qquad
   \sum_n |T_n|+\sum_{i,n}\big(|\Delta W_{i,n}|+nd_i|W_{i,n}|\big)
                                                   \le c\Lambda .
\]
All degrees are at most \(Pn\). Summation by parts gives
\[
     A_0(p_H-p_h)=\sum_n (u_n-u_{2n}) T_n
                               +\sum_{i,n}u_n\Delta W_{i,n}.
\]
The first sum after multiplication by \(A_0\) lifts at cost \(c\Lambda\) by
\[
       A_0(u_n-u_j)=u_n(A_0-u_j)-u_j(A_0-u_n) .                    \tag{GBC6}
\]
Indeed take \(j=2n\) and use \(Ln\ge Pn+r_{2n}\).

For the second sum write \(A_0=F X_i+D_i\) by (ASC2) multiplied by \(C^{M-1}\), with \(\|X_i\|\le 2K\). The column from the first term costs \(cK\Lambda\). By (ASC3) replace each \(D_i\) to arbitrary uniform accuracy by a finite sum \(\sum_k D_{ik}\) with \(D_{ik}\in B^{r_k}A\) and \(|D_{ik}|\le c K\min(kd_i,1/(kd_i))\), zero at distance zero. For each \(i,k\) use the finite identity
\[
     \sum_n u_n\Delta W_{i,n}
       =\sum_{n<k}(u_n-u_k)\Delta W_{i,n}
                         +\sum_{n\ge k}(u_n-u_{2n})W_{i,n}.
\]
It holds even past the last nonzero \(u_n\), by telescoping.

Multiply by \(A_0 D_{ik}\) and apply (GBC6). For \(n<k\) the powers of \(D_{ik}\) clear \(r_k\) or \(r_n\), and those of \(u_n\) or \(u_k\) clear the polynomial degree. The summed cost is bounded by
\(c\sum_{i,n}|\Delta W_{i,n}|\sum_k|D_{ik}|\le c'K\Lambda\).
For \(n\ge k\) the same adjacent clearance as for \(T_n\) works, leaving a bound
\[
       c\sum_{i,n}|W_{i,n}|\sum_{k\le n}|D_{ik}|
                  \le c' K\sum_{i,n}nd_i |W_{i,n}|\le c'' K\Lambda .
\]
Only torus norms were used after verifying analyticity. Make the approximation errors sufficiently small for correction by an individual inverse at cost at most one. This proves (GBC5) with no term increasing in the terminal angular index.

## 4. Polynomial weights and the common denominator

Choose \(s<S_0<S\) sufficiently close to \(s\) that \(1-(2/\pi)\arcsin(1/S)<\beta\), then choose \(\sigma\) strictly between the latter threshold and \(\beta\). Choose \(\xi\) small so that \((1+\xi)(s+\xi)<S_0\). For a strictly decreasing list of \(l+1\) thresholds \(h_j\), suppose the adjacent differences and strict ordered products of the \(p_{h_j}\) have bounds \(U,e\) after multiplication by \(A_0^3\). Then
\[
  A_0^{R}(p_{h_0}-p_{h_l})
           \quad\text{has bounds}\quad c l^\sigma U,\ c l^\sigma e,
   \qquad 3\le R\le c(1+\log(1+l)).                               \tag{GBC7}
\]

To justify using R377 §4 for these torus quotients, first choose the fixed arity \(N\) there with strict slack in the bound \(N^\sigma\) for the absolute sum of weights. The outer weights are one, and each inner \(g_j\) is analytic on a neighborhood of the closed polydisk of radius \(S_0\), independent of the two adjacent variables \(x_{j-1},x_j\) and equal to one at the ordered vertex with \(x_i=1\) for \(i<j\), zero otherwise. Approximate uniformly by polynomials in the same restricted variables, adding a constant to preserve the value at the vertex. The slack makes the same sum bound possible. All degrees are now at most some fixed \(D_0\ge1\). Telescoping \(1-g_j\) from the vertex gives polynomials of degree at most \(D_0\) multiplying factors \(1-x_i\) for \(i<j-1\) and \(x_i\) for \(i>j\). Upon multiplication by \(x_{j-1}-x_j\) these give differences of strict ordered products. The omitted adjacent variables are essential.

Use the balanced subdivision of R377 §4. Multiply each polynomial weight or divided difference by \(A_0^{D_0}\) at its recursion level. The results are analytic with the same pointwise moduli on the torus. At a leaf or a strict product use \(A_0^3\), padding any shorter path by the remaining powers of \(A_0\). Thus \(R=3+D_0\lceil\log_N l\rceil\) suffices. At depth \(j\) the sum of absolute products of path weights is at most \(N^{j\sigma}\). Sum over the depths with the fixed cost of the divided differences and of the leaves of fewer than \(N\) intervals. This proves (GBC7) including the error estimate, with no claim of analyticity for \(p_h\) on its own.

## 5. The terminal comparison

Choose \(0<h_*<1/4\) fixed below. Put \(T_1=T_0(2+\log b_x)^4\), \(T_0\ge2\), and
\[
      l=1+\lceil\log_{T_1}(b_x/h_*)\rceil,\qquad
        h_0=\infty,\quad h_j=h_*T_1^{l-j}\quad(1\le j\le l).
\]
By (GBC4)–(GBC5) the hypotheses of (GBC7) hold with \(U=c K(1+\log T_1)\), \(e=c/\sqrt{T_1}\), including the first step as \(h_1\ge b_x\). Add \(A_0^R(1-p_\infty)=F A_0^{R-1}G_1\). Thus
\[
  A_0^R(1-p_{h_*})\quad\text{has bounds}\quad
        c_{h_*,T_0} K[\log(2b_x)]^\beta,\quad c l^\sigma/\sqrt{T_1}.
                                                                  \tag{GBC8}
\]
Indeed \(l=O_{h_*}(1+\log b_x)\) and \(\sigma<\beta\). The error tends uniformly to zero with \(T_0\) large after fixing \(h_*\). The power \(M R\) on \(C\) is at most \(c_{h_*}(1+\log(2+\log b_x))\).

Use \(\mathcal L_n=\prod_i L_n(v_i)\) as in R377 §5, of degree at most \(n b_x(2\log(20b_x)+1)\), with the factors \(1-v_i\). As proved there, for \(c_n=c_{h_*,n}\),
\[
      \sum_n|c_n|\,|1-\mathcal L_n|\le c\sqrt{h_*},
               \qquad \sum_n |c_n\mathcal L_n|\le1+\xi+c\sqrt{h_*}.
\]
Indeed on the prefix \(Y_n>\sqrt{h_*}\) use the prefix estimate of §2 and the uniform bound on the product. On the rest \(|1-\mathcal L_n|\le cY_n^{1/a}\).

Take \(L_*\) the ceiling of \(L+P+b_x(2\log(20b_x)+1)\). By (DAG1) with exponent \(\beta\), choose
\[
 \begin{gathered}
       q_n\in B^{L_* n}A,\qquad
       P_x B^{r_n}(1-q_n)=F Z_n,\qquad \|q_n\|\le s+\xi,\\
       \|Z_n\|\le c[\log(2b)+1+\log(1+D+T)]^\beta=:U_* .          \tag{GBC9}
 \end{gathered}
\]
For a zero of \(B\) of multiplicity \(v\) with preceding multiplicity \(u\) from \(P_x\), the ratio is \(L_* n v/(1+u+r_n v)\). At \(n=1\) it is \(L_*v/(1+u)\). At larger \(n\) it may exceed \(L_*v/(1+u)\) when \(u\) is arbitrarily large. Instead use \(L_* n v/(1+u+r_n v)\le L_*\), so the sum of the \(\alpha\)-powers costs at most \(D L_*^\alpha\). This is why the distinct count occurs in (GBC2). The parameter of (DAG1) is at most \(L_*(T+D^{1/\alpha})\). Choose \(q_n=0\) eventually as in R384, multiplying the exact column for \(B^n\) by \(P_x\).


Set \(Q_x'=\sum_n c_n q_n,\ Q_x=\sum_n c_n\mathcal L_n q_n\). Then \(Q_x\in J_x A\) since \(B^{L_* n}\) clears all powers of the angular polynomials, including the \(b_x\) denominators from their linear factors. We have
\[
       \|Q_x-Q_x'\|\le c\sqrt{h_*},\qquad
              \|Q_x\|\le(s+\xi)(1+\xi+c\sqrt{h_*}).
\]
Compare **before** inserting \(\mathcal L_n\), using
\[
 P_x A_0(p_{h_*}-Q_x')=\sum_n c_n
         \big(u_n P_x(1-q_n)-P_x q_n(A_0-u_n)\big).
\]
The lift is exact at cost \(c U_*\), by (GBC3),(GBC9), since \(Ln\ge Pn+r_n\) and \(L_*\ge L\). Multiply by \(A_0^{R-1}\), then combine with (GBC8) times \(P_x\). We obtain
\[
       P_x A_0^R(1-Q_x)=F X+P_x E,\qquad
       \|E\|\le c(l^\sigma/\sqrt{T_1}+\sqrt{h_*}).
\]
The column bound is \(c_{h_*,T_0}(K[\log(2b)]^\beta+U_*)\). In particular the additive error still contains \(P_x\).

Finally write \(P_x=F V+P_x A_0^R W\) by (DAG1), with \(\|W\|\le s+\xi\) and \(\|V\|\le c_{h_*} U_*\). Here the parameter costs at most \(M R T\), using only the critical-point sum. For constant \(C\) take \(V=0\). Multiply by \(1-Q_x\) to obtain
\[
      P_x(1-Q_x)=F V_x+P_x E_x,\quad
      V_x=V(1-Q_x)+W X,\quad E_x=W E.                           \tag{GBC10}
\]
This is why the critical cost enters additively. The column has the bound of (GBC2), and \(\|E_x\|\) can be made arbitrarily small with fixed parameters. For one axis divide by \(1-E_x\) to finish.

## 6. Joint comparison and scope

For both axes take (GBC10) in each orientation, multiply by the opposite preceding product and add with the second equation weighted by \(Q_z\). The resulting target is \(P_*(1-Q_z Q_w)\), and the error is \(P_* (E_z+Q_z E_w)\). Keep the two finite lists in the expressions for \(Q_z,Q_w\). For every pair \(n,k\) of their indices use (DAG1) jointly to get
\[
   P_* B_z^{r_n} B_w^{r_k}(1-q_{nk})=F X_{nk},\qquad
   q_{nk}\in B_z^{L_{*z}n}B_w^{L_{*w}k} A,\quad
   \|q_{nk}\|\le B_2^*+\xi,\quad \|X_{nk}\|\le c U_* .
\]
For \(q=q_{z,n},\ q'=q_{w,k}\) use
\[
         qq'-q_{nk}=qq'(1-q_{nk})-q_{nk}\big((1-q)+q(1-q')\big).
\]
Multiply by \(P_*\) and both angular weights \(c_n\mathcal L_n\) in the respective variables, with index \(k\) for \(w\). Apply the joint lift to the first term and (GBC9) separately to the others, retaining the unused opposite preceding product. On both axes \(L_* n\) clears the whole angular degree plus \(r_n\). The absolute sum of the products of weights is at most \((1+\xi+c\sqrt{h_*})^2\). Thus we may replace \(Q_z Q_w\) by the jointly weighted sum \(Q\in J A\) at additional column cost \(c U_*\), and
\[
        \|Q\|\le(B_2^*+\xi)(1+\xi+c\sqrt{h_*})^2 .
\]
Choose \(\xi\) with strict slack for this estimate at \(h_*=0\) and for §4. Then fix the angular parameters and (GBC3), choose \(h_*\) small, and last \(T_0\) large. The choice of \(\alpha\) in (DAG1) can use the same slack on both axes. As in the one-axis case the error coefficient \(\mathcal E=E_z+Q_z E_w\) can thus be made small enough to divide the column and residual by \(1-\mathcal E\), preserving the desired norm bound and the full divisor. All choices precede the data.

**Tests.** With \(B=U^N,\ P_x=U^{j-1},\ 1\le j\le N\), we have \(C=C_U U^{N-1}\) up to phase. Writing \(d_0=\deg U\), the distinct count is at most \(d_0\), and \(T^\alpha\le d_0(N/j)^\alpha+d_0-1\) by subadditivity. The matrix cost is at most \(c_\delta\log(2d_0)\) by R383 since every critical value belongs to zero or the \(N\)-th powers of critical values of \(U\). For \(U=x\) we get
\[
             \|G\|\le c_{\epsilon,\gamma}
                        [1+\log b+\log(N/j)]^\gamma
\]
with the same sharp residual bound, including both orientations with the maximum ratio. At fixed \(b\) and \(j/N\) bounded below this is uniform. At \(t_1=0,\ j=1\) even one growing power would require a new bound independent of \(N\) for unrestricted division. No such improvement follows from these estimates.
