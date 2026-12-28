# R430. Noncommuting moments of pointwise zero products

27 December 2026. Endpoint. Working proof conditional on failure alone. We strengthen [R425 (XDT17)](2026-12-27-r425-descent-through-exterior-degrees-and-the-mth-tensor-cost.md) to simultaneous spectral and commutator constraints. Section 3 gives a separate improvement to the growth tradeoff in (XDT15) at length three.

## 1. Directional tests

Use the selected parents of [R199 §1 (SAP1)](2026-12-26-stability-under-analytic-row-perturbations.md) under failure of a class of length \(m\ge3\) with fixed starting gap \(\delta>0\). Write \(A=A(\mathbb D^2)\), with Euclidean norms, and take
\[
 F\in A^{1\times m},\quad \delta-o(1)\le |F|\le 1
 \text{ on the closed bidisk},\quad M=\inf_{FY=1}\|Y\|_\infty\to\infty,
 \quad H=M F,\quad b=(1+\log M)(1+\log(1+\log M))^2/M.
\]
In any completely contractive unital Hilbert representation \(a\mapsto M_a\) take a unit vector \(x\), \(T=M_H^*\), \(t_j=\|T^j x\|\) by ordered iteration, \(\tau(a)=\langle M_a x,x\rangle\) linear in \(a\). Then \(1=t_0\le t_1\le t_2\le\cdots\) by near-inverses of \(H\).

For an algebra column \(V\in A^m\) define the numerical matrix
\[
       L(V)_{ij}=\tau(H_i V_j),\qquad
       \mathcal K=\{K\in A^m:HK=0,\ \|K\|_\infty\le1\}.
\]
Thus \(\operatorname{tr} L(K)=0\) and pointwise \((H^t K^t)(H^t U^t)=0\) whenever \(K,U\in\mathcal K\). The transpose has no conjugation. For fixed \(B\ge1\), on a tail depending only on \(B\) and the class, we prove
\[
 \boxed{\quad t_2\le B\ \Longrightarrow\
     \exists K,U\in\mathcal K:\quad
       \rho(L(K))\ge c_B,\qquad
       \|[L(K),L(U)]\|_{\rm op}\ge c_B .
       \quad}                                                       \tag{NKM1}
\]
Here \(\rho\) is spectral radius and \(c_B>0\) may depend on the class. The same first column works in both tests.

Choose \(g\in A^m,\ Hg=1,\ \|g\|_\infty\le2\). Write \(D=L(g)\), so \(\operatorname{tr}D=1\). We have \(\|L(V)\|_{\rm op}\le t_1\|V\|_\infty\) by testing \(\tau((H\bar u)(v^t V))\) with constant unit vectors \(u,v\) and using the adjoint of the first factor. Uniformly in such \(u,v\) and \(2\le R\le c/b\),
\[
       |u^*D v|\le C\left(\frac{t_2}{R}
                       +R^2\sup_{K\in\mathcal K}|u^* L(K)v|\right).
                                                                    \tag{NKM2}
\]
Indeed take \(h=v^t\) in (XDT5). Its smooth algebra columns \(G(s)\) solve \((H-s h)G(s)=1\), equal \(g\) at zero and have \(G,\partial_{\bar s}G\) uniformly bounded on \(|s|\le R\). The fixed mesh construction there works by (SAP1). Put \(a_s=hG(s), V_s=\partial_{\bar s}G(s)\). Then
\[
 \Theta_s=(1+s a_s)V_s-s(hV_s)G(s),\quad
 H\Theta_s=0,\quad \partial_{\bar s}a_s=h\Theta_s,\quad
 \|\Theta_s\|_\infty\le C(1+|s|).
\]
On the outer circle \(a_s=(HG(s)-1)/s\), so
\(|\tau((H\bar u)a_s)|\le C(t_2+t_1)/R\). The barred derivative of this scalar function is \(u^* L(\Theta_s)v\). Cauchy–Green at zero now proves (NKM2).

## 2. Spectral radius and commutator

If (NKM1) fails, take a sequence of late parents and vectors with \(t_2\le B\) where the supremum of the smaller of the two quantities tends to zero. Pass to a subsequence where \(D\to D_0\) and the compact sets \(\overline{L(\mathcal K)}\) converge in Hausdorff distance to a compact set \(S_0\). These sets lie in the closed ball of radius \(B\) in finite dimensional matrix space. For instance extract uniformly converging distance functions on this ball by finite nets, and take the zero set of their limit. Compactness then gives Hausdorff convergence. The set \(S_0\) is convex, balanced and traceless. Put \(S=\operatorname{span}_{\mathbb C} S_0\). Every element of \(S\) is a positive scalar multiple of an element of \(S_0\), by convexity and balance.

We have
\[
                 D_0 v\in S v\quad\text{for all }v,\qquad
                 \operatorname{tr}D_0=1 .                          \tag{NKM3}
\]
Indeed if \(u\) is orthogonal to \(S v\), pass to the limit in (NKM2) at fixed \(R\), then send \(R\) to infinity. This proves the inclusion by finite dimensional orthogonality. Take an eigenvector of \(D_0\) with eigenvalue of modulus at least \(1/m\). By (NKM3) some matrix of \(S\) has this same eigenvector and eigenvalue, hence is nonnilpotent.

