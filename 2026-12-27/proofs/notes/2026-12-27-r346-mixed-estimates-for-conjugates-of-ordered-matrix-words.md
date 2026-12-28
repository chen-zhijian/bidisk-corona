# R346. Mixed estimates for conjugates of ordered matrix words

27 December 2026, endpoint. Conditional working proof. We extend the mixed tensor estimates of [R343](2026-12-27-r343-several-independent-disk-inputs-to-the-mixed-calculus.md) and [R344 (WE2)](2026-12-27-r344-weighted-elimination-for-mixed-matrix-substitutions.md) to a conjugated column formed by successive applications of disk matrices. The input to this word is a single numerical vector. The analytic coefficient has a further free matrix input of arbitrary dimension. The proof uses the two adjoint orientations of [R341](2026-12-27-r341-two-adjoint-orientations-under-disk-column-substitution.md), the harmonic comparison of [R342](2026-12-27-r342-sharp-mixed-calculus-with-arbitrary-analytic-coefficients.md), and the weighted norm test (WE3) of R344. After stopping, the induction is applied directly to the quotient on the enlarged compact space.

## 1. Statement

Use the parents \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), \(\delta\le |F|\le1\) on the closed bidisk, with fixed \(m,\delta\) and the all-regular-law tests of [R339 §1](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md). Write \(x=(z,w)\) and suppress the sequence index. Every disk-valued parameter \(p_j(x)\) used below belongs to \(A\) and satisfies the following condition. For every moving \(c\in\mathbb D\), the adjoint action of \(\beta_c(p_j)\) is normal in every such singular test, where \(\beta_c(s)=(s-c)/(1-\bar c s)\). All subsequences and free ultrafilters are included.

As in R343 §2 allow a moving compact metric space \(P\) and a closed unital algebra \(\mathcal B\subset C(P)\). Put
\[
        \mathcal A_P=\overline{\mathcal B\otimes A}^{\,\|\cdot\|_\infty}
\]
on \(P\times\overline{\mathbb D}^2\), using finite sums before closure. For Hilbert coordinate spaces \(I,E\) use a continuous weight \(W(u)\) on \(I\), \(u\in P\), with fixed bounds \(0<c_0\,1_I\le W\le C_0\,1_I\). For matrices \(D:I\to E\) over \(\mathcal A_P\) put
\[
       \|D\|_W=\sup_{u,x}\|D(u,x)W(u)^{1/2}\|_{\rm op}.
\]
Write \(\mathcal Q_{P,W}(I,E)\) for bounded sequences with this norm modulo the closure of products \((F\otimes1_E)J\) with matrix coefficients \(J:I\to\mathbb C^m\otimes E\) over \(\mathcal A_P\) of uniformly bounded operator supremum norm. All dimensions at an individual index are positive and finite, with no bound along the sequence. The stacked operator bound on \(J\) is equivalent to a bound on each of the \(m\) blocks since \(m\) is fixed.

For fixed \(k\) take disk algebra matrix contractions \(A_j(t_j):L_{j-1}\to L_j\) and a numerical unit-ball vector \(v\in L_0\). Put \(L=L_k\) and
\[
      B(t)=A_k(t_k)\cdots A_1(t_1)v,\qquad B_p=B(p_1,\ldots,p_k).
\]
The vector \(v\), the disk matrices and the parameters may move. They are independent of \(u\). Let \(H(t,u,x):L\otimes I\to E\) lie in the uniform closure of finite sums of products from \(\mathcal B\) and the joint polydisk algebra in \(t,x\), with \(M=\sup_n\|H_n\|_\infty<\infty\) in operator norm. Use any bounded algebra column representative \(q(x)\) of the sharp class of \(B_p\) from R341 (TOS1)–(TOS3). Write \(p=(p_1,\ldots,p_k)\). For
\[
 \begin{split}
       U(t,u,x)&=H(t,u,x)(\overline{B(t)}\otimes1_I),\\
       G(u,x)&=H(p(x),u,x)(q(x)\otimes1_I)
 \end{split}                                                     \tag{OMX1}
\]
we have
\[
 \boxed{\quad \|[G]\|_{\mathcal Q_{P,W}(I,E)}
       \le a,\qquad a=\limsup_n\sup_{t,u,x}
                   \|U_n(t,u,x)W_n(u)^{1/2}\|_{\rm op}.\quad}    \tag{OMX2}
\]
The variables \(t_1,\ldots,t_k,x\) are independent on the right, on their closed disks or bidisk. The \(p_j\) may coincide after substitution. Changing \(q\) by a zero class changes \(G\) by a zero class in the indicated matrix quotient. Indeed the differences from parent products can be multiplied by \(H(p,u,x)\) after tensoring by \(1_I\), with the operator bound of a column tensored by \(1_I\) equal to its Euclidean norm. This gives, for any other bounded column \(\widetilde q\),
\[
     \|[H(p,u,x)((q-\widetilde q)\otimes1_I)]\|_{\mathcal Q_{P,W}}
             \le M\sqrt{C_0}\,\|[q-\widetilde q]\|_{\mathcal Q_{\dim L}} .
                                                                    \tag{OMX3}
\]
The quotient on the right is the original Hilbert column quotient of R339.

