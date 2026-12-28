# R425. Descent through exterior degrees and the mth tensor cost

27 December 2026. Endpoint. Working proof conditional on failure alone. On the selected algebra parents the normalized cost of every tensor power of degree at least the row length tends to zero. This lowers the first degree of vanishing in [R409 (HST9)](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md) from \(2m-2\) to \(m\). We also obtain a criterion for vanishing at degree two in terms of the cost of lifting individual kernel entries. The criterion is unresolved for \(m\ge3\).

## 1. Statement and normalized norms

Use [R199 §1 (SAP1)](2026-12-26-stability-under-analytic-row-perturbations.md) for a failing class \(m\ge2,\delta>0\). Write \(A=A(\mathbb D^2)\) and use its supremum norm with Euclidean tensor and exterior norms. The selected rows \(F\in A^{1\times m}\) satisfy \(\delta-o(1)\le |F|\le1\) on the whole closed bidisk. Let \(M_n\) be the infimum algebra inverse norm of \(F^{\otimes n}\), and write
\[
 M=M_1\to\infty,\quad \lambda=1/M,\quad
 q=(1+\log M)(1+\log(1+\log M))^2,\quad b=q/M,\quad H=F/\lambda .
\]
In particular the infimum inverse norm of \(H\) is one. For every algebra row \(h\) of norm at most one and every complex \(t\) of modulus at most \(c_0/b\) the infimum inverse norm of \(H-th\) is at most two. Indeed the perturbation of \(F\) has norm at most \(c_0/q\), and the perturbed row retains a gap of at least \(\delta/2\) on a tail. All constants below may depend on the class and \(c_0\).

On this same sequence we prove
\[
 \boxed{\quad
          \frac{M_n}{M^n}
             \le \left(C b^{\,3^{2-m}}\right)^{\lfloor n/m\rfloor},
                           \qquad n\ge1 .
       \quad}                                                       \tag{XDT1}
\]
In particular \(M_3\le C M^{8/3}q^{1/3}\) in length three. For high orders one should take the minimum with (HST9). No upper bound on degrees in relation to \(M\) occurs in (XDT1).

For scalar \(a\in A\) let
\[
 P_n(a)=\inf_{H^{\otimes n}Y=a}\|Y\|_\infty,\qquad
 P_0(a)=\|a\|_\infty .
\]
Use ordered slots and algebra coefficients. Then \(P_n(1)=M_n/M^n\), and for \(n\ge1\)
\[
 \lambda^n\|a\|_\infty\le P_n(a)\le P_{n-1}(a),\quad
 P_n(H_i a)\le P_{n-1}(a),\quad
 P_n(a v)\le P_n(a)\|v\|_\infty\quad(v\in A).
                                                                    \tag{XDT2}
\]
The first lower bound uses \(|H|\le1/\lambda\). Tensoring with a near-inverse of \(H\), or with the coordinate vector \(e_i\), gives the next two estimates. Scalar multiplication gives the last. The norms are equivalent at each fixed parent, so algebra-valued integrals obey the triangle inequality for \(P_n\). Similarly \(P_{n+j}(a v)\le P_n(a)P_j(v)\). It therefore suffices for (XDT1) to treat \(n=m\).

## 2. Exterior tests

Contraction \(\iota_H\) is linear, without conjugation. Call an algebra exterior vector a cycle if \(\iota_H Z=0\). We use arbitrary exterior vectors without requiring any factorization. Scalars are cycles of degree zero.

