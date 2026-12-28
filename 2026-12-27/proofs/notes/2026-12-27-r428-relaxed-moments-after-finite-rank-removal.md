# R428. Relaxed moments after finite rank removal

27 December 2026. Endpoint, working proof. We enlarge the class in [R213 (QMS1)](2026-12-26-quadratic-moment-tolerance-on-the-semigroup.md) by ignoring any fixed number of directions on just one side of a delayed Hankel form. The limiting worst error is unchanged. The rate in [R423](2026-12-27-r423-variable-costs-of-ordered-cuts-and-local-spectral-counts.md) permits moving dimensions in the necessary conditions for saturation. These concern the **actual** laws in the direct criterion, including all laws with the same analytic moments. The two Hilbert space thresholds differ, and a family with positive polynomial densities realizes both. The example tests these law conditions alone.

## 1. A larger class with exactly the same answer

Use \(A=A(\mathbb D^2)\), normalized Haar measures, Euclidean norms and fixed \(m,\delta\). All parents \(F\in A^{1\times m}\) satisfy \(\delta\le |F|\le1\) throughout the closed bidisk. Put \(s=S_z(m,\delta)\) as in [P01](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). When \(s\ge1\) write \(a=1/s\), and for \(0\le r\le1\) put
\[
 E=E(s,r)=
 \begin{cases}
   \sqrt{(1-r^2)(1-a^2)}+ra,&r<a,\\
   1,&r\ge a .
 \end{cases}
\]
When \(s<1\) set \(E=0\). The slice bound is finite.

Let \(D\ge1,\ k\ge0\) be integers. Use \(B=z^D\), or allow \(B=(zw)^D\) as well if \(s\le1\). For torus probabilities \(\mu,\nu\), write \(\mu\sim\nu\) when \(\int f\,d\mu=\int f\,d\nu\) for every \(f\in A\). Put
\[
 \begin{split}
 N_\nu(H)&=\sup_{\mu\sim\nu}\|H\|_{2,\mu},\\
 b_k(B,\nu)&=\inf_{Y}\ \sup_{\substack{Q\in Y,\ \|Q\|_\infty\le1\\
                         H\in A,\ N_\nu(H)\le1}}
                          \left|\int BQH\,d\nu\right| ,
 \end{split}                                                     \tag{RHM1}
\]
where \(Y\subset\mathbb C[z]\) ranges over complex linear subspaces of codimension at most \(k\). This number depends only on analytic moments. It is at most \(\|P_{\overline{zA}}1\|_{2,\nu}\), the original quadratic moment tolerance, since \(\|BQH\|_{2,\nu}\le1\). Closures and projections involving laws always use their second norm.

For fixed \(D,k\) the limiting worst integrated error over \(b_k(B,\nu)\le r\) is
\[
 \boxed{\quad
 \lim_{K\to\infty}
 \sup_{F,\nu}\ \inf_{\|G\|_{q,\nu}\le K}
                         \int |1-FG|^p\,d\nu=E^2
 \qquad (1\le p<\infty,\ 1\le q\le\infty).\quad}                \tag{RHM2}
\]
The infimum uses algebra columns. The upper bound uses uniform column norms. Columns may depend on the law. The same formula holds on the curves in R213 §4 with the original envelope and degree requirements, with either or both of its quadratic tolerances replaced by (RHM1) on the torus or on the curve law pushed to the torus. In that statement take the original semigroup columns and norms in the infimum. Both versions of (RHM1) coincide there by analytic quadrature.

