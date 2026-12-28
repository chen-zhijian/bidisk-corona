# R451. The fixed rescaling and radial inverse costs

28 December 2026, endpoint. Working proof for the particular \(\Psi\) in [A087 §23](../../output/pdf/bidisk-corona-2026-12-24/notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.tex). The upper estimate separates tangential approach to the singular point from a radial inverse of the original row. It uses the disk-pencil argument with the derivative of the actual row. It still allows growth.

## 1. Quantities and result

Let \(R\) be a fixed bounded holomorphic row of finite length \(m\), \(0<\delta\le |R|\le1\) throughout the **open** bidisk. Put \(p=zw,\ s=(1+p)/(1-p),\ h^a=\exp(-as)\) and \(h=h^1\). For integers \(j\ge0\) set \(t_j=2^{-j^2},\ c_j=\sqrt{t_jt_{j+1}}\). Let \(A_j\) apply \((x+\rho_j)/(1+\rho_j x)\) to both coordinates, \(\rho_j=(1-t_j)/(1+t_j)\). Use exactly
\[
 u_j=(1+c_js)^{-1}-(1+c_{j-1}s)^{-1},\qquad
 \Psi=\sum_{j\ge1}u_j^2 A_j^{-1},\qquad F=R\circ\Psi .
\]
Write \(M(R)\) for the infimum of the bounded holomorphic inverse norm, possibly infinite, and \(M_r=M(R(r\cdot))\). Write \(M_a^{\rm joint}\) for the infimum of \(\|(G,H)\|_\infty\) subject to \(FG+hH=h^a\), and \(M_a^0\) for the cost with \(H=0\). All pointwise vector norms are Euclidean.

Set \(n=\sqrt{\log_2(1/a)}\). For each fixed \(0<\epsilon<1/2\), put
\[
 r_-=1-2^{-(1/2-\epsilon)n},\qquad
 r_+=1-2^{-(2+\epsilon)n}.
\]
Uniformly for these rows as \(a\downarrow0\),
\[
 (1-o(1))M_{r_-}\ \le\ M_a^{\rm joint}\ \le\ M_a^0
                  \ \le\ (1+o(1))\sqrt{M_{r_+}^2+C^2}.         \tag{RC1}
\]
The constant \(C\) depends only on \(m,\delta\). In particular for each available exponent \(\gamma>0\) of [R359 (LRC1)](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md),
\[
              M_a^0\le C_\gamma(1+\log(1/a))^{\gamma/2}
                       \qquad(0<a\le1).                        \tag{RC2}
\]
Some \(\gamma<1\) is available unconditionally for fixed length and gap by the power transfer in the project. Compare [A093 (2), (17)](../../output/pdf/bidisk-corona-2026-12-24/notes/093-resolvent-averages-and-pure-power-corona-estimates.tex): that result covers the larger class \(|F|^2+|h|^2\ge\delta^2\), is length independent and permits a bounded \(H\). The conclusions here use the special composition and the full gap on \(R\).

For the radial bound used in (RC2), apply (LRC1) with initial power zero and final power \(D\), first to \(R(\varrho\cdot)\), then take normal limits as \(\varrho\uparrow1\) at fixed \(D\). Dilate the resulting equation to radius \(r\). The residual norm is at most \(C r^D\le1/2\) for \(D=\lceil C'/(1-r)\rceil\) with sufficiently large fixed \(C'\). Scalar correction gives
\[
                  M_r\le C_\gamma(1+\log(1/(1-r)))^\gamma .     \tag{RC3}
\]
For the little-oh factors in (RC1) the logarithmic bound alone suffices, from the direct doubling proof of [R276 §2](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md).

## 2. Bounds for the rescaling in the half-plane

Write \(S=1+|s|\), \(v=\sqrt{\log_2 S}\), and \(t=(s-1)/(s+1)\). We will also evaluate \(\Psi\) at commuting matrix pencils \(X(t),Y(t)\) which are contractions with \(XY=tI\) and have derivatives in \(t\) of norm at most one. The estimates for radial depth apply pointwise to scalars with product \(t\) as well. Denote the two resulting coordinates by \(\Psi_i\). Then
\[
       \|\Psi_i\|\le1-c\,2^{-2v},\qquad
       \|\partial_s\Psi_i\|\le C S^{-1} 2^{C v}
                  \quad\text{for the pencils}.                  \tag{RC4}
\]
Here \(\partial_s\) differentiates the entire composition.

