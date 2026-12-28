# R333. Sharp local inverse tests and transfer of adjoint graphs

27 December 2026, endpoint. Conditional working proof. A local factorization of a moving matrix through another one gives a comparison of their two adjoints, with the local factor norm as coefficient. The local equation may include a bounded multiple of the parent. A second result transports an entire finite array of adjoint relations to a Hilbert space on a compact subset of the selected open product. In the scalar case this gives a single local probability test with a simultaneous one-sided bound for all the prescribed adjoint norms.

## 1. Hypotheses and sharp comparison

Assume \(s=S_z(m,\delta)\le1\), with \(m,\delta\) fixed. Use [R330 (LQ1)–(LQ6)](2026-12-27-r330-a-local-quotient-bound-and-physical-adaptive-partitions.md) and [R329 (SL3)–(SL9)](2026-12-27-r329-sharp-norm-localization-on-two-selected-regions.md). Parents \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), have \(\delta\le |F|\le1\) on the closed bidisk. Use \(\mathcal H=\overline A^{L^2(\mu)}\) for a probability with density bounded above and below by positive constants relative to product Haar, allowing these bounds to vary. On a sequence let \(x\in\mathcal H^e\), \(\|x\|\le1\). Assume
\[
 \|M_{F_e}^*x\|+\sum_i\|M_{1-B_i}^*x\|=o(1),\qquad F_e=F\otimes I_e .        \tag{LAG1}
\]
Here \(B_i\) are scalar lifts in [R326 (WP3)](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md) of selected weights \(\chi_i\) in the two coordinate variables, with identities on auxiliary factors understood. Bound their count and the R326 controls uniformly. Write
\[
 \Theta_p=\prod_{i:p_i=p}\chi_i,\qquad U_p=\{t\in\mathbb D:\Theta_p(t)>1/2\},
 \qquad U=U_z\times U_w ,
\]
with empty products one. All matrix norms in function spaces are operator norms. Dimensions are finite with no upper bound. All little-oh assertions are sequential and uniform at fixed controls, including fixed bounds on the norms explicitly required to stay bounded.

Let \(G\in A^{e\times n}, J\in A^{e\times l}\) have uniformly bounded norms. Suppose on \(U\) we have
\[
  G=JD+F_eL+E,\qquad
  \|D\|_\infty\le M,\quad\|L\|_\infty\le C,\quad\|E\|_\infty\le a,             \tag{LAG2}
\]
with bounded holomorphic matrices of the matching sizes. The three bounds may vary within a fixed finite interval. Then
\[
 \boxed{\ \|M_G^*x\|\le M\|M_J^*x\|+a\|x\|+o(1).\ }                         \tag{LAG3}
\]
In particular when \(G=I_e\) and \(a<1\),
\[
                  (1-a)\|x\|\le M\|M_J^*x\|+o(1).                           \tag{LAG4}
\]
For scalar unit input and a local right inverse of the row \(J\) of norm at most \(M\), this gives \(1\le M\|M_J^*x\|+o(1)\). On disconnected products the local factors need not agree on different components. If \(U=\varnothing\), (LQ2) on the identity already forces \(\|x\|=o(1)\).

**Proof.** For any fixed \(t>0\) stack the vector and its adjoint observation. Use
\[
       X=\binom{x}{tM_J^*x},\qquad R_0=\binom{J}{-t^{-1}I_l},
       \qquad A_0=\binom{G}{0}.
\]
The stack is bounded and satisfies (LAG1) in dimension \(e+l\), since every scalar multiplier adjoint in (LAG1) commutes with the matrix adjoint in the sense of the corresponding amplifications. In particular the commutation with the parent uses the norm of \(I_m\otimes M_J^*\), with no factor depending on \(l\). Also \(M_{R_0}^*X=0\) exactly. Apply (LQ2) with the additional relation in the last paragraph of R330 §3, scaling uniformly bounded vectors and symbols as needed. In the local subtraction from \(A_0\) use \(R_0 D\) and the parent correction whose top block is \(F_eL\) and bottom block is zero. The remainder is \((E,t^{-1}D)^t\) in block column notation. Hence
\[
   \|M_G^*x\|\le
       (a^2+t^{-2}M^2)^{1/2}
       (\|x\|^2+t^2\|M_J^*x\|^2)^{1/2}+o_t(1).                              \tag{LAG5}
\]
Pass on a subsequence to limits of the bounded scalar quantities, then take the infimum over fixed \(t>0\). The squared expression exceeds \((a\|x\|+M\|M_J^*x\|)^2\) by \((at\|M_J^*x\|-M\|x\|/t)^2\), with the same infimum zero if one factor vanishes. This proves (LAG3) by the subsequence criterion. No diverging \(t\) is used inside a transfer.

