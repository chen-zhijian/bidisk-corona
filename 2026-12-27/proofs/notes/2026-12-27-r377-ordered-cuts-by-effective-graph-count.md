# R377. Ordered cuts by effective graph count

27 December 2026, endpoint. Working proof. We obtain the monomial power exponent for any number of disk algebra graphs, with their full product as divisor. The construction starts with the moving weights and delayed comparison in [R375](2026-12-27-r375-a-logarithmic-power-budget-on-growing-unions-of-graphs.md). We divide the path of weights according to a decreasing sum over the graphs. On each part we use extra decay in the individual graph weights. The missing mass can be lifted directly by adjacent power transfers, with a bound depending on the change in the sum. We combine these parts by a modification of [R353 (EOC3)–(EOC7)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) that avoids the diagonal products of cuts.

## 1. Result and power transfers

Let \(A=A(\mathbb D^2)\). Fix \(m,\delta\) and use all algebra parents \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**, using Euclidean norms. Write \(s=S_z=S_w\). At \(s<1\) use uniform inversion. For \(s\ge1\) put
\[
              \gamma_0=1-\frac{2}{\pi}\arcsin(1/s).
\]
Fix \(\epsilon>0,\ \gamma>\gamma_0\). For every integer \(b\ge1\) and all disk algebra contractions \(t_1(z),\ldots,t_b(z)\) we have
\[
 \boxed{\quad
     1=FG+\left(\prod_{i=1}^b(w-t_i(z))\right)H,\qquad
        \|G\|_\infty\le C_{\epsilon,\gamma}[\log(2b)]^\gamma,
        \qquad \|1-FG\|_\infty\le s+\epsilon .
          \quad}                                                  \tag{ESG1}
\]
Both coefficients belong to the algebra. The constant may also depend on \(m,\delta\). There is no bound on \(H\), no separation requirement and no simplicity assumption on the factors. This sharpens the budget in (QUG1). We make no claim that the exponent is optimal.

Fix \(\gamma_0<\beta<\gamma\), and choose a sufficiently small \(\xi>0\) in terms of \(s,\epsilon\). In the angular arrays \(n,k\) are positive dyadic indices. Use (QUG2), a consequence of (EOC1), with \(r_1=0,\ r_n=n\) for \(n>1\). For any positive integer \(K\) we have
\[
   q_n\in w^{Kn}A,\qquad w^{r_n}(1-q_n)=F G_n,\qquad
   \|q_n\|\le s+\xi,\quad \|G_n\|\le C_{\xi,\beta}[1+\log(1+K)]^\beta .
                                                                    \tag{ESG2}
\]
A lift of \(p\) at column bound \(U\) and error \(e_0\) means \(p=F V+E\) in the algebra with \(\|V\|\le U,\ \|E\|\le e_0\). All unspecified function norms are uniform norms. As explained after (QUG2), each array can be taken zero in \(q_n\) eventually for each individual parent. All degree calculations below are after setting \(v_i=t_i(z)/w\) on the torus. A polynomial of total degree \(\le j\) in \(v\) gives an algebra function after multiplication by \(w^j\). The angular estimates before this substitution hold on the entire \(v\)-polydisk.

## 2. A continuous count and polynomial cuts

Use \(0<\alpha<1/4\) small, and write for \(x\ge1\)
\[
 d_i=|1-v_i|,\quad h_i=(1+x d_i)^{-\alpha},\quad
 u_i=\frac{x d_i}{1+x d_i},\quad
 Y=\sum_i h_i,\quad Z=\sum_i h_i u_i,\qquad
                     -\dot Y=\alpha Z ,
\]
where the dot means \(x\,d/dx\). Write \(Y_n=Y(n)\). Fix a nonnegative even Schwartz probability density \(\kappa\) on the line with Fourier transform supported in \([-1,1]\) for the convention \(\exp(itx)\) as in R375 §2. For a large integer \(P\) use
\[
 \begin{split}
   &\zeta=\exp(it/(Px)),\quad A_i=1+x(1-\zeta v_i),\quad A_*=1+x(1-\zeta),
       \quad a_i=A_i^{-\alpha},\quad S=\sum_i a_i,\\
   &f_i=a_i/S,\qquad C_h(x,t)=\frac{h}{h+S}\quad(0<h<\infty),
               \qquad C_\infty=1 .
 \end{split}                                                       \tag{ESG3}
\]
Here \(\zeta\) denotes the common phase in these formulas. All powers use the right half-plane branch. With \(\zeta\) replaced by a free scalar in the closed disk the functions are in the polydisk algebra in \(\zeta,v\), since the \(a_i\) are in a common sector of half-angle \(\pi\alpha/2\). For any such analytic formula \(B(x,t)\) let \([B]_n=\int B(n,t)\kappa(t)dt\). If the formula depends on \(v_i\) only via \(\zeta v_i\), besides any separate analytic dependence on \(\zeta\), then \([B]_n\) is a polynomial of total \(v\)-degree at most \(Pn\). Indeed approximate by polynomials in \(\zeta\) and the entries \(\zeta v_i\) before imposing the phase. Each power in \(v\) uses at least that much degree in the common phase, and the integral removes every frequency above \(Pn\).

