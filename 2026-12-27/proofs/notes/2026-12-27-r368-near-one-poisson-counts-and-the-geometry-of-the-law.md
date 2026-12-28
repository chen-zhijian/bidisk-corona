# R368. Near-one Poisson counts and the geometry of the law

27 December 2026, endpoint. Working proof. We give upper bounds for the operator in [R367](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md) on arbitrary torus laws. For thresholds tending to one, a counting argument with intersecting rectangles gives three logarithms in the denominator. A construction with analytic functions on a finite set of centers comes within one logarithm. At each fixed threshold the order in the two widths is sharp even for a single measurable graph with both marginals Haar. The stronger conclusion about the mass of all restrictions of a norming law uses [R369 (DNP2)](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md).

## 1. Statements

Use normalized angles and Haar measure \(m_2\) on \(\mathbb T^2\), and write \(d\) for circle distance, at most \(1/2\). For \(0<r,s<1\) set \(u=1-r,\ v=1-s\). Given a probability \(\sigma\) on the torus, put
\[
 P_x=P_{r\zeta}\otimes P_{s\xi}=p_x\,dm_2
 \quad(x=(\zeta,\xi)),\qquad
 \mu=\int P_x\,d\sigma(x)=\rho\,dm_2 .
\]
For \(X\) the closure of the bidisk algebra in \(L^2(\mu)\), let \(J=P_X|_{\overline X}\), where the bar means conjugate functions. Write \(n_J(b)\) for its singular count at or above \(b\). The first two bounds are unconditional, with absolute constants. Put \(L_e=\log(1/e)\) for a sufficiently small \(e>0\).

* At all thresholds \(0<b<1\), \(n_J(b)\le 4/(b^2uv)\). This can be replaced by \(C b^{-2}\) times the number of rectangles of side lengths \(u,v\) that cover the support. For each fixed \(b\), order \(1/(uv)\) occurs for arbitrarily small widths, including on the graph of a Haar-preserving measurable bijection.
* If \(0<u,v\le e\), then
\[
   \boxed{\qquad
     \frac{c e}{uv L_e^4}
       \ \le\ \sup_\sigma n_J(1-e)
       \le\ \frac{C e}{uv L_e^3} .\qquad}                       \tag{PNC1}
\]
  The lower bound uses finite support. The remaining logarithm is open here.
* For every fixed \(\gamma,\tau,\eta>0\), with \(\tau,\eta<1/4\), assume \(S_z(m,\delta)\le1\) and use a closed-bidisk parent \(F\) with \(\delta\le |F|\le1\) throughout. Suppose \(f(z,w)=F(rz,sw)\) and
\[
          \left|\int fG\,d\sigma\right|\le\lambda\int |G|\,d\sigma
                    \quad(G\in A(\mathbb D^2)^m).                \tag{PNC2}
\]
  For sufficiently small \(\lambda>0\) there is a common set \(\Omega_0\) of \(\sigma\)-mass at least \(1-\tau\) such that **every Borel restriction** satisfies
\[
     \sigma(\Omega\cap\Omega_0)
             \le 8 D^{-1}\mathcal C_\eta(\Omega),\qquad
             D=\exp(c\lambda^{-1/\gamma}).                       \tag{PNC3}
\]
  Here \(\mathcal C_\eta(\Omega)\) is the maximum number of centers \(x_i\in\Omega\) admitting disjoint Borel sets \(D_i\) with \(P_{x_i}(D_i)\ge1-\eta\). Constants defining \(D\) and the smallness threshold may depend on \(m,\delta,\gamma,\tau,\eta\), independently of both widths. Sections 2–4 bound this quantity by the area of suitable enlargements and give a further restriction on information density. In particular the large count cannot be explained solely by unusual centers on a set of vanishing original mass.

All near-one statements about \(\sigma\) without (PNC2) concern the indicated geometric or spectral quantities. The examples below need not norm any difficult row.

## 2. Detecting disjoint sets and retaining mass