For the exact inverse test there is also a single-scale calculation. If \(JD+F_e L=I_e\), take \(t=1\), subtract with both factors multiplied by \(b=1/(1+M^2)\). The remainder has norm at most \(\big((1-b)^2+b^2 M^2\big)^{1/2}=M/\sqrt{1+M^2}\). Squaring gives (LAG4) with \(a=0\). The coefficient is attained algebraically by a nonzero constant scalar \(J\) with its reciprocal. This observation does not assert existence of nonvanishing singular sequences.

One consequence needs only scalar pointwise domination. If a scalar \(q\in A\) and a matrix \(G\) are uniformly bounded and \(\|G\|\le M|q|\) on \(U\), use \(J=q I_e\). The quotient \(G/q\) is holomorphic with norm at most \(M\) by bounded removability, using zero on components where \(q\) vanishes identically. Therefore \(\|M_G^*x\|\le M\|M_q^*x\|+o(1)\). This argument does not give a bounded analytic quotient from domination by the norm of a general row.

## 2. Retaining a positive test on a compact product

Here is a refinement of the transfer used in (LAG5). Take a unit vector \(X\in\mathcal H^d\) satisfying (LAG1) with \(e=d\). Let \(\Gamma\) be a global algebra matrix with output dimension \(d\), uniformly bounded, and \(\|M_\Gamma^*X\|=o(1)\). Additional such relations may be concatenated when their joint operator bound stays bounded and their total squared errors tend to zero. There are compact sets \(K_p\Subset U_p\), a probability \(\sigma\) on \(K=K_z\times K_w\), and a positive definite \(d\times d\) weight \(W\) there. Use the closure \(\mathcal K\) of analytic rows of length \(d\) in the norm
\[
             \|D\|_W^2=\int_K\operatorname{tr}(D W D^*)\,d\sigma .
\]
The scalar algebra here consists of continuous functions on \(K\) holomorphic in each variable on the interior of its factor for every fixed value of the other variable in its compact factor. Denote it by \(\mathcal B\). It contains every restriction from \(H^\infty(U)\). Left matrix multipliers have norm at most their supremum on \(K\). In \(\mathcal K^d\) the constant matrix \(Y=I_d\) satisfies
\[
 \begin{split}
  &\|Y\|_W^2=1+o(1),\qquad
       \|M_{F_d}^*Y\|_W+\|M_\Gamma^*Y\|_W=o(1),\\
  &\sup_{\|T\|\le1}
       \left|X^*T X-\int_K\operatorname{tr}(T W)\,d\sigma\right|=o(1)
                   \quad(T\text{ constant }d\times d).
 \end{split}                                                              \tag{LAG6}
\]
We use the pairing conjugate linear on the left. The second estimate also holds simultaneously for any prescribed finite list of global matrix contractions \(T\in A^{d\times d}\), replacing \(X^*T X\) by the multiplication pairing. The list length may vary. It must be given before choosing the radii and the smoothing arc.

**Proof.** Apply R330 §§2–3 to \(X\) and \(G=I_d\), with the right test vector also \(X\). Include \(\Gamma\) in the relations of (LQ3) and (LQ6). Choose the first radius close enough to one for the specified finite list in (SL7), including the identity. For all constant contractions at once the error of the radial limit is bounded by \(2\|X(r\cdot)-X\|_{H^2}\) in Wold notation. All other (SL7) estimates are uniform on that ball by (SL3) and (SL6). The rotation arc of (LQ4) can be chosen for the entire finite list and the relation matrix, with no error on the constants. The same simultaneous radial choice in the second shift is valid since both its Hilbert vectors are fixed before that radius. These are separate bounds on individual pairings, with no sum over observations.

