# R529. Exact pair division under an analytic square function bound

28 December 2026. Endpoint. We solve the weighted analytic equation for **every** right-hand side under one frequency restriction, doubling and the analytic square function bound in R528. This includes the products of R527 with one frequency ratio fixed independently of the length. The construction of the inverse operator is independent of the particular measure in the class. The result replaces the gap and low-error choices of R520.

## 1. Statement

Fix \(D_0,D_1\), \(0<\kappa<1/\sqrt2\), and \(0<\delta<1\). Let \(\mu\) be a full-support doubling probability on \(\mathbb T^2\) as in R528 with (LA1). Require that its nonzero frequencies other than the constant lie in
\[
       \mathcal C=\{(p,q):pq<0,\quad
                       \min(|p|,|q|)\ge\kappa |(p,q)|\},          \tag{EP1}
\]
where the vector length is Euclidean. Put \(A=A(\mathbb D^2)\) and \(X_\mu=\overline A^{L^2(\mu)}\). For every \(F\in A^{1\times2}\) with \(\delta\le |F|\le1\) on the closed bidisk,
\[
   \boxed{\quad M_F:X_\mu^2\longrightarrow X_\mu
        \text{ has a linear right inverse of norm }\le C .
           \quad}                                               \tag{EP2}
\]
The constant depends only on the displayed parameters and the fixed cutoff of (LA1). For each polynomial \(h\) one can take a common algebra solution \(FG=h\) with
\[
                      \|G\|_{L^2(\mu)}\le C\|h\|_{L^2(\mu)}       \tag{EP3}
\]
simultaneously for the entire class. Thus (EP2) also holds for any probability mixture. The same construction works on each fixed finite-dimensional polynomial space with one linear choice of \(G\) and one uniform norm bound. We prove these claims by estimating the correction before analytic approximation.

## 2. Differential estimates for the scalar

First use \(F\) and some inverse \(J\) extending analytically to a larger bidisk, and polynomial \(h\). Define
\[
 C_F=F^*/|F|^2,\quad D_F=(-F_2,F_1)^{\mathsf T},\quad
 u=\det(C_F,J),\quad U=h u,\qquad hJ=hC_F+U D_F .
\]
Use the Euler derivatives \(D_j\) of R528 and their conjugates \(\bar D_j=\bar z_j\bar\partial_j\). Write \(W=|D(hF)|+|Dh|\) and \(\Lambda=\sum_{j,k}D_j\bar D_k U\). Then
\[
          |D_j\bar D_k U|\le C_\delta |DF|\,W .                \tag{EP4}
\]
Indeed \(\bar D_k u=-\overline{\det(F,D_kF)}/|F|^4\) by R516 (VC4). The \(D_j\) derivative hits only the scalar denominator. Use \(|h||DF|\le W\) in the product rule.

Let \(\partial_{\theta_j}\) be angular differentiation. For either chosen coordinate \(l\) there is a field \(a_{j,l}\) analytic in coordinate \(l\), continuous on the closed bidisk, such that
\[
        \left|\frac{1}{i}\partial_{\theta_j} U-a_{j,l}\right|
                                                 \le C_\delta W . \tag{EP5}
\]
To see this take a bounded continuous disk inverse \(Y\) of \(F\) analytic in \(l\) by disk corona and a finite partition of unity in the other variable. Set
\[
 a_{j,l}=h\{\det(J,D_j J)+\det(J,Y)(D_j F)(J+Y)\}
                              +(D_j h)\det(Y,J).
\]
The expression in braces differs from \(D_j u\) by at most \(C_\delta|D_j F|\) by the algebraic identity (VC4) with direction \(D_j\). It differentiates no part of \(Y\), including when \(j\ne l\). Also \(u-\det(Y,J)=\det(C_F,Y)\) is bounded. Subtract \(\bar D_j U=h\bar D_j u\) to obtain (EP5). Dependence of the fields on \(J\) is permitted. All the errors are independent of its norm.

## 3. Sum the radial remainders before taking norms

