# R518. Boundary discrepancy under analytic Levi control

28 December 2026. Endpoint. We now test the boundary values themselves, allowing all smooth extensions, on long separated products of a fixed mixed origin density. A scalar Levi bound by the squared derivative of a bounded analytic column gives a uniform discrepancy bound there, even for complex scalars and without any first derivative assumption. This answers the final test of R517 for these products. It excludes the large discrepancy in R070 for every such extension. It does not treat all origin laws or all annihilators.

## 1. Statement

Let \(r\) be a strictly positive trigonometric polynomial on \(\mathbb T^2\) with constant coefficient one and all remaining frequencies strictly mixed. Put
\[
 r_i(\zeta,\omega)=r(\zeta^{M_i},\omega^{M_i}),\quad
 \rho_0=1,\quad \rho_i=\prod_{h\le i}r_h,\quad
 \nu_i=\rho_i-\rho_{i-1}.
\]
The subscript convention for partial products here includes the indicated factor. At each step require \(M_i\) sufficiently large depending on \(r,i\) and the earlier integers only. For every finite length \(n\), any such choices, any bounded analytic Hilbert column \(P\) on the bidisk, and any complex \(u\) of class \(C^2\) on the closed bidisk satisfying
\[
         |\mathcal L u[v]|\le|\partial_v P|^2                     \tag{BD1}
\]
at every interior point and in all complex directions, one has
\[
 \boxed{\quad
 \left|\int u\rho_n\,dm-u(0,0)\right|\le C_r\|P\|_\infty^2 .
 \quad}                                                          \tag{BD2}
\]
Here \(m\) is product Haar and the Levi notation is that of R517. The constant is independent of the length, all integers, dimension, \(P\), and \(u\). The same argument allows \(r\) chosen at each step from a fixed finite set. It is enough to prove the assertion for smooth \(P\) by dilating \(u,P\) together. The proof uses positivity of the partial products and the mixed signs separately.

## 2. Local analytic energy at all factor scales

Write \(P_{x,y}=P(e^{-x}\zeta,e^{-y}\omega)\), and write \(D_1=z\partial_z,\ D_2=w\partial_w\) acting before evaluation. Put \(x_1=x,\ x_2=y\). We use, for a fixed absolute \(c>0\) sufficiently small, the estimate
\[
 \sum_{i=1}^n M_i^2\iint_{(0,\infty)^2} e^{-cM_i(x+y)}
    \sum_{j=1}^2 \int |x_j(D_j P)_{x,y}|^2\rho_{i-1}\,dm\,dx\,dy
                         \le C_c\|P\|_\infty^2 .                 \tag{BD3}
\]
We justify the uniformity in the parameters here. Normalize the norm to one. With \(s=M_i x,\ t=M_i y\), the two multipliers in the integrand have the profiles
\[
        m_{s,t}(X,Y)=s X e^{-sX-tY}
                \quad\text{or}\quad tY e^{-sX-tY}
\]
on nonnegative coordinate degrees divided by \(M_i\). They have modulus at most one. For each \(i\) choose a compact square \(K_i\subset(0,\infty)^2\) with
\(\|\rho_{i-1}\|_\infty\int_{K_i^c} e^{-c(s+t)}\,ds\,dt\le 2^{-i}\)
where the complement is in the positive quadrant. Off \(K_i\) the unweighted contraction proves a summable error bound.

On \(K_i\), cut all profiles down to \(a_i\le X+Y\le b_i\), \(0<a_i<b_i<\infty\), by a Lipschitz cutoff, to uniform error \(\le 2^{-i}/(1+\|\rho_{i-1}\|_\infty)^{1/2}\). This is possible by uniform decay and vanishing at zero. The cut profiles admit uniformly Lipschitz real extensions of modulus at most one to \(\mathbb R^2\) for this step, for instance by replacing each variable by its positive part. Choose the frequency \(M_i\) so large that for these entire families the two commutators in (AS3) of R517 with \(\rho_{i-1},\sqrt{\rho_{i-1}}\) have norm at most \(2^{-i}\). For a monomial the bound is the Lipschitz constant times the Euclidean frequency length divided by \(M_i\).

For clarity, the carrier \(M_i\) now coincides with a density factor. Thus the use of the full density in (AS4) requires an adjustment. Instead of \(\rho_n\), for a sum of bands we cannot simply discard the simultaneous factor at every band. We give the required comparison in §3 below.

## 3. Removing a simultaneous factor

