# R439. Bounded total mixed columns on overlapping bands

28 December 2026. Endpoint, mixed test. Conditional on \(S_z\le1\). The norm of the analytic term is recorded separately. The mixed columns have bounded sum of pointwise norms, for fixed error, even on arbitrarily many bands with unrelated widths. The cost of the analytic term may still be large.

## 1. Quantifiers and comparison with the test

Let \(A=A(\mathbb D^2),\ m\ge1,\ 0<\delta<1\), with Euclidean vector norms. Assume \(S_z(m,\delta)\le1\). Fix \(0<\sigma<1\). Take any \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) throughout the closed bidisk and any \(1\ge t_1\ge\cdots\ge t_k>0\). Put
\[
 E=\bigcup_i\{z\in\overline{\mathbb D}:t_i/2\le1-|z|\le2t_i\},\quad
 T_k=1+\log(1+\log(2k)),\qquad
 K_k=\mathcal N(c/T_k)+1+\log T_k.
\]
Here \(\mathcal N\) is [R438 (NRB1)](2026-12-28-r438-binary-division-with-a-nearly-real-slice-budget.md) and \(c>0\) is sufficiently small. Constants may depend on \(m,\delta,\sigma\) only. There are positive integers \(n_i\) and \(U,V_i\in A^m\) with
\[
 \begin{split}
  &G=U+\sum_{i=1}^k\bar z^{n_i}V_i,\qquad
    \sup_{E\times\overline{\mathbb D}}|1-FG|\le\sigma,\\
  &\boxed{\qquad\|U\|_\infty\le C K_k,\qquad
        \sup_{\overline{\mathbb D}^2}\sum_i |V_i|\le C .\qquad}
 \end{split}                                                     \tag{BMC1}
\]
Both column estimates are global. For any probability \(\nu\) on the indicated bands times the closed disk put
\[
 A_F(\nu)=\sup_{\|J\|_\infty\le1,\ J\in A^m}\left|\int FJ\,d\nu\right|,
 \qquad T_z(F,\nu)=\sup_{H,b}\left|\int FH\overline{b(z)}\,d\nu\right|
\]
with contractive analytic matrices and disk columns as in [R350 (HBI2)](2026-12-27-r350-analytic-weights-for-many-radial-bands.md). Then
\[
             1-\sigma\le C K_k A_F(\nu)+C\sqrt k\, T_z(F,\nu).
                                                                   \tag{BMC2}
\]
Indeed \(b=k^{-1/2}(z^{n_i})_i\) is contractive, and \([V_1,\ldots,V_k]\) has operator norm at most \(C\) by (BMC1). In particular the test has size at least \(c'/(K_k+\sqrt k)\). A bound at rate \(k^{-1/2}\) follows if \(K_k=O(\sqrt k)\), or independently for laws on which \(K_k A_F(\nu)\) is sufficiently small. These conclusions have no claim of a coefficient exceeding one.

## 2. Terminal replacement and analytic correction

Let \(M\) be the fixed constant in (HBI3), independent of the delay multiplier \(B\ge1\). With \(0<u<1\) small and \(B\) a large integer, both to be chosen in §4 independently of \(k\), put \(n_j=\lceil u/t_j\rceil\). Use (HBI3) to obtain
\[
 \widehat p_j\in z^{Bn_j}A,\quad z^{n_j}(1-\widehat p_j)=FJ_j,\qquad
 \widehat p_*\in z^B A,\quad 1-\widehat p_*=FJ_*.
\]
All hats are bounded by \(M\) and all \(J\)'s by \(C\log(2+B)\). Independently take \(e=c_1/T_k\) and apply (NRB3) with \(a=n_j,\ b=(B+1)n_j\) to obtain
\[
 p_j\in z^{Bn_j}A,\qquad z^{n_j}(1-p_j)=FX_j,\qquad
 p_j\in\Omega_e\ \text{pointwise},\qquad \|X_j\|\le C_B K_k.
\]
Use \(q_j=q(p_j)\) and \(h_0,h_1,D_0,A_0,\varepsilon_e\) from (NRB4). Write \(R(p)=(1-q(p))/(1-p)\). At each leaf one has the exact formula
\[
 1-q_j=F U_j+ (1-\widehat p_j),\qquad
 U_j=\frac{\widehat p_j}{z^{n_j}} R(p_j) X_j
                  -\frac{q_j}{z^{n_j}}J_j.                        \tag{BMC3}
\]
The two pairings subtract to \(\widehat p_j(1-q_j)-q_j(1-\widehat p_j)=\widehat p_j-q_j\). Both divisions are analytic by the delays, and \(\|U_j\|\le C_B K_k\) by the torus estimates.

On the balanced tree of consecutive leaf intervals \([a,b]\), splitting after \(j=\lfloor(a+b)/2\rfloor\), apply
\[
 1-q_b= h_1(p_j)(1-q_b)+(1-q_b)h_0(p_j)(1-q_j)
                +F(1-q_b)\frac{D_0(p_j)}{z^{n_j}}X_j .             \tag{BMC4}
\]
The first term continues to the right child and the second to the left. The last column is analytic by \(D_0(0)=0\). Write \(l_i\) for the product of the right and left factors along the path to \(i\), with empty product one. Substitution gives
\[
       1-q_k=F U_0+\sum_{i=1}^k l_i(1-\widehat p_i).
                                                                   \tag{BMC5}
\]
Every \(l_i\) is analytic. At every point the sum of the absolute values of the two branch factors at any node is at most \(1+C\varepsilon_e\). On the torus the correction column in (BMC4) has norm \(\le (1+\varepsilon_e) C_B K_k |D_0(p_j)|\). Just as in (NRB6), the final inequality of (NRB4) absorbs it into a common bound for the two children starting at \(\max_i\|U_i\|+2A_0 C_B K_k\). Thus for depth \(d=\lceil\log_2 k\rceil\),
\[
 \|U_0\|\le C_B K_k(1+C\varepsilon_e)^d,\qquad
 \sum_i |l_i|\le(1+C\varepsilon_e)^d .
\]
Choose \(c_1\) sufficiently small that \((d+1)\varepsilon_e\le1\) for all \(k\), using \(\varepsilon_e=C_0\exp(-c_0/e)\). All tree factors on the right are now bounded by absolute constants. The same estimates for path sums hold on any subtree and for the sum of paths stopped at a fixed depth.

## 3. Uniform control of divided paths

For \(i>1\) the cut after \(i-1\) belongs to the path to \(i\). It is the unique split separating the two adjacent leaves \(i-1,i\), and \(i\) takes the right branch there. Thus \(l_i\) has a distinguished factor \(h_1(p_{i-1})\). Define the quotient by replacing this factor by \(h_1(p_{i-1})/p_{i-1}\), also at zeros. Then pointwise on the closed bidisk
\[
                     \sum_{i>1}|l_i/p_{i-1}|\le C.                \tag{BMC6}
\]
Indeed inputs of modulus \(\ge1/4\) cost at most four times the ordinary path sum. For smaller inputs the divided factor is \(O(\varepsilon_e)\) by the derivative estimate for \(s_{3/4}\) in R438 §3 along the segment from zero. At any one depth each cut is distinguished for only one leaf. The paths above those cuts have total absolute value bounded by a constant. Each remaining path below a cut has absolute value at most a constant by the subtree bound. Summing costs \(C d\varepsilon_e\). This proves (BMC6) including ties of widths, zeros, and \(k=1\). Using only a bounded divided factor would leave an unwanted depth loss here.

## 4. Realizing the conjugate powers

Take
\[
       U=J_*+\widehat p_* U_0,\qquad V_i=\widehat p_* l_i J_i .
\]
This gives both global bounds in (BMC1). The exact error is
\[
        1-FG=\widehat p_*
        \left(q_k+\sum_j l_j(1-\widehat p_j)(1-|z|^{2n_j})\right).
                                                                   \tag{BMC7}
\]
For \(y=1-|z|>u\) its modulus is at most \(C_M\exp(-Bu)\) by the delay of \(\widehat p_*\). If \(y\le u\) and \(t_i/2\le y\le 2t_i\), then
\[
    1-|z|^{2n_j}\le 2yn_j\le6u\quad(j\le i),\qquad
    |p_j|\le(1+e)\exp(-Bu/2)\quad(j\ge i).
\]
The second inequality uses divisibility and the torus supremum. It bounds \(q_k\) by \(C\exp(-Bu/2)\). For \(j>i\) use (BMC6) to bound \(\sum_{j>i}|l_j|\) by \(C\exp(-Bu/2)\) as well. Thus (BMC7) is bounded by \(C_M(u+\exp(-Bu/2))\) with no dependence on \(B,u\) inside \(C_M\). First choose \(u\) small, then \(B\) large. This proves (BMC1).

## 5. What remains

In a norming construction where the analytic integral becomes arbitrarily small for each fixed \(k\), the analytic cost in (BMC2) can be paid before increasing \(k\). For unrestricted laws the budget \(\mathcal N\) still has unknown growth. Even deleting the analytic term does not prove a gain over the coefficient one of the template test. The proof used shrinking scalar neighborhoods and a separate analytic correction, so a fixed-slack independent-input lower bound such as R349 (OM6) does not apply to (BMC1). No multi-letter estimates or dimension-independent extensions of arbitrary words are used. A next check is whether working modulo **all** finite-cost analytic integrals for fixed \(k\) permits a smaller mixed term, or whether the directional slice statistic in R435 already obstructs it.
