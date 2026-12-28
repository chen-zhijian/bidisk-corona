# R395. Decay of all symmetric powers of a normalized inverse at the bottom

27 December 2026. Endpoint. Conditional on failure only. The first projection estimate [R199 (SAP4)](2026-12-26-stability-under-analytic-row-perturbations.md) extends to all symmetric powers, including degrees chosen after the parent and the reciprocal inverse cost. We give a degree-independent control of the perturbation error. The result concerns any fixed finite length and is simultaneous over testing representations.

## 1. Statement

Take the selected rows \(F\) of R199 for a fixed failing class \(m,\delta\). Here \(m\ge2\), \(A=A(\mathbb D^2)\) is the bidisk algebra, norms are Euclidean, and \(\delta-o(1)\le |F|\le1\) on the closed bidisk. The loss in the gap is retained. Write
\[
  \lambda=\left(\inf_{F G=1}\|G\|_\infty\right)^{-1}\to0,\quad
  l=1+\log(1/\lambda),\qquad b=\lambda l(1+\log l)^2.
\]
Use any algebra column \(g\) of uniform norm at most one with \(Fg=c\lambda\) for a constant \(0<c\le1\). Values of \(c\) arbitrarily close to one are possible for each individual row. For a torus probability let \(X=\overline A^{L^2}\) and \(M\) denote multiplication on \(X\). Alternatively take any finite-dimensional pair of commuting contractions with its bidisk calculus \(M\). Use the same notation for arrays of operators. For unit \(x\in X\) set
\[
 T=M_F^*/\lambda,\qquad d=\|Tx\|^2-1\ge0,\qquad
 D_n(x)=\sum_{|\alpha|=n}\binom n\alpha
                 \|M_{g^\alpha}^*x\|^2,\qquad a_n=\frac{m-1}{n+m-1}.
\]
Nonnegativity follows by using algebra inverses. Each \(D_n\le1\) by the contractive calculus. Uniformly for all integers \(n\ge1\) and \(0<r\le r_0(m)\) one has, for sufficiently late selected rows,
\[
 \boxed{\quad
 (1-C_m(r^2+b r))D_n(x)
       \le (\sqrt{a_n}+\sqrt{d+2(1-c)})^2
                      +C_m(b/r+d/r^2).\quad}                     \tag{SIP1}
\]
Constants may also depend on the original class. In particular
\[
              D_n(x)\le C_m\left(1/n+b+d+1-c\right).             \tag{SIP2}
\]
The constant in front of \(a_n\) in (SIP1) can be made arbitrarily close to one as \(d\to0,\ c\to1,\ b\to0\) at each fixed \(n\). For an exact norming probability \(\nu\) and the exact normalized minimum column \(g_\nu\) in its analytic closure, we obtain
\[
 \sum_{|\alpha|=n}\binom n\alpha
        \|P_\nu\overline{g_\nu^\alpha}\|_2^2
       \le (1+C_m r^2+C_m b r)a_n+C_m b/r                        \tag{SIP3}
\]
where \(P_\nu\) is the orthogonal projection onto that closure. In particular the left side vanishes along every sequence of degrees tending to infinity. This does not assert vanishing at \(n=1\). For pairs the separate estimate of (SAP6) is much stronger.

## 2. A bounded family of polynomial tests

We use the unit sphere of \(\mathbb C^m\) with rotation invariant probability. For its random unit column \(v\) let \(N_n=\binom{n+m-1}{m-1}\). Then
\[
     \mathbb E |v^*z|^{2n}=|z|^{2n}/N_n,\qquad
     \mathbb P\{(1-|v^*w|^2)^{1/2}<u\}=u^{2m-2}
\]
for unit \(w\) and \(0\le u\le1\). Indeed normalize independent standard complex Gaussians, rotate \(w\) to the first coordinate and condition on the sum of the other \(m-1\) independent exponential squared moduli. The tail at \(t\) for the first squared coordinate is \((1-t)^{m-1}\) by their Laplace transforms. Integrate for the moment formula.