For \(1\le k\le m-1,\ n\ge0\), put
\[
 \begin{split}
 E_{k,n}&=\sup P_n([Z\wedge g]_J),\\
 D_{k,n}&=\sup P_n([W]_J).
 \end{split}
\]
Here \(J\) runs over increasing \(k\)-subsets of coordinate indices, the brackets extract the indicated coefficient, \(Z,W\) are algebra cycles of degrees \(k-1,k\) respectively and norm at most one, and \(Hg=1,\ \|g\|_\infty\le2,\ g\in A^m\). All choices can vary with the parent. We have
\[
 \begin{split}
     D_{k,n}&\le m E_{k+1,n-1}
                    &&(1\le k\le m-2,\ n\ge1),\\
     P_{n+1}(1)&\le m E_{1,n} &&(n\ge0),\\
     E_{m-1,1}&\le C b .
 \end{split}                                                       \tag{XDT3}
\]
Indeed \(W=\iota_H(g\wedge W)\) by the antiderivation rule. Each coefficient is a sum of at most \(m\) terms treated by (XDT2). Apply the same rule to \(1=Hg\) for the second line. For the last line \(Z\) has degree \(m-2\) and the coefficient equals, up to sign, the top coefficient of \(Z\wedge e_j\wedge g\) for the omitted index \(j\). By [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md) and \(\iota_F Z=0\), it is \(F Y\) with \(\|Y\|_\infty\le C q\). Thus \(P_1\) costs at most \(C\lambda q\). This includes \(m=2\).

## 3. One scalar shift with an error in the original kernel

For any \(1\le k\le m-1,\ n\ge1\) we claim that
\[
              E_{k,n}\le C\big(R^{-1}+R^2D_{k,n}\big)
                         \qquad (2\le R\le c/b)                   \tag{XDT4}
\]
with \(c>0\) sufficiently small. Fix a test \(Z,g,J\). Define the algebra row \(h\) by \(h v=[Z\wedge v]_J\). Then \(\|h\|_\infty\le1\), since exterior multiplication by a vector has operator norm at most its length.

Choose a smooth algebra-column-valued \(G(t)\) on a neighborhood of \(|t|\le R\) with
\[
 (H-t h)G(t)=1,\qquad \|G(t)\|_\infty+\|\partial_{\bar t}G(t)\|_\infty\le C,
 \qquad G(t)=\frac{g}{1-t h g}\quad(|t|\le r_0)
                                                                    \tag{XDT5}
\]
for an absolute \(r_0>0\). For details, cover the parameter disk by lattice centers of mesh \(1/100\) at distance at most \(1/10\) from it, taking \(c\le c_0/2\). At each center \(u\) use an algebra inverse \(Y\) of \(H-u h\) of norm at most three and extend by \(Y/(1-(t-u)hY)\) for \(|t-u|<1/10\). These choices are holomorphic and uniformly bounded there. Use smooth bump functions equal to one within \(1/50\) of the respective centers and supported within \(1/20\), normalized by their sum. The sum is at least one near the disk, and overlap and first derivatives are bounded independently of its radius. This partition preserves the equation. Blend the result near the origin with the indicated local choice using a fixed smooth cutoff equal to one within \(r_0=1/100\) and supported within \(2r_0\). This proves (XDT5).

Write \(a_t=hG(t)\) and \(U_t=\partial_{\bar t}G(t)\). We have
\[
 HG(t)=1+t a_t,\quad H U_t=t hU_t,\qquad
 \Theta_t=(1+t a_t)U_t-t(hU_t)G(t).
\]
Consequently
\[
       H\Theta_t=0,\qquad
       h\Theta_t=\partial_{\bar t} a_t,\qquad
       \|\Theta_t\|_\infty\le C(1+|t|).
\]
The key cancellation is \(h\Theta_t=(1+t a_t)hU_t-t(hU_t)a_t\). Thus \(Z\wedge\Theta_t\) is a cycle for the original row and
\[
       P_n(\partial_{\bar t}a_t)\le C(1+|t|)D_{k,n}.
                                                                    \tag{XDT6}
\]
On the outer circle (XDT2) gives
\[
       P_n(a_t)\le\frac{1}{R}\left(\sum_i P_{n-1}(G_i(t))+P_n(1)\right)
                        \le C/R .
\]
Cauchy–Green on the disk gives the claimed estimate at zero, since the area contribution is at most \(C D_{k,n}\int_0^R(1+r)\,dr\). This argument can be applied after any scalar continuous functional and then by duality in \(P_n\). All integrations are at the fixed parent.

## 4. Iteration and tests on powers