Suppose \(S\) commutative. Split the space into joint generalized eigenspaces for a basis of \(S\), successively decomposing for each basis element since the others preserve each generalized eigenspace. On block \(j\) of size \(n_j\) all matrices \(L\in S\) can be put in common upper triangular form with constant diagonal \(\chi_j(L)\). Indeed commuting complex matrices have a common eigenvector by successively restricting eigenspaces, then one continues on the quotient. The constant diagonal follows from the single eigenvalue of each basis element on the block.

By (NKM3), \(D_0\) preserves the blocks and their triangular flags. For each choice of one coordinate \(i_j\) per block let \(v\) be the sum of those basis vectors. Choose \(L\in S\) with \(D_0 v=L v\). Reading the coefficient at \(i_j\) in block \(j\) gives \((D_0)_{i_j i_j}=\chi_j(L)\). Thus
\[
                 \sum_j n_j(D_0)_{i_j i_j}
                     =\sum_j n_j\chi_j(L)=0 .
\]
Average uniformly over independent choices of the \(i_j\)'s. This gives \(\operatorname{tr}D_0=0\), a contradiction.

Take \(L_0\in S\) nonnilpotent and \(L_1,L_2\in S\) with nonzero commutator. For all sufficiently small complex \(s\), \(L_0+sL_1\) remains nonnilpotent since its \(m\)-th power is nonzero. Except for at most one \(s\) it fails to commute with \(L_2\). Rescale these two matrices into \(S_0\) by positive constants. Approximate them along the sequence by two actual kernel moments. Continuity of the spectral radius in finite dimension and of the commutator norm contradicts the assumed sequence. This proves (NKM1).

## 3. Retaining the shifted row at length three

For \(m=3\) one can strengthen (XDT15) to
\[
                      t_2 t_3+t_2^3\ge c/b .                     \tag{NKM4}
\]
Take \(h=e_i^t\) in §1, \(H_s=H-s h\), and retain \(G(s),V_s\). Then \(H_s V_s=0,\ H_s G(s)=1\). Every coefficient of \(G(s)\wedge V_s\) lifts through \(H_s\) at cost \(C b\) by [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md). To check uniformity, use there the row \(F_s=H_s/M\) with the same normalization \(1/M\). For \(R\le c/b\) with sufficiently small \(c\), a further row displacement of norm at most \(c/(M b)\) fits inside (SAP1) by the triangle inequality. The gap is at least \(\delta/2\) on a tail. The proof of (ECD2) for a cycle uses only this common radius of bounded inverses, this gap and the given bounded normalized column. It does not require the normalization to be the exact reciprocal minimum at the shifted row. Equivalently apply the integral (ECD6) there at parameters zero with row \(F_s\), cycle \(V_s\) divided by a fixed bound and coordinate \(v\) for the omitted index. The cost through \(F_s\) is \(O(M b)\), as claimed after normalization.

Contract the bivector by \(H_s\) to get \(V_s\). In its \(i\)-th component the contraction uses only \(H_j\) with \(j\ne i\), unchanged by the shift. Thus for every \(l\)
\[
               |\tau(H_l h V_s)|\le C b(t_3+|s|t_2).
\]
Indeed each summand has two original factors \(H_l H_j\) and one factor of \(H_s\) from its lift. Expand only this last factor and test by the appropriate ordered adjoint. No parameter regularity of the lift is needed. Cauchy–Green on \(\tau(H_l a_s)\) now gives
\[
             |\tau(H_l g_i)|\le C(t_2/R+b R t_3+b R^2 t_2).
\]
Sum over \(l=i\) and use \(Hg=1\). Take \(R=C_1 t_2\) with a sufficiently large class constant to absorb the first term. If \(R>c/b\), \(t_2^3\) alone suffices on a tail. Otherwise substitution proves (NKM4). Since \(t_3\ge t_2\ge1\), (NKM4) implies (XDT15) up to constants. It gives \(t_3\ge c'/(b t_2)\) when \(b t_2^3\) is sufficiently small.

## 4. Scope and first open step

If the infimum inverse cost \(M_2\) for \(F^{\otimes2}\) satisfies \(M_2/M^2\ge\epsilon>0\), every exact norming law for that tensor row has \(t_2=M^2/M_2\le1/\epsilon\) at \(x=1\), by [R099 (EN2)](2026-12-26-exact-norming-law-and-defects.md). The tensor row has positive closed bidisk gap and supremum bound one. Thus (NKM1) would hold on every such law. At length three this coexists with \(\|P_X\overline{V_j}\|_2\le C b/\epsilon\) for all \(V\in\mathcal K\), by (XDT14), with \(X\) the analytic closure. No first-slot norming assumption is made.

Pointwise zero products do not force their averaged matrices to commute. A remaining test is to control the commutator in (NKM1) using the tensor norming identities and the small projections above. Neither this control nor a stronger pure power than \(t_3\gtrsim b^{-1/3}\) for all vectors is established. The vanishing of \(M_2/M^2\) at length three and strictness remain open.
