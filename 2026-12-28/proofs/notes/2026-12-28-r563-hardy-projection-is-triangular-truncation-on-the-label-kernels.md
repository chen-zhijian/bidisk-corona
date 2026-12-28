# R563. The Hardy projection on label kernels and the effect of the parent row

28 December 2026. Endpoint. Conditional on the regular failing tests at \(S_z\le1\) in R562. We identify the entire Hilbert–Schmidt projection on **fixed** label kernels. The projection keeps the forward triangle. Multiplication by the actual parent row on the input puts **both** triangles on the analytic side. The Poisson statement below holds up to exit along one path, with moving multipliers.

## 1. Operators and conclusions

Keep \(W,X,J_\zeta,U,b_s,T\) from R562. Use \(\|\cdot\|_2\) on operators for the Hilbert–Schmidt norm. For \(f\in L^2([0,1]^2)\) define \(K_f^\zeta\) on the physical fiber by the kernel \(f(U(\zeta,w),U(\zeta,v))\), output \(w\), input \(v\), and
\[
    T_f(\zeta)=J_\zeta^*K_f^\zeta J_\zeta,\qquad
    f_a(u,v)=f(u,v)\mathbf1_{\{\max(u,v)\le a\}},\qquad
    f^+(u,v)=f(u,v)\mathbf1_{\{u>v\}} .
\]
Let \(\mathcal P\) mean Poisson extension of an operator-valued boundary function and \(\Pi_+\) the orthogonal projection onto nonnegative frequencies in \(L^2(dm;S_2)\), \(S_2\) the Hilbert–Schmidt class. In that norm
\[
 \boxed{\quad \Pi_+ T_f=T_{f^+}+o(1),\qquad
      \Pi_+(T_f A_F)=T_f A_F+o(1).\quad}                         \tag{TK1}
\]
In both cases the constant coefficient tends to zero. In particular the squared norm of the negative part of \(T_f\) tends to \(\|f-f^+\|_{L^2}^2\). Here \(A_F\) is the Wold row symbol on the same law. On the full fiber \(K_f^\zeta M_F\) need not act through the analytic input projection; the operator used is the one on the compressed input.

For every fixed \(f\),
\[
 \mathbb E\sup_{s\le T}\left\|
     J_\zeta(\mathcal P T_f)(b_s)J_\zeta^*
               -K_{f_{x(b_s)}}^\zeta\right\|_2^2=o(1).         \tag{TK2}
\]
For arbitrary analytic operator contractions \(B:W\to E\) (depending on the disk parameter) and any algebra row \(g\) of supremum norm at most one, uniformly including finite lengths and moving spaces,
\[
 \boxed{\quad
 \mathbb E\sup_{s\le T}\left\|
   \mathcal P(B T_f A_g)(b_s)
           -B(b_s)(\mathcal P T_f)(b_s) A_g(b_s)\right\|_2^2=o(1).
       \quad}                                                   \tag{TK3}
\]
All three statements are uniform over compact sets of kernels in the indicated second norm. The right multiplier in (TK3) has the specified algebra form. With \(g=F\) it may also be followed on the right by any analytic operator contraction. We take separable auxiliary spaces, and bounded analytic symbols with their strong boundary values. One may first take polynomials and use scalar disk dilations, or use the Hilbert boundary values on a countable dense family of inputs.

## 2. A direct projection proof

Write \(Z_s=X(b_s)\) and use first hits \(\tau_u\) as in R562 §3, for fixed rational endpoints including zero and one. For \(I=(a,b]\) write
\[
     e_I(\zeta)=J_\zeta^*\mathbf1_{\{U\in I\}},\qquad
               D_I=Z_{\tau_b}-Z_{\tau_a}.
\]
By R180 (OSF6), \(\mathbb E\|e_I-D_I\|^2=o(1)\), and also \(\mathbb E\|J_\zeta e_I-\mathbf1_{\{U\in I\}}\|^2=o(1)\), using the best approximation in the isometric range. By R180 (OSF11) there is an algebra function \(\alpha_I\) of norm at most \(1+o(1)\) approximating \(\mathbf1_{\{U\in I\}}\) in \(L^2(\mu)\), by differencing prefixes. The real interval bound on each prefix suffices. Thus
\[
             e_I=A_{\alpha_I}X+o_{L^2(dm;W)}(1),\qquad
             e_I^*=X^* A_{\alpha_I}+o_{L^2(dm;W^*)}(1).         \tag{TK4}
\]
For the second relation use the conjugate of the scalar approximant on the physical fiber before projection; the target is real. These formulas use \(J_\zeta X(\zeta)=1\) and \(J_\zeta A_g(\zeta)=M_{g(\zeta,\cdot)}J_\zeta\) componentwise, which follow by shifting the conditional pairings in the Wold representation. All vector norms on the right, including the approximants, are bounded pointwise.

Take \(f=\mathbf1_{I\times J}\) with \(I\) later than \(J\), disjoint. Then \(T_f=e_I e_J^*\). Test against any analytic Hilbert–Schmidt function \(R\) of second norm at most one in the bilinear trace pairing. We claim
\[
                        \int e_J^*R e_I\,dm=o(1) .              \tag{TK5}
\]
Replace \(e_J\) by \(D_J\) and \(e_I\) by \(A_{\alpha_I} X\). The errors are uniform by Cauchy–Schwarz. The first vector \(D_J\) is known at \(\tau_a\), the start of \(I\). The analytic function \(R A_{\alpha_I} X\) is conditionally averaged by evaluation at \(b_{\tau_a}\). The vector \(A_{\alpha_I}(b_{\tau_a})X(b_{\tau_a})\) is \(o(1)\) in second mean, because the terminal vector approximates \(D_I\), of conditional mean zero at \(\tau_a\). The stopped \(R\) still has second norm at most one. This proves (TK5), which is exactly smallness of the nonpositive projection. All uses of optional sampling here are for Hardy functions evaluated by their terminal conditional expectations.