Use the first compact \(K_z\) of R330 §2 and, after the second radius \(r_2\), put
\[
       K_w=\{b:|b|\le(1+r_2)/2,\ \Theta_w(b)\ge9/16\}.
\]
The retained paths in the second step lie in \(K_w^\circ\). Their functional (LQ6) extends by its same formula to matrices over \(\mathcal B\). Indeed for \(H\) over that algebra the map \(b\mapsto H(\cdot,b)\) on \(K_w^\circ\) is holomorphic into \(A(K_z)\) by the Cauchy formula. The contracted symbol of multiplication by this coefficient evaluated at \(b\) is analytic there, multiplicative and bounded by \(\sup_K\|H\|\). Analytic cancellation of the two terms in (SL9) applies on this interior, since the retained paths remain in a compact subset. Thus, with \(R=[F_d,\Gamma]\), we have
\[
    \|\Lambda_2\|\le1+o(1),\qquad
    \Lambda_2(T)=X^*M_T X+o(1),\qquad
    \sup_{\|D\|_{\mathcal B}\le1}|\Lambda_2(RD)|=o(1),                       \tag{LAG7}
\]
with the middle assertion on the tests just specified. The identity pairing excludes an empty retained product for all sufficiently large indices.

Apply the matrix measure construction of (LQ4)–(LQ5) **once more**, now on \(K\). No convolution is needed since there is no subsequent shift argument. Explicitly, choose trace-norm measures representing the first and last functionals of (LAG7), with variations at most \(1+o(1)\) and \(o(1)\) by Hahn–Banach and finite-dimensional matrix duality. Let \(\sigma\) be the normalized sum of these variations and a point mass on \(K\). Denote the two densities by \(L,P\) in the pairings \(\operatorname{tr}(L^*T),\operatorname{tr}(P^*D)\). For a positive null sequence \(\tau\) use
\[
  W=|L|+|P|+\tau I_d/d,\qquad Z=\Pi(LW^{-1}),\qquad
  M_R^* Z=\Pi(PW^{-1}),\qquad |S|=(S^*S)^{1/2} .
\]
Here \(\Pi\) is projection in the weighted norm at the appropriate size. The last adjoint formula follows by testing all \(D\) over \(\mathcal B\). From \(|S|W^{-1}|S|\le |S|\) for \(S=L,P\), we get \(\|Y\|_W^2,\|Z\|_W^2\le1+o(1)\) and \(\|M_R^*Z\|_W=o(1)\). Since \(Z^*Y=\Lambda_2(I_d)=1+o(1)\) in the Hilbert pairing, \(\|Z-Y\|_W=o(1)\). Replace \(Z\) by \(Y\) in the relations and in \(Z^*M_T Y\) to obtain (LAG6). The last replacement is uniform on contractions. This saturation at the identity is what permits one positive matrix weight for all the stated comparisons.

## 3. Adjoint graphs and scalar probability compression