Put \(Eh(x)=\int h\,dP_x\) on \(X\), the extension of evaluation at \((r\zeta,s\xi)\). It is contractive to \(L^2(\sigma)\). The product identity \(\int gh\,d\mu=\int Eg\,Eh\,d\sigma\) follows by approximation, so \(J\bar h=E^*\overline{Eh}\). For any orthonormal family \(h_1,\ldots,h_n\) whose conjugates belong to a singular subspace at threshold \(b\), take \(H=(h_i)\) a column, \(G=EH\), and
\[
     R(x)=|G(x)|^2,\quad W(x)=\int |H(y)-G(x)|^2\,dP_x(y),
     \quad \mathcal L(x)=\int p_x(y)^2/\rho(y)\,dm_2(y).
\]
Use Borel versions throughout. Then
\[
 \left\|\int GG^*\,d\sigma\right\|\le1,\qquad
 \int R\,d\sigma\ge b^2n,\qquad \int W\,d\sigma\le(1-b^2)n,\qquad
 R(x)\le\mathcal L(x).
\]
The first three follow by contraction and conditional variance. The last is Bessel's inequality for \(p_x/\rho\) in \(L^2(\mu)\). In particular
\[
       \int_\Omega\mathcal L\,d\sigma
               \le\int \sup_{x\in\Omega} p_x(y)\,dm_2(y).        \tag{PNC4}
\]
This is at most \(4/(uv)\), and at most a constant times any covering count as stated in §1. Indeed, writing
\[
       A_x(y)=1+d(y_1,\zeta)/u,\quad B_x(y)=1+d(y_2,\xi)/v,
       \quad T_x(y)=A_x(y)B_x(y),
\]
the Poisson formula gives \(p_x(y)\asymp 1/(uvT_x(y)^2)\), uniformly even when one radius is small. Moving the center within one covering rectangle changes these two factors by at most a constant ratio.

Call \(x\) good if \(R(x)>0\) and \(100W(x)\le\eta R(x)\). Then
\[
 D_x=\{y: |H(y)-G(x)|\le |G(x)|/10\}
                \quad\text{satisfies}\quad P_x(D_x)\ge1-\eta .
\]
Among the good points in \(\Omega\), choose a maximal set with directions \(G(x)/|G(x)|\) separated by Euclidean distance at least one. This is finite by compactness. Its \(D_x\)'s are disjoint since membership puts the unit direction of \(H(y)\) within \(1/5\) of the given direction. All good directions in \(\Omega\) are within distance one of a selected unit vector \(a\), so \(|a^*G|\ge |G|/2\) there for at least one such \(a\). Integrating and using the covariance estimate yields
\[
    \big(b^2-100(1-b^2)/\eta\big)n
       \le 4\mathcal C_\eta(\Omega)
               +\int_{\Omega^c}\mathcal L\,d\sigma.             \tag{PNC5}
\]
The discarded points cost at most \(100\int W/\eta\) in \(R\,d\sigma\). Take \(\eta=1000e,\ b=1-e\) for small \(e\), and in particular \(\Omega=\mathbb T^2\).

For (PNC2), apply R369 (DNP2) to the image law of \(\sigma\) under \((\zeta,\xi)\mapsto(r\zeta,s\xi)\). Its relative first-norm hypothesis follows by using \(G(r\,\cdot,s\,\cdot)\) in (PNC2). Use the polynomial column \(B\) there in place of \(H\), restricted to the torus, with accuracy \(\epsilon\le\tau\eta/500\). Now \(|H|\le1,\ R\le1,\ \int(1-R)\le\epsilon,\ \int W\le\epsilon\), and the covariance norm is at most \(1/D\). Retain the good points with \(R\ge1/2\), losing at most \(2\epsilon+200\epsilon/\eta\) in probability. This is the common set \(\Omega_0\) of (PNC3). Repeating the maximal selection in each restriction proves (PNC3). The sets before selection obey the stronger pointwise statement
\[
      \int_{\Omega_0} 1_{D_x}(y)\,d\sigma(x)\le 8/D
                                     \qquad\text{for every }y. \tag{PNC6}
\]
Indeed use the single test direction \(H(y)/|H(y)|\) in the covariance estimate, with empty membership if \(H(y)=0\).