Set \(C_{h,n}=[C_h]_n,\ c_{h,n}=\Delta C_{h,n}\), using \(\Delta L_1=L_1,\ \Delta L_n=L_n-L_{n/2}\) at larger indices. With \(\alpha\) sufficiently small and then \(P\) sufficiently large depending on \(\xi\) we have
\[
 \begin{split}
        &\sum_n |c_{h,n}|\le1+\xi,\\
        &\sum_{m\le n}|c_{h,m}|\le C\min(1,h/Y_n),\\
        &|1-C_{h,n}|+\sum_{m>n}|c_{h,m}|\le C\min(1,Y_n/h).
 \end{split}                                                       \tag{ESG4}
\]
At infinity use \(c_{\infty,1}=1,\ c_{\infty,n}=0\) otherwise.

Here are details of the estimates. Constants \(C_t\) are bounded by fixed polynomials in \(1+|t|\), independently of \(P\ge1\). As in R375 §3,
\[
 \begin{gathered}
    |A_i|\asymp_t 1+x d_i,\qquad |a_i|\asymp_t h_i,\qquad
                   |S|\asymp_t Y,\quad |h+S|\asymp_t h+Y,\\
   |A_i(x,t)-A_i(x,0)|\le |t|/P,\qquad
   |\dot A_i(x,t)-\dot A_i(x,0)|\le t^2/(2P^2 x).
 \end{gathered}
\]
The last bound follows from \(|1-\exp(iy)+iy\exp(iy)|\le y^2/2\) on the real line. The same comparability for \(A_i\) holds along the straight segment from \(A_i(x,0)\) to \(A_i(x,t)\), by real part at least one and the difference bound. Thus
\[
 \begin{split}
     &|\dot a_i|\le C_t h_i(u_i+1/x),\\
     &|a_i(x,t)-a_i(x,0)|\le C_t h_i/P,\qquad
       |\dot a_i(x,t)-\dot a_i(x,0)|\le (C_t/P) h_i(u_i+1/x).
 \end{split}
\]
For the last inequality subtract \(-\alpha A_i^{-1-\alpha}\dot A_i\) at the two arguments and use the segment bound on the power. Consequently
\[
  |\dot C_h|\le C_t\frac{h(Z+Y/x)}{(h+Y)^2},\qquad
  |\dot C_h(x,t)-\dot C_h(x,0)|
               \le \frac{C_t}{P}\frac{h(Z+Y/x)}{(h+Y)^2}.         \tag{ESG5}
\]
For the second inequality subtract the two fractions with numerators \(-h\dot S\), using the difference bound for \(S\) on their denominators. Integrate against \(dx/x\), using \(-\dot Y=\alpha Z\) for the first term and the monotonicity of \(Y\) on either side of the specified index for the second. On \([1,n]\) this costs \(O_\alpha(\min(1,h/Y_n))\), on \([n,\infty)\) it costs \(O_\alpha(\min(1,Y_n/h))\), apart from the displayed constants. The initial value of \(C_h\) and \(1-C_h(n,t)\) satisfy the respective bounds, and \(|C_h(1,t)-C_h(1,0)|\le C_t/P\) by subtraction. This proves the last two lines of (ESG4) and shows that replacing \(t=0\) by the smoothed formulas changes the array of increments in first norm by \(O_\alpha(1/P)\), including the initial value.

For the sharp first line consider \(t=0\). Each \(a_i\) has decreasing modulus and monotone argument starting from zero at \(x=0\), of magnitude at most \(\pi\alpha/2\). Thus \(J=\Re S\) decreases and
\[
            \int_{[x,\infty)} |d\Im S|\le C\alpha J(x).
\]
Indeed the changes of the modulus in the imaginary part are multiplied by \(O(\alpha)\), and the remaining contribution uses total angle variation \(O(\alpha)\). For \(g(x)=h/(h+J(x))^2\), increasing, this implies
\[
 \int_1^\infty g |d\Im S|\le C\alpha
         \left[g(1)J(1)+\int_1^\infty J\,dg\right]\le C'\alpha
\]
by writing \(g\) as its initial value plus its increments and integrating the explicit function of \(J\). Meanwhile \(|C_h(1,0)|+\int_1^\infty g(-dJ)\le1\). The derivative of \(C_h\) is bounded in modulus by \(g|dS|\) in differential notation. This proves the first line after the two choices indicated.