Here is the rank interpretation. Given a complex measure \(\theta\), let
\[
      \mathcal R_B(\theta)=\operatorname{rank}
       \left[(Q,H)\longmapsto\int BQH\,d\theta\right],
            \qquad Q\in\mathbb C[z],\ H\in A .                   \tag{RHM3}
\]
This is algebraic rank, allowing infinity. One may equivalently use polynomials in both inputs. A sum of \(k\) laws each supported on a single vertical circle has rank at most \(k\), even with arbitrary second-coordinate measures. Rank at most \(k\) gives a left kernel of codimension at most \(k\). In particular
\[
 b_k(B,\nu)\le
  \inf_{\mathcal R_B(\theta)\le k}
   \left\|1-\frac{d\theta}{d\nu}\right\|_{2,\nu}
 \le\|P_{\overline{zA}}1\|_{2,\nu}.                              \tag{RHM4}
\]
Use absolutely continuous competitors in this display. For the first inequality use that kernel in (RHM1), then Cauchy–Schwarz. For the second, \(g=P_{\overline{zA}}1\) gives \(\theta=(1-\bar g)\nu\) of rank zero. The older class can be strictly smaller. A point mass has original tolerance one and \(b_1=0\).

## 2. Uniform costs for the constrained lift

Assume \(s\ge1\). Use \(\Lambda_\tau\) from [R423 (QOC1)](2026-12-27-r423-variable-costs-of-ordered-cuts-and-local-spectral-counts.md), defined using the original one-slice budget. For \(T\ge1\) set
\[
 {\cal B}_s(T)=1+\inf_{0<\tau\le1}
 \begin{cases}
 \Lambda_\tau\,\tau^{-1/2}\log(eT)\exp(C\sqrt\tau\log T),&s=1,\\
 \Lambda_\tau\log^2(e/\tau)\, T^{1-(2/\pi)\arcsin(1/s)+C_s\tau}
                \log(eT),&s>1 .
 \end{cases}                                                     \tag{RHM5}
\]
Choose the exponent constants sufficiently large for (QOC13), (QOC15). This profile is nondecreasing, and \({\cal B}_s(cT)\le C_{c,s}{\cal B}_s(T)\) for fixed \(c\ge1\), by comparison at each \(\tau\). At \(s=1\) it admits every positive power as an upper bound with power-dependent constant. If in addition the one-slice budget \(Q(\tau)\) of R423 satisfies \(Q(\tau)\le C_\beta\tau^{-\beta}\), it is \(O_\beta([\log(eT)]^{2+2\beta})\) by taking \(\tau=1/\log^2(eT)\).

For every fixed \(\eta>0\) and every \(Y\) in (RHM1) one has
\[
 1=FG+B Q H,\quad Q\in Y,\quad \|Q\|_\infty\le1,\quad
 \|H\|_\infty\le s+\eta,\qquad
 \|G\|_\infty\le C_\eta{\cal B}_s(T),\quad
 T=1+\log(1+D+k).                                                 \tag{RHM6}
\]
Here \(G,H\) are in the algebra. We give details of the change of cost and the position of the fixed delay.

For a one-axis finite Blaschke product of degree at most \(D+k\), the same coefficient and budget bounds hold by [R366 §§3–6](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) at target one. Indeed take all preceding powers zero. In that proof \(R\le (4/3)(D+k)^{1/\alpha}\) by (DAG4)–(DAG5) and §6, for fixed small \(\alpha>0\) chosen using the slack. The local monomial degrees are at most \(C_\eta(1+D+k)^{1/\alpha}\). Thus use (QOC13) or (QOC15) at exponent zero on the left of the power equation, after disk automorphism, with fixed smaller coefficient slack. Their column bound is \(C_\eta{\cal B}_s(T)\) by the scaling just checked, choosing within twice the infimum. The analytic partition costs at most \(\sec(\pi\alpha)\), and (DAG6) with the final division by \(1-U\) enlarges the column bound by a fixed factor. This preserves the prescribed coefficient slack as in R366 §5. At \(s=1\) a further \(w^D\) can be included by multiplying the residuals at smaller slack. For residuals \(P_i=1-FG_i\) this uses \(1-P_1P_2=F(G_1+P_1G_2)\).

