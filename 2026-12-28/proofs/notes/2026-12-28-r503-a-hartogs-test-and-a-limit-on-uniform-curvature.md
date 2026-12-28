# R503. A Hartogs test and a limit on uniform curvature

28 December 2026. Endpoint. These are two necessary cautions in constructing R501 (PE1). The first fixes even the value of the disk row at zero. The second uses moving evaluations and analytic curves in the finite jet dual. Neither excludes the required plurisubharmonic functions.

## 1. Odd or almost odd dependence

Use length two, \(a=1/32,\ b=1,\ D=1\). In R501 restrict to
\[
     f_{u,v}(w)=(r+u w,v w),\quad r=1/4,\qquad
     |u|,|v|<1/2,\quad
           (\,|u|<1/8\ \text{or}\ |v|>1/4\,).                 \tag{HT1}
\]
These rows belong to \(\Omega_D\). The first component stays above \(1/8\) in modulus if \(|u|<1/8\) or \(|w|\le1/4\). In the other case the second has modulus \(>1/16\). The upper bound follows from \(9/16+1/4<1\).

If a potential as in (PE1) is odd in the jet variable on (HT1), then
\[
                            C\ge4\,2^{N-1}.                     \tag{HT2}
\]
In fact its negative is also plurisubharmonic by changing the sign of that variable. It is pluriharmonic, and positive homogeneity and smoothness at zero give
\[
                  U(f,\xi)=\Re\xi(J(f))
\]
for a column jet \(J\) with norm at most \(C\) in the quotient of R502. The jet coefficients are holomorphic in the parameters by the mixed derivative equations \(\bar\partial_{u,v}\partial_\xi U=0\). The translation rule forces \(fJ=1\bmod w^N\). At \(v=0,\ |u|<1/8\), the coefficient of order \(N-1\) in \(J_1\) must equal \(r^{-1}(-u/r)^{N-1}\). Average the same coefficient in \(v\) on \(|v|=3/8\). This gives a holomorphic function of \(|u|<1/2\), bounded by \(C\) since each individual coefficient is bounded by the quotient norm. It agrees with that polynomial on the small disk by the mean identity, hence on the entire disk. Taking radii up to \(1/2\) proves (HT2). This uses one explicit Cauchy average and requires no assertion about the global extension domain.

There is also an obstruction to asymptotic oddness at fixed \(C\). Take \(N_0\) with \(4\,2^{N_0-1}>C\). No sequence at \(N\ge N_0\) can have
\[
   U(f,\xi)+U(f,-\xi)\longrightarrow0
\]
locally uniformly on (HT1) times the **fixed** \(E_{N_0}^2\). The restriction to \(E_{N_0}^2\) preserves the norm, homogeneity and translation rule because multiplication of the row into a functional of order below \(N_0\) only uses those orders. Take a subsequential distributional limit on that finite-dimensional open set using \(|U(f,\xi)|\le C\|\xi\|\) and local weak-star compactness. Its complex Hessian and the complex Hessian of its negative are positive semidefinite distributions. Thus the complex Hessian vanishes, so by harmonic regularity the limit is smooth and pluriharmonic. Homogeneity and the fixed translations pass to distributions by smooth changes of variables (the translation is triangular with determinant one). The bound holds everywhere by continuity. This would give (HT2) at \(N_0\), a contradiction. A construction cannot generally use a bounded holomorphic choice of the disk inverse after anchoring \(f(0)\).

## 2. The jet dual has long analytic curves

For each \(N\), use the scalar dual norm of R501. Suppose \(R_N\) is real \(C^2\) on \(1/2<\|\eta\|<2\), bounded in absolute value by \(C\) there, and with complex Hessian
\[
        \partial\bar\partial R_N(\eta)[v,\bar v]
                               \ge c_N\|v\|^2,\qquad c_N\ge0 .  \tag{HT3}
\]
Then \(c_N\le C' C/\log N\) for all sufficiently large \(N\), with an absolute \(C'\).

Indeed on \(|z|\le r_N=1-N^{-1/2}\) take the polynomial curve
\[
        e_N(z)(p)=\sum_{k=0}^{N-1}z^k\widehat p(k),\quad p\in B .
\]
The errors compared with evaluation and its derivative are at most \(\sum_{k\ge N}r_N^k\) and \(\sum_{k\ge N} k r_N^{k-1}\), both tending to zero. Evaluation has norm one. Testing the derivative on the disk automorphism taking \(z\) to zero gives derivative norm at least \(1/(1-|z|^2)\). Consequently the curve is in the displayed annulus and \(\|e_N'(z)\|\ge 1/(2(1-|z|^2))\) there. The circular mean of \(R_N\circ e_N\) at radius \(r_N\) minus the center value is at most \(2C\). By Green's formula and (HT3) it is at least
\[
          \frac{c_N}4\int_{|z|<r_N}
             \frac{\log(r_N^2/|z|^2)}{(1-|z|^2)^2}\,\frac{dA(z)}{\pi}
                       =\frac{c_N}4\log\frac1{1-r_N^2}.
\]
The identity follows by differentiating \(-\log(1-|z|^2)\). This proves the assertion.

For example on the constant row \((r,0)\), the direction of the second jet component is unaffected by the translation rule. A smooth bounded term there cannot supply uniform quadratic curvature in every such direction. This test concerns strong positive curvature, not merely nonnegativity. Moving evaluation has large derivative norm while the scalar disk corona theorem already controls any analytic substitution for the second variable. It is worth isolating which more general linear observations require new estimates.
