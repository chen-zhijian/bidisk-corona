# R544. Matrix division and boundary words on one axis

28 December 2026. Endpoint. Working proof. R541 has an algebra consequence with operator norms and arbitrary growing auxiliary dimensions. Both the boundary estimate and the division cost in this note are uniform in those dimensions. The cost can depend on word length. The residual constant does not.

## 1. Statements

Use \(A=A(\mathbb D^2)\), a row \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk, and \(s=S_z(m,\delta)\ge1\). If \(s<1\) ordinary uniform inversion already holds. All norms of matrix functions below are supremum operator norms, using Hilbert norms on all input and output spaces. Write \(F G=\sum_i F_i G_i\), measuring \(G\) as one block column. A word on the circle uses numerical contractions and diagonal matrices of disk automorphisms or their boundary conjugates. Allow rectangular numerical contractions. A bound on complexity means upper bounds on the number of words in a sum, the length of each and the norms of the numerical maps, with **no bounds** on dimensions or centers. Use one coordinate, say \(z\), throughout the words.

First, let \(B\) be a sum of analytic words of bounded complexity mapping a finite Hilbert space \(E_1\) to \(E\), with
\[
                 B(t)B(t)^*\ge c^2 I_E \quad(t\in\mathbb T)
\]
for some fixed \(c>0\). For each \(\epsilon>0\) there is \(K<\infty\) depending only on \(m,\delta,c,\epsilon\) and the complexity bounds such that
\[
    \boxed{\quad I_E=FG+B H,\qquad
       \|G\|_\infty\le K,\qquad
       \|H\|_\infty\le s/c+\epsilon.\quad}                       \tag{MA1}
\]
All entries are in the bidisk algebra. The result continues to hold for any uniformly bounded family approximable to each fixed positive accuracy by such analytic sums, with \(K\) then depending on the approximation bounds. In particular (MA1) holds with \(c=1\) for every fixed number of unitary-boundary factors of the indicated form.

Here is a second version allowing signed words. Take \(P\) a sum of bounded complexity on the circle with \(\|P\|_\infty\le1\). Replace each conjugate automorphism by an algebra function \(h_a\) with
\[
             1-\beta_a h_a=F g_a,\qquad
          \sup_a(\|h_a\|_\infty+\|g_a\|_\infty)\le C.            \tag{MA2}
\]
The functions may depend on \(F\) and occurrence. A uniform choice of \(C\) follows from R366 with degree one. Denote the resulting algebra matrix by \(P^\natural\). Then
\[
      \boxed{\quad P^\natural=F G+H,\qquad
             \|G\|_\infty\le K,\qquad \|H\|_\infty\le s+\epsilon.\quad}
                                                                    \tag{MA3}
\]
Here \(K\) can also depend on \(C\). If \(\|P\|_\infty\le d\) for a fixed \(d\ge0\), the last bound can be \(sd+\epsilon\), with the same types of dependences. The case \(d=0\) is included.

## 2. Boundary calculus on the singular space

Use an analytic Hilbert module \(\mathcal H\) carrying the algebra by contractive multipliers, with the \(z\) coordinate acting by a pure shift and matrix multipliers bounded by their supremum norms. The particular modules used below have these properties. The singular kernel \(K(E)\) in R540 is defined in the ultraproduct using \(M_F^*\) with arbitrary moving auxiliary multiplicity \(E\). The degree-one identities in R366, and the proof there for fixed degree, apply without change in this module. Write \(\mathcal D_Z(E)\) for the complement in R542, and \(J_E\) for the orthogonal projection onto it restricted to \(K(E)\). By R540,
\[
               s^{-1}\|x\|\le\|J_E x\|\le\|x\|.
\]
All numerical maps and all elementary analytic diagonal factors reduce the indicated complements in the sense of R541, and the latter act there by unitaries. These actions extend to signed boundary words with norm bounded by the circle norm of their sum. To check this directly embed the original shift spaces into their bilateral circle spaces \(L^2(W)\), with the same auxiliary factor. For a diagonal inner multiplier the inverse on the complement is the physical inverse there, since the multiplier on the bilateral space is unitary and on the complement it is onto. The same argument works in the ultraproduct. Thus restriction of physical multiplication by the whole signed expression is valid after taking the ultraproduct.

For a diagonal factor \(B_0\) the intertwining
\[
          J_E T_{B_0} x = (M_{B_0}|_{\mathcal D_Z(E)})^* J_E x
\]
uses \(T=M^*\). By (MA2) the same identity with the inverse actions holds for \(T_{\operatorname{diag}(h_a)}\) on the left and the boundary conjugate on the right. In both product orders the defect on the left vanishes on \(K(E)\) by the uniformly bounded column \(g_a\) and commutation with the scalar parent. All analytic matrix adjoints here preserve the corresponding singular kernels. Numerical rectangular maps intertwine with the analogous projections by (MP3). Therefore on a sum from \(E_1\) to \(E\),
\[
           J_{E_1} T_{P^\natural} x=M_P^* J_E x,\qquad
               \|T_{P^\natural}x\|\le sd\|x\|.                 \tag{MA4}
\]
The right side of the first identity is computed in the bilateral ultraproduct. For \(B\) in (MA1) the same intertwining gives
\[
                         \|T_B x\|\ge(c/s)\|x\|                \tag{MA5}
\]
because the boundary adjoint is bounded below by \(c\). For uniform limits use the multiplier norm bound on both sides and closedness of the subspaces. These are angle estimates on a common subspace, so no factor of \(s\) per letter occurs.