For instance \(B(t,s)=b(t)\otimes c(s)\) is obtained by applying \(b(t)\) to 1 and then \(y\mapsto y\otimes c(s)\) to the result. The latter is a disk matrix contraction for a Schur column \(c\). More generally successive tensoring gives all the conjugate tensors of R343 after scaling for fixed bounds. The sharp of such a tensor is the tensor of the individual sharps by [R340 §2](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md) and uniqueness. Taking \(P\) a point and \(W=1_I\) gives the unweighted operator-norm quotient estimate. For \(I=\mathbb C\) this is the Hilbert column quotient because \(m\) is fixed.

## 2. Norm test on the enlarged algebra

Use a probability \(\kappa\) on \(P\), a probability \(\mu\) comparable to \(\kappa\times m_2\), where \(m_2\) is normalized torus Haar, and a measurable positive matrix \(R\) on \(I\) with trace one and bounded inverse. The comparison and inverse bounds are only for the individual test. Put \(V=W^{1/2}R W^{1/2}\). Use the two closures
\[
 \mathcal H=\overline{\mathcal A_P}^{\,L^2(\mu)},\qquad
 \mathcal V=\overline{\mathcal A_P(I,\mathbb C)}^{\,\|\cdot\|_V},
       \qquad \|D\|_V^2=\int\operatorname{tr}(D V D^*)\,d\mu .
\]
Use the corresponding left Hilbert amplifications, for instance \(\mathcal V(E)\) consists of matrices with output in \(E\). The parent acts on the left. Denote the kernels of its ultraproduct adjoints by \(K_{\mathcal H},K_{\mathcal V}\) with auxiliary factors in parentheses as needed. Inner products conjugate the first entry. For an analytic matrix \(D:I\to E\), multiplication \(f\mapsto D f\) maps \(\mathcal H\to\mathcal V(E)\) with norm at most \(\|D\|_W\) by \(\operatorname{tr}(D V D^*)\le\|D W^{1/2}\|^2_{\rm op}\). Write \(T_D\) for the adjoint of this multiplication restricted after ultraproduct passage to \(K_{\mathcal V}(E)\), with output in \(K_{\mathcal H}\). Then
\[
       \|[D]\|_{\mathcal Q_{P,W}(I,E)}
          =\sup_{\rm tests}\|T_D:K_{\mathcal V}(E)\to K_{\mathcal H}\| .
                                                                    \tag{OMX4}
\]
Here as always the tests include all subsequences and free ultrafilters.

This is (WE3) with a compact algebra in place of the extra polydisk. For clarity we check the extension. The upper bound for the operator follows from the multiplication bound and parent commutation. For the other direction take \(b>0\) strictly below the quotient norm. There are increasing indices with distance greater than \(b\) at individual correction budgets tending to infinity. Indeed for each finite budget take the supremum of the individual infima and allow arbitrary slack at each index. The infimum over budgets equals the quotient norm, and finite initial segments can be corrected by individual parent inverses on the closed bidisk. Separate the individual bounded-budget convex sets as in R344 §2. The resulting complex linear functional \(\Lambda\) of weighted norm at most one has \(\operatorname{Re}\Lambda(D)>b\), and each \(\Lambda(F_i\,\cdot)\) has weighted norm \(o(1)\) since \(c_0\) is fixed and the correction budgets grow.

By the maximum principle in \(x\), the map \(J\mapsto J W^{1/2}\) is isometric into continuous matrices on \(P\times\mathbb T^2\). Hahn–Banach gives representing matrix measures of variations at most \(1,o(1),\ldots,o(1)\) in trace norm for these \(m+1\) functionals. Smooth in \(x\) as in (WE5). The smoothed representatives of \(\Lambda(F_i\,\cdot)\) are corrected by adding the product of \(\bar F_i\) with the smoothed first measure minus the smoothing of that product. This costs \(o(1)\) by the individual uniform continuity of \(F_i\), and preserves the exact relations on test matrices because rotations in \(x\) preserve \(\mathcal A_P\) and commute with \(W\). Choose the common kernel also to retain the pairing with \(D\) within \(o(1)\). The densities \(D_i\), \(0\le i\le m\), relative to \(\kappa\times m_2\) are individually bounded for \(\kappa\) the normalized sum of the original variation marginals on \(P\) and a point mass.

