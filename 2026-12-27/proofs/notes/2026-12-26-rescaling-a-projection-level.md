# Rescaling a projection level without changing the gap

26 December 2026, endpoint track. Use (19) and (TM1)–(TM2) of [Transport of the physical measures](2026-12-26-transport-of-the-physical-measures.md), assuming \(S_z\le1\). By the smoothing in the proof of (20), we may start with strictly positive trigonometric polynomial density \(R\) relative to product Haar, separately for each test. All regularity constants of \(R\) may vary without bound. We use normalized area and \(\ell(s)=\log(1/|s|^2)\). The assertions below are conditional.

## 1. A new test at a stopping level

Choose either \(a=0,\ v=0\), or any \(a\in\mathbb D,\ v=X(a)\in\mathcal W\). Let \(h>0\) and let \(\phi\) be a disk algebra map taking the closed disk into the **open** disk, with
\[
 \phi(0)=a,\qquad
 \|X(\phi(\xi))-v\|^2=h\quad (|\xi|=1),\qquad
                     \tau/\sqrt h\longrightarrow0.               \tag{RL1}
\]
Such maps exist for all regular values in
\[
       \|X(a)-v\|^2<h<(1-\|v\|)^2
\]
as proved below. In particular at the initial point we can take fixed levels throughout \((0,1)\), perturbed arbitrarily little if needed. In the second case the level refers to a vector difference, not to \(x_c-x_a\). Put
\[
 Y(s)=\frac{X(\phi(s))-v}{\sqrt h},\qquad
 \widetilde F(s,w)=F(\phi(s),w).
\]
The row has **exactly the same gap bounds** \(\delta\le|\widetilde F|\le1\) on the closed bidisk. There is a regular probability \(\sigma\) on the new torus with first marginal Haar, satisfying (19) for this new row with conditional error at most \(2\tau/\sqrt h+\sqrt\gamma\), where \(0<\gamma\to0\) is arbitrary. Let \(\widehat X\) represent 1 in its Wold model. Then
\[
     \boxed{\qquad
       \sup_{t\in\mathbb D}\big|\|\widehat X(t)\|^2-\|Y(t)\|^2\big|
                         \longrightarrow0 .\qquad}               \tag{RL2}
\]
The same conclusion holds if \(h\to0\) subject to (RL1). All error bounds after construction are independent of the complexity of the level set.

### Regularity and the level domain

If \(R\) has first degree at most \(d\), then \(T^k1=0\) for \(k>d\), where \(T=M_z^*\) in the old Hilbert space. Test against analytic polynomials and use the missing frequencies. Hence \(X\) is a vector polynomial of degree at most \(d\) and has norm one everywhere on the circle. Its physical coefficient functions \(T^k1-zT^{k+1}1\) are continuous. To see this, identify the space with the usual product Hardy space with changed metric \(T_R=P_+R|_{H^2}\). Then \(T^k1=T_R^{-1} S_z^{*k}T_R1\), where \(S_z\) is the unweighted shift. On polynomial inputs the inverse produces absolutely summable coefficients. Indeed \(T_R^{-1}=B^{-1}\sum_{l\ge0}(I-T_R/B)^l\) for \(B\ge\max R\). Each term has geometrically decreasing norm (for this test) and support in a rectangle with side lengths \(O_R(l+1)\) for fixed input. Cauchy–Schwarz gives the claim. In particular the wandering functions used in (RL1) are continuous in the physical variables.

For a regular value in the indicated interval take the component containing \(a\) of \(\{\|X-v\|^2<h\}\). It is relatively compact by the unit norm on the circle. Its boundary is made of smooth real analytic Jordan curves, by compactness and regularity. There are no holes by subharmonicity and the maximum principle, applied inside a putative inner boundary curve. Regularity would give points with value greater than \(h\) on the inside of that curve. The conformal map normalized at \(a\) extends continuously to the circle by the Jordan domain theorem. This proves (RL1). Regular values are dense by Sard's theorem, or by the critical value theorem for real polynomials.

### The new measure and its conditional error

For \(|\xi|=1\) write \(c=\phi(\xi)\). Define \(\lambda_\xi\) on the \(w\)-circle by
\[
       \int q\,d\lambda_\xi
         =h^{-1}\int q(w)|V_c-\widetilde v|^2d\mu_c,
 \qquad
       d\sigma(\xi,w)=dm(\xi)\big((1-\gamma)d\lambda_\xi(w)
                                                +\gamma\,dm(w)\big). \tag{RL3}
\]
Here \(\widetilde v\) represents the constant \(v\), with \(\widetilde0=0\). This is a probability by wandering orthogonality and (RL1), with bounded density by the preceding regularity and compact image of \(\phi\). The addition of \(\gamma\) makes it bounded below. For \(q\) analytic in \(w\), including vector columns, put \(S(c)=A_w(c)\). The conditional pairing and Jensen give
\[
 \int q\,d\lambda_\xi=Y(\xi)^*q(S(c))Y(\xi),\qquad
 \|q(S(c))Y(\xi)\|\le\|q\|_{L^2(\lambda_\xi)}.                     \tag{RL4}
\]
In the first formula take each scalar component. In the inequality, evaluate the Wold function of \(q(w)(V_c-\widetilde v)/\sqrt h\) at \(c\) and use the Poisson estimate. No assertion of isometry for \(S(c)\) at interior points is used.

