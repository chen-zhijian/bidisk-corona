# R330. A local quotient bound and physical adaptive partitions

27 December 2026, endpoint. Conditional working proof. We extend [R329 (SL2)](2026-12-27-r329-sharp-norm-localization-on-two-selected-regions.md) in three ways. The symbol can be any matrix, the norm on the right can be taken after a bounded holomorphic correction on an open product, and the sets can be chosen down a tree. There is no bound on the two matrix dimensions or on the number of children at each vertex. The depth and the cost of the correction must be fixed first. The results concern adjoints under \(s=S_z(m,\delta)\le1\).

## 1. Statement for one product

Use the setup of R329, with \(\delta\le|F|\le1\) on the closed bidisk and all physical laws individually equivalent with bounded densities in both directions to normalized product Haar. In \(\mathcal H=\overline A^{L^2(\mu)}\), \(A=A(\mathbb D^2)\), take \(x\in\mathcal H^e\) of norm at most one. Assume
\[
  \|M_F^*x\|=o(1),\qquad
  \|M_{1-B_i}^*x\|=o(1)\quad(1\le i\le d),                       \tag{LQ1}
\]
with identities on the auxiliary space implied. Here the \(B_i\) are selected scalar lifts from [R326 (WP3)](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md) for the two coordinate shifts \(p_i=z,w\), with corresponding weights \(\chi_i\). The count \(d\) and the partition controls are bounded. Use
\[
 \Theta_p=\prod_{i:p_i=p}\chi_i,\qquad
 U_p=\{b\in\mathbb D:\Theta_p(b)>1/2\},\qquad U=U_z\times U_w .
\]
Use one for empty products. Write \(F_e=F\otimes I_e\). For any moving contraction \(G\in A^{e\times n}\) and fixed \(C<\infty,\ C\ge0\) define
\[
 q_C(G;U)=\inf_{\|D\|_{H^\infty(U)}\le C}
      \|G-F_eD\|_{H^\infty(U)},\qquad D:U\to\mathbb C^{me\times n} ,
\]
using operator norm, with value zero for empty \(U\). Then
\[
             \boxed{\ \|M_G^*x\|\le q_C(G;U)\|x\|+o(1).\ }         \tag{LQ2}
\]
Functions on different components need not be related. The estimate is uniform for sequences as above, and in squared sum for direct sums with bounded total input norm and vanishing total squared errors in (LQ1). In the latter formulation the sum of squared **positive parts of the excesses** is \(o(1)\). Indeed, if the total error in Hilbert norm is \(\epsilon\to0\), components with error larger than \(\sqrt\epsilon\) times their norm have total squared mass at most \(\epsilon\). On the remaining nonzero components normalize and apply the uniform sequential assertion. One may add a positive null sequence to \(\epsilon\).

## 2. The first restriction and matrix weights

Assume \(\|x\|=1\) by the same normalization, and choose a norming unit \(y\in\mathcal H^n\) so that \(x^*G y=\|M_G^*x\|\). Apply R329 (SL3)–(SL9) to the \(z\) shift, with \(R\) now the concatenation of \(F_e\) and \((1-B_i) I_e\) for all \(w\) choices. Write \(a\) for the input dimension of \(R\). The martingale comparisons there apply to the entire matrix, since the errors are norms of rows between Hilbert spaces and the test in (SL3) is one constant unit direction. In (SL5) use (WP3) for the amplified singular vector.

Make the following adjustment to the first restriction. After choosing the individual terminal radius \(r<1\) in (SL7), put
\[
     K=\{z:\ |z|\le (1+r)/2,\ \Theta_z(z)\ge9/16\}\Subset U_z .
\]
The retained intervals lie in \(K^\circ\) since \(\Theta_z\ge5/8\) there. If there are none in the sense that \(K^\circ\) is empty, (SL7) suffices. Take \(\mathcal C\) to be the uniform closure on \(K\times\mathbb T\) of polynomials in \(w\) with coefficients in \(A(K)\), the continuous functions on \(K\) holomorphic in its interior. Substitution in (SL8) is contractive at every matrix level and holomorphic in \(K^\circ\) by polynomial approximation in \(w\) only. Thus the analytic cancellation of (SL9) holds in this algebra. We obtain
\[
 \|\Lambda\|_{(\mathcal C^{e\times n})^*}\le1,\quad
 \Lambda(G)=x^*G y+o(1),\quad
 \sup_{D\in\mathcal C^{a\times n},\ \|D\|\le1}|\Lambda(RD)|=o(1). \tag{LQ3}
\]
In particular, neither a polynomial approximation across holes of \(K\) nor a bounded extension of local holomorphic functions across those holes is needed.