**Weaker hypothesis and both marginal estimates.** Using [R373 (FLP2)](2026-12-27-r373-factoring-every-target-through-linear-constraints.md), one may replace the right side of (PNC2) by \(\lambda\|G\|_\infty\). In addition, for any prescribed probability \(\pi\) on the output torus, the same conclusions hold with the extra requirement
\[
                    \pi(D_x)\le 8/D\qquad(x\in\Omega_0).
\]
The sets may depend on that choice of \(\pi\). Indeed take \(L=1+\epsilon/4\) and the reference probability in (FLP2) equal to the average of the radial image of \(\sigma\) and \(\pi\). Use \(n=\lceil\exp(c_0\lambda^{-1/\gamma})\rceil\), with \(c_0\) small enough and then \(\lambda\) small enough that \(\lambda C[1+\log(1+n)]^\gamma\le\epsilon/4\). Divide the resulting column by \(\sqrt L\) to obtain \(H\). Testing (FLP2) at the radial image gives \(\Re\int G^{\mathsf T}G\,d\sigma\ge (1-\epsilon/4)/L\ge1-\epsilon\) for \(G=EH\), and both the covariance of \(G\) under \(\sigma\) and of \(H\) under \(\pi\) have norm at most \(2/n\le 1/D\) after reducing the exponent. For fixed \(x\in\Omega_0\), the component of \(H(y)\) along \(G(x)/|G(x)|\) has modulus at least \(0.9/\sqrt2\) on \(D_x\), proving the added estimate.

## 3. Restrictions on mass and area

Under the joint law \(d\mathbb P=d\sigma(x)dP_x(y)\), the event \(\{x\in\Omega_0,\ y\in D_x\}\) has probability at least \((1-\tau)(1-\eta)\). By (PNC6) it has probability at most \(8/D\) under \(\sigma\otimes\pi\) for **any** probability \(\pi\) on the torus. In particular
\[
     \mathbb P\{p_x(y)/\rho(y)<aD\}\le\tau+\eta+8a
                                   \qquad (a>0).               \tag{PNC7}
\]
Thus \(\mu\{\rho>4/(auvD)\}\le\tau+\eta+8a\). There is also the entropy constraint
\[
   \log\frac1{(1-r^2)(1-s^2)}-\int\rho\log\rho\,dm_2
         \ge (1-\tau)(1-\eta)\log(D/8)-\log 2.
\]
The left side is the expectation of \(\log(p_x/\rho)\) in the joint law. In one variable, Poisson averaging of \(\log|1-r\bar\zeta z|\) gives \(\log(1-r^2)\), proving the formula. Jensen on the event and its complement relative to \(\sigma\otimes\mu\) gives the binary entropy lower bound, using \(D>8\).

Here are area bounds that also work with very different widths. For \(J_0\ge0\) integral, \(T=2^{J_0}\), take any nonempty \(I\subset\{0,\ldots,J_0\}\) for which \(2^j u,2^{J_0-j}v\le1\) for each \(j\in I\). Write \(\mathcal H\) for the union of the annular rectangles about \((1,1)\) on which the two distances lie respectively in
\[
        (2^ju/4,2^ju/2],\qquad
        (2^{J_0-j}v/4,2^{J_0-j}v/2].
\]
These rectangles are disjoint and each has area \(uvT/4\). On \(x\mathcal H\), \(p_x\ge c/(uvT^2)\). Thus if \(\eta T\le c'|I|\) with \(c'\) small enough, every successful \(D_x\) occupies at least \(|I|uvT/8\) of this translated area. Consequently
\[
    \mathcal C_\eta(\Omega)\le
          \frac{8\,m_2^*(\Omega\mathcal H)}{|I|uvT}.              \tag{PNC8}
\]
Here \(m_2^*\) is outer measure and products of sets denote pointwise group products. For example take \(I=\{J_0\}\) and \(T\) of order \(\min(1/u,1/\eta)\) for small \(\eta\). By (PNC5) the global upper bound for \(n_J(1-e)\) is then \(C(1+e/u)/v\). The opposite choice gives \(C(1+e/v)/u\).

## 4. Intersections in three independent ranges of scales