For each fixed \(s,t>0\) and one of the profiles, let \(T_i\) be the cut multiplier from §2, taken to be zero for \((s,t)\notin K_i\). Require that the lower band edge \(a_i M_i\) exceed all earlier upper edges plus twice the sum of earlier coordinate degree bounds plus one. Require also that \(M_i\) itself exceed all earlier upper edges plus the sum of earlier coordinate degree bounds plus one. Write
\[
          W_i=T_i^2P,\qquad V_i=W_i/r_i .
\]
Unlike \(W_i\), \(V_i\) need not be analytic. In the pairing against \(\rho_n\) its denominator cancels the simultaneous factor exactly. Thus
\[
 \begin{split}
  \int\langle P,V_i\rangle\rho_n\,dm
                  &=\int\langle P,W_i\rangle\rho_{i-1}\,dm,\\
  \|V_i\|_{2,\rho_n}^2&\le(\min r)^{-1}\|W_i\|_{2,\rho_{i-1}}^2,
       \qquad \langle V_i,V_j\rangle_{2,\rho_n}=0\quad(i\ne j).
 \end{split}                                                     \tag{BD4}
\]
Indeed the first equality follows by the last strictly mixed frequency rule as in (AS4), now with factor \(i\) deleted. For the norm, first bound one reciprocal by \((\min r)^{-1}\) and apply the rule to \(|W_i|^2\). For distinct indices both corresponding factors cancel. Eliminate all factors after the later band by the mixed frequency rule, then use the total degree gap against all the remaining factors. This proves the orthogonality even though \(V_i\) themselves are not band limited.

For \(X^2=\sum\|T_iP\|_{2,\rho_{i-1}}^2\), the two commutator estimates as in R517 now give
\[
 X^2\le1+\left|\int\left\langle P,\sum_i V_i\right\rangle\rho_n\,dm\right|
                \le1+(\min r)^{-1/2}(X+1).
\]
This is uniform in \(s,t\). Adding the summable cutoff errors and integrating with weight \(e^{-c(s+t)}\) proves (BD3), where the notation \(C_c\) in (BD3) also allows dependence on \(\min r\).

## 4. A radial identity

