# R516. One analytic inverse with variance control at every center

28 December 2026. Endpoint, pairs. This is a disk version of the scalar increment in R515. We obtain a single choice simultaneously for all second coordinates, with a local estimate at the scale of the variance of the actual row. The scalar component parallel to the kernel has a uniform bound on its mean oscillations. Its values themselves remain uncontrolled near the boundary.

## 1. Result

Let \(F\in A(\mathbb D^2)^{1\times2}\), \(\delta\le |F|\le1\) on the closed bidisk. Use Euclidean norms, normalized circle and area measures. Write \(K\) for a disk inverse bound with slack, and prescribe any disk algebra inverse \(J_0(w)\) of \(F(0,w)\) of norm at most \(K\). Below hold \(w\) fixed and abbreviate \(f(z)=F(z,w)\). Use
\[
 C_f=f^*/|f|^2,\quad D_f=(-f_2,f_1)^{\mathsf T},\quad
 V_f(b)=\int_{\mathbb T}|f(\zeta)-f(b)|^2 P_b(\zeta)\,dm(\zeta),
 \quad \ell_b(z)=\log\left|\frac{1-\bar b z}{z-b}\right|^2 .
\]
There is a column \(g\) analytic in \(z\) with values in the second disk algebra and continuous in \(w\in\overline{\mathbb D}\) with values in \(H^2_z\), satisfying
\[
             Fg=1,\qquad g(0,w)=J_0(w).
\]
Set \(s=\det(C_f,g)\), so \(g=C_f+sD_f\). This \(s\) is a scalar function, unrelated to the notation for the slice threshold. For every \(|w|\le1,\ b\in\mathbb D\),
\[
 \boxed{\quad
 \int_{\mathbb D} (|\partial s|^2+|\bar\partial s|^2)\ell_b\,dA
   +\int_{\mathbb T}|s(\zeta)-s(b)|^2 P_b(\zeta)\,dm(\zeta)
                       \le C_\delta V_f(b).\quad}                \tag{VC1}
\]
The derivatives are in \(z\), the circle values are second norm traces. Constants allow the fixed choice of \(K=K(\delta)\). Consequently
\[
 \int_{\mathbb T}|g(\zeta)-g(b)|^2P_b\,dm
             \le C_\delta(1+|s(b)|^2) V_f(b) .                 \tag{VC2}
\]
Indeed \(C_f\) is Lipschitz in the row on its bounded annulus, and one can write the difference of \(sD_f\) with \(s(b)\) multiplying the difference of the \(D_f\)'s. The right side of (VC2) is bounded by \(C_\delta V_f(0)\) at \(b=0\). When \(f\) is constant, \(g\) stays equal to its prescribed initial value along that disk.

## 2. A uniformly weighted projection

Let \(d\tau(z)=(1-|z|^2)dA(z)\). The orthogonal projection \(P\) onto the analytic functions in \(L^2(\tau)\) has kernel \(2/(1-z\bar u)^3\) by the monomial norms. Put
\[
    d\tau_b=\frac{1-|b|^2}{|1-\bar b z|^2}\,d\tau
     =(1-|\beta_b(z)|^2)dA,\qquad
              \beta_b(z)=(z-b)/(1-\bar b z).
\]
Then
\[
     \|P a\|_{L^2(\tau_b)}\le C\|a\|_{L^2(\tau_b)},\qquad
     \int |v|^2\,d\tau_b\le\int |v|^2\ell_b\,dA
               \le2\int |v|^2\,d\tau_b\quad(v\ \text{analytic}). \tag{VC3}
\]
The first of the two integral comparisons holds for all \(v\). For the last comparison change variables by the disk automorphism, absorbing its analytic Jacobian factor into \(v\). At zero the squared monomial norms are \(1/(j+1)^2\) for the logarithm and \(1/((j+1)(j+2))\) for \(\tau\).

Here is a direct check of the projection bound. Decompose into shells \(E_j\) where \(D_j\le|1-\bar b z|<2D_j,\ D_j=2^j(1-|b|),\ j\ge0\). Then \(\tau(E_j)\le C D_j^3\), since the shell lies within distance \(3D_j\) of the nearest boundary direction of \(b\) and \(1-|z|^2\le4D_j\). At \(b=0\) just use the unweighted estimate. On shells at most two apart use ordinary contraction with the comparable weights. Between \(E_l\) and \(E_j\) three or more apart one has
\[
 |1-z\bar u|\ge|z-u|\ge\big||1-\bar b z|-|1-\bar b u|\big|
                          \ge c\max(D_j,D_l) .
\]
By the kernel, the unweighted block norm is at most \(C(\min(D_j,D_l)/\max(D_j,D_l))^{3/2}\). The weight costs at most \(2D_l/D_j\) from input \(l\) to output \(j\). Thus the block norms are bounded by \(C2^{-|j-l|/2}\), summable on both indices. This proves (VC3) with the same projection at every center.

## 3. The derivative which is analytic in the second coordinate

Choose a continuous \(U\) on the closed bidisk, analytic in \(w\), with \(FU=1,\ |U|\le K\), by a partition of unity in the closed first disk after local division. Let \(J\) be any algebra inverse with \(J(0,w)=J_0(w)\). For that normalization subtract a multiple of \(D_F\) with coefficient depending just on \(w\), using the determinant at zero. For each \(w\) put
\[
    r=\det(C_f,J),\quad t=\det(C_f,U),\quad
    A=-t f'(C_f+U),\qquad B=-\frac{\overline{\det(f,f')}}{|f|^4}.
