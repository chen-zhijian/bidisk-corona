# R338. A diagonal substitution principle for normality on singular spaces

27 December 2026, endpoint. Conditional working proof using [R337](2026-12-27-r337-normality-for-all-disk-substitutions.md). The disk input is a Hilbert column. Its length can grow without limit. The other column is arbitrary except for the normality of its scalar pairings with **values of the disk column**.

## 1. Statement

Take the bidisk test spaces, fixed parent parameters and singular ultraproduct \(K\) of R337 §§1,8. Use \(\pi(g)=T_g|_K\) for the action of any bounded moving scalar algebra sequence. It is conjugate-linear and multiplicative. All powers, coordinates and choices of constants below may move. Assume that \(p\) is a disk-valued algebra contraction with \(\pi(\beta_b(p))\) normal for every moving \(b\in\mathbb D\). Let
\[
  H(t,z,w)=\sum_{\nu=1}^{d}a_\nu(t)B_\nu(z,w),\qquad
  \sup_t |a(t)|\le1,\quad\sup_{z,w}|B(z,w)|\le1,                \tag{DSU1}
\]
with disk algebra data \(a\) and bidisk algebra data \(B\). If \(\pi(H(c,\cdot))\) is normal for each moving \(c\in\mathbb D\), then
\[
                        \pi(H(p,\cdot))\text{ is normal}.         \tag{DSU2}
\]
As usual constant parameters can be handled by continuity, including individual choices approaching a unimodular constant with arbitrarily small uniform error per test. The hypothesis and conclusion concern changing sequences; a separate assertion at each fixed \(c\) would be insufficient. A common fixed bound on the product of the two norms in (DSU1) also works, by rescaling. Countable Hilbert inputs with norm-continuous closed-disk column are allowed by approximating this column uniformly by finite projections and taking the same projections on the other column. It suffices in that case that each scalar coordinate is in the appropriate algebra and the stated norm bounds hold.

Write \(g=H(p,\cdot)\). We prove commutation of \(\pi(g)\) with \(\pi(h)^*\) for every scalar contraction \(h\) in the bidisk algebra. Taking \(h=g\) suffices. The proof estimates only the **forward** action on two vectors. It does not replace an unbounded matrix-valued disk factor on its entire unit ball by constants on a partition.

## 2. Two reducing parts for the action of all original multipliers

Use the dilation in R337 §8 for \(p\). Its space is \(H^2(W)\), with scalar disk action in the variable \(t\) and constraint \(C\). An original multiplier has a contractive analytic symbol \(A_h\) in this variable when \(\|h\|_\infty\le1\). Its adjoint takes \(K\) into \(K\), also on auxiliary spaces. This holds for whole contracting rows \(B\) as maps from \(K\) into the analogously amplified space: on the original space the action commutes with the parent adjoint and the norm bound is one. The dilation symbol of \(g\) need not be the sum of the products \(a_\nu(t)A_{B_\nu}(t)\) on the full dilation. We use that equality of actions only on the original adjoint-invariant space, where it is exact.

Write \(K(L)\) for the singular space with a moving finite auxiliary Hilbert space \(L\), amplified constraint, and the same parameter \(p\). We use \(K_0(L)\) as in R337 §2, testing a **common** packed list and disk row on the whole vector with auxiliary space \(L\). For \(L=\mathbb C\) suppress \(L\). The complementary subspace \(K_1(L)\) is the span, closed, of the synthesis images in R337 §7, made with that same auxiliary space. Indeed the inclusion \(K_1(L)^\perp\subseteq K_0(L)\) proved there is equality: the projection of \(X_l x\) on \(E\) vanishes for \(x\in K_0(L)\), and (NS11) gives \(x\perp J_r E\).

Both parts reduce the action of every original scalar \(h\) amplified on \(L\). We give the details. For a packed list the indexed action of \(h\), denoted by \(D_h\), commutes with its normal diagonal \(S\), hence reduces to \(E\). Formula (NS6) holds for this \(h\) by the operator coefficient proof of (NS4), now with \(A_h\). Since \(X_l\) also intertwines these adjoint actions, the proof of (NS13) gives
\[
       \pi(h) J_r=J_r D_h|_E,\qquad
       \pi(h)^* J_r=J_r(D_h|_E)^*.                               \tag{DSU3}
\]
The adjoints are on singular spaces. Taking the closed span proves the reduction. Also any algebra contraction row \(B\) takes \(K_0(L)\) by its adjoint column into \(K_0(L\otimes\mathbb C^d)\), by commutation with \(X_l\) and intertwining of the indexed normal actions at the source and target. The use of a whole row here preserves the constants.