Take a maximal \(n^{-1/2}\)-separated list of lines \(v_j\), using the distance above, equal to \(\|vv^*-ww^*\|_{\rm op}\). Write \(J\) for the count. The ball formula and disjoint half-radius balls give
\[
    J\asymp_m n^{m-1}\asymp_m N_n,\quad
    \#\{j:\operatorname{dist}(w,v_j)\le u/\sqrt n\}
                          \le C_m(1+u)^{2m-2}.
\]
At \(n=1\) a finite maximal list also suffices. For \(n\ge2\) the bounds give \(\sum_j |v_j^*z|^{n-1}\le C_m\) for \(|z|\le1\), by summing Gaussian decay on shells of thickness \(1/\sqrt n\). The same sum at \(n=1\) is bounded by the count.

Apply a common random unitary rotation to the list, retaining its notation, and take independent symmetric signs \(\sigma_j\). With \(u_n=N_{n-1}/N_n=n/(n+m-1)\), set
\[
 \begin{split}
 p(z)&=\sqrt{N_n/J}\sum_j\sigma_j(v_j^*z)^n,\\
 h(z)&=u_n\sqrt{N_n/J}\sum_j\sigma_j(v_j^*z)^{n-1} v_j^* .
 \end{split}                                                       \tag{SIP4}
\]
Here \(h\) is a row. Both uniform norms on the unit ball are bounded by \(C_m\) for **every** choice. Independence of the signs and the uniform marginal distribution of each line representative give
\[
    \mathbb E p(z)\overline{p(w)}=(w^*z)^n,\qquad
                    \mathbb E |h(z)|^2=u_n |z|^{2n-2} .
\]
For the first formula polarize the diagonal identity by comparing coefficients. In particular \(\mathbb E\|M_{p(g)}^* x\|^2=D_n(x)\). Since \(h(z)z=u_n p(z)\),
\[
       \mathbb E\left|\overline{p(z)}z-h(z)^*\right|^2
           = t^{n-1}(t^2-2u_n t+u_n)\le a_n,\qquad t=|z|^2\le1 . \tag{SIP5}
\]
At \(n=1\) use convexity and \(u_1\le1/2\). For \(n\ge2\) the derivative has the sign of \((n+1)t^2-2n u_n t+(n-1)u_n\), nonnegative since \(n^2(1-u_n)\ge1\). The maximum at one is \(1-u_n\).

## 3. Phase averaging on the chosen rows

