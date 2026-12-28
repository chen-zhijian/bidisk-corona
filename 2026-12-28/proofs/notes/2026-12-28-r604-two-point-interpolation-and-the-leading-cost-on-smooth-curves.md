# R604. Two-point interpolation and the leading cost on smooth curves

28 December 2026. Endpoint. Use R603 (BV1)–(BV3). This identifies its limiting cost in the one-variable spaces of R079 (SA2), with the exact Hilbert norm, and gives a first-norm test at all lengths extending the pair test R080. It does not establish (SA6).

## 1. Exact norm and the worst leading coefficient

Use normalized product Haar and let \(Z,W\) be the bounded functions analytic in the named boundary coordinate only (no restriction in the other). Vectors and forms use Euclidean norms. At \(0<a<1\), take \(U\in Z^m,\ V\in W^m,\ FU=FV=1\). Then
\[
 L_a(F)=\inf_{U,V}
 \left\|\begin{pmatrix}U&0\\
       (1-a^2)^{1/2}(V-U)/a &V
           \end{pmatrix}\right\|_{L^\infty(\mathcal L(\mathbb C^2,\mathbb C^{2m}))}.
                                                                    \tag{TP1}
\]
Indeed, on almost every fiber the compression of multiplication by \(H(x)\) to the span of \(1,x(1-a^2)^{1/2}/(1-ax)\) in disk Hardy space, with that same compression in every output, has the indicated matrix. Use the Taylor coefficients, or the evaluations at zero and \(a\). This gives necessity with \(U=H(0),V=H(a)\).

For sufficiency take \(K\) strictly larger than the displayed norm. Put \(C=F^*/|F|^2,\ R=(K^2-|C|^2)^{1/2}\) pointwise, then put \(u=(U-C)/R,\ v=(V-C)/R\). These are in \(\ker F\). The constant part \(C\) is orthogonal to both kernel columns, so the matrix for \(u,v\) has norm strictly below one. The determinant of identity minus its Gram matrix is
\[
 (1-|u|^2)(1-|v|^2)
       -\frac{1-a^2}{a^2}\big(|1-\langle v,u\rangle|^2
                                    -(1-|u|^2)(1-|v|^2)\big)>0 .
\]
For the ball involution \(\phi_u(y)=(u-P_u y-\sqrt{1-|u|^2}(I-P_u)y)/(1-\langle y,u\rangle)\), \(P_u\) the orthogonal projection onto the line of \(u\) (zero at zero), use inner product linear in the first entry. Direct decomposition in the line and its perpendicular gives \(\phi_u^2=I\) and
\(1-|\phi_u(v)|^2=(1-|u|^2)(1-|v|^2)/|1-\langle v,u\rangle|^2\). Hence \(|\phi_u(v)|<a\). The column
\[
             H(x)=C+R\phi_u\big((x/a)\phi_u(v)\big)
\]
is measurable in the boundary pair, analytic in \(x\), satisfies \(FH=1\), interpolates the columns and has norm at most \(K\). This includes the zero-dimensional kernel. Let \(K\) decrease, proving (TP1).

At fixed length and gap define
\[
 D_K=\sup_F\inf_{\|U\|,\|V\|\le K}\|U-V\|,\qquad
 D_*=\lim_{K\to\infty} D_K,                                    \tag{TP2}
\]
always imposing the same one-sided conditions and exact equations. The separate disk theorem gives feasible columns at some common \(K_0\), for instance by a partition of unity of frozen solutions with small pairing correction. Then
\[
 \boxed{\displaystyle\lim_{a\downarrow0}a\sup_F L_a(F)=D_*.}      \tag{TP3}
\]
For the upper bound use \(aK+\sqrt{1-a^2}D_K\) for any fixed \(K\ge K_0\), then increase \(K\). For the lower bound use the lower left entry, and the finite uniform budget \(\sup_F L_a(F)+1\) at each fixed \(a\). In particular \(D_*=0\) is exactly R079 (SA6). The full assertion requires a bounded **unscaled** cost. In using (BV3), the limit over \(p\) at fixed parent precedes the supremum over parents.

