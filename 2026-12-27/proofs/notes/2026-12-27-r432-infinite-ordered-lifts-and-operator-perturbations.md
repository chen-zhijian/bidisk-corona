# R432. Infinite ordered lifts and operator perturbations of the normalized row

27 December 2026. Endpoint. Conditional on a selected failure sequence. This completes the investigation of ordered chains begun in [R431](2026-12-27-r431-controlling-every-partial-contraction-in-the-exterior-descent.md). The shifts may fail to commute with one another. They must commute with the entries of the represented row. All estimates here concern the normalized inverse problem.

## 1. Statement

Use [R425 §§1–3](2026-12-27-r425-descent-through-exterior-degrees-and-the-mth-tensor-cost.md) and the selection of [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md). For fixed \(m\ge2,\delta>0\) take \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), \(\delta-o(1)\le |F|\le1\) on the closed bidisk, with inverse norm infimum \(M\to\infty\). Write
\[
 H=M F,\quad q=(1+\log M)(1+\log(1+\log M))^2,\quad b=q/M,\qquad
 p=(5\cdot3^{m-2}-5)/2 .
\]
The selection ensures inverse cost at most two for \(H-sh\) whenever the algebra row \(h\) has norm at most one and \(|s|\le c_0/b\). Constants below may depend on the fixed class. On a tail, for every
\[
     1\le r\le c b^{-1/(p+2)},\qquad Hg=1,\quad \|g\|_\infty\le2 ,
\]
there exist algebra tensors \(Y_j\) with \(j+1\) ordered slots such that
\[
 \boxed{\quad Y_0=g,\qquad H Y_{j+1}=Y_j\quad(j\ge0),\qquad
       \sum_{j\ge0} r^j\|Y_j\|_\infty\le C r^p .\quad}             \tag{IOL1}
\]
Here each contraction is in the first slot and each norm is the supremum of the Euclidean tensor norm. No coefficient symmetry is asserted. At \(m=2\) the bound is constant on a ball of radius \(c b^{-1/2}\). At \(m=3\) the exponent is five and the radius is \(c b^{-1/7}\).

## 2. Finite depth with constants independent of depth

At any fixed depth \(n\ge1\), for a scalar input \(a\in A\) let
\[
 L_n(a)=\inf\left\{\sum_{j=1}^n r^{j-1}\|B_j\|_\infty:
   B_0=a,\quad H B_j=B_{j-1}\ (1\le j\le n)\right\}.
\]
Write \(L=L_n(1)\), and use \(L_n(1;g)\) when \(B_1=g\) is prescribed. At fixed parent, depth and radius, the unrestricted norm is equivalent to the algebra norm by the first contraction and powers of any inverse. In particular \(1\le L<\infty\). Triangle inequalities for continuous integrals are available without choosing continuous lifts. If \(H V=a\), using \(V\) and then prefixing to \(V\) the tensors of a chain for \(1\) gives
\[
        L_n(a)\le \|V\|_\infty(1+r L).
\]
Alternatively \(L_n(a)\le\|V\|_\infty+r\sum_i L_n(V_i)\) by lifting the coordinates with the first index retained as the last slot. Both constructions truncate the added chains at depth \(n-1\).

Use the tests in (XDT3), replacing \(P_n\) by \(L_n\). Thus \(E_k\) is the supremum of \(L_n([Z\wedge g]_J)\) over all allowed \(g\), cycles \(Z\) of degree \(k-1\) and norm at most one, and increasing \(k\)-subsets \(J\). A cycle means \(\iota_H Z=0\). Let \(D_k\) use coefficients of cycles of degree \(k\) and norm at most one. The two lifting procedures give
\[
 \begin{split}
  L\le L_n(1;g)&\le 2+m r E_1,\\
  D_k&\le C(1+r E_{k+1})\qquad(1\le k\le m-2),\\
  E_{m-1}&\le C b(1+r L).
 \end{split}                                                       \tag{IOL2}
\]
Indeed \(W=\iota_H(g\wedge W)\) supplies the first lift of a cycle coefficient. The final estimate uses the \(O(b)\) first lift from [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md) as in (XDT3).