In fact \(\Re(1/u_j)\ge(c_{j-1}+c_j)/(c_{j-1}-c_j)\) from the explicit quotient. Thus
\[
 \sum_j |u_j|^2\le \sum_j\Re u_j\le1,\qquad
        \Re u_j-|u_j|^2\ge 2\cdot 2^{-2j}|u_j|^2 .
\]
The ratio used here is \(c_j/c_{j-1}=2^{-2j}\). Let \(J\ge1\) be the least index with \(S c_J\le1/8\), so \(J\le v+C\). The tail of the real-part sum after \(J\) is \(1-\Re(1+c_Js)^{-1}\le1/8\). Either the squared sum is at most \(1/2\), or the first \(J\) terms carry at least \(3/8\). This proves the depth estimate because disk automorphisms applied to contractions are contractions.

For the derivative, \(|s u_j'|\le3|u_j|\), and for \(|s|\le1\) summation of the differentiated rational functions is bounded directly. Differentiating the Möbius transform of a contraction costs at most \(1/t_j\) times the norm of its derivative, using the two resolvents and \(1-\rho_j^2\). Furthermore
\[
       \sum_j |u_j|^2/t_j
       \le t_J^{-1}+ S^2\sum_{j>J} t_{j-1}
       \le C S\,2^{C v}.
\]
For the first term use minimality of \(J\) if \(J>1\) and \(c_{J-1}/t_J=2^{J-1/2}\). For the tail use \(|u_j|\le S c_{j-1}\) and \(t_J/c_J=2^{J+1/2}\). Since \(|t'(s)|\le C S^{-2}\), this proves (RC4), including local normal convergence. It follows that the matrix row
\[
             \mathcal A(t)=R(\Psi_1,\Psi_2)
\quad\text{satisfies}\quad
       \|\partial_s\mathcal A(t(s))\|\le C S^{-1}2^{C v}.        \tag{RC5}
\]
For example differentiate the absolutely convergent Taylor series at the two strict contractions. Each scalar coefficient has modulus at most one. The derivative of a monomial of total degree \(k\) costs at most \(k(1-c 2^{-2v})^{k-1}\) times the larger derivative bound, with \(k+1\) monomials. This works also when the derivatives do not commute with the values. The same bound holds for the Koszul differential of the row, with a fixed dimensional factor.

## 3. A uniformly solvable part

For \(0<a\le1\), choose a fixed sufficiently large absolute \(L\) (increasing it for the constants in (RC5) is harmless) and put
\[
 T=2^{n^2+Ln+L},\qquad
 \theta(t)=\frac{s}{T+s}\exp(-as),\qquad s=(1+t)/(1-t).
\]
We claim
\[
        F G_1=\theta(p),\qquad \|G_1\|_\infty\le C .            \tag{RC6}
\]

Here are details of transfer and the derivative estimate needed for this assertion. Given any two commuting contractions \(S_1,S_2\) in finite dimension with spectra in the disk, take the affine product pencils and isometry \(J\) of A087 (19)–(20). They satisfy the hypotheses of (RC4) and intertwine the coordinate adjoints. On each compact subdisk the radial substitutions \(F(\rho X,\rho Y)\) converge to \(\mathcal A\) as \(\rho\uparrow1\). Indeed the scalar product is \(\rho^2 t\), the sum for each coordinate of the rescaling converges with locally uniform tails, and the two limiting operators are strict contractions by (RC4). Thus the Taylor series for \(R\) can be used there. Radial substitutions are bounded by one by (20), first for polynomials by diagonalization on the boundary and then by uniform approximation. In the limit
\[
               M_{\mathcal A}^*J=J F(S_1,S_2)^*
\]
with external identity factors. Locally uniform convergence with a common bound gives weak operator convergence on the Hardy space, and on the original finite pair one can use holomorphic calculus on two inner circles enclosing both spectra.

On exterior powers form \(\mathcal C=\sum\iota_i\otimes\mathcal A_i\) by contraction, with bottom maps \(\mathcal A,D_2\) in degrees one and two, and set \(K=\mathcal C+\mathcal C^*\). We have \(\mathcal C^2=0,\ \|\mathcal C\|\le1,\ K^2\ge\kappa^2 I\) everywhere with a fixed positive \(\kappa\). To recall the pointwise argument of A087 §§15–17, solve on each fiber \(zw=\rho^2t\) with a uniform bound, by the disk corona theorem on the covering strip and periodic averaging. At zero join the axis inverses by a kernel correction. The annulus extension in §15 has an absolute bound, splitting the Laurent series between the coordinates and, for \(|\rho^2 t|>1/2\), taking out the central de la Vallée Poussin sum of order \(\lceil(1-|\rho^2t|)^{-1}\rceil\) by a power of \(zw/(\rho^2t)\) first. Substitution at \((\rho X,\rho Y)\) preserves the equation since the error is divisible by \(zw-\rho^2t\). Exterior multiplication by this extended inverse gives a contracting homotopy of norm \(\le1/\kappa\), with the operator norm bound again from (20) by interior approximation. A pointwise cluster limit gives the homotopy for \(\mathcal C\). Its range equals its kernel and all nonzero singular values are at least \(\kappa\), giving the assertion on \(K\).

We give the area calculation to specify which derivative is estimated. Put
\[
 a_0=[K^{-1}]_{10},\qquad e=[K^{-1}\bar\partial K^{-1}]_{20}.
\]
Then \(\mathcal A a_0=I,\ D_2 e=\bar\partial a_0,\ \|e\|\le C\|\mathcal C'(t)\|\). Indeed \(P=\mathcal C^*K^{-2}\) satisfies \(\mathcal C P+P\mathcal C=I\), and \(e=P\bar\partial a_0\). For Hardy polynomials \(x,g\) in degree zero, set \(y=M_{\mathcal A}^*x\) and \(v=D_2^*y\) on the boundary. This last vector has strictly negative frequencies since \(\mathcal A D_2=0\). For any such vector use \(v^\#(t)=\sum_{k\ge1}\widehat v(-k)\bar t^{k-1}\). With area divided by \(\pi\) and the inner product linear in its first variable,
\[
 \langle\theta g,x\rangle
     =\langle a_0\theta g,y\rangle
                   -\int_{\mathbb D}\langle e\theta g,v^\#\rangle\,dA.
                                                               \tag{RC7}
\]
For this special case of A093 (15), replace \(\mathcal A^*x\) by \(y+R_0\) in the boundary pairing. Apply Stokes against \(R_0^\#\) on expanding disks. Its radial boundary value is \(\zeta R_0\), and \(D_2^*R_0^\#=-v^\#\) by anti-analytic extension. Boundedness and a.e. radial limits give boundary convergence. The following estimate also justifies absolute convergence of the resulting area integral.

In the right half-plane write \(s=x_1+i y_1\). After changing variables, one power of \(|t'(s)|=2/|s+1|^2\) goes with \(\mathcal C'\) to form the derivative in \(s\), the other splits between \(g\) and \(v^\#\). The functions \(\sqrt2\,g(t(s))/(s+1)\) and \(\sqrt2\,v^\#(t(s))/(\bar s+1)\) have vertical-line \(L^2\) norms bounded by \(C\|g\|_2,C\|y\|_2\), respectively, by the Hardy isometry and its conjugate. Now (RC5) gives
\[
 \sup_{y_1}|\theta(t(s))|\|\partial_s\mathcal C(t(s))\|
      \le C e^{-a x_1} T^{-1} 2^{C\sqrt{\log_2(1+T)}} .
\]
For \(|s|\le T\) use \(|s/(T+s)|\le |s|/T\). Beyond \(T\) the majorant in (RC5) is eventually decreasing. The integral in \(x_1>0\) is bounded independently of \(a\), since
\(2^{C\sqrt{\log_2(1+T)}}/(aT)\) is bounded for sufficiently large \(L\). Cauchy–Schwarz on the lines and (RC7) prove
\[
         \|M_\theta^*x\|_2\le C\|M_{\mathcal A}^*x\|_2 .
\]
The calculation works also in length one with \(D_2=e=0\).

By the intertwining, the corresponding inequality holds on the finite pair, with \(\theta(S_1S_2)\) and \(F(S_1,S_2)\). The finite interpolation argument of A087 §19 now gives (RC6). Explicitly, on finite lists of nodes the matrix \(C^2 F_i F_j^*-\theta_i\bar\theta_j\), where \(\theta_i=\theta(z_i w_i)\), is positive after entrywise multiplication by every positive Gram matrix \(G\) with both \(((1-z_i\bar z_j)G_{ij})\) and \(((1-w_i\bar w_j)G_{ij})\) positive. This follows by using the node adjoints on Gram vectors. Separation gives the sum of the two coordinate defect kernels times positive matrices, since the cone is closed by diagonal bounds. The associated Gram isometry and its contractive transfer function as in §19 give a column of norm at most one for \(CF\) on the list. Exhaust a dense sequence and take normal limits.

## 4. Assembly and the reverse test

Set \(Y_0=2^n T,\ r=r_+\), and take \(R(r\cdot)G_r=1,\ \|G_r\|_\infty\le M_r+2^{-n}\). Use
\[
      G=\frac{Y_0}{Y_0+s}h^a G_r(\Psi)
                  +\frac{T+s}{Y_0+s}G_1 .
\]
Then \(FG=h^a(1+E)\), where
\[
 E=\frac{Y_0}{Y_0+s}\big(R(\Psi)-R(r\Psi)\big)G_r(\Psi).
\]
By Cauchy on the radial segment using (RC4),
\[
 \|E\|_\infty
   \le C(M_r+1)(1-r)2^{2\sqrt{\log_2(1+Y_0)}}=o(1).
\]
Indeed use \(\min(1,Y_0/|s|)\) and the same monotonicity argument as above, then (RC3) and \(\sqrt{\log_2(1+Y_0)}=n+O_L(1)\). Since \(|Y_0/(Y_0+s)|^2+|s/(Y_0+s)|^2\le1\), the triangle inequality and two-dimensional Cauchy–Schwarz bound the column norm by
\(\sqrt{(M_r+2^{-n})^2+C^2}+C2^{-n}\). Divide by \(1+E\). This gives the upper estimate. For \(a\) bounded away from zero extend the resulting bound by multiplying by \(h^{a-a_0}\) for a fixed smaller \(a_0>0\). This proves (RC2).

To test the other direction, let \(j=\lfloor n\rfloor-2,\ d=1-r_-\), and work on the bidisk of radius \(r_-\) as \(a\downarrow0\). Write \(Z=(1-z)/(1+z)\) and \(W=(1-w)/(1+w)\). Then
\[
       (1/s)\circ A_j=t_j\,\frac{Z+W}{1+t_j^2 ZW}.
\]
Each of \(Z,W\) has real part at least \(d/2\) and modulus at most \(2/d\). Thus \(|s\circ A_j|\le C/(t_j d)\) and \(\Re(s\circ A_j)\ge c d^3/t_j\), the tiny denominator correction being uniform. Consequently \(h^a\circ A_j=1+o(1)\), while \(h\circ A_j\) tends to zero faster than every inverse power of \(n\). Also
\[
 |1-u_j\circ A_j|
 \le C\big(c_j/(t_j d)+t_j/(d c_{j-1})\big)
 \le C2^{-j}/d .
\]
Since the other squared weights have absolute sum at most \(1-|u_j|^2\), the displacement of \(\Psi\circ A_j\) from the identity is at most \(C2^{-j}/d\). This is \(o(d)\), so the change in the original row is at most \(C2^{-j}/d^2\) by Cauchy. All three errors (in the right side, in the fixed generator and in the original row) are \(o((1+n)^{-1})\).

Take a joint column within \(2^{-n}\) of the infimum. Its norm is \(O(1+n)\) by the upper bound and the logarithmic radial estimate. Compose the equation with \(A_j(r_-\cdot)\) and discard the fixed-generator term. The remaining column paired with \(R(r_-\cdot)\) gives \(1+o(1)\) uniformly, so scalar correction proves the lower estimate of (RC1), since \(M_{r_-}\ge1\).

## 5. Limit, tests and remaining issue

For each fixed \(R\), both costs increase as \(a\downarrow0\) by scalar multiplication. Their limits equal \(M((F,h))\) and \(M(F)\), respectively, by normal families in fixed dimension. Both are \(M(R)\) by (RC1) on the lower side (\(M_r\uparrow M(R)\) again by normal families) and composition on the upper side. In (RC1) the square-root expression alone would not give equality. Uniform inversion in the original closed class gives uniform bounds for all these costs by dilation of \(R\), normal families and composition. Conversely any common bound along sequences tending to zero for the joint costs for all these \(R\), even with sequences depending on \(R\), gives the original uniform bound. For continuous data dilate the limiting bounded holomorphic inverse to get algebra columns and correct the scalar pairing by uniform continuity. A bound just for one \(R\) yields the conclusion for that row.

For a constant row of length-norm \(d_0\), \(M_a^0=1/d_0\) by testing \(s\to0\), and the limit of the joint cost is \(1/d_0\). The vanishing of the area contribution for this example cannot be used to discard the boundary term in (RC7). A second check is the lower test above. A uniform estimate for the whole right side using just the tail argument would itself imply bounded radial inverses arbitrarily close to the boundary. Indeed taking \(T\) of constant order in (RC6) fails the integrability estimate uniformly in \(a\). The unbounded part of our upper bound is confined to the radial inversion in §4. It is still unbounded as an estimate, so there is no Theorem D conclusion from (RC2). A next test is whether the absolute derivative argument can be replaced on the omitted scales by signed cancellation in (RC7) using the two product pencils.