For \(s\ge0\) let \(U_s=U_{s,s}\) on the torus with the radial evaluation of R528. A hat denotes a Fourier coefficient at \(\xi=(p,q)\) and \(d=p+q\) in the next formulas. Then
\[
   \widehat U_s''-d^2\widehat U_s=4\widehat\Lambda_s .
\]
Put \(S_d(t)=\sinh(dt)/d\), with value \(t\) at zero. For \(t>0\)
\[
 \widehat U_0=\cosh(dt)\widehat U_t-S_d(t)\widehat U'_t
                       +4\int_0^t S_d(s)\widehat\Lambda_s\,ds.
\]
Average in \(t\) with \(\psi_L(t)=L\psi(Lt)\), where \(\psi\ge0\) is smooth of integral one supported in \((1,2)\), and integrate the middle term by parts. Write \(\eta(r)=\int_r^\infty\psi(v)\,dv\). Use a smooth even radial cutoff \(\chi\), one on the Euclidean half-unit ball and zero for \(|\xi|\ge1\), and set \(\phi(\xi)=\chi(\xi/2)-\chi(\xi)\). The \(\phi(\xi/L)\) over dyadic \(L\ge1\) sum to one at nonzero integer frequencies. The boundary value, modulo constants, is therefore
\[
 U_0\equiv \sum_L B_L + E,\qquad
 \widehat B_L=\phi(\xi/L)
        \int [2\psi_L(t)\cosh(dt)+\psi_L'(t) S_d(t)]\widehat U_t\,dt ,
                                                                    \tag{EP6}
\]
where \(E\) is obtained by integrating \(4s\Lambda_s\) for \(0<s<2\) after applying the multiplier
\[
      \frac{S_d(s)}s
           \left[\chi(\xi)\eta(s)+
                      \sum_L \phi(\xi/L)\eta(Ls)\right].           \tag{EP7}
\]
At \(\xi=0\) we added a constant Fourier mode, which is analytic. In particular no projection on the sign of \(d\) occurs.

The bracket telescopes into a bounded number of smooth cutoffs \(\chi(\xi/(2L))\) with coefficients \(\eta(Ls)-\eta(2Ls)\), supported in \(1/2\le Ls\le2\). The other factor is smooth in \(s\xi\) on their support. On \(1/(2J)<s\le1/J\), dyadic \(J\ge1\), the kernel is bounded by \(C K_J\) with the exponent of R528. The interval \(1<s<2\) can use \(J=1\). Thus (EP4), Cauchy–Schwarz on each interval and (LA6) give
\[
       \|E\|_{L^2(\mu)}
                    \le C_\delta C_{D_0,D_1}
                \left(\|hF\|_{L^2(\mu)}+\|h\|_{L^2(\mu)}\right).
                                                                    \tag{EP8}
\]
Indeed the pointwise bound is \(C_\delta\) times the sum of the left expressions in (LA6) with \(P=hF,h\) and the first term of (LA4). Estimating the radial remainders before summing their multipliers would repeat the same low-frequency energy at many scales.

## 4. Terms near the two mixed cones

Choose a smooth angular cutoff \(\sigma\), homogeneous of degree zero off the origin, equal to one on an open conical neighborhood of (EP1), supported where \(pq<0\) and both magnitudes are at least \((\kappa/2)|\xi|\). Split \(B_L=B_L^{\rm mix}+B_L^{\rm rem}\) by \(\sigma\) and \(1-\sigma\). On the first support with \(p>0,q<0\), the identity (BD6) is
\[
  \widehat U_t=4\int_t^\infty\int_t^\infty
        e^{-p(x-t)+q(y-t)}
                 \widehat{(D_1\bar D_2 U)_{x,y}}\,dx\,dy .
\]
Use \(D_2\bar D_1\) in the opposite quadrant. This follows by integrating the two first order Fourier equations toward infinity. The signs are fixed on each support. The coefficient of \(\widehat U_t\) in (EP6), times the angular cutoff and damping above, has a convolution kernel bounded by
\[
                  C L e^{-c L(x+y)} K_L
                      \qquad(1\le Lt\le2,\ x,y\ge t).
\]
Indeed in the scaled frequencies all derivatives through any fixed order have the same bound without \(K_L\), absorbing powers of \(L(x+y)\) in the exponential and using the two lower frequency bounds. This gives the kernel bound by scaling and periodization. After integration in \(t\), (EP4) yields
\[
    |B_L^{\rm mix}|
       \le C_\delta C_\kappa K_L*
          \left(\sqrt{E_L(F)E_L(hF)}+\sqrt{E_L(F)E_L(h)}\right),
                                                                    \tag{EP9}
\]
where in (LA4) the damping is chosen sufficiently small depending on \(\kappa\). In fact \(Lx,Ly\ge1\) and the area element supplies \(L^{-2}\). Apply (LA6) to bound the sum of these terms even in absolute value.

## 5. The remaining bands

Use a smooth angular partition of the remaining support into pieces each having a chosen coordinate \(j\) of fixed sign and \(|\xi_j|\ge c|\xi|\). In (EP6) recover the band on each piece by applying the multiplier divided by \(\xi_j\) to \(\partial_{\theta_j}U_t/i\). When the chosen sign is negative, subtract \(a_{j,j}\) of (EP5) inside this derivative expression. It gives zero under the multiplier. When the sign is positive, subtract \(a_{j,l}\) for the other coordinate \(l\). Its contribution is analytic in both coordinates since the chosen index is positive. Thus after both changes the resulting \(C_L\) agrees with \(B_L^{\rm rem}\) modulo analytic polynomials, with unchanged support restrictions.

The kernels after division by \(\xi_j\) are bounded by \(C K_L\) on \(1\le Lt\le2\). By (EP5), a change of variable \(v=Lt\) and Cauchy–Schwarz,
\[
     |C_L|^2\le C K_L*(E_L(hF)+E_L(h)).
\]
Since \(K_L*\mu\le C w_L\), (LA5) gives
\[
                      \sum_L\|C_L\|_{L^2(\mu)}^2
                                   \le C\|h\|_{L^2(\mu)}^2 .     \tag{EP10}
\]
The closed frequency directions used here have positive distance from (EP1). If \(L/J\) is larger than a fixed constant the differences between the \(C_L,C_J\) supports are nonzero and remain outside (EP1), by compactness of the unit circle of directions and the annular bounds. Therefore these polynomials are orthogonal under \(\mu\). Finite overlap and (EP10) bound the sum.

## 6. Exact solutions and uniformity

Let \(Q=E+\sum_L(B_L^{\rm mix}+C_L)\). We have proved
\(\|Q\|_{L^2(\mu)}\le C\|h\|_{L^2(\mu)}\). In this construction the fields \(Y\) and cutoffs are independent of the measure. For the current smooth data all sums converge uniformly. Indeed (LA4) gives \(E_L(P)=O_P(L^{-2})\) for these fixed analytic functions, giving \(O(L^{-2})\) terms in (EP8)–(EP9) and \(O(L^{-1})\) for \(C_L\) in supremum norm, summable dyadically. The original \(B_L\) also sum uniformly by smoothness of \(U\), or the same angular derivative argument without the subtraction. The Fourier identities give \(H=U_0-Q\in A\), by uniform approximation of continuous functions with nonnegative quadrant spectrum by product Fejér means. Now
\[
                   G=hJ-D_F H=h C_F+D_F Q
\]
is an algebra column solving \(FG=h\) with (EP3). This uses a linear construction in \(h\). Neither \(J\) nor the analytic subtraction is estimated separately in a uniform norm.

For general \(F\) take an individual algebra inverse \(J^0\), and dilate \(F,J^0\) together until \(\|J^0\|_\infty\|F_\lambda-F\|_\infty\le1\). Apply the smooth construction and use
\[
               G=G_\lambda+J^0(F_\lambda-F)G_\lambda .
\]
This at most doubles the cost and the dilation may be fixed independently of \(h,\mu\). By density the bounded linear map on polynomials extends to \(X_\mu\). This proves all the assertions, with a common map on polynomials also for mixtures. Uniformity for the products of R527 follows by (LA2), (FR4) and their frequency signs.

The spectral exclusion in §5 and the choice of one common neighborhood in §4 use the positive margin \(\kappa\). The constants are not proved uniform as it tends to zero. We have not shown (LA1) for every doubling measure with (EP1). The scalar derivative identity in §2 uses length two. A separate question is how to obtain the analogous estimates for the earlier degrees of the exterior complex when the row has more generators.