Let \(C(b)=L(b)-v^*A_F(b)\). Then \(\|C(a)\|\le\tau\) by (TM2) in the second choice and \(C(a)=0\) in the first. The row
\[
      H(s)=h^{-1/2}(C(\phi(s))-C(a))
\]
is bounded analytic and vanishes at zero. By (TM2) its distance from \(Y(\xi)^*A_F(c)\) on the circle is at most \(2\tau/\sqrt h\). For a disk algebra column \(q(w)\), (RL4) therefore gives
\[
 \left|\int\widetilde F(\xi,w)q(w)\,d\lambda_\xi
               -H(\xi)q(S(c))Y(\xi)\right|
       \le(2\tau/\sqrt h)\|q\|_{L^2(\lambda_\xi)}.               \tag{RL5}
\]
Use a Riesz representative for the difference on the closure of analytic polynomials in \(L^2(\lambda_\xi)^m\), with the conjugation appropriate for a linear pairing. Representatives can be chosen measurably. For instance, project first onto increasing finite polynomial spans via their Gram matrices, using a pseudoinverse for any degeneracies. These measurable representatives converge in the joint squared norm by fiberwise convergence and the uniform bound. A subsequence gives the same representative on almost every fiber.

On the mixture in (RL3) use the weighted conditional mean of this error row and of \(\widetilde F\) on the extra Haar component. Its conditional squared norm is bounded by \(4\tau^2/h+\gamma\) by Jensen. The remaining moment on the right of (RL5), multiplied by \(1-\gamma\), integrates to zero even for \(q=q(\xi,w)\in\mathcal A^m\). This follows by analytic substitution into \(H(s)q(s,S(\phi(s)))Y(s)\), first on polynomials and then by uniform approximation. This proves (19) with the stated bound.

## 2. Proof of (RL2)

For the lower estimate the map on algebra functions
\[
   f\longmapsto \sqrt{1-\gamma}\,f(s,S(\phi(s)))Y(s)
\]
is a contraction from \(\mathcal H_\sigma\) into \(H^2(\mathcal W)\) by (RL4), and intertwines the shift. Thus in the new Wold model it is multiplication by an analytic contraction. This also follows directly by evaluating its adjoint on reproducing kernels. Its value on 1 gives
\[
                 (1-\gamma)\|Y(t)\|^2\le\|\widehat X(t)\|^2.
\]
For the upper estimate take \(b=\phi(t)\), and use a **new** choice of \(Q_b=FG_b\) with half-disk error \(\varepsilon'\to0\) so slow that \(K_{\varepsilon'}\tau/\sqrt h\to0\). This is possible by the fixed row length and gap and (RL1). Then \(Q_b(\phi(t),w)=1\). Jensen in the new Wold model yields
\[
 \|\widehat X(t)\|^2
   \le\int P_t(\xi)|Q_b(\phi(\xi),w)|^2\,d\sigma
   \le\Re\int P_t(\xi)Q_b(\phi(\xi),w)\,d\sigma+2\varepsilon'.
\]
Use (RL5) on the \(\lambda_\xi\) component with \(q=G_b(c,w)\), holding \(b\) fixed, and average by the Poisson formula. The result for the integral on this component differs from \(H(t)A_{G_b}(b)Y(t)\) by at most \(2K_{\varepsilon'}\tau/\sqrt h\). At \(t\) itself replace \(H(t)\) by \(Y(t)^*A_F(b)\) with the same error, by (TM2). Now \(A_{Q_b}(b)=I\). The extra Haar component costs \(O(\gamma)\) by the uniform bound on \(Q_b\). This proves (RL2) with no estimate on \(K_{\varepsilon'}\) in terms of \(\varepsilon'\).

## 3. An estimate over all scales after rescaling

For every analytic disk row \(r\) of pointwise norm at most one, uniformly in its finite length,
\[
 \left|\int_{\mathbb D}\ell |r|^2
             \big(\|\widehat X'\|^2-\|Y'\|^2\big)dA\right|=o(1).   \tag{RL6}
\]
Indeed write \(f=\|\widehat X\|^2-\|Y\|^2,\ \eta=\|f\|_\infty=o(1)\). Both have unit boundary norm almost everywhere. Consequently \(f\) has zero radial boundary values almost everywhere, \(\int\ell|\partial\bar\partial f|dA\le2\), and Green applied to \(f^2\) gives \(\int\ell|\nabla f|^2dA\le8\eta\). Green applied to \(|r|^2 f\) bounds (RL6) by \(C(\eta+\sqrt\eta)\), using \(\int\ell\|r'\|^2dA\le1\). For both Green calculations use finite radii first, monotone convergence for positive energies, dominated convergence for boundary values, and Cauchy–Schwarz for the integrable mixed terms. In particular (RL6) tests arbitrarily moving powers. It does not assert small total variation of the two area densities.

The rescaling restores the original conditional problem even at a small level. It does not improve the size of the conditional error relative to the new norm. Neither an iteration to zero level nor strictness of the slice estimate follows.