For \(d=\dim I\) and a positive null sequence \(\gamma\), use
\[
    \sigma=\gamma+\sum_{i=0}^m\operatorname{tr}|D_i|,\qquad
    R=\frac{(\gamma/d)1_I+\sum_i |D_i|}{\sigma},\qquad
    d\mu=\sigma\,d(\kappa\times m_2)/Z,
    \quad Z=\int\sigma\,d(\kappa\times m_2)\le1+o(1).
\]
Here \(|D_i|=(D_i^*D_i)^{1/2}\). Polar decomposition and trace Cauchy–Schwarz as in (WE6) bound the squared norms of the corresponding functionals on \(\mathcal V(E)\) by \(Z\int\operatorname{tr}|D_i|\,d(\kappa\times m_2)\). Hence the representing vector of the first functional has norm at most \(1+o(1)\) and total squared parent adjoint norm \(o(1)\) by the exact relations. Pair its image under the adjoint of multiplication by \(D\) with the constant 1 in \(\mathcal H\) to get (OMX4). No property of \(P\) beyond compactness and the stated algebra structure was used.

## 3. Sharp columns in the enlarged tests

Use \(C_g\) for the column of component adjoints of an algebra column \(g\) on a singular space, and \(D_g\) for the row of those adjoints, following R341. For example on the scalar base \(C_g:K_{\mathcal H}\to K_{\mathcal H}(L)\) and \(D_g:K_{\mathcal H}(L)\to K_{\mathcal H}\) for output space \(L\). Use a star on a restricted operator for its Hilbert adjoint between singular spaces. Every matrix and label list acts before the ultraproduct.

On either \(\mathcal H\) or \(\mathcal V\), a zero class of a column of R339 acts by zero in both orientations, with any independent identity amplification. The adjoint action of an approximating product \(FJ\) is bounded on each input by the Hilbert–Schmidt supremum bound of \(J\) times the corresponding parent adjoint norm. Use a fixed approximation before taking the test limit. For every column satisfying (TOS1), the representatives of (UAL9) consequently give the same two sharp identities here. Pair the two representatives on singular inputs. The error is bounded by their uniform difference after conjugation times the product of input norms, since on \(\mathcal V\) the weight acts on the right and the column on the left. Let the uniform difference tend to zero. Applied to every scalar \(\beta_c(p_j)\) with (UAL2), this proves normality on these spaces by commutation. Normality on sums for separate moving centers follows as in [R337 §8](2026-12-27-r337-normality-for-all-disk-substitutions.md).

For \(H\) of §1 let \(\mathcal M_H\) be the multiplier after substitution of \(p\) that maps \(\mathcal H(L)\) to \(\mathcal V(E)\) by
\[
             f\longmapsto H(p,u,x)(f\otimes1_I).
\]
Its norm is at most \(M\sqrt{C_0}\) by the trace-one bound in §2. Write \(\mathcal T_H\) for the restriction of the ultraproduct of its adjoints to \(K_{\mathcal V}(E)\). Multiplication intertwines the parent and hence \(\mathcal T_H\) takes values in \(K_{\mathcal H}(L)\). By \(D_q=C_{B_p}^*\) on these spaces we have
\[
                       T_G=C_{B_p}^*\mathcal T_H .                \tag{OMX5}
\]

Let \(U_i\) be a finite moving family of contractive algebra columns in \(x\) of common length such that every moving choice has (TOS1). For each fixed \(\eta>0\) choose contractive algebra columns \(q_i\) so that on all these scalar bases
\[
        \left\|\operatorname{diag}_i D_{q_i}-
                 \big(\operatorname{diag}_i C_{U_i}\big)^*\right\|
                       \le\eta,\qquad
        \|[q_{i(n)}]-[U_{i(n)}^\sharp]\|_{\mathcal Q_{\dim L}}
                       \le\eta                                   \tag{OMX6}
\]
for every moving single choice \(i(n)\), using \(L\) for the common output. The notation in the first inequality means the indexed actions on the singular spaces of the sums. The choices precede all the auxiliary laws and label tests. In the second inequality the sharp refers to the chosen sequence of columns, with no requirement to select representatives simultaneously attaining the quotient norm.