Let now \(\|x\|=1\) as in (LAG1), and take any uniformly bounded \(H\in A^{e\times k}\). Define \(v=M_H^*x\), \(c=(1+\|v\|^2)^{1/2}\). In §2 use
\[
    X=c^{-1}\binom{x}{v},\qquad d=e+k,\qquad
    \Gamma=\binom H{-I_k}.
\]
Write \(cY=(u,v')^t\) in the corresponding two blocks of rows. Then \(\|u\|_W=1+o(1)\), \(\|M_{F_e}^*u\|_W=o(1)\), and \(\|v'-M_H^*u\|_W=o(1)\). Moreover, putting \(q=(x,v)^t,\ \widehat q=(u,M_H^*u)^t\), one has
\[
  \sup_{\|T\|\le1}\big|q^*Tq-\widehat q^*T\widehat q\big|=o(1)
                 \quad(T\text{ constant }d\times d).                       \tag{LAG8}
\]
The stars here use the respective Hilbert pairings. This is trace-norm agreement of the two Gram matrices of all components by duality. The claim follows immediately from (LAG6) and the uniform bound on \(c\). It also holds for the additional prescribed list in §2. One may include several observations as columns of \(H\) under one uniform bound on \(H\). In particular \(H=[J,G]\) and ordinary adjoint multiplication in the local model give another proof of (LAG3).

For scalar input \(e=1\), there is a compactly supported probability \(\nu\) in \(U\) and a simpler, one-sided conclusion. Write \(\mathcal H_\nu\) for the \(L^2(\nu)\) closure of \(H^\infty(U)\) restricted to the compact support. Use \(M^\nu\) for these multipliers. Then
\[
 \begin{split}
 &\|(M_F^\nu)^*1\|=o(1),\\
 &\|(C\otimes I)(M_H^\nu)^*1\|^2
                  \le \|(C\otimes I)M_H^*x\|^2+o(1)
                     \quad(C\in\mathbb C^{k\times k},\ \|C\|\le1).
 \end{split}                                                              \tag{LAG9}
\]
The error is uniform in \(C\). Indeed use the probability with density \(u W u^*/\|u\|_W^2\) relative to \(\sigma\). Multiplication by \(u/\|u\|_W\) embeds \(\mathcal H_\nu\) isometrically into \(\mathcal K\) as an invariant scalar subspace. Its adjoints are the compressions of the ambient adjoints. Simultaneous projection commutes with constant matrices on the component index, giving (LAG9) by (LAG8) applied to the bottom block \(C^*C\). In particular lower adjoint tests valid on **all** these scalar local probabilities transfer to the localized original vectors. The first line tests against every local bounded analytic column in the \(L^2(\nu)\) norm. It does not impose a prescribed marginal or exact annihilation on \(\nu\).

The compact support meets only finitely many components of \(U\), by compactness and openness of the components. Their indicators belong to \(H^\infty(U)\), so the local scalar test splits orthogonally, with squared norms averaged using the component masses. If \(\|(M_F^\nu)^*1\|\le\epsilon\to0\) with \(\epsilon>0\), components with normalized parent error greater than \(\sqrt\epsilon\) carry total mass at most \(\epsilon\). Among the others, for \(C=I\) one can select a single component with normalized squared \(H\)-adjoint norm at most \(\|M_H^*x\|^2+o(1)\) by averaging. It is a product of connected components of the two selected regions. This last selection is for one objective and need not preserve all matrix comparisons.

## 4. Adaptive form and limits

In the setting of R330 §4 take a common pair \(G,J\) on the tree, with factorizations (LAG2) allowed to differ on each nonempty real \(U_l\) and bounds \(M_l,a_l,C_l\) uniformly bounded. Use the transfer to \(x_l\) from (LQ7). The sum of squared positive excesses in (LAG3) on these leaves is \(o(1)\), by the relative-error normalization of R330 §1 and the global matrix bounds. On the physical partition of (LQ8) this gives
\[
 \sum_l\Big(\|\mathbf1_{D_l}M_G^*x\|_2
       -M_l\|\mathbf1_{D_l}M_J^*x\|_2-a_l\|\mathbf1_{D_l}x\|_2\Big)_+^2
          =o(1).                                                           \tag{LAG10}
\]
Use zero costs on dummy or empty leaves, whose squared mass is negligible. This uses (LQ8) only on the two common observations and the identity. It does not justify independently changing those physical observations on arbitrarily many branches.

The factorization constants must be bounded before taking sequence limits. For example applying (LAG4) with \(J=F\) would require a bounded local inverse or a bounded local correction with strict deficit. Such estimates on the remaining regions are open. A concrete next test is to exploit (LAG9) with \(H\) containing the chosen auxiliary row and its bounded adjoint translates, seeking a strictly stronger lower bound on the connected local tests than can be seen from the pointwise size alone. No uniform corona conclusion follows here.
