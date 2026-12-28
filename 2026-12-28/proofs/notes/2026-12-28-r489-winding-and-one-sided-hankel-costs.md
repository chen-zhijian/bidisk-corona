# R489. Winding and one-sided Hankel costs

28 December 2026, endpoint. We turn bounded lifts of a path into a loop of invertible functions and give two estimates on actual norming laws. One uses any one of four Hankel operators. The other is an explicit scalar division formula, with a free analytic polynomial and a first-norm cost. Uniform control for the paths from R486 is open.

## 1. Loops available for every parent

Use the assumptions on \(F,A,M,\sigma\) and (TC1) of R488. The circle variable \(t=e^{i\theta}\) is auxiliary, \(dm=d\theta/(2\pi)\), with Fourier coefficients indexed by integer powers of \(t\). Consider
\[
       g(t)=1+FJ(t),\qquad
       |g|,|1/g|\le b,\quad |J|\le K,\qquad
                 \operatorname{wind} g=-r,\quad r\ge1 .              \tag{WH1}
\]
Both \(g,J\) are smooth in the circle variable with values in the bidisk algebra and its column space. The bounds and nonvanishing hold on the entire closed bidisk. No uniform derivative bounds in \(t\) are needed. Winding is constant across the bidisk by continuity.

Every parent admits these data with \(r=1\), and bounds \(b,K\) depending only on \(m,\delta\). Use any list (RI1) from R486. Interpolate from 1 to 0 along the straight segments between successive entries, with smooth real increasing parameters flat at both ends of each segment. Write \(e(\theta)\) for this path. On a segment from \(a\) to \(c\) with parameter \(u\),
\[
 e(1-e)=(1-u)a(1-a)+u c(1-c)+u(1-u)(a-c)^2 .
\]
Use fixed bounded lifts for each diagonal product and each difference. This gives a smooth lift \(Z\) vanishing to all orders at the two ends, by choosing zero for the constant end products. Then
\[
 g=\exp(2\pi i e),\qquad J=Z\frac{\exp(2\pi i e)-1}{e(1-e)}
                                                                    \tag{WH2}
\]
works by removability. Under \(S_z\le1\), (RI2) allows \(b=\exp(2\pi\eta)\) for any fixed small \(\eta>0\), with \(K\) also depending on \(\eta\).

## 2. One Hankel count

Use \(T_f=P_+ M_f|_{H^2}\), \(H_f=P_- M_f|_{H^2}\), where \(P_+\) includes frequency zero and \(P_-\) projects onto the strictly negative modes. For a complex conjugate in a symbol, take it pointwise including the bidisk parameters. No analyticity of the individual conjugated symbols is required. For every positive integer \(q\),
\[
 \boxed{\quad M\le C_{b,q}K\left(1+\frac1r
             \int\min_{f=g,\,1/g,\,\bar g,\,\overline{1/g}}
                      \|H_f\|_q^q\,d\sigma\right).\quad}             \tag{WH3}
\]
As in R488 the norms are Schatten norms. In particular along a failing sequence with fixed \(b,K\) even the integrated pointwise minimum divided by winding magnitude must diverge.

For \(B=T_g,\ C=T_{1/g}\) one has
\[
 D=I-CB=H_{\overline{1/g}}^*H_g,\qquad
 R=I-BC=H_{\bar g}^*H_{1/g}.
\]
These are trace class and analytic in the bidisk, since the formulas use ordinary multiplication and projections with symbols \(g,1/g\). More explicitly, expanding into Fourier monomials gives norm convergent sums in trace norm by smoothness, as the Hankel matrix of a single monomial of degree \(-j\) has \(j\) singular values one for \(j>0\). Use \(H_g=\sum F_l H_{J_l}\), \(H_{1/g}=-\sum F_l H_{J_l/g}\) for operator lifts of \(D,R\) of combined bounds at most \(C_m b^2 K\), or use the column bound pointwise before the projections. Indeed for either list of lifts, every scalar linear combination with Euclidean coefficients of norm one has operator norm at most \(b^2K\). This last bound suffices directly in trace duality, without any dependence on \(m\).