Here is the uniformity argument. For a single chosen sequence take a sharp representative of norm at most \(1+\tau\) and divide by \(1+\tau\), where \(\tau<\eta\). Its limiting pairing errors are at most \(\tau\) in every auxiliary test by the first paragraph. Hence the first inequality of (TOS4) at tolerance \(\eta\) holds on the physical spaces at all sufficiently late indices for some common parent threshold \(\kappa>0\). Otherwise one can take a subsequence of violations with thresholds decreasing to zero, allowing the spaces to move, contradicting the limiting estimate. Existence of such representatives at a fixed threshold is uniform over the families by selecting a sequence of violating labels if necessary. Choose each \(q_i\) separately at that common threshold. On indexed singular pairs discard the entries exceeding \(\kappa\) times their own norms in either parent test. Each input has negligible total squared mass on its own bad set. The discarded pairing is negligible by Cauchy–Schwarz. Weight the remaining normalized inequalities by the products of input norms and sum. This proves the first inequality, also for single choices. The original regular laws are included, so (UAL1) proves the second. Initial indices can be filled by zero.

Two uniformity facts will be used. A diagonal array of uniformly bounded actual operators is bounded on singular inputs by \(a_0\) if this holds for every moving single choice. For a witnessing unit singular stack, discard entries with relative parent error above a threshold tending sufficiently slowly to zero that the discarded input has negligible norm. A violation on the retained stack selects a violation on one component by squared norm ratios. This is the argument of R343 §3. Also, on a finite moving disjoint union of compact algebras with independent pieces, a quotient bound \(a_0\) on every moving choice of one piece gives that bound on the union. In fact a violation above some \(b>a_0\) gives increasing indices with distance above \(b\) at correction budgets increasing to infinity. At each such index the distance is the maximum of the individual distances because the pieces are independent and finite. Select a violating piece at every such index. Its sequence contradicts the single-choice bound. This second fact requires uniform boundedness of the given coefficient sequence and the same fixed lower and upper weight bounds on all pieces.

## 4. Induction and the synthesized part

