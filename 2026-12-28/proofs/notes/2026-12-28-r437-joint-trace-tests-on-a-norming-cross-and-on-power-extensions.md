# R437. Joint trace tests on a norming cross and on power extensions

28 December 2026. Endpoint. An explicit obstruction for the mixed test of [R436](2026-12-28-r436-four-columns-for-the-two-coordinate-mixed-test.md). Even on an exact norming law, the two trace directions cannot in general be replaced by the larger of their separate norms times the Euclidean input length. The associated three-column score can reach the upper bound of (FTC3) strictly above the single-column scale. The second example gives a related obstruction for near-norming data conditional on actual failure, at an explicitly changed length and gap.

## 1. An exact computation on two circles

Use the notation of R436, trace points zero, and parameters \(0<c<1,\ d=\sqrt{1-c^2}\). Take
\[
      F_*=(c,dzw),\qquad
      \sigma=\tfrac12(\delta_1\otimes m_{\mathbb T}
                               +m_{\mathbb T}\otimes\delta_1).
\]
The closed-bidisk gap is \(c\), the upper bound one and the inverse cost \(1/c\) by evaluation at zero and the constant inverse. On either component the second entry integrates to zero against every analytic coefficient. Hence \(\lambda_0=c\), with \(\int F_*G\,d\sigma\) bounded by \(c\|G\|_{2,\sigma}\). Equality in the minimum second norm follows from the same inverse, so this is also an exact law of R099.

For nonnegative \(s,r\) define
\[
   \Phi_c(s,r)=\max_{0\le v\le c}(sv+r\sqrt{1-v^2})
    =\begin{cases}
      \sqrt{s^2+r^2}, & s\le c\sqrt{s^2+r^2},\\
      cs+dr,&s>c\sqrt{s^2+r^2}.
     \end{cases}
\]
For the four-column functional in (FTC1) one has
\[
 \begin{split}
 C(t)=&\tfrac12\Phi_c\left(\|(t_{00},t_{10})\|,\|(t_{01},t_{11})\|\right)\\
      &+\tfrac12\Phi_c\left(\|(t_{00},t_{01})\|,\|(t_{10},t_{11})\|\right).
 \end{split}                                                        \tag{JTC1}
\]

