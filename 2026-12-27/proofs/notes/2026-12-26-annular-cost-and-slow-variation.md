# Annular inverse costs and slow variation

26 December 2026, endpoint track. Use the hypotheses and norming measures of [The cost on analytic subdomains](2026-12-26-cost-on-analytic-subdomains.md) for the ordinary cost, or [The sharp relative cost for pairs](2026-12-26-sharp-relative-cost-for-pairs.md) for \(K_*\). All conclusions about failing sequences assume \(S_z\le1\) at their fixed gap and row length. Write \(K_\bullet\) for the chosen cost and \(C_\bullet\) for \(C_0\) in (AC1), or **one** for (RC2). Use bounded holomorphic solutions on open domains, and take the supremum of the given norm there. Use \(\|u\|/|F|\) pointwise in the relative case.

## 1. Where a large cost must recur

Let \(0\le r<R\le1\), and let \(K_\bullet(F;r,R)\) be the cost on \(\{r<|z|<R,\ |w|<1\}\). At \(r=0\) the puncture is removable. Put
\[
             M(t)=\int\|X(t\eta)\|^2dm(\eta),\qquad M(1)=1 .
\]
Then for every sequence in (AC1) or (RC2),
\[
 \boxed{\ \sup_{r<R}
   (M(R)-M(r))\left(1-C_\bullet
          \frac{K_\bullet(F;r,R)}{K_\bullet(F)}\right)_+=o(1).\ } \tag{AV1}
\]
This also holds in the other coordinate with its own Wold function. The assertion is uniform over radii, including arbitrarily thin annuli.

First, by (P3) with \(T=M_z^*\),
\[
 M(t)=\sum_{k\ge0}t^{2k}\|X_k\|^2,\qquad
 \sup_{0<t<1}(M(\sqrt t)-M(t))=o(1).                             \tag{AV2}
\]
Indeed for \(d=-\log t\) sum the weights \(e^{-kd}(1-e^{-kd})\) on dyadic octaves. The sum over octaves of their maxima is bounded, using \(k d\) for small arguments and exponential decay for large ones. The same estimate holds comparing \(t\) and \(t^A\) for any fixed positive \(A\), by iteration and monotonicity.

For \(0<r<R\) let \(L=\log(R/r)\), \(t=\sqrt{rR}\), and use
\[
       \psi(s)=t\exp\left(\frac{iL}{\pi}
                     \log\frac{1+s}{1-s}\right).
\]
The logarithm is on the right half-plane. The modulus lies strictly between \(r,R\), and tends radially to \(r\) on one semicircle and \(R\) on the other. For \(0<q<1\) use \(\phi_\eta(s)=\eta\psi(qs)\) with \(\eta\) on the circle. The costs of all pullbacks are bounded above by \(K_\bullet(F;r,R)\), by composition and equality of the open and algebra costs on the full disk product. Average over \(\eta\). The distribution of the centers \(t\eta\) has Poisson average 1. To use the finite-family assertion, take uniform roots of unity sufficiently numerous that the Poisson average is \(\le2\) on the circle and the integral of \(D_X\) is approximated to arbitrary precision. This is possible by continuity for each fixed test and \(q,t\). No uniform quadrature size is needed. By rotation the average of \(D_X\) is
\[
                     \int M(|\psi(q\xi)|)\,dm(\xi)-M(t).
                                                                    \tag{AV3}
\]
The uniform estimate (AC1) or (RC2) survives the finite-family limit since the same nonnegative lower bound for the cost deficit is used for every \(\eta\). Let \(q\uparrow1\) **for this test**, by bounded convergence and continuity of \(M\) on \([0,1]\). The last expression tends to \((M(R)+M(r))/2-M(t)\). Since \(r\le t\le\sqrt r\), (AV2) proves (AV1). At \(r=0\) use \(\phi(s)=q R s\) and pass to the limit.

In particular fix an integer \(J\) and divide the increase of \(M\) into \(J\) equal parts by concentric annuli. Since \(M(0)=o(1)\), every one of these disjoint open annuli has cost at least \((1-o(1))K_\bullet(F)/C_\bullet\). By a slow diagonal choice \(J\) can even tend to infinity. No bound with a preassigned rate for \(J\) is claimed.

## 2. The worst relative cost for a finite depth