## 2. First-norm test, without a pair restriction

Use bilinear pairing between columns and rows, and similarly on exterior powers. Write \(Z_1^+\), \(W_1^+\) for first-norm fields with strictly positive frequencies in the named variable, with the value space determined by context. Fix any choices \(U_0,V_0\) as in §1 with norms \(\le K_0\). For \(\Phi\) a first-norm row put
\[
          \xi=F\wedge\Phi,\qquad
 E_F(\Phi)=\operatorname{dist}_1(\xi,Z_1^+)
                      +\operatorname{dist}_1(\xi,W_1^+).
\]
The exact test is
\[
 D_*=\lim_{\epsilon\downarrow0}\ 
   \sup_{F,\ \|\Phi\|_1\le1,\ E_F(\Phi)\le\epsilon}
                  \left|\int\Phi(U_0-V_0)\right|.              \tag{TP4}
\]
We can require \(\Phi F^*=0\) pointwise. Indeed remove the orthogonal projection onto \(F\), lowering the norm without changing the test or \(\xi\).

To verify the identity use \(d=\iota_F\). Any other one-sided inverse in \(Z\) is \(U_0+dP\) with \(P\in Z\) a bivector, and a change from \(U_0\) to \(U\) uses \(P=U_0\wedge U\) of norm at most \(K_0\|U\|\). The same holds in \(W\). Thus the limit defining \(D_*\) is unchanged by using the two bivector budgets \(K\) in place of the two inverse budgets. At each such budget separate the difference from the sum of the two images of the bivector balls plus an error ball by first-norm tests, as in R080 (PF3). All three balls have weak-star compact images. Since \(\Phi dP=(F\wedge\Phi)P\), the penalty in the supremum is exactly \(K E_F(\Phi)\). The preannihilator formulas follow on Fourier coefficients by bounded Fejér approximation. Taking \(K\to\infty\) gives (TP4). In detail the penalized bound dominates the small-\(\epsilon\) limit for each fixed \(K\). Conversely nearly maximizing tests have \(E_F(\Phi)\le(2K_0+1)/K\).

## 3. Consequences of positive leading cost

Suppose \(D_*>0\) and take norm-one, pointwise orthogonal tests in (TP4) with the integral tending to \(D_*\) in phase, \(E_F(\Phi)\to0\). Use budgets \(K\to\infty\) sufficiently slowly that \(K E_F(\Phi)\to0\), and choose \(T=U-V\) with inverse budgets \(K\) and \(\|T\|_\infty\le D_*+o(1)\). Then \(\int\Phi T\to D_*\). With \(\mu=|\Phi|dm_2\),
\[
 \int\left|T-D_*\Phi^*/|\Phi|\right|^2d\mu=o(1),\qquad
 \sup_{\|G\|_\infty\le1,\ G\in A^m}
                    \left|\int FG\,d\mu\right|=o(1).            \tag{TP5}
\]
The first estimate follows by expanding the square. For the second use \((FG)\Phi T=\xi(G\wedge T)\) since \(FT=0\). Split \(T=U-V\) and use the two distances of \(\xi\), at cost at most \(K E_F(\Phi)\). The same argument gives the estimate with \(FG\) replaced by \(z^{-n}FG\) whenever the first distance is taken to \(z^n Z_1^+\) and its product with \(K\) still tends to zero. In the other distance the additional \(z\) factor costs nothing.

This condition concerns bounded analytic tests. It gives neither a relative estimate on each fiber nor a zero upper bound on \(D_*\). A useful next test is whether the exact algebraic constraint \(F\wedge\xi=0\), the two approximate frequency constraints and the pointwise orthogonality can force smaller pairing against \(U_0-V_0\). At length two the exterior constraint is vacuous, and the sine sums in R080 §3 show why an argument using just a missing quadrant is insufficient.