## 3. Matrix separation

We detail the passage from the singular inequalities to the algebra bounds. Write \(D\) for the left side of the sought identity, with \(q\) columns and output \(E\). Use \(R=B\) in (MA1), \(R=I\) in (MA3), and a fixed \(b>0\) slightly larger than \(s/c\) or \(sd\), respectively. For every \(\eta>0\) one has, with a uniform finite \(N\),
\[
           M_D M_D^*\ \le\
      N^2 M_F M_F^*+b^2 M_R M_R^*+\eta^2 I .                    \tag{MA6}
\]
Here \(F\) acts on the \(E\) output copies. We need (MA6) on the following modules, including arbitrary \(q\). Use the closure of algebra rows of length \(q\) in the norm
\[
                  \|u\|^2=\int\operatorname{tr}(u^*u\,d\rho)
\]
for a positive \(q\times q\) matrix measure of trace mass one with strictly positive continuous density on the torus. This norm is equivalent at each individual test to the ordinary vector Hardy norm, so \(M_z\) is pure. All matrix multipliers have the required norm bounds by pointwise positive order. If (MA6) failed, use \(N\to\infty\) and violating unit vectors. Boundedness of \(D\) puts them in the singular kernel in the ultraproduct and contradicts (MA4) or (MA5), with the fixed slack \(\eta^2\).

Apply (MA6) to factor the action on the constant identity \(I_q\), which has norm one with the trace normalization. Precisely, if \(P=[N M_F,\ b M_R,\ \eta I]\), then \(P^*(PP^*)^{-1}M_D\) is a contraction by (MA6) and \(PP^*\ge\eta^2 I\). Approximate the first two components by algebra matrices and use the remaining error \(E_0=D-FG_0-RH_0\). We obtain
\[
    \inf_{G_0,H_0}
       \int\operatorname{tr}\left[
      \left(G_0^*G_0/N^2+H_0^*H_0/b^2+E_0^*E_0/\eta^2\right)d\rho
                              \right]\le1.                      \tag{MA7}
\]
For using separation we also need singular measures. Weak approximation of measures alone would not justify passage of the infimum in (MA7). The following direct reduction suffices.

Take any positive matrix measure \(\rho\) of trace mass one. Smooth it by averaging over small rotations, adding a small strictly positive constant density after renormalizing the average. In (MA7) for this new law drop the added part and choose one rotation with integral at most \(1+o(1)\) for the rotated law. Rotate the trial matrices back to the original law, retaining the bound with rotated \(D,F,R\) in the equation. The algebra data are fixed here. They converge uniformly to the original matrices as the rotation support shrinks. The corresponding second-norm difference of the errors tends to zero because the rotated trial matrices have bounded second norms for the original law, with constants \(N,b\) fixed. This proves (MA7) for the original law without any uniform modulus of continuity across the family.

The continuous selfadjoint matrix functions majorizing the pointwise costs in (MA7) form a convex upward set by matrix convexity of \(X^*X\). If disjoint from functions strictly below \((1+\alpha)I_q\), \(\alpha>0\), separation supplies a positive functional, represented by a positive matrix measure with trace mass normalized to one. Entrywise scalar measure representation and testing constant positive rank-one matrices times nonnegative functions give this representation. It contradicts (MA7). Thus there is an algebra choice with all three operator norms bounded by \(\sqrt{1+\alpha}\) times the respective scales \(N,b,\eta\). Interior bounds follow from the boundary by scalar pairings.

In (MA3) absorb \(E_0\) in \(H_0\). In (MA1) right multiply both trial matrices by \((I_E-E_0)^{-1}\), of norm at most \((1-\eta\sqrt{1+\alpha})^{-1}\). Take \(b\) with smaller slack, then \(\alpha,\eta\) sufficiently small. This proves both claims.

## 4. Uniformity and next question

In (MA1) a growing degree scalar Blaschke product cannot be admitted merely because it factors into elementary letters at each test. The length or the approximation bounds must be fixed before taking the singular limit. A useful class beyond straight products is furnished by uniformly convergent transfer series as in (OS3) of R543. In particular one can take any square inner matrix family with an expansion using bounded numerical maps, elementary diagonals and inverses of matrices \(I-T\) with \(\|T\|_\infty\le r<1\) uniformly, when the number of such operations is fixed. Truncate the Neumann series in order from the innermost operations. No bound independent of \(r\uparrow1\) is shown for \(K\).

A natural next test is to admit alternating factors in the two coordinates. Neither (MA4) nor (MA5) can be applied to a signed word in both variables by using a different projection for each factor without paying a new constant at switches. An alternative test is to use the simultaneous column bound in (MA1) for several input directions at the same one-coordinate obstruction. No conclusion about strictness at \(s=1\) or exclusion of \(s>1\) is made here.