Write \(\beta_k=3^{-(m-1-k)}\). Then
\[
     E_{k,m-k}\le C b^{\beta_k}\quad (1\le k\le m-1),\qquad
     D_{k,m-k}\le C b^{3\beta_k}\quad (1\le k\le m-2).
                                                                    \tag{XDT7}
\]
Start with \(E_{m-1,1}\) from (XDT3). If the first estimate holds at \(k+1\), then the second at \(k\) follows from (XDT3) since \(\beta_{k+1}=3\beta_k\). Use \(R=b^{-\beta_k}\) in (XDT4), admissible on a tail because \(\beta_k\le1/3\) here. This proves the first estimate at \(k\). Finally \(P_m(1)\le m E_{1,m-1}\), proving (XDT1).

For example any algebra \(k\)-vector \(V\) with \(1\le k\le m-2\) satisfies
\[
 P_{m-k}([V]_J)
 \le C\left(b^{3\beta_k}\|V\|_\infty+
                 b^{\beta_k}\|\iota_H V\|_\infty\right).
                                                                    \tag{XDT8}
\]
Indeed \(V-g\wedge\iota_H V\) is a cycle of norm at most \(\|V\|_\infty+2\|\iota_H V\|_\infty\). Use \(D\) on this term and \(E\) on \(g\wedge\iota_H V\), since \(\iota_H^2=0\).

There is extra decay for higher powers. For fixed positive integer \(p\), the coefficient of \(t^{p-1}\) in \(a_t\) near zero is \(a_0^p\), by (XDT5). Apply Cauchy–Green on the annulus \(r_0\le|t|\le R\) to \(a_t/t^p\). By (XDT6) and the outer-circle estimate,
\[
 P_n(a_0^p)
 \le C\left(R^{-p}
         +D_{k,n}\int_{r_0}^R(1+r)r^{1-p}\,dr\right).
                                                                    \tag{XDT9}
\]
For \(k\le m-2,\ n=m-k,\ R=b^{-\beta_k}\), this yields the following bounds for \(a_0=[Z\wedge g]_J\).
\[
 P_{m-k}(a_0^p)\le C_{m,\delta,p}
 \begin{cases}
 b^{p\beta_k},&p=1,2,\\
 b^{3\beta_k}\log(1/b),&p=3,\\
 b^{3\beta_k},&p\ge4 .
 \end{cases}                                                       \tag{XDT10}
\]
For \(k=1\) we may take \(a_0=h g\) for any algebra contraction row \(h\). Indeed use the same \(G,\Theta\) and bound \(P_n(h\Theta)\) by summing over the \(m\) coordinates, using (XDT2). In particular (XDT10) holds for any monomial \(g_{j_1}\cdots g_{j_p}\) at fixed \(p\). To see this, use \(h=p^{-1}\sum_{\ell=1}^p \xi_\ell e_{j_\ell}^t\) and extract the coefficient of \(\xi_1\cdots\xi_p\) on the parameter torus. It equals \(p!p^{-p}\) times the desired monomial including when indices repeat.

