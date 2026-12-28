# R528. Localized analytic energy for doubling measures

28 December 2026. Endpoint. We prepare a replacement for the length-dependent smoothing and radial choices of R519–520. There are two inputs, doubling of a torus measure and one analytic square function inequality. The latter is an explicit hypothesis. Both hold for the products in R527. In this note we do not require a restriction on the signs of the measure's Fourier coefficients.

## 1. Hypotheses

Use the maximum angular distance \(d\) on the two-torus, product Haar \(dm\), a probability \(\mu\) of full support satisfying
\[
         \mu(B(a,2r))\le D_0\mu(B(a,r))
\]
for all centers and radii, and dyadic \(L\ge1\). Set
\[
 w_L(x)=L^2\mu(B(x,1/L)),\qquad
       K_L(x)=L^2(1+L d(x,1))^{-b}.
\]
Here \(1=(1,1)\) on the torus. The exponent \(b\) is sufficiently large in terms of \(D_0\). The convolution of functions uses \(dm\). Allow increasing the exponent when bounding smooth kernels. Assume for analytic polynomials \(P\)
\[
     \sum_L\int |T_L P|^2w_L\,dm\le D_1\|P\|_{L^2(\mu)}^2,       \tag{LA1}
\]
where \(T_L\) are the analytic dyadic band cutoffs of R527. Orthogonal components show that the same constant works for Hilbert columns. In R527 the norm notation with a density means integration against the density times \(dm\).

Here and below the measures in R527 include their infinite weak limits. For them
\[
                        w_L\asymp A_L.                           \tag{LA2}
\]
To verify this first take finite products. Split off the factors past \(C_0L\) for a sufficiently large absolute \(C_0\). The tail probability has no nonzero frequency of maximum coordinate magnitude \(\le C_0L/2\). Its mass on any ball of radius \(1/L\) is comparable to \(L^{-2}\). For the upper bound use a probability kernel with Fourier support of size \(O(L)\) and values \(\ge cL^2\) on the ball, centered there. One choice is the product of the one-circle Fejér kernels of order \(L\), with the constant kernel at \(L=1\). For the lower bound take a nonnegative probability kernel of degree \(O(AL)\) bounded by \(C(AL)^2(1+ALd)^{-6}\), where \(A\) is a large fixed integer. Normalized products of fourth powers of the one-circle Fejér kernels work by the geometric sum estimate and integration near zero. The tail integral equals one for \(C_0\) sufficiently large. Outside the ball it is \(O(A^{-4})\) by covering the annulus of radius \(2^j/L\) by \(O(2^{2j})\) balls and using the upper bound. The kernel supremum gives the lower mass estimate. The proof works also with any fixed constant multiple of \(1/L\) as radius by adjusting constants. The earlier factors are \(A_L\) times a product of uniformly bounded length, bounded above and below, and \(A_L\) varies by a bounded factor on the ball by (FR2). This proves (LA2), including at neighboring radii, hence doubling and full support. The argument passes to the infinite product by using the weak limit of the tail measure and multiplying by the fixed earlier polynomial. Now (FR4) gives (LA1).

## 2. Estimates for band-limited functions

Iteration of doubling gives, for some \(a,C\) depending only on \(D_0\), the ratio estimates
\[
       w_L(x)/w_L(y)\le C(1+L d(x,y))^a,\qquad
       w_L(x)/w_J(x)\le C\max(L/J,J/L)^a .
\]
For trigonometric polynomials \(V\) with absolute degrees \(\le c_0 J\), fixed \(c_0\), one has
\[
 \begin{split}
        &\|V\|_{L^2(\mu)}^2\asymp\int |V|^2 w_J\,dm,\\
        &\int |V|^2 w_L\,dm\le C\int |V|^2 w_J\,dm\qquad(L\ge J).
 \end{split}                                                     \tag{LA3}
\]
For the upper bounds use a smooth reproducing cutoff at \(J\), giving \(|V|^2\le C K_J*|V|^2\). Then \(K_J*\mu\le Cw_J\) by annuli. Also \(K_J*w_L\le C K_J*\mu\) for \(L\ge J\) by averaging translations of the kernel by distances \(\le 1/J\). For the reverse inequality, the differentiated reproducing kernel bounds the difference of values on \(d(x,y)<\epsilon/J\) by \(C\epsilon K_J*|V|(x)\), \(0<\epsilon<1\). Square, average over \(y\) in that ball against normalized \(\mu\) and integrate in \(x\) against \(w_J\,dm\). The averaged squares cost \(C_\epsilon\|V\|_{L^2(\mu)}^2\) by doubling and Fubini. The error costs \(C\epsilon^2\|V\|_{w_J}^2\), using the kernel and the ratio bound. Absorb. The proof gives uniform constants for fixed \(c_0\), including Hilbert-valued \(V\).

## 3. Derivatives at the local scale

