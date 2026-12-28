# R493. Reverse selection on a norming law

28 December 2026. Endpoint, working proof. We use the order in R350 (HBI3) and R486 in reverse. The extra delay makes the cost of a selected term proportional to the size of its own analytic selector on the law. Divided differences at zero need no uniform bound. This yields an exact failure restriction even for zero sets of positive law.

## 1. A chain on the actual parent

Let \(F\) have the fixed gap and upper bound on the whole closed bidisk, and let \(M=C_F\). Use an exact norming probability \(\sigma\) as in R099 on the torus, so
\[
            M\left|\int FJ\,d\sigma\right|\le\int |J|\,d\sigma
                                                              \tag{RS1}
\]
for all analytic algebra columns. We take a chain with
\[
 \begin{split}
   &e_0=1,\quad e_d=0,\quad a_1=0,\quad
       0\le a_i\le a_{i+1},\\
   & z^{a_i}(1-e_i)=F G_i\quad(1\le i\le d),\qquad
       e_i\in z^{a_{i+1}}A \quad(0\le i<d),\\
   & \max_i\|G_i\|_\infty\le K,\qquad\max_i\|e_i\|_\infty\le B . \tag{RS2}
 \end{split}
\]
Uniform \(B,K\) are available, with \(d\) unrestricted. Indeed take \(a_2=1\), then double to a sufficiently large \(a_d=N\). At zero use a disk inverse for \(F(0,w)\), and for positive \(a_i<N\) take \(e_i\) from R350 (HBI3) with delay multiplier 2. At the last index lift \(z^N\) by R016 (V1) and approximation as in R486 §1. In particular no endpoint equality assumption is needed here.

For any algebra functions \(\chi_i\in z^{a_{i+1}}A\) for \(0\le i<d\), with \(\chi_0=1\), put \(\psi_i=1-\chi_i\) and
\[
           w_i=\chi_i\prod_{i<j<d}\psi_j,\qquad
      J=\sum_{0\le i<d}\frac{w_i}{z^{a_{i+1}}}G_{i+1}.
\]
Then \(\sum_i w_i=1\), and
\[
   FJ=1-\sum_i w_i e_{i+1},\qquad
   M\left|1-\sum_i\int w_i e_{i+1}\,d\sigma\right|
                      \le K\int\sum_i |w_i|\,d\sigma .           \tag{RS3}
\]
The norm estimate uses \(|z|=1\) on this law. A separate selector can be chosen at every stage of this test.

In particular take \(\chi_i=q_i(e_i)\) for polynomials with \(q_i(0)=0,\ q_i(1)=1\), including \(q_0(t)=t\), and write
\[
             U_i(t)=\frac{1-q_i(t)}{1-t},\qquad U_d=1 .
\]
There is an **exact inverse**
\[
        \sum_{0\le i<d}\frac{\chi_i}{z^{a_{i+1}}}
             U_{i+1}(e_{i+1})G_{i+1}
                           \prod_{i+1<j<d}\psi_j .              \tag{RS4}
\]
Indeed multiplication by \(F\) gives the weights \(w_i\), also at the last index by \(e_d=0\). If \(|U_i(e_i)|\le C_0\) on the law, \(C_0\ge1\), fix any \(0<c\le1\) and put
\[
                  E_i=(|\psi_i|+c|\chi_i|-1)_+.
\]
Then
\[
                 M\le\frac{2 K C_0}{c}
                          \int\prod_{i<d}(1+E_i)\,d\sigma .     \tag{RS5}
\]
To check this pointwise divide \(|\chi_i|\), \(|\psi_i|\) by \(1+E_i\). The resulting nonnegative \(x_i,y_i\) satisfy \(c x_i\le1-y_i\). For either parity of \(i\), drop factors \(y_j\le1\) of the opposite parity in the sum \(x_i\prod_{j>i+1}y_j\). It telescopes to at most \(1/c\). Restore at most the full product of the \(1+E_i\)'s before using (RS1). This condition involves a product on the actual law and does not replace it by one worst-case factor raised to the chain length.

## 2. Selecting the last nonzero cut

We give a different criterion using (RS3). In the compact support of \(\sigma\) put
\[
         S_i=\{e_{i+1}=\cdots=e_d=0\},\qquad
              1\le i<d .
\]
Suppose for every such \(i\) there are polynomials \(P_{i,l}\), equal to 1 at zero, uniformly bounded for that fixed \(i\) on \(e_i(S_i)\), tending pointwise to zero there except at zero. Then
\[
                              M\le K .                          \tag{RS6}
\]
The same proof works with vector-valued cut inputs \(b_i\in (z^{a_{i+1}}A)^{n_i}\) having the same zero sets as \(e_i\) on \(S_i\), and multivariate polynomials with the analogous properties.

Indeed in (RS3) use \(\psi_i=P_{i,l}(e_i)\), so \(\chi_i\) has the required delay. Pass to the limit at \(d-1\) first, with the other polynomials fixed. Dominated convergence gives \(w_{d-1}={\bf1}_{e_{d-1}\ne0}\), and multiplies all remaining weights by \({\bf1}_{e_{d-1}=0}\). Continue downwards. At index \(i\) it suffices to have domination and the limit on \(S_i\) because all later indices have already been treated. The limiting weights are nonnegative and select the last nonzero entry, with \(i=0\) if necessary. At such a point \(e_{i+1}=0\). Thus the sum of the integrals on the left vanishes and the right side is \(K\). Only finitely many limits are taken for the given parent. It even suffices to obtain convergence to the zero-set indicator in first mean on each restricted law, as the earlier factors are fixed and bounded at that stage.

For example it suffices that, for each \(i\), after a rotation depending on \(i\), the set \(e_i(S_i)\) lies in the closed right half-plane. Use powers of \((1+t)^{-1}\) on the rotated set. These have modulus below one away from zero. Approximate each power there and at zero by polynomials, by expanding about a sufficiently large positive real center \(T\). Indeed \(\sqrt{T^2+B^2}<T+1\); adjust the constant for value one. This argument uses no bound on the derivatives at zero or on the polynomials away from the restricted law.

In the opposite direction, \(M>K\) forces at least one restricted law \(\mu_i=(e_i)_*({\bf1}_{S_i\cap\{e_i\ne0\}}\sigma)\) for which evaluation at zero satisfies
\[
          |P(0)|\le C_i\int |P|\,d\mu_i
                               \quad\text{for every polynomial }P . \tag{RS7}
\]
Otherwise take normalized polynomials with arbitrarily small respective first means and use (RS6). Equivalently a complex measure of bounded density with respect to this nonzero-value law represents polynomial evaluation at zero, by scalar Hahn–Banach. Its density bound need not be uniform. If scalar inputs are used, \(0\) must belong to the polynomial hull of the support, though mere membership is weaker than (RS7). The restriction can arise already at the last nonconstant cut if that cut has no zeros of positive law. No general exclusion of (RS7) for actual parents is established here.
