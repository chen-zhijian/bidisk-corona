# R449. Ordered angular corrections on several moving covers

28 December 2026, approximation. Working proof. The constant controlling the residual in (OA1) below is independent of the accuracy. Only the column and the two scale cutoffs are allowed a worse dependence. This distinction permits the passage to arbitrarily many dyadic layers.

## 1. Local statement

Use normalized Haar, Euclidean norms and the bidisk algebra. Fix \(m,\delta\), \(\delta\le |F|\le 1\) throughout the closed bidisk. Write \(\pi_{u,T}\) for the circle Poisson probability at \((1-1/T)u,\ |u|=1,\ 1\le T<\infty\), using the point mass for \(T=\infty\). Distances below are angular.

Take \(p,D\ge1\) integers. On level \(j\), \(1\le j\le p\), take the boundary roots of a monic polynomial in \(w\) with bounded analytic coefficients in \(z\), roots in the closed disk inside, distinct and unimodular at a.e. first boundary point. Require at most \(b\) roots of that level in each equal half-open \(D\)-cell. There is no separation between levels. For every \(0<\tau<1\) there is a Laurent column \(Q\) such that, for constants \(C=C(m,\delta,b)\) and \(K=K(m,\delta,b,p,\tau)\ge1\),
\[
 \begin{split}
 &\|Q\|_\infty\le K,\qquad w^{\lceil KD\rceil}Q
     \text{ belongs to the closure specified below},\\
 &\|1-FQ\|_\infty\le C\exp(C\sqrt p),\\
 &\|1-FQ\|_{L^2(\pi_{u,T})}\le\tau
       \qquad (u\text{ any of these roots},\ KD\le T\le\infty).
 \end{split}                                                    \tag{OA1}
\]
Use essential supremum in \(z\) and supremum in \(w\). The last assertion holds at almost every \(z\) with a common full set. The closure is uniform in this norm of polynomials in \(w\) with \(H^\infty_z\) coefficients. All factors are finite in the scale and level indices for each fixed input.

The one-cover result is [R265 (AC2)](2026-12-27-r265-arbitrary-widths-and-moving-clusters.md). Direct multiplication over levels can cost \(C^p\) in the residual. Below, after a correction is made at distance of order \(1/n\), its residual carries enough powers to localize all subsequent corrections to a much smaller neighborhood. The order of the levels is averaged **after** forming the columns.

## 2. Delayed pieces with a local estimate

Suppress \(z\). For any preassigned large integer \(L\) we have a matrix \(V(w,t)\) with
\[
 E(w,t)=F(t)-F(w)V(w,t)=\sum_{n=0,2,4,8,\ldots}e_n(w,t),
 \qquad e_n\in w^{Ln}A(\mathbb D^3)^{1\times m}.
 \tag{OA2}
\]
For \(r={\rm dist}(w,t)\) on the torus and arbitrary small \(\kappa>0\),
\[
 |e_0|\le C r+C\kappa,\quad |e_n|\le C\min(nr,1/(nr))\ (n>0),
 \qquad \sum_n |e_n|\le C.                                    \tag{OA3}
\]
At \(r=0\) use zero in the minimum. Given any finite \(B\ge1\) and \(0<\xi<1\), we can also require
\[
 \sup_{u,t,T}\left\|\sum_{n>0:\ T\le B n}|e_n(\cdot,t)|
                     \right\|_{L^2(\pi_{u,T})}\le\xi .           \tag{OA4}
\]
The sum is empty at infinity. The constants in (OA3) are independent of \(L,B,\xi,\kappa\). The bound on \(V\) can depend on these parameters.

