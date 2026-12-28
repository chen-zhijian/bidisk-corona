# R323. Sharp residuals for moving Blaschke products

27 December 2026. Endpoint, working proof. Use \(A=A(\mathbb D^2)\), Euclidean norms, normalized Haar measures and area \(dA_0=dx\,dy/\pi\). The row \(F\in A^{1\times m}\) satisfies \(\delta\le |F|\le1\) on the **closed bidisk**. Put \(s=S_z(m,\delta)=S_w(m,\delta)\). Solution columns are in the algebra. Write \(L_n=\log(e+n)\).

## 1. Statements

For every \(\epsilon>0\) there is a constant \(C_\epsilon\), uniform in \(F\) and in every finite Blaschke product \(I(z)\) of degree \(n\ge1\), such that
\[
         1=FG+I H,\qquad
         \|G\|_\infty\le C_\epsilon L_n^\gamma,\qquad
         \|H\|_\infty\le s+\epsilon.                           \tag{MB1}
\]
Unconditionally one can use some \(0<\gamma<1\) depending only on \(m,\delta\). If \(s\le1\), **every** \(\gamma>0\) works, with the constant also depending on \(\gamma\). There is no condition on the locations, separations or multiplicities of the zeros. The same holds in \(w\).

For two such products \(p(z),q(w)\) of total degree \(n\), the corresponding estimate is
\[
        1=FG+pqH,\qquad
        \|G\|_\infty\le C_\epsilon L_n^\gamma,\qquad
        \|H\|_\infty\le R_*+\epsilon,\qquad
 R_*=\begin{cases}
      s^2/\sqrt{1+t_0^2},& s>1,\\
      1,&s=1,\\
      0,&s<1 .
     \end{cases}                                                \tag{MB2}
\]
Here \(t_0>0\) is the number of [R237 (DG11)](2026-12-26-a-degree-independent-gap-after-the-budget-limit.md). We use the same exponent choices as in (MB1). For \(s=1\) multiply the two identities, combining columns by \(G_1+(1-FG_1)G_2\) with sufficiently small slack. For \(s<1\) a uniform inverse follows by dividing a slice column by its pairing, so \(s=0\). A constant factor can be dropped. In the case \(s>1\) one has \(R_*\ge s\) by R237 (DG1), so (MB1) suffices if exactly one factor is nonconstant.

[R319 (NPA4)](2026-12-27-r319-the-negative-powers-after-conditional-averaging.md) gives a degree-independent unspecified residual bound at some exponent below one. The one-axis improvement here uses nearly positive complex measures on thin variable layers. The unrestricted exponent at \(s\le1\) needs the construction on every layer. A partition of the regions joining the cutoffs is essential in both cases. Sections 7–8 adapt the crossing argument of [R235](2026-12-26-strict-loss-bound-for-crossing-a-graph.md), [R236](2026-12-26-strict-loss-for-crossing-several-moving-graphs.md), R237 and [R240](2026-12-26-strict-gain-for-two-moving-delays.md) using rational functions of polynomially bounded degree. This puts a degree rate on the strict estimate of R237, where previously each degree bound preceded the budget limit.

For arbitrary positive initial powers \(I^k\), §§10–11 give additional bounds in (MB17)–(MB18). When \(s\le1\) the coefficient of \(I^{k+D}\) is at most \(1+\epsilon\) at cost controlled by any positive power of \(1+\log(1+nD/(k+1))\). For each fixed \(a_0>0\) even bounded cost suffices when \(k\ge D n^{a_0}\).

## 2. Geometric layers

We first treat a group of \(1\le n\le N\) zeros \(a_i\) in a coordinate with
\[
  s_i=1-|a_i|,\qquad \min_i s_i\ge \exp(-B N^7)                 \tag{MB3}
\]
for a given \(B\ge1\). For this part use \(L_N\) in the column bound. Constants can also depend on \(B\), which will be fixed in §6 before this construction. Write \(z=(1-d)e^{i\theta}\), put \(\omega_i=a_i/|a_i|\) with any choice on the circle for \(a_i=0\), and take
\[
 \tau_i(\theta)=\sqrt{s_i^2+|e^{i\theta}-\omega_i|^2},\qquad
 H_0(x,\theta)=\sum_i h(x/\tau_i(\theta)),\quad x>0.
\]
Here \(h\) is smooth nondecreasing on the positive half-line, \(\sqrt{x}\) for \(x\le1/4\), one for \(x\ge1\), with \(0\le x h'(x)\le C h(x)\). In particular \(h(x)\asymp\min(\sqrt{x},1)\). Since \(|\tau_i'|\le1\) and the derivative of each summand vanishes for \(x\ge\tau_i\),
\[
    |\partial_\theta H_0|\le\partial_x H_0,\qquad
      0\le x\partial_x H_0\le C H_0 .                           \tag{MB4}
\]
For \(0<d\le1\), \(H_0(d,\theta)\) is comparable to the potential
\(\sum_i ((1-|z|^2)/|1-\bar a_i z|)^{1/2}\) of [A011 (5)–(7)](../../output/pdf/bidisk-corona-2026-12-24/notes/011-corona-test-dimension.tex), since \(|1-\bar a_i z|\asymp d+\tau_i\). Thus \(1-|I|^2\le C H_0(d,\theta)\).

We use a packing consequence. For a fixed \(u>0\), select all dyadic arcs \(K\) of normalized length \(l\) for which the rectangle \(\theta\in K,\ l/2\le x\le l\) meets \(u\le H_0(x,\theta)\le4u\). Then
\[
       \sum_{K\subset J}|K|\le C|J|                             \tag{MB5}
\]
for all arcs \(J\), with the sum over the selected arcs. Indeed on the rectangle \(H_0\asymp u\) throughout by denominator comparison. At a maximal selected subarc \(K_0\subset J\) the central value at depth \(|K_0|\) is \(O(u)\). The integral of \(H_0(d,\theta)/d\) over the whole box below it is \(O(u|K_0|)\) by A011 (6). To see this term by term, compare angular denominators if the central denominator exceeds \(20|K_0|\), otherwise integrate the inverse square root of angular distance over the arc. Integrate \(d^{-1/2}\) in depth. Each selected rectangle costs at least \(c u |K|\) in this integral, including the top rectangle of the disk by using its outer half. Their interiors are disjoint. Sum over the maximal arcs. The same estimate holds for fixed constant enlargements of the range in \(H_0\). For each individual product the selection is finite since \(H_0\to0\) uniformly at the circle.

Call a nonnegative density \(\sigma(z)\) admissible with constant \(K_0\) if \(d\sigma\le K_0\) and its integral over every Carleson box based on \(J\) of depth \(|J|\) is at most \(K_0 |J|\), including the whole disk. We use the bounded solution operator of A011 §2, applied to compactly supported smooth data with values in the \(w\)-disk algebra dominated by such a density. It gives a continuous solution to \(\bar\partial_z v=f\) of norm \(O(K_0)\), holomorphic in \(w\), smooth in the open \(z\)-disk. For clarity, its exponential kernel estimate splits at \(|z-b|=d/2\), using the pointwise bound near \(z\) and integrating the exponential of the radial tail elsewhere. For individual compactly supported bounded densities continuity up to the boundary follows by local integrability of the Cauchy singularity and continuity away from it. Smoothness follows locally by subtracting a smooth Cauchy solution. We also use the smooth inverse \(a\) of **\(F\)** alone from [R233 §1](2026-12-26-exact-division-from-a-carleson-integral.md), holomorphic and continuous in the other variable, with \(|a|+d|\bar\partial_z a|\le C\). It is obtained by patching normalized disk inverses on disks of radius comparable to \(d\).

