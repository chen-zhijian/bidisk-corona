# R455. The two inverse factors after fixed rescaling

28 December 2026, endpoint. Working proof extending [R454](2026-12-28-r454-positive-regularization-of-either-factor-breaks-the-signed-bound.md) to the one row and weights of [R453](2026-12-28-r453-a-fixed-rescaled-pair-with-growing-signed-tests.md). The point of the argument is to transfer a **nonholomorphic** multiplier in the area integral. The primitive used in R453 cannot be applied directly.

## 1. Quantifiers

Put \(c=2/\sqrt{10},\ u=1/\sqrt{10},\ \chi(z)=\exp(-(1-z)/(1+z))\). For
\[
 R_*=(c+u\chi(z),\chi(w)(c-u\chi(z))),\quad
 F=R_*\circ\Psi,\qquad \theta_a(t)=\exp(-a(1+t)/(1-t))
\]
use exactly A087 §23 and [R451](2026-12-28-r451-the-fixed-rescaling-and-radial-inverse-costs.md). The gap is at least \(c-u\), the norm at most one and the first entry has a bounded inverse. On any finite affine product pencil \(X=W(I-P+tP),\ Y=(P+t(I-P))W^*\) with \(W\) unitary and \(P\) an orthogonal projection, take \(\mathcal A=(f,b)=F(X,Y),\ D=(-b,f)^{\mathsf T}\) by radial substitution. Use (PR1)
\[
 Q_\rho=(ff^*+bb^*+\rho I)^{-1},\quad W_\sigma=(f^*f+b^*b+\sigma I)^{-1},
 \quad L=b'f-f'b,\quad v=D^*M_{\mathcal A}^*x.
\]
For each fixed \(\rho,\sigma\ge0,\ a>0\) put
\[
 B_a(\rho,\sigma)=\sup_{X,Y,x,g}
       \left|\int_{\mathbb D}(\theta_a g)^* Q_\rho L W_\sigma v^\#\,dA\right|,
 \qquad v^\#(t)=\sum_{k\ge1}\widehat v(-k)\bar t^{k-1}.
\]
Area is normalized, \(x,g\) are arbitrary unit Hardy polynomial vectors, and the pencil dimension is unrestricted. Then
\[
 \boxed{\quad \sup_{a>0}B_a(0,0)<\infty,\qquad
          \lim_{a\downarrow0} B_a(\rho,\sigma)=\infty
                          \quad(\rho+\sigma>0).\quad}               \tag{FI1}
\]
The first assertion is (RC7) applied to this invertible pair. Each \(B_a\) is finite. In the \(s=(1+t)/(1-t)\) coordinates, (RC5) bounds the symbol derivatives by a bounded function and \(|\theta_a|=e^{-a\Re s}\). The vertical-line Cauchy–Schwarz argument of R451 §3 gives absolute convergence with bound \(C/a\) using \(\|Q_\rho\|,\|W_\sigma\|\le(c-u)^{-2}\). Thus general Hardy inputs are permitted by density.

## 2. Continuity in fixed dimension

Let \(f,b\) be bounded analytic matrices on the disk, with both Gram matrices bounded below by a common positive constant. For analytic \(G\) and anti-analytic \(V\) in their respective \(H^2\) spaces set
\[
   U=G^* Q_\rho L W_\sigma V,\qquad \ell=\log(1/|t|^2).
\]
If \(\int_{\mathbb D}|U|\,dA<\infty\), then
\[
          \int_{\mathbb D} U\,dA
                  =\int_{\mathbb D}\ell\,\bar\partial(\bar t U)\,dA .   \tag{FI2}
\]
The right side is absolutely convergent even without the hypothesis on the left. It is continuous under strong Hardy \(H^2\) convergence of all four inputs \(G,V,f,b\), with uniform bounds and lower Gram bounds for the two symbols, in fixed dimension.

Indeed let \(D_1=\|f'\|_{\rm HS}+\|b'\|_{\rm HS}\). We have
\[
 \|L\|\le C D_1,\quad \bar\partial L=0,\qquad
 \|\bar\partial Q_\rho\|+\|\bar\partial W_\sigma\|\le C D_1 .
\]
For either vector \(Z=G,V\),
\[
        \int \ell D_1^2 |Z|^2\,dA\le C_{\dim}\|Z\|_2^2.
\]
For each scalar symbol entry \(p\) and scalar analytic component \(z_0\) (conjugate the anti-analytic components), use \(p'z_0=(p z_0)'-p z_0'\) and \(\int\ell |q'|^2\,dA=\|q-q(0)\|_2^2\). This last identity follows on monomials. The product rule and Cauchy–Schwarz now give the absolute bound \(C_{\dim}\|G\|_2\|V\|_2\) on the right of (FI2), including the terms with first derivatives of \(G,V\). For strong convergence first take fixed polynomial inputs in those slots. The symbol derivatives converge strongly in \(L^2(\ell\,dA)\) by the same coefficient identity. The other coefficients are uniformly bounded and converge pointwise, so products with up to two derivatives converge in weighted \(L^1\). The bound and polynomial approximation prove continuity in general.