For another formulation let \(m\ge3,\ Fg'=c'\lambda,\ 1/2\le c'\le1\), where \(g'\) is an algebra contraction. For all \(p\ge4\) simultaneously and all contraction algebra rows \(V\) on the ordered \(p\)-fold tensor product,
\[
          P_{m-1}( V (g')^{\otimes p})\le C b^{3\beta_1}.
                                                                    \tag{XDT11}
\]
Apply the monomial estimate to \(g=g'/c'\) only at order four. Contract \(V\) with the remaining \(p-4\) copies of \(g'\), leaving at most \(m^4\) algebra coefficients each bounded by one. This avoids growth with the moving order.

## 5. The missing degree at length three

Define the single-slot normalized cost
\[
 \kappa=D_{1,1}
    =\sup_{K\in A^m,\ FK=0,\ \|K\|_\infty\le1}
                    \max_i P_1(K_i).
\]
The same argument proves
\[
            \frac{M_2}{M^2}\le C\left(b+\kappa^{1/3}\right).
                                                                    \tag{XDT12}
\]
Use (XDT4) at \(k=n=1\) with \(R=\min(\kappa^{-1/3},c/b)\), interpreting the first entry as infinity at zero. If \(R<2\) the estimate is trivial on a tail by \(M_2\le M^2\). Otherwise use \(R^2\kappa\le\kappa^{1/3}\) and (XDT3). The test concerns the scalar lift of each individual kernel entry, with choices allowed to depend arbitrarily on that entry. It requires no common linear lift or holomorphic family of lifts as in [R411 §§1–2](2026-12-27-r411-transport-of-kernels-and-the-cost-of-holomorphic-shifts.md).

In particular suppose \(m=3\) and \(M_2/M^2\ge\epsilon>0\) along a subsequence. At every sufficiently late such row there is a bounded kernel column \(K\) of norm at most one and an index \(i\) such that
\[
  \inf_{FY=K_i}\|Y\|_\infty\ge c_\epsilon M,\qquad
  \inf_{F^{\otimes2}Y=K_i}\|Y\|_\infty\le C M q .
                                                                    \tag{XDT13}
\]
The first follows from (XDT12) and the definition of supremum. The second holds for every such entry by (XDT7). Thus the one-slot cost would be comparable to the full inverse cost while the two-slot cost of the same entry could exceed it by at most a polylogarithmic factor.

In any unital completely contractive Hilbert representation \(a\mapsto M_a\), use \(T=M_H^*\) and let \(T^n\) act by ordered iteration on each output entry. For all \(x\),
\[
     \|M_a^* x\|\le P_n(a)\|T^n x\|.
\]
This is the adjoint of the defining lift identity, followed by the infimum. In particular (XDT1) forces \(\|T^m x\|\ge c b^{-3^{2-m}}\|x\|\). In length three we have for every algebra \(g\) as in §2 and every admissible \(K\) in (XDT13)
\[
     \max_i\|M_{K_i}^*x\|\le C b\|T^2 x\|,\qquad
     \max_i\|M_{g_i}^*x\|\le C b^{1/3}\|T^2 x\| .                  \tag{XDT14}
\]
Yet the matrix of vectors \(U_{ij}=M_{g_j}^*T_i x\), \(T_i=M_{H_i}^*\), satisfies
\[
   \sum_i U_{ii}=x,\qquad
   \sum_{ij}\|U_{ij}\|^2\le 4\|Tx\|^2,\qquad
   \sum_{ij}\|T U_{ij}\|^2\le4\|T^2 x\|^2 .
\]
The trace uses \(Hg=1\). The other bounds use commutation of adjoints and the row of entries \(g_j\) having norm at most two. Thus even if the entries \(M_{g_j}^*x\) tend to zero for unit vectors with bounded \(\|T^2x\|\), their first \(T\)-images cannot all tend to zero. Testing at \(Tx\) in (XDT14) would involve \(\|T^3 x\|\), which must diverge.

## 6. Growth on a single vector and a detectable kernel moment

There is a stronger form of (XDT1) at the level of the individual representation. Let \(x\) be a unit vector, put \(t_j=\|T^j x\|\), \(t_0=1\), and \(\tau_x(a)=\langle M_a x,x\rangle\), linear in \(a\). The numbers \(t_j\) are nondecreasing since \(H\) has inverses of norms arbitrarily close to one. Then
\[
 \boxed{\quad
       t_m\prod_{j=2}^{m-1} t_j^{\,2\cdot3^{m-1-j}}\ \ge\ c/b .
       \quad}                                                       \tag{XDT15}
\]
In particular at length three,
\[
                        t_2^2 t_3\ge c/b .
\]
If \(t_2\) stays bounded, the required growth in \(t_3\) is of order at least \(M/q\), compared to the elementary upper bound \(M t_2\). This improves the lower bound \(c b^{-1/3}\) from (XDT1) in that regime.

To prove (XDT15), for \(1\le k\le m-1\) form \(e_k,d_k\) by the same suprema as \(E_{k,n},D_{k,n}\) but replacing \(P_n(a)\) in both by
\[
       \max_{i_1,\ldots,i_k} |\tau_x(H_{i_1}\cdots H_{i_k} a)| .
\]
These scalar tests are bounded by \(t_k\|a\|_\infty\). The same contraction identity as in (XDT3) gives
\[
     1\le m e_1,\qquad d_k\le m e_{k+1}\quad(k\le m-2),
                \qquad e_{m-1}\le C b t_m .
\]
In the last estimate use the actual one-slot lift through \(H\) of norm at most \(C b\), introducing a further factor \(H_i\) inside the scalar test. For \(k\le m-2\) the proof of (XDT4) gives
\[
   e_k\le C\big(t_{k+1}/R_k+R_k^2 d_k\big),
                       \qquad 2\le R_k\le c/b .                  \tag{XDT16}
\]
Indeed on the boundary use \(a_t=(HG(t)-1)/t\), so the tested bound is \(C(t_{k+1}+t_k)/R_k\). The area estimate uses \(Z\wedge\Theta_t\) itself, before taking absolute values, with exactly the original product of \(k\) factors of \(H\). This proves (XDT16).

For \(m=2\) the base and top estimates suffice. Otherwise iteration gives
\[
  1\le C_1\left(
    \sum_{k=1}^{m-2}\frac{t_{k+1}}{R_k}\prod_{s<k} R_s^2+
       b t_m \prod_{s=1}^{m-2}R_s^2\right).
\]
Choose a large constant \(A_0\ge2\) with \(C_1(m-2)/A_0\le1/2\) and define the numbers \(R_k=A_0 t_{k+1}\prod_{s<k}R_s^2\) in increasing index order. If all fit within \(c/b\), this gives \(b t_m\prod_s R_s^2\ge1/(2C_1)\). If any exceeds \(c/b\), the same product is at least \(c^2/b\) by \(t_m\ge1\), without invoking (XDT16) outside its range. Expanding the product,
\[
       \prod_{s=1}^{m-2} R_s^2
                =\prod_{j=2}^{m-1}(A_0 t_j)^{2\cdot3^{m-1-j}},
\]
which proves (XDT15).

There is a separate conclusion for \(m\ge3\) when \(t_2\le B_0\), with \(B_0\ge1\) fixed. Use only (XDT16) at \(k=1\) with \(R_1=C_2 B_0\) for a sufficiently large class constant \(C_2\), admissible on a tail depending on \(B_0\). Since \(e_1\ge1/m\), there is an algebra kernel column \(K\) of norm at most one for which the numerical matrix
\[
      L_{ij}=\tau_x(H_i K_j),\qquad
      \operatorname{tr} L=0,\qquad \max_{ij}|L_{ij}|\ge c B_0^{-2}
                                                                    \tag{XDT17}
\]
has a large entry. The trace vanishes by \(HK=0\). Choosing one column within half the supremum suffices. Equivalently there are a constant unit column \(u\) and a constant unit row \(h\) with \(hu=0\) and
\[
                   |\tau_x((H u)(hK))|\ge c' B_0^{-2}.
\]
For off-diagonal entries use coordinate choices. The differences \(L_{ii}-L_{jj}\) are sums of two such tests, using \(u=(e_i\pm e_j)/\sqrt2,\ h=(e_i^t\mp e_j^t)/\sqrt2\). Each diagonal entry is the average of these differences by trace zero.

For example, if \(M_2/M^2\ge\epsilon\), apply [R099 (EN2)](2026-12-26-exact-norming-law-and-defects.md) at each individual tensor row \(F^{\otimes2}\). On any of its exact norming laws, \(x=1\) gives \(t_2=M^2/M_2\le1/\epsilon\). The tensor row is an algebra row with a positive closed bidisk gap and supremum bound one, as required. In length three (XDT17) holds on that very law even though every bounded kernel column has small individual projections by (XDT14). In fact, for the column of (XDT17) and \(P_X\) the projection onto the analytic closure on this law,
\[
 \max_j\|P_X\overline{K_j}\|_2\le C b/\epsilon,\qquad
 \max_{ij}\left|\int H_i K_j\right|\ge c\epsilon^2 .
\]
This tests the first moments after multiplication by the normalized row. It does not assert a small bound for that multiplication.

## 7. Scope

The uniform constant gain at degree two in [R419 (JPS14)](2026-12-27-r419-the-initial-jet-slope-and-two-resolvents.md) remains distinct from vanishing. A next test is to estimate the single-slot kernel cost in (XDT12) on the same selected rows, or to contradict the trace identity above by controlling the first images of the small columns in (XDT14). The argument here does not infer a smaller-degree limit solely from a larger-degree one. Neither strictness nor a full inverse bound is obtained.