## 3. Ordered products and the lift on one interval

Fix \(K=2P+4\) in the first array (ESG2), and set
\[
                   p_h=\sum_n q_n c_{h,n}.
\]
These are finite analytic sums, with \(\|p_h\|\le(1+\xi)(s+\xi)\) and \(p_\infty=q_1\). For \(0<h<H\le\infty\) we have
\[
             p_h(1-p_H)=F U+E,\qquad
           \|U\|\le C,\quad \|E\|\le C\sqrt{h/H}.                \tag{ESG6}
\]
In the summand with \(q_n c_{h,n}\) expand
\[
    1-p_H=1-C_{H,n}+\sum_{m\le n}(1-q_m)c_{H,m}
                                      -\sum_{m>n} q_m c_{H,m}.
\]
Lift the middle sum with the column terms
\(q_n c_{h,n} c_{H,m} G_m/w^{r_m}\), analytic since \(Kn\ge P(n+m)+r_m\). The column bound follows from (ESG4). The remaining cost is bounded by \(C\sum_n|c_{h,n}|\min(1,Y_n/H)\). For finite \(H\), use the prefix estimate through the last index with \(Y_n\ge\sqrt{hH}\), and the total bound on the rest. Allow empty and infinite prefixes. At \(H=\infty\) the remaining terms vanish.

We next prove for any dyadic integer \(B\ge2\)
\[
 \begin{split}
       p_H-p_h&=F V+E,\qquad
       \|V\|\le C L[1+\log B]^\beta,\qquad \|E\|\le C L/B,\\
       L&=
       \begin{cases}
          1+\log(H/h),& H<\infty,\\
          1+\log^+(b/h),& H=\infty .
       \end{cases}
 \end{split}                                                       \tag{ESG7}
\]
All lifts and errors in (ESG6)–(ESG7) belong to the algebra. We verify analyticity of the retained columns. Errors estimated on the torus are differences of algebra functions.

Use \(D=C_H-C_h\) in (ESG3), and set
\[
       W_{i,n}=[D f_i A_*/A_i]_n,\qquad
           T_n=[D]_n-\sum_i W_{i,n}.
\]
All have degree at most \(Pn\). The extra factor \(A_*/A_i\) gives decay in \(n d_i\), and equals one at \(v_i=1\) even inside the smoothing integral. Its complement can be estimated by the decrease of \(Y\). Precisely,
\[
    \boxed{\quad \sum_n |T_n|
     +\sum_{i,n}|\Delta W_{i,n}|
     +\sum_{i,n} n d_i |W_{i,n}|\le C L .\quad}                 \tag{ESG8}
\]

To see this, let \(\psi(y)=\min(1,H/y,y/h)\), omitting \(H/y\) when \(H=\infty\). Then \(|D|\le C_t\psi(Y)\) and
\[
  \sum_i |\dot f_i|\le C_t(Z/Y+1/x),\qquad
  |A_*/A_i|\le C_t/(1+x d_i),\qquad
  |1-A_*/A_i|\le C_t u_i,\qquad
  \left|x\frac{d}{dx}(A_*/A_i)\right|\le C_t(u_i+1/x).
\]
Indeed differentiate the fractions using §2, with \(|A_*|\le1+|t|\) and \(|\dot A_*|\le t^2/(2P^2 x)\). The complement uses \(A_i-A_*=x\zeta(1-v_i)\). Now
\[
        \int_1^\infty\psi(Y)\frac{Z}{Y}\frac{dx}{x}
                  \le\alpha^{-1}\int_0^b \psi(y)\frac{dy}{y}
                  \le C_\alpha L .
\]
The same holds for the sum over dyadic \(x=n\), since \(h_i,u_i\) change by at most fixed factors on a doubling interval, allowing \(u_i=0\). This bounds the first and third sums of (ESG8) by the complement and decay estimates. For the middle sum use the uniformly bounded initial values in first norm, differentiate the three factors of \(D f_i A_*/A_i\), and integrate. The terms with \(\dot D\) cost a constant by (ESG5), and the others use the last integral and \(\int_1^\infty dx/x^2=1\). Integrate the polynomial bounds in \(t\) against \(\kappa\). In particular
\[
                \sum_{i,n} n d_i|\Delta W_{i,n}|\le C L         \tag{ESG9}
\]
by shifting the last sum in (ESG8) by one dyadic step.