To check (FI2), integrate by parts using \(\bar\partial\ell=-1/\bar t\). The inner circle term tends to zero. The outer term at radius \(r\) has modulus bounded by \(C(1-r)\int_{\mathbb T}|U(r\zeta)|\,dm\) near one. For each fixed bounded analytic scalar \(p\), \((1-r)p'(r\zeta)\to0\) a.e. by nontangential limits and Cauchy on the circle of radius \((1-r)/2\) about \(r\zeta\), subtracting the limit. These scaled derivatives are uniformly bounded. The products of the radial magnitudes of \(G,V\) converge in \(L^1\), so the outer term also tends to zero. In particular no absolute convergence uniform in the rescaling index is needed.

## 3. Exact change of variable and small-\(a\) limit

Write \(t=\omega_\lambda(s)=(1-\lambda s)/(1+\lambda s)\), \(\Re s>0\), and \(J_\lambda(s)=\sqrt{2\lambda}/(1+\lambda s)\). With boundary measure \(dy/(2\pi)\) the Hardy change is composition times \(J_\lambda\), and the positive projections intertwine as in R453 §2. For the strictly negative vector the anti-analytic extension is
\[
          V^H(s)=\overline{J_\lambda(s)}\,v^\#(\omega_\lambda(s)).
\]
Indeed \(\overline J_\lambda t=J_\lambda\) on the boundary and \(v^\#(t)=t v(t)\) there. Thus this extension has boundary value exactly the negative vector obtained from the half-plane row and transformed \(x\). Write \(G^H=J_\lambda G\circ\omega_\lambda\). Since \(t'=-J_\lambda^2\), the signed integral becomes
\[
       -\int_{\Re s>0}(G^H)^*Q_\rho L_s W_\sigma V^H\,
                                   \frac{d\Re s\,d\Im s}{\pi},       \tag{FI3}
\]
where symbols compose and \(L_s=b'_s f-f'_s b\) uses the derivative in \(s\). In particular the sign and the phases are fixed by the two different Hardy changes.

Fix finite matrices \(P=P^*=P^2,\ Q=Q^*\) and \(M\ge1\). For \(\tau=2^{-j^2},\ j=\lfloor\sqrt{\log_2(1/a)}\rfloor-2\), take \(\lambda=M\tau,\ W=\exp(-2iM\tau Q)\). Fix unit \(x^H,g^H\) given by Laplace transforms with smooth compactly supported densities inside \((0,\infty)\), in the convention \(e^{-rs}\). The weight in \(G^H\) is \(\exp(-a/(\lambda s))\). By the Cayley calculation of R453 §3 the transformed symbols converge locally uniformly to
\[
  f=cI+u e^{-M(iQ+sP)},\qquad
  b=c e^{-M(-iQ+s(I-P))}-u e^{-Ms}I.                              \tag{FI4}
\]
Put (FI3) back on the single disk given by \(\omega_1\). There is no extra sign after the two changes. The transformed symbol rows are contractive and the limiting row is coisometric a.e. on the boundary since the exponentials there are commuting unitaries with scalar product. Thus the symbols converge strongly in disk \(H^2\) entrywise. In fact their weak convergence follows by Taylor coefficients, and the squared sum of the boundary entry norms is at most the dimension, which is attained in the limit. Uniform multiplier bounds imply strong convergence on each boundary \(L^2\) vector also for the adjoint matrices. Hence the Hardy projection defining \(M_{\mathcal A}^* x\) and the multiplication defining \(v\) give strong convergence of the second test vector. The weighted first vector converges strongly since \(a/\lambda\to0\) and the scalar weights are contractions tending to one a.e.

All Gram bounds persist by the first-entry inverse. The limiting (FI3) is absolutely integrable. In (FI4) the derivative has norm at most \(CM\) by the exponential integral with one inserted projection, while \(\|g^H(x_1+i\cdot)\|_2\le e^{-\epsilon x_1}\) for some \(\epsilon>0\) by the support convention, and the vertical norm of \(V^H\) is bounded. Therefore (FI2) proves that the actual limit of these tests is (FI3) for (FI4) with weight one. In particular \(\liminf_{a\downarrow0}B_a\) dominates the absolute value of every such test.

## 4. Realizing arbitrary polynomial product tests

For clarity, the realization in R453 §4 applies to any finite product pencils \(X_0=U(I-P_0+tP_0),\ Y_0=(P_0+t(I-P_0))U^*\) and integer \(M\), including the transposed power examples of R454. Use translation with boundary twist \(U^*\) on \(L^2([0,1],E_0)\) there, with the multiplication projection \(P_0\). The two time-one evolutions are multiplication by
\[
 J_\theta=e^{-\theta s P_0}U e^{-(1-\theta)sP_0},
                      \qquad e^{-s}J_\theta^{-1}.
\]
Approximate the generator by the finite Fourier truncations on the spaces enlarged by their \(P\)-images as in R453. The approximating projections are genuine projections. The exponentials, their adjoints and derivatives converge strongly for each \(s\) by the bounded-potential expansion in that proof. Both inverse factors converge strongly by the uniform lower bound and the inverse difference identity. For all these systems \(\|L_s\|\le CM\). The boundary adjoint tests converge in \(L^2\) by strong convergence on fixed vectors, domination and projection. Hence their negative extensions converge on every vertical line in \(L^2\), and the first tests, projected onto the finite spaces, retain the same exponential norm decay up to a bounded normalization factor. At each such line one can now pass to the limit in the products against fixed \(L^2\) vectors by dominated convergence and uniform operator bounds. A common \(CM e^{-\epsilon x_1}\) majorant justifies integration in \(x_1\). This verifies passage in (FI3) **after** taking the small-\(a\) limit in each fixed dimension.

Localize both test vectors in \(0<\theta<\eta\) with factor \(\eta^{-1/2}\). The projections and (FI3) act fiberwise, and the same majorants give the limit as \(\eta\downarrow0\). We obtain (FI3) for
\[
        f=cI+u X_0(e^{-s})^M,\qquad
        b=cY_0(e^{-s})^M-u e^{-Ms}I .
\]
These are precisely the symbols of (PR1) at \(t=e^{-s}\). No dimension bound remains, since the lower limit dominates each fixed finite test before these successive limits.

## 5. Folding the area integral

Choose \(\varphi(s)=\int_0^1 e^{-rs}\phi(r)\,dr\), where \(\phi\) is smooth of compact support in \((0,1)\) with \(L^2\) norm one. Use \(x^H=\varphi(s)x(e^{-s}),\ g^H=\varphi(s)g(e^{-s})\) for the polynomial disk tests. These are unit vectors, and the Hardy projections intertwine on their boundary module by disjoint frequency intervals \((k,k+1)\), \(k\in\mathbb Z\), as in R453 §5. For \(t=e^{-s}\) the negative extension is now
\[
                     V^H(s)=\bar t\varphi(-\bar s)v^\#(t).
\]
Indeed each index \(-k\), \(k\ge1\), extends with exponent \(-(k-r)\bar s\) in this convention. Here \(v\) is a finite negative polynomial. Also \(L_s=-t L_t\). Consequently (FI3) uses the disk integrand times
\[
                 e^{-2x_1}\overline{\varphi(x_1+iy)}
                                    \varphi(-x_1+iy).
\]
At each \(x_1>0\) the last two factors periodized in \(y\) with period \(2\pi\) have sum one. Their nonzero integer Fourier coefficients vanish by the disjoint supports, and their mean after periodization is \(\int_0^1|\phi(r)|^2\,dr=1\) by Plancherel, with exponential weights cancelling. The periodization converges absolutely for fixed \(x_1\) by rapid decay. The previous vertical bound justifies folding. The remaining \(e^{-2x_1}\,dx_1\,dy/\pi\) on one period is exactly normalized disk area. Thus \(\liminf B_a(\rho,\sigma)\) dominates every (PR1) modulus. R454 proves (FI1).

The periodization uses \(\overline{\varphi(x_1+iy)}\varphi(-x_1+iy)\), which would give a different radial factor if replaced by a modulus square. The two unitary changes in §3 and this cancellation check the transfer independently of the primitive proof for the simpler integrand. The result concerns fixed positive additions and unrestricted test vectors. Neither the zero-addition bound for general data nor a lower bound for a divergent corona cost follows. In particular this pair admits a uniform first-entry inverse. The remaining issue for a signed approach is the behavior **with** both exact factors at small adjoint vectors.