Fix a small auxiliary \(\alpha>0\), to be chosen in terms of the final slack and exponent. Let \(\eta=c_{\alpha,B}(1+N)^{-10}<1/100\), decreasing the positive coefficient as needed. Write \(u_j=2^{j-1}u_*\), where \(u_*\) is an absolute small constant. Stop at \(j=l-1\) with \(n/4\le u_{l-1}<n/2\). For a smooth nonincreasing \(\psi\) equal to one on \([0,1]\) and zero on \([2,\infty)\), put
\[
   \chi_j=\psi(H_0(d/\eta,\theta)/u_j),\qquad
   \chi_l=1,\qquad \chi^0=\psi(H_0(d,\theta)/u_*).              \tag{MB6}
\]
The nonfinal shifted cutoffs vanish for \(d\ge3\eta\), since \(\tau_i\le3\). Choose \(u_*\) so small that \(\chi^0=0\) for \(d\ge1/4\) and on a neighborhood of \(|I|\le3/4\). All cutoffs are smooth inside the disk, including at the center, and one near the boundary. In polar coordinates \((r,\theta)\) each shifted cutoff satisfies
\[
    \partial_r\chi_j\ge0,\qquad |\partial_\theta\chi_j|
             \le\eta\,\partial_r\chi_j,\qquad
    d|\nabla\chi_j|\le C .
\]
Consequently its gradient is admissible with a uniform constant by integrating radially. The analogous statement holds for \(\chi^0\) with \(\eta\) replaced by one. In particular the bound on a gradient is stronger than simply counting the region where the level lies in a given range.

## 3. Local analytic inverses on strips

For each of the scalar cutoffs
\[
      g=\chi_{j+1}-\chi_j,\qquad
      g=\chi_j(1-\chi_j),\qquad
      g=\chi_1-\chi^0                                             \tag{MB7}
\]
there is a smooth compactly supported column \(A_g\) in \(z\), with \(w\)-disk algebra values, such that \(F A_g=1\) on the support of \(g\), and
\[
 \|A_g\|_\infty\le C L_N^\kappa,\qquad
 |\bar\partial_z A_g|\ \text{admissible with constant } C L_N^\kappa .
                                                                    \tag{MB8}
\]
Use \(\kappa\in(0,1)\) from [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) unconditionally, or any \(\kappa>0\) by P01 Proposition 4 if \(s\le1\). Constants may depend on \(\alpha,B,\kappa,m,\delta\).

**Cover.** For a consecutive difference other than the last, and for a nonzero self-product, use (MB5) with \(u=u_j\). At a point of the support, \(u\le H_0(d/\eta,\theta)\le4u\). For the last difference only the lower bound is needed since \(4u_{l-1}\ge n\). For \(\chi_1-\chi^0\) we have \(H_0(d,\theta)\le 2u_*\) and \(H_0(d/\eta,\theta)\ge u_*\), so there exists \(x\in[d,d/\eta]\) with \(u_*\le H_0(x,\theta)\le 2u_*\). In all cases take \(x=d/\eta\) when no intermediate choice is needed. For \(x\le1\) these points are covered by strips
\[
         \theta\in K,\qquad \eta |K|/2\le d\le |K|
\]
over the selected intervals of (MB5). Add the whole circle to cover \(x\ge1\), since then \(d\ge\eta\). This preserves (MB5).