Use the pairing \(\operatorname{tr}(\lambda^*G)\). Hahn–Banach and measure representation give two matrix measures \(\lambda,\rho\) for \(\Lambda\) and \(D\mapsto\Lambda(RD)\), of variation at most 1 and \(o(1)\) respectively in **trace norm**, by duality with the operator norm. In finite dimensions the variation formula follows also by taking densities relative to the sum of entry variations and testing against measurable polar factors, approximated in integral by continuous contractions.

As in (SL10), convolve in \(w\) with a bounded probability density on a sufficiently short arc. For each rotation \(T\), add to the rotated second measure the pushforward by \(T\) of \((R\circ T-R)^*\lambda\). Its trace variation is bounded by \(\|R\circ T-R\|_\infty\|\lambda\|_{\rm TV}\). Since \(D\circ T\) is in the same algebra, the averaged measures have bounded densities \(L,P\) relative to \(\sigma=\kappa\times dm\), with \(\kappa\) the sum of the first marginals of the original variations plus a point mass on \(K\), normalized. The individual bounds need not be uniform. Choose the arc after \(G,R\). With \(|S|=(S^*S)^{1/2}\),
\[
 \int\operatorname{tr}|L|\le1,\quad\int\operatorname{tr}|P|=o(1),
 \quad\int\operatorname{tr}(L^*G)=\Lambda(G)+o(1),\quad
 \int\operatorname{tr}(L^*RD)=\int\operatorname{tr}(P^*D)
             \quad(D\in\mathcal C^{a\times n}).                  \tag{LQ4}
\]
All integrals in this construction use \(\sigma\).