For pairs define \(r_T=1-e^{-T}\) and
\[
     \mathcal C(T,U)=\sup_F K_*\big(F(r_T z,r_U w)\big),
     \qquad r_\infty=1,                                           \tag{AV4}
\]
where \(F\) ranges over parent algebra pairs with the same bounds \(\delta\le|F|\le1\) throughout the closed bidisk. For finite \(T\) this is finite uniformly in \(U\). For instance the dilated row has first derivative \(O(e^T)\) in \(z\) by the Cauchy estimate. The local partition proof of [Frequency variation, (V1)](2026-12-26-frequency-variation.md), using the unweighted Cauchy kernel without the power, gives a finite bound \(C_\delta(1+e^T)\). The integral of \(1/|z-\xi|\) over the disk is bounded uniformly in \(z\), and the final individual dilation and correction step is unchanged. The same applies with the variables exchanged. The definition is monotone in both arguments by further dilation of the parent.

If \(S_z\le1\) and pairs at this gap fail to have a uniform bound, then
\[
 \boxed{\quad
 \frac{\mathcal C(bT,\infty)}{\mathcal C(T,\infty)}\longrightarrow1
             \quad(T\to\infty),\qquad
 \frac{\mathcal C(bT,dU)}{\mathcal C(T,U)}\longrightarrow1
             \quad(\min(T,U)\to\infty)
            \quad (b,d>0\text{ fixed}).\quad}                     \tag{AV5}
\]
This slow variation is stronger than a separate subpower upper bound. The assertion also holds trivially in the bounded case by monotonicity and cofinality. The function could still diverge while satisfying (AV5).

### Proof

It suffices first to treat a fixed \(0<b<1\) and arbitrary varying \(U\) (including infinity) with \(\mathcal C(T,U)\to\infty\). Choose \(G(z,w)=F(r_T z,r_U w)\) within a factor \(1-o(1)\) of that supremum, and use (RC2) for \(G\). Take \(N=\lceil 2e^T\rceil\). Then
\[
           M(e^{-1})=o(1),\qquad M(e^{-1/N})=1-o(1).              \tag{AV6}
\]
The first follows by (P3). For the second, (V1) gives \(G A=z^N\) with uniformly bounded \(\|A\|\) by the Cauchy derivative bound. Hence \(\sum_{k\ge N}\|X_k\|^2=\|M_z^{*N}1\|^2=o(1)\) by (RC3). For \(k<N\) the weighted loss \(1-e^{-2k/N}\) sums to \(o(1)\) against the squared coefficients by the octave bound (P3) and a geometric sum.

Choose a fixed integer \(J>1/b\). Divide the range of \(u=-\log r\) from 1 to \(1/N\) into \(J\) parts with common ratio \(N^{-1/J}\). By (AV6) there is a consecutive pair of endpoints \(u_1>u_2\) with
\[
           M(e^{-u_2})-M(e^{-u_1})\ge(1-o(1))/J.
\]
Use the above strip map with \(r=e^{-u_1}, R=e^{-u_2}\) and now keep
\[
                        q=1-2e^{-bT}.
\]
On a fixed arc in the lower semicircle where \(\Im\xi\le-1/2\), the argument of \((1+q\xi)/(1-q\xi)\) is at most \(-\pi/2+C(1-q)\) for all large \(T\). This follows from the real and imaginary numerators \(1-q^2,2q\Im\xi\). Therefore on this arc
\[
            |\psi(q\xi)|\ge
            \exp(-u_2-C'(1-q)u_1)\ge e^{-2u_2}
\]
eventually, since \(u_1/u_2=N^{1/J}\) and \(1/J<b\). Everywhere the modulus is at least \(r\). By (AV2) and (AV3) the rotation average of \(D_X(\phi_\eta)\) is bounded below by a fixed positive constant depending only on \(J\).

Each pullback now has cost at most \(\mathcal C(bT,U)\). Indeed the parent can be taken to be
\[
        (z,w)\longmapsto F\big(r_T\eta\psi((q/r_{bT})z),w\big),
\]
an algebra row with the original gap because \(0<q/r_{bT}<1\). Thus (RC2), with the same quadrature argument as above, implies \(\mathcal C(bT,U)/\mathcal C(T,U)\to1\). When using this lower bound on the deficit take the positive part of \(1-\mathcal C(bT,U)/K_*(G)\).

Under failure the supremum tends to infinity when both depths tend to infinity, by approximation of any fixed algebra row and compact convergence of bounded solutions. Apply the result successively to the two coordinates. Larger fixed factors follow by reversing the comparison. This proves (AV5). For only the ordinary norm and general row lengths, the corresponding argument from (AC1) has a fixed loss \(C_0\); it does not establish (AV5) for that norm.

## 3. Logical scope

The variation in (AV5) is in the depth \(T=\log(1/(1-r_T))\), not in the radius itself. For example an abstract increasing function \(1+\log(1+T)\) obeys the one-parameter ratio limit and is unbounded. The proof does not give a uniform logarithmic integral of the deviations of the ratios from one. The non-strict endpoint and its strictness under failure remain separate open steps.