For small \(\eta\), put \(M=1/\eta\) and assume \(u,v\le1/M\). Define
\[
 \begin{split}
    \mathcal I&=\mathbb Z\cap[0.64\log_2 M,0.72\log_2 M],\\
    \mathcal K&=\mathbb Z\cap[0.78\log_2 M,0.82\log_2 M].
 \end{split}
\]
For \(a,b\in\mathcal I\) let \(R_{ab}\) be the rectangle about \((1,1)\) of coordinate distances at most \(2^a u,2^b v\). For every nonempty \(\Omega\),
\[
     \mathcal C_\eta(\Omega)
        \le \frac{C\eta}{uv\log^3(1/\eta)}
              \left(\frac1{|\mathcal I|^2}\sum_{a,b\in\mathcal I}
                         \frac1{m_2^*(\Omega R_{ab})}\right)^{-1}.    \tag{PNC9}
\]
Taking \(\eta=1000e\) in (PNC5) proves the upper half of (PNC1). For (PNC3) with fixed \(\eta\) the area bounds apply with the indicated width conditions. One may impose \(u,v\le\eta\) automatically at small enough \(\lambda\) in (PNC2). Indeed [R323 (MB1)](2026-12-27-r323-sharp-residuals-for-moving-blaschke-products.md) with \(I=z^k\) gives \(1=FG+z^k H\), \(\|H\|_\infty\le2\) and bounded \(\|G\|_\infty\) for fixed \(k\). If \(u\ge\eta\), choose \(2(1-\eta)^k\le1/2\) and test the dilated identity in (PNC2). The other coordinate is identical.

To prove (PNC9), let \(n\ge1\) centers \(x_i\) in \(\Omega\) have disjoint successful sets \(D_i\). Write \(A_i,B_i,T_i,p_i\) for their functions in §2. The separation
\[
                         T_i(x_j)\ge c M\qquad(i\ne j)           \tag{PNC10}
\]
follows from \(\int\min(p_i,p_j)\le2\eta\). Indeed the rectangle about \(x_i\) of radii \(u A_i(x_j)/8,\ v B_i(x_j)/8\) has area comparable to \(uvT_i(x_j)\) and both densities there are at least \(c/(uvT_i(x_j)^2)\).

At any fixed \(y\), only boundedly many indices have \(T_i(y)\le C_0 M^{0.82}\), with fixed \(C_0\). Order them by increasing \(A_i(y)\). For any two in this order the triangle inequality gives
\[
        T_i(x_j)\le 4 C_0 M^{0.82} A_j(y)/A_i(y).
\]
So consecutive ratios are at least \(c_{C_0}M^{0.18}\) by (PNC10), and \(1\le A_i(y)\le C_0 M^{0.82}\). This gives a bound independent of \(M\).

At each \(a,b\), partition into equal grid cells along each axis with side lengths between \(1/2\) and one times \(2^a u,2^b v\), respectively. Let \(q_{ab}\) count occupied cells. By containment of their union in \(\Omega R_{ab}\),
\[
         q_{ab}\le 4\,m_2^*(\Omega R_{ab})/(uv2^{a+b}).
\]
At least \(n^2/q_{ab}-n\) ordered pairs of distinct centers share a cell. For such a pair and \(h\in\mathcal K\) write \(t=2^h\). Form a rectangle of outputs whose first distance to \(x_i\) is in
\[
    (u t2^{-b}/4,u t2^{-b}/2]
\]
and whose second distance to \(x_j\) is in \((v t2^{-a}/4,v t2^{-a}/2]\). Its area is \(uvt^2 2^{-a-b}/4\). On this rectangle \(T_i(y),T_j(y)\le C_0 t\) by the common cell bounds and \(2^a,2^b\le t\le2^{a+b}\). Charge weight \(1/(uvt^2)\) per unit area there.

The sum of all charges at \(y\) is bounded by
\[
                    C\sum_i p_i(y)1_{D_i^c}(y).
\]
Indeed each pair has at least one failed index. Only boundedly many indices are involved, by the multiplicity bound above. For fixed \(i,j,h\), the two dyadic distance conditions identify at most one \(a,b\). For each failed index \(i\) the possible \(t\)'s are dyadic and at least \(T_i(y)/C_0\), so their weights sum to at most \(C p_i(y)\). This proves the assertion without counting an error once for every scale. Integrating the charges gives
\[
    C n\eta\ge c\sum_{a,b,h} 2^{-a-b}(n^2/q_{ab}-n).
\]
The sum of all subtracted terms is \(O(n\log^3 M\,M^{-1.28})=o(n\eta)\). Use the bound on \(q_{ab}\) to obtain (PNC9).