Use \(D_1=z\partial_z,\ D_2=w\partial_w,\ |DP|^2=\sum |D_jP|^2\), with \(P_{s,t}\) evaluated at \((e^{-s}z,e^{-t}w)\). Throughout, \((DP)_{s,t}\) acts before evaluation. Fix any \(c>0\). Define
\[
 \begin{split}
 E_L(P)={}&L^{-2}\int_{1/2}^2 |(DP)_{v/L,v/L}|^2\,dv\\
   &+L^{-2}\iint_{v,w\ge1/2}
               e^{-c(v+w)} |(DP)_{v/L,w/L}|^2\,dv\,dw .
 \end{split}                                                     \tag{LA4}
\]
In the integral \(w\) is a real variable. The lower cutoff \(1/2\) may be replaced throughout by any fixed positive constant, and the upper cutoff of the first term by a larger fixed number. Then
\[
       \boxed{\quad
        \sum_L\int E_L(P)w_L\,dm\le C\|P\|_{L^2(\mu)}^2 .
              \quad}                                             \tag{LA5}
\]
To see this, let \(P_J=T_J P\). At \(v,w\ge1/2\) consider \(L^{-1}D_j\) followed by radial evaluation on \(P_J\). With \(r=J/L\), the multiplier is \(r X_j e^{-r(vX_1+wX_2)}\) on the nonnegative quadrant in frequencies scaled by \(J\), with \(1/2\le X_1+X_2\le2\). It admits smooth cutoff extensions with kernel bounded by
\[
              C r(1+r+v+w)^C e^{-c' r} K_J
\]
for suitable \(c'>0\), for any needed fixed kernel order. For clarity, factor off \(e^{-r(X_1+X_2)/4}\) on a compact band supported where the sum is \(>1/4\). Extend each remaining exponential from its nonnegative half-line by a fixed smooth bounded extension of \(e^{-u}\), with argument \(u=r(v-1/4)X_1\) or \(r(w-1/4)X_2\). The derivative costs are polynomial and the first factor supplies the exponential. Apply (LA3) for \(L\ge J\) to the band output, or the weight ratio for \(L<J\), and use the convolution bound in \(w_J\). After integration in (LA4) the norm from band \(J\) to scale \(L\) is \(O(J/L)\) for \(J\le L\), exponentially small for \(J>L\). Both sums converge, so (LA5) follows by (LA1). Smooth analytic data follow by polynomial approximation of dilates or by uniform convergence through the needed derivatives. For the proof below all analytic data can initially be taken to extend to a larger bidisk.

## 4. A positive bilinear estimate

For a column \(F\) of uniform norm at most one and any column \(P\), both analytic as above,
\[
 \boxed{\quad
   \left\|\sum_L K_L*\sqrt{E_L(F) E_L(P)}\right\|_{L^2(\mu)}
                     \le C\|P\|_{L^2(\mu)} .
       \quad}                                                    \tag{LA6}
\]
The same bound holds for finite nonnegative sums of terms of this form with corresponding sums of norms.

First, for a ball \(B=B(x_0,r)\), \(0<r\le1\), take \(N=1/r\), and the analytic scalar
\[
   b_0(z,w)=\big[(1+N(1-\bar x_{0,1}z))
                       (1+N(1-\bar x_{0,2}w))\big]^{-A}
\]
with a sufficiently large integer \(A\). Then \(\|b_0\|_{L^2(\mu)}^2\le C\mu(B)\) by annuli and doubling. On \(B\) and \(L\ge N\), its modulus at \((v/L,w/L)\) in the evaluation notation is bounded below by \(C(1+v+w)^{-2A}\), by the triangle inequality. Use
\[
            |b_0 DF|\le |D(b_0 F)|+|D b_0|
\]
at those evaluations. Applying (LA5) with the smaller damping \(c/2\) to both functions gives
\[
               \sum_{1/L\le r}\int_B E_L(F)w_L\,dm
                                      \le C\mu(B).              \tag{LA7}
\]
For radii larger than one use the global bound and doubling.

To prove (LA6), test a finite sum against \(g\ge0\) in \(L^2(\mu)\). Set
\[
       G_L(x)=\sup_{r\ge1/L}\frac{1}{\mu(B(x,r))}
                                      \int_{B(x,r)}g\,d\mu .
\]
By annuli \(K_L*(g\mu)\le C w_L G_L\). Cauchy–Schwarz and (LA5) reduce the assertion to
\[
              \sum_L\int E_L(F)G_L^2w_L\,dm
                                      \le C\|g\|_{L^2(\mu)}^2 .
\]
For each threshold \(\alpha>0\) select disjoint balls from the family of witnessing averages \(>\alpha\) for \(G_L(x)>\alpha\), so that each original ball meets a selected one of at least half its radius. This is obtained greedily by dyadic radius ranges, capping radii above the torus diameter by a fixed larger radius. Each pair \((x,1/L)\) above the threshold therefore has \(x\) in a fivefold expanded selected ball and \(1/L\) at most the expanded radius. Apply (LA7) there, then doubling and disjointness. The resulting total mass is bounded by \(C\mu\{Mg>c_0\alpha\}\), where \(M\) is the unrestricted centered maximal operator of \(\mu\), since each point of a selected ball has an average on a doubled radius at least \(c_0\alpha\). The same disjoint selection gives \(\mu\{Mf>\alpha\}\le C\|f\|_1/\alpha\) for \(f\ge0\). Applying it to \(g\mathbf1_{g>\alpha/2}\) at level \(\alpha/2\) and integrating the distribution proves \(\|Mg\|_2\le C\|g\|_2\). Integration of the preceding threshold bound proves the required estimate. Monotone convergence gives (LA6).

The weights in this lemma occur at the radial scale itself. The positive estimate pays for products of two derivatives, with one analytic factor bounded uniformly. It does not sum general first derivatives absolutely. The next test is to separate the latter into bands orthogonal across large ratios using the spectrum of the law.
