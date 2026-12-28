# R517. Analytic square majorants and the separated products

28 December 2026. Endpoint. We test a strengthening of the differential hypotheses in R069–070 and R512 motivated by R516. In R070 there are bounded plurisubharmonic majorants for the Levi forms. For an admissible choice of the powers in that example, **every** majorant which is the squared length of a bounded analytic column costs at least a constant times the full divergent quantity, in squared norm. The estimate is independent of the column dimension. We prove a sampling inequality that explains this distinction. This does not establish a distance estimate for the strengthened hypotheses.

## 1. Why test this condition?

Write \(\mathcal L u[v]=\sum u_{j\bar l}v_j\bar v_l\), including for complex \(u\). For a pair row \(F\) with \(\delta\le |F|\le1\), let \(J\) be any analytic inverse. Set \(u=\det(F^*/|F|^2,J)\). R516 (VC4) along every complex line gives
\[
 |\bar\partial_{\bar v}u|^2+|\mathcal L u[v]|
                    \le C_\delta |\partial_v F|^2.               \tag{AS1}
\]
Indeed the derivative of the conjugated determinant in the holomorphic direction vanishes, and the remaining derivative of the scalar denominator costs at most \(C_\delta|\partial_v F|\). All choices of inverse give the same two derivatives. A bound for distance to the bidisk algebra from such inequalities with a general bounded analytic column in place of \(F\) would in particular give inversion for pairs, by \(J=F^*/|F|^2+uD_F\). It would suffice for smooth data and \(u\) on the closed bidisk by dilation. The scalar here can be complex.

## 2. A sampling estimate

Write \(m\) for product Haar. Use successive strictly positive trigonometric polynomial probability factors with all nonconstant frequencies strictly mixed, dilated by substituting \(z^M,w^M\). Each factor may have a different base polynomial. Between finite groups of factors insert any finite number of increasing carrier indices \(k_i\). Denote the density formed from the factors strictly before \(k_i\) by \(\rho_i\), the final product by \(\rho\). The word of factors and carriers is finite. At each step the new integer may be required to exceed a lower bound depending on past choices. For all sufficiently separated choices in this sense,
\[
 \boxed{\quad
 \sum_i\int\left|k_i^{-1}(\mathcal R P)(e^{-1/k_i}\zeta,
                         e^{-1/k_i}\omega)\right|^2\rho_i\,dm
                  \le C\|P\|_\infty^2,\quad
 \mathcal R=z\partial_z+w\partial_w .\quad}                       \tag{AS2}
\]
Here \(P\) is any bounded analytic Hilbert column, with no degree restriction or dependence of the choices on \(P\). The constant is absolute. Full and partial products have mass one and represent the origin by the last nonconstant frequency rule. This rule follows by taking each factor power larger than the sum of all previous coordinate degrees.

We give details because (AS2) uses the partial densities on the left and the full one for orthogonality. Normalize \(\|P\|_\infty\le1\) and work with the \(L^2(m)\) boundary function, approximating by dilations if necessary. On the simultaneous rotation \((\zeta,\omega)\mapsto(t\zeta,t\omega)\) the indicated multiplier is \(x e^{-x}\), \(x=d/k_i\) for total degree \(d\ge0\). Set \(\epsilon_i=2^{-i}\) for indices starting at one. Before choosing \(k_i\), choose a real Lipschitz function \(m_i\) supported in \([a_i,b_i]\subset(0,\infty)\), of modulus at most one, with
\[
 \sup_{x\ge0}|m_i(x)-x e^{-x}|
        \le\epsilon_i/(1+\|\rho_i\|_\infty)^{1/2}.
\]
Use the multiplier \(T_i=m_i(d/k_i)\) on all integer total frequencies. It is a selfadjoint contraction in unweighted second norm. The error of replacing the summand function in (AS2) by \(T_iP\) is at most \(\epsilon_i\) in \(L^2(\rho_i m)\). Increase \(k_i\) to ensure both
\[
 \|[T_i,\rho_i]\|_{2\to2}\le\epsilon_i,\qquad
 \|[T_i,\sqrt{\rho_i}]\|_{2\to2}\le\epsilon_i,                    \tag{AS3}
\]
where the functions act by multiplication. For a monomial of total degree \(d_0\) the bound is \({\rm Lip}(m_i)|d_0|/k_i\), by Fourier translation. Approximate the continuous functions uniformly by fixed trigonometric polynomials first. This also proves the bounds for Hilbert columns.