## 3. The synthesized part

Fix \(r\) and \(E\) in (DSU3) for the scalar case. Split \(|S|\le r\) into finitely many Borel pieces of diameter at most \(\eta\), choosing a representative \(\lambda\) of each within that disk. At label \(j\) put \(c_j=\beta_{b_j}^{-1}(\bar\lambda)\) for this piece. On its spectral space, the disk adjoint column of \(a\) is within \(C_r\eta\) in norm of the column of constants \(\overline{a(c_j)}\). To see this directly, expand \(a\circ\beta_{b_j}^{-1}\) in the disk. Each vector coefficient has norm at most one. Use (NS5) with vector coefficients, valid by the same division estimate on the remainder, and bound the error by \(\eta\sum_{k\ge1}k r^{k-1}\). Hence on this space \(D_g\) differs from \(\operatorname{diag}(\pi(H(c_j,\cdot)))\), interpreted as an indexed action, by at most \(C_r\eta\). Indeed apply the contraction \((v_\nu)\mapsto\sum T_{B_\nu}v_\nu\) to the column difference. Both descriptions use operators on the original singular spaces.

The latter indexed action is normal by R337 §8 and the hypothesis for all moving choices. It commutes with \(D_h\), hence with \(D_h^*\). These operators all reduce the spectral pieces of \(S\). Thus the norm of \([D_g,D_h^*]\) on \(E\) is at most \(2C_r\eta\), with no factor for the number of pieces. Let \(\eta\downarrow0\) and use (DSU3) for \(g,h\). The commutator \([\pi(g),\pi(h)^*]\) vanishes on \(K_1\).

## 4. Smooth changes of auxiliary space on the remaining part