Let \(U(t)=u_{t,t}\), and \(\mathcal A=\partial_{\theta_1}+\partial_{\theta_2}\) on the two circles. Write \(v=(e^{-t}\zeta,e^{-t}\omega)\). Restricting to a common complex dilation gives
\[
            U''(t)+\mathcal A^2 U(t)=4\mathcal L u[v]
\]
with derivatives of \(u\) evaluated at \(v\). Choose a smooth decreasing cutoff \(0\le\chi\le1\), equal to one on \([0,1]\) and zero on \([2,\infty)\). Set
\[
       q(t)=1+\sum_i\chi(M_i t)\nu_i .
\]
This is a convex combination of the partial densities since the coefficients decrease with \(i\). Thus \(q\ge0\), \(q(0)=\rho_n\), and \(q=1\) for large \(t\). Two integrations by parts using \(t q\) give
\[
 \begin{split}
  \int u\rho_n\,dm-u(0,0)
    &=4\int_0^\infty t\int \mathcal L u[v]q(t)\,dm\,dt
                                   -\sum_i E_i(u),\\
  E_i(u)&=\int_0^\infty \int U(t)
     \left[(t\chi(M_i t))''\nu_i+t\chi(M_i t)\mathcal A^2\nu_i\right]\,dm\,dt .
 \end{split}                                                     \tag{BD5}
\]
At infinity \(U(t)\to u(0,0)\) and \(tU'(t)\to0\). The signs can also be checked for the constant density by the ordinary radial Green identity.

## 5. The mixed remainder

For a fixed \(i\) write \(M=M_i\), \(R=\rho_{i-1}\). The bracket in (BD5) has only strictly mixed frequencies, each with both magnitudes at least \(M/2\), by increasing \(M\) if needed. It vanishes unless \(0\le t\le 2/M\). For \(p,q'>0\), Fourier coefficients satisfy
\[
 \widehat U(t)(p,-q')
   =4\int_t^\infty\!\!\int_t^\infty
      e^{-p(x-t)-q'(y-t)}
       \widehat{(z\bar w u_{z\bar w})_{x,y}}(p,-q')\,dx\,dy .    \tag{BD6}
\]
Indeed on that coefficient \(z\partial_z,\bar w\bar\partial_w\) are \((p-\partial_x)/2,(q'-\partial_y)/2\). Integrate each equation toward infinity using boundedness and the positive exponents. With signs reversed use \(\bar z w u_{w\bar z}\). From (BD1), polarization with two coordinate vectors, scaled separately to balance their \(P\) derivatives, gives
\[
        |z\bar w u_{z\bar w}|+|\bar z w u_{w\bar z}|
                                 \le 4|D_1 P||D_2 P| .          \tag{BD7}
\]
This does not require a Hermitian Levi matrix for \(u\). One can isolate each cross coefficient by Fourier extraction in the phase of the second vector and then minimize over its length, using a limit for zero lengths.

We record the weight estimate in applying (BD6). For \(x,y\ge t\), retain either orientation of the mixed frequencies in the bracket in (BD5), and multiply each frequency \((h,k)\) by
\(e^{-|h|(x-t)-|k|(y-t)}\). The resulting function on the torus has modulus at most
\[
             C_r t M^2 e^{-c M(x+y)} R(\zeta,\omega).            \tag{BD8}
\]
To see this, the scalar derivatives of \(t\chi(Mt)\) in the bracket cost at most \(C t M^2\), since the second derivative is supported where \(Mt\ge1\). Expand each nonconstant monomial of \(r_i\) separately. Its signs determine the signs even after multiplication by \(R\). After removing its own damping, the operation on \(R\) is a complex shift of this fixed Laurent polynomial by signed amounts \(x-t,y-t\). The same holds for \(\mathcal A R,\mathcal A^2R\) in the product rule, while differentiating the new monomial costs at most \(C_r M\) per derivative. For \(a,b\ge0\) and either choice of signs the shifted \(R\) is bounded by
\[
            R(\zeta,\omega)+C_R(a+b)e^{C_R(a+b)}
\]
at shifts \(a,b\), by its finite expansion. Its first and second angular derivatives after the shift are bounded by \(C_R e^{C_R(a+b)}\). Since \(\min R>0\), by taking \(M\) large enough the shifted \(R\) and the two derivatives divided by \(M,M^2\) respectively are each bounded by \(2R(\zeta,\omega)e^{M(a+b)/2}\). Now the new monomial gives at least \(e^{-M(a+b)}\) damping. With \(a=x-t,\ b=y-t,\ Mt\le2\), this proves (BD8), for instance with \(c=1/4\).

Combining (BD6)–(BD8) and integrating first over \(0\le t\le\min(x,y,2/M)\) yields
\[
 |E_i(u)|\le C_r M^2\iint e^{-c M(x+y)}\min(x,y)^2
       \int |(D_1P)_{x,y}|\,|(D_2P)_{x,y}|R\,dm\,dx\,dy .
\]
Since \(\min(x,y)^2\le xy\), (BD3) gives
\[
                    \sum_i|E_i(u)|\le C_r\|P\|_\infty^2 .       \tag{BD9}
\]

## 6. The positive part and scope

First apply (BD5), (BD9) to \(u=|P|^2\). The boundary difference has modulus at most \(\|P\|_\infty^2\). Hence
\[
       4\int_0^\infty t\int|\partial_v P|^2 q(t)\,dm\,dt
                                               \le C_r\|P\|_\infty^2 .
\]
Apply (BD1) and positivity in (BD5) for general \(u\), then (BD9) again. This proves (BD2), passing to dilations as in §1. The choices occurred successively before knowing \(P,u\). The factors may be arbitrarily far apart, and the allowed length is unrestricted.

For the products of R070 impose these additional lower bounds. Product Haar has the same estimate by (BD5) with no factors. Thus a boundary discrepancy of order \(n_{\rm rows}\eta^p\) between the two probabilities requires \(\|P\|_\infty^2\ge c_r n_{\rm rows}\eta^p\) for **any** smooth extension satisfying (BD1), with no prescribed value at the origin. Here the number of rows in R070 differs from the number of density factors. The lower bound persists under a uniformly bounded change in the boundary function. This strengthens (AS5) and includes the one-sided approximants in R512 when an extension is sought. In particular (AS1) controls this signed test for actual pairs independently of their inverse norms.

The method uses the simultaneous factor cancellation in (BD4), a strictly positive lower bound for each base factor, and bounded mixed frequency complexity in (BD8). It gives no uniform bound as these parameters degenerate. More importantly, it estimates a difference of means. For general division it would be useful to bound a distance in first or second norm at the product probability, which involves additional, possibly varying, annihilating multipliers. Whether the positive integral in (BD5) can be used for that stronger aim remains to be tested.