Summation by parts gives
\[
      p_H-p_h=\sum_n(q_n-q_{2n})T_n
                            +\sum_{i,n}q_n\Delta W_{i,n}.
\]
The first sum lifts at cost \(C L\) by (ESG8), using the column
\[
           \sum_n T_n
        \left(\frac{q_n G_{2n}}{w^{r_{2n}}}
                     -\frac{q_{2n}G_n}{w^{r_n}}\right).
\]
The powers are sufficient by the choice of \(K\). For the second sum take disk algebra inverses \(U_i\) of \(F(z,t_i(z))\) with a uniform bound as in R375, and write \(D_i=1-FU_i\). Use the column \(\sum_{i,n} q_n\Delta W_{i,n} U_i\) at cost \(C L\), leaving \(\sum q_n\Delta W_{i,n}D_i\).

As in (QUG7), apply [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md) to the difference of \(-F U_i\) at \(w\) and \(t_i\). With arbitrary prescribed accuracy approximate each \(D_i\) by a finite sum \(\sum_k D_{ik}\), where
\[
         D_{ik}\in w^{r_k} A,\qquad
      |D_{ik}|\le C\min(kd_i,1/(kd_i)),\qquad
                      \sum_k|D_{ik}|\le C
\]
on the torus, with value zero at \(d_i=0\). Choose the accuracy at most \(1/B\), costing \(O(L/B)\) in error. Use (ESG2) at delay multiplier \((P+2)B\), writing \(a_k'\) for the masks and \(J_k\) for the columns.

First replace \(D_{ik}\) by \(D_{ik}a_k'\). Next for \(n\le Bk\) replace \(q_n\) by one. The two column contributions are
\[
     \sum_{i,n,k} q_n\Delta W_{i,n}(D_{ik}/w^{r_k})J_k,
       \qquad -\sum_{i,k,\ n\le Bk}
                D_{ik}a_k'\Delta W_{i,n}G_n/w^{r_n}.
\]
For the second, \((P+2)Bk\ge Pn+r_n\). Both sums are analytic and finite, allowing \(q_n=0\) even at a retained index of the second sum. Their combined norm is bounded by \(C L[1+\log B]^\beta\) by (ESG8) and the absolute sum over \(k\).

The remaining terms are
\[
        \sum_{i,k} D_{ik}a_k' W_{i,Bk}
         +\sum_{i,k,\ n>Bk}D_{ik}a_k' q_n\Delta W_{i,n}.
\]
For the first use \(|D_{ik}|\le C k d_i\), set \(n=Bk\) and apply the last sum of (ESG8). For the second use \(\sum_{k<n/B}|D_{ik}|\le C n d_i/B\) and (ESG9). Both cost \(O(L/B)\), which proves (ESG7). The estimates use the same \(B\) for every \(i\) and every row.

## 4. Combining the cuts without a diagonal hypothesis

Here is the needed version of the recursion, using new local indices. Suppose \(p_0,\ldots,p_l\in A\), \(\|p_i\|\le S_0\), where \(s<S_0<S\). For all **strict** pairs \(a<b\) suppose \(p_b(1-p_a)\) has a lift by \(F\) with column bound \(U\) and error \(e_0\). Suppose also every adjacent difference has a lift at those bounds. Then for any fixed
\[
               1-(2/\pi)\arcsin(1/S)<\sigma<1
\]
the difference \(p_0-p_l\) has a lift with column bound \(C l^\sigma U\) and error \(C l^\sigma e_0\). No comparison of the errors to any inverse norm is needed.

Use R353 (EOC4)–(EOC5) on a fixed number \(N\ge3\) of subintervals, with first-norm exponent \(1-2\lambda a(S)<\sigma\), where \(a(S)=(2/\pi)\arcsin(1/S)\) and \(0<\lambda<1/2\). For clarity, denote the selected endpoints in one application by \(x_0,\ldots,x_N\), with strictly increasing indices in the list. The original weights are
\[
      h_j=\exp\left(\lambda\sum_{k=1}^N
       \frac{f(x_{j-k})-f(x_{j+k-1})-2a(S)}{k}\right),
          \qquad 1\le j\le N,
\]
with constant extension at the two ends and the function \(f\) of R353 §3. We only need its holomorphy near \(|x|\le S_0\), \(|\Re f|\le1,\ f(1)=-f(0)=a(S)\) and (EOC5).

Replace the first and last weights by one. For \(1<j<N\) omit the term \(k=1\) in the exponent. This removes both indices \(j-1,j\), which are interior and occur only in that term. The first norm of the new weights \(g_j\) is bounded by \(2+C_\lambda' N^{1-2\lambda a(S)}\), since the exponential modification on interior terms is bounded in modulus by a fixed factor. Fix \(N\) large enough for this bound to be at most \(N^\sigma\).

At the ordered vertex \(x_i=1\) for \(i<j\) and zero otherwise, \(g_j=1\). Telescope \(1-g_j\) from that vertex, factoring out \(1-x_i\) for \(i<j-1\) and \(x_i\) for \(i>j\). All divided differences are bounded at fixed \(N,S,S_0,\lambda\) by integration on line segments. Multiplying by \(x_{j-1}-x_j\) gives only differences of **strict** ordered products, each with the stated lift and error. Thus the difference of the outer endpoints equals \(\sum_j g_j(x_{j-1}-x_j)\) up to a lift and an error of bounds \(C_N U,C_N e_0\).

Split every interval of length at least \(N\) into \(N\) nonempty parts of lengths differing by at most one. Stop below \(N\) and sum the adjacent lifts there. This avoids padding by repeated indices. At depth \(i\) the absolute sum of path weights is at most \(N^{i\sigma}\) pointwise, and the depth is at most \(\lceil\log_N l\rceil\). Summing the geometric series proves the claim, including the error estimate.

## 5. From the last cut to a product divisor

Fix a small \(h_*\in(0,1/4)\). We first construct a product divisor representative for \(p_{h_*}\) up to a lift and a small error, independently of the list used in §4. Take
\[
    J_n=\lceil 2n\log(20b)\rceil,\qquad r=1-1/(2n),\qquad
    L_n(v)=1-\frac{1-r}{1-r^{J_n}}\sum_{j=0}^{J_n-1} r^j v^j .
\]
Here \(J_n\) denotes a degree parameter only. As in R375 §2, \(L_n(1)=0\), \(\|L_n\|\le1+2r^{J_n}\le1+1/(10b)\), and
\(|1-L_n(v)|\le C/(n|1-v|)\). These follow by comparison to the infinite geometric series and by its finite sum formula. Thus \(\mathcal L_n=\prod_i L_n(v_i)\) and all partial products are uniformly bounded. If \(Y_n\le\sqrt{h_*}\), then each \(nd_i\ge1\) and
\[
          |1-\mathcal L_n|\le C\sum_i(nd_i)^{-1}
                             \le C Y_n^{1/\alpha}.
\]
Use \(1/(nd_i)\le2 h_i(n)^{1/\alpha}\). For the remaining prefix \(Y_n>\sqrt{h_*}\), the sum of \(|c_{h_*,n}|\) is \(O(\sqrt{h_*})\) by (ESG4).

Use (ESG2) once more with a positive integer \(K_*\) at least \(K+P+b(2\log(20b)+1)\) and at most this quantity plus one. Write \(q_n^*,G_n^*\) for these masks and columns, with the star just a label. Then
\[
          Q=\sum_n q_n^* c_{h_*,n}\mathcal L_n
               \ \in\ \left(\prod_i(w-t_i)\right)A .
\]
Indeed the degree is cleared by \(K_* n\), and removing the polynomial factors \(1-v_i\) reduces degree by \(b\), leaving enough powers also for the \(b\) denominators they produce. This argument works for repetitions. We have
\[
 \begin{split}
       \|Q\|&\le (s+\xi)(1+\xi)+C\sqrt{h_*},\\
       p_{h_*}-Q&=F V_*+E_*,\quad
          \|V_*\|\le C[\log(2b)]^\beta,\quad
                   \|E_*\|\le C\sqrt{h_*}.
 \end{split}                                                       \tag{ESG10}
\]
In fact omitting \(\mathcal L_n\) changes the sum by at most \(C\sqrt{h_*}\) by the preceding two ranges. For the weighted difference \(c_{h_*,n}(q_n-q_n^*)\) use the column \(c_{h_*,n}(q_n G_n^*-q_n^*G_n)/w^{r_n}\). This is analytic, with the sum bounded by (ESG4). The multiplier growing polynomially in \(b\) is paid for only here.

## 6. Parameter order and conclusion

First choose \(S_0,S\) sufficiently close to \(s\) from above and then \(\sigma\) in §4 with \(\sigma<\gamma\). Take \(\xi\) small so that \((s+\xi)(1+\xi)<S_0\) and is strictly below \(s+\epsilon\). Fix the smoothing and the first delay in §§2–3. Choose \(h_*\) sufficiently small in (ESG10), leaving strict slack for division at the end. These constants are all independent of \(b\).

Let \(T\) be the least dyadic integer at least \(T_0(2+\log b)^4\), with \(T_0\ge2\) large and fixed below. Set
\[
      l=1+\lceil\log_T(b/h_*)\rceil,\qquad
      a_j=h_* T^{l-j}\ (1\le j\le l),\qquad a_0=\infty .
\]
Thus \(a_1\ge b\), \(l=O_{h_*}(1+\log b)\). In the list \(p_{a_j}\), (ESG6) gives bounds \(C,C/\sqrt T\) for every strict ordered product. With \(B=T\), (ESG7) gives bounds \(C(1+\log T)^{1+\beta}, C(1+\log T)/T\) for all adjacent differences, including the first. By §4 the total lift and error for \(q_1-p_{h_*}\) have bounds
\[
       C l^\sigma(1+\log T)^{1+\beta},\qquad C l^\sigma/\sqrt T .
\]
The second is arbitrarily small uniformly in \(b\) by fixing \(T_0\) sufficiently large. The first is at most \(C_{\epsilon,\gamma}[\log(2b)]^\gamma\), since \(\sigma<\gamma\) and \(1+\log T=O_{T_0}(1+\log(2+\log b))\).

Add the lift of \(1-q_1\) and (ESG10). This yields \(1=F V+Q+E\) with the desired budget for \(V\) up to a constant. By the sequential choices above \(\|E\|<1\) and \(\|Q\|/(1-\|E\|)\le s+\epsilon\). Take \(G=V/(1-E)\), whose residual \(Q/(1-E)\) retains the product divisor. This proves (ESG1).

In particular at \(s=1\) the budget can have **any positive** logarithmic power. For a law with \(D_F(\nu)\le\lambda\) as in R375 §5, one can therefore meet the mean requirement of [R371 (CMR1)](2026-12-27-r371-common-mass-and-nearly-real-rank-on-arbitrary-laws.md) in the graph product ideal for any \(b\le\exp(\lambda^{-A_0})\), fixed \(A_0>0\), by choosing \(\gamma<1/A_0\) and then sufficiently small fixed slack. Indeed the residual has real mean at least \(1-C\lambda[\log(2b)]^\gamma\) and is divided by its upper norm bound \(1+\epsilon\).

## 7. Two orientations

The angular description of the last cut also quantifies [Graph products in both orientations (BOG2)](2026-12-26-graph-products-in-both-orientations.md). Use \(s\ge1,\ \gamma>\gamma_0\) and \(B_2\) from [R366 (DAG2)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md), namely \(B_2=1\) for \(s=1\) and \(B_2=s^2/\sqrt{1+t_0^2}<s^2\) for \(s>1\), with the fixed constant of R240 (MDG1). Let \(d,b\ge1\) and use independent disk algebra contractions \(f_i(w),t_j(z)\). Then
\[
 \begin{split}
  1-FG&=\left(\prod_{i=1}^d(z-f_i(w))
                     \prod_{j=1}^b(w-t_j(z))\right) H,\\
       \|1-FG\|&\le B_2+\epsilon,\qquad
       \|G\|\le C_{\epsilon,\gamma}[\log(2(b+d))]^\gamma .
 \end{split}                                                       \tag{ESG11}
\]

Apply the one-axis proof up to but excluding final division in each orientation. Thus \(1=F V_x+Q_x+E_x\) for \(x=z,w\) with arbitrarily small errors at the indicated budget. Write
\[
 Q_x=\sum_n L_{x,n} q_{x,n},\qquad L_{x,n}=c_{h_*,n}\mathcal L_n
\]
in its angular variables, using the terminal masks \(q_{x,n}\) and delay multipliers \(K_x\) from §5. By that proof,
\[
       \sum_n |L_{x,n}|\le1+\xi+C\sqrt{h_*},\qquad
               \deg_{\rm tot} L_{x,n}\le (K_x-1)n.
\]
For the first estimate use the same bounds on \(\sum |c_{h_*,n}||1-\mathcal L_n|\) as in (ESG10). Restrict to the finite lists in the two sums. For every pair take
\[
 z^{r_n}w^{r_k}(1-Q_{nk})=F X_{nk},\quad
 Q_{nk}\in z^{K_z n}w^{K_w k}A,\quad
 \|Q_{nk}\|\le B_2+\xi,\quad
 \|X_{nk}\|\le C[\log(2(b+d))]^\beta .
\]
This is (DAG2) since both \(K_z n/(r_n+1)\) and \(K_w k/(r_k+1)\) are at most \(\max(K_z,K_w)\).

In \(Q_z Q_w\) replace the product \(q_{z,n}q_{w,k}\) by \(Q_{nk}\). The difference lifts by using
\[
 q_{z,n}q_{w,k}(1-Q_{nk})
       -Q_{nk}\left[(1-q_{z,n})+q_{z,n}(1-q_{w,k})\right].
\]
Multiply by \(L_{z,n}L_{w,k}\) and substitute the delayed identities. The first product of masks supplies \(z^{r_n}w^{r_k}\) and all negative powers of the two angular polynomials. In the second term \(Q_{nk}\) alone supplies them. The coefficients \(f_i(w),t_j(z)\) of the negative powers are analytic in the other variable, so they do not increase either requirement. The absolute sums of the \(L\)'s bound the full column by \(C[\log(2(b+d))]^\beta\). The resulting sum with \(Q_{nk}\) has the full product divisor as in §5 and norm at most \((B_2+\xi)(1+\xi+C\sqrt{h_*})^2\).

Use \(1=F(V_z+Q_zV_w)+Q_zQ_w+E_z+Q_zE_w\), include the correction just proved, and divide by \(1-E_z-Q_zE_w\). Choose \(\xi\), then \(h_*\), then the two recursion tolerances small enough for the stated slack. This proves (ESG11).

Two checks on (ESG1) are the coincident constant graphs \(t_i=0\), which give the monomial delay \(w^b\), and the angular point \(v_i=1\) for all \(i\). At that point \(Y=b,\ T_n=0\) in §3, since \(A_i=A_*\) before integration. The terminal product vanishes and the prefix estimate makes \(p_{h_*}=O(h_*/b)\) at the same point. The argument never divides by a positive minimum angular distance.

The separated thresholds and omission of both neighboring entries in the weights avoid any assertion that the smoothed cuts are idempotent. The number of physical angular scales never enters the cost. The total graph count still does. At \(s>1\) a further test is whether the two-axis bound can be brought down to \(s+\epsilon\) by improving the monomial input at the same exponent. Neither uniform full inversion nor the strict endpoint is obtained.

## 8. Arbitrary root orders and an initial delay

The same count exponent works in the setting of [R378 (BRL1)](2026-12-27-r378-growing-root-lists-in-both-coordinates.md). Use \(p=1\) or \(2\) distinct axes \(u\) of the bidisk, with \(y\) the other coordinate relative to each one. For each take integers \(h_u,\ell_u\ge0,\ b_u\ge1,\ a_{ui}\ge1\), with disk algebra contractions \(t_{ui}(y)\). Write
\[
   P_0=\prod_u u^{h_u},\qquad
   g=\prod_u\left[u^{\ell_u}
                       \prod_{i=1}^{b_u}(u^{a_{ui}}-t_{ui}(y))\right],
   \qquad b=\sum_u b_u,\qquad
   \mathcal T=\max_u\frac{\ell_u+\max_i a_{ui}}{1+h_u}.
\]
For the same parameters as in §1 and \(B_1=s,\ B_2\) as in §7, there exist algebra functions with
\[
 \boxed{\begin{split}
   P_0(1-Q)&=F G,\quad Q\in gA,\quad \|Q\|\le B_p+\epsilon,\\
   \|G\|&\le C_{\epsilon,\gamma}
      \left\{[1+\log(1+\mathcal T)]^\gamma+[\log(2b)]^\gamma\right\}.
 \end{split}}                                                       \tag{ESG12}
\]

Here are the changes needed to implement §§2–7. Work first in one coordinate \(u\) and omit its subscript. Take \(D\) the least dyadic integer at least \(\max(2,h_u,\ell_u,\max_i a_i)\), \(D_i\) the least dyadic integer at least \(a_i\), and \(c_i=D/D_i\). Thus \(D/2<c_i a_i\le D\). In this section \(D\) denotes this integer, and the earlier cut difference is written \(C_H-C_h\). Use
\[
 \begin{split}
   v_i=t_i(y)/u^{a_i},\quad &d_i=c_i|1-v_i|,\quad
                 \zeta_i=\exp(it/(P x c_i)),\\
   A_i=1+x c_i(1-\zeta_i v_i),\quad
                 & A_{*,i}=1+x c_i(1-\zeta_i).
 \end{split}
\]
Use the individual numerator \(A_{*,i}\) in \(W_{i,n}\). Now \(|A_i-A_{*,i}|=x d_i\), and the derivative comparison for \(\dot A_i\) has upper bound \(t^2/(2P^2 x c_i)\). All the estimates of §§2–3 for \(Y\), the smoothed cuts and (ESG8)–(ESG9) follow with the same constants. They require only \(d_i\ge0\), with no upper bound. For the degree assertion approximate by polynomials in the separate variables \(\zeta_i,\zeta_i v_i\). The averaging leaves only monomials of weighted \(v\)-degree \(\sum j_i/c_i\le Pn\) since all frequencies are nonnegative. Thus the negative powers in the axis variable require at most \(DPn\) powers to clear.

Set \(r_n=Dn/2\) for every \(n\), including \(1\), and use masks in \(u^{DKn}A\) by (EOC1), with ratio at most \(2K\). As in §1 the first array can vanish eventually. For the second delay in §3 use \(u^{D(P+2)Bk}A\). All power comparisons of §3 for the two arrays still hold. In particular (ESG6) is unchanged. In (ESG7) lift
\[
                         u^{2D}(p_H-p_h)
\]
at the same bounds. For the \(T_n\) terms multiply their original lifts by \(u^{2D}\). For the \(\Delta W_{i,n}\) terms replace the disk inverses by
\[
    u^{2D}=F U'_i+D'_i,\qquad
    D'_i=u^{2D-a_i}\big[H_i(y,u,t_i(y))-H_i(y,u,u^{a_i})\big].
\]
Here \(U'_i,H_i\) are uniformly bounded in the bidisk and tridisk algebras respectively, by [R174 (RG2)](2026-12-26-sharp-delayed-division-on-root-graphs.md) using [021, Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) and multiplying its scalar identity by \(u^{2D-a_i}\). As in (BRL5), group the angular decomposition of the last difference through \(c_i\) at \(k=1\), and at scale \(c_i k\) for \(k\ge2\). This gives arbitrarily close finite approximations by \(D_{ik}\in u^{r_k}A\), since the first group has \(2D-a_i\) powers and later groups have at least \(a_i c_i k\) powers. At \(k=1\) the bound is \(C\min(1,d_i)\) by geometric summation, at \(k\ge2\) it is \(C\min(kd_i,(kd_i)^{-1})\) with value zero at \(d_i=0\). Thus \(\sum_k |D_{ik}|\le C\) and \(|D_{ik}|\le C k d_i\), exactly what the remaining lift and error estimates of §3 use. In §4 multiply all strict pair corrections by \(u^{2D}\) and use the weighted adjacent lifts at the leaves. The bounds are unchanged. The initial difference \(u^{2D}(1-q_1)\) lifts by \(u^{2D-r_1}G_1\).

In §5 use \(\prod_i L_{nc_i}(v_i)\) with list size \(b_u\). The factor estimate becomes \(C/(n d_i)\), and the product has weighted degree at most \(n b_u(2\log(20b_u)+1)\). Use terminal masks in \(u^{D K_* n+\ell_u}A\), with \(K_*\) as before for this list. The ratio is at most \(2K_*+2\). Multiplying the terminal comparison by \(u^{2D}\) gives
\[
                     u^{2D}(1-Q_u)=F V_u+E_u .
\]
The same absolute sum bound on angular coefficients holds as in §7. Clearing each \(1-v_i\) separately leaves divisibility by all root factors, since in the weighted degree each such factor consumes \(1/c_i\), with \(D/c_i\ge a_i\). The extra \(\ell_u\) powers are retained.

Restore axis subscripts and put \(P_*=\prod_u u^{2D_u}\). Combine the single-axis identities by \(1-Q_z Q_w=(1-Q_z)+Q_z(1-Q_w)\) when \(p=2\). Use the simultaneous replacement of §7 with exponents \(D_u K_{*,u} n+\ell_u\) and lower powers \(r_{u,n}\). The spare \(D_u n\) powers beyond the angular degree suffice for the replacement lifts in either variable. Multiply the lift by \(P_*\). Thus in both cases
\[
       P_*(1-Q_0)=F V+E,\qquad Q_0\in gA,\quad
          \|Q_0\|\le B_p+\epsilon/2,
          \quad\|V\|\le C[\log(2b)]^\gamma ,
\]
with arbitrarily small fixed error by the earlier parameter choices.

Finally use the transfer and doubled powers of R378 §5. By (DAG2) or its one-axis version, at fixed slack take \(P_0=F X+P_* H\) with \(H\) uniformly bounded and \(\|X\|\le C[1+\log(1+\mathcal T)]^\beta\), since \((2D_u-h_u)/(1+h_u)\le C(1+\mathcal T)\). Similarly take \(P_0=F Z+P_0^2 L\) with uniformly bounded \(Z,L\), omitting axes with exponent zero and using \(Z=0,L=1\) if \(P_0=1\). Write \(R=1-Q_0,\ V'=X R+H V,\ E'=H E\). Then \(P_0 R=F V'+E'\), and
\[
              P_0(1-L E')=F[Z R+P_0 L V']+P_0 Q_0 .
\]
The two fixed slack transfers have uniform scalar bounds known before choosing the small error. Divide by \(1-L E'\) to get (ESG12). No power of \(P_0\) was cancelled from the column identity.
