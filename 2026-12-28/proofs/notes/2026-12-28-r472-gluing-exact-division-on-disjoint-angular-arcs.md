# R472. Gluing exact division on disjoint angular arcs

28 December 2026. Endpoint. Working proof. The local laws in this result can be singular or continuous. We need local **operator** bounds on the whole space, and a positive background. The proof projects twice in the angular variable. One projection localizes the known solution and the other assembles lifts of the differences. Projecting the local solutions themselves would not preserve the equation.

## 1. Spaces and statement

Use [R471 §2](2026-12-28-r471-exact-division-with-different-resolution-thresholds-at-the-angles.md). Thus \(I(z)\) is nonconstant inner, \(w^D=x I(z)\) with uniform roots, \(D\ge1\), and \(z\) is Haar independently of the angular variable \(x\). Use \(m\) for normalized angular Haar, \(\mathcal X(\lambda)\) for the closure of the bidisk algebra for the angular law \(\lambda\), without requiring normalization. In particular \(\mathcal X(m)\) is product Hardy space. Let \(F\) be an algebra row of length \(m_0\) with \(\delta\le |F|\le1\) on the closed bidisk. Consider exact division \(F G=h\) for arbitrary \(h\) in the indicated space. The bound is the ratio of the norms there.

Take disjoint arcs \(J_i\) of lengths \(r_i\in(0,1]\), allowing shared endpoints, and write \(tJ_i\) for the concentric arc of length \(t r_i\) for \(0<t<1\). Take positive angular measures
\[
                {\rm supp}\,\nu_i\subset \tfrac14 J_i,\qquad
                   \|\nu_i\|\le B r_i,\quad B\ge1 .              \tag{DAG1}
\]
Take \(1\le W\le L\) a measurable weight with \(L\) individually finite. Assume
\[
 \|P_+\|_{L^2(Wm)\to L^2(Wm)}\le A,\qquad
         c_i/A\le W\le A c_i\ \text{on }\tfrac34 J_i,
                   \qquad c_i\ge1,\quad A\ge1,                  \tag{DAG2}
\]
using nonnegative projection on the angular circle. In particular one can take \(W=1,\ c_i=A=1\). Suppose division for this row has norm at most \(K\ge1\) on each \(\mathcal X(m+c_i^{-1}\nu_i)\). Then
\[
 \boxed{\quad \text{division on }\mathcal X(\lambda),
        \quad\lambda=Wm+\sum_i\nu_i,\qquad
              \text{cost}\le C_{m_0,\delta,A,B}(1+K).\quad}      \tag{DAG3}
\]
There is no dependence on the number or relative lengths of the arcs, inner motion, root degree, or \(L\). The same assertion holds for division of cycles in any fixed exterior degree if the local bounds are assumed in that degree. Empty local laws can be omitted. Countably many arcs are allowed.

## 2. The projection estimate

In the coordinates of R471 (DRA3), write
\[
 \Pi=\bigoplus_{n\ge0}P_{[0,n]}^x
      :\bigoplus_{n\ge0}L^2_x(V)\longrightarrow
                       \bigoplus_{n\ge0}\mathcal P_n(V)
\]
with the angular Fourier projections in Haar. Allow the appropriate Hilbert coefficient space in each exterior degree. In the norm with weight \(W(x)\), its bound is \(\le2A\) by the difference of two modulated nonnegative projections. Write \(\chi_i\) for the indicator of \(\tfrac34 J_i\). If \(g\) is in product Hardy space and \(b_i=\Pi(\chi_i g)\), then
\[
 \begin{split}
      \sum_i c_i\|b_i\|_{m}^2&\le A\|g\|_{Wm}^2,\\
      \sum_i\|b_i-g\|_{\nu_i}^2&\le C B\|g\|_m^2 . 
 \end{split}                                                       \tag{DAG4}
\]
The difference norms in the second line are taken by evaluating the finite angular polynomial in **each** slot of R471 and summing squared norms. Individual terms before subtraction need not have finite norm for \(\nu_i\). For \(Y_i\) in product Hardy space with \(\sum c_i\|Y_i\|_m^2<\infty\), set \(Y=\Pi(\sum_i\chi_i Y_i)\). Then
\[
 \begin{split}
    \|Y\|_{Wm}^2&\le4 A^3 \sum_i c_i\|Y_i\|_m^2,\\
    \sum_i\|Y-Y_i\|_{\nu_i}^2&\le C B \sum_i\|Y_i\|_m^2 .
 \end{split}                                                       \tag{DAG5}
\]
In this line also the differences are evaluated slot by slot. The first lines follow from disjointness, the bounds for \(W\), and the projection norm in Haar or \(Wm\).

