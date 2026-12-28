# R515. Scalar increments for affine extensions of pairs

28 December 2026. Endpoint, length two. We compute a scalar cost on the towers of R499–500. Each summand uses a bounded inverse in just one group. The complete scalar sum need not have a uniform supremum estimate in this argument. It has an exponential moment in the other group conditionally after any prefix, centered at that prefix. This distinction matters for the measures detecting a large cost.

## 1. Extension and the remaining distance

Use \(F\in\mathcal A_{d,e}^{1\times 2}\) in R499, with \(\delta\le |F|\le1\) on all cells. Denote the first group by \(x_1,\ldots,x_d\) and the second by \(y\). Assume first powers at the last positive index in the first group, and write \(F_i\) for the average over \(x_{i+1},\ldots,x_d\). Thus
\[
       F_i=f_i+\Delta_i,\qquad f_i=F_{i-1},\qquad
          \Delta_i=x_i A_i(x_{<i},y),\qquad
                   \|A_i\|_\infty\le1/(2K).
\]
Here \(K\ge1\) is a common inverse bound with slack for one tower with gap \(\delta\) (R499 §2). This small-step restriction still suffices at all gaps by R500. Disk variables in the second group are also allowed by evaluation. Choose arbitrary \(U_i\) continuous in the past \(x_{<i}\), analytic in the second group, with \(f_i U_i=1,\ |U_i|\le K\). Such choices follow by local division and partition of unity in the past. Choose an initial inverse \(J_0(y)\) of \(F_0\) with norm at most \(K\).

For a row \(f\) and columns use
\[
 D_f=(-f_2,f_1)^{\mathsf T},\quad C_f=f^*/|f|^2,\qquad
    q(f,J)=\det(C_f,J).
\]
If \(fJ=1\), then \(J=C_f+q(f,J)D_f\). Define
\[
 d_i=q(F_i,U_i/(F_i U_i))-q(f_i,U_i),\quad
 S_0=q(F_0,J_0),\qquad S_i=S_0+\sum_{l\le i}d_l .
\]
Everything here is evaluated on the product tori. The exact formula is
\[
 \boxed{\quad M_{\mathcal A}(F)=
  \inf_{H\in\mathcal A_{d,e}}
      \left\|\sqrt{|F|^{-2}+|F|^2 |S_d-H|^2}\right\|_\infty .\quad} \tag{SI1}
\]
In particular a uniform upper bound on the ordinary scalar distance of \(\sum_i d_i\) to this product algebra for all such lengths of towers and each gap would give inversion for pairs. The converse also holds at all gaps, by (OD2) and (ACR1) of R499–500. The coefficient comparing the distance of \(S_d\) with \(M_{\mathcal A}\) in the necessary direction is at most \(1/\delta\).

To prove the formula, recursively set
\[
       J_i=\frac{U_i}{F_i U_i}
                    +D_{F_i}\det(U_i,J_{i-1}).
\]
It inverts \(F_i\). At \(x_i=0\) it equals \(J_{i-1}\), since \(J_{i-1}-U_i=D_{f_i}\det(U_i,J_{i-1})\). All its positive powers in \(x_i\) may have arbitrary earlier frequencies, and the second group is analytic throughout. Thus it belongs to the required algebra on each prefix. Taking the determinant against \(C_{F_i}\) gives \(q(F_i,J_i)=S_i\) by induction. Every other inverse differs by \(D_F H\) with an algebra coefficient by taking its determinant against \(J_d\). The two components in \(C_F+q D_F\) are orthogonal. This proves (SI1). Equivalently \([J_i,D_{F_i}]\) completes the pair to a matrix of determinant one, with first row of its inverse equal to \(F_i\).

Changing any \(U_i\) to \(V_i\) changes the summand by a member of the product algebra. More precisely
\[
 d_i(U_i)-d_i(V_i)
   =\det(V_i,U_i)\left(\frac1{(F_i U_i)(F_i V_i)}-1\right).       \tag{SI2}
\]
The parentheses have zero constant at \(x_i=0\). This check also explains why the old inverse, potentially very large, disappears from every summand.

## 2. Exponential moments and the role of the measure

Fix a point of the second group, and use independent Haar phases in the first. There are \(c>0,C<\infty\), depending only on \(\delta,K\), with
\[
    \mathbb E\left[\exp\{c\max_{j\le l\le d}|S_l-S_j|\}
                            \mid x_{\le j}\right]\le C             \tag{SI3}
\]
at all deterministic or stopping prefixes \(j\). These estimates also hold at each fixed second-group character using the formulas with its evaluated data. There is no dependence on the number of stages.

Here are the expansion and proof. Temporarily omit the index on \(f,\Delta,U\) and write \(q=q(f,U)\). Uniform Taylor expansion gives
\[
  d_i=-\frac{\overline{\det(f,\Delta)}}{|f|^4}
              -q\,\Delta(C_f+U)+O_{\delta,K}(|\Delta|^2).        \tag{SI4}
\]
In the conjugated linear part the derivative of \(|f|^{-2}\) combines with the numerator derivative using \(fU=1\). For the analytic linear part the two terms come from \(|f|^{-2}\) and \(1/((f+\Delta)U)\). As a check at \(f=(r,0)\), \(r>0\), \(U=(1/r,v)^{\mathsf T},\Delta=(0,t)\), the linear part is \(-\bar t/r^3-v^2t/r\). On the segment of this Taylor expansion the norms of the rows are at least \(\delta\) by the cell hypothesis, and the scalar denominator has modulus at least \(1/2\), so the quadratic remainder is uniform.

The linear terms are martingale differences, bounded by \(C|\Delta_i|\), with conditional second moments at most \(C^2|A_i|^2\). The row martingale has terminal norm at most one, giving
\[
      \mathbb E\big[\sum_{i>j}|\Delta_i|^2\mid x_{\le j}\big]
       =\mathbb E[|F_d|^2\mid x_{\le j}]-|F_j|^2\le1 .
\]
In particular (SI4), orthogonality and the second norm maximal inequality for the linear sum give a uniform conditional first moment bound \(C_1\) for the maximum in (SI3). Indeed the quadratic remainder costs at most a constant times the displayed sum. The increments \(d_i\) themselves are uniformly bounded by \(C_2\). Starting at any prefix, stop when the change from that prefix first exceeds \(2C_1\), then restart. The conditional probability of each further stop is at most \(1/2\), and the change up to and including a stop is at most \(2C_1+C_2\). The geometric bound on the number of stops proves (SI3).

For instance, if an annihilator \(\sigma\) of variation at most one is absolutely continuous against first Haar times **any** second-group probability \(\beta\), of density modulus \(p\), then
\[
  \left|\int S_d\,d\sigma\right|\le
        C\left(1+\int p\log^+p\,dm_d\,d\beta\right).             \tag{SI5}
\]
Use (SI3), bounded \(S_0\) and the scalar exponential Young inequality. No such uniform entropy control follows here for norming annihilators. Even if the first marginal of \(|\sigma|\) is Haar, its conditional distribution given the second group can be singular. The proof conditions in the opposite order from what would be needed to ignore that dependence. A next test is a differential version in an actual disk, with a common analytic choice for all second coordinates and estimates tracking the variation of the row.