For \(1\le k\le m-2\) set \(h v=[Z\wedge v]_J\). On \(|s|\le R_k\), \(2\le R_k\le c_1/b\), use the smooth family of (XDT5), with \(G(0)=g\), \((H-sh)G(s)=1\), and both \(G\) and \(U_s=\partial_{\bar s}G\) uniformly bounded. Write \(a_s=hG(s)\). On the circle \(a_s=H(G(s)-g)/s\), so \(L_n(a_s)\le C(1+rL)/R_k\). In the disk,
\[
 \partial_{\bar s} a_s=[Z\wedge\Theta_s]_J,\qquad
 \Theta_s=(1+s a_s)U_s-s(hU_s)G(s),\qquad H\Theta_s=0.
\]
This follows by applying \(H\) and \(h\) to the displayed expression. Since \(Z\wedge\Theta_s\) is a cycle of norm at most \(C(1+|s|)\), Cauchy–Green at zero and (IOL2) give
\[
 E_k\le C\left(\frac{1+rL}{R_k}+R_k^2(1+r E_{k+1})\right).        \tag{IOL3}
\]
The disk integral costs at most \(C D_k\int_0^{R_k}(1+t)\,dt\). The estimate holds at each finite depth, including one.

## 3. Absorption and extension

Choose \(A_0\ge2\), put \(w_1=r\), and take
\[
         R_k=A_0 r w_k,\qquad w_{k+1}=r R_k^2 w_k .
\]
Then \(w_k=C_{A_0,k}r^{\ell_k}\), \(\ell_1=1,\ \ell_{k+1}=3+3\ell_k\), so \(\ell_k=(5\cdot3^{k-1}-3)/2\) and \(\ell_{m-1}=p+1\). Substituting (IOL3) in (IOL2) yields
\[
 L_n(1;g)\le C_m\left(1+
  \sum_{k=1}^{m-2} w_k\left(\frac{1+rL}{R_k}+R_k^2\right)
                  +w_{m-1} b(1+rL)\right).                       \tag{IOL4}
\]
The constant here does not depend on \(A_0\). For \(m=2\) the sum is empty. Choose \(A_0\) large first so the boundary fractions together cost at most \(L/4\), using \(1+rL\le2rL\). Then choose \(c_2>0\) small so the final term costs at most \(L/4\) for \(r\le c_2 b^{-1/(p+2)}\). In this range each radius is admissible on a tail, since \(1+\ell_k<p+2\) when \(k\le m-2\). Finally \(w_k R_k^2=w_{k+1}/r\le C r^p\). As \(L\le L_n(1;g)\), absorption proves \(L_n(1;g)\le C r^p\) independently of \(n\).

Take \(c=c_2/2\) and use a chain at radius \(2r\), of depth \(n\) so large that \(r^n\|B_n\|_\infty\le1/2\). This is possible since the weighted sum with the prescribed first column is at most \(C(2r)^p\) with constant slack, giving \(r^n\|B_n\|_\infty\le C 2^{1-n}r(2r)^p\). For \(l\ge0,\ 1\le j\le n\), define
\[
               Y_{ln+j-1}=B_j\otimes B_n^{\otimes l}.
\]
At each join \(H B_1=1\) gives the preceding tensor exactly. The sum at radius \(r\) is bounded by the cost of the first block times the geometric series with ratio \(r^n\|B_n\|_\infty\). This proves (IOL1) inside the algebra.

## 4. Operator substitution

Let \(\pi:A\to B(\mathcal H)\) be a unital completely contractive representation. Suppose \(\|[U_1,\ldots,U_m]\|\le r\) in operator row norm and \(U_i\pi(H_a)=\pi(H_a)U_i\) for all \(i,a\). Define a column by
\[
 V(U)_a=\sum_{j\ge0}\ \sum_{i_1,\ldots,i_j}
 U_{i_1}\cdots U_{i_j}\pi(Y_{j,a i_1\ldots i_j}).
\]
Then
\[
       (\pi(H)-U)V(U)=I,\qquad V(0)=\pi(g),\qquad
                          \|V(U)\|\le C r^p .                    \tag{IOL5}
\]
Indeed the row of words of length \(j\) has norm at most \(r^j\) by iteration. Its direct sum over \(a\) acts on the represented tensor column of norm at most \(\|Y_j\|_\infty\), proving absolute convergence by levels. Multiplication by \(\pi(H)\) moves through the words and contracts the first tensor index. Thus each term of positive degree becomes \(U\) times the preceding column term, in precisely the written order. The constant term gives \(I\). Neither commutation between the \(U_i\) nor commutation with all the coefficients of the lifts was used.

For pairs, use the largest permitted \(r\) and let \(u=\|[U_1,U_2]\|\le r\). The positive degrees cost at most \(C u/r\). Taking initial inverses with norms decreasing to one bounds the infimum cost by \(1+C\sqrt b\,u\). These bounds are for \(H=MF\). For the original row the inverse still costs a factor \(M\), and the allowed perturbation radius in its original scale is \(r/M\). The construction gives no uniform bound on \(M\), and supplies no strict slice estimate.