To get \(Q\) use the sphere of degree at most \(k\) in [R374 §§2–3](2026-12-27-r374-single-products-exact-moments-and-bounded-balanced-cuts.md). For every truncation parameter \(J\) its contractive polynomials \(Q_J\) transform with weight one and have bounded degree for that \(J\). Thus (TPC3) imposes the \(k\) linear equations of \(Y\), padding with zeros. Pass to a convergent subsequence of sphere parameters as \(J\to\infty\). The polynomials converge to a Blaschke product \(Q_0\) of degree at most \(k\) off the finite exceptional boundary set as in R374, locally uniformly there. Use the preceding estimate for **\(B Q_0\)**. The difference \(B(Q_0-Q_J)H\) has a lift at bounded additional cost by the peak correction in R374 §3. Indeed it is uniformly bounded and small off arbitrary neighborhoods of finitely many vertical circles. The disk inverses and disjoint peaks there give a uniformly bounded column \(U\) with \(|1-FU|\) arbitrarily small near those circles. Correct this difference \(E_J\) with \(U E_J+V(1-FU)E_J\), where \(V\) is an individual algebra inverse. Choose the local accuracy for this \(V\), then \(J\) large on the subsequence, making the second summand bounded by one on the torus. This retains \(H\), and \(Q=Q_J\in Y\) exactly. No continuity of \(Y\) or bound on the degree after truncation is needed. It is important at \(s>1\) to include \(z^D\) before lifting, since multiplying two separate residuals would pay for \(s\) twice.

## 3. Proof of the error formula