For each fixed bidisk point,
\[
 \operatorname{tr}D-\operatorname{tr}R
  =-\sum_{j\in\mathbb Z}j\,\widehat g(j)\widehat{1/g}(-j)
  =-\frac1{2\pi i}\int_0^{2\pi}\frac{\partial_\theta g}{g}\,d\theta
  =r .
\]
The first equality counts the \(j\) pairs of a negative index and a nonnegative one at distance \(j>0\). The same trace difference holds for all positive powers. In fact
\(D^p-D^{p+1}=C R^p B\), and cyclicity for the trace class factor \(R^p\) gives trace \(\operatorname{tr}(R^p-R^{p+1})\). Thus (TC2) holds for polynomials vanishing at zero, in particular \(u^q\), with the stated lift bound. The traces used as columns belong to the algebra by the same absolute convergence.

For completeness factor \(g=t^{-r}\exp(L_-)\exp(L_+)\) at the fixed point by a periodic smooth logarithm of \(t^r g\), with the strictly negative and the nonnegative parts of that logarithm. Then
\[
        B=T_{\exp L_-}\,T_{t^{-r}}\,T_{\exp L_+},
       \qquad C=T_{\exp(-L_-)}\,T_{t^r}\,T_{\exp(-L_+)} .
\]
These identities follow by discarding negative modes after multiplication by the left coanalytic factor, and using analyticity of the right factor. All the outer factors are invertible by negating their exponents. Hence \(B\) is onto with kernel dimension \(r\), and \(C\) is injective with closed range of codimension \(r\). The proof of R488 (TC4) now applies unchanged. For \(C\) on a subspace of codimension \(j-1\) the image codimension is \(j-1+r\). For \(B\) injective on a closed subspace of codimension \(j-1+r\) with closed image, the image codimension is \(j-1\), by quotienting out its kernel in the full domain. This proves (TC3) in this setting. Each of the four individual Hankel norms controls the corresponding defect Schatten norm with an extra factor \(b\). This proves (WH3).

If \(|g|\) is constant in \(t\) at almost every point of \(\sigma\), with the constant allowed to vary, \(D\) is a positive contraction there, since \(C=B^*/|g|^2\) there. Its powers converge in trace norm to the orthogonal projection onto \(\ker B\) of rank \(r\) by the compact spectral theorem and summable domination by the eigenvalues of \(D\). For each parent \(\|D\|_1\) has a finite uniform bound by smoothness. Apply (TC1) to \(\operatorname{tr} D^{p+1}\) using the lifts above and let \(p\to\infty\). This yields \(M\le b K\), using \(H_{\overline{1/g}}^*H_{J_l}\) in the lifts. Near-unimodularity alone has not been substituted here.

## 3. First-norm formula

One can take a smooth periodic logarithm \(L\) of \(t^r g\) **in the bidisk algebra**. First take one logarithm of \(g(1)\), for example by radial contraction to its constant value at the origin and a finite succession of near-one quotients. Then integrate \(ir+(\partial_\theta g)/g\) in \(\theta\), whose integral over the period vanishes. For (WH2) take \(L=i\theta+2\pi i(e(\theta)-1)\). Write \(L_{>0}\) for the strictly positive frequency part. For any polynomial \(p(t)\) of degree below \(r\) with coefficients in \(A\) and \(p(0)=1\), put \(k=p\exp(-L_{>0})\). Then \(k\) has no negative modes, its zeroth coefficient is one and \(gk=t^{-r}p\exp(L-L_{>0})\) has only negative modes. Consequently
\[
 \boxed{\quad 1=F\left(-\int J k\,dm\right),\qquad
           M\le\int\!\int |J|\, |p|\, e^{-\Re L_{>0}}\,dm\,d\sigma .
       \quad}                                                       \tag{WH4}
\]
All integrals defining the column are in the algebra. The same test works after any smooth orientation-preserving reparametrization of the loop, with the logarithm recomputed. Even a bound only on the weighted integral on one exact norming law for each parent would suffice.

With Hilbert transform \(\mathcal H(t^j)=-i\operatorname{sgn}(j)t^j\),
\[
    -\Re L_{>0}=\tfrac12(\mathcal H\,\Im L-\Re L+\Re\widehat L(0)).
\]
The last two terms cost a factor at most \(b\) after exponentiation. The remaining exponential can have large integral even when \(\Re L\) is small. This explains why the dependence of \(J\) on the path matters. With uniform inversion the simple choice \(g=t^{-1}\), \(J=(t^{-1}-1)G\) for an inverse \(G\) gives both criteria with fixed costs. The unrestricted reverse estimates on a constructed family are the missing step.
