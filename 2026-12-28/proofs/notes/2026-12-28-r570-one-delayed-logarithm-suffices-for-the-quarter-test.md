# R570. One delayed logarithm suffices for the quarter test

28 December 2026. Endpoint. Working proof for every length. The supremum-norm budget in the direct test can be retained while prescribing a single invertible analytic square with a specific logarithm. In contrast the fixed finite weighted budgets on this smaller class allow exact inversion uniformly. R569 concerns a common column on two squares.

## 1. A class with exact quadratic tolerance

Fix \(0<r<1\) and \(a=1-r^2\). Let \(q>0\) be a real trigonometric polynomial of bidegree at most \(d\) in absolute value, take integers \(N>d,\ J\ge2\), \(P=(zw)^N\), and put
\[
 L_J(t)=\sum_{j=1}^{J-1}(1-j/J)t^j,\qquad
             g=\sqrt a\,\exp(-qL_J(P)).                          \tag{DL1}
\]
Here \(q L_J(P)\) denotes the analytic polynomial obtained by the shifts. Impose \(\int |g|^2dm_2=1\) with product probability Haar measure \(m_2\). It is permissible throughout to require \(N\) above any prescribed finite lower bound depending on \(F,d,J,r\); one may also impose any fixed lower bound on \(J\). The factors and reciprocals lie in \(A=A(\mathbb D^2)\). For \(d\nu=|g|^2dm_2\),
\[
        \sup_{v\in zA,\ \|v\|_{2,\nu}\le1}|\int v\,d\nu|=r,
       \qquad \operatorname{proj}_{\overline{zA}}1=1-\sqrt a/g. \tag{DL2}
\]
Indeed multiplication by \(g\) sends the closed analytic space unitarily onto \(H^2(m_2)\) and the ideal closure to \(z H^2\), where \(g-\sqrt a\) is the projection of \(g\). This also works for \(wA\), \(zwA\), and every ideal \(z^b w^c A\) with \(0\le b,c\le N-d,\ b+c>0\). The projected function belongs to the ideal itself.

## 2. Density approximation with the constant term fixed

For each positive continuous probability density \(\rho>a\) on the torus there are (DL1) laws converging to \(\rho\,dm_2\) in total variation. In fact approximate \(q_0=\log(\rho/a)>0\) uniformly by strictly positive trigonometric polynomials \(q_n\). Let \(J\to\infty\) and choose \(N\) after \(q_n,J\). The Fejér kernel \(K_J=1+2\Re L_J\) is nonnegative and \(K_J(P)\to0\) in measure uniformly in \(N\) since \(P\) has Haar law. For \(u\) in any compact subinterval of \((0,\infty)\),
\[
     a\exp(u q_n(1-K_J(P)))\longrightarrow a e^{u q_0}
                            \quad\text{in }L^1(m_2),             \tag{DL3}
\]
uniformly there. This follows from the uniform upper bound and the convergence in measure, first restricting to \(K_J(P)\le\epsilon\). The integrals of the limiting functions at \(1-\epsilon,1+\epsilon\) bracket 1 strictly for \(0<\epsilon<1\). Choose \(u\to1\) by continuity for exact normalization. Use \(q=u q_n\) in (DL1). The argument is independent of the size of the chosen \(N\). In particular the support of the logarithm after subtraction of its constant term may lie in any prescribed narrow cone about the positive diagonal starting arbitrarily far from the axes.

## 3. Precise equivalence at a fixed uniform budget

Use all algebra rows \(F\) of length \(m\), \(\delta\le|F|\le1\) on the closed bidisk. Write \(M_F\) for the algebra inverse cost and \(\lambda_F=1/M_F\). For each fixed \(F\) and \(K<\infty\), the preceding class satisfies
\[
 \sup_{g\ {\rm as\ in\ (DL1)}}\ \inf_{\|G\|_\infty\le K,\ G\in A^m}
    \int |1-FG|^2 |g|^2dm_2\ \ge\ r^2(1-K\lambda_F)_+^2.        \tag{DL4}
\]
Use the R099 (EN1)–(EN2) probability \(\sigma\) with
\(|\int FJ\,d\sigma|\le\lambda_F\int|J|\,d\sigma\). Smooth by product Poisson kernels of radius \(s<1\), obtaining a strictly positive continuous density \(\sigma_s\). Since \(\int FJ\sigma_s\,dm_2=\int F(s\,\cdot)J(s\,\cdot)\,d\sigma\), one has
\[
  |\int FJ\sigma_s\,dm_2|\le
  (\lambda_F+\|F(s\,\cdot)-F\|_\infty)\int |J|\sigma_s\,dm_2
\]
by the product Poisson bound for the absolute value. On density \(a+r^2\sigma_s\) use its second summand alone and Jensen, then (DL3) for this fixed density. The error on changing law is bounded uniformly by \((1+K)^2\) times the \(L^1\) change. Finally let \(s\uparrow1\). This also follows using just the absolute pairing in R568 and densities \(a+r^2\rho_t\) after continuous approximation.

It follows for \(r=1/2\) that **one finite \(K=K(m,\delta)\)** with the supremum in (DL4) over the rows and weights strictly below \(1/4\) is equivalent to uniform full inversion. In fact an upper bound \(b<r^2\) gives
\[
                       M_F\le K/(1-\sqrt b/r).
\]
The reverse direction uses a uniform inverse with arbitrarily small budget slack. Under failure with \(S_z=1\), R213 (QMS1) for the uniform budget and (DL2) give equality \(r^2\) in the limiting worst squared error as \(K\to\infty\). No ideal condition is imposed on \(1-FG\).

In contrast for each fixed \(2\le p<\infty\), R568 (EL6) provides algebra solutions of \(FG=1\) costing at most \(C_{m,\delta}p\) in \(L^p(\nu)\), allowing fixed slack. This applies to every individual (DL1) law. In particular (DL4) cannot in general be obtained by replacing the uniform budget with the weighted second norm in the same proof. The factor \((1+K)^2\) in the law comparison needs that budget.

## 4. A limit check

At fixed \(q,N\) without normalization, the factors converge on compact subsets as \(J\to\infty\) to
\[
            G_q=\exp\{-qP/(1-P)\}                               \tag{DL5}
\]
after removal of \(\sqrt a\). The numerator \(Pq\) is analytic. The factors before passage to the limit have moduli bounded by \(e^{\|q\|_\infty/2}\). Off \(P=1\), Cesàro summation gives the stated boundary exponential with modulus \(e^{q/2}\), hence also convergence in all finite Haar norms. For \(C\ge\max q\),
\[
   G_q G_{C-q}=\exp(-CP/(1-P))
      =e^{C/2}\exp\{-\tfrac C2(1+P)/(1-P)\}.                    \tag{DL6}
\]
For \(\min q>0\) there is also a nonconstant singular inner divisor from the constant \(\min q\) in \(q\). Thus multiplication by \(G_q\) need not be onto \(H^2\), even though its boundary modulus is bounded above and away from zero. This explains why (EL6) cannot be passed to this limit for free.

The next test concerns the intermediate invariant subspace \(G_q H^2\) containing the singular inner multiple in (DL6). A uniform bound for restrictions of multiplication by the row there would have to use the dependence of the numerator \(Pq\) on the point of the level sets. Bounds on a single scalar singular inner multiple follow by unitary equivalence with unweighted \(H^2\).