For a positive null sequence \(\tau\) set
\[
 W=|L|+|P|+\tau I_n/n,\qquad
 \|D\|_W^2=\int\operatorname{tr}(D W D^*).
\]
Let \(\mathcal H'\) be the completion of \(1\times n\) rows over \(\mathcal C\) in this norm, identifying zero classes. Use its left amplifications for larger matrices and let \(\Pi\) denote weighted projection from the ambient space in each size. Take
\[
    y'=I_n,\qquad x'=\Pi(LW^{-1}),\qquad
    M_R^*x'=\Pi(PW^{-1}).                                        \tag{LQ5}
\]
The last identity is (LQ4) on a dense set. We have
\[
   \|y'\|_W^2\le1+o(1),\qquad \|x'\|_W^2\le1,\qquad
   \|M_R^*x'\|_W^2=o(1).
\]
Indeed \(0\le|S|\le W\) gives \(|S|W^{-1}|S|\le|S|\) by squaring the contraction \(W^{-1/2}|S|W^{-1/2}\). Take traces for \(S=L,P\). Individual norm equivalence to the product norm and nonnegative \(w\) frequencies ensure the \(w\)-shift is a pure isometry. Left multiplication by matrices over \(\mathcal C\) retains its supremum norm bound at every size. The factor \(I_n/n\) prevents any dimensional loss.

## 3. The second restriction and local subtraction

For this weighted space the proofs of (SL3)–(SL6) are unchanged. In particular if \(Q=FJ\) is the filter from R326 §3 in variable \(w\) at \(b\), \(A_Q(b)=I\) by divisibility. For every constant Wold vector \(v\),
\[
 \mathbb E_b\|(I-A_Q)v\|^2
 =\mathbb E_b\|(A_Q-\tfrac12 I)v\|^2-\tfrac14\|v\|^2
 \le(\eta+\eta^2)\|v\|^2 .
\]
This uses the global multiplier bound on \(Q-1/2\). The same restricted lifts \(B_i\) have (WP3) by the symbol substitution and Green argument of R326 §2 as in R329 §2. In particular the small label errors in (LQ5) imply (SL5) in \(w\).

Use (SL7) with \(x',y',G\) in this space. For each \(H\in H^\infty(U)^{e\times n}\) define its symbol at \(b\in U_w\) by taking the shift symbol at \(b\) of multiplication by \(H(\cdot,b)|_K\), an \(A(K)\) matrix independent of the shift variable. It has norm bounded by \(\sup_{z\in K}\|H(z,b)\|\), respects products between compatible sizes, and is holomorphic on \(U_w\). Indeed \(b\mapsto H(\cdot,b)|_K\) is holomorphic in uniform norm by the Cauchy formula, and the bounded shift symbol map on each fixed coefficient is holomorphic. It agrees on global \(G\) by polynomial approximation.

Consequently the second retained sum (SL8) defines a functional \(\Lambda_2\) on these bounded holomorphic matrices satisfying
\[
 \|\Lambda_2\|\le1+o(1),\quad \Lambda_2(G)=x^*G y+o(1),\quad
 \sup_{\|D\|_{H^\infty(U)}\le1}|\Lambda_2(F_eD)|=o(1).           \tag{LQ6}
\]
For the middle equality use (LQ3)–(LQ5). For the last, expand \((\Delta X')^*A_{F_e}\) at the right endpoint by (SL4). The analytic terms paired against the local symbol of \(D\) and the increment of \(Y'\) have conditional mean zero since the retained interval stays in \(\{\Theta_w\ge5/8,\ |w|\le r_2\}\Subset U_w\), where \(r_2<1\) is the second individual radius. The errors sum to \(o(1)\) by (SL6), without derivatives of \(D\). When \(U_w\) is empty the retained sum is zero. Subtract \(F_e D\) at cost \(C\,o(1)\) to obtain (LQ2).

A useful variant of (LQ6) holds for any prescribed additional list of uniformly bounded global matrices \(R_0\) with output dimension \(e\) and \(\|M_{R_0}^*x\|=o(1)\) in total, provided the concatenated row operator is uniformly bounded. Include them in \(R\) in (LQ3), and use (SL4) on the second shift as well. Thus the same local subtraction is available for this whole list.

## 4. Adaptive partitions and physical norms

Take an adaptive tree of fixed maximum depth \(d\). At each internal vertex choose \(z\) or \(w\) and a coordinate partition as in [R290 (RP1)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md), with common bounds. Membership in an original leaf requires positivity of each selected weight on its path. The tree and all choices may vary with the test. Start with \(x\) as in (LQ1) **without any labels**. The following choices can be made before all global matrix observations \(G\).

Round each visited partition by (RP2)–(RP6) and truncate to a finite partition with one extra dummy child as in R326 §1. Stop at dummy children. Use \(B_j\) of (WP3), and assign vectors from parent \(v\) to children \(vj\) by
\[
             x_{\varnothing}=x,\qquad x_{vj}=M_{B_j}^*x_v .
\]
Take the truncation so far out that the sum over that generation of incoming shift energies \(\int\ell\|X_v'\|^2dA_0\) outside the truncation radii is \(o(1)\). This is possible after seeing the finite preceding generations. The dummy children have total squared norm \(o(1)\) by (WP3). We can pad short branches by identity choices.

For each final branch \(l\) use the product \(U_l\) of §1 formed with these rounded, truncated weights along its path. A real branch has \(U_l\) inside the original leaf by (RP2). Ignore dummy leaves in any claim about the original tree. With bounded depth the following facts hold.
\[
 \sum_l\|x_l\|^2=\|x\|^2+o(1),\qquad
 \sum_l\left(\|M_F^*x_l\|^2+
              \sum_{i\text{ on }l}\|M_{1-B_i}^*x_l\|^2\right)=o(1). \tag{LQ7}
\]
Indeed (WP6) preserves squared mass in total, and adjoints commute with the parent action at uniformly bounded stacked norm at every generation. For a new label \(j\), apply (WP3) on its child \(x_{vj}\) to the same partition, selecting just component \(j\). The derivative for the difference \(M_{1-B_j}^*x_{vj}\) is thus \((1-\chi_j)\chi_j X_v'\) up to vanishing summed squared error by (WP3) on the parent, and the constants are negligible. The displayed derivative is supported on the packed boxes and its squared factors sum to at most one. Use [098 (12)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex) and Green. Propagate previous errors by commutation. All applications to different vertices and to growing lists use normalization as after (LQ2).

For any fixed \(0<R<1\), except for leaves of total squared mass \(o(1)\), each \(U_l\) contains a product of pseudohyperbolic disks of radius \(R\) where every selected rounded weight equals one. In fact (SL5) holds on each axis in squared sum on the leaves. Remove for each axis the enlarged packed boxes of all its partitions along the path, with enlargement containing the \(R\)-neighborhood in that metric. The enlargement has fixed packing since a box meets boundedly many enlarged neighbors of comparable depths, with constants depending on \(R\). The removed energy is \(o(1)\) in total by 098 (12). Off the enlargement, if there is no point of positive product, (SL5) makes the remaining energy negligible. The constant terms are negligible too. Otherwise a whole disk has all the selected weights one by continuity and avoidance of the exceptional boxes. Apply separately to the two axes.

To obtain **one** physical partition before all observations, use [R328 (UP2) and §9](2026-12-27-r328-one-physical-point-before-all-disk-tests.md) on each incoming vector and round its observed \(\chi\) to the largest coordinate. This gives a Borel choice of child at every physical point, with vanishing error simultaneously on all translates by contraction adjoints. Here and below uniformity means the supremum is taken **after integrating**. To apply the assertion at a generation, discard vectors with large relative parent error as after (LQ2), and choose maps on the remaining normalized vectors. For clarity, the infimum over Borel child choices of the supremum of the squared errors goes to zero uniformly as the relative error goes to zero, by the sequential assertion (UP2). Attain this infimum to within an additive null sequence on each normalized vector. The discarded vectors cost only a constant times their total squared norm. Taking paths gives a Borel partition \((D_l)\) on the physical torus with
\[
 \sup_{\|h\|_\infty\le1}
     \sum_l\|M_h^*x_l-\mathbf1_{D_l}M_h^*x\|_2^2=o(1)             \tag{LQ8}
\]
for all global matrices into \(\mathbb C^e\). Indeed at each split the translates commute with the scalar label adjoints. The previous physical errors split isometrically by indicator multiplication and the new errors have vanishing summed squares. For a prescribed finite list one can instead use (WP4) on the augmented array and allow the physical choice to depend on the list.

Apply (LQ2) to (LQ7) and use (LQ8) with \(h=G,I_e\). This yields
\[
 \boxed{\quad
 \sup_{\|G\|_\infty\le1}
 \sum_l\Big(\|\mathbf1_{D_l}M_G^*x\|_2
      -q_C(G;U_l)\|\mathbf1_{D_l}x\|_2\Big)_+^2=o(1) .
 \quad}                                                         \tag{LQ9}
\]
The same proof gives the bound for \(G H\) with \(\|H\|_\infty\le1\) and the previous cost \(q_C(G;U_l)\) by right multiplication. A dummy leaf may use zero cost. One may use **different** \(G_l\) directly in (LQ2) on \(x_l\) in squared sum. Formula (LQ8) by itself does not justify this replacement on the physical left side of (LQ9).

## 5. Oscillation and scope

For any fixed list of global matrix contractions, suppose that on each nonempty real \(U_l\) each matrix \(G\) differs from its value at a chosen pair \((b_l,c_l)\in U_l\) by at most \(\alpha\) after subtraction of \(F_eD_l\) with \(\|D_l\|\le C\). Then
\[
  \left\|M_G^*x-
     \sum_l\mathbf1_{D_l}G(b_l,c_l)^*x\right\|_2
                          \le\alpha\|x\|+o(1).                  \tag{LQ10}
\]
Use arbitrary points in the bidisk on empty and dummy products. The bound follows by (LQ2) on \(x_l\) for the differences, scaling by two, then (LQ8) for \(G,I_e\). The estimate is uniform over \(G\) with these hypotheses. In particular the pairs can be fixed in advance if ordinary oscillations on the original leaves are bounded by \(\alpha\). This last conclusion only applies to trees with controlled coordinate partitions. [R284](2026-12-27-r284-radial-variation-and-two-orders-of-disk-parameters.md) illustrates the cost of that restriction.

As another consequence, nonvanishing (LQ1) forces unbounded local inverse costs for \(F\) on the products in §1, by setting \(G=1\) in (LQ2) with scalar input (or using the identity). In §4, if a subcollection of leaves has uniformly bounded local inverse costs then its total physical \(|x|^2\)-mass vanishes. A bounded correction may be chosen independently on each component of each of these products. Neither an estimate with \(C\) growing freely nor a common bounded local cost for the remaining leaves is established. In particular the inequality \(q_C(F;U_l)=0\) for \(C\ge1\) is compatible with the original lower gap. Strictness and unrestricted quadratic approximation are still unresolved.
