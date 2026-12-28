# R566. Sharp product costs for factorizations with a shared variable

28 December 2026. Endpoint. This is unconditional for an individual algebra row. It also applies to any hypothetical sequence with unbounded inverse costs. The freely growing dimensions of the Hilbert factorizations are important. We do not require the two inverse costs of R565 to be bounded independently of the rank to obtain this test.

## 1. Definitions and result

Fix a row \(F_*\) with \(\delta\le|F_*|\le1\) throughout the closed bidisk, algebra inverse infimum \(M\), and \(\lambda=1/M\). Let \(F=F_*\circ\pi\) range over compositions with bidisk algebra self-maps into the closed bidisk. For \(d\ge1\) use the row
\[
             F(z,w_1)\otimes\cdots\otimes F(z,w_d).
\]
In a column contraction with Hilbert factorizations the entries are
\[
        G_{j_1\ldots j_d}=
                P_{1,j_1}(z,w_1)\cdots P_{d,j_d}(z,w_d).
\]
Use arbitrary finite-dimensional Hilbert spaces \(H_l\), \(H_0=H_d=\mathbb C\), with algebra entries \(P_{l,j}:H_l\to H_{l-1}\). In the following most permissive version require only
\[
       \sup_{(z,w)\in\mathbb T^2,\ |a|\le1}
              \left\|\sum_j a_j P_{l,j}(z,w)\right\|\le1         \tag{HF1}
\]
at every position, with \(a\) an arbitrary numerical row. Call the infimum scaling to solve division of 1 in this class \(M_{d,h}(F)\). That is, one multiplies \(G\) by a single positive scalar cost. Then
\[
       \boxed{\quad \sup_\pi M_{d,h}(F_*\circ\pi)=M^d .\quad}     \tag{HF2}
\]
The result remains true under the stronger requirement of row or column contraction on the operator lists in (HF1), or both. For \(d=2\) it in particular holds for the usual product of the suprema of the Euclidean norms of the two lists of vector-valued factors, equivalently the following factorization bound:
\[
  G_{ij}(z,w,v)=\sum_\alpha p_{i\alpha}(z,w)q_{\alpha j}(z,v),
       \quad
  \sup_{z,w}\Big(\sum_{i,\alpha}|p_{i\alpha}|^2\Big)^{1/2}
  \sup_{z,v}\Big(\sum_{\alpha,j}|q_{\alpha j}|^2\Big)^{1/2}.
\]
All upper bounds follow from the scalar intermediate spaces and the product of composed near-optimal inverses. In these formulations the same conclusion holds with bounded holomorphic factors and supremum norms in the open bidisks. One can first dilate all factors, then use uniform continuity of the composed algebra row to obtain division up to arbitrarily small uniform error, which suffices in the lower estimates.

## 2. Circle operators

Use R307 §§2–3 on this **fixed** row for any \(k\) and additive error \(\gamma>0\). The proof starts from (JL5) for the individual row and permits all these finite choices independently of a failure assumption. Keep cells \(i,1\), densities \(\rho_i\), corrected rows \(V_i\). Their first marginals are Haar, \(D_i<L_{i+1}\), and
\[
    \sup_z\int |F-V_i/\rho_i|(z,w)\rho_i(z,w)\,dm(w)
                    \le\lambda+\gamma=:\eta                     \tag{HF3}
\]
by the stronger conditional estimate (JL2). For each position and mark use operator symbols on the common circle,
\[
 \begin{split}
  T_{l,i}(z)&=\int\sum_j F_j P_{l,j}\,\rho_i\,dm(w),\\
  Q_{l,i}(z)&=\int\sum_j V_{i,j}P_{l,j}\,dm(w),\qquad
  U_{l,i}=T_{l,i}-Q_{l,i}.
 \end{split}
\]
As multiplication operators \(L^2(\mathbb T;H_l)\to L^2(\mathbb T;H_{l-1})\) these have norms at most \(1,1+\eta,\eta\), respectively. The frequencies of \(Q_{l,i}\) are strictly above \(L_i\), by (JL1) and analyticity, and those of \(T_{l,i},U_{l,i}\) are at least \(-D_i\). For the \(d\)-fold proof impose \(L_{i+1}>dD_i\) using R307. Therefore in any product of \(Q\)'s and \(U\)'s the circle integral is zero if **one** \(Q\) has index strictly larger than all other indices. The operator order of the product is immaterial for this Fourier statement.