For clarity, we prove the second lines. Fix degree \(n\). For a function \(f\in L^2_x(V)\) vanishing on \(\tfrac12 J_i\), \(x\in\tfrac14 J_i\), use the kernel
\[
           \frac{1-(x\bar u)^{n+1}}{1-x\bar u}
\]
for \(P_{[0,n]} f(x)\). With \(\rho=1-r_i\) and any \(t\in J_i\), on the support of \(f\) one has
\[
  \left|\frac1{1-x\bar u}-\frac1{1-\rho t\bar u}\right|
            \le C r_i(r_i+{\rm dist}(t,u))^{-2}.                \tag{DAG6}
\]
For nearby \(u\) each kernel is \(O(1/r_i)\) by the gap for \(x\); for distant \(u\) subtract the fractions. This also holds for \(r_i=1\). Apply to \(f\) and to \(u^{-(n+1)}f\). The integral with the second kernel is the Poisson average at \(\rho t\) of the nonnegative projection. Both error integrals are bounded by \(C M_{\rm HL}(\|f\|)(t)\) by concentric arcs. It follows that
\[
 \|P_{[0,n]}f(x)\|\le C\,\mathcal M_n f(t),\quad
 \mathcal M_n f=M_{\rm HL}(\|f\|)+M_{\rm HL}(\|P_+ f\|)
                    + M_{\rm HL}(\|P_+(\bar u^{n+1} f)\|).
\]
This expression has \(L^2(m)\) norm at most \(C\|f\|_2\) and is subadditive. Apply it to \(f=(\chi_i-1)g_n\), bounding the result by the sum for \(g_n\) and \(\chi_i g_n\). Integrate the squared estimate in \(x\) against \(\nu_i\), averaging the right side over \(t\in J_i\). The factor \(\|\nu_i\|/r_i\le B\) is uniform, the common term for \(g_n\) sums by disjointness and the separate terms have total squared norm \(\le C\|g_n\|_2^2\). This proves (DAG4) after summing over \(n\). For (DAG5) use \(f=H_n-(Y_i)_n\), where \(H=\sum_j\chi_j Y_j\). It vanishes on \(\tfrac12 J_i\), and the common term for \(H_n\) and individual terms for \((Y_i)_n\) give the stated bound. All sums are justified by the Hilbert norm convergence of the disjoint inputs and the nonnegative squared estimates.

## 3. Solving and correcting

Write \(\partial=\iota_F\). For the row case \(h\) is scalar, automatically a cycle. More generally take a cycle \(h\in\mathcal X(\lambda)\). Use the product formula of [R001 §2](2026-12-26-concentrated-weights.md) on Haar to solve \(\partial g=h\). This satisfies
\[
                   \|g\|_{Wm}\le C_{m_0,\delta,A}\|h\|_{Wm}.    \tag{DAG7}
\]
Indeed its only projection is the ordinary \(w\)-Fourier projection. On each fixed \(z\) the weight is \(W(w^D\overline{I(z)})\), so grouping by residues of \(w\) transports the bound in (DAG2) exactly, as in [R469 (AIB2)](2026-12-28-r469-angular-interpolation-and-a-common-background-operator.md). The fields in R001 are bounded in the full product measure. The equivalence of \(Wm\) with Haar for this individual weight justifies the calculation before taking the uniform bound.

We use the pointwise formal evaluations of R471 (DRA4) at every \(x\). In particular the product equation implies \(\partial_x g(x)=h(x)\) in the decreasing slot norm there. On ordinary \(H^2_z\) the operator \(\partial_x\) has a uniform bound from its grouped representation. The two descriptions agree wherever the unweighted slot norms are finite. By (DAG4), \(b_i=\Pi(\chi_i g)\) satisfies
\[
                h_i=\partial b_i,\qquad
          h_i(x)=h(x)+\partial_x(b_i-g)(x)
                              \quad\text{on }\tfrac14 J_i.
\]
This places \(h_i\) in \(\mathcal X(m+c_i^{-1}\nu_i)\): the indicated evaluations have summable squared slots by (DAG4), so truncating the degrees gives convergence in the corresponding space by (DRA3). Moreover
\[
        \sum_i\left(c_i\|h_i\|_m^2+\|h_i\|_{\nu_i}^2\right)
                                      \le C\|h\|_\lambda^2 .    \tag{DAG8}
\]
The cycle condition follows by \(\partial^2=0\) in the same coordinates. Solve \(\partial G_i=h_i\) locally at cost \(K\). Then \(b_i-G_i\) is a cycle in Haar. Use R001 §2 again to obtain \(Y_i\) with \(\partial Y_i=b_i-G_i\) and
\[
     \sum_i\left(c_i\|Y_i\|_m^2+c_i\|G_i\|_m^2+
                       \|G_i\|_{\nu_i}^2\right)
                          \le C(1+K)^2\|h\|_\lambda^2 .
\]
At the top exterior degree a cycle is zero, so take \(Y_i=0\) if appropriate. Now use (DAG5) and set
\[
          G=g-\partial Y,\qquad
          G(x)=(g-b_i)(x)+G_i(x)-\partial_x(Y-Y_i)(x)
                       \quad\text{on }\tfrac14 J_i.             \tag{DAG9}
\]
The first formula proves division in Haar and bounds the \(Wm\) cost. The second is an identity of formal evaluations from the Haar equation for \(Y_i\). Its three terms have finite total squared norms on the \(\nu_i\), bounded using (DAG4), the local estimates and (DAG5). As above this proves membership in \(\mathcal X(\lambda)\). The original equation then holds there by (DRA4) and slot truncation. One can take minimum norm linear solves throughout. This proves (DAG3).

## 4. Limit of this principle

A direct sum of local inverses multiplied by angular cutoffs would include nonphysical terms and would lose the equation under projection. The two differences controlled in (DAG4)–(DAG5) arise precisely because the input to each discarded kernel vanishes on a neighborhood. For example if a unit mass could approach the jump of an indicator within its arc, partial Fourier sums of a truncated analytic monomial at the jump could have logarithmic size. At \(x=1\) the sum for the indicator of the upper semicircle alone through degree \(n\) has imaginary part of order \(\sum_{1\le k\le n,\ k\ {\rm odd}}1/k\).

The factor \(C_{m_0,\delta,A,B}\) in (DAG3) does not tend to one by increasing the number of arcs. Iteration on arbitrarily deep nested intervals is not justified by this estimate. The next test is to absorb all wide Poisson tails for unequal arc lengths into one weight \(W\), without the cost of an upper bound on its maximum.