**Analytic pieces.** For each interval of length \(l'\) in this cover take a smooth bump \(0\le p_K\le1\) equal to one on its strip, with support in its doubled angular interval and \(\eta l'/4\le d\le 2l'\). Use a product of an angular cutoff \(\lambda_K\) and two radial cutoffs. The outer radial cutoff is nondecreasing in \(d\), going from zero to one within \([\eta l'/4,\eta l'/2]\). The inner one is nonincreasing, dropping from one to zero within \([l',3l'/2]\). Omit the inner cutoff for the full circle. Use derivatives bounded by a constant divided by the transition length, \(O(1/l')\) for the angular cutoff, and use \(\lambda_K=1\) on the full circle when \(l'=1\). These choices keep angular derivatives away from the center.

Let \(c_K\) be the central point at depth \(l'\) and \(\phi_K\) the automorphism carrying it to zero. On the enlarged strip \(1-|\phi_K|^2\ge c d/l'\ge c'\eta\) by the automorphism formula. With \(D=\lceil C_0/\eta\rceil\) large enough, (11) or Proposition 4 at initial power zero after this coordinate change gives
\[
       1=F X_K+\phi_K^D Y_K,\qquad
       \|Y_K\|_\infty\le s+1,\qquad
       \|X_K\|_\infty\le C(1+\log(1+D))^\kappa\le C' L_N^\kappa .
\]
Here \(s<\infty\) by the one-slice disk inverse. Thus on a neighborhood of the support, \(|F X_K|\ge1/2\) and \(a_K=X_K/(F X_K)\) is an analytic inverse bounded by \(C L_N^\kappa\).

**Partition and its derivative.** Order the intervals by *increasing* length, breaking ties arbitrarily, and use weights
\[
       w_K=p_K\prod_{H<K}(1-p_H),\qquad A_g=\sum_K w_K a_K .
\]
Extend each term by zero away from its support. The sum of the weights is at most one, and equals one on the covered set. Differentiating shows
\[
      \sum_K |\nabla w_K|
      \le 2\sum_K |\nabla p_K|\prod_{H<K}(1-p_H).
\]
Indeed the terms where a given earlier factor is differentiated sum with the subsequent telescoping weights. The right side times \(d\) is bounded since at each length only boundedly many enlarged arcs meet a given angle, the angular and inner derivatives give a geometric sum of \(d/l'\) over \(l'\gtrsim d\), and outer derivatives occur only at \(l'\asymp d/\eta\).

On a test box of width and depth \(b\), the intervals of length \(\le b\) meeting the box cost \(O(b)\) by (MB5) on a fixed enlargement of its base, since each entire bump has gradient integral \(O(l')\). For \(l'>b\) angular derivatives cost \(O(b)\) by the same geometric sum and inner derivatives vanish. Outer derivatives without the product could cost \(O(b\log(1/\eta))\). At a fixed angle, during an outer transition of length \(l'>b\) inside the box, every strictly smaller length \(l''>b\) has completed its outer transition and has not begun its inner transition. Its bump therefore equals \(\lambda_H\) there. The radial integral of the current outer derivative is at most \(\lambda_K\). Thus the sum of the radial integrals with preceding factors is bounded by
\[
     \sum_{l'>b}\left(\sum_{|K|=l'}\lambda_K\right)
                       \prod_{b<|H|<l'}(1-\lambda_H)\le C .
\]
At each length the sum is at most a fixed multiple of \(1-\prod_{|K|=l'}(1-\lambda_K)\) by bounded overlap, giving the last inequality by telescoping. Integrating in angle proves admissibility. Since the \(a_K\) are analytic on the supports, this proves (MB8). The priority in this partition avoids paying separately for all the outer endpoints in one box.

## 4. A complex measure and the analytic cutoffs

Use the definition of \(s\) and automorphisms to choose columns \(H_b\) for each interior point \(b\) with
\[
       Q_b=F H_b,\quad Q_b(b,w)=1,\quad
       \|1-Q_b\|_\infty\le s+\alpha,\quad \|H_b\|_\infty\le C_\alpha .
\]
For each individual compact subset needed below choose them smoothly in \(b\) with a little prior slack. A fixed nearby column works after division by its pairing on the new slice, which stays uniformly close to one in the \(w\)-disk algebra. Use a smooth partition of unity on a finite cover. We never charge derivatives in \(b\) of these columns.

For \(\chi=\chi_j,\ j<l\), set
\[
 d\beta(b)=\frac{\bar\partial_b\chi(b)}{b}\,dA_0(b),\qquad
 P_b(z)=\frac{(1-|b|^2)z}{(z-b)(1-\bar b z)}
       =\frac{b}{z-b}+\frac{1}{1-\bar b z}.
\]
The measure is supported away from zero and the unit circle. Its real part is positive with angular marginal Haar, since in \(b=r e^{i\theta}\) the density against \(dr\,dm(\theta)\) is \(\partial_r\chi+i r^{-1}\partial_\theta\chi\). Further, \(|\Im\beta|\le 2\eta\Re\beta\). Cauchy–Pompeiu for \(\chi-1\) yields
\[
   \int\frac{\bar\partial_b\chi(b)}{z-b}\,dA_0(b)=\chi(z)-1,
   \qquad \int b^k\,d\beta(b)=\mathbf1_{k=0}\quad(k\ge0).
\]
For the constant use \(z=0\) in the first formula, and for positive powers expand outside the disk. Hence
\[
        \int P_b(z)d\beta(b)=\chi(z)+E(z),\qquad
        E(z)=\int\frac{2i\,d\Im\beta(b)}{1-\bar b z}.              \tag{MB9}
\]
Indeed the moments of the conjugate measure give \(\int(1-\bar b z)^{-1}d\bar\beta=1\).

On the support \(1-|b|\ge c\eta\min s_i/N^2\), since \(H_0((1-|b|)/\eta,\arg b)\ge u_*\). The angular integral of the reciprocal denominator, using this lower bound, is \(O(1+\log(N^2/(\eta\min s_i)))\), by comparison with the reciprocal of the lower bound plus angular distance. Thus
\[
 \|E\|_\infty\le C\eta(1+\log(N^2/\eta)+BN^7)\le\alpha
\]
after choosing \(c_{\alpha,B}\) small. On the circle \(P_b\) is the positive Poisson kernel, so (MB9) and the sector bound give \(\int P_b(z)d|\beta|(b)\le (1+2\eta)(1+\alpha)\).

Now define
\[
    v_j(z,w)=\int P_b(z) H_b(z,w)d\beta(b),\qquad
    b_j=\chi_j-Fv_j
       =\int P_b(z)(1-Q_b(z,w))\,d\beta(b)-E(z).                 \tag{MB10}
\]
Use \(v_l=0,\ b_l=1\). The poles cancel in the formula for \(b_j\), so \(b_j\in A\). The integral for \(v_j\) is continuous, by integrability of the Cauchy singularity for the individual bounded compactly supported density. In distributions \(\bar\partial_z v_j=H_z(z,w)\bar\partial_z\chi_j\), where \(H_z\) denotes the member indexed by \(b=z\). This also gives interior smoothness. The boundary bound on \(v_j\) is \(C_\alpha\). Subtract a bounded solution of this last equation from §2 and apply the maximum principle to the difference. Thus
\[
     \|v_j\|_\infty\le C_\alpha,\qquad
     \|b_j\|_\infty\le s+C\alpha\quad(j<l) .                     \tag{MB11}
\]
In the second estimate use (MB10) on the circle, with \(\eta\le\alpha<1\).

We also need \(b_1\) small where \(H_0(d,\theta)\ge u_*\). For such a point \(z\), and \(b\) in the support of \(\beta\) for \(j=1\), let \(\Delta\) be angular distance between their directions. Then
\[
                  1-|b|\le C\eta(d+\Delta).
\]
In fact \(\tau_i(\arg b)\le\tau_i(\theta)+\Delta\), so \((d+\Delta)/\tau_i(\arg b)\ge\min(1,d/\tau_i(\theta))\). For a sufficiently large absolute \(C\), \(h(C\min(1,x))\ge\min(1/2,4h(x))\) by the square root formula near zero. Summing would give \(H_0((1-|b|)/\eta,\arg b)>2u_*\) if the bound failed. We may take any angle at the origin. By Schwarz's lemma applied after an automorphism, \(|1-Q_b(z,w)|\le (s+\alpha)|(z-b)/(1-\bar b z)|\). It follows that
\[
   |P_b(z)(1-Q_b(z,w))|\le C\frac{1-|b|}{|1-\bar b z|^2}
                              \le C\eta/(d+\Delta).
\]
Here \(d\ge c\min s_i/N^2\). The same angular integral and (MB9) show \(|b_1|\le C\alpha\) throughout this set.

Consequently there exists \(U\in A\) with \(\|U\|_\infty\le C\alpha\) and \(b_1-U\in IA\). Indeed solve \(\bar\partial_z y=b_1\bar\partial_z\chi^0/I\) at cost \(C\alpha\) by §2. Division is harmless on this support since \(|I|>3/4\). Take \(U=(1-\chi^0)b_1+Iy\). This is analytic by the equation, and the quotient \(\chi^0 b_1/I-y\) is analytic by the same equation and the vanishing of \(\chi^0\) near the zeros. This step preserves all multiplicities.

## 5. Lifting the chain

Say that a scalar has cost \(M\) if it has an analytic lift through \(F\) of supremum norm at most \(M\). Write \(D_F=\iota_F\) for contraction on exterior powers. For each consecutive difference take the smooth lift
\[
        W=(\chi_{j+1}-\chi_j)A_g-v_{j+1}+v_j .
\]
For \(i\le j\) a lift of \(b_i(1-b_j)\) is given by
\[
       W=\chi_i(1-\chi_j)A_g-(1-\chi_j)v_i
                         +\chi_i v_j-(Fv_i)v_j .
\]
The first term in this second formula is omitted if \(i<j\), since then \(\chi_i(1-\chi_j)=0\). Otherwise use (MB7) for the indicated coefficient. The pairings follow by expansion. By (MB8), (MB11) and the gradient bounds of §2 each \(W\) has norm at most \(C L_N^\kappa\) and \(|\bar\partial_z W|\) has an admissible majorant of the same order. Indeed differentiation of the \(v_i\)'s introduces only the corresponding cutoff derivatives times bounded slice columns. No holomorphic derivative of those columns is charged. Since \(F\bar\partial_z W=0\), solve \(\bar\partial_z V=a\wedge\bar\partial_z W\) by §2. Then \(W-D_F V\in A^m\) is a lift at cost \(C L_N^\kappa\). The data needing correction have compact support in \(z\) for each individual product.

If \(s\le1\), fix \(0<\kappa<\gamma\) and \(\nu>0\) with \(\log_2(1+\nu)<\gamma-\kappa\). Choose \(\alpha\) small enough to apply P01 (16) on the disk of radius \(1+C\alpha\) with tolerance \(\nu\). Thus a fixed polynomial \(h_1\) has \(h_1(0)=0,\ h_1(1)=1\) and \(|h_1|+|1-h_1|\le1+\nu\) on that disk. This follows by polynomial approximation to \(1-(1-t)^\theta\) for small positive \(\theta\) on the unit disk, correcting the endpoint values and then enlarging the disk by continuity. Blend lifts of \(b_j-b_i,b_k-b_j\) for \(i<j<k\) by coefficients \(h_1(b_j),1-h_1(b_j)\) respectively. The difference still to lift is
\[
          (1-h_1(b_j))(b_j-b_i)+h_1(b_j)(b_k-b_j).
\]
Factor the polynomials \(1-h_1(t)\) by \(1-t\) and \(h_1(t)\) by \(t\). The remaining products are differences of ordered products already lifted. Hence the cost is at most \(1+\nu\) times the maximum input cost plus \(C L_N^\kappa\). Balancing by number of intervals gives a lift of \(1-b_1\) at cost \(C L_N^\kappa l^{\log_2(1+\nu)}\le C' L_N^\gamma\), since the depth is at most \(\lceil\log_2 l\rceil\).

For the unconditional exponent it is enough to use **only the first** shifted layer. Write \(b^0=\chi^0-Fv^0\) with \(\bar\partial_z v^0=a\bar\partial_z\chi^0\) and \(\|v^0\|_\infty\le C\). The same argument with \(g=\chi_1-\chi^0\) gives cost \(C L_N^\kappa\) for \(b_1-b^0\). On the unshifted chain from \(b^0\) to one use the proof of R319 §3. For precision take \(\psi(H_0(d,\theta)/u_j)\) on its layers with thresholds \(2u_j\) sufficiently small that the cutoffs vanish for \(d\ge1/4\). One can run them up to \(u_j\le c n\) for a fixed small \(c>0\), since \(H_0(d,\theta)\ge c' n\) for \(d\ge1/4\). Choose \(u_*\le c\), take the last such \(u_j> cn/2\), then use one as the final cutoff. Use \(\bar\partial_z v=a\bar\partial_z\chi\) on these ordinary layers, with zero \(v\) for the final constant. Consecutive differences and self-products are supported in \(u_j\le H_0(d,\theta)\le C u_j\) also for the last jump, since \(H_0\le n\). On these sets \(d^{-1}\) is admissible with constant \(O(1)\) by comparability to A011 (7), or (MB5) and bounded overlap at each length. Use \(a\) directly in the first term of \(W\) wherever needed. Thus all elementary lifts on this ordinary chain cost \(O(1)\). The analytic cutoffs \(b\) are bounded by a fixed \(C_0\). Blend at a middle cutoff \(b\) by the coefficients
\[
     \frac{1+\lambda(2b-1)}{1+\lambda},\qquad
     \frac{1-\lambda(2b-1)}{1+\lambda}.
\]
The correction after multiplication by \(1+\lambda\) is \(2\lambda[(1-b)(b-b_i)+b(b_k-b)]\), with bounded lift. For a sufficiently small fixed \(\lambda>0\) the absolute sum of the coefficients is at most \(q=2\sqrt{1+\lambda^2(2C_0+1)^2}/(1+\lambda)\in(1,2)\). The balanced recursion costs \(C L_N^{\log_2 q}\). Adding the single shifted correction therefore gives a lift of \(1-b_1\) with exponent \(\gamma=\max(\kappa,\log_2 q)<1\). Using the more expensive strips at every level with this crude blend would instead add the two exponents.

In either case, if \(F G_0=1-b_1\), take \(G=G_0/(1-U)\). Its residual \((b_1-U)/(1-U)\) belongs to \(IA\) and has norm at most \(s+C'\alpha\) for sufficiently small \(\alpha\). Division by \(I\) preserves this norm by the boundary modulus. This proves (MB1) under (MB3) with \(L_N\), at any prescribed positive slack.

## 6. Removing the depth restriction

Take the total degree to be \(N\ge1\). Fix \(0<\sigma<1/10\), eventually small in terms of \(\epsilon,s\). Use the hyperbolic distance \(D(a,b)=\log((1+\rho(a,b))/(1-\rho(a,b)))\) with \(\rho\) pseudohyperbolic distance. Connect zeros with \(D\le B N^6\), using connected components as groups. The constant \(B\) will be chosen sufficiently large in terms of \(\sigma,s\). Each group after sending one member to zero has \(D(0,a)\le B N^7\), hence (MB3). Apply §§2–5 to each group and undo the coordinate change, preserving all algebra norms and the original gap. Denote the products, columns and residuals by \(I_g,G_g,T_g=1-FG_g\), with \(T_g\in I_g A\), \(\|T_g\|_\infty\le s+\sigma\). A single group needs nothing more.

To glue the groups while retaining the coefficient, for every ordered pair \(i,j\) from distinct groups use an automorphism \(\phi\) taking \(a_j\) to zero and \(a_i\) to the positive real axis. Put
\[
  Z=\log((1+\phi)/(1-\phi))-D(a_i,a_j)/2,\quad
  h_{ij}=\frac{1}{1+\exp(-\lambda Z)},\qquad
  \lambda=c_0\sigma N^{-3}
\]
with small absolute \(c_0>0\). The branch of the logarithm has imaginary part of absolute value below \(\pi/2\). The functions extend continuously at the two boundary singularities by the limiting values zero and one. Each \(h_{ij}\) is within \(C\lambda\) of the real number \(1/(1+\exp(-\lambda\Re Z))\) in \([0,1]\), by varying the argument of the exponential. On \(\rho(z,a_i)\le1/4\) the difference from one is at most
\[
             e_0=C\exp(-\lambda B N^6/2)
\]
and on \(\rho(z,a_j)\le1/4\) the modulus is at most \(e_0\). Indeed \(\Re Z\) changes by at most the hyperbolic distance, as follows from the logarithmic derivative in the right half-plane.

Define
\[
 D_i=\prod_{j\notin g(i)}h_{ij},\qquad
 P_g=1-\prod_{i\in g}(1-D_i),\qquad
 w_g=P_g\prod_{h<g}(1-P_h),\qquad w_0=\prod_h(1-P_h).
\]
Here the groups have any fixed ordering. These functions are analytic and \(w_0+\sum w_g=1\). Replacing each input by its real comparison gives nonnegative weights summing to one. More explicitly the errors in \(D_i\) are at most \(C N\lambda\) by telescoping, since \((1+C\lambda)^N\) is bounded. The errors in \(P_g\) are at most \(C |g|N\lambda\) and their sum at most \(C N^2\lambda\), using \((1+C N\lambda)^N=O(1)\). Each weight error is at most \(C N^2\lambda\). Thus the sum of all absolute weights is at most \(1+C N^3\lambda\le1+\sigma\). On the disk \(\rho(z,a_i)\le1/4\) of group \(g\), \(|1-D_i|\le C N e_0\), and each \(D_j\) from any other group has modulus at most \(C e_0\). Hence \(|1-P_g|+\sum_{h\ne g}|P_h|\le C N e_0\), and
\[
             |1-w_g|+|w_0|+\sum_{h\ne g}|w_h|\le C N^2 e_0.
\]
For \(G_0=\sum w_gG_g\), \(T=1-FG_0=w_0+\sum w_g T_g\), the column bound follows and the residual is at most \((1+\sigma)(s+\sigma)\) when \(s\ge1\). Also \(|T-T_g|\le C_s N^2 e_0\) on every indicated disk of group \(g\). We already handled \(s<1\).

To recover the exact ideal, choose smooth cutoffs \(\theta_i\) equal to one for \(\rho(z,a_i)\le1/8\), supported in \(\rho(z,a_i)<1/4\), between zero and one. Their gradients are admissible with uniform constant. Indeed on this disk \(d\asymp1-|a_i|\), the diameter is \(O(1-|a_i|)\), and a fixed smooth radial cutoff in the automorphism has derivative \(O(1/(1-|a_i|))\). Put \(\theta_g=1-\prod_{i\in g}(1-\theta_i)\). Different groups have disjoint supports for large \(B\). The function \(R=\sum\theta_g(T-T_g)\) has norm at most \(C_s N^2 e_0\), and \(\bar\partial_z R\) is supported where every \(\rho(z,a_i)\ge1/8\). There \(|I|\ge8^{-N}\). Solve
\[
        \bar\partial_z y=(\bar\partial_z R)/I,\qquad
        \|y\|_\infty\le C_s N^3 8^N e_0
\]
by §2. Thus \(U=R-Iy\in A\) satisfies \(\|U\|_\infty\le\sigma\) by choosing \(B\) sufficiently large once and for all, as \(e_0\le C\exp(-c\sigma B N^3)\). Near the zeros of each group, \(T-U=T_g+Iy\), giving \(T-U\in IA\) with full multiplicities. Divide \(G_0\) by \(1-U\) as before. Choosing \(\sigma\) first small enough for the final slack, then \(B\), then the constants of the single-group argument, proves (MB1) without (MB3).

## 7. A polynomial degree bound for the rational packets

We give the details needed to pass from (MB1) to (MB2) when \(s>1\). In \(\mathcal H=\overline A^{L^2(\sigma)}\) for an arbitrary torus probability \(\sigma\), write \(M_f\) for multiplication by \(f\). For a finite Blaschke product \(p(z)\) of degree \(n\ge1\) use \(Q_p=1-M_p M_p^*\). Use the pure \(z\)-shift model \(H^2(W)\), \(W=\ker M_z^*\). The unitary part contributes nothing to \(Q_p\), and its range in the pure part is \(K_p\otimes W\), with \(K_p=H^2\ominus pH^2\). All norms in §§7–8 are Hilbert norms unless marked otherwise. Write
\[
      \phi_i(z)=\frac{z-a_i}{1-\bar a_i z},\quad
      k_i(z)=\frac{\sqrt{1-|a_i|^2}}{1-\bar a_i z},\quad
      h_j=k_j\prod_{i<j}\phi_i .
\]
The \(h_j\)'s are the orthonormal basis used in R319 §2 by the one-zero kernel and the orthogonal splitting for a product. Let \(a\) now denote the rational outer factor with \(|a|^2=\sum_i |k_i|^2\), and put \(c_i=k_i/a\). Indeed after clearing the squared denominator \(|\prod_i(1-\bar a_i z)|^2\) the remaining positive trigonometric polynomial of degree at most \(n-1\) factors as \(|B|^2\) with \(B\) a polynomial of degree at most \(n-1\) zero-free on the closed disk, by pairing reflected roots. Then \(a=B/\prod_i(1-\bar a_i z)\), and \(c_i=C_i/B\) with \(\deg C_i\le n-1\). These analytic weights satisfy \(\sum|c_i|^2=1\) on the circle.

For \(e=\sum_j h_j E_j\in Q_p\mathcal H\), express \(c_i e\) in the recentered pure shift model as
\[
   c_i e=k_i(z)E^{(i)}(\phi_i(z)),\quad
   E^{(i)}(t)=\sum_j g_{ij}(t)E_j,\quad
   g_{ij}=(c_i h_j/k_i)\circ\phi_i^{-1}.
\]
The symbol on the left denotes its Wold function. The transformation \(E\mapsto k_i E\circ\phi_i\) is unitary by Poisson change of variables and the inverse transformation. In particular multiplication by \(\phi_i\) acts as the ordinary shift in this model. Every \(g_{ij}\) is a rational Schur function of degree \(O(n)\) since \(|c_i h_j/k_i|=|k_j|/|a|\le1\) on the circle. For any such rational map \(g\) the normalized integral of \(|g'|^2\) is at most its degree, by change of variables with multiplicity into the disk, and it equals \(\sum_{\ell\ge1}\ell |\widehat g(\ell)|^2\). Thus Cauchy–Schwarz gives
\[
   \sum_i\sum_{\ell\ge1}\ell\|\widehat E^{(i)}(\ell)\|^2
                                    \le C n^3\|e\|^2.            \tag{MB12}
\]
This estimate uses no lower bound on the mutual distances or on the distances to the boundary.

For \((i,\xi)\in\{1,\ldots,n\}\times\mathbb T\) with counting measure times normalized Haar use the continuous packets
\[
  \chi_{i,\xi}=c_i D_{\xi,L}(\phi_i),\qquad
  D_{\xi,L}(t)=L^{-1/2}\sum_{\ell=0}^{L-1}(\bar\xi t)^\ell .
\]
Their squared moduli sum and integrate to one identically on the circle. A common inner factor \(p'\) making \(p'\overline{\chi_{i,\xi}}\) analytic is
\[
             p'=(B^\#/B)p^{L-1},\qquad
             B^\#(z)=z^{n-1}\overline{B(1/\bar z)} .
\]
This follows by reflecting the polynomials \(C_i\) at the same degree. In particular \(\deg p'\le nL\). The prime denotes another product. In array norms, summing and integrating squares, put \(f_{i,\xi}=k_i D_{\xi,L}(\phi_i)E^{(i)}(\xi)\) in the shift model. Each belongs to \(H^2\) with at most one coefficient direction in \(W\). By the Fejér identity,
\[
    \|(\chi_{i,\xi} e-f_{i,\xi})_{i,\xi}\|_{\rm arr}^2
     = 2\sum_{i,\ell}\min(1,\ell/L)\|\widehat E^{(i)}(\ell)\|^2
                         \le C n^3 L^{-1}\|e\|^2 .              \tag{MB13}
\]
Indeed integrate \(|D_{\xi,L}(t)|^2\|E^{(i)}(t)-E^{(i)}(\xi)\|^2\) over both circles. This is the rational version of R240 (MDG6).

There is also a version of R240 (MDG5) for \(q(w)\) of degree \(b\ge1\). Use the corresponding weights \(c_i(w)\), automorphisms \(\phi_i(w)\), packets \(\psi_{i,\eta}=c_i D_{\eta,M}(\phi_i)\) and completing factor \(q'\) of degree \(\le bM\). For \(u,v\in Q_q\mathcal H\) and a Schur \(A_1\in A\), set \(b_{i,\eta}(z)=A_1(z,\phi_i^{-1}(\eta))\). For \(1\le R\le M\),
\[
 \left|\langle A_1 u,v\rangle
      -\sum_i\int\langle b_{i,\eta}\psi_{i,\eta}u,
                            \psi_{i,\eta}v\rangle\,dm(\eta)\right|
        \le \left(R/M+C\sqrt{b^3/R}\right)\|u\|\|v\| .          \tag{MB14}
\]
To prove this write \(u_i=c_i u,v_i=c_i v\) and truncate \(v_i\) to degrees below \(R\) in the recentered shift, calling the result \(v_{i,R}\). By (MB12) the array error is at most \(C\sqrt{b^3/R}\|v\|\). The scalar function
\[
   t\longmapsto
    \langle A_1(z,\phi_i^{-1}(t\phi_i(w)))u_i,v_{i,R}\rangle
\]
is a polynomial of degree below \(R\), with norm at most \(\|u_i\|\|v_{i,R}\|\). Indeed each coefficient of order at least \(R\) carries a factor \(\phi_i(w)^R\), and \(v_{i,R}\perp\phi_i(w)^R\mathcal H\). One may first approximate the symbol \(A_1(z,\phi_i^{-1}(t))\) uniformly by polynomials. At one the error from its Fejér mean of length \(M\) is the derivative there divided by \(M\), bounded by Bernstein's inequality. Before truncation the sum of these Fejér means is exactly the integral in (MB14) by changing \(\eta=t\phi_i(w)\) pointwise in the physical integral. The truncation errors in both expressions are bounded by Cauchy–Schwarz on the arrays since all the physical multipliers and their positive averages are contractions. This proves (MB14), without assuming that a multiplier in \(z\) acts as a constant in the \(w\)-shift model.

For any fixed tolerance \(\tau>0\) we can therefore achieve squared error factor \(\tau\) in (MB13) and error factor \(\tau\) in (MB14) with completing degrees at most \(C_\tau n^4,C_\tau b^4\), by choosing \(L\) of order \(n^3/\tau\), \(R\) of order \(b^3/\tau^2\), and \(M\) of order \(R/\tau\) for \(0<\tau<1\). The packets of (MB13) do not depend on the vector approximated.

## 8. Strict gain at a moving degree under \(s>1\)

Here are the limit and separation details to specify the growth rate in (MB2). With \(p,q\) of positive degrees and \(N=\deg p+\deg q\), consider arbitrary sequences of parents, products, probabilities and unit vectors \(x\in\mathcal H\) with
\[
                     L_N^\gamma\|M_F^*x\|\longrightarrow0 .
\]
Use \(\gamma<1\) from unconditional (MB1). For every sequence of products \(P\) in a **single** variable of degree at most \(C_\tau (1+N)^4\), (MB1) supplies Schur multipliers \(H\in P A\) satisfying
\[
                       M_H^*x=r x+o(1),\qquad r=1/s.             \tag{MB15}
\]
Indeed divide the residual in (MB1) by \(s+\epsilon\), first with fixed \(\epsilon\), then decrease it sufficiently slowly. The logarithm of the enlarged degree is \(O_\tau(L_N)\). Adjoint translates of \(x\) by any contraction multiplier have the same comparison with the same error by commutation. This use of a fixed \(\tau\) before the sequence limit is important.

We repeat the array argument from R237 §§2–3 to make explicit why no packet count is charged. Let \(T=M_p^*, S=M_q^*\). Pass to limits \(\|Tx\|\to a_0,\ \|Sx\|\to b_0,\ \|TSx\|\to c_0\). By (MB15), \(a_0,b_0\ge r\) and \(c_0\ge r\max(a_0,b_0)\), applying the estimate also to the opposing adjoint translate. Write
\[
  t=(c_0^2/r^4-1)^{1/2},\qquad d_0=\sqrt{1-r^2},\qquad
  \Delta=r^2 t^2+2d_0t .
\]
Choose \(H=p A_1,\ K=q B_1\) by (MB15), with \(A_1,B_1\) Schur. Put \(e=Q_p x,\ u=Q_q x,\ v=Q_q A_1x=Q_q A_1u\). Taking the limsup of each left side gives
\[
  \|A_1x-Tx/r\|\le t,\quad
  \|e-(1-rH)x\|,\ \|u-(1-rK)x\|\le rt,\quad
  \|u\|^2-\|v\|^2\le\Delta .
\]
The first squared bound is \(a_0^2/r^2-1\) by expanding using (MB15). Multiplication by \(p\) gives the next estimate, and similarly for \(q\). For the last one use \(\limsup\|u\|\le d_0\) and \(\liminf\|v\|\ge (\sqrt{(d_0^2-r^2t^2)_+}-t)_+\) by comparison to \(Q_q Tx/r\).

Use (MB14) with error factor \(\tau\), abbreviating its packet index to \(j\), and that of (MB13) to \(i\). Since \(\langle A_1 u,v\rangle=\|v\|^2\), expanding the squared norms gives
\[
 \limsup\|(\psi_j(b_j u-v))_j\|_{\rm arr}^2\le\Delta+2\tau,
              \qquad \limsup\|A_1u-v\|^2\le\Delta .
\]
Use the squared partition, replace \(u\) by \((1-rK)x\), and use \(|1-rK|\ge1-r\) to get
\[
 \limsup\|(\psi_j(A_1-b_j)x)_j\|_{\rm arr}
            \le(\sqrt{\Delta+2\tau}+\sqrt\Delta+2rt)/(1-r).
\]

For the common completing factors \(p',q'\), apply (MB15) to \(qq'\), obtaining \(K'\in qq'A\). Take \(y=M_{K'/q'}^*x/r\). Then \(M_{q'}^*y=x+o(1)\), \(\|y\|\le\|Sx\|/r\) and \(\|Ty\|\le\|TSx\|/r\). Expanding gives \(\limsup\|y-q'x\|\le t,\ \limsup\|Ty-q'Tx\|\le rt\). The adjoints of \(q'\bar\psi_j\) are a contraction into the array by physical multiplication followed by orthogonal projection, and commute with \(T\). They send \(q'x\) to \((\psi_j x)_j\), and likewise for \(Tx\). Thus
\[
    \limsup\|(Q_p\psi_j x-\psi_j e)_j\|_{\rm arr}\le(1+r)t.
\]
Next multiply two choices of (MB15) for \(pp'\) and \(qq'\). The resulting Schur \(C\in pp'qq'A\) satisfies \(M_C^*x=r^2x+o(1)\). Put \(y'=M_{C/(p'q')}^*x/r^2\). Then \(M_{p'q'}^*y'=x+o(1)\), \(\|M_F^*y'\|=o(1)\), and \(\limsup\|y'-p'q'x\|\le t\) from \(\|y'\|\le\|TSx\|/r^2\). Use the contraction of adjoints of \(p'q'\overline{\chi_i\psi_j}\), commuting through \(M_F^*\) componentwise. This proves
\[
              \limsup\|(M_F^*(\chi_i\psi_j x))_{i,j}\|_{\rm arr}
                               \le t .                          \tag{MB16}
\]

Set \(e_j=Q_p\psi_j x,\ a_j=(1-rp b_j)^{-1}\). Multiplying the difference by \(1-rp b_j\) and applying the preceding estimates yields
\[
 \begin{split}
 \limsup\|(\psi_j x-a_j e_j)_j\|_{\rm arr}
 &\le E_\tau(t),\\
 E_\tau(t)&=\frac{(1+2r)t}{1-r}
        +\frac{r(\sqrt{\Delta+2\tau}+\sqrt\Delta+2rt)}{(1-r)^2}.
 \end{split}
\]
Apply (MB13) to each \(e_j\) with the same family \(\chi_i\). Since \(\|(e_j)_j\|_{\rm arr}\le1\), this gives an array of one-direction profiles \(a_j f_{ij}\) at distance at most \(E_\tau(t)+\sqrt\tau/(1-r)\) in limsup from \((\chi_i\psi_j x)_{i,j}\). All maps on each finite union of parameter circles are continuous for each test. The scalar \(a_j(z)\) preserves each one-direction shift space. Apply [R235 (CL2)](2026-12-26-strict-loss-bound-for-crossing-a-graph.md) with output dimension one to each profile. This is the disk corona estimate on the projection of the pure shift symbol onto a single coefficient direction, whose pointwise lower bound follows from the disk inverse for \(F(z,\cdot)\). With constant \(C_1=C(1,m,\delta)\) from that estimate and (MB16) we obtain
\[
    1\le(1+C_1)(E_\tau(t)+\sqrt\tau/(1-r))+C_1 t .
\]
Let \(\tau\downarrow0\) after the limits. The right side at \(\tau=0\) increases strictly from zero to infinity, so \(t\ge t_0\) for exactly the number of R237 (DG11). Thus \(\liminf\|M_{pq}^*x\|\ge1/R_*\).

Finally, for every \(a>R_*\) there is a finite constant \(K_a\) independent of degree with
\[
        1_{\mathcal H}\le K_a^2 L_N^{2\gamma} M_F M_F^*
                                      +a^2 M_{pq} M_{pq}^* .
\]
Otherwise take \(K_a\to\infty\) and violating unit vectors, contradicting the liminf just proved. For each probability, the adjoint of the scaled row operator times the inverse of its product with that adjoint, applied to \(1\), gives an integrated solution of cost \(\int(|G|^2/(K_a L_N^\gamma)^2+|H|^2/a^2)\le1\). Approximate by algebra columns and correct the equation using a fixed individual algebra inverse of \(F\), available by the maximal ideal theorem. Thus for each probability the infimum of this integral over exact algebra solutions is at most one. For fixed data the continuous real majorants of these costs form a convex upward closed set. Separation from the open set strictly below \(1+\xi\) would produce a probability contradicting the infimum. This is the separation in [R166 (GR3)](2026-12-26-graph-residual-and-slice-coefficient.md) with the scale \(L_N^\gamma\) included. Take \(a\) and then \(\xi>0\) with \(a\sqrt{1+\xi}\le R_*+\epsilon\). This proves (MB2).

## 9. Consequences for the distance test

* Under \(s\le1\), the factor-one conclusion of R319 (NPA5)–(NPA8) now holds for **arbitrary moving** finite Blaschke denominators of total degree \(n\) satisfying \(L_n\le \rho^{-A_0}\) for any fixed \(A_0>0\), where \(\rho\) is the error in the regular tests there. Indeed use \(\gamma<1/A_0\) at fixed slack in (MB2), then decrease the slack after the sequence limit. This removes the restriction to coordinate powers in the last bullet of R319 §4. The distance estimate is against the entire shifted analytic space, with no bound on the coefficients of its elements.
* Multiplication of (MB1) by \(I^k\), applied with product \(I^D\), yields \(I^k=FG+I^{k+D}H\) with the same residual coefficient and column cost \(C_\epsilon L_{D\deg I}^\gamma\), uniformly in \(k\ge0\). Likewise arbitrary preceding inner factors in the algebra can be multiplied into (MB2). It is **the total added degree** that is charged here. The relative bound of [R233 (ECI6)](2026-12-26-exact-division-from-a-carleson-integral.md) for geometrically restricted products, or the ratio dependence of R240 for monomials, can be substantially better.
* With zero initial power no bounded budget independent of the added degree has been proved. Under failure one cannot have uniformly bounded \(G,H\) for arbitrary finite Blaschke products in \(1=FG+IH\), since the subfamily \(I=z^D,\ D\to\infty\) gives a bounded inverse by normal limits for each parent. For the delayed test \(I=FG+I^2H\), [R232 (RIT4)–(RIT5)](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md) gives the corresponding obstruction under failure via \(I=\beta_c(z^N)\) tending locally to a small nonzero constant in modulus at fixed \(c\). The estimates below address positive initial powers.

## 10. Positive initial powers with arbitrary multiplicity

Here is a complementary estimate. For \(I\) of degree \(n\ge1\), \(k,D\ge1\), and \(J=1+\log(1+D/k)\), one has
\[
      I^k=FG+I^{k+D}H,\qquad
      \|G\|_\infty\le C(L_n+J)^\kappa,\qquad
      \|H\|_\infty\le C.                                        \tag{MB17}
\]
Use some \(\kappa<1\) unconditionally and any \(\kappa>0\) at \(s\le1\). The coefficient here is unspecified. Section 11 improves it to \(1+\epsilon\) at \(s\le1\) with every positive exponent. In addition, for **each** \(a_0>0\) both costs in (MB17) are bounded by \(C_{a_0}\) in the range \(k\ge D n^{a_0}\), independently of degree. The near-unit bound will also hold at bounded cost in this range under \(s\le1\).

Use the smooth positive density function
\[
    W(z)=\sum_i(1-|\phi_i(z)|^2)
        \asymp\sum_i\frac{d s_i}{(d+\tau_i(\theta))^2}.
\]
Here \(d=1-|z|\), as in §2. We have \(d|\nabla W|\le C W,\ |I|^2\le e^{-W},\ 1-|I|^2\le W\). No restriction (MB3) is made. Two observations replace the monotone layers.

1. For \(0<u\le v\), the density \(d^{-1}\mathbf1_{\{u\le W\le v\}}\) is admissible with constant \(C(L_n+\log(v/u))\). In a box of length \(b\), at a fixed angle set \(h=\min_i\tau_i(\theta)\). Below depth \(h\), \(W\) is comparable to \(d\sum_i s_i/\tau_i^2\), so the integral in logarithmic depth there is \(O(1+\log(v/u))\). The remaining integral is at most \(\log_+(b/h)\). The angular length in the base where \(h<b e^{-t}\) is at most \(C b\min(1,n e^{-t})\), proving the estimate by integration. In particular on \(W\ge v\) with \(k v\ge1\), the density \(d^{-1}|I|^k\) restricted there is admissible with constant at most \(C L_n e^{-kv/2}\) by dyadic summation in \(W\).

2. The set \(u\le W\le v\) has a cover by strips of §3 with uniform packing (MB5) and parameter \(\eta=c u/((1+n)v)\). To prove it, flag dyadic arcs \(K\) of length \(l\) whose rectangle at depths \([l/2,l]\) meets the set. Select in order of decreasing length, skipping a flag if it lies in an already selected interval \(H\) and \(l\ge\eta |H|\). Its rectangle is then already covered by the strip of \(H\). The flags are finite for each individual instance. Call a flag far if every direction \(\omega_i\) has angular distance at least \(5l\) from \(K\) in normalized circle length. On the whole box below a far flag \(W\) is comparable to \(d\) times a fixed positive number by the denominator formula. Thus a selected far flag has no selected descendants, since at depths below \(\eta l\) the value is at most \(C\eta v<u\) for small fixed \(c\). Far selections are disjoint. At each length there are at most \(C n\) other flags by counting root directions. Below any maximal selected interval of length \(l\) in a test arc, those non-far strict descendants have total length at most \(C n\eta l\) by summing all scales below \(\eta l\). This proves (MB5). The argument of §3 therefore supplies a column \(A_0\) with \(F A_0=1\) on this set, with norm and derivative admissibility constant \(C(L_n+\log(v/u))^\kappa\). Moreover the sum \(P\) of its partition weights lies in \([0,1]\), has uniformly admissible gradient and satisfies \(F A_0=P\) everywhere.

To apply these observations take \(b_0>0\) fixed and
\[
       U=1/(8D),\qquad u=U(e+n)^{-b_0},\qquad
       v=\max(u,4 L_n/k).
\]
Choose a smooth cutoff \(\theta\) equal to zero for \(W\le u\), one for \(W\ge U\), with gradient at most \(C/(b_0 L_n d)\) in between, by rescaling \(\log W\). Its gradient is uniformly admissible by observation 1, allowing constants depending on \(b_0\). Use observation 2 on \([u,v]\), and take \(A_*=A_0+(1-P)a\) with \(a\) the smooth inverse of §2. Then \(FA_*=1\). Its norm is at most \(C_{b_0}(L_n+J)^\kappa\), since \(\log(v/u)\le C_{b_0}(L_n+J)\). On \(W\ge u\) the density \(|I|^k|\bar\partial_z A_*|\) has the same admissibility bound. Indeed the only uncontrolled derivative, \((1-P)\bar\partial_z a\), vanishes on \([u,v]\), and above \(v\) use observation 1 and \(kv\ge4L_n\).

For the augmented row \(D_0=(F,I^{k+D})\) take
\[
        Y=(\theta I^k A_*,(1-\theta)I^{-D})^{\mathsf T},\qquad
        V=(a,0)^{\mathsf T}.
\]
The last entry is extended by zero near the zeros. We have \(D_0Y=I^k,\ D_0V=1\). On \(W\le U\), \(|I|^{-D}\le (1-1/(8D))^{-D/2}\le C\). Thus the first block of \(Y\) and its derivative cost \(C_{b_0}(L_n+J)^\kappa\) in supremum and admissibility respectively, while its last component and derivative cost \(C_{b_0}\) alone. Solve
\[
          \bar\partial_z Z=V\wedge\bar\partial_z Y
\]
entrywise by §2. Since \(V\) has zero last entry, every component involving the last index costs only \(C_{b_0}\). Now \(Y-\iota_{D_0}Z\) is an analytic lift with precisely the bounds (MB17). All correction data are compactly supported in the open disk for each choice. The last entry near the boundary is already analytic there.

For \(k\ge D n^{a_0}\) choose \(b_0=a_0/2\). Then \(ku\ge c_{a_0} n^{a_0/2}\) and one can use \(A_*=a\) directly. The weighted derivative on \(W\ge u\) is uniformly admissible by observation 1, since \(L_n e^{-k u/2}\) is bounded. If \(ku<1\) add the range \([u,1/k]\), where both \(L_n\) and \(\log(1/(ku))\) are bounded in terms of \(a_0\). This proves the asserted degree-independent costs.

## 11. Near-unit coefficients for arbitrary positive powers at the non-strict endpoint

Assume \(s\le1\). For every \(\gamma,\epsilon>0\), every finite Blaschke product \(I(z)\) of degree \(n\ge1\), and all \(k,D\ge1\), there are solutions
\[
 \boxed{\quad I^k=FG+I^{k+D}H,\qquad
    \|G\|_\infty\le C_{\gamma,\epsilon}
         [L_n+1+\log(1+D/k)]^\gamma,\qquad
    \|H\|_\infty\le1+\epsilon .\quad}                           \tag{MB18}
\]
For each fixed \(a_0>0\), \(k\ge D n^{a_0}\) also permits \(\|G\|_\infty\le C_{a_0,\epsilon}\). These assertions extend to either coordinate and to fixed products by multiplying identities, reducing slacks first. This extends the positive-power estimate for angularly restricted products in R233 in the direction of a degree-dependent rate. The dependence in R233 is better on its geometric class.

**Excluding intermediate moduli with a logarithmic budget.** Fix \(\beta>0\). For \(p=I^k\) and \(\lambda\) in a fixed closed annulus \(0<c\le|\lambda|\le C<1\) we first claim
\[
                 1=F G_\lambda+(p-\lambda)Y_\lambda,\qquad
  \|G_\lambda\|_\infty\le C' L_n^\beta,\qquad
                      \|Y_\lambda\|_\infty\le C'.              \tag{MB19}
\]
Use [R107 (UL4)](2026-12-26-uniform-division-on-moving-levels.md) with different bounds on its two blocks. For each root \(b^k=\lambda\) apply (MB1) to the degree \(n\) product \(\beta_b(I)=(I-b)/(1-\bar b I)\), with fixed slack, obtaining \(1-FG_b=\beta_b(I)Y_b\), \(\|G_b\|_\infty\le C_\beta L_n^\beta,\ \|Y_b\|_\infty\le2\). Take
\[
       l_b(t)=\left(\frac{t^k-\lambda}{k b^{k-1}(t-b)}\right)^2.
\]
These interpolate the individual labels, and \(\sum_b |l_b(t)|\le c^{-2}\) for \(|t|\le1\) by expanding the quotient before squaring as \(k^{-1}\sum_{j<k}(t/b)^j\) and using discrete Fourier orthogonality. Thus \(G_\lambda=\sum_b l_b(I)G_b\) has the asserted norm, and
\[
    1-FG_\lambda=(1-\sum_b l_b)(I)+\sum_b l_b(I)\beta_b(I)Y_b .
\]
Every scalar coefficient vanishes at every root, hence divides by \(t^k-\lambda\) in the disk algebra before substitution. On the circle the sum of the moduli of the quotients is bounded by \((1+2c^{-2})/(1-C)\). This proves (MB19).

Use regular torus probabilities with densities bounded above and below by positive constants for each test, with no uniformity required. Work along any sequence of unit vectors \(x\in\mathcal H\) satisfying \(L_n^\beta\|M_F^* x\|\to0\), with the powers and degree free to vary. Denote the Wold function of a vector \(v\) for the first shift by \(X_v\), and put
\[
             Jv=X_v',\qquad d\omega=\log(1/|z|^2)dA_0(z).
\]
We use [R002 (P9)–(P10)](2026-12-26-physical-projections.md) in the following precise form. For bounded \(v\) with \(\|M_F^* v\|\to0\), and any uniformly bounded moving disk multiplier \(h(z)\),
\[
   \|Jv\|_{L^2(\omega)}^2=\|v\|^2+o(1),\qquad
   J M_h^*v=\bar h\,Jv+o_{L^2(\omega)}(1).                      \tag{MB20}
\]
The derivative map is contractive for every vector by Green. The first formula follows from the vanishing first coefficient in (P3), the second from (P9) by scaling. In that proof (P7) bounds the maximal Poisson discrepancy independently of the disk multiplier, (P8) uses the uniform Carleson bound of \(\log(1/|z|^2)|h'|^2dA_0\), and Green's formula on increasing radii gives (P9). The regularity assumption here ensures purity. This step only uses first-coordinate symbols \(h\), not a representation of arbitrary bidisk actions as normal.

For each fixed \(\lambda\) in the annulus, \(v_\lambda=M_{Y_\lambda}^* x\) is uniformly bounded and singular by adjoint commutation. Applying (MB19) to \(x\) by adjoints, then (MB20), gives
\[
       Jx=\overline{(p-\lambda)}Jv_\lambda+o_{L^2(\omega)}(1).
\]
In particular for each fixed \(h_0>0\),
\[
      \limsup \int\frac{\|Jx(z)\|^2}{|p(z)-\lambda|^2+h_0^2}
                     \,d\omega(z)\le (C')^2 .                   \tag{MB21}
\]
No measurable selection of \(v_\lambda\) is needed. The left integrals before the limsup are continuous in \(\lambda\) and bounded by \(h_0^{-2}\). Integrate in \(\lambda\) over the annulus and use reverse Fatou at this fixed \(h_0\). If \(|p|\) lies in a compact subannulus of its interior, the inner area integral of the kernel is at least \(c'\log(1/h_0)\) for small \(h_0\), by integration on a disk centered at \(p\) of fixed positive radius. Thus the limsup of the \(\|Jx\|^2 d\omega\) mass on that subannulus is zero by taking \(h_0\downarrow0\) last. Exhausting the open punctured disk by such annuli and using (MB20) for \(p,p^2\) proves
\[
               \|M_p^*x\|^2-\|M_{p^2}^*x\|^2=o(1).             \tag{MB22}
\]
Indeed the scalar integrand \(|p|^2(1-|p|^2)\) is uniformly small off a sufficiently large compact annulus. The logarithmic budget controls the error in (MB19), while the uniform bound on its second block is needed in (MB21).

**From (MB22) to exact division.** For each \(\zeta>0\) there is \(K_\zeta\) such that, on all regular laws,
\[
 M_p M_p^*\le (K_\zeta L_n^\beta)^2 M_F M_F^*
                       + M_{p^2}M_{p^2}^*+\zeta^2 1_{\mathcal H}.
\]
Otherwise violating unit vectors with \(K_\zeta\to\infty\) contradict (MB22). It follows as in [R231 (MDA4)](2026-12-26-moving-monomial-actions-and-delayed-slices.md) that
\[
        p=F G+p^2 H+E,\qquad
        \|G\|_\infty\le C_\zeta L_n^\beta,\quad
        \|H\|_\infty\le1+\zeta,\quad \|E\|_\infty\le2\zeta .     \tag{MB23}
\]
To detail the regularity passage, factor the right side as \(D_1D_1^*\) with the three scaled blocks. Then \(D_1^*(D_1D_1^*)^{-1}M_p1\) has norm at most one. Approximate in the analytic closure by algebra functions and put any equation error back in \(E\), giving infimum of integrated squared scaled cost at most one. For an arbitrary probability convolve with a bounded approximate identity in a small neighborhood of the identity and mix in an arbitrarily small Haar part. A rotation in that neighborhood achieves cost at most \(1+o(1)\) for the approximating algebra solution against the original law by averaging. Rotating the equation and returning the original data changes \(E\) by \(o(1)\) in that law's second norm by uniform continuity of \(p,p^2,F\) and the integrated budgets. The data and all scale constants are fixed in this step. Hence the same infimum bound holds for every probability. Separation as in §8 gives (MB23) by choosing small slack. This argument applies unchanged with \(p^2\) replaced by any other specified inner product in the same inequality.

Use (MB17) with added power \(k\), exponent \(\kappa=\beta\), to get \(p=FY+p^2 L\), where \(\|Y\|_\infty\le C L_n^\beta,\ \|L\|_\infty\le C\). The identity
\[
          p(1-pH)=F Y(1-pH)+p L(FG+E)
\]
allows moving \(pLE\) to the left and dividing by \(1-LE\). This gives the exact doubled-power identity with cost \(C_{\beta,\epsilon} L_n^\beta\) and coefficient at most \(1+\epsilon\), by choosing \(\zeta\) small enough. No estimate on the growth of \(K_\zeta\) is used.

For all positive indices \(a\) use these doubled identities to form \(P_a=I^a H_a\) with \(I^a(1-P_a)=F G_a\). For \(a\le b\), \(P_b(1-P_a)\) lifts via \(I^{b-a}H_b G_a\). For \(a\le b\le2a\), \(P_a(1-P_b)\) lifts via \(H_a(G_a(1-P_b)+I^{2a-b}H_aG_b)\). All such costs are \(O(L_n^\beta)\) at fixed slack. Subtraction gives the neighboring differences. Use the balanced polynomial blend of P01 (16)–(18) on \(k,2k,4k,\ldots,k+D\) with the last endpoint truncated exactly. For a middle cutoff \(P_b\) the coefficients on the left and right differences are \(1-h_1(P_b),h_1(P_b)\), since the order here is reversed from §5. Corrections use the ordered products just checked, so for any \(\nu>0\) the final lift of \(P_k-P_{k+D}\) costs \(C_{\beta,\nu} L_n^\beta J^{\log_2(1+\nu)}\). Take the initial slack small enough for the polynomial and the desired last bound. Multiply this lift by \(I^k\) and add \(G_k\), leaving last coefficient \(I^k H_{k+D}\). Choose \(\beta+\log_2(1+\nu)<\gamma\). This proves (MB18).

**A uniform range with many more preceding than added powers.** Suppose \(k\ge D n^{a_0}\). Fix \(\zeta>0\) small. For sufficiently large \(n\) put \(b=\lceil D n^{a_0/2}\rceil\). For these degrees there is a uniform budget giving
\[
      I^b=F G+I^{b+D}H+E,\qquad
        \|H\|_\infty\le1+\zeta,\quad\|E\|_\infty\le2\zeta .
\]
Indeed along every regular singular sequence with \(n\to\infty\), (MB20) alone shows \(\|M_{I^b}^*x\|^2-\|M_{I^{b+D}}^*x\|^2=o(1)\), since
\[
       \sup_{0\le t\le1} t^{2b}(1-t^{2D})\le D/(b+D)
\]
by maximization. Failure of an operator inequality with fixed \(\zeta\) for all sufficiently large degrees at some finite common budget would give violating unit vectors with degrees and budgets both tending to infinity. Repeat the proof of (MB23), this time with no logarithmic factor.

For large \(n\) one has \(k\ge b n^{a_0/3}\), so the uniform range of (MB17) gives \(I^k=FY+I^{k+b}L\) at bounded cost independently of \(\zeta\). Use
\[
       I^k(1-I^D H)=F Y(1-I^D H)+I^k L(FG+E).
\]
Choose \(\zeta\) first small enough for absorption using this uniform bound, then the lower degree threshold. Move \(I^kLE\) to the left and divide by \(1-LE\). This gives the claimed uniform budget with coefficient \(1+\epsilon\) above the threshold. Below it (MB18) already gives a uniform bound since \(D/k\le1\).

**Scope.** At \(s\le1\), (MB18) and its uniform range imply the bound with \(1+\log(1+nD/(k+1))\) in place of \(L_n+1+\log(1+D/k)\), up to the constant. Use \(a_0=1/2\) for \(k\ge D\sqrt n\). Otherwise \(nD/(k+1)\ge\sqrt n/2\), and this logarithm controls both terms. The same comparison holds for (MB17) with the unspecified coefficient. Thus the degree and power ratio need not be paid separately when a positive initial power is present. The unresolved range for a single bounded cost includes \(k=D=1\) with unbounded degree, exactly where the conditional obstruction of R232 applies. One next test is whether the uniform sufficient condition \(k/D\ge n^{a_0}\) can be reduced to a prescribed slower divergent function, for instance \(\log(e+n)\). The gradient estimate of §10 would then pay a factor of order \(\log n/\log\log n\). The unrestricted quadratic approximation, strictness and full theorem remain open.