Indeed apply [R168 (AS1)–(AS2)](2026-12-26-angular-sum-on-any-analytic-graph.md) with \(t\) independent to a polynomial Fejér approximation \(P\) of \(F\) in the second variable with error \(\le\kappa\). Thus \(P(w)-P(t)=\sum D_n,\ D_n=w^n d_n\), with the bounds in (OA3) without \(\kappa\). Leave \(D_0\) uncorrected. For \(n>0,\ q=n/2\), use
\[
 Z_q=w^q-FY_q,\qquad w^q=FG_q+w^{Ln}H_q,\qquad
 W_n=w^qY_q+ Z_qG_q .
\]
Use [R258 (UL1)](2026-12-26-uniform-local-errors-for-a-delayed-target.md) and the unconditional [R359 (LRC1)](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md) in the second coordinate. In particular \(\|Z_q\|_\infty+\|H_q\|_\infty\le C\) independently of \(L\), and \(\|G_q\|_\infty\le C_L\) independently of \(n\). Then
\[
 V=I-\sum_{n>0} W_n d_n,\qquad e_n=-Z_q w^{Ln}H_q d_n\ (n>0),
 \qquad e_0=-D_0+(F-P)(t)-(F-P)(w).
\]
These give (OA2)–(OA3) with a bound for \(V\) by absolute summation on the torus. In (OA4) the terms \(n>R T\) cost \(C/\sqrt R\) by the density bound \(CT\) and integration of the squared minimum in (OA3). For \(T/B\le n\le RT\) there are \(O(1+\log(R B))\) terms and the norm of \(Z_q\) is arbitrarily small uniformly by (UL1)–(UL2), since \(T\le 2Bq\). First choose \(R\), then the common budget in (UL1). No upper estimate for that budget is needed.

## 3. Masks at a working scale

Fix \(0<\epsilon<1/10\), to be made small depending only on \(p,\tau\) and the fixed data. At every working scale \(s\ge D\), for each level use masks \(\chi_i=\chi_s(u_i/w)\) on its roots. They can be chosen as polynomials of degree \(\le C_\epsilon s\) so that
\[
 \sum_i|\chi_i|\le C_b,\qquad
 \prod_i|1-\chi_i|\le 1+\epsilon,\qquad
 |1-\chi_i|\le\epsilon\quad(r_i\le a/s),\qquad
 \sum_{r_i>h/s}|\chi_i|\le\epsilon,                            \tag{OA5}
\]
where \(r_i={\rm dist}(w,u_i)\), \(0<a<h\), and \(h<1\) is allowed arbitrarily small before choosing \(a\). Constants in the degree may also depend on \(h,b\).

To see this, take \(A_l(y)=(1+l(1-y))^{-1}\) and start with \(A_l A_{l/J}\) at \(l=M s\). Each factor has a geometric Taylor series with nonnegative coefficients summing to one. On the circle \(|1-A_l|\le1\) and \(|A_l(1-A_{l/J})|\le1/J\). Truncating each geometric probability to a sufficiently large constant times its mean plus one and renormalizing changes the value by an arbitrarily small relative error, by the exact geometric sum. The product has modulus at most one and is bounded by \(C J/(1+lr_i)^2\) using \(l/J\ge1\). There are \(O(b)\) roots within \(1/D\); in successive shells of length \(1/D\) there are \(O(b)\) per shell. Thus the sum outside \(h/s\) is at most \(C b J/(M h)^2\). Take \(J\) large and the truncation errors small for the \(O(b)\) nearby factors, then \(M\) large enough for the rest, with slack for the product estimate. Bernstein and value one at the center give \(a\). This keeps \(C_b\) independent of all these choices.

## 4. One step and the analytic recursion

For each level independently, take the weak inverses \(g_I\) of [P01 (5)–(6)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) on ordered distinct tuples \(I=(i_1,\ldots,i_l)\) of that cover. Thus
\[
 (\bigotimes_{i\in I}F(u_i))g_I=1,\quad |g_I|\le C^l,\qquad
 \sum_I g_I\prod_{a=1}^l u_{i_a}^{k_a}\in H^\infty_z\quad(k_a\ge0).
\]
The last sum is for fixed length. No compatibility between inverses of different sizes is assumed. As in (AC4) telescope the difference of the two tensor products to get a column \(U_I\) with
\[
 FU_I=1-(\bigotimes_{i\in I}E(w,u_i))g_I,\qquad
 \|U_I\|\le (1+\|V\|_\infty)C^l .
\]
Write
\[
 c_I=\frac{1}{l!}\prod_{i\in I}\chi_i\prod_{k\notin I}(1-\chi_k),
 \qquad c_\varnothing=\prod_i(1-\chi_i).
\]
Use \([c_I]\) for the expansion through total degree \(J_0\) in the masks, including the empty case. Their sum is still one identically. By (OA5)
\[
 \sum_I C_1^{|I|}|c_I|\le C_2,\qquad
 \sum_I C_1^{|I|}|[c_I]-c_I|
       \le\sum_{l>J_0}\frac{((1+C_1)C_b)^l}{l!}\le\epsilon        \tag{OA6}
\]
for any fixed sufficiently large \(C_1=C_1(m,\delta)\), choosing \(J_0\) after it. This follows by summing over underlying subsets, then the subsets coming from the selected tuple. Choose \(C_1\) to absorb the tensor bounds and all absolute sums of pieces below.