Take adjoints for the other triangle. Disjoint rational rectangles span a dense subspace off the null diagonal. The operator norm as a map from kernel \(L^2\) to \(L^2(dm;S_2)\) is at most one, by conditional uniformity and compression. For any fixed kernel we even have
\[
         \int\|J_\zeta T_f J_\zeta^*-K_f^\zeta\|_2^2dm=o(1)
\]
by the indicator-vector approximation on rectangles and the same density argument. This proves the first projection claim and the limiting norm. It is independent of the stochastic integral proof of the orientation in R562.

For the second claim take **any** rectangle. By commutation on the scalar entries,
\[
       T_f A_F=A_{\alpha_I}X\, X^* A_F A_{\alpha_J}^{\oplus m}
                                                     +o_{L^2(S_2)}(1).
\]
On the boundary the row \(X^*A_F\) is within \(\rho\) of the bounded analytic row \(L\) with \(L(0)=0\) of R443, by (19). This gives an analytic approximant with zero constant term. The same density argument gives the second part of (TK1).

## 3. Simultaneous Poisson comparison

For disjoint rational rectangles, \((\mathcal P T_f)(b_s)\) is within \(o(1)\) in expected squared supremum of
\[
       (Z_{s\wedge\tau_b}-Z_{s\wedge\tau_a})
       (Z_{s\wedge\tau_d}-Z_{s\wedge\tau_c})^*,
              \qquad I=(a,b],\quad J=(c,d] .
\]
Indeed at exit use (OSF6) as above. The displayed process is a martingale, since the two stochastic increments have disjoint active times. Doob's inequality gives the claim. Uniformly along the path, after applying \(J_\zeta\), the stopped increment of \(I\) approximates \(\mathbf1_{\{U\in I,\ U\le x(b_s)\}}\) in expected squared supremum of fiber norms. To see this, take a fine fixed grid containing the endpoints. At grid hits this follows by (OSF6), and between successive hits use \(M_k\) from R562 §3. The error in the squared norm of a prefix difference is precisely the difference of prefix lengths in absolute value. Pass along the sequence before refining the grid. Products of bounded vectors give (TK2) for these rectangles. The extension to all kernels uses \(\|\mathcal P T_f\|_2\le\|f\|_{L^2}\) everywhere and the same bound on compressed prefix kernels.

For (TK3) the key estimate needs no grid. Write \(\tau=o(1)\) for the uniform discrepancy in the last part of P01 (20), with arbitrary finite row lengths by the row version of the argument of R002 §2. To see the uniformity directly, use \(Q_b\) of P01 (20). For every constant unit vector in the input of \(A_g\), the Poisson second mean of \((I-A_{Q_b}^{\oplus d})v\) is \(o(1)\), by the half-disk bound and the symbol value \(I\) at \(b\), summing with the squared norms of the components of \(v\). Thus insertion of \(A_{Q_b}\) after \(X^*\) costs \(o(1)\) by commutation and Cauchy–Schwarz. The row \(X^* A_{Q_b}\) on the boundary is within \(o(1)\) uniformly of an analytic row by (19) and the column budget. Hence the new mean is within \(o(1)\) of \((\mathbb E_b X^*A_{Q_b})A_g(b)\). The same constant-vector argument gives \(\mathbb E_b X^* A_{Q_b}=X(b)^*+o(1)\). For \(P=X X^*\), any analytic operator contraction \(B\), and algebra row \(g\), we have
\[
      \sup_b\|\mathcal P(B P A_g)(b)
                   - B(b)X(b)X(b)^*A_g(b)\|_2\le\sqrt{2\tau}.    \tag{TK6}
\]
Each difference has trace norm at most two by the rank-one formula. Its operator norm is at most \(\tau\). Indeed pair on the output with a unit vector \(y\) and use the scalar factor \(a(t)=y^* B(t)X(t)\) multiplying \(g\) in the discrepancy estimate. For bounded analytic \(a\) use \(a(rt)\) first and pass to the limit by dominated convergence. The argument also proves the estimate with \(g=F\) followed by any analytic contraction, using the bounded analytic row \(L\) in place of \(X^* A_F\) and its uniform disk discrepancy from R180 (OSF3). In that case use \(O(\rho+\tau')\) in place of \(\tau\), for the error \(\tau'\) in (OSF3).

For a rectangle substitute \(A_{\alpha_I}P A_{\alpha_J}\) for \(T_f\) by (TK4), at cost \(o(1)\) in second norm. In the Poisson extensions the maximal cost tends to zero by Doob, even after the bounded left and right multipliers. Apply (TK6) first with \(B A_{\alpha_I}\) and \(\alpha_J g\), and again with \(A_{\alpha_I}\) and \(\alpha_J\), rescaling by the common bounds. With \(g=F\) and an additional right contraction commute \(\alpha_J\) through \(F\) before using the stated version. This proves (TK3). Density and finite nets give all the compact uniformities.

## 4. What the projection does not give

A uniform analytic pointwise inverse on the input would turn the second statement of (TK1) into analyticity of the missing triangle and give a contradiction. The frozen disk inverses do not supply such an analytic symbol. Even for the off-diagonal rank-one rectangles neither the first statement nor (TK3) gives permission to insert an arbitrary nonanalytic right multiplier. The order is essential, as the two opposite triangles have orthogonal limiting Hardy projections.

A further test is to use the triangular projection with several analytic rows and take operator products before projection. A useful bound would keep the full kernel norm instead of paying the number of cells, and would preserve the same parent when comparing both orientations.