**Upper bound.** On \(z=1\) the entries in columns 00 and 10 are analytic in \(w\). Multiply the second output row by \(w\) and average. This preserves contraction and the objective for the constant row \((c,d)\), and annihilates the second output in the indicated two columns. Rotate the input coordinates within the two groups to put the weights on one unit vector in each. Thus one must optimize over contractions
\[
           \begin{pmatrix} u&v'\\0&y\end{pmatrix}
\]
with objective \(\Re(csu+crv'+dry)\). The exact constraint is \(|u|,|y|\le1,\ |v'|^2\le(1-|u|^2)(1-|y|^2)\) by the determinant test. Take nonnegative entries and maximize first in \(y\) and \(v'\). This gives \(csu+r\sqrt{c^2(1-u^2)+d^2}\), so \(v=cu\) gives the first term of (JTC1). On \(w=1\) interchange the groups as indicated.

**Lower bound.** Take the optimal numerical matrices on each component, undo the group rotations and multiply their second outputs by \(\bar w\), respectively \(\bar z\). Denote the resulting contractions by \(M_1(w),M_2(z)\). On the first, columns 00 and 10 are constant, and on the second, columns 00 and 01 are constant. With the gates of R435 §2 set \(h(t)=t b_0(t),\ l(t)=c_0(t)\). Use the one matrix
\[
               h(z)l(w) M_1(w)+h(w)l(z) M_2(z).
\]
Its norm is at most \(|h(z)|(1-|h(w)|)+|h(w)|(1-|h(z)|)\le1\). Column 00 is analytic on the bidisk. Column 10 is analytic in \(w\), with analytic trace at \(w=0\) because \(h(0)=0\) kills the part containing \(\bar z\). The opposite assertion holds for 01. On the first component of the law the matrix is \(l(w)M_1(w)\), and on the second it is \(l(z)M_2(z)\). Since \(l\to1\) off 1 as the gate parameter tends to one, dominated convergence proves (JTC1). There is no mass at the intersection.

In particular
\[
   L_z=L_w=(1+c)/2,\qquad
   C(0,2^{-1/2},2^{-1/2},0)=
      \begin{cases}1,&c\ge2^{-1/2},\\ (c+d)/\sqrt2,&c<2^{-1/2}.\end{cases}
 \tag{JTC2}
\]
This is strictly greater than \((1+c)/2\) for the entire open range. On the lower interval use concavity of \((c+\sqrt{1-c^2})/\sqrt2-(1+c)/2\) and its positive endpoint values. For \(c\ge2^{-1/2}\) the full bound
\[
                         W_k^+=1/\sqrt k                              \tag{JTC3}
\]
holds at every \(k\). In fact take \(U_i=V_i=\sqrt{i/k}\) including \(i=0\) in (FTC2). Then \(t_{i,10}=t_{i,01}\), and after omitting 00 the squared norm in each restricted group is at most half the total. By (JTC1) each value is \(1/\sqrt k\). This realizes (FTC3). It strictly improves the lower bound in (FTC9) for \(k>1\) at these parameters.

## 2. Adding distant powers while preserving near norming

Fix any parent \(F\) of length \(m\) and gap \(\delta\), upper bound one, and write \(\lambda=1/C_F\). Let \(0<\alpha<1,\ \beta=\sqrt{(1-\alpha^2)/2}\). For any \(\epsilon>0\), first smooth an exact inverse norming probability for \(F\) into a strictly positive trigonometric polynomial probability \(\sigma\) with
\[
         \sup_{\|G\|_\infty\le1,\ G\in A^m}
                \left|\int FG\,d\sigma\right|\le\lambda+\epsilon .
\]
Use product Fejér convolution and a small Haar mixture as in R435 §2. Choose \(N\) larger than both degrees of the density. Then
\[
     F_*=(\alpha F,\ \beta z^N,\ \beta w^N),\qquad
     \alpha\lambda\le1/C_{F_*}\le\lambda_0
                                      \le\alpha(\lambda+\epsilon).     \tag{JTC4}
\]
The row has gap at least \(\alpha\delta\) on the whole closed bidisk and upper bound one. Use extended inverse columns for the first inequality and the normalized inverse test for the second. Both added terms vanish against analytic coefficients on this law by the degree condition. This proves the last inequality and accounts for the actual parent cost.

For any interior trace points the separate norms satisfy
\[
             L_z,\ L_w\ \le\sqrt{\alpha^2+\beta^2}.                    \tag{JTC5}
\]
Indeed in 10 the term with \(w^N\) vanishes even for unrestricted dependence on the first angle, by integration in \(w\). The remaining pointwise row has the displayed norm bound. Use the other coordinate in 01.

Choose the trace points \(a,b\) sufficiently close to 1 along the real radius. Let \(B_a(w)=(a-w)/(1-aw)\) and similarly for \(B_b\). On the torus put
\[
    V_1=e_{m+1}\bar z^N B_a(w),\qquad
    V_2=e_{m+2}\bar w^N B_b(z).
\]
These unit columns are pointwise orthogonal and belong to the trace classes 10 and 01 since their constrained traces are zero. The real integrals of \(F_* V_j\) are at least \(\beta(1-\epsilon)\) by dominated convergence for the fixed smoothed law. Consequently
\[
 \begin{split}
   C(0,2^{-1/2},2^{-1/2},0)&\ge(1-\epsilon)\sqrt{1-\alpha^2},\\
                 W_k^+&\ge(1-\epsilon)\sqrt{1-\alpha^2}/\sqrt k
                                   \qquad(k\ge1).
 \end{split}                                                        \tag{JTC6}
\]
For the second line use the simplex choices of (JTC3). At one cell let \(t=t_{i,10}=t_{i,01}\), \(s=t_{i,11}\), \(h=\sqrt{2t^2+s^2}=1/\sqrt k\). For columns 10, 01 and 11 take
\[
            \frac{\sqrt2 t}h V_1,\qquad \frac{\sqrt2 t}h V_2,\qquad
                           \frac{s}{\sqrt2 h}(V_1+V_2).
\]
The squared operator norm is \(2t^2/h^2+s^2/h^2=1\) by the two-row coefficient matrix. The real pairing is at least \(\sqrt2\beta(1-\epsilon)h\). This calculation keeps 11 in the same contraction. Column 00 can simultaneously be a normalized near-inverse of the initial row \(F\) in the first \(m\) slots, by orthogonality of the outputs.

In particular take \(\alpha<1/\sqrt3\). Then \(\sqrt{1-\alpha^2}>\sqrt{\alpha^2+\beta^2}\). Under hypothetical failure for \(m,\delta\), take \(\epsilon=o(\lambda)\) along a failure sequence in (JTC4). This gives actual parents of length \(m+2\) and fixed gap \(\alpha\delta\) with divergent inverse costs, and near-norming laws with \(\lambda_0/(1/C_{F_*})\to1\). Even there the aggregate 10 and 01 value exceeds the larger separate norm by a fixed amount. This conditional statement does not assert that the smoothed laws are exact norming laws for the enlarged row. The first example already concerns an exact law, but with bounded inverse cost.

These tests preclude a general reduction to the larger single-coordinate score without further hypotheses. They leave the margin (FTC8) open. The powers in (JTC4) suggest checking whether simultaneous ordered lifts of both coordinates give an actual analytic column, as opposed to attaining the measured high-frequency terms.