At a visit to this level at scale \(s\), define
\[
 U=\sum_{I\ne\varnothing}[c_I]U_I,\quad b_0=[c_\varnothing],
 \qquad P_n=\sum_{I\ne\varnothing}[c_I]\,
 (e_n(w,u_{i_1})\otimes\bigotimes_{a=2}^{|I|} E(w,u_{i_a}))g_I .
\]
Only the first vertex is marked. Then
\[
 1-FU=b_0+\sum_{n\ge0}P_n,\qquad
 |b_0|\le1+2\epsilon,\quad \sum_n|P_n|\le C,\qquad
 \|U\|_\infty\le C(1+\|V\|_\infty).                            \tag{OA7}
\]
There is an integer \(M\) depending only on the mask and truncation choices such that \(w^{Ms}U,w^{Ms}b_0,w^{Ms-Ln}P_n\) belong to the closure in Section 1. Indeed each term has at most \(J_0\) mask factors. Symmetric sums in unselected roots are polynomials in the full elementary symmetric functions and the selected roots, by division of generating functions at zero. Approximate the other analytic factors, after taking out the indicated powers, by polynomials and use the moment property of \(g_I\). In particular this works for each \(P_n\) separately since the mark is a fixed tuple position. **Now** take \(L\ge p M\) in (OA2). There is no dependence of \(M\) on \(L\).

Fix a permutation of the \(p\) levels. Start at scale \(D\) with residual one and column zero. For a current residual summand \(R\) at scale \(s\) add \(R U\) to the column. Replace \(R\) by summands
\[
 R b_0\quad\text{at scale }s,\qquad
 R P_n\quad\text{at scale }n\text{ if } n>s,\qquad
 R P_n\quad\text{terminal if }0\le n\le s .                     \tag{OA8}
\]
Terminal terms are left in the residual and never used again. Process the next level on each continuing term. The final sum is exactly one minus \(F\) times the resulting column. Initially allow \(p M D\) negative powers. With \(l\) visits remaining, each continuing \(R\), after multiplication by \(w^{p M D}\), has at least \(l M s\) powers available. The empty step spends at most \(M s\); a marked step gives back \(L n\). This proves the invariant and the degree bound including the contributions to the column. By (OA7) the sum of absolute values of all residual terms after any number of visits is at most \(C^p\), hence the column bound is uniform for fixed parameters. The average of the columns over permutations has the same properties.

## 5. Bounding the averaged residual

The following eliminations are only for estimating absolute sums at a fixed pair of boundary points. They are **not** selections used in the column. In the nonempty terms replace truncated by full mask coefficients, and retain just the terms with
\[
 0<r_{i_1}\le h/s,\qquad n>0,\qquad 1/S\le n r_{i_1}\le S.     \tag{OA9}
\]
The discarded absolute sum at one visit is \(\le C\epsilon\) by taking \(S\) sufficiently large in terms of \(\epsilon\), then \(h<1/(2S)\) sufficiently small and \(\kappa\le\epsilon\). Indeed (OA6) controls truncation, (OA5) and the subset expansion control a marked root outside \(h/s\), and (OA3) with the dyadic sum gives \(C/S\) for the positive scales outside the indicated interval. The zero piece costs \(C(h+\kappa)\). A root at distance zero has no positive pieces. Hence the total contribution of the discarded terms with their possible continuations is at most \(p C^{p+1}\epsilon\), by (OA7) or its full-mask bound, expanding at the first discard. Take \(\epsilon\) sufficiently small that this is at most \(\tau/10\) and \((1+2\epsilon)^p\le2\).

