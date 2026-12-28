# R521. A common angular operator for pairs and doubling laws

28 December 2026. Endpoint. We combine the derivative identities of R516 in the two angular charts of the rotating lines in R465. This yields a right inverse for all right hand sides in the physical second-norm space of every full-support doubling angular probability, with norm depending only on the gap and doubling constant. It is the same coefficient construction on polynomials for all those laws of a fixed doubling bound. For arbitrary angular measures a precise extra square sum remains. The argument is for pairs.

## 1. Statement and angular square sum

Use \((z,w)=(\zeta,\lambda\zeta)\), \(\lambda\in\mathbb T\), and Haar \(m\) in \(\zeta\). For any angular probability \(\beta\) write \(X_\beta\) for the second-norm closure of the bidisk algebra in \(m\times\beta\) in these coordinates. Its elements have \(\zeta\)-coefficients in \(\mathcal P_n=\operatorname{span}(1,\lambda,\ldots,\lambda^n)\) in degree \(n\ge0\), and vanish in negative degrees. Use \(f_n(\lambda)\) for the homogeneous coefficients of any analytic \(f\). We sometimes use \(\|\cdot\|_\beta\) for the joint norm and for the angular norm on one coefficient. Write \(d\) for arc distance and, for \(B>2,\ l\ge1\), use
\[
 k_l(\theta)=l(1+l d(\theta,1))^{-B},\qquad
 w_l=k_l*\beta,\qquad
                 Q_\beta(f)^2=\sum_{l\ge1}\int |f_l|^2 w_l\,dm_\lambda .
\]
The kernels need not be normalized. Throughout let \(F\in A^{1\times2}\), \(\delta\le |F|\le1\) on the closed bidisk. For each fixed sufficiently large \(B\) there is a linear choice on polynomials \(h\) of analytic coefficients \(G_n\in\mathcal P_n^2\), satisfying \(FG=h\) in homogeneous coefficients, such that for every \(\beta\)
\[
 \boxed{\quad
   \left(\sum_{n\ge0}\|G_n\|_\beta^2\right)^{1/2}
        \le C_{\delta,B}
             \left(\|h\|_\beta+ Q_\beta(h)+Q_\beta(Fh)\right).
          \quad}                                                 \tag{AO1}
\]
Coefficients are chosen independently of \(\beta\), and a bound with infinite right side is vacuous. In fact the proof controls a pointwise angular function before integration. If \(\beta\) is doubling on the whole circle with constant \(D\), that is \(\beta(2I)\le D\beta(I)\) for every arc and its concentric double, then for \(B\) sufficiently large in terms of \(D\)
\[
         Q_\beta(f)\le C_D\|f\|_\beta .
\]
We give the proof below. Consequently
\[
           M_F:X_\beta^2\longrightarrow X_\beta
        \quad\text{has a right inverse of norm }\le C_{\delta,D}. \tag{AO2}
\]
The coefficients in (AO1) give the extension by density. This includes singular full-support doubling measures. No bounds for the reciprocal of an angular density are assumed.

## 2. The scalar and two one-sided derivatives