For \(V=T_iP\) or \(T_i^2P\) the total degrees lie in \([a_i k_i,b_i k_i]\), with both coordinate degrees nonnegative. Impose the following two further conditions.
* The lower end of each band exceeds the upper ends of all preceding bands plus twice the sum of coordinate degree bounds of all preceding factors, plus one.
* Every future factor power exceeds the largest preceding band upper end plus the sum of preceding coordinate degree bounds, plus one.

They are possible in order. It follows that
\[
 \int\langle P,V\rangle\rho\,dm=\int\langle P,V\rangle\rho_i\,dm,
 \qquad \|V\|_{2,\rho}=\|V\|_{2,\rho_i}.                           \tag{AS4}
\]
Indeed any term using a future factor has, in its last nonconstant factor, opposite signs of magnitudes exceeding the possible contributions of the earlier densities and of \(V\). In the pairing it would require a negative coordinate degree from \(P\). For the norm, \(V\) in place of \(P\) works as well. Polynomial approximation in second norm justifies the unrestricted first argument \(P\). Moreover the spaces of analytic polynomials in the different indicated bands are mutually orthogonal in \(L^2(\rho m)\). Eliminate future factors for the later band by (AS4), then the total degree gap excludes all remaining terms.

Let \(X^2=\sum_i\|T_iP\|_{2,\rho_i}^2\). By (AS3), moving one \(T_i\) across \(\rho_i\) costs at most \(\epsilon_i\) in each quadratic form. Also \(\|T_i^2P\|_{2,\rho_i}\le\|T_iP\|_{2,\rho_i}+\epsilon_i\), using the square root commutator. Hence
\[
 X^2\le 1+\left|\int\left\langle P,\sum_i T_i^2P\right\rangle\rho\,dm\right|
       \le 1+\|P\|_{2,\rho}(X+1)\le X+2 .
\]
Thus \(X\le2\) and (AS2) holds for example with \(C=9\). This proof also yields the intermediate estimate with arbitrary compactly supported Lipschitz band profiles of modulus at most one, chosen successively before their corresponding \(k_i\).

## 3. Application to R070

Retain the notation of (SC2)–(SC12) there. All extra choices in §2 are lower bounds on new integers and can be made together with those in R070, including the intervening \(N_i\). In particular for the past cutoff \(\widehat C_i\) already substituted in earlier variables,
\[
 \int|\widehat C_i|^2\rho_i\,dm\ge3/4 .
\]
This uses just the no-alias condition on the earlier substitutions in (SC5). At the carrier, \(A_i=\eta(zw)^{k_i}\widehat C_i\) is analytic after clearing. Since the Laurent polynomial \(\widehat C_i\) is fixed at this step, as \(k_i\) increases we have uniformly on the torus
\[
 k_i^{-1}(\mathcal R A_i)(e^{-1/k_i}\zeta,e^{-1/k_i}\omega)
   =\eta(\zeta\omega)^{k_i}
                   (2e^{-2}\widehat C_i(\zeta,\omega)+o(1)).
\]
Indeed each previously fixed monomial has the multiplier
\((2+d/k_i)e^{-(2+d/k_i)}\). Choose the error inside the parentheses at most \(e^{-2}/2\). For \(g_0=\eta^{p-2}\sum|A_i|^2\) this gives
\[
 \mathcal L g_0\le\mathcal L |P|^2
          \quad\Longrightarrow\quad
 \|P\|_\infty^2\ge c n\eta^p,                                     \tag{AS5}
\]
by evaluating the Levi forms at those radii in direction \((z,w)\), keeping summand \(i\), dividing by \(k_i^2\), integrating against \(\rho_i\), and summing (AS2). The reverse order of magnitude is attained by \(P=\eta^{p/2-1}(A_i)_i\) since \(|A_i|\le\eta\) throughout. The fixed rescaling to \(g\) in R070 only changes the constants. Thus even just the Levi part of (AS1) for this particular smooth extension requires a diverging squared norm.

This test leaves two distinctions. A different extension of the same boundary values might have a better estimate. Also (AS2) detects derivatives between the density factors, not arbitrary concentration at the same scales as those factors. A next test is the signed discrepancy between a product law and Haar, summed at the scales of the factors themselves under (AS1).