For a retained visit, \(n>s\) and the next retained marked root has distance at most \(h/n\le h S r_{i_1}<r_{i_1}/2\). There are at most \(C b\) possible marked roots per level, since \(s\ge D\). For any choice of \(k\) marked levels and one such root on each, their strictly decreasing distances specify at most one relative order. Its probability under a uniform permutation is \(1/k!\). For each compatible order the absolute sum over all pieces with these marks costs at most \(2 C^k\), using (OA7) for nonempty steps with the full coefficients, and \((1+2\epsilon)^p\le2\) for all empty ones together. Thus the averaged absolute sum of the retained terms is bounded by
\[
  2\sum_{k=0}^p {p\choose k}\frac{(C b)^k}{k!}
       \le 2\sum_{k\ge0}\frac{(C b p)^k}{(k!)^2}
       \le 2\exp(2\sqrt{C b p}).                               \tag{OA10}
\]
This proves the middle estimate of (OA1) without any assumption on collisions even between entire covers. It does not bound the sum of the column norms by the same expression.

## 6. Small error on every prescribed law

Fix a permutation, a root \(u\) on level \(j\) and \(T\ge B D\), allowing infinity. We can use bounds \(C^p\) in this part of the proof. Choose \(R_0\) so large that the set \({\rm dist}(w,u)>R_0/T\) costs at most \(\tau/10\) in residual norm by (OA7) and the Poisson tail. For infinity use \(w=u\). Take \(B>R_0\) sufficiently large below and use (OA4) at that \(B\). On the remaining set \({\rm dist}(w,u)\le1/D\).

First pay for paths crossing to a scale \(n\) with \(T\le B n\) **before** visiting \(j\). Use (OA9) up to the first crossing and (OA7) thereafter; all discards even with continuations were already bounded by \(\tau/10\). At the crossing visit the sum, before multiplication by incoming coefficients, is bounded by
\[
 C\sum_{t:\ {\rm dist}(t,u)\le2/D}
          \ \sum_{n>0:\ T\le B n}|e_n(w,t)|.
\]
Indeed a retained mark must have \({\rm dist}(w,t)\le h/D\); after that mark is fixed the remaining subset sum is bounded by (OA6). The sum is over roots on that visiting level, hence at most \(C b\) possible \(t\), **fixed before integration in \(w\)**. This bound is common to every incoming \(s\); their incoming absolute coefficients sum to at most \(C^p\) pointwise. By (OA4) the total crossing contribution is \(\le p C^{2p+2} b\,\xi\) in norm. At infinity it is empty.

In the remaining paths the visit to \(j\) occurs at \(s\le T/B\). There was no retained terminal step. For this visit use all terms of (OA7). In the full-mask expression, all terms missing \(u\), including the empty term, contain \(1-\chi_u\) and together have absolute sum \(\le C\epsilon\) if \(B\ge R_0/a\). The terms containing \(u\) have absolute sum at most \(C\sum_n|e_n(w,u)|\) whether or not \(u\) was marked. The truncation adds \(\le C\epsilon\). By (OA3) on this set the zero and positive terms with \(n<T/B\) cost at most \(C(\kappa+R_0/B)\), using a geometric sum. For \(T=\infty\) all the positive terms at \(u\) vanish. The remaining terms cost \(\xi\) in norm by (OA4). Again these are common bounds over incoming scales. Multiplying by the total incoming and continuation bounds gives a cost at most \(C^{2p+2}(\epsilon+\kappa+R_0/B+\xi)\). Decrease \(\epsilon\) in the initial choices to handle this as well. Thus one first fixes the small discard tolerance, the angular, mask, truncation and delay parameters, then \(R_0,B\), then \(\xi,\kappa\) and the budgets in Section 2. These estimates sum to less than \(\tau\). The assertion survives averaging by convexity. Enlarge \(K\) to cover \(B,pM\) and the column bound. This proves (OA1).

## 7. Checks and remaining use

With identical roots on many levels, a retained chain cannot mark the same position twice. With arbitrarily close but distinct roots the order count still applies. The proof never takes absolute values of the *analytic* moment sums before establishing their power divisibility. Paying for the negative masks with the mark \(n\) itself at the same visit would be invalid; they are paid for at the preceding visit or from the initial allowance. The upper bound in (OA10) is needed only for the pairing. For example a bound involving the budget of (OA4) in (OA10) would leave a circular choice of the window in R262.

The next step is to insert (OA1) over fixed windows of dyadic layers in [R262](2026-12-27-r262-broadened-laws-at-every-dyadic-scale.md), using the count measure of each analytic cover in the positive masks and retaining the actual conditional masses for the estimates. This argument does not construct analytic covers of arbitrary conditional measures.