If the contraction paired with the tensor row is the constant \(c\), integration in the separate leaves with any marks gives
\[
              \langle \mathbf1,T_{1,i_1}\cdots T_{d,i_d}
                                  \mathbf1\rangle=c            \tag{HF4}
\]
in the convention linear in the second slot. The same identity has absolute error bounded by the uniform error if the pairing is only close to \(c\).

## 3. Explicit two-leaf bound

When \(d=2\), \(i>j\), the only terms remaining are
\[
    c=\langle\mathbf1,U_{1,i}Q_{2,j}\mathbf1\rangle+
                     \langle\mathbf1,U_{1,i}U_{2,j}\mathbf1\rangle .
\]
Weight by \(1/(i-j)\) and sum over \(i>j\). The first summand vanishes in the **opposite** triangle. Thus its weighted sum in absolute value is bounded by \(\pi k\eta(1+\eta)\), applying the full skew matrix of R565 §5 on the Hilbert sum to the lists \(U_{1,i}^*\mathbf1,Q_{2,j}\mathbf1\). The second summand is bounded individually. Consequently
\[
            |c|\le \eta^2+
           \frac{\pi\eta(1+\eta)}
                    {\sum_{s=1}^{k-1}1/s-(k-1)/k}.              \tag{HF5}
\]
An error in (HF4) just adds its supremum. This proves the two-leaf assertion with a quantitative grid size.

## 4. Arbitrary fixed length

Take \(k\to\infty,\ \gamma\to0\) and a sequence of admissible factorizations with pairings within \(o(1)\) uniformly of constants tending to \(c\). We show \(|c|\le\lambda^d\). For each position pass to the Hilbert ultraproduct of its circle spaces along a free ultrafilter on this sequence. For each **fixed** mark \(i\) the lists of operators give bounded operators between the corresponding spaces, with norms at most \(1,1+\lambda,\lambda\); ignore finitely many missing indices. Equations (HF4) and the vanishing property of §2 hold exactly on these ultraproducts for fixed indices, with \(\mathbf1\) represented by the constant unit vectors at the two ends.

Now take a weak operator limit along a free ultrafilter in the mark \(i\) for each \(T_l,Q_l,U_l\). This only uses scalar limits of matrix entries against pairs of fixed vectors and the norm bounds. For any fixed ordered product its matrix element at the two constant vectors is separately weak operator continuous in each entry. Hence that matrix element for the product of the limits is given by successive scalar limits of the indices in **any** nesting order. In particular the product of the \(T_l\) has matrix element \(c\). Expand the product of \(Q_l+U_l\). In each term containing a \(Q\), take the scalar limit for one such index first, with the other indices fixed. The index exceeds all the others eventually along the ultrafilter, so the term is zero. Only the product of the \(U_l\) remains. Its norm is at most \(\lambda^d\), as required. This does not use joint weak continuity of a product. Using scalar near-optimal inverses for the upper estimate now proves (HF2).

## 5. What this rules out

For hypothetical failure one may choose \(k\) at each original row so that every one of the first finitely many lengths has cost at least \((1-o(1))M^d\). Indeed for each fixed original row the proof works along the same sequence with \(L_{i+1}/D_i\to\infty\). Also \(C_F\le M\) and \(C_F\ge M_{d,h}(F)^{1/d}\). Thus there is no uniform fractional saving in the product for such Hilbert factorizations. This includes the usual procedure of inserting an arbitrary operator between the factors and lifting the two variables by analytic functional calculus.

This does not give the same lower bound for unrestricted bounded analytic columns on the shared star. Their dependence on all leaves is allowed to be joint there. Nor does it give a lower bound of \(M^d\) for \(F^{\otimes d}(z,w)\) on one bidisk, in which all leaves coincide. The ordered lifts in R409 and R432 concern that other problem.