**Check on the geometric estimate.** For the whole torus the order of (PNC9) is sharp for \(\mathcal C_\eta\). Choose \(n=\lfloor c\eta/(uv\log^3 M)\rfloor\) independent uniform centers. Assign an output to a center minimizing \(T_i(y)\), breaking ties by index. Conditional on the transmitted center and its output of score \(t\), the probability of any competing center scoring as well is at most
\[
              \min(1,C n uv\,t\log(2t)).
\]
Indeed the region of score at most \(t\) has area at most \(Cuv\int_1^t (t/A)\,dA\), by the two distance variables. Under \(P_i\) the density in \(A,B\ge1\) is at most \(C A^{-2}B^{-2}\), so the score has density bounded by \(C\log(2t)/t^2\). Splitting at \(t=(nuv)^{-1}\), the expected error is at most \(C n uv \log^3(2/(nuv))\le\eta/4\) for small fixed \(c\) and sufficiently large \(M\). The integer part is harmless since \(u,v\le1/M\). Retain at least half the centers with errors at most \(\eta\) in a realization with small average error. This check only concerns disjoint Borel sets. Analytic synthesis requires more work.

## 5. Analytic lower construction

Here \(M\) is a fresh large parameter, \(L=\lceil\log M\rceil\), and \(u,v\) satisfy \(Lu,Lv<1/4\). We use
\[
     n=\lfloor 1/(Muv)\rfloor,\quad n\ge 2,\qquad
     T\ \text{dyadic},\quad c_1 M/(2L^3)\le T\le c_1 M/L^3,
\]
where \(c_1>0\) will be small and absolute. We will obtain at least \(c n\) centers and analytic algebra functions \(f_i\) for which, on the retained set \(\mathcal S\),
\[
      \sum_{j\in\mathcal S}\int |f_i(y)-1_{i=j}|^2\,dP_{x_j}(y)
                         \le C L^4/M\qquad(i\in\mathcal S).       \tag{PNC11}
\]
In this section \(a,b\) themselves are dyadic numbers starting at one. All functions used for a given \(i\) will be centered by rotating \(x_i\) to \((1,1)\), with the other centers rotated along with it.

### 5.1. Analytic functions at several widths

On the first axis define
\[
   k_a(z)=\left(1+\frac{1-z}{Lau}\right)^{-L}
               \quad(au<1),\qquad k_a=1\quad(au\ge1),
   \qquad K_a=1-(1-k_a)^2 .
\]
Let \(g_1=K_1,\ g_a=K_a-K_{a/2}\) for \(a>1\). Write \(H_b,h_b\) for the corresponding functions in the other variable with width \(v\). Until §5.4 write \(A=1+d(z,1)/u,\ B=1+d(w,1)/v\), and \(A_j,B_j\) for these variables at \(x_j\). Denote the two marginals of \(P_{x_j}\) by \(P_j^z,P_j^w\).

For \(a\le T\) set
\[
 q_a(z)=\min(1,A/a,La/A),\qquad G_a(z)=|g_a(z)|^2/q_a(z).
\]
Use \(q'_b,H'_b\) for the corresponding weight and quotient of \(|h_b|^2\). We have \(\sum_a q_a\le C\log(2L)\) by geometric summation outside the range \(a\le A\le La\). Fix \(S=C_0 L\) with \(C_0\) a sufficiently large absolute constant. The needed bounds are
\[
 \begin{split}
    |1-K_a|&\le C\min(1,A^2/a^2),\\
    G_a &\le C\min(A^2/a^2,\psi_a(A)^2),\quad \int G_a\,dm\le C \sqrt L au,\\
    G_a\,dP_i^z/dm&\le C/(a^2u),\quad \int G_a\,dP_i^z\le C/a,\\
    \int G_a\,dP_j^z&\le C \sqrt L a/A_j^2\qquad(A_j>S a).
 \end{split}                                                       \tag{PNC12}
\]
Here \(\psi_a(A)=(1+A/(\sqrt L a))^{-3}\). Indeed the reciprocal inside the power in \(k_a\) has norm at most one and differs from one by at most \(C d(z,1)/(Lau)\). Taking its \(L\)-th power and then squaring the difference gives the first estimate, which also bounds \(|g_a|\) by \(C\min(1,A^2/a^2)\), including \(a=1\). For \(A>2a\), a constant \(k_a\) is impossible and the squared denominator inside the power is at least \(1+c A^2/(La)^2\). Thus
\[
     |k_a|\le (1+c A^2/(La)^2)^{-L/2}
                \le C(1+A/(\sqrt L a))^{-6},
\]
by keeping the constant and sixth binomial terms before taking the inverse square root. The same decay applies to \(g_a\), proving the second line even after division by \(q_a\). For \(A\ge C_2 La\), we also have
\[
                    |g_a|\le C(C_2 La/A)^L
\]
after enlarging \(C_2\). The third line follows from \(dP_i^z/dm\le C/(u A^2)\) and integration in \(A\). For the last line, on \(A\le A_j/2\) use \(dP_j^z/dm\le C/(u A_j^2)\) with the Haar integral bound. On \(A>A_j/2\) the exponential tail gives \(G_a\le C \sqrt L a/A_j^2\). In fact \(A_j/(La)\ge C_0\), and the exponential power absorbs \((La)^2\le M^4\) by choosing \(C_0\) sufficiently large. The same bounds hold in the other axis.