Prove (OMX2) for all the compact algebras of §1 by induction on \(k\). For \(k=0\) use the numerical conjugate of \(v\) and the multiplication bound. Suppress sequence indices and write
\[
      b(t_1)=A_1(t_1)v,\qquad
      N(t')=A_k(t_k)\cdots A_2(t_2),\qquad
      t'=(t_2,\ldots,t_k),\qquad p'=(p_2,\ldots,p_k).
\]
Use the identity for the empty product in \(N\). Thus \(B_p=N(p')b(p_1)\). Every frozen column \(N(p')d\) for a moving numerical unit-ball input \(d\) has (TOS1) by R341. If \(p_1\) is constant on a set in the ultrafilter, absorb its value into \(H\) and use \(b(p_1)\) as the input to the shorter word on those indices. The induction hypothesis bounds the corresponding operator norm by \(a\) by (OMX4). We can always restrict the sequence to the set in the ultrafilter without increasing the limsup. Assume henceforth \(p_1\) nonconstant.

Use the conditional Poisson dilation of R337 §8 at \(p_1\) on both bases of §2, with the common extra variable \(t_1\). As in R343 §2 and R344 §4.1, the original spaces are individually equivalent in norm to the tensor product of \(\overline{\mathcal B}^{L^2(\kappa)}\) with \(H^2(\mathbb D^2)\), with the row multiplicity on \(\mathcal V\). The adjoint powers of \(p_1\) converge strongly to zero for the product norm by testing on interior kernels in \(x\). This persists under similarity for the equivalent Hilbert norms. Projection of \(t_1^j f\) onto the original space gives \(p_1^j f\) by conditional expectation. This proves purity of the shifts on the dilations by density. A multiplication map from either space to the other with one of the pointwise bounds used here extends to the dilations by the same bound. Conditional expectation intertwines the two versions of multiplication. In particular the adjoint on the embedded original space agrees with the original adjoint. A symbol with an extra analytic disk argument can act on the dilation using that variable as in (MCB5), by polynomial approximation. For fixed \(s\) write \(A^{\rm orig}_D(s)\) for the Wold symbol at \(s\) of the original multiplication by \(D\), allowing the rectangular source and target. For maps \(D:\mathcal H\to\mathcal V(E)\) of §2 the bound is \(\|D\|_W\), and for left matrix multiplications on a common base it is their operator supremum bound. Symbol evaluation respects composition of compatible maps.

The two reducing parts \(K_0,K_1\) of [R338 §2](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md) apply on each side. Indeed use the constraint of R337 §8, consisting of the parent symbol and the isometric multiplier onto the orthogonal complement of the original space, scaled by \(1/\sqrt2\). The singular spaces in the dilation are precisely the embedded ones by projection. All the preceding adjoint multipliers preserve the corresponding singular spaces and intertwine the indexed normal shifts, so also their spectral projections. For a packed list of centers and \(0<r_0<1\) use the synthesis maps \(J\) of (NS4) on the indexed spectral spaces \(|S|\le r_0\). For each such action \(T\), writing \(D_T\) for the indexed restriction there, we have
\[
            T J_{\rm in}=J_{\rm out}D_T,\qquad
            T^*J_{\rm out}=J_{\rm in}D_T^* .                     \tag{OMX7}
\]
This is (TOS8) or (WE9). The operator-coefficient proof of (NS4) uses only the whole rectangular symbol and the common packed list. The second identity uses (NS11) applied to a vector at the output and to its image under \(D_T^*\), since the common disk row intertwines the adjoint actions. Taking closed spans proves reduction on \(K_1\) and hence on \(K_0\). In particular (OMX7) applies to \(T_G,\mathcal T_H,C_{B_p}\).

On the indexed space for (OMX5), split \(|S|\le r_0\) into finitely many Borel pieces of diameter at most \(\xi\). For a piece with representative \(\lambda\) and centers \(d_j'\) freeze \(t_1\) at \(s_j=\beta_{d_j'}^{-1}(\bar\lambda)\). The actions of \(\mathcal T_H\) and \(C_{B_p}\) on the piece differ from their frozen versions by at most \(M\sqrt{C_0}\xi/(1-r_0)^2\) and \(\xi/(1-r_0)^2\), respectively. For the first expand \(H(\beta_{d_j'}^{-1}(s),p',u,x)\) in \(s\). Each coefficient is bounded by \(M\), and the remainder after degree \(l\) divided by \(s^{l+1}\) has norm at most \((l+2)M\) by division on the circle. Conversion to the multiplication bounds of §3 costs \(\sqrt{C_0}\). On the spectral space the remainder costs at most \((l+2)M\sqrt{C_0}\,r_0^{l+1}\). The power errors sum with \(\sum_{l\ge1}l r_0^{l-1}\), since the coefficient actions intertwine the normal diagonals. For the column action use the same estimate on the disk row \(b^{\mathsf T}\) and then apply the contraction \(C_{N(p')}\) in the matrix convention of R341 §1. The restricted stars satisfy the same approximation bounds on the pieces.

Use (OMX6) at tolerance \(\eta\) for the resulting frozen columns \(N(p')b(s_j)\). Up to error \(M\sqrt{C_0}(2\xi/(1-r_0)^2+\eta)\) the action on this piece is the indexed adjoint of
\[
             H(s_j,p',u,x)(q_j\otimes1_I).
\]
For every moving single choice its norm on singular inputs is at most \(a+M\sqrt{C_0}\eta\) by (OMX6), (OMX3), the induction hypothesis and (OMX4). Indeed its independent supremum for the true sharp is tested with the first variable fixed at \(s_j\). This bound passes to the indexed action by §3. All estimates are uniform on the orthogonal spectral pieces. Send \(\eta,\xi\) to zero at fixed \(r_0\). By (OMX7) and continuous functional calculus, \((T_G^*T_G-a^2 1)_+\) kills every synthesis image, since the corresponding positive part on the indexed spectral space vanishes. Thus the required norm bound holds on \(K_1\).

## 5. A label partition on the remaining part

Fix \(0<\eta<1\). Use (TOS11) for the disk column \(b\), obtaining a finite moving smooth nonnegative partition \((\chi_i)\), points \(c_i\in\mathbb D\), and \(d_i=b(c_i)\), with
\[
 |b(s)-d_i|\le\eta\ \text{on }\operatorname{supp}\chi_i,\qquad
 \sum_i|\nabla\chi_i|\le C_\eta\frac{\mathbf1_{\mathcal E}}{1-|s|},
 \qquad \sum_i\chi_i^2=1\ \text{off }\mathcal E .
\]
The set \(\mathcal E\) is covered by uniformly packed Whitney boxes at this fixed \(\eta\). Write \(\ell(s)=\log(1/|s|^2)\), \(dA_0=dA/\pi\) for ordinary area \(dA\), and use Green's isometry \(\mathcal J X=(X(0),X')\) with derivative norm for \(\ell\,dA_0\) in Wold coordinates. On \(K_0\) the constant component vanishes in the ultraproduct, and the derivative energy on \(\mathcal E\) vanishes by [R334 (DP6)](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) as used in R337 §2. The map \(V_\chi\) of R341 §7 is an isometry from \(K_0\) to the corresponding remaining part with the additional label multiplicity. Its derivative coordinates are \((\chi_i X')_i\).

Use the same partition on both bases. For \(U_i=N(p')d_i\) we have
\[
 \begin{split}
 V_\chi\mathcal T_H&=\mathcal T_H^{[i]} V_\chi,\\
 \left\|V_\chi C_{B_p}^*-
       \big(\operatorname{diag}_i C_{U_i}\big)^*V_\chi\right\|&\le\eta
 \end{split}                                                       \tag{OMX8}
\]
on the corresponding \(K_0\) parts. The superscript in the first line is identity amplification. To check the use of (TOS9) and (TOS13) here, the diagonal shift, the constraint and the Wold construction on each side are those of §4. R341 §7 uses the maximal estimate for the harmonic discrepancy on the whole multiplier, which holds between these two bases. On packed lists the shifted peak inputs to the adjoint lie in the singular part with shift modulus one by the inverse on that part. Its image is singular with shift modulus one by normal intertwining. The low-slot loss vanishes there. Thus (DP7)–(DP8), thinning in R337 §2 and cone selection give the maximal estimate exactly as in R341 §7, also for \(\mathcal T_H\) with this right matrix weight. The two integrations of [R003 (L3)–(L4)](2026-12-26-scalar-localization.md) use \(\chi\) on the independent label factor and the packed derivative estimates of both inputs. The argument of (TOS9) therefore applies unchanged. For the second line use
\(C_{B_p}^*=C_{b(p_1)}^*C_{N(p')}^*\). In derivative coordinates the first factor is the numerical row \(b(s)^{\mathsf T}\) by (TOS12). Replacing it on label \(i\) by \(d_i^{\mathsf T}\) costs at most \(\eta\) in total norm by \(\sum_i\chi_i^2|b-d_i|^2\le\eta^2\). Commute the label map through \(C_{N(p')}^*\) by (TOS9), yielding the second line. This argument involves no estimate on derivatives of \(N\) in operator norm.

Take \(q_i\) from (OMX6) at tolerance \(\eta\) for these \(U_i\). For \(t\in\overline{\mathbb D}\) set
\[
       G_i(t,u,x)=H(t,p'(x),u,x)(q_i(x)\otimes1_I).
\]
For unit-ball \(v_0\in K_{0,\mathcal V}(E)\), \(y_0\in K_{0,\mathcal H}\), the pairing of \(T_G v_0\) with \(y_0\) differs from
\[
         \left\langle
            \big(\operatorname{diag}_i T_{G_i(p_1,\cdot)}\big)V_\chi v_0,
                                    V_\chi y_0\right\rangle       \tag{OMX9}
\]
by at most \(2M\sqrt{C_0}\eta\). Indeed apply the label isometry to both arguments of (OMX5), use (OMX8) and then (OMX6). The new indexed row of adjoints composed with \(\mathcal T_H^{[i]}\) is exactly the adjoint of the indexed multiplication in (OMX9).

## 6. Stopping the whole labeled pair

Write \(X=(X_i),Y=(Y_i)\) for Wold representatives of the labeled vectors in (OMX9) of norms at most \(1+o(1)\), with \(o(1)\) along the test ultrafilter. Write \(X_*\) for the unlabeled representative of \(v_0\). In particular
\[
          \int_{\mathbb D}\ell\sum_i\|X_i'-\chi_i X_*'\|^2\,dA_0
                     =o(1).                                      \tag{OMX10}
\]
By (MCB5) the pairing is the ultralimit of \(\langle X,\mathscr A Y\rangle\) in the Hardy spaces for the analytic symbol
\[
       \mathscr A(s)=\operatorname{diag}_i
                        A^{\rm orig}_{G_i(s,\cdot)}(s),\qquad
                      \|\mathscr A\|_\infty\le M\sqrt{C_0}.
\]
Here \(s\) in the first argument of \(G_i\) is an extra disk variable before evaluating the Wold symbol. Its adjoint on the embedded original space agrees with the substituted adjoint by §4.

For each individual test take \(\rho<1\) sufficiently near one that the radial pairing differs from the Hardy pairing by \(o(1)\) for the entire labeled system, using individual radial second-norm convergence. Start planar Brownian motion at zero. Stop successively whenever \(b\) changes by \(\eta\) in Euclidean norm from its preceding stopped value, ending at first hit of radius \(\rho\). Call the successive points \(s_0=0,\ldots,s_J\) and the increments \(\Delta_j\), \(j<J\). By R342 §4 the expected remaining count at any stopping time is bounded by \(2+\eta^{-2}\), using orthogonality of the increments of \(b\) and allowing for the unfinished interval and terminal hit. The measure \(\nu=\mathbb E\sum_{j\le J}\delta_{s_j}\) has disk Carleson box constant bounded at fixed \(\eta\). Indeed the expected count above a level for the modulus of any Hardy polynomial is at most \(3+\eta^{-2}\) times the probability its path maximum reaches that level, by conditioning at the first crossing. Integrate in the level and use the martingale maximal inequality, then test on normalized kernels by approximation. This also gives bounded second-norm embedding for Hilbert-valued Hardy functions.

For either \(A=\mathscr A\) or the common left parent symbol \(A=A^{\rm orig}_{F\otimes1_E}\) amplified over labels we have
\[
 \mathscr D_{A,X}(s)=X(s)^*A(s)-\mathbb E_s(X^*A),\qquad
        \mathbb E\sum_{j\le J}\|\mathscr D_{A,X}(s_j)\|^2=o(1),   \tag{OMX11}
\]
where \(\mathbb E_s\) means Poisson expectation of the boundary product. This is (MCB7) on the whole rectangular symbol as in R344 (WE11). The packed proof recalled in §5 applies with the label space included in the coefficient spaces, using a further independent packed index. In particular it needs no maximum over labels of separate discrepancy estimates.

By (MCB9), (OMX9) is the ultralimit of
\[
         \mathbb E\sum_{j<J}\sum_i
             (\Delta_j X_i)^*
              A^{\rm orig}_{G_i(s_{j+1},\cdot)}(s_{j+1})
                       \Delta_j Y_i .                           \tag{OMX12}
\]
In fact the radial integral is the expected pairing at the last stop. Its initial term vanishes since \(X(0)=o(1)\). In the martingale increment sum the discarded term is the expected sum of \((\Delta_j X)^*\Delta_j\mathscr A\,Y(s_j)\). Conditionally at the left stop the first two factors give the expected increment of \(X^*\mathscr A\), whose harmonic part cancels. Cauchy–Schwarz with (OMX11) and the stop embedding for \(Y\) gives \(o(1)\). Work first with bounded stop counts and then use these estimates and the total second moments of the increments to pass to the sum.

Retain the pair \((j,i)\) exactly when \(|b(s_j)-d_i|\le 2\eta\), a decision at the left stop. On omitted intervals \(\chi_i\) vanishes, since \(b\) changes by at most \(\eta\) before the right stop. Therefore
\[
                  \mathbb E\sum_{\rm omitted}\|\Delta_j X_i\|^2=o(1).
\]
Indeed the stochastic integral isometry expresses the left side by the derivative energy over these predictable intervals. There the integrand for \(X_i'\) equals the error in (OMX10). Summing and bounding by the full occupation integral up to circle exit costs at most (OMX10), by the Green weight with the indicated normalization. Cauchy–Schwarz and \(\mathbb E\sum_{j<J,i}\|\Delta_jY_i\|^2\le1+o(1)\) now remove the omitted pairs from (OMX12). For every retained pair the entire path segment stays within \(|b(s)-d_i|\le3\eta\).

## 7. Transfer to a disjoint compact algebra

Use the sets
\[
       P_i=\{t\in\overline{\mathbb D}: |b(t)-d_i|\le4\eta\},\qquad
       P'=\coprod_i(P_i\times P),\qquad W'(i,t,u)=W(u).
\]
They are nonempty compact pieces by the choice of \(d_i\). Take on each piece the uniform closure of sums of products of polynomials in \(t\) and elements of \(\mathcal B\) in \(u\), allowing the pieces independently. For every matrix \(D:I\to E\) in the resulting \(\mathcal A_{P'}\) use the functional
\[
        \Lambda(D)=\mathbb E\sum_{\rm retained}
             (\Delta_j X_i)^*
               A^{\rm orig}_{D(i,s_{j+1},\cdot)}(s_{j+1})
                        \Delta_jY_i .                            \tag{OMX13}
\]
Its norm for the \(W'\)-weighted supremum is at most \(1+o(1)\) by symbol evaluation in §4 and the two whole-stack increment bounds. We claim
\[
        \sup_{\|J'\|_\infty\le1}
                 |\Lambda((F\otimes1_E)J')|=o(1)                 \tag{OMX14}
\]
for all matrices \(J':I\to\mathbb C^m\otimes E\) over this algebra with operator supremum norm as indicated. No extension bound outside the individual \(P_i\) is imposed.

Indeed use the common left multiplier \(R_E=F\otimes1_E\) on \(\mathcal V\), from multiplicity \(\mathbb C^m\otimes E\) to multiplicity \(E\), and write \(A_R=A^{\rm orig}_{R_E}\). As in R343 (MPA5) decompose
\[
       X_i(s)^*A_R(s)=L_i(s)+\mathscr D_i(s)+h_i(s)^*,
                     \qquad h_i=M_{A_R}^* X_i .
\]
Here \(L_i\) is the strictly positive frequency part of the boundary product and \(\mathscr D_i\) is the corresponding component of (OMX11). The nonpositive frequencies give \(h_i^*\) by Hardy projection. The stacked \(L\) has bounded Hardy norm and the stacked \(h\) has norm \(o(1)\) by singularity of the labeled vector. In the first term of the expansion of \((\Delta_j X_i)^* A_R(s_{j+1})\) the last two summands of the decomposition can be discarded at total cost \(o(1)\). This uses (OMX11), the stop embedding for \(h\), the increment bound on \(Y\) and the bound \(\sqrt{C_0}\) for the frozen multiplication by \(J'\).

The remaining summand is the value at the right stop of
\[
       [L_i(s)-X_i(s_j)^*A_R(s)]
           A^{\rm orig}_{J'(i,s,\cdot)}(s)\,[Y_i(s)-Y_i(s_j)] .
\]
This follows from composition of the two compatible symbols. Conditionally at the left stop it is analytic in the open region \(|s|<1,\ |b(s)-d_i|<4\eta\), by uniform approximation on \(P_i\times P\) with the bidisk variables and the pointwise symbol bound. It vanishes at the left stop. For retained pairs the path remains in the compact subset with \(|s|\le\rho,\ |b(s)-d_i|\le3\eta\), so optional sampling gives zero expectation. Absolute summability follows from the stop embedding for the stacks \(L,X\) and the increment bound for \(Y\). This proves (OMX14) uniformly over \(J'\).

It follows that for every bounded matrix sequence on this union
\[
           \lim_{\mathcal U}|\Lambda(D)|
                       \le\|[D]\|_{\mathcal Q_{P',W'}(I,E)} .     \tag{OMX15}
\]
Subtract any uniformly budgeted correction before taking the limit and then take the infimum. This step uses the full quotient in the induction hypothesis, so a new representation of the stopped functional by measures is unnecessary.

Apply (OMX15) with \(D(i,t,u,x)=G_i(t,u,x)\), whose pairing occurs in (OMX12) after the omissions. For any moving single choice of a piece, apply induction to \(t'\), using the word \(N(t')d_i\), the compact parameter \((t,u)\in P_i\times P\) and the coefficient \(H(t,t',u,x)\) restricted to this piece. The joint algebra hypothesis is inherited by approximation. The independent supremum for this application is at most the one for the original word plus \(4M\sqrt{C_0}\eta\) at each index, since on \(P_i\)
\[
           |N(t')d_i-N(t')b(t)|\le4\eta
\]
uniformly in \(t'\). By (OMX6) and (OMX3) replacing a representative of the true shorter sharp by \(q_i\) costs at most \(M\sqrt{C_0}\eta\) in that quotient. The bound \(a+5M\sqrt{C_0}\eta\) therefore passes to the entire disjoint union by §3. It bounds the limiting modulus in (OMX12). With (OMX9) the original pairing has modulus at most \(a+7M\sqrt{C_0}\eta\). Take \(\eta\downarrow0\) after the test limit. This proves the bound on \(K_0\). Together with §4 and (OMX4) it completes the induction.

## 8. Consequences and limits

For a common ordered list of the independent variables, the map \(U\mapsto[G]\) is linear and well defined on the indicated forms, including combinations with fixed scalar coefficients. For addition use direct sums of the matrices, scale the concatenated input into the unit ball, and absorb the reciprocal scaling in the joint coefficient. The sharp of this concatenation is given by the corresponding concatenation by (TOS1) and uniqueness. Apply (OMX2) to differences to obtain independence of representations, also for sequences with uniform differences tending to zero. With \(W=1_I\) one gets the contractive map on the uniform closure. Products of compatible matrices in that setting are preserved. Indeed tensor the two input vectors and the two disk matrices slot by slot. The tensor word has sharp represented by the tensor of the two sharps by the amplified identities of §3, factoring the two column actions as in R340 §2. For two coefficients \(H_1:L^{(1)}\otimes E\to E'\) and \(H_2:L^{(2)}\otimes I\to E\), the joint coefficient of their product is \(H_1(1_{L^{(1)}}\otimes H_2)\). The operator bounds multiply, and matrix products descend to the unweighted quotients by the same bound on a correction on either side.

The estimate uses one numerical input for the conjugated word. It supplies no common sharp representative of an entire matrix with simultaneous control on every input. The proof takes a fixed number of levels before the test limits. In particular it gives no assertion for words whose length grows, or for bounds available only on a graph of dependent substituted variables. The earlier sharp classes and all singular-space estimates cited here remain dependencies of this working proof. Neither strictness at the endpoint nor the unrestricted approximation estimate follows.