For all the random rows \(h(g)\), (SAP1) in its descent form gives
\[
      \lambda(F-\lambda\bar t h(g))\ge\lambda(1-C_m b r),
                           \qquad |t|=r\le r_0 .
\]
Indeed the drop \(v\lambda\) for \(v\le1/2\) requires displacement at least \(c' v\lambda/b\) as in R199 §1. Larger drops are excluded by the same comparison. The bound on \(h\) from (SIP4) is independent of \(n\). Write \(J_h=M_{h(g)}^*\), \(y=M_{p(g)}^*x\). Test the adjoint bound on \(x+t y\) and integrate in the phase, exactly as in [R200 (PAA2)](2026-12-26-phase-averaging-the-perturbed-adjoint.md). This gives
\[
       1+d+r^2\|T y-J_h x\|^2+r^4\|J_h y\|^2
                         \ge(1-C_m b r)^2(1+r^2\|y\|^2).
\]
The final term on the left is at most \(C_m r^4\|y\|^2\). It can be absorbed after moving terms and dividing by \(r^2\), with the loss in (SIP1).

To estimate the middle term use the normal dilation \(N\) of \(M\). This is multiplication on the whole second norm space, or the joint unitary extension of [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md) for a finite commuting pair. In either case \(M_a=P_X N_a|_X\) for each algebra function \(a\), with the same assertion for arrays. In the larger space
\[
       \|Tx-N_g x\|^2
        \le 1+d+1-2\Re\langle Tx,M_g x\rangle=d+2(1-c).
\]
The last pairing uses \(M_F M_g=c\lambda I\). Since the analytic adjoints commute,
\[
 T y-J_h x=P_{X^m}\left[
    N_{p(g)}^*(Tx-N_g x)
        +(N_{p(g)}^*N_g-N_{h(g)}^*)x\right] .
\]
Scalar operators here are amplified on the column as needed. For the first term the expected squared norm is at most \(d+2(1-c)\) by \(\mathbb E|p(z)|^2\le1\) and the joint spectral theorem. For the second it is at most \(a_n\) by (SIP5). Take the triangle inequality in the probability second norm. Averaging the previous phase bound now proves (SIP1), and a small fixed \(r\) gives (SIP2). There was no requirement that the representation itself be normal.


## 4. Exact laws, translates and added generators

For fixed \(F,\nu\) as in (SIP3), \(T1=g_\nu,\ |g_\nu|=1\) almost everywhere by the exact norming identities used in R199 §2. As \(c\uparrow1\) through the allowed columns, \(\|g-g_\nu\|_2^2\le2(1-c)\) by pairing with \(T1\). For any fixed \(n\), the tensor powers differ in second norm by at most \(n\sqrt{2(1-c)}\), by telescoping contractions. Apply (SIP1) with \(d=0\) and take this limit. Invert the coefficient, which is at least \(1/2\) after decreasing \(r_0\) and discarding an initial segment. This proves (SIP3). All \(n\) are allowed at each retained row. No rate of convergence of the algebra approximation uniform in \(n\) was used.

Write \(S_n(g)\) for the algebra row with entries \(\sqrt{\binom n\alpha}g^\alpha\), so \(|S_n(g)|=|g|^n\). If \(Q_d\) projects onto the squared spectral interval \([\lambda^2,(1+d)\lambda^2]\) of \(M_F M_F^*\), (SIP2) gives
\[
 \|M_{S_n(g)}^*Q_d\|\le C_m(1/n+b+d+1-c)^{1/2}.
\]
For any algebra row \(a\) of norm at most one we have the same bound on the composite with \(M_a^*\) inserted after the projection, by commutation and amplification. This controls the collective norm on all the translates with no division by the norm of a translate. It need not be a relative estimate on their span.

Finally append \(t S_n(g) V\) to \(F\) for any rectangular algebra contraction \(V\) of matching size and \(t\ge0\). The reciprocal inverse cost of this new row satisfies
\[
 \lambda\ \le\ \lambda\big((F,t S_n(g)V)\big)\
    \le\big[\lambda^2+C_m t^2(1/n+b+1-c)\big]^{1/2}.              \tag{SIP6}
\]
Use the original inverse with zero additional entries for the first inequality. For the second apply the adjoint of the new row at \(1\) on any original exact norming law. No changes to the descent sequence, nor any norming hypotheses on the enlarged row, are required. This includes a single added generator and arbitrary finite output length. For \(1/n,1-c\le b\) and \(t=\lambda/\sqrt b\) the two costs are comparable. Dividing the new row by \(\sqrt{1+t^2}\) gives the closed upper bound one and still leaves the closed gap \(\delta-o(1)\). This scale \(t\) is much larger than \(\lambda\) but still tends to zero.

## 5. Limits of the calculation

The upper bound (SIP5) is attained at every unit input by this ensemble. At \(n=1\), \(d=0\) it recovers the dimension-only part of the bound in (SAP4). The monotonicity \(D_{n+1}\le D_n\) (apply the contractive row of \(g_i\)'s to each adjoint translate) goes in the direction that does not permit passing back from large degree to small degree. A next test is whether the analytic identity \(Fg=c\lambda\) gives a better reverse comparison on these rows, or whether fixed-degree projections can instead be bounded by testing exterior products as in R200. Direct multiplication of the identity by a lower power costs \(1/(c\lambda)\) per degree and does not achieve this. The results above give no contradiction to hypothetical failure.