First assume the data extend with an inverse \(J\) across the closed bidisk. Normalize \(J(0,0)=F(0,0)^*/|F(0,0)|^2\), using a constant multiple of \(D_F=(-F_2,F_1)^{\mathsf T}\). Throughout, a prime means derivative in the complex disk variable \(\zeta\) on the ray with \(\lambda\) fixed. Set \(f=F(\zeta,\lambda\zeta)\), \(C=f^*/|f|^2\), \(u=\det(C,J)\). For every pointwise inverse \(Y\) of \(f\) set
\[
                  q_Y=\det(C,Y),\quad A_Y=-q_Y f'(C+Y).
\]
The formula (VC4) of R516 gives
\[
 \partial(uh)=a_Y+E_Y,\qquad
 \begin{cases}
 a_Y=h[\det(J,J')+\det(J,Y) f'(J+Y)]+h'\det(Y,J),\\
 E_Y=h A_Y+h' q_Y .
 \end{cases}                                                     \tag{AO3}
\]
Here \(h\) too is evaluated on the ray. In particular \(a_Y\) uses no conjugates and no derivative of \(Y\). The sign in the \(h'\) term uses \(\det(Y,J)=u-q_Y\).

Choose bounded inverses \(Y_+,Y_-\) using disk algebra division with a fixed bound \(K_\delta\). For \(Y_+\) solve in \(w\) at fixed \(z=\zeta\), and for \(Y_-\) solve in \(z\) at fixed \(w=\lambda\zeta\). Make these choices continuously in the parameter by local correction and partitions. We also need the angular derivative in the second choice. We specify this regularity in §3. In their respective charts the first choice is analytic in \(w\), the second in \(z\). It follows that
* \(a_+\) has only nonnegative \(\lambda\) frequencies at fixed \(\zeta\).
* At \(|\zeta|=r\), the coefficient in the \(\zeta\) angle of order \(n-1\) of \(a_-\) has only \(\lambda\) frequencies \(\le n\).

Indeed in the second chart hold \(w\) fixed and set \(z=w\lambda^{-1}\). The functions without primes have only nonpositive \(\lambda\) frequencies at fixed \(w\). Each prime has one extra factor \(\lambda\) times the derivative along \(w\mapsto(w/\lambda,w)\). Each term uses one prime. Returning to \(w=\lambda\zeta\) shifts the frequency by \(n-1\) on the indicated coefficient. This proves the second assertion even when the parameter dependence is not analytic.

## 3. Uniform estimates for the fields

We can arrange simultaneously
\[
   |Y_\pm|\le C_\delta,\qquad
   |\partial_\theta Y_\pm(\zeta,\lambda\zeta)|
                              \le C_\delta/(1-|\zeta|),\quad
                                    \lambda=e^{i\theta}.         \tag{AO4}
\]
For \(Y_+\) this is Cauchy's estimate in the solved coordinate. For \(Y_-\), at a fixed parameter \(w_0\) solve in \(z\) and divide that solution by its pairing with \(F(z,w)\) on a parameter disk of radius \(c_\delta(1-|w_0|)\). This is uniformly bounded there by Cauchy's estimate for \(F\) and the disk bound. Glue with a smooth partition in the open parameter disk with bounded overlap and first derivatives \(O_\delta((1-|w|)^{-1})\). Such a partition follows by covering the annuli \(2^{-j-1}\le1-|w|\le2^{-j}\) by disks on grids of mesh \(c_\delta 2^{-j}/100\), using bumps equal to one on the grid cells and supported in twice their circumscribed disks, then dividing by their sum. Only comparable annuli meet and the smaller interior radii can use a fixed finite cover. The pairing remains one because all local columns invert the same row. This proves (AO4), requiring these fields only on the interior.

Let \(Y_0\) be any uniformly bounded inverse analytic in \(\zeta\) at each fixed \(\lambda\), with measurable dependence on \(\lambda\), obtained by disk division and local correction. Then
\[
          H=h\det(Y_0,J)=h(u-q_{Y_0})
\]
is analytic in \(\zeta\), satisfies \(|H(0,\lambda)|\le C_\delta |h(0)|\), and \(uh-H\) on the boundary has norm at most \(C_\delta |h|\) pointwise. We seek analytic bidisk coefficients approximating \(H\). On each ray
\[
 \int_{\mathbb D} |H'-a_+|^2(1-|\zeta|)\,dA(\zeta)
                           \le C_\delta\int_{\mathbb T}|h|^2\,dm. \tag{AO5}
\]
Indeed (AO3) gives \(H'-a_+=E_+-\partial(h q_{Y_0})\). Its modulus is at most \(C_\delta(|f'h|+|Y_0' h|+|h'|)\). For a bounded analytic column \(V\) on the ray, \(V'h=(Vh)'-V h'\), and the usual monomial identity bounds \(\int |h'|^2(1-|\zeta|)\,dA\) by its boundary squared norm. This proves (AO5) with a constant uniform in \(\lambda\). We use normalized planar area.

Put \(W=(h f',h')\). For the transition \(a_+-a_-=E_- - E_+\), (AO3)–(AO4) imply
\[
   |\partial_\theta(a_+-a_-)|
          \le C_\delta\left((1-r)^{-1}|W|+|\partial_\theta W|\right)
                           \qquad(r=|\zeta|<1).                  \tag{AO6}
\]
Indeed the difference is a linear combination of entries of \(W\) with coefficients smooth in the bounded \(f,C,Y_\pm\) on the gap set, with angular first derivatives bounded by \(C_\delta/(1-r)\). No derivative of the initial \(J\) occurs in this estimate.

## 4. One polynomial per total degree

Fix an integer \(\alpha>B+4\). For \(n\ge1\) let
\[
 \mathfrak B_n b(\lambda)=
 \frac{2\int_0^1 r^n(1-r)^\alpha
                   \widehat b_r(n-1,\lambda)\,dr}
      {n c_n},\qquad
           c_n=2\int_0^1 r^{2n-1}(1-r)^\alpha\,dr
                                      \asymp_\alpha n^{-1-\alpha}.
\]
The Fourier coefficient here is in the angle of \(\zeta\). Thus \(\mathfrak B_n H'=H_n\). By Cauchy–Schwarz with measure \(2r(1-r)dr\),
\[
             \sum_{n\ge1}|\mathfrak B_n b|^2
                        \le C_\alpha\int |b|^2(1-|\zeta|)\,dA . \tag{AO7}
\]
Indeed the norm squared of the functional on one Fourier coefficient costs
\(2(nc_n)^{-2}\int_0^1 r^{2n-1}(1-r)^{2\alpha-1}\,dr=O_\alpha(1)\).
The integral estimates follow by the beta integral or by rescaling \(1-r\).

For dyadic \(N\ge1\), let \(T_N\) act in the angular variable with multiplier \(\vartheta(k/N)\), where \(\vartheta\) is smooth, zero on \((-\infty,1/2]\), and one on \([1,\infty)\). For \(N\le n<2N\) put
\[
       p_n=\mathfrak B_n a_+-T_N\mathfrak B_n(a_+-a_-).
                                                                    \tag{AO8}
\]
Then \(p_n\in\mathcal P_n\) by the two supports in §2. Indeed the negative frequencies retain only the first function there and the frequencies above \(n\) only the second. Take \(p_0=0\). The field \(a_\pm\) for the given smooth data is bounded for fixed \(J,h\), and the high term in (AO8) may be evaluated by the convergent angular decomposition of §5. By (AO5), (AO7), the \(\ell^2\) error between \(H_n\) and the first term is bounded at each \(\lambda\) by the ray second norm of \(h\) times a fixed constant. It remains to estimate the angular transition.

## 5. The high angular projection

For a trigonometric polynomial \(Q\) of degree at most \(l\), including two-sided polynomials, and each \(D_0\ge1\),
\[
 \int (|Q|^2+l^{-2}|\partial_\theta Q|^2) w_{D_0}\,dm_\lambda
         \le C_B(1+l/D_0)^B\int |Q|^2 w_l\,dm_\lambda.           \tag{AO9}
\]
To see this, convolve with a smooth cutoff equal to one through \(l\). Its kernel and its derivative divided by \(l\) are bounded by \(C_B k_l\) by repeated finite differences. Use Cauchy–Schwarz and \(k_l*k_{D_0}\le C_B k_{\min(l,D_0)}\), then compare that last kernel with \(k_l\). For the convolution estimate split the integral according to which distance is at least half the separation, using the bounded first norms. If the separation is below the reciprocal of the smaller parameter, use the smaller kernel's supremum bound instead. The estimate holds for vector \(Q\) as well.

The smooth multiplier \(T_N\) is the sum over \(D_0=N,2N,4N,\ldots\) of multipliers \(\vartheta(k/D_0)-\vartheta(k/(2D_0))\). Each applied to a differentiable function \(b\) has pointwise modulus at most
\[
                  C_B D_0^{-1} k_{D_0}*|\partial_\theta b|.
\]
Indeed divide the smooth annular symbol by \(ik\) and use the same kernel estimate. This also defines the high term after radial integration, by absolute bounds or first by truncation and passage in norm. For fixed \(r<1\) use the second norm in the \(\zeta\) angle and \(\beta\) together. Write
\[
       W=\sum_{l\ge1}\zeta^{l-1} W_{l-1}(\lambda),\qquad
                   \deg W_{l-1}\le l,\qquad
       a_l^2=l^{-2}\int |W_{l-1}|^2 w_l\,dm_\lambda .
\]
Here \(W_{l-1}\) refers only to the coefficient in the ray variable. Applying (AO6), (AO9), Parseval in the ray angle and summing \(D_0^{-1}\) gives, with \(x=1-r\),
\[
 \|T_N(a_+-a_-)(r)\|_{m\times\beta}
   \le \frac{C_{\delta,B}}{N}
     \left(\sum_{l\ge1}r^{2l-2}(x^{-1}+l)^2
                      (1+l/N)^B l^2 a_l^2\right)^{1/2}.         \tag{AO10}
\]
In the first step one uses the square of the kernel convolution bound integrated against \(\beta\), hence \(w_{D_0}\) rather than \(\beta\) on the right. No angular smoothness of the law is used. Also
\[
                \sum_l a_l^2
                      \le C_B\big(Q_\beta(Fh)^2+Q_\beta(h)^2\big).
                                                                    \tag{AO11}
\]
For this last assertion we need care about the product \(f h'\). We justify it separately in §6, including the possible constant coefficient of \(h\).

## 6. Product estimate and radial summation

For (AO11) use \(f'h=(fh)'-fh'\). The terms \((fh)',h'\) are immediate since their coefficient of index \(l-1\) is \(l\) times the corresponding coefficient of degree \(l\). Multiplication by \(f\) is bounded on the sequence norm
\[
                   \sum_{l\ge1} l^{-2}\|b_{l-1}\|_{2,w_l}^2 .
\]
In fact group \(l\) in \([L,2L)\) for dyadic \(L\). Within a group \(w_l\asymp_B w_L\). An input group \(J\) can contribute to an output group \(L\) only for \(J\le L\), by analyticity in \(\zeta\). Since \(w_L\le (L/J)w_J\), and multiplication by \(f\) contracts the full ray second norm at each \(\lambda\), the group norm of the output from that input, including the reciprocal degree, is at most \(C_B(J/L)^{1/2}\) times the input group norm. This geometric sequence is summable. This proves (AO11), with no extra term from the constant of \(h\). In particular the term \(f' h(0)\) remains included in the product derivative when \(h\) is constant.

For \(N\le n<2N\), take the joint \(\ell^2\) and \(L^2(\beta)\) norm of \(T_N\mathfrak B_n(a_+-a_-)\) in that group. Minkowski and Parseval in the ray angle bound it by
\[
       C_\alpha N^\alpha\int_0^1 r^N(1-r)^\alpha
                             \|T_N(a_+-a_-)(r)\|_{m\times\beta}\,dr .
\]
Use (AO10) and split its sum at dyadic \(L\le l<2L\). The factor for the group \((\sum_{L\le l<2L}a_l^2)^{1/2}\) is at most
\[
 \begin{split}
 C_{\delta,B,\alpha} N^{\alpha-1} L(1+L/N)^{B/2}
     \int_0^1 r^{N+L-1}(1-r)^\alpha((1-r)^{-1}+2L)\,dr
     \ \le\ C_{\delta,B,\alpha}
              (L/N)(1+L/N)^{B/2-\alpha}.
 \end{split}
\]
The last expression is summable on the dyadic ratio in both directions. Thus the total transition cost in second norm is bounded by \(C_{\delta,B,\alpha}(\sum_l a_l^2)^{1/2}\). This argument also justifies passage from finite angular cutoffs in (AO8), since the tail of \(\sum D_0^{-1}\) tends to zero for each \(N\) and the estimates give a summable squared majorant over \(N\).

By (AO5)–(AO8), including the constant coefficient of \(H\), the series \(p=\sum\zeta^n p_n\) satisfies
\[
           \|uh-p\|_\beta
                \le C_{\delta,B}
                          (\|h\|_\beta+Q_\beta(h)+Q_\beta(Fh)).
\]
Here take any fixed integer \(\alpha>B+4\) depending only on \(B\). The construction is linear in \(h\). It defines an analytic coefficient series since the polynomials \(p_n\) have the precise angular supports, and for Haar the right side is finite. Now \(G=hJ-D_F p=C h+D_F(uh-p)\) proves (AO1) for the smooth data. In particular the equation follows without any norm assumption at an individual singular law. When (AO1) is finite, equality in \(X_\beta\) follows from the coefficient identity and contractivity of multiplication by \(F\) there.

For general data first construct these linear choices for \(F(\tau z,\tau w)\) as \(\tau\uparrow1\), with the same constants. On the countable set of input monomials all output homogeneous coefficients are bounded by the Haar estimate. Take a common diagonal subsequence and extend linearly on polynomials. The equations pass coefficientwise. For each fixed polynomial \(h\) and \(\beta\), to pass (AO1) it suffices to have convergence of \(Q_\beta(F(\tau\cdot)h)\) when \(Q_\beta(Fh)\) is finite. Write
\[
              F(\tau\cdot)h=(Fh)(\tau\cdot)
                        + F(\tau\cdot)(h-h(\tau\cdot)).
\]
The first term converges in the square sum by dominated convergence. For a fixed monomial \(z^j w^k\), multiplication by it with input \(F(\tau\cdot)\) costs at most
\[
 C_{j,k,B}\left(1+\sum_{l\ge1} l\,\tau^{2l}
                            \int|F_l|^2\,dm_\lambda\right)^{1/2}
                   \le C_{j,k,B}(1-\tau)^{-1/2}
\]
in \(Q_\beta\), since \(w_l\le l\) and the Haar squares sum to at most one. Each coefficient of \(h-h(\tau\cdot)\) is \(O_h(1-\tau)\). This proves the required convergence. Lower semicontinuity on the left is termwise Fatou. The chosen subsequence used only Haar, so the assertion holds simultaneously for all laws.

## 7. Doubling verification

Let \(I_l(v)\) be the arc of radius \(1/l\) centered at \(v\), and write \(W_l(v)=l\beta(I_l(v))\). By doubling, for some \(s=s(D)\) and constant \(C_D\),
\[
     W_l(v)\le C_D(1+l d(v,u))^s W_l(u).
\]
Also \(w_l\le C_D W_l\) if \(B>s+2\), by dyadic annuli. We show
\[
         \int |Q|^2 W_l\,dm_\lambda\le C_D\int |Q|^2\,d\beta
                                    \qquad(\deg Q\le l).        \tag{AO12}
\]
Fix \(A_0>s+3\), and set
\(Q^\#(v)=\sup_u |Q(u)|/(1+l d(v,u))^{A_0}\).
By the smooth reproducing kernel bound of (AO9) with arbitrarily large decay,
\[
       Q^\#(v)\le C\int l(1+l d(v,u))^{-A_0}|Q(u)|\,dm_\lambda(u),
 \qquad
       \sup_{d(v,u)\le1/l}|\partial_\theta Q(u)|
                                                    \le C l Q^\#(v).
\]
For the first inequality use \(1+l d(v,u)\le(1+l d(v,x))(1+l d(x,u))\) at the reproducing center \(x\) before taking the supremum. The second follows by the differentiated kernel, taking decay larger than \(A_0+2\). Hence \(\int (Q^\#)^2 W_l\,dm_\lambda\le C_D\int |Q|^2W_l\,dm_\lambda\), by Cauchy–Schwarz and the displayed weight comparison. For \(d(v,u)\le\epsilon/l,\ 0<\epsilon<1\), one has
\[
                   |Q(v)|^2\le2|Q(u)|^2+C\epsilon^2(Q^\#(v))^2.
\]
Average \(u\) there against normalized \(\beta\), then integrate \(v\) with \(W_l\,dm_\lambda\). The first term costs at most \(C_{D,\epsilon}\int|Q|^2d\beta\) by doubling at the two radii and the length of the small arc. In the second term the factor is still \(C\epsilon^2\). Choose \(\epsilon\) small depending only on \(D\) and absorb. This proves (AO12), the claimed \(Q_\beta\) estimate and (AO2). The proof uses centers throughout the circle. Doubling only on a proper closed support would not give the required weight comparison.

## 8. What this leaves open

For \(h=1\) the only extra term in (AO1) is \(Q_\beta(F)\). It uses angular averaging at the reciprocal homogeneous degree. Uniform boundedness of \(F\) controls \(\sum_l |F_l(\lambda)|^2\) at every angle, but integrating each summand against a different weight \(w_l\) is an extra requirement. This operator estimate does not establish uniform division for arbitrary angular laws, nor does it bound the algebra norm of the output. A concrete next test is whether one can localize transitions to avoid the frequencies where these angular averages become large.