\]
Although \(A\) need not be analytic in \(w\), we have
\[
 \begin{split}
    &\bar\partial r=B,\qquad
                |A|+|B|\le C_\delta |f'|,\qquad
                |\partial B|\le C_\delta |f'|^2,\\
    &a=\partial r-A=\det(J,\partial J)
                             +\det(J,U) f'(J+U).                \tag{VC4}
 \end{split}
\]
For the first equation differentiate \(C_f\) and use \(fJ=1\). For the second line, \(\partial C_f=-C_f f'C_f\) with the scalar \(f'C_f\) multiplying the column. Since \(J=C_f+rD_f\) and \(f\partial J=-f'J\),
\[
      \partial r=\det(J,\partial J)-r f'(C_f+J).
\]
Use \(t-r=\det(J,U)\) and \(t(C_f+U)-r(C_f+J)=(t-r)(U+J)\). In particular \(a\) is analytic in \(w\), with no derivative of the possibly rough \(U\).

Take the analytic primitive \(H\) in \(z\) with \(H'=Pa,\ H(0,w)=0\). Set
\[
                    g=J-D_f H,\qquad s=r-H .
\]
This gives the exact equation and initial value, and
\[
               \bar\partial s=B,\qquad P\partial s=P A.         \tag{VC5}
\]
For this individual row \(a\in L^2(\tau)\) continuously in \(w\), analytically in its interior. Indeed \(F,J\) are continuous in \(w\) in disk algebra norm and their \(z\)-derivatives are continuous in \(L^2(\tau)\) by (VC3) or directly by monomials. Formula (VC4) uses continuous bounded multipliers in \(z\) analytic in \(w\). The primitive with zero initial value is bounded from analytic \(L^2(\tau)\) to \(H^2\) by the same monomial computation. These facts give the claimed regularity, without using a uniform bound on \(J\).

## 4. Energy at a general center

First suppose \(F,J\) extend in \(z\) to a larger disk at this \(w\). Let \(v\) solve \(\partial\bar\partial v=\partial B\) with zero boundary values. One may take \(v=r-P_{\rm harm}(r|_{\mathbb T})\). The Green formula with \(\ell_b\) gives
\[
 |v(b)|\le C_\delta\int |f'|^2\ell_b\,dA=C_\delta V_f(b),
 \qquad
 \int (|\partial v|^2+|\bar\partial v|^2)\ell_b\,dA
                                                 \le C_\delta V_f(b). \tag{VC6}
\]
For the second inequality use the boundary zero identity on \(|v|^2\), subtract \(2\Re(\bar v\,\partial B)\) inside its Laplacian, and use the uniform bound from the first inequality. The factor for the normalized Laplacian \(\partial\bar\partial\) with the displayed logarithm and normalized area is one.

Now \(h=s-v\) is harmonic, with second norm traces and harmonic extension from them. Its two derivatives satisfy
\[
           \partial h=P(A-\partial v),\qquad
           \bar\partial h=B-\bar\partial v .
\]
Indeed \(\partial h\) is analytic and belongs to \(L^2(\tau)\), so use (VC5). Equations (VC3), (VC4), (VC6) control the full energy of \(h\) with \(\ell_b\) by \(C_\delta V_f(b)\). For the harmonic function that energy is exactly \(\int|h(\zeta)-h(b)|^2P_b\,dm\), by Green or by the harmonic Fourier series after an automorphism. Add back \(v\), using \(v|_{\mathbb T}=0\) and \(V_f(b)^2\le V_f(b)\). This proves (VC1).

For general data apply the construction with \(F(\rho z,w),J(\rho z,w),U(\rho z,w)\) and let \(\rho\uparrow1\). The \(a\)'s converge in \(L^2(\tau)\) at each fixed \(w\), hence \(H\) in \(H^2\), and the derivatives converge locally. The energy follows by Fatou and the boundary term by second norm convergence for the fixed center. This finishes (VC1) with the same choice of \(g\) at every center.

## 5. Limitation and next test

The construction permits replacing \(A\) in (VC4) by \(A+L\) for any field \(L\) analytic in \(w\) with the needed continuity and \(|L|\le C_\delta|f'|\). This follows by replacing \(a\) by \(a-L\). Arbitrary choices within the oscillation bounds can give unbounded boundary growth even on constant-direction rows. For example let \(f=(r(z),0)\), \(r(z)=c+d(1-z)^{i}\) in the open disk, with \(0<de^{\pi/2}<c,\ c+de^{\pi/2}<1\). Use its dilates in the algebra. With \(J=U=(1/r,0)^{\mathsf T}\) and \(L(z)=1/(1-z)\), also dilated with the derivative factor, \(|L|\le C|r'|\) and \(P L=L\) on each dilation. The resulting \(s\) is the primitive of this \(L\) with zero initial value, diverging at 1 along the dilations. With \(L=0\) it vanishes. Thus (VC1) alone does not bound the chosen inverse. A remaining question is cancellation using the particular two-coordinate structure of (VC4), or control of the correction in the singular measures testing the distance of \(s\) to the algebra.