Use \(\mathcal J X=(X(0),X')\) and the derivative space with norm measured using \(\ell\,dA\) of [R334 §5](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md). For \(x\in K_0(L)\) the constant term vanishes, and write simply \(\mathcal J x=X'\) in the ultraproduct. Let \(\theta(t):L\to L'\) be a smooth matrix contraction whose derivative norm is at most \(C/(1-|t|)\), supported on a family of Whitney boxes with uniformly bounded packing. Set \(V_\theta=\mathcal J^*(0,\theta X')\) on inputs \(x\leftrightarrow X\) before passage to the limit. Then
\[
 \begin{split}
    V_\theta K_0(L)&\subset K_0(L'),\qquad
                   \mathcal J V_\theta x=\theta\,\mathcal J x,\\
    V_\theta \pi_L(h)&=\pi_{L'}(h)V_\theta,\qquad
    V_\theta \pi_L(h)^*=\pi_{L'}(h)^*V_\theta
                  \quad\text{on }K_0(L).                         \tag{DSU4}
 \end{split}
\]
The changes of \(L\) involve only the auxiliary factor, and the original symbols, \(C\), and the disk row symbols below act identically on it.

Here are details of the estimates. In R334 (DP7)–(DP8) use the common symbol \(A_h\) and the same \(L\) throughout. It preserves the singular space by the preceding argument, so it maps the spectral part \(|S|=1\) into itself on each indexed sum. This gives the maximal comparison exactly as in R337 §2 with \(G=A_h\). The output belongs to \(K_0(L)\) by reduction. The same comparison for \(G=C\) and for disk rows is already in R337 §2. Thus the integration by parts of [R003 (L3)–(L4)](2026-12-26-scalar-localization.md) applies with a test column in the new auxiliary space, moving \(\theta^*\) onto that column. Specifically the integrand is the contraction of \(\partial((\bar\partial D)f)\) with the auxiliary matrix entries \(\bar\theta_{ji}\), where the derivative inside that expression acts on the \(i\)-th error row and \(j\)-th test column. Every pairing is bounded using \(\|\theta\|\) or \(\|\nabla\theta\|\) times the two Hilbert norms, since this matrix operates only between auxiliary factors. This yields the commutation with \(T_G\) and membership in the singular space for \(G=C\). The absolute projection kernel of (L5) gives the derivative identity without a dimension factor. To check membership in \(K_0(L')\), use the two contracting disk rows \(l,(\beta_{b_j}l_j)_j\) of R334 §5; the nonnegative defect integral there now has \(\|\theta X'\|^2\le\|X'\|^2\) in place of \(|\theta|^2\|X'\|^2\). Thus it still vanishes. Finally \(V_\theta^*=V_{\theta^*}\) on the ambient spaces and both preserve the corresponding remaining parts. Apply commutation for \(\theta^*\) and take adjoints on the reducing parts. This proves (DSU4).

## 5. Commutation on the remaining part

Fix \(0<\eta<1\). Partition the disk for the column \(a\) at oscillation at most \(\eta\) by [006 §9 (19)–(20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and round by [R290 (RP2)–(RP3)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md). Use a finite version as in [R326 §1](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md), with one dummy label beyond a radial collar. In this case the original partition before rounding can also use only a finite number of values by grouping the labels according to a finite \(\eta\)-net of their representative vectors, at a constant factor in oscillation; grouping after rounding preserves its derivative and purity bounds. We use the collar version. Given \(x\in K_0\), choose the collar per test so that the derivative energies of representatives of \(x,\pi(h)^*x\) on the whole discarded collar including the transition tend to zero. This is possible by absolute continuity for each test. The transition costs one more packed octave. The resulting smooth column \(\chi=(\chi_j)\) satisfies (DSU4), and is a coordinate vector away from packed boxes. Therefore \(V=V_\chi\) is isometric on \(K_0\) by packed vanishing. Its target is \(K_0(L')\) for the label space \(L'\).

Choose \(c_j\) in the respective disk supports (an arbitrary disk point on dummy or unused labels). Let \(D\) be the indexed action of \(H(c_j,\cdot)\) on \(K(L')\). It is normal and commutes with \(\pi_{L'}(h)^*\), again by R337 §8 and normal intertwining. For \(y=x,\pi(h)^*x\) one has
\[
                  \|V\pi(g)y-D V y\|\le\eta\|y\| .              \tag{DSU5}
\]
Indeed commute \(V\) through \(\pi(g)\) by (DSU4). Apply R334 (DP9) as used on the remaining part in R337 §2 to the disk column acting on \(Vy\), then compare to \((\overline{a(c_j)}(Vy)_j)_j\). The squared discrepancy in derivative coordinates is
\[
        \int \ell\sum_j|\chi_j|^2|a(t)-a(c_j)|^2\|Y'\|^2\,dA
\]
in the ultraproduct. It is at most \(\eta^2\|y\|^2\), by the choice on supports, \(\sum\chi_j^2\le1\) and negligible dummy energy. Constants vanish. Applying the same contraction with \(B\) as in §3 proves (DSU5). There is no sum of separate operator errors over the labels.

By (DSU4) and (DSU5), applying the isometry to \([\pi(g),\pi(h)^*]x\) gives a vector within \(2\eta\|x\|\) of \([D,\pi_{L'}(h)^*]Vx=0\). Let \(\eta\downarrow0\). This proves (DSU2) on the whole singular space.

## 6. Normalized substitutions and iterated words

Suppose in (DSU1) that \(\pi(\beta_b(H(c,\cdot)))\) is normal for every moving \(b,c\in\mathbb D\). Then the same holds after substituting \(p\) for \(c\). Indeed
\[
 \beta_b(H)=-b+\sum_{n\ge1}(1-|b|^2)\bar b^{\,n-1}
                         (a^{\otimes n})^{\mathsf T} B^{\otimes n}.
\]
Use direct sums, splitting each coefficient by its modulus square root and assigning its phase to one side, with the constant term included. The product bound is at most three. For each test the tail is uniformly small after a sufficiently long truncation. Equivalently use the countable form of (DSU1). Each disk section being tested is exactly the given normalized section. Thus (DSU2) applies. The use of genuine contractions before tensoring is essential.

It follows by induction that for a fixed length product \(W=A_k(p_k)\cdots A_1(p_1)\) of disk algebra matrix contractions of arbitrary finite sizes, any unit-ball input and output \(v,u\) give
\[
             \pi(\beta_b(u^*Wv))\quad\text{normal for all }b      \tag{DSU6}
\]
whenever every parameter has that same normalized property. Use \(a(t)=A_1(t)v\) and the remaining row for \(B^{\mathsf T}\). Every frozen value gives a shorter word at a constant unit-ball input. Constants are immediate. A scalar disk contraction of a previously admitted parameter remains admitted by (NS1), since \(\beta_b\) can be included in the disk function. One may therefore iterate these rules for any fixed finite complexity, starting under \(s\le1\) with \(z,w\) by R003. A fixed product bound above one still gives ordinary normality of a word by rescaling its factors, without the normalized assertion for that original output.

This result does not identify the joint spectrum of the normal actions with physical evaluations. It leaves open the case of \(H\) without the uniform Hilbert factorization (DSU1). In particular the power expansion of an arbitrary disk section can put the coefficients in a Schur column, while the vector of all powers of the other variable has unbounded norm. Bounding the resulting diagonal substitution on the remaining part, or finding an obstruction to doing so, is a further test.