For \(s<1\) use uniform inversion. For \(s\ge1\) the upper estimate is trivial at \(r\ge a\). Suppose \(r<a\), choose \(s'=s+\eta\), \(a'=1/s'\) and \(r<t<a'\). In (RHM1) choose a \(Y\) with its supremum at most \(t\) and use (RHM6). Put
\[
 W=BQH/s',\quad
 A_0=\sqrt{(1-t^2)/(1-a'^2)},\quad d=a'-t/A_0,\quad
 y=(1-dW)^{-1}.
\]
Then \(0<d<1,\ \|W\|_\infty\le1\). Since \(Wy=BQ(Hy/s')\),
\[
 \left|\int Wy\,d\nu\right|\le t N_\nu(y).
\]
In the expansion of \(\int |1+dWy|^2d\mu\) the linear term is the same for all \(\mu\sim\nu\). Consequently
\[
 N_\nu(y)^2\le1+2dt N_\nu(y)+d^2 N_\nu(y)^2,\qquad
                         N_\nu(y)\le A_0 .                       \tag{RHM7}
\]
The second inequality uses the positive root. As in (QMS2), set
\[
    f(x)=\left(\frac{1-da'}{1-dx}\right)^{2/p},\qquad
           G'=G\frac{1-f(W)}{1-s'W}.
\]
Use the analytic power positive at zero and remove the singularity at \(a'\). For fixed \(s',t,p\) the multiplier is uniformly bounded, and the residual \(f(W)\) has integrated \(p\)-th power at most \((1-da')^2 A_0^2=E(s',t)^2\) on every equivalent law. Sending the slacks to zero gives the upper answer. In particular at fixed slacks the column cost is \(C_{s',t,p}{\cal B}_s(T)\), uniformly in the dimensions and laws.

The lower estimate follows from the inclusion of all original tolerance-\(r\) laws and (QMS1). On the curves the parametrized probabilities have the same analytic moments as the torus polynomial law. Indeed, after multiplying an analytic monomial by the density, both frequency indices are greater than \(-N\), so no nonzero multiple of \((N+1,-N)\) survives. This identity extends by uniform approximation. A \(t^N\)-multiple of a restricted algebra function is an allowed test in (QMS6). Thus the original simultaneous conditions imply (RHM1), and either new bound gives our upper estimate on the parametrized probability. Restrict \(G'\) to the curve. This proves (RHM2) also with the indicated curve conventions, using R213 §4 for its lower bound. No identity of quadratic integrals by analytic quadrature was used.

## 4. A necessary pair of singular value bounds

Suppose \(s\ge1,\ 0<r<1\). Consider a sequence of parents and laws \(\nu\) satisfying the original quadratic tolerance \(r\). Take \(h\downarrow0\) such that
\[
 \liminf\|1-FJ\|_{2,\nu}\ge E
 \quad\text{for every sequence of columns with }h\|J\|_\infty\to0 .
                                                                    \tag{RHM8}
\]
This is a saturation assumption on the **error norm**. It holds in particular on the direct curves for \(\|P_hu\|\to E\) in the notation of [R269 §6](2026-12-27-r269-ranks-in-narrow-singular-value-intervals.md). Indeed compression of \(1-FJ\) gives \(u-RM_Ju\), and projection to \(P_h\) loses at most \(h\|J\|_\infty\) from \(\|P_hu\|\). Alternatively for the full analytic closure take \(P_h=\mathbf1_{[0,h^2]}(M_FM_F^*)\) and \(u=1\). For a sequence selected directly using (QMS1) at growing budgets \(K_j\) one may take \(h_j=1/K_j\). For the curve argument in this paragraph \(\nu\) is the pushed-forward curve law.

Allow \(D,k\) to move, subject to
\[
            h{\cal B}_s(1+\log(1+D+k))\longrightarrow0 .          \tag{RHM9}
\]
At \(s=1\) with the extra polynomial rate in §2 this includes
\(\log\log(e^e+D+k)=o(h^{-1/(2+2\beta)})\). Without it, every \(D+k\le\exp(h^{-p_0})\) with fixed \(p_0>0\) is allowed at \(s=1\).

For a probability \(\mu\) let \(X_\mu=\overline A^{L^2(\mu)}\) and \(Z_\mu=\overline{\mathbb C[z]}^{L^2(\mu)}\). Define \(J_B\) by the bilinear form \((u,v)\mapsto\int Buv\,d\mu\) on \(X_\mu\times X_\mu\), using a conjugate Hilbert space on the input and the usual operator convention. Let \(J_B^z\) denote restriction to \(Z_\mu\) in the first variable. Write \(a_{k+1}\) for the infimum of the norm restricted to closed subspaces of codimension at most \(k\) in the input. With \(r_*=\min(r,a)\), we have
\[
 \boxed{\quad
 b_k(B,\nu)\ge r_*-o(1),\qquad
 a_{k+1}(J_B^z)\ge r_*-o(1),\qquad
 a_{k+1}(J_B)\ge r_*/E-o(1).
 \quad}                                                          \tag{RHM10}
\]
Both singular bounds hold for **every** \(\mu\sim\nu\), with no tolerance required on \(\mu\). They also hold when \(\|\mu-\nu\|_{A^*}=o(1)\), meaning the norm of the difference on the uniform algebra unit ball. Thus they use no comparison of \(L^2\) norms of arbitrary functions under a change of measure. With fixed strict slack below either threshold these imply at least \(k+1\) singular directions. In particular at \(s=1,\ r=1/2\) the thresholds are \(1/2\) and \(1\). For \(r<a\) the first inequality gives \(b_k=r+o(1)\) and equality up to \(o(1)\) throughout (RHM4).

For the first bound, a subsequence with \(b_k\le t<r_*\) would give a fixed-slack uniform upper estimate strictly below \(E\) by §3 and (RHM9). This contradicts (RHM8). The second bound for equivalent laws follows at once by pulling a codimension \(k\) condition in \(Z_\mu\) back to the polynomials in (RHM1). We prove the stronger form and the last bound together.

First take \(r<a\). Use the formulas of §3 with **\(t=r\)**, and (RHM6) with any chosen \(Y\). Here (RHM7) follows directly from the original tolerance on \(\nu\) and the same supremum argument. Define
\[
 U=y/A_0,\quad V=WU,\quad e=(1-da')A_0,\quad
       L=(H/s')U,\qquad V=B Q L .
\]
We have
\[
       U=A_0^{-1}+dV,\qquad eU=1-FJ,\qquad
       J=G\frac{1-(1-da')/(1-dW)}{1-s'W} .                     \tag{RHM11}
\]
The quotient again has a removable singularity. All \(U,V,L\) are bounded by \(1/r\) in uniform norm since \(A_0(1-d)=A_0(1-a')+r\). For each fixed slack \(\eta\), \(h\|J\|_\infty\to0\) by (RHM9). Let \(\eta\downarrow0\) sufficiently slowly to retain this estimate for every choice involved, since the bounds are uniform in \(Y\). We obtain
\[
 \|U\|_{2,\nu}\to1,\qquad
 \|V\|_{2,\nu}\to1,\qquad
 V=g/r+o_{L^2(\nu)}(1),\qquad g=P_{\overline{zA}}1 .             \tag{RHM12}
\]
Indeed (RHM7), (RHM8) and \(e\to E>0\) give the first conclusion. For the rest, the normalized quadratic expansion gives
\[
 1-\|U\|_2^2
 = \frac{2d}{A_0}\left(r-\Re\int V\,d\nu\right)
                      + d^2(1-\|V\|_2^2).
\]
Both terms are nonnegative and \(d\) has a positive limit. If \(s>1\), \(A_0\) stays bounded and this proves \(\Re\int V\to r\). At \(s=1\) this identity alone loses that conclusion. Instead \(\|eU\|_\infty\le e/r=1+o(1)\), and asymptotic minimality gives
\[
              \int (1-eU)|U|^2\,d\nu\longrightarrow0 .          \tag{RHM13}
\]
For this, vary the residual \(eU\) by any fixed complex multiple of \((1-eU)U\). These are still residuals at columns of cost \(o(1/h)\) by (RHM11). Expansion of the squared norm, first with small positive and negative real multiples and then with imaginary multiples, proves (RHM13) by (RHM8). The same reasoning gives (RHM13) at \(s>1\). At \(s=1\) it follows that
\(\int |1-eU|^2 |eU|^2\,d\nu=o(1)\) by expanding and using the uniform bound on \(eU\). Thus \(\int eU\,d\nu\to r^2\), since \(\int |eU|( |1-eU| )d\nu=o(1)\) and \(\int |eU|^2\to r^2\). Now \(U-V=o(1)\) uniformly at \(s=1\), giving \(\int V\to r\). In both cases use \(V\in zA\) and \(\|g\|_2\le r\) to conclude (RHM12).

Fix one preliminary lift with no conditions and write \(U_0\) for its \(U\). For every other lift at the same parameters we have \(U_0-U=o_{L^2(\nu)}(1)\) by (RHM12). Moreover
\[
 \int U_0 V\,d\nu
 =\int U V\bar g\,d\nu+o(1)
 =r\int U|U|^2\,d\nu+o(1)
 \longrightarrow r/E .                                         \tag{RHM14}
\]
Here \(UV\in zA\), \(|V|\le|U|\) with both norms tending to one, and the final equality uses (RHM13). This is the gain over the one-axis bound.

For the first-input condition on \(J_B\) require \(U_0 Q\) to lie in the prescribed subspace of \(X_\mu\). These are at most \(k\) complex linear equations on \(Q\). Test the pairing with \(U_0Q,L\). For \(J_B^z\) require \(Q\) in the input subspace and test with \(Q,L\). The two analytic pairings transfer from \(\nu\) by (RHM14) and (RHM12), since all factors are uniformly bounded. To control norms even for approximate equivalence, note the pointwise inequality
\[
              |U|^2\le
           \frac{2\Re U/A_0-1/A_0^2}{1-d^2}.
\]
This follows from \(|U-1/A_0|\le d|U|\). The right side is a real part of an analytic function uniformly bounded for fixed \(r>0\), since \(A_0(1-d)\ge r\). Its integral on \(\nu\) is at most one by \(\Re\int V\le r\). The same reasoning applies to \(U_0\). Hence \(\|U_0 Q\|_{2,\mu},\|L\|_{2,\mu}\le1+o(1)\), as required.

If \(r\ge a\), \(E=1\). Use (RHM6) and \(W=BQH/s'\) with slack decreasing slowly. Varying the trivial residual \(1\) by fixed multiples of \(1-s'W=FG\) at these budgets gives \(\int W\,d\nu\to a\) by (RHM8). Use \(Q,H/s'\) as the two inputs for either bound, pulling the equations back to \(Q\). This completes (RHM10).

## 5. Distance and distribution

At \(s=1,\ 0<r<1\), under (RHM8)–(RHM9),
\[
 \begin{split}
 \inf_{\mathcal R_B(\theta)\le k}\|\nu-\theta\|_{A^*}
  &=\inf_{\mathcal R_B(\theta)\le k}\|\nu-\theta\|_{\rm TV}
      =r^2+o(1),\\
 \inf_{\mathcal R_B(\theta)\le k,\ \theta\ {\rm probability}}
             \|\nu-\theta\|_{A^*}
  &=\inf_{\mathcal R_B(\theta)\le k,\ \theta\ {\rm probability}}
             \|\nu-\theta\|_{\rm TV}=2r^2+o(1).                 \tag{RHM15}
 \end{split}
\]
Total variation is the full mass norm. This extends the rank-zero high-frequency test in [R269 (HCR10)](2026-12-27-r269-ranks-in-narrow-singular-value-intervals.md), and the second-norm distance with the larger competitor class has already been given in (RHM4), (RHM10).

Indeed take the left kernel of (RHM3) for \(Y\). The function \(V=BQL\) of §4 annihilates \(\theta\), and \(\int V\,d\nu\to r\). Set \(P=A_0(1-d)V=(1-d)W/(1-dW)\), of norm at most one. Its integral tends to \(r^2\), and \(\|2P-1\|_\infty\le1+2(1-d)/(1+d)\) by the image disk under this fractional map. Test with \(P\), or with \(2P-1\) for probabilities. For the upper estimates, (RHM12)–(RHM13) give \(\|g-eU\|_2=o(1)\) and \(\int |g||1-g|\,d\nu=o(1)\) by Cauchy–Schwarz. Thus \(\int |g|\,d\nu\to r^2\), using \(\big||g|-|g|^2\big|\le |g||1-g|\). Use \((1-\bar g)\nu\) for the first bound. The measure \(|1-g|^2\nu\) annihilates \(zA\), since \((1-g)zA\subset\overline{zA}\) in \(L^2(\nu)\) and \(1-g\perp\overline{zA}\). Its mass tends to \(1-r^2\). Normalizing it costs \(r^2+o(1)\) more after the original difference from \(\nu\), whose variation is at most \(r^2+o(1)\) by expanding \(|g+(1-g)|^2\). This proves the second line.

A distribution check for \(s>1,\ 0<r<a\) explains the examples below. Write
\[
 A_*=\sqrt{(1-r^2)/(1-a^2)},\quad d_*=a-r/A_*,\quad c=rE .
\]
Every \(W\) selected as in §4 has limiting law on the circle
\[
 d\lambda(\xi)=(1-r^2)\frac{|1-d_*\xi|^2}{|1-a\xi|^2}\,dm(\xi)
    =\left(1-\frac ca+\frac ca P_a(\xi)\right)dm(\xi) ,          \tag{RHM16}
\]
where \(P_a\) is the Poisson density. Indeed \(U\) is bounded below in modulus, and (RHM12) gives \(\int (1-|W|^2)d\nu=o(1)\). In any weak limit we therefore have \(|W|=1\). For \(m_j=\lim\int W^j\,d\nu\) along that subsequence, use \(W^j\in zA\) at \(j\ge1\) and \(\bar g=r\bar W\bar U+o_{L^2}(1)\). This yields \(m_1=r(A_*^{-1}+d_* r)=c\). For \(j\ge1\),
\[
 m_{j+1}-d_*m_j
  =\lim\int W^j(W-d_*)\,\bar g\,d\nu=(r/A_*)m_j.
\]
Hence \(m_j=c a^{j-1}\) for \(j\ge1\). These moments and their conjugates determine the circle law. The two expressions in (RHM16) agree by expansion, using \(a-c=(1-r^2)d_*\). This is a statement about an analytic phase, with no independence hypothesis on the coordinates.

## 6. Sharp tests on actual laws

Use any **model parameters** \(0<r<a<1\) in (RHM16), with \(E=\sqrt{(1-r^2)(1-a^2)}+ra\). They do not assert a value for any corona constant. For \(M\ge D\) put
\[
 t=(zw)^M,\qquad O(t)=\sqrt{1-r^2}\,\frac{1-d_*t}{1-at},\qquad
                      d\nu_M=|O(t)|^2 dm_2 .
\]
Use either \(B=z^D\) or \(B=(zw)^D\) in the following law computations, independently of the earlier lift hypotheses. We have
\[
 \begin{split}
 &\|P_{\overline{zA}}1\|_{2,\nu_M}=r,\qquad
   r\left(1-\frac{k}{M-D+1}\right)\le b_k(B,\nu_M)\le r ,\\
 &a_{k+1}(J_B^z)=r,\qquad
   a_{k+1}(J_B)=r/E \qquad(0\le k<M-D+1),                      \tag{RHM17}
 \end{split}
\]
with the two Hilbert forms taken for \(\nu_M\). In particular, an argument using just large values of these counts and of \(b_k\) cannot rule out saturation. At \(a\uparrow1\) the thresholds converge to \(r,1\).

For the first equality take \(g=r t/[A_*(1-d_*t)]\). Its squared norm is \(r^2\) by cancellation in the density. It belongs to \(zA\), and \(\int z^i w^j(1-\bar g)d\nu_M=0\) for \(i\ge1,\ j\ge0\). Both terms vanish unless \(i=j=M n\). For \(n\ge1\) the first integral is \(ca^{n-1}\), and the second is
\[
 \frac{r(1-r^2)}{A_*}\,\frac{1-d_*a}{1-a^2}a^{n-1}
             = ca^{n-1}.
\]
This proves the projection formula.

For the Hilbert bounds, multiplication by \(O(t)\) is unitary from \(X_{\nu_M}\) onto the ordinary Hardy space on the bidisk. Its inverse is multiplication by \(1/O(t)\), bounded for each fixed pair of model parameters. In the new variables the pairing is
\(\int B f g\,\overline{O(t)}/O(t)\,dm_2\). For \(n\ge1\) the integral of \(t^n\) against this symbol is \(ca^{n-1}/O(a)^2\), by integrating \(t^n/O(t)^2\) against \(\nu_M\) and using (RHM16). All other analytic monomials of strictly positive total degree have zero integral except these powers.

Decompose each Hardy input as an orthogonal sum of
\(z^{p_1}w^{p_2} f_p(t)\) with \(p\in\mathbb N_0^2,\ \min(p_1,p_2)<M\). This is just the unique monomial decomposition, and its squared norm is \(\sum_p\|f_p\|_{H^2(\mathbb D)}^2\). If \(b\) is the exponent pair of \(B\), an interaction requires \(b+p+q=(\ell M,\ell M)\) with \(\ell\ge1\). This is a partial matching, since two matching indices on one side would differ by a multiple of \((M,M)\). A matched pair contributes
\[
       \frac{ca^{\ell-1}}{O(a)^2}\, f_p(a)g_q(a).
\]
The formula follows first for polynomials, then by continuity. Cauchy–Schwarz and the norm \(1/\sqrt{1-a^2}\) of disk evaluation bound the full form by \(c/[O(a)^2(1-a^2)]=r/E\). The \(M-D+1\) indices \(p=(i,0)\), \(0\le i\le M-D\), each have a partner \(q=(M-D-i,M-b_2)\) with \(\ell=1\). Take normalized evaluation kernels on these matched indices. The resulting diagonal pairing proves the matching lower bound up to the stated dimension.

For the first input restricted to \(Z_{\nu_M}\), the marginal of \(z\) is Haar. Its basis vector \(z^i\) gives the profile \(O(t)\) at \(p=(i,0)\) after the unitary map. Thus that input evaluation costs \(O(a)\) in place of \(1/\sqrt{1-a^2}\), and the bound becomes \(c/(O(a)\sqrt{1-a^2})=r\). The same matching attains it. This proves both Hilbert statements.

To check the stronger norm in (RHM1), fix any \(Y\) and take the polynomials of the sphere construction in §2 converging in Haar second norm to a Blaschke product of degree \(\le k\). This convergence follows from boundedness and pointwise convergence off the finite exceptional set. For one such \(Q(z)=\sum_i q_i z^i\), write \(l=M-D+1\) and
\[
 R=z^{M-D}w^{M-b_2}
           \sum_{i=0}^{l-1}(1-i/l)\bar q_i z^{-i},\qquad
                     H=\frac{R}{A_*(1-d_*t)} .
\]
The Fejér average ensures \(\|R\|_\infty\le1\) and the shift makes it analytic. All \(\mu\sim\nu_M\) have the same circle law for \(t\) by analytic moments, so \(N_{\nu_M}(H)\le1\) by (RHM16). Integrating first in the \(z\)-angle at fixed \(t\), which is Haar by the change of variables \(z,zw\) and the density, gives
\[
         \int BQH\,d\nu_M=r\sum_{i=0}^{l-1}(1-i/l)|q_i|^2 .
\]
Here \(\int t/[A_*(1-d_*t)]\,d\nu_M=r\) by the moments. For Blaschke coefficients \(q_i^0\), \(\sum |q_i^0|^2=1\) and \(\sum i |q_i^0|^2\le k\), since this last sum is the circle integral of \(zQ_0'\bar Q_0\), the winding number. Passing to that limit gives the lower bound in (RHM17).

## 7. Smoothing and scope

The tests can be made admissible for the simultaneous degree, envelope and moment requirements on the direct curves. First fix \(a,r,M,D,k\), then take a Fejér mean in the \(t\)-angle of \(|O(t)|^2\). Write \(\rho\) for the resulting density on the torus. This is an average of rotations in \(z\), so the tolerance \(r\) persists by Cauchy–Schwarz in the averaging probability. On the curve, \(t\) becomes the \((2N+1)M\)-th power of the disk variable. Before smoothing the same formula for \(g\) gives the projection onto the closure of the positive disk powers, by the calculation of the moments in §6 with \(Mn\) replaced by \((2N+1)Mn\). Rotations in the phase are realized by circle rotations of that disk variable. The averaged law therefore has tolerance at most \(r\) even on the entire positive disk ideal, in particular on \(t_{\rm curve}^N A_{\Gamma_N}\).

For fixed parameters the smoothed density differs from \(|O|^2\) by arbitrarily little in **relative uniform norm**, by strict positivity and uniform Fejér convergence. This changes both torus approximation numbers in (RHM17) by arbitrarily little. Indeed the Hilbert norms are then within factors \((1\pm\epsilon)^{1/2}\), the underlying closed subspaces as sets are the same, and the bilinear difference is at most \(\epsilon\) times the product of the old norms. The lower bound on \(b_k\) also survives with arbitrarily small loss. The particular \(H\) used there still has \(N_{\rho\,dm_2}(H)\le(1+\epsilon)^{1/2}\) by its scalar majorant and the fixed phase distribution for all equivalent laws. Its pairing loses at most \(\epsilon\) by Cauchy–Schwarz with the old law. Rescale this one test. We have made no continuity assertion for the entire infimum in (RHM1).

After this smoothing, choose \(N\) sufficiently large to have both degrees \(<N\) and \(\le N^{1/4}\), and \(N^{-1/4}\le\rho\le N^{1/4}\). The pushed-forward curve and torus polynomial probability then agree on analytic moments, so the same \(b_k\) bound holds there. One can take \(M-D+1\to\infty,\ k=o(M-D+1)\), with \(a\uparrow1\) for the limiting thresholds, always choosing the smoothing accuracy after these parameters and \(N\) last.

These are laws with large counts and large distance from the rank-restricted class, even though the \(z\)-marginal on the torus is Haar. They can be paired, for example, with the constant row \((1,0,\ldots,0)\), which has zero optimal error already at budget one. They do not realize (RHM8). Thus excluding low rank is insufficient on its own to prove a strict gain below \(1/4\). A next test is to use the simultaneous constrained phase approximation (RHM12) and the parent identity (RHM11) to rule out a law whose dominant singular directions admit the explicit matching structure of §6. No such exclusion, or uniform upper bound for all parents and all laws, is proved here.
