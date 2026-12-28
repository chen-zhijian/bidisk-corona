# R588. One parent for all bounded equivariant lifts

28 December 2026. Endpoint. The constants and the order of choice in R587 can be strengthened. We take the same parent for the entire class of rules with a prescribed path bound. A slowly varying first coordinate samples a range of moduli on the graph. Squaring the angular profile of R586 makes a first-derivative occupation integral uniformly bounded.

## 1. Simultaneous lower bound

Fix \(0<\delta<1,\ K<\infty\). For every \(D\ge1\) there is one bidisk polynomial pair \(F\) with \(\delta\le|F|\le1\) and an algebra inverse of norm \(\le C_\delta\) such that for **each** rule (EC1) of R587 satisfying its hypotheses with bound \(K\), the conditioned inverse \(Y\) for \(F(t,t\lambda)\) satisfies (GT1) with the same \(b=b(\delta,K)>0\). Moreover the same test gives the lower bound on every convex combination of these inverses, with weights independent of \((t,\lambda)\). Rules may be chosen after seeing \(F\), but one uses the same rule for all angles of that parent. A common bound on the derivatives of the rules is not assumed.

On each fixed closed interval strictly inside \((\delta^2,1)\), \(\eta,k\) of (EC1) are bounded in terms of that interval and \(\delta,K\). Indeed \(R\le K^2\) and \(R(S)\ge S/\delta^4-1/S\) by integrating \((R/S)'\ge2/S^3\) from (EC2). Thus \(k\) is bounded. Also \(\eta>1\) is increasing by (EC4) and \(\int\eta(S)\,dS/S\) on a slightly larger interval is bounded by the endpoint difference of \(\log R\). This proves the assertion. In what follows all squared row lengths lie in one such compact interval.

Choose \(a_0=(1+\delta)/2\) and small \(\tau>0\), and put \(A(t)=a_0+\tau t\). As in (GT2) choose \(L>D\) a sufficiently large integer, \(J=L,\ n_i=n_1 R_0^{i-1},\ N_i=8L n_i\), with \(R_0\) a fixed large integer and \(n_1\) a large integer. Set
\[
 B(t,\lambda)=\sum_{i=1}^J t^{N_i} h_{n_i}(t\lambda^L)^2,\qquad
 F(t,t\lambda)=(A(t)+\epsilon B(t,\lambda),\epsilon B(t,\lambda)).
                                                                    \tag{UP1}
\]
The angular polynomial now has degree \(<4n_i\) in its argument. The same support and geometric sum checks as in R586 prove polynomial admissibility for \(\tau,\epsilon\) small. The inverse \((1,-1)^t/A(t)\) is available. We keep \(\tau\) small but fixed while decreasing \(\epsilon\), then take \(n_1\ge\epsilon^{-2}\), increasing it if needed.

## 2. Occupation bounds

Use \(u,d,\xi,P,G_y,\mathbb E_\xi\) as in R586. All estimates involving the path are uniform over the stops \(\tau_r\) there. Suppress \(\lambda\) in \(B\). Put
\[
 H=|B'|^2+|B'|/u+1/u,\qquad
 \mathcal N(H)=\sup_{y\in\mathbb D}
       \int G_y P H\,dA/P(y).
\]
Then
\[
      \mathcal N(H)\le C,\quad \int G_0 P |B'|^2\,dA\ge c,\quad
      \int G_0 P |B|/u\,dA\le C/N_1 .                           \tag{UP2}
\]
Indeed the bound on the derivative of one profile becomes
\(C e^{-N_i u/2}(N_i+1/d)\min((n_i d)^2,(n_i d)^{-1})\) by the product rule. The majorant in R586 §2 for its \(H\) therefore works for both derivative terms here, using the same grouping for the square. Denote this rotation-invariant majorant relative to \(\xi\) by \(H_*(z,\xi)\). For \(1/u\) use the same Green split there. The far-region integral is bounded by integrating \(Cu/d^2\), and in the near region the circular mean estimate gives \(C\int_0^{2|\xi-y|}du\) outside \(|z|<1/2\). On that interior disk use the bounded-integrand estimate there. The lower bound uses the same windows since \(|h_{n_i}|^2\ge c\) on them. For the last assertion \(|B|\le C e^{-N_1 u/2}\) by the geometric bound, and the mean of \(P\) is 1. We will also use
\[
          \int G_0 P\, d^{1/2} H_*\,dA\le C n_1^{-1/2}.         \tag{UP3}
\]
Here \(d^{1/2}\) is the square root of distance. On \(|z|\ge1/2\) use the proof of (GT3) with \(\int b_n/d^{3/2}\,dm\le C n^{1/2}\) in place of \(\int b_n/d^2\,dm\le C n\), giving \(C n^{1/2}/N\) per term. On the inner disk the majorant is exponentially small in \(N_1\) by its explicit formula.

For an adapted scalar \(X_s\) write \(\|X\|_*=(\mathbb E_\xi\sup_{s\le\tau_r}|X_s|^2)^{1/2}\). When \(b_s\ge0\) has remaining conditional expected integral \(\le C\) at every stopping time, we use
\[
  \mathbb E_\xi\int |X|^2 b_s ds\le C\|X\|_*^2,\qquad
   \left\|\int |X| b_s ds\right\|_{L^2(\mathbb P_\xi)}
                                                \le 2C\|X\|_* .\tag{UP4}
\]
The first estimate follows by integrating first-hit bounds for the running maximum in its squared level, for the continuous processes used here. For the second, pair with a bounded terminal random variable, condition it at each time, and apply Cauchy–Schwarz with the first estimate to \(X\) and that martingale, then the second-moment maximal inequality. The same first-hit proof applies to the martingale using its right-continuous version. By the Markov argument of (GT4) we can use \(H(Z_s)\) for \(b_s\). In particular stochastic integration of \(X\) times an adapted coefficient bounded by \(1+|B'|\) against \(dZ\) has \(\|\cdot\|_*\) bounded by \(C\|X\|_*\): use the first estimate for its martingale part and the second for its drift. For integrand bounded by \(|B|\) alone this bound improves to \(C N_1^{-1/2}\), by (UP2) for the martingale and the ordered second moment as in (GT4) for the drift, with \(|B|/u\le C H\).

## 3. Uniform expansion of the second component

Along the path put \(b=\epsilon B,\ S=|(A+b,b)|^2\). The inverse constraint gives \(C_1=1/A+O(|b|)\), and \(p_2=\bar b/S,\ v_1=-b v_2/(A+b)\). Using the bounds of §1 in (EC1) yields the exact differential with bounded remainders
\[
 dC_2=O(|C_2|+|b|)\,dA(Z)
       +\left(-\frac{1+\eta(S)}{A S}\bar b
                  +O(|C_2|+|b|^2)\right)\,db .                \tag{UP5}
\]
Here \(dA(Z)=\tau\,dZ\) denotes the differential of the analytic function \(A\), as distinct from normalized area in the integrals. For the second coefficient use \(p_1+p_2=1/A+O(|b|)\) and \(|v_2|^2\le C(|C_2|+|b|^2)\). No derivative of \(\eta\) occurs.

Since \(C_2(0)=0\), (UP4) applied to the stochastic integrals gives
\[
           \|C_2\|_*\le C(\tau+\epsilon)\|C_2\|_*
                             +C(\epsilon^2+\tau\epsilon N_1^{-1/2}).
\]
The constants are independent of \(\tau,\epsilon\) sufficiently small, by the fixed compact interval in §1. Choose \(\tau,\epsilon\) small enough to absorb the first term. With \(n_1\ge\epsilon^{-2}\) this gives \(\|C_2\|_*\le C\epsilon^2\). Consequently
\[
 \mathbb E_\xi C_2(\tau_r)=
     -\epsilon^2\mathbb E_\xi\int_0^{\tau_r}
       \frac{1+\eta(S)}{A S}\overline B B'\bar\partial\log P\,ds
                            +O((\tau+\epsilon)\epsilon^2).     \tag{UP6}
\]
In estimating the error the term \(\tau\epsilon N_1^{-1/2}\) is at most \(\tau\epsilon^2\). The bound holds uniformly for all angles.

Put \(s_\xi=|A(\xi)|^2\). After integration in Haar \(\lambda\), the coefficient inside (UP6) may be replaced by the positive real number
\[
                              c_\xi=\frac{1+\eta(s_\xi)}{a_0 s_\xi}
\]
at an error in the mean of at most
\[
       C\epsilon^2\{\tau+\epsilon+
            C_\tau(\sqrt\epsilon+\epsilon^{-1/2}n_1^{-1/2})\}. \tag{UP7}
\]
In fact the denominator costs \(O(\tau+\epsilon)\) uniformly. When \(d\le\epsilon\), \(|S-s_\xi|\le C\epsilon\). Monotonicity bounds the numerator difference by
\(\eta(s_\xi+C\epsilon)-\eta(s_\xi-C\epsilon)\). Its mean over \(\lambda\) is \(\le C_\tau\sqrt\epsilon\): the law of \(s_\xi=a_0^2+\tau^2+2a_0\tau\Re\xi\) gives mass \(\le C_\tau\sqrt\epsilon\) to every interval of length \(2C\epsilon\), by the elementary cosine distribution, and the total variation of \(\eta\) on the chosen interval is bounded. Integrate this difference against \(d\eta\) by Fubini, equivalently averaging the indicators of the intervals. The remaining absolute path integral is bounded by (UP2) uniformly in \(\lambda\). On \(d>\epsilon\) use boundedness and (UP3) with factor \(\epsilon^{-1/2}\). This proves (UP7) without a uniform modulus of continuity of the rules.

## 4. The common test

As in R586 §4,
\[
 \lim_{r\downarrow0}\Re\mathbb E_\xi
       \int_0^{\tau_r}\overline B B'\bar\partial\log P\,ds
                          =-\tfrac12\int G_0 P |B'|^2\,dA .
\]
The right side is \(\le-c\) by (UP2). The radial boundary identification of R586 applies separately for every fixed polynomial and rule. All limiting means are justified by the common path bound and the occupation estimate. Since \(c_\xi\) is bounded below by a positive constant, first choose \(\tau\) sufficiently small, then \(\epsilon\) sufficiently small depending on \(\tau\), and \(n_1\ge\epsilon^{-2}\). We obtain
\[
              \lim_{\rho\uparrow1}\Re\int_{\mathbb T}
                         Y_2(\rho\bar\lambda^L,\lambda)\,dm(\lambda)
                                           \ge c_0\epsilon^2 . \tag{UP8}
\]
All choices are uniform over rules. Subtract the zero initial second coordinate and use the mean identity in R586 §1 for every comparison column. This proves §1 with \(b=c_0\epsilon^2/2\). The mean is linear and has the indicated sign for all choices, so convex averaging preserves the obstruction.

This test targets approximation of a prescribed inverse. The test on an actual inverse distance for the original parent is small, since the displayed inverse of (UP1) is analytic in the bidisk. In particular, a lower bound for division based on the rejected frequencies of an arbitrary fiber solution would need to control changes by the kernel of the row.