Consider the unmodified sum \(f_i^0=\sum_{ab\le T}g_a h_b\). The error at its own center satisfies
\[
       \int|1-f_i^0|^2\,dP_{x_i}\le C\log(2T)/T .                \tag{PNC13}
\]
Indeed write the error as \(1-K_T+\sum_{a\le T}g_a(1-H_{T/a})\). Under \(P_i^z\), the first absolute moments of \(|g_a|\) and \(|1-K_a|\) are at most \(C/a\), by the quadratic bound and \(A^{-2}\) decay. All factors are bounded. For the cross term with \(a,c\le T\), the two coordinate integrals of absolute products therefore give at most
\[
                       C\,\frac{\min(a,c)}{T\max(a,c)}.
\]
Sum this geometric bound over pairs, and use the first absolute moment for the bounded term \(1-K_T\).

### 5.2. Suppressing the response at competing centers

Choose all \(n\) original centers independently with Haar distribution. Conditional on \(x_i\), each remaining pair \((A_j,B_j)\) has density at most \(4uv\) on \([1,\infty)^2\). Call \(i\) isolated if for no \(ab\le T\) does any \(j\ne i\) satisfy both \(A_j\le S a,\ B_j\le S b\). Its failure probability is at most
\[
 C M^{-1} S^2\sum_{ab\le T}ab
        \le C M^{-1} L^2 T\log(2T)\le 1/8                       \tag{PNC14}
\]
for \(c_1\) small enough.

For each \(ab\le T\) with \(g_a h_b\) nonzero, form the following analytic multipliers, even if \(i\) is not isolated. For \(A_j\le S a,\ B_j>S b,\ j\ne i\), put \(\ell_j=L^{1/4}ab\psi_a(A_j)/B_j\). If \(\ell_j\ge1\), use the factor, with \(x_j=(\zeta_j,\xi_j)\) in the rotated coordinates,
\[
      N_j(z)=(1-\ell_j u/2)
                \frac{1-\bar\zeta_j z}{1-(1-\ell_j u)\bar\zeta_j z}.
\]
Put \(N_{ab}\) equal to the product of these factors, using one for an empty product. Define \(N'_{ab}\) in \(w\) by interchanging the axes, so it uses \(B_j\le S b,\ A_j>S a\). We have \(\ell_j u\le L^{1/4}a u/S<1/2\) since nonzero \(g_a\) implies \(au<2\). The factors are contractive by the circle modulus formula, with \(N_j(0)=1-\ell_j u/2\). Consequently
\[
 \int |1-N_{ab}|^2\,dm\le 2(1-N_{ab}(0))\le u\sum_j\ell_j,
 \qquad
 \int |N_{ab}|^2\,dP_j^z\le C\min(1,1/\ell_j),                  \tag{PNC15}
\]
where the sum uses included factors and the last inequality applies to every \(j\) in the indicated near-first, far-second range. For \(\ell_j\ge1\), the single factor there is bounded by \(C\min(1,d(z,\zeta_j)/(\ell_j u))\). Integration against \(P_j^z\) gives squared mass at most \(C/\ell_j\). For \(\ell_j<1\) use contractivity.

Use the analytic function
\[
                 f_i=\sum_{ab\le T}g_a h_b N_{ab}N'_{ab}.
\]
Zero terms can be dropped. The next estimates concern squared errors, first for each individual term with the two weights divided out. At its own center, (PNC12), (PNC15) and the product law give
\[
  \int G_a H'_b |1-N_{ab}|^2\,dP_{x_i}
                    \le \frac C{a^2 b}\sum_j\ell_j .
\]
The expectation of the right side, conditional on \(x_i\), is at most
\[
     \frac{C}{M a^2 b}
           \int_{1\le A\le S a,\ S b<B\le L^{1/4}ab}
                      \frac{L^{1/4}ab\psi_a(A)}{B}\,dA\,dB
               \le C L^{7/4}/M.                                 \tag{PNC16}
\]
Here and below reversed ranges give zero. We used \(\int_1^\infty \psi_a(A)\,dA\le C\sqrt L a\) and \(\log(2La)\le C L\). The same bound applies to the other multiplier and hence, up to a constant, to the squared difference from the product.

For a competing center with \(A_j\le S a,\ B_j>S b\), (PNC12) and (PNC15) give
\[
 \int G_a H'_b |N_{ab}N'_{ab}|^2\,dP_{x_j}
           \le \frac{C \sqrt L b}{B_j^2}
             \left(\psi_a(A_j)^2\min(1,1/\ell_j)
                 +\frac{\sqrt L a}{A_j^2}1_{\{A_j>\sqrt L a\}}\right).
\]
Indeed for \(A_j\le\sqrt L a\) the first term suffices by the uniform bound on \(G_a\). Otherwise on \(A\ge A_j/2\) use \(G_a\le C\psi_a(A_j)^2\), and on \(A<A_j/2\) integrate using \(dP_j^z/dm\le C/(u A_j^2)\). Summing the second term over \(j\ne i\) in this range costs at most \(C/M\) in expectation by integration. For the first term bound \(\psi_a(A_j)^2\min(1,1/\ell_j)\le \psi_a(A_j)\min(1,B_j/(L^{1/4}ab))\). Its summed expectation is at most
\[
        \frac{C \sqrt L a}{M}
            \int_{S b}^\infty \frac{\sqrt L b}{B^2}
                         \min(1,B/(L^{1/4}ab))\,dB
                   \le C L^{7/4}/M .                             \tag{PNC17}
\]
The reverse range is identical. For both coordinates far use the product estimate \(C L^2 ab/(A_j^2 B_j^2)\), with summed expectation at most \(C L^2/(S^2M)\). This covers all competitors of isolated \(i\). No independence of the analytic factors from the competing center is required in these pointwise bounds.

### 5.3. Summing the terms

The pointwise inequality
\[
 \left|\sum_{ab\le T}g_a h_b U_{ab}\right|^2
       \le C\log^2(2L)\sum_{ab\le T}G_a H'_b |U_{ab}|^2
\]
is Cauchy–Schwarz with weights \(q_a q'_b\). Use \(U_{ab}=N_{ab}N'_{ab}-1\) for the difference at \(i\) and \(U_{ab}=N_{ab}N'_{ab}\) at the competitors. By (PNC13), (PNC16) and (PNC17), with at most \(C L^2\) terms,
\[
  \mathbb E\!\left[1_{\{i\ {\rm isolated}\}}
           \sum_{j=1}^n\int|f_i(y)-1_{i=j}|^2\,dP_{x_j}(y)\right]
    \le C\left(\frac{\log(2T)}T
                      +\frac{L^{15/4}\log^2(2L)}M\right)
           \le C L^4/M .
\]

Combining Markov with (PNC14), at least half the indices in some realization are isolated and have the required error bound with a larger absolute constant. Keep these indices. Discarding the others from the sum of nonnegative errors proves (PNC11).

### 5.4. Recovering many singular values

Take the uniform law on the \(d=|\mathcal S|\) retained centers. In the joint space of \((j,y)\) use orthogonal projections \(Q,\overline Q\) to the copies of \(X,\overline X\) consisting of functions of \(y\) alone. Let \(P\) project to all functions of the label \(j\). The trace on that \(d\)-dimensional space of \(P(I-Q)P\) is at most \(C d L^4/M\), by approximating each \(\sqrt d\,1_{\{j=i\}}\) with \(\sqrt d\, f_i(y)\) and using (PNC11). Conjugation gives the same for \(\overline Q\). Thus on a subspace of dimension at least \(d/2\) in the label space one has
\[
    \|(I-Q)h\|^2+\|(I-\overline Q)h\|^2\le \kappa\|h\|^2,
                    \qquad \kappa=C' L^4/M
\]
by counting eigenvalues of the sum. On its image under \(Q\), of the same dimension for \(\kappa<1\),
\[
        \|(I-\overline Q)Qh\|^2
               \le 2\kappa(1-\kappa)^{-1}\|Qh\|^2 .
\]
The restriction of \(\overline Q\) to the copy of \(X\) is unitarily equivalent to \(J^*\). For the stated widths \(u,v\le e\) take
\[
                 M=C'' L_e^4/e .
\]
For sufficiently small \(e\) this ensures \(Lu,Lv<1/4,\ 1/(Muv)\to\infty\), and \(L\le2L_e\) for fixed \(C''\). Choose \(C''\) large enough and then \(e\) small enough that \(2\kappa/(1-\kappa)\le 1-(1-e)^2\). The variational bound proves the lower half of (PNC1).

## 6. One marginal and graph checks

For a fixed \(0<b<1\) choose coprime integers \(a,d\) with \(a\asymp_b1/v,\ d\asymp_b1/u\) and \(r^d s^a>b\). This works for all sufficiently small widths by using a power of two for \(d\) and an odd number for \(a\), with small proportionality constants since \(-\log(1-u)\le 2u\) for small \(u\). Let \(\sigma\) be the image of Haar measure under \(t\mapsto(t^a,\bar t^d)\). It has both marginals Haar. For \(0\le i<d,\ 0\le j<a\), the frequencies \(ai-dj\) are distinct. The \(ad\) functions \(z^i w^j\) are orthonormal in \(L^2(\mu)\), as are the \(ad\) functions \(z^{d-i}w^{a-j}\), by integrating monomials and conjugates first at each Poisson center. Their bilinear pairing matrix is exactly \(r^d s^a I\), hence \(n_J(b)\ge ad\).

For each such finite test one can replace \(\sigma\) by a coupling supported on the graph of a measurable Haar-preserving bijection. Partition each circle into equal half-open intervals of length \(1/k\). For each cell \(I_\alpha\times I_\beta\), allocate one subinterval of length \(\sigma(I_\alpha\times I_\beta)\) inside each of the corresponding source and target intervals. They can be taken disjoint and exhaustive in each copy by the marginal identities. Map the matched pieces by translations. As \(k\to\infty\) the graph laws converge weakly to \(\sigma\) by uniform continuity. For the two finite lists, Gram and pairing matrices converge since the Poisson averages of the tested functions are continuous. After normalizing both Gram matrices to the identity the pairing retains least singular value greater than \(b\) for large enough \(k\). Thus one conditional point and Haar marginals alone do not force any smaller **fixed-threshold** area order for this spectral problem.

At the opposite extreme, if \(\sigma\) has a fixed second coordinate, the product law gives \(J=J_z\otimes J_w\) under the natural tensor identification by monomials. The second factor has rank one and norm one by Poisson multiplicativity. On \(z^k X_z\), which has codimension \(k\) by equivalence to the usual Hardy norm at fixed \(r<1\), the evaluation contraction has norm at most \(r^k\). Thus \(n_J(b)\le 1+\lfloor\log b/\log r\rfloor\). For \(\sigma\) uniform on \(d\)th roots in the first coordinate, pair the lists \(z^i,z^{d-i}\), \(0\le i<d\), as above to get \(n_J(b)\ge d\) when \(r^d\ge b\). This checks the order uniformly also for changing thresholds.

## 7. Scope and next test

For (PNC2), (PNC3) and (PNC9) force a common large restriction of \(\sigma\) whose every subset obeys an area bound involving many different rectangles. This uses the bounded column of R369 and would not follow just by counting orthogonal singular vectors on the whole law. Neither the area bounds nor the information estimate preclude widths shrinking rapidly enough with \(\lambda\). The examples in §§5–6 show the limits of unrestricted spectral arguments. They do not furnish rows satisfying (PNC2) at small \(\lambda\).

For the remaining logarithm in (PNC1), the loss \(L^4/M\) in §5 comes in part from requiring isolation for all pairs \(ab\le T\) at enlarged radii \(C_0 La,C_0 Lb\). The unmodified self error then costs \(\log(2T)/T\). A possible test is a smoother choice of the two-axis sum with localized corrections for the few pairs violating (PNC14), estimating their joint error before summing. No upper bound for the full inverse problem follows here.
