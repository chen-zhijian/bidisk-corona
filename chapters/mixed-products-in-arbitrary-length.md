# Chapter 16. Mixed products in arbitrary length

[The bidisk corona problem](../README.md) · Volume III. Approximation and weighted division

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/weighted-division.html#chapter-mixed-products-in-arbitrary-length) · [PDF](../books/weighted-division.pdf#page=412) · [LaTeX](../books/weighted-division.tex) · [Bibliography](../references.md)

For arbitrary finite row length the target in the main product theorem is the scalar one. The argument reduces the weighted estimate to moments involving three factors. Bounds on abstract moments alone can incur a logarithmic loss. Localization in the output scales and cancellation in the alternating derivative product remove this loss for the specified mixed products.

- [§16.1 Separated products and the first exterior estimates](#section-separated-products-and-the-first-exterior-estimates)
- [§16.2 Scalar reduction and triple moments](#section-scalar-reduction-and-triple-moments)
- [§16.3 Localization in the output scales](#section-localization-in-the-output-scales)
- [§16.4 Alternating derivatives and lacunary products](#section-alternating-derivatives-and-lacunary-products)
- [§16.5 Logarithmic averages and mixed polynomial products](#section-logarithmic-averages-and-mixed-polynomial-products)

<a id="section-separated-products-and-the-first-exterior-estimates"></a>

## 16.1. Separated products and the first exterior estimates

Analytic square majorants and boundary discrepancy estimates first give a pair result on long separated products. The local energy argument distinguishes the derivatives of the kernel coefficients from derivatives of arbitrary smooth extensions.

<a id="proposition-analytic-square-majorants-and-the-separated-products"></a>

### Proposition 16.1.1. Analytic square majorants and the separated products

We test a strengthening of the differential hypotheses in [Proposition 4.3.2](extremal-probabilities.md#proposition-a-class-of-bounded-tests-on-the-signed-process-hull)–[Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) and [Proposition 31.2.3](cyclic-jets-and-extremal-polynomials.md#proposition-common-divisor-tests-do-not-control-general-one-sided-distance) motivated by [Proposition 21.2.6](local-cells-and-extension-metrics.md#proposition-one-analytic-inverse-with-variance-control-at-every-center). In [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) there are bounded plurisubharmonic majorants for the Levi forms. For an admissible choice of the powers in that example, **every** majorant which is the squared length of a bounded analytic column costs at least a constant times the full divergent quantity, in squared norm. The estimate is independent of the column dimension. We prove a sampling inequality that explains this distinction. This does not establish a distance estimate for the strengthened hypotheses.

<a id="part-analytic-square-majorants-and-the-separated-why-test-this-condition"></a>

#### (i) Why test this condition?

Write $\mathcal L u[v]=\sum u_{j\bar l}v_j\bar v_l$, including for complex $u$. For a pair row $F$ with $\delta\le |F|\le1$, let $J$ be any analytic inverse. Set $u=\det(F^*/|F|^2,J)$. [(21.2.24)](local-cells-and-extension-metrics.md#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in) along every complex line gives

<a id="equation-analytic-square-majorants-and-the-separated-products-why-test-this-condition"></a>

$$
|\bar\partial_{\bar v}u|^2+|\mathcal L u[v]|
                    \le C_\delta |\partial_v F|^2.
\tag{16.1.1}
$$

 Indeed the derivative of the conjugated determinant in the holomorphic direction vanishes, and the remaining derivative of the scalar denominator costs at most $C_\delta|\partial_v F|$. All choices of inverse give the same two derivatives. A bound for distance to the bidisk algebra from such inequalities with a general bounded analytic column in place of $F$ would in particular give inversion for pairs, by $J=F^*/|F|^2+uD_F$. It would suffice for smooth data and $u$ on the closed bidisk by dilation. The scalar here can be complex.

<a id="part-analytic-square-majorants-and-the-separated-a-sampling-estimate"></a>

#### (ii) A sampling estimate

Write $m$ for product Haar. Use successive strictly positive trigonometric polynomial probability factors with all nonconstant frequencies strictly mixed, dilated by substituting $z^M,w^M$. Each factor may have a different base polynomial. Between finite groups of factors insert any finite number of increasing carrier indices $k_i$. Denote the density formed from the factors strictly before $k_i$ by $\rho_i$, the final product by $\rho$. The word of factors and carriers is finite. At each step the new integer may be required to exceed a lower bound depending on past choices. For all sufficiently separated choices in this sense,

<a id="equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate"></a>

$$
\boxed{\quad
 \sum_i\int\left|k_i^{-1}(\mathcal R P)(e^{-1/k_i}\zeta,
                         e^{-1/k_i}\omega)\right|^2\rho_i\,dm
                  \le C\|P\|_\infty^2,\quad
 \mathcal R=z\partial_z+w\partial_w .\quad}
\tag{16.1.2}
$$

 Here $P$ is any bounded analytic Hilbert column, with no degree restriction or dependence of the choices on $P$. The constant is absolute. Full and partial products have mass one and represent the origin by the last nonconstant frequency rule. This rule follows by taking each factor power larger than the sum of all previous coordinate degrees.

We give details because [(16.1.2)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate) uses the partial densities on the left and the full one for orthogonality. Normalize $\|P\|_\infty\le1$ and work with the $L^2(m)$ boundary function, approximating by dilations if necessary. On the simultaneous rotation $(\zeta,\omega)\mapsto(t\zeta,t\omega)$ the indicated multiplier is $x e^{-x}$, $x=d/k_i$ for total degree $d\ge0$. Set $\epsilon_i=2^{-i}$ for indices starting at one. Before choosing $k_i$, choose a real Lipschitz function $m_i$ supported in $[a_i,b_i]\subset(0,\infty)$, of modulus at most one, with

$$
\sup_{x\ge0}|m_i(x)-x e^{-x}|
        \le\epsilon_i/(1+\|\rho_i\|_\infty)^{1/2}.
$$

 Use the multiplier $T_i=m_i(d/k_i)$ on all integer total frequencies. It is a selfadjoint contraction in unweighted second norm. The error of replacing the summand function in [(16.1.2)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate) by $T_iP$ is at most $\epsilon_i$ in $L^2(\rho_i m)$. Increase $k_i$ to ensure both

<a id="equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-2"></a>

$$
\|[T_i,\rho_i]\|_{2\to2}\le\epsilon_i,\qquad
 \|[T_i,\sqrt{\rho_i}]\|_{2\to2}\le\epsilon_i,
\tag{16.1.3}
$$

 where the functions act by multiplication. For a monomial of total degree $d_0$ the bound is ${\rm Lip}(m_i)|d_0|/k_i$, by Fourier translation. Approximate the continuous functions uniformly by fixed trigonometric polynomials first. This also proves the bounds for Hilbert columns.

For $V=T_iP$ or $T_i^2P$ the total degrees lie in $[a_i k_i,b_i k_i]$, with both coordinate degrees nonnegative. Impose the following two further conditions.

- The lower end of each band exceeds the upper ends of all preceding bands plus twice the sum of coordinate degree bounds of all preceding factors, plus one.

- Every future factor power exceeds the largest preceding band upper end plus the sum of preceding coordinate degree bounds, plus one.

They are possible in order. It follows that

<a id="equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-3"></a>

$$
\int\langle P,V\rangle\rho\,dm=\int\langle P,V\rangle\rho_i\,dm,
 \qquad \|V\|_{2,\rho}=\|V\|_{2,\rho_i}.
\tag{16.1.4}
$$

 Indeed any term using a future factor has, in its last nonconstant factor, opposite signs of magnitudes exceeding the possible contributions of the earlier densities and of $V$. In the pairing it would require a negative coordinate degree from $P$. For the norm, $V$ in place of $P$ works as well. Polynomial approximation in second norm justifies the unrestricted first argument $P$. Moreover the spaces of analytic polynomials in the different indicated bands are mutually orthogonal in $L^2(\rho m)$. Eliminate future factors for the later band by [(16.1.4)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-3), then the total degree gap excludes all remaining terms.

Let $X^2=\sum_i\|T_iP\|_{2,\rho_i}^2$. By [(16.1.3)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-2), moving one $T_i$ across $\rho_i$ costs at most $\epsilon_i$ in each quadratic form. Also $\|T_i^2P\|_{2,\rho_i}\le\|T_iP\|_{2,\rho_i}+\epsilon_i$, using the square root commutator. Hence

$$
X^2\le 1+\left|\int\left\langle P,\sum_i T_i^2P\right\rangle\rho\,dm\right|
       \le 1+\|P\|_{2,\rho}(X+1)\le X+2 .
$$

 Thus $X\le2$ and [(16.1.2)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate) holds for example with $C=9$. This proof also yields the intermediate estimate with arbitrary compactly supported Lipschitz band profiles of modulus at most one, chosen successively before their corresponding $k_i$.

<a id="part-analytic-square-majorants-and-the-separated-application-to"></a>

#### (iii) Application to [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull)

Retain the notation of [(4.3.16)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables)–[(4.3.26)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) there. All extra choices in [Proposition 16.1.1(ii)](#part-analytic-square-majorants-and-the-separated-a-sampling-estimate) are lower bounds on new integers and can be made together with those in [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull), including the intervening $N_i$. In particular for the past cutoff $\widehat C_i$ already substituted in earlier variables,

$$
\int|\widehat C_i|^2\rho_i\,dm\ge3/4 .
$$

 This uses just the no-alias condition on the earlier substitutions in [(4.3.19)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials). At the carrier, $A_i=\eta(zw)^{k_i}\widehat C_i$ is analytic after clearing. Since the Laurent polynomial $\widehat C_i$ is fixed at this step, as $k_i$ increases we have uniformly on the torus

$$
k_i^{-1}(\mathcal R A_i)(e^{-1/k_i}\zeta,e^{-1/k_i}\omega)
   =\eta(\zeta\omega)^{k_i}
                   (2e^{-2}\widehat C_i(\zeta,\omega)+o(1)).
$$

 Indeed each previously fixed monomial has the multiplier $(2+d/k_i)e^{-(2+d/k_i)}$. Choose the error inside the parentheses at most $e^{-2}/2$. For $g_0=\eta^{p-2}\sum|A_i|^2$ this gives

<a id="equation-analytic-square-majorants-and-the-separated-products-application-to"></a>

$$
\mathcal L g_0\le\mathcal L |P|^2
          \quad\Longrightarrow\quad
 \|P\|_\infty^2\ge c n\eta^p,
\tag{16.1.5}
$$

 by evaluating the Levi forms at those radii in direction $(z,w)$, keeping summand $i$, dividing by $k_i^2$, integrating against $\rho_i$, and summing [(16.1.2)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate). The reverse order of magnitude is attained by $P=\eta^{p/2-1}(A_i)_i$ since $|A_i|\le\eta$ throughout. The fixed rescaling to $g$ in [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) only changes the constants. Thus even just the Levi part of [(16.1.1)](#equation-analytic-square-majorants-and-the-separated-products-why-test-this-condition) for this particular smooth extension requires a diverging squared norm.

This test leaves two distinctions. A different extension of the same boundary values might have a better estimate. Also [(16.1.2)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate) detects derivatives between the density factors, not arbitrary concentration at the same scales as those factors. A related question concerns the signed discrepancy between a product law and Haar, summed at the scales of the factors themselves under [(16.1.1)](#equation-analytic-square-majorants-and-the-separated-products-why-test-this-condition).

<a id="proposition-boundary-discrepancy-under-analytic-levi-control"></a>

### Proposition 16.1.2. Boundary discrepancy under analytic Levi control

We now test the boundary values themselves, allowing all smooth extensions, on long separated products of a fixed mixed origin density. A scalar Levi bound by the squared derivative of a bounded analytic column gives a uniform discrepancy bound there, even for complex scalars and without any first derivative assumption. This answers the final test of [Proposition 16.1.1](#proposition-analytic-square-majorants-and-the-separated-products) for these products. It excludes the large discrepancy in [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) for every such extension. It does not treat all origin laws or all annihilators.

<a id="part-boundary-discrepancy-under-analytic-levi-control-statement"></a>

#### (i) Statement

Let $r$ be a strictly positive trigonometric polynomial on $\mathbb T^2$ with constant coefficient one and all remaining frequencies strictly mixed. Put

$$
r_i(\zeta,\omega)=r(\zeta^{M_i},\omega^{M_i}),\quad
 \rho_0=1,\quad \rho_i=\prod_{h\le i}r_h,\quad
 \nu_i=\rho_i-\rho_{i-1}.
$$

 The subscript convention for partial products here includes the indicated factor. At each step require $M_i$ sufficiently large depending on $r,i$ and the earlier integers only. For every finite length $n$, any such choices, any bounded analytic Hilbert column $P$ on the bidisk, and any complex $u$ of class $C^2$ on the closed bidisk satisfying

<a id="equation-boundary-discrepancy-under-analytic-levi-control-statement"></a>

$$
|\mathcal L u[v]|\le|\partial_v P|^2
\tag{16.1.6}
$$

 at every interior point and in all complex directions, one has

<a id="equation-boundary-discrepancy-under-analytic-levi-control-statement-2"></a>

$$
\boxed{\quad
 \left|\int u\rho_n\,dm-u(0,0)\right|\le C_r\|P\|_\infty^2 .
 \quad}
\tag{16.1.7}
$$

 Here $m$ is product Haar and the Levi notation is that of [Proposition 16.1.1](#proposition-analytic-square-majorants-and-the-separated-products). The constant is independent of the length, all integers, dimension, $P$, and $u$. The same argument allows $r$ chosen at each step from a fixed finite set. It is enough to prove the assertion for smooth $P$ by dilating $u,P$ together. The proof uses positivity of the partial products and the mixed signs separately.

<a id="part-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor-scales"></a>

#### (ii) Local analytic energy at all factor scales

Write $P_{x,y}=P(e^{-x}\zeta,e^{-y}\omega)$, and write $D_1=z\partial_z,\ D_2=w\partial_w$ acting before evaluation. Put $x_1=x,\ x_2=y$. We use, for a fixed absolute $c>0$ sufficiently small, the estimate

<a id="equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor"></a>

$$
\sum_{i=1}^n M_i^2\iint_{(0,\infty)^2} e^{-cM_i(x+y)}
    \sum_{j=1}^2 \int |x_j(D_j P)_{x,y}|^2\rho_{i-1}\,dm\,dx\,dy
                         \le C_c\|P\|_\infty^2 .
\tag{16.1.8}
$$

 We justify the uniformity in the parameters here. Normalize the norm to one. With $s=M_i x,\ t=M_i y$, the two multipliers in the integrand have the profiles

$$
m_{s,t}(X,Y)=s X e^{-sX-tY}
                \quad\text{or}\quad tY e^{-sX-tY}
$$

 on nonnegative coordinate degrees divided by $M_i$. They have modulus at most one. For each $i$ choose a compact square $K_i\subset(0,\infty)^2$ with $\|\rho_{i-1}\|_\infty\int_{K_i^c} e^{-c(s+t)}\,ds\,dt\le 2^{-i}$ where the complement is in the positive quadrant. Off $K_i$ the unweighted contraction proves a summable error bound.

On $K_i$, cut all profiles down to $a_i\le X+Y\le b_i$, $0<a_i<b_i<\infty$, by a Lipschitz cutoff, to uniform error $\le 2^{-i}/(1+\|\rho_{i-1}\|_\infty)^{1/2}$. This is possible by uniform decay and vanishing at zero. The cut profiles admit uniformly Lipschitz real extensions of modulus at most one to $\mathbb R^2$ for this step, for instance by replacing each variable by its positive part. Choose the frequency $M_i$ so large that for these entire families the two commutators in [(16.1.3)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-2) with $\rho_{i-1},\sqrt{\rho_{i-1}}$ have norm at most $2^{-i}$. For a monomial the bound is the Lipschitz constant times the Euclidean frequency length divided by $M_i$.

For clarity, the carrier $M_i$ now coincides with a density factor. Thus the use of the full density in [(16.1.4)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-3) requires an adjustment. Instead of $\rho_n$, for a sum of bands we cannot simply discard the simultaneous factor at every band. We give the required comparison in [Proposition 16.1.2(iii)](#part-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor) below.

<a id="part-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor"></a>

#### (iii) Removing a simultaneous factor

For each fixed $s,t>0$ and one of the profiles, let $T_i$ be the cut multiplier from [Proposition 16.1.2(ii)](#part-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor-scales), taken to be zero for $(s,t)\notin K_i$. Require that the lower band edge $a_i M_i$ exceed all earlier upper edges plus twice the sum of earlier coordinate degree bounds plus one. Require also that $M_i$ itself exceed all earlier upper edges plus the sum of earlier coordinate degree bounds plus one. Write

$$
W_i=T_i^2P,\qquad V_i=W_i/r_i .
$$

 Unlike $W_i$, $V_i$ need not be analytic. In the pairing against $\rho_n$ its denominator cancels the simultaneous factor exactly. Thus

<a id="equation-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor"></a>

$$
\begin{aligned}
  \int\langle P,V_i\rangle\rho_n\,dm
                  &=\int\langle P,W_i\rangle\rho_{i-1}\,dm,\\
  \|V_i\|_{2,\rho_n}^2&\le(\min r)^{-1}\|W_i\|_{2,\rho_{i-1}}^2,
       \qquad \langle V_i,V_j\rangle_{2,\rho_n}=0\quad(i\ne j).
 \end{aligned}
\tag{16.1.9}
$$

 Indeed the first equality follows by the last strictly mixed frequency rule as in [(16.1.4)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-3), now with factor $i$ deleted. For the norm, first bound one reciprocal by $(\min r)^{-1}$ and apply the rule to $|W_i|^2$. For distinct indices both corresponding factors cancel. Eliminate all factors after the later band by the mixed frequency rule, then use the total degree gap against all the remaining factors. This proves the orthogonality even though $V_i$ themselves are not band limited.

For $X^2=\sum\|T_iP\|_{2,\rho_{i-1}}^2$, the two commutator estimates as in [Proposition 16.1.1](#proposition-analytic-square-majorants-and-the-separated-products) now give

$$
X^2\le1+\left|\int\left\langle P,\sum_i V_i\right\rangle\rho_n\,dm\right|
                \le1+(\min r)^{-1/2}(X+1).
$$

 This is uniform in $s,t$. Adding the summable cutoff errors and integrating with weight $e^{-c(s+t)}$ proves [(16.1.8)](#equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor), where the notation $C_c$ in [(16.1.8)](#equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor) also allows dependence on $\min r$.

<a id="part-boundary-discrepancy-under-analytic-levi-control-a-radial-identity"></a>

#### (iv) A radial identity

Let $U(t)=u_{t,t}$, and $\mathcal A=\partial_{\theta_1}+\partial_{\theta_2}$ on the two circles. Write $v=(e^{-t}\zeta,e^{-t}\omega)$. Restricting to a common complex dilation gives

$$
U''(t)+\mathcal A^2 U(t)=4\mathcal L u[v]
$$

 with derivatives of $u$ evaluated at $v$. Choose a smooth decreasing cutoff $0\le\chi\le1$, equal to one on $[0,1]$ and zero on $[2,\infty)$. Set

$$
q(t)=1+\sum_i\chi(M_i t)\nu_i .
$$

 This is a convex combination of the partial densities since the coefficients decrease with $i$. Thus $q\ge0$, $q(0)=\rho_n$, and $q=1$ for large $t$. Two integrations by parts using $t q$ give

<a id="equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity"></a>

$$
\begin{aligned}
  \int u\rho_n\,dm-u(0,0)
    &=4\int_0^\infty t\int \mathcal L u[v]q(t)\,dm\,dt
                                   -\sum_i E_i(u),\\
  E_i(u)&=\int_0^\infty \int U(t)
     \left[(t\chi(M_i t))''\nu_i+t\chi(M_i t)\mathcal A^2\nu_i\right]\,dm\,dt .
 \end{aligned}
\tag{16.1.10}
$$

 At infinity $U(t)\to u(0,0)$ and $tU'(t)\to0$. The signs can also be checked for the constant density by the ordinary radial Green identity.

<a id="part-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder"></a>

#### (v) The mixed remainder

For a fixed $i$ write $M=M_i$, $R=\rho_{i-1}$. The bracket in [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) has only strictly mixed frequencies, each with both magnitudes at least $M/2$, by increasing $M$ if needed. It vanishes unless $0\le t\le 2/M$. For $p,q'>0$, Fourier coefficients satisfy

<a id="equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder"></a>

$$
\widehat U(t)(p,-q')
   =4\int_t^\infty\!\!\int_t^\infty
      e^{-p(x-t)-q'(y-t)}
       \widehat{(z\bar w u_{z\bar w})_{x,y}}(p,-q')\,dx\,dy .
\tag{16.1.11}
$$

 Indeed on that coefficient $z\partial_z,\bar w\bar\partial_w$ are $(p-\partial_x)/2,(q'-\partial_y)/2$. Integrate each equation toward infinity using boundedness and the positive exponents. With signs reversed use $\bar z w u_{w\bar z}$. From [(16.1.6)](#equation-boundary-discrepancy-under-analytic-levi-control-statement), polarization with two coordinate vectors, scaled separately to balance their $P$ derivatives, gives

<a id="equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-2"></a>

$$
|z\bar w u_{z\bar w}|+|\bar z w u_{w\bar z}|
                                 \le 4|D_1 P||D_2 P| .
\tag{16.1.12}
$$

 This does not require a Hermitian Levi matrix for $u$. One can isolate each cross coefficient by Fourier extraction in the phase of the second vector and then minimize over its length, using a limit for zero lengths.

We record the weight estimate in applying [(16.1.11)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder). For $x,y\ge t$, retain either orientation of the mixed frequencies in the bracket in [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity), and multiply each frequency $(h,k)$ by $e^{-|h|(x-t)-|k|(y-t)}$. The resulting function on the torus has modulus at most

<a id="equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3"></a>

$$
C_r t M^2 e^{-c M(x+y)} R(\zeta,\omega).
\tag{16.1.13}
$$

 To see this, the scalar derivatives of $t\chi(Mt)$ in the bracket cost at most $C t M^2$, since the second derivative is supported where $Mt\ge1$. Expand each nonconstant monomial of $r_i$ separately. Its signs determine the signs even after multiplication by $R$. After removing its own damping, the operation on $R$ is a complex shift of this fixed Laurent polynomial by signed amounts $x-t,y-t$. The same holds for $\mathcal A R,\mathcal A^2R$ in the product rule, while differentiating the new monomial costs at most $C_r M$ per derivative. For $a,b\ge0$ and either choice of signs the shifted $R$ is bounded by

$$
R(\zeta,\omega)+C_R(a+b)e^{C_R(a+b)}
$$

 at shifts $a,b$, by its finite expansion. Its first and second angular derivatives after the shift are bounded by $C_R e^{C_R(a+b)}$. Since $\min R>0$, by taking $M$ large enough the shifted $R$ and the two derivatives divided by $M,M^2$ respectively are each bounded by $2R(\zeta,\omega)e^{M(a+b)/2}$. Now the new monomial gives at least $e^{-M(a+b)}$ damping. With $a=x-t,\ b=y-t,\ Mt\le2$, this proves [(16.1.13)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3), for instance with $c=1/4$.

Combining [(16.1.11)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder)–[(16.1.13)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3) and integrating first over $0\le t\le\min(x,y,2/M)$ yields

$$
|E_i(u)|\le C_r M^2\iint e^{-c M(x+y)}\min(x,y)^2
       \int |(D_1P)_{x,y}|\,|(D_2P)_{x,y}|R\,dm\,dx\,dy .
$$

 Since $\min(x,y)^2\le xy$, [(16.1.8)](#equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor) gives

<a id="equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-4"></a>

$$
\sum_i|E_i(u)|\le C_r\|P\|_\infty^2 .
\tag{16.1.14}
$$

<a id="part-boundary-discrepancy-under-analytic-levi-control-the-positive-part-and-scope"></a>

#### (vi) The positive part and scope

First apply [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity), [(16.1.14)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-4) to $u=|P|^2$. The boundary difference has modulus at most $\|P\|_\infty^2$. Hence

$$
4\int_0^\infty t\int|\partial_v P|^2 q(t)\,dm\,dt
                                               \le C_r\|P\|_\infty^2 .
$$

 Apply [(16.1.6)](#equation-boundary-discrepancy-under-analytic-levi-control-statement) and positivity in [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) for general $u$, then [(16.1.14)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-4) again. This proves [(16.1.7)](#equation-boundary-discrepancy-under-analytic-levi-control-statement-2), passing to dilations as in [Proposition 16.1.2(i)](#part-boundary-discrepancy-under-analytic-levi-control-statement). The choices occurred successively before knowing $P,u$. The factors may be arbitrarily far apart, and the allowed length is unrestricted.

For the products of [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) impose these additional lower bounds. Product Haar has the same estimate by [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) with no factors. Thus a boundary discrepancy of order $n_{\rm rows}\eta^p$ between the two probabilities requires $\|P\|_\infty^2\ge c_r n_{\rm rows}\eta^p$ for **any** smooth extension satisfying [(16.1.6)](#equation-boundary-discrepancy-under-analytic-levi-control-statement), with no prescribed value at the origin. Here the number of rows in [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) differs from the number of density factors. The lower bound persists under a uniformly bounded change in the boundary function. This strengthens [(16.1.5)](#equation-analytic-square-majorants-and-the-separated-products-application-to) and includes the one-sided approximants in [Proposition 31.2.3](cyclic-jets-and-extremal-polynomials.md#proposition-common-divisor-tests-do-not-control-general-one-sided-distance) when an extension is sought. In particular [(16.1.1)](#equation-analytic-square-majorants-and-the-separated-products-why-test-this-condition) controls this signed test for actual pairs independently of their inverse norms.

The method uses the simultaneous factor cancellation in [(16.1.9)](#equation-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor), a strictly positive lower bound for each base factor, and bounded mixed frequency complexity in [(16.1.13)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3). It gives no uniform bound as these parameters degenerate. More importantly, it estimates a difference of means. Bounding the distance in first or second norm at the product probability would involve additional, possibly varying, annihilating multipliers. Whether the positive integral in [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) can be used for that stronger aim remains to be tested.

<a id="proposition-local-energy-and-the-mixed-terms-at-each-factor"></a>

### Proposition 16.1.3. Local energy and the mixed terms at each factor

Use [Proposition 16.1.2](#proposition-boundary-discrepancy-under-analytic-levi-control). We strengthen [(16.1.8)](#equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor)–[(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) in two directions for the separated products. The positive energies can be summed in second norm after smoothing at the appropriate earlier scales. Also they bound an individual low projection after multiplication by the oscillatory part of the current density. The proof will be used for the scalar correction of pairs.

<a id="part-local-energy-and-the-mixed-terms-parameters-and-statement"></a>

#### (i) Parameters and statement

Keep $r,r_i,\rho_i,\nu_i,M_i$ from [Proposition 16.1.2](#proposition-boundary-discrepancy-under-analytic-levi-control) and put $R_i=\rho_{i-1}$. Choose successive large integers

$$
L_1\ll M_1\ll L_2\ll M_2\ll\cdots\ll L_n\ll M_n
$$

 by lower bounds on each new integer, depending on $r,i$ and earlier choices. Extra lower bounds may be imposed. We use $L_i>100(1+\deg R_i)$, where degree is the largest absolute coordinate frequency. Use any real numbers

$$
t_0>t_1>\cdots>t_n=0,\qquad
       4/M_i\le t_{i-1}\le 1/L_i,\quad 0\le t_i\le 1/(10 M_i)
                           \quad(1\le i\le n).
$$

 For any analytic column $P$ with $\|P\|_\infty\le1$, let

<a id="equation-local-energy-and-the-mixed-terms-at-parameters-and-statement"></a>

$$
\begin{aligned}
 e_i={}&\int_{t_i}^{t_{i-1}} a |(\mathcal R P)_{a,a}|^2\,da\\
 &+ M_i^2\int_0^\infty\int_0^\infty e^{-c M_i(x+y)}
              \left(|x(D_1 P)_{x,y}|^2+|y(D_2 P)_{x,y}|^2\right)\,dx\,dy .
 \end{aligned}
\tag{16.1.15}
$$

 Here $\mathcal R=D_1+D_2$, the radial evaluations use $e^{-x},e^{-y}$, and take $c=1/8$. Use convolution on $\mathbb T^2$. Write $K_L$ for the tensor product of two normalized copies of

$$
\left|\sum_{j=0}^{L} e^{-j/L}\zeta^j\right|^2 .
$$

 The normalized one-circle kernel has integral one, is comparable to $L/(1+L^2|1-\zeta|^2)$ by the geometric series, and has degree $L$. Set $b_i=K_{L_i}*e_i$. Then

<a id="equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-2"></a>

$$
\boxed{\quad
      \sum_i\int e_i R_i\,dm\le C_r,\qquad
          \left\|\sum_i b_i\right\|_{L^2(\rho_n m)}\le C_r .
       \quad}
\tag{16.1.16}
$$

Let $T_L$ be a smooth compactly supported Fourier cutoff of the form $\phi(p/L)\phi(q/L)$ at indices $p,q$, with fixed real even smooth $\phi$ supported on $[-8,8]$. It acts by convolution. For $u$ satisfying [(16.1.6)](#equation-boundary-discrepancy-under-analytic-levi-control-statement),

<a id="equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-3"></a>

$$
\boxed{\quad
    |T_{L_i}[(r_i-1)u_{t_i,t_i}]|\le C_{r,\phi} b_i .
       \quad}
\tag{16.1.17}
$$

 In particular neither estimate depends on the number of factors or on a prescribed inverse. Fixed finite lists of cutoffs may be used.

<a id="part-local-energy-and-the-mixed-terms-conditional-estimate-with-an-arbitrary-earlier-density"></a>

#### (ii) Conditional estimate with an arbitrary earlier density

For each starting index $i$ and **any** nonnegative trigonometric polynomial $H$ with integral one and degree at most $10L_i$,

<a id="equation-local-energy-and-the-mixed-terms-at-conditional-estimate-with-an-arbitrary-earlier"></a>

$$
\sum_{j\ge i}\int e_j H\prod_{i\le h<j}r_h\,dm\le C_r .
\tag{16.1.18}
$$

 The constant in this estimate does not depend on $H$. It suffices by positivity to treat $(1+H)/2$ in place of $H$. This makes the family uniformly positive for fixed $L_i$. The family before this replacement is compact in the finite polynomial space since every coefficient has modulus at most one.

To prove [(16.1.18)](#equation-local-energy-and-the-mixed-terms-at-conditional-estimate-with-an-arbitrary-earlier), use the proof of [(16.1.8)](#equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor) with $H$ as the initial density before factor $i$. Only the newly inserted factors must have strictly mixed nonconstant frequencies. Require every new power to exceed the degree bounds of all earlier densities including this initial one, with the band and sign margins of [Proposition 16.1.2(ii)](#part-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor-scales)–[Proposition 16.1.2(iii)](#part-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor). The cancellation in [(16.1.9)](#equation-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor) then works against the full probability $H\prod_{h\ge i}r_h$. The bands, commutators and weight estimates may all be chosen uniformly for these initial densities. In detail, at step $j$ the possible past polynomials form a finite union over $i\le j$ of compact sets with positive minima, after the replacement. The bounds on norms, degree, and reciprocal minima are finite before choosing $M_j$. The square roots have a uniform trigonometric approximation for the commutator, by a finite net or by polynomial approximation on the common interval of values. Choose the profile cutoffs in [(16.1.8)](#equation-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor) with the largest required margins for this union. The shift bounds in [(16.1.13)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3) likewise use only the degree, coefficients and minimum. This proves the second term estimate in [(16.1.18)](#equation-local-energy-and-the-mixed-terms-at-conditional-estimate-with-an-arbitrary-earlier).

For the first term, use the identity [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) for $|P|^2$ with the density path

$$
q_H(a)=\chi(L_i a)H+
    \sum_{j\ge i}\chi(M_j a)H\left(\prod_{i\le h<j} r_h\right)(r_j-1).
$$

 This is nonnegative by the ordering, with terminal value zero for large $a$. The contribution at infinity in [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) now vanishes. The initial cutoff's remainder costs at most an absolute constant since $\int H=1$, $\|\mathcal A^2H\|_1\le C L_i^2$, and $\int_0^\infty a\chi(L_i a)\,da=O(L_i^{-2})$. The derivative norm follows by convolving with a smooth multiplier equal to one through degree $10L_i$, whose twice differentiated kernel has first norm $O(L_i^2)$ by summation by parts. The other remainders are bounded by the second term just proved exactly as in [(16.1.11)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder)–[(16.1.14)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-4). This gives the total positive energy estimate with $q_H$. On $a\in[t_j,t_{j-1}]$, $j\ge i$, all preceding cutoffs are one, all subsequent ones zero, and the current factor is interpolated between one and $r_j$. Thus $q_H(a)\ge\min(1,\min r)\,H\prod_{i\le h<j} r_h$. This proves [(16.1.18)](#equation-local-energy-and-the-mixed-terms-at-conditional-estimate-with-an-arbitrary-earlier). Smooth approximation of $P$ follows by dilation and Fatou.

<a id="part-local-energy-and-the-mixed-terms-smoothing-and-second-norms"></a>

#### (iii) Smoothing and second norms

The first assertion of [(16.1.16)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-2) follows from [(16.1.18)](#equation-local-energy-and-the-mixed-terms-at-conditional-estimate-with-an-arbitrary-earlier) with $i=1,\ H=1$. Since every translate of $K_{L_i}$ is an allowed initial probability, $\|b_i\|_\infty\le C_r$. The polynomials $b_i$ have degrees at most $L_i$. The frequency gaps imply

$$
\int b_i\rho_n\,dm=\int b_i R_i\,dm,\qquad
 \int b_i b_j\rho_n\,dm=\int b_i b_j R_j\,dm\quad(i<j).
$$

 The last nonconstant new factor cannot be canceled by the preceding frequencies. Increase $L_j$ so that $K_{L_j}*R_j\le2R_j$ and for every $i<j$ and every nonnegative polynomial $B$ of degree $\le L_i$ with $\int B R_{i+1}\,dm=1$,

$$
|K_{L_j}*(B R_j)-B R_j|\le R_j .
$$

 These are uniform approximate identity bounds on compact sets fixed before $L_j$, using positivity of each past density. It follows that $\sum_i\int b_i\rho_n\,dm\le C_r$. For the cross terms take $B=b_i/\int b_i R_{i+1}\,dm$ when the denominator is positive, and otherwise skip the zero polynomial. Then

$$
\sum_{j>i}\int B b_j R_j\,dm
   \le\sum_{j>i}\int e_j(BR_j+R_j)\,dm\le C_r .
$$

 Indeed use [(16.1.18)](#equation-local-energy-and-the-mixed-terms-at-conditional-estimate-with-an-arbitrary-earlier) starting at $i+1$ with $H=B R_{i+1}$, and use the first estimate of [(16.1.16)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-2). Its degree condition follows from the ordering of the integers. Finally $\int b_i R_{i+1}=\int b_i R_i$, with integrations against $m$, by the same gap. Multiplying back and summing, together with the diagonal bound from $\|b_i\|_\infty$, proves the second assertion of [(16.1.16)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-2).

<a id="part-local-energy-and-the-mixed-terms-a-localized-mixed-test"></a>

#### (iv) A localized mixed test

Fix a target point of the torus. In the left side of [(16.1.17)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-3) the functional applied to $U(t_i)=u_{t_i,t_i}$ has density $W=(r_i-1)J$, where $J$ is the translated convolution kernel of $T_{L_i}$. Put $M=M_i,\ L=L_i$, and use $K$ for the corresponding translate of $K_L$. By summation by parts twice in each variable,

$$
|\mathcal A^h J|\le C_\phi L^h K\qquad(0\le h\le2).
$$

 The same holds under angular complex shifts of magnitudes $a,b\ge0$ with an extra factor $C\exp(C L(a+b))$. Indeed multiplication of the coefficients by $e^{\pm ap\pm bq}$ costs this factor on the support, including the scaled finite differences up to order two in each variable. The factors polynomial in $La,Lb$ are absorbed by increasing the exponential constant. Thus for the two orientations of $W$, shifting the lower frequencies and damping the high monomial as in [(16.1.13)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3) gives, for $x,y\ge t\ge t_i$, $t-t_i\le2/M$, a bound

$$
C_{r,\phi} M^h e^{-cM(x+y)} K
$$

 for the damped $\mathcal A^h W$, $h=0,2$. Here the damping is by $e^{-|p|(x-t)-|q|(y-t)}$ on the indicated frequencies. We used $M$ sufficiently large compared with $L$ and $Mt\le 2+1/10$.

Apply the radial integration by parts in [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) from $t_i$ upward, with weight $(t-t_i)\chi(M(t-t_i))W$. The boundary term is $\int U(t_i)W\,dm$. The Levi integral is bounded by $C_{r,\phi}$ times the convolution of the first term of [(16.1.15)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement) against $K$, since $t_i+2/M\le t_{i-1}$. For the remainder apply [(16.1.11)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder)–[(16.1.12)](#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-2) and the preceding damping bound. The scalar factor is at most $C M^2(t-t_i)$, including the cutoff derivatives, and integration over $t\le\min(x,y)$ gives at most $C M^2xy$. This yields precisely the second term of [(16.1.15)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement) convolved with $K$, up to the fixed constant. This proves [(16.1.17)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-3).

The estimates control energies rather than all first order terms. In using them for a difference of radial traces, the linear term at the earlier radius needs a separate bound or a choice of radius. High frequencies outside the mixed windows require a separate analytic correction.

<a id="proposition-second-norm-division-for-pairs-on-long-mixed-products"></a>

### Proposition 16.1.4. Second-norm division for pairs on long mixed products

We prove a uniform second-norm estimate for exact inversion of pairs on the separated origin products used in [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull), with sufficiently large successive powers. The row can depend on the entire product and have arbitrary degree. The proof uses [Proposition 16.1.1](#proposition-analytic-square-majorants-and-the-separated-products)–[Proposition 16.1.3](#proposition-local-energy-and-the-mixed-terms-at-each-factor). In particular it uses a positive analytic-square energy and different projections for the two signs of a high frequency.

<a id="part-second-norm-division-for-pairs-on-result-and-normalization"></a>

#### (i) Result and normalization

Let $0<\delta<1$ and fix a strictly positive trigonometric polynomial density $r$ of mass one with all nonconstant frequencies strictly mixed. Write $r_i=r(z^{M_i},w^{M_i})$, $\rho_0=1,\ \rho_i=\prod_{h\le i}r_h,\ R_i=\rho_{i-1}$, and $m$ for product Haar. For each length $n\ge1$ take the $M_i$ sufficiently large in order, by lower bounds depending on $r,\delta,n$ and earlier integers. Then for every row $F\in A(\mathbb D^2)^{1\times2}$ with $\delta\le|F|\le1$ on the closed bidisk,

<a id="equation-second-norm-division-for-pairs-on-long-result-and-normalization"></a>

$$
\boxed{\quad
   \inf_{G\in A^2,\ FG=1}
       \left(\int |G|^2(\rho_n+1)\,dm\right)^{1/2}\le C_{r,\delta}.
       \quad}
\tag{16.1.19}
$$

 We will track both measures in the proof. Here $A$ is the bidisk algebra. No uniform algebra norm on $G$ is obtained. The estimate is independent of $n,M_i,F$. One may also keep just the weighted measure throughout.

First take data extending to a larger bidisk with an analytic inverse $J$ there. The individual inverse exists by the characters of the bidisk algebra, shrinking the enlargement if necessary. Use

$$
C_F=F^*/|F|^2,\quad D_F=(-F_2,F_1)^{\mathsf T},\qquad
 u=\det(C_F,J),\qquad J=C_F+uD_F.
$$

 Here $C_F$ denotes the pointwise column only. It suffices to bound the distance of $u$ to $A$ in the indicated norm. Indeed subtract $D_F H$ from $J$ for an approximating scalar $H$. All analytic errors below may be in the second norm closure of $A$, since for fixed data both measures are equivalent to Haar with bounded densities and bounded reciprocals. Write $X\equiv Y$ if their difference belongs to that closure. For general algebra data use simultaneous dilations $F(\lambda z,\lambda w)$ and then correct their inverses to the original equation as explained in [Proposition 16.1.4(viii)](#part-second-norm-division-for-pairs-on-passage-to-algebra-inverses-and-limitation).

In the proof below we first obtain the estimate for $\rho_n$. A separate issue for the simultaneous Haar assertion is the summation of the mixed terms in the second measure. We address it in [Proposition 16.1.4(vii)](#part-second-norm-division-for-pairs-on-summation-and-simultaneous-measures).

<a id="part-second-norm-division-for-pairs-on-differences-of-radial-traces"></a>

#### (ii) Differences of radial traces

For $s\ge0$ set $F_s(z,w)=F(e^{-s}z,e^{-s}w)$, use the same convention for the inverse, and write $U(s)=u_{s,s}$ on the torus as in [Proposition 16.1.2](#proposition-boundary-discrepancy-under-analytic-levi-control). Let $P_{\mathrm{out}}$ be the unweighted orthogonal projection onto the frequencies outside the closed nonnegative quadrant. We use

<a id="equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces"></a>

$$
\begin{aligned}
   &\|P_{\mathrm{out}} U(s)\|_2\le C_\delta ,\\
   &d=U(t)-U(s),\qquad
      |d-a_z|+|d-a_w|\le C_\delta |F_t-F_s|
                              \qquad(0\le t<s).
 \end{aligned}
\tag{16.1.20}
$$

 Here $a_z,a_w$ are functions analytic in the indicated individual variable. To prove this, for each of $v=t,s$ choose $Y_v$ inverting $F_v$, analytic in $z$ and continuous in $w$ on the circles with disk algebra values, of norm at most $K_\delta$. These follow by local division and a partition of unity from the disk corona bound. Put $q_v=\det(C_{F_v},Y_v)$. Then $U(v)-q_v=\det(Y_v,J_v)$ is analytic in $z$. Also

$$
|q_t-q_s-\det(Y_s,Y_t)|\le C_\delta |F_t-F_s|.
$$

 Indeed $Y_v=C_{F_v}+q_vD_{F_v}$ with $q_v$ uniformly bounded. Replace $C_{F_t},D_{F_t}$ in $Y_t$ by $C_{F_s},D_{F_s}$ at the indicated cost, and use $\det(C_{F_s},D_{F_s})=1$. This proves the claim with $a_z=\det(Y_t,J_t)-\det(Y_s,J_s)+\det(Y_s,Y_t)$. Interchange variables for $a_w$. The negative $z$ part of $U(v)$ has norm bounded by $\|q_v\|_2$ and similarly for $w$, proving the first assertion. No such estimate on $J$ was used.

The nonanalytic tail of $U(s)$ for $0<s\le1$ satisfies, for $B\ge1$,

<a id="equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces-2"></a>

$$
\left(\sum_{\min(p,q)<0,\ \max(|p|,|q|)>B}
                   |\widehat{U(s)}(p,q)|^2\right)^{1/2}
            \le C_\delta(s^{-1}B^{-1/2}+s^{-2}B^{-1}).
\tag{16.1.21}
$$

 In fact $\bar\partial_w u(e^{-s}z,e^{-s}w)$, with the derivative taken on the composite, is given by the conjugated determinant in [(21.2.24)](local-cells-and-extension-metrics.md#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in) with row $F_s$. Its norm and its first angular $z$ derivative are bounded by $C_\delta/s,\ C_\delta/s^2$ by Cauchy's estimates. Stokes with $w^{h-1}$ shows that the coefficient at $w^{-h}$, $h>0$, and its angular $z$ derivative cost at most $C_\delta/(sh), C_\delta/(s^2h)$, using the area integral of $|w|^{h-1}$. Sum squares for $h>B$, and use the derivative for $|p|>B$. The other axis is identical.

<a id="part-second-norm-division-for-pairs-on-choice-of-gaps-and-radial-cuts"></a>

#### (iii) Choice of gaps and radial cuts

Use the integers $L_i$ and radii in [Proposition 16.1.3](#proposition-local-energy-and-the-mixed-terms-at-each-factor). All unweighted second norms below are denoted by $\|\cdot\|_2$. Fix a tolerance $\epsilon>0$ so small that

$$
n(1+\|r\|_\infty)^n\epsilon\le 1/100 .
$$

 An $O_\delta(\epsilon)$ error at each step even in unweighted second norm then has uniformly bounded total norm under every partial product. Constants with subscript $r$ may also depend on $\delta$ below. Choose an even smooth cutoff $\phi$ between zero and one, equal to one on $[-1,1]$ and zero off $[-2,2]$. Use $S_A^z,S_A^w$ for the one-circle multipliers $\phi(p/A),\phi(q/A)$, and $S_A=S_A^z S_A^w$.

We give the parameter order explicitly. All bounds involving a radius chosen from a finite list are imposed for the entire list before the row is known.

- Choose $L_i$ after $M_{i-1}$, and after any previous upper truncation $B_{i-2}$ already fixed, so large that $2B_{i-2}+\deg R_i<L_i$ when applicable. Impose [Proposition 16.1.3](#proposition-local-energy-and-the-mixed-terms-at-each-factor), including its compact uniformity requirements. Require uniform boundedness on $L^2(R_i m)$ of $S_{4L_i}^{z,w}$ and the high parts with symbols $\mathbf1_{\pm p>0}(1-\phi(p/(4L_i)))$ and their $w$ analogues. Here the notation for $S^{z,w}$ means each separate operator. Each unweighted multiplier has norm at most one. The commutator with $\sqrt{R_i}$ has arbitrarily small unweighted norm by the monomial argument of [(16.1.3)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-2), including the high parts since their symbols are Lipschitz at this scale. Taking the commutator norm at most $\sqrt{\min R_i}$ gives weighted norm at most two.

- Choose a finite geometric list of candidates for $s=t_{i-1}$, all positive, with $s L_i\le\epsilon$ and, for $i>1$, $s\le 1/(10M_{i-1})$. We may decrease the entire list further under any previously fixed upper bounds. Use ratio $1/2$ and at least $C/\epsilon^2$ terms. For every row as in [Proposition 16.1.4(i)](#part-second-norm-division-for-pairs-on-result-and-normalization) a choice then exists with

  <a id="equation-second-norm-division-for-pairs-on-long-choice-of-gaps-and-radial-cuts"></a>

  $$
  s\|(\mathcal R F)_{s,s}\|_2\le\epsilon.
  \tag{16.1.22}
  $$

   Indeed $\sum_s(sd)^2 e^{-2sd}$ over such a geometric list is bounded by an absolute constant for every total degree $d\ge0$. Apply Parseval to the row and take the smallest term.

- For $i>1$, after this list choose $B_{i-1}$ so large that [(16.1.21)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces-2) costs at most $C_\delta\epsilon$ at all its radii and all earlier ones. Require $B_{i-1}$ increasing, larger than $10\deg \rho_{i-1}+100 L_{i-1}+100M_{i-1}$. No $B_n$ is needed.

- Now choose $M_i$ so large that all the requirements of [Proposition 16.1.3](#proposition-local-energy-and-the-mixed-terms-at-each-factor) hold, $s\ge4/M_i$ for the list, $M_i>10(1+2B_{i-1}+\deg R_i+10L_i)$ with $B_0=0$, and [(16.1.21)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces-2) at $B=M_i/2$ costs at most $C_\delta\epsilon$ at the current list. This order makes $L_{i+1}$ available before $B_i$, so consecutive upper and lower cutoffs can overlap. We shall separate by parity.

There are additional finite lower and upper bounds in [Proposition 16.1.4(iv)](#part-second-norm-division-for-pairs-on-a-square-sum-of-the-actual-row-changes), with the same order of choice. After the integers are fixed and the row known select $t_{i-1}$ by [(16.1.22)](#equation-second-norm-division-for-pairs-on-long-choice-of-gaps-and-radial-cuts) and put $t_n=0$.

<a id="part-second-norm-division-for-pairs-on-a-square-sum-of-the-actual-row-changes"></a>

#### (iv) A square sum of the actual row changes

For $\Delta_i=F_{t_i}-F_{t_{i-1}}$ on the torus,

<a id="equation-second-norm-division-for-pairs-on-long-a-square-sum-of-the-actual"></a>

$$
\sum_i\|\Delta_i\|_{2,R_i}^2\le C_r .
\tag{16.1.23}
$$

 Here and below a density in the norm refers to integration against its product with $m$. We include the details of the order of choices for this weighted sum. With $s=t_{i-1},t=t_i$ the multiplier on nonnegative total degrees $d$ is $e^{-td}-e^{-sd}$. Cut it smoothly to a band

$$
\alpha/s\le d\le \beta/t
$$

 with no upper restriction if $t=0$, leaving it unchanged on $2\alpha/s\le d\le\beta/(2t)$, and extending by zero for negative $d$. Here $\alpha>0$ is sufficiently small and $\beta>1$ sufficiently large depending only on $\epsilon$. The uniform error is at most $\epsilon$, by $1-e^{-sd}\le sd$ at the lower end and exponential decay at the upper. The Lipschitz constant of the resulting real multiplier $T_i$ is at most $C_\epsilon s$.

Before choosing the list for $s$, fix a sufficiently small upper bound to make both commutators with $R_i,\sqrt{R_i}$ have norm at most $\epsilon$ as in [(16.1.3)](#equation-analytic-square-majorants-and-the-separated-products-a-sampling-estimate-2). Make $\alpha/s$ larger than all upper edges of bands with indices at most $i-2$ plus twice the sum of earlier coordinate degree bounds plus one. Those upper edges are known from the earlier lists. When choosing $M_i$, require that it exceed all earlier upper edges, including $\beta/s$ for band $i-1$, plus the sum of all earlier degree bounds plus one. These choices are compatible with [Proposition 16.1.4(iii)](#part-second-norm-division-for-pairs-on-choice-of-gaps-and-radial-cuts).

Now the proof of [(16.1.9)](#equation-boundary-discrepancy-under-analytic-levi-control-removing-a-simultaneous-factor) applies to each parity separately with $W_i=T_i^2 F$, $V_i=W_i/r_i$. The same pairings and orthogonality hold, since future factors have power larger than the indicated band's upper edge and within either parity the total degree gaps hold. The final band may have no upper end since it has no future factor, and second norm approximation suffices there. With $X^2$ the corresponding sum of $\|T_i F\|_{2,R_i}^2$, one has

$$
X^2\le n\epsilon+(\min r)^{-1/2}(X+\sqrt n\epsilon).
$$

 Restore the cutoff errors using the choice of $\epsilon$. This proves [(16.1.23)](#equation-second-norm-division-for-pairs-on-long-a-square-sum-of-the-actual). For unweighted Haar the sum is at most one directly, by nonnegative telescoping of the multipliers at each degree.

<a id="part-second-norm-division-for-pairs-on-the-low-part-of-a-trace-difference"></a>

#### (v) The low part of a trace difference

Put $d_i=U(t_i)-U(t_{i-1}),\ L=L_i,\ A_i=S_{4L}$. Apply [Proposition 16.1.3](#proposition-local-energy-and-the-mixed-terms-at-each-factor) with $P=F$, using [(16.1.1)](#equation-analytic-square-majorants-and-the-separated-products-why-test-this-condition) and scaling $u$ by a fixed constant if needed. We have

<a id="equation-second-norm-division-for-pairs-on-long-the-low-part-of-a-trace"></a>

$$
A_i d_i\equiv l_i+\xi_i,\qquad
           |l_i|\le C_\delta b_i,\qquad
           \|\xi_i\|_2\le C_\delta\epsilon .
\tag{16.1.24}
$$

 Here and below the fixed cutoff merits only an absolute constant. To see this, put $s=t_{i-1},\ t=t_i$, and use the radial identity of [(16.1.10)](#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) before integrating in angles. Taylor's formula gives

$$
d_i=-(s-t)U'(s)+\int_t^s(a-t)
              \left(4\mathcal L u[v_a]-\mathcal A^2 U(a)\right)da ,
       \qquad v_a=(e^{-a}\zeta,e^{-a}\omega).
$$

 With kernel bounded by $C K_L$ as in [Proposition 16.1.3(iv)](#part-local-energy-and-the-mixed-terms-a-localized-mixed-test), $A_i$ applied to the Levi term costs $C_\delta b_i$ pointwise. The angular second derivative after $A_i$ and $P_{\mathrm{out}}$ costs $C_\delta L^2$ in unweighted second norm by [(16.1.20)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces), hence the integral costs at most $C_\delta (sL)^2$. For the initial derivative use

$$
U'(s)+\mathcal A U(s)/i
          =-2\sum_{j=1}^2 \overline{(v_s)_j}\,u_{\bar j}(v_s)
$$

 where division by $i$ in this display means the imaginary unit. The right side has norm at most $C_\delta\|(\mathcal R F)_{s,s}\|_2$ by the line version of [(21.2.24)](local-cells-and-extension-metrics.md#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in). The angular term costs $C_\delta L$ after the two projections. Thus [(16.1.22)](#equation-second-norm-division-for-pairs-on-long-choice-of-gaps-and-radial-cuts) and $sL\le\epsilon$ give [(16.1.24)](#equation-second-norm-division-for-pairs-on-long-the-low-part-of-a-trace). We have discarded only nonnegative-quadrant terms of the first and angular derivatives. Also $U(t_0)\equiv P_{\mathrm{out}}U(t_0)$, of unweighted norm at most $C_\delta$, with tail above $M_1/2$ of size $C_\delta\epsilon$ by [Proposition 16.1.4(iii)](#part-second-norm-division-for-pairs-on-choice-of-gaps-and-radial-cuts). To bound the weighted norm of this initial term require [(16.1.21)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces-2) also at $B=M_1/4$. The squared norm of the truncation through $M_1/4$ integrates identically under Haar and the full product by the gap. The discarded norm is harmless by the choice of $\epsilon$.

<a id="part-second-norm-division-for-pairs-on-the-high-part-and-its-projection-against-the-new-factor"></a>

#### (vi) The high part and its projection against the new factor

Let $H_z^\pm,H_w^\pm$ be the high multipliers from [Proposition 16.1.4(iii)](#part-second-norm-division-for-pairs-on-choice-of-gaps-and-radial-cuts) at the current $L_i$. With $a_z,a_w$ from [(16.1.20)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces) for $d_i$, put

$$
f_i= H_z^-(d_i-a_z)+H_z^+(d_i-a_w)
     +S_{4L_i}^z\left[H_w^-(d_i-a_w)+H_w^+(d_i-a_z)\right].
$$

 Since $H_z^-a_z=H_w^-a_w=0$ and the two positive high terms of the subtracted fields are analytic in both variables,

<a id="equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection"></a>

$$
(1-A_i)d_i\equiv f_i,\qquad
               \|f_i\|_{2,R_i}\le C_\delta\|\Delta_i\|_{2,R_i}.
\tag{16.1.25}
$$

 The same norm estimate holds under Haar. Let $c_i=S_{B_i} f_i$ for $i<n$, $c_n=f_n$. Increase $B_i$ in [Proposition 16.1.4(iii)](#part-second-norm-division-for-pairs-on-choice-of-gaps-and-radial-cuts) if necessary for the commutators of $S_{B_i}$ with $\sqrt{R_i}$, giving norm at most two on $L^2(R_i m)$. Then

<a id="equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection-2"></a>

$$
(1-A_i)d_i\equiv c_i+\xi_i',\quad \|\xi_i'\|_2\le C_\delta\epsilon,\qquad
                \sum_i\|c_i\|_{2,\rho_n}^2\le C_r.
\tag{16.1.26}
$$

 Indeed the nonanalytic tail after truncation is the same as that of $(1-A_i)d_i$ with the multiplier $1-S_{B_i}$, hence is controlled by [(16.1.21)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces-2). All frequencies of $c_i$ for $i<n$ are at most $2B_i$ in absolute coordinate degree. Thus $\int|c_i|^2\rho_n=\int|c_i|^2 R_i r_i$ by the gap to $M_{i+1}$. For $i=n$ this is automatic. Now use [(16.1.23)](#equation-second-norm-division-for-pairs-on-long-a-square-sum-of-the-actual) and $r_i\le\|r\|_\infty$.

The high part has zero Fourier coefficients when both coordinate magnitudes are at most $4L_i$. Define

$$
v_i=S_{L_i}(r_i c_i).
$$

 It is a polynomial of degree at most $2L_i$. We claim

<a id="equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection-3"></a>

$$
|v_i|\le C_r b_i+|\eta_i|,\qquad
                           \|\eta_i\|_2\le C_r\epsilon.
\tag{16.1.27}
$$

 First $S_{L_i} c_i=0$. The nonconstant modes of $r_i$ shift frequencies from boxes centered at strictly mixed frequencies with both magnitudes at least $M_i$. In computing $S_{L_i}((r_i-1)c_i)$ only the coefficients of $d_i$ in those boxes can contribute. Indeed the analytic changes in [(16.1.25)](#equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection) have no coefficients there, $A_i$ vanishes there, and the truncation at $B_i$ has symbol one there if $i<n$. Hence

$$
v_i=S_{L_i}\big((r_i-1)(U(t_i)-U(t_{i-1}))\big).
$$

 For $U(t_i)$ use [(16.1.17)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-3). For $U(t_{i-1})$ the boxes are in the nonanalytic tail above $M_i/2$, with norm bounded by [(16.1.21)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces-2) and the choice of $M_i$. Multiplication by $r_i-1$ and the cutoff cost a bounded factor. This proves [(16.1.27)](#equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection-3).

<a id="part-second-norm-division-for-pairs-on-summation-and-simultaneous-measures"></a>

#### (vii) Summation and simultaneous measures

The polynomials $v_i$ were introduced only to estimate the norm of $\sum c_i$. By [(16.1.27)](#equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection-3), [(16.1.16)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-2) and the tolerance choice,

$$
\left\|\sum_i |v_i|\right\|_{2,\rho_n}\le C_r .
$$

 For $j\le i-2$, $c_j-v_j$ has degree at most $2B_j$, and after multiplying by $R_i$ the degree is less than $L_i$. Thus

<a id="equation-second-norm-division-for-pairs-on-long-summation-and-simultaneous-measures"></a>

$$
\int (c_i-v_i)\overline{(c_j-v_j)}\rho_n\,dm=0 .
\tag{16.1.28}
$$

 Indeed all factors after $i$ disappear by the degree gaps or are absent at $i=n$. In the term with $c_i$, move $S_{L_i}$ from the lower test, which it fixes, onto $r_i c_i$. This yields $v_i$ paired against the lower test with $R_i$. For the term with $v_i$ itself the factor $r_i$ can be dropped since the remaining degrees are less than $M_i$. This proves [(16.1.28)](#equation-second-norm-division-for-pairs-on-long-summation-and-simultaneous-measures). Pythagoras separately within the two parities and [(16.1.26)](#equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection-2) now bound $\|\sum c_i\|_{2,\rho_n}\le C_r$.

The common representative used in the proof is

<a id="equation-second-norm-division-for-pairs-on-long-summation-and-simultaneous-measures-2"></a>

$$
P_{\mathrm{out}}U(t_0)+\sum_i (l_i+\xi_i+c_i+\xi_i').
\tag{16.1.29}
$$

 It differs from $u$ on the boundary by an element of the analytic closure. We have shown it has uniformly bounded second norm under $\rho_n$. It has the same property under Haar. In fact the $c_i$ alone are orthogonal within each parity there by their upper and lower degree gaps, and their unweighted squares sum to a bounded amount by [(16.1.25)](#equation-second-norm-division-for-pairs-on-long-the-high-part-and-its-projection) and unweighted [(16.1.23)](#equation-second-norm-division-for-pairs-on-long-a-square-sum-of-the-actual). For $\sum l_i$ apply [(16.1.16)](#equation-local-energy-and-the-mixed-terms-at-parameters-and-statement-2) also to the constant base density one with the same integer bounds. The $e_i,b_i$ are independent of the base density. The initial term and the errors are controlled directly under Haar. This proves the simultaneous assertion at the level of analytic closure.

More generally the construction works simultaneously for **every** choice of the successive base factors from a fixed finite list of strictly positive mixed trigonometric probability densities. Impose all the lower bounds for this list and all prefixes in advance and choose the tolerance with the largest supremum norm. The choices in [(16.1.22)](#equation-second-norm-division-for-pairs-on-long-choice-of-gaps-and-radial-cuts), the disk fields, the multipliers and the representative [(16.1.29)](#equation-second-norm-division-for-pairs-on-long-summation-and-simultaneous-measures-2) are independent of the particular product. The $v_i$ depend on the law but are used only to prove its bound. Therefore a single analytic correction suffices even for arbitrary mixtures of such products, with no cost for the number of choices.

<a id="part-second-norm-division-for-pairs-on-passage-to-algebra-inverses-and-limitation"></a>

#### (viii) Passage to algebra inverses and limitation

Approximate the analytic part of $u$ obtained from [(16.1.29)](#equation-second-norm-division-for-pairs-on-long-summation-and-simultaneous-measures-2) by polynomials in unweighted second norm to any necessary accuracy, using the finite upper bound on all the densities for the fixed length. Thus $J-D_F H$ gives algebra inverses with the asserted uniform second norms, with an arbitrarily small additive slack. For general $F$ take an individual algebra inverse $J^0$ and dilate the data and that inverse together. For inverses $G_\lambda$ supplied by the smooth result set

$$
G=G_\lambda+J^0(F_\lambda-F)G_\lambda .
$$

 Then $FG=1$ and the increase factor in every second norm is at most $1+\|J^0\|_\infty\|F_\lambda-F\|_\infty$, tending to one. This completes [(16.1.19)](#equation-second-norm-division-for-pairs-on-long-result-and-normalization).

The proof does not place $G$ in a uniform supremum ball. It uses the length-two identity in [(16.1.20)](#equation-second-norm-division-for-pairs-on-long-differences-of-radial-traces) essentially, as well as separation of the frequencies and control of each base density. In particular [(16.1.19)](#equation-second-norm-division-for-pairs-on-long-result-and-normalization) only bounds a weighted exact inverse cost on these laws. An inference to uniform bounded approximation or the full corona theorem would need a further argument. One can ask whether any absolutely continuous changes of those laws can be absorbed, or whether an analogous construction with exterior corrections works for longer rows.

<a id="section-scalar-reduction-and-triple-moments"></a>

## 16.2. Scalar reduction and triple moments

The reduction in [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) retains the full bidisk gap of the original row. Weighted disk estimates and a common completion on rotating lines handle some of the resulting moments. The logarithmic examples specify which additional properties of the actual triple form the proof must use.

<a id="criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive"></a>

### Criterion 16.2.1. A scalar reduction in every length to two narrow positive cones

We give an argument with one estimate open. We use [Lemma 15.5.1](fourier-support-and-analytic-square-functions.md#lemma-localized-analytic-energy-for-doubling-measures) and [Theorem 15.5.2](fourier-support-and-analytic-square-functions.md#theorem-exact-pair-division-under-an-analytic-square-function-bound). The target here is the scalar equation in all lengths. The distinction from the closed exterior target of [Proposition 15.5.3](fourier-support-and-analytic-square-functions.md#proposition-the-top-exterior-equation-on-mixed-cone-measures) matters from length three on.

<a id="part-a-scalar-reduction-in-every-length-statement-and-notation"></a>

#### (i) Statement and notation

Fix $m\ge2,\ \delta>0$. In this argument $F$ extends analytically across the closed bidisk with $\delta\le |F|\le1$ on the entire closed bidisk, $h$ is a scalar polynomial, $d=\iota_F,\ C=F^*/|F|^2$, and $D_j=z_j\partial_j,\ \bar D_j=\bar z_j\bar\partial_j$. Use a full-support probability $\mu$ with doubling constant $D_0$ and [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses) with constant $D_1$. Its nonzero Fourier spectrum lies in [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement) with fixed $\kappa>0$. [Theorem 15.5.5](fourier-support-and-analytic-square-functions.md#theorem-the-analytic-square-function-for-doubling-cone-laws) gives [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses) on that class. Constants below may depend on all these parameters and the fixed cutoffs, independently of extensions of the individual data. Write $\|\cdot\|_\mu$ for the second norm. In Fourier formulas the two angular indices are $(p,q)$ and $f_{x,y}$ means evaluation at radii $e^{-x},e^{-y}$.

Given any $0<a<\kappa/4$, the construction below gives boundary bivectors $Q_0,Q_z,Q_w$, linear in $h$, such that

<a id="equation-a-scalar-reduction-in-every-length-to-statement-and-notation"></a>

$$
\begin{gathered}
 G=hC-d(Q_0+Q_z+Q_w)\in A^m,\qquad FG=h,\qquad
                  \|Q_0\|_\mu\le C_*\|h\|_\mu,\\
 \operatorname{spec} Q_z\subset\{p>0,\ |q|\le ap\},\qquad
 \operatorname{spec} Q_w\subset\{q>0,\ |p|\le aq\}.
 \end{gathered}
\tag{16.2.1}
$$

 The price in the constant of the first bound can depend on $a$. The two narrow terms come solely from a three-vector given in [(16.2.2)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction). They are specified without using any individual bidisk inverse. Simply retaining the original unknown inverse in the positive quadrant would not give this reduction.

<a id="part-a-scalar-reduction-in-every-length-a-closed-correction"></a>

#### (ii) A closed correction

Use ordinary scalar Wirtinger derivatives in the following formulas. With $z=z_1,w=z_2$, put

<a id="equation-a-scalar-reduction-in-every-length-to-a-closed-correction"></a>

$$
U_j=h C\wedge\bar\partial_j C,\qquad
              V=2h C\wedge\bar\partial_w C\wedge\bar\partial_z C .
\tag{16.2.2}
$$

 We have $dU_j=h\bar\partial_j C,\ \bar\partial_w U_z-\bar\partial_z U_w=dV$ since $d\bar\partial_j C=0$. For $s_u=1-|u|^2$ split $1=\chi_z+\chi_w$ smoothly as functions of $s_z/s_w$, with $\chi_j$ supported where $s_j\le2s_{\rm other}$ and derivatives in either variable bounded by a constant over its own depth. Use the solid Cauchy transform in one variable with normalized area and a large positive integer $A_0$:

$$
{\cal R}b(x)=\int_{\mathbb D}
     \frac1{x-u}\left(\frac{1-|u|^2}{1-x\bar u}\right)^{A_0}
                                              b(u)\,dA(u).
$$

 The factor is holomorphic in $x$ and equals one at $x=u$, so $\bar\partial {\cal R} b=b$. Use

<a id="equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2"></a>

$$
T_z={\cal R}_w(\chi_w V),\qquad T_w=-{\cal R}_z(\chi_z V),
       \qquad A_j=U_j-dT_j,\qquad A_j^e=\bar z_j A_j.
\tag{16.2.3}
$$

 The sign gives $\bar\partial_w A_z=\bar\partial_z A_w,\ dA_j=h\bar\partial_j C$. All fields are smooth on the open bidisk. The power in the transform suppresses sources closer to the boundary than the point of evaluation. The cutoff excludes sources much deeper than the other coordinate.

Only the Fourier coefficients outside the analytic quadrant of a potential $B$ for $A$ are needed. For $q<0$ set

<a id="equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3"></a>

$$
\widehat B_{x,y}(p,q)
       =2\int_y^\infty e^{q(v-y)}\widehat{(A_w^e)_{x,v}}(p,q)\,dv ,
\tag{16.2.4}
$$

 and for $p<0$ use the transposed formula. At positive $x,y$ these formulas agree on the overlap. Indeed $\bar D_z A_w^e=\bar D_w A_z^e$, and $\bar D_z$ acts as $(-\partial_x-p)/2$ on frequency $p$, with the analogous formula for $w$. Integration by parts at the decaying end gives both equations $\bar D_j B=A_j^e$ on every specified coefficient. Equivalently uniqueness follows by the homogeneous ODE in a coordinate with negative index. The same argument applied to $dB$ gives $dB=hC$ outside the analytic quadrant. Multiplication by the analytic $F$ there uses only specified indices.

For clarity about boundary values, every fixed order of angular derivatives of $A_j$ is bounded on the open bidisk for the individual smooth data. In [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2) rotate the integration variable with the evaluated variable. The cutoff is radial and the kernel transforms by a phase, with absolute integral bounded uniformly since the power factor has modulus at most $2^{A_0}$. The integral has a continuous limit when the evaluated variable approaches the circle. The power in [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2) need not vanish there for a fixed interior source. The contribution from an $\epsilon$-disk about the limiting point is $O_{\rm data}(\epsilon)$ uniformly, by the Cauchy singularity. Its complement converges to the integral of the boundary kernel over that complement. The limit is zero if the other depth tends to zero, including simultaneous approach, by the cutoff and uniform integrability. Rotating the source gives the same argument for angular derivatives. Thus [(16.2.4)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3) passes to the boundary and has arbitrarily rapid angular Fourier decay for these data, including when the other coordinate is on the boundary. The same bounds on compact radial intervals justify differentiation and multiplication above. No claim of uniformity in the individual derivative bounds is needed.

<a id="part-a-scalar-reduction-in-every-length-two-local-estimates"></a>

#### (iii) Two local estimates

Write $K_L,w_L$ as in [Lemma 15.5.1](fourier-support-and-analytic-square-functions.md#lemma-localized-analytic-energy-for-doubling-measures). We give the details that allow the two-coordinate radial estimates there to be used after the transform [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2). Let $L$ always be dyadic, and $\nabla$ denote ordinary holomorphic derivatives of analytic data. Fix $c_0>0$ sufficiently small. For large $b$ define

$$
e_L(P)(\xi)=\sup_{\substack{u,v\ge c_0\\ \eta\in\mathbb T^2}}
 \frac{|(\nabla P)_{u/L,v/L}(\eta)|}
 {L(1+u+v+L\,\mathrm{dist}(\xi,\eta))^b}.
$$

 The distance is the maximum angular distance. We use

<a id="equation-a-scalar-reduction-in-every-length-to-two-local-estimates"></a>

$$
\begin{aligned}
 \sum_L\int e_L(P)^2 w_L\,dm_2&\le C\|P\|_\mu^2,\\
 \left\|\sum_L K_L*(e_L(F)e_L(P))\right\|_\mu
                                             &\le C\|P\|_\mu.
 \end{aligned}
\tag{16.2.5}
$$

 These follow as in [(15.5.5)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2)–[(15.5.7)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2), with the following details for the supremum. Decompose $P$ into the smooth analytic bands $P_J$ used in [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses), ignoring its constant part. For $J$ larger than a fixed constant use shifted indices after the ordinary derivative, so the sum of the remaining indices is still comparable to $J$. The smooth multiplier extension of [Lemma 15.5.1(iii)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale), with the cutoff shifted by one index, bounds the kernel for $L^{-1}\nabla P_J$ by

$$
C r(1+r+u+v)^M e^{-c r} K_J,\qquad r=J/L .
$$

 The finite low bands satisfy the same bound with constants adjusted by direct expansion. Choose the decay order of $K_J$ large in terms of doubling and then $b$ larger than that order and $M$ combined. Moving the center from $\eta$ to $\xi$ costs at most a power of $1+r$ times the corresponding power of $1+L\,\mathrm{dist}(\xi,\eta)$. Thus each band contributes at most $C r e^{-c' r} K_J*|P_J|(\xi)$. Its weighted norm at $L$ costs $C r$ times the norm of $P_J$ at $J$ for $J\le L$, by Jensen and $K_J*w_L\le C w_J$. For $J>L$ use the weight ratio giving only a polynomial loss. Dyadic summation proves the first bound.

For the localized estimate take the peak $b_0$ of [Lemma 15.5.1(iv)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) for a ball of radius $1/N$. On the ball and $L\ge N$ the reciprocal of its modulus at a point of the supremum costs at most $C(1+u+v+L\,\mathrm{dist}(\xi,\eta))^{2A}$ for the fixed power $A$ of that peak. Increase $b$ by $2A$ in advance. Apply the first bound with the smaller exponent to $b_0 F,b_0$, using $|b_0\nabla F|\le|\nabla(b_0 F)|+|\nabla b_0|$. This proves [(15.5.7)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2) for $e_L(F)^2$. The positive maximal function proof of [Lemma 15.5.1(iv)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) proves the second bound in [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates).

Both conclusions remain true for

$$
E_L(P)=\sum_{J\ge L}(L/J)^B e_J(P)
$$

 with sufficiently large fixed $B$. The global estimate uses the scale ratio for $w_L/w_J$ and dyadic summation. The localized estimate uses the same ratio and $J\ge L\ge N$, so the ball condition is preserved. For a list of data we use the sum of their $E_L$'s. Also $E_L(F)$ is uniformly bounded by Cauchy.

Set ${\cal H}=(h,hF)$. At the two depths $x=u/L,\ y=v/L,\ u,v\ge1/2$ in logarithmic coordinates, for some fixed finite $M_1$ we have the pointwise bounds

<a id="equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2"></a>

$$
\begin{aligned}
 L^{-1}|T_j|+L^{-2}|\partial_k T_j|
   &\le C(1+u+v)^{M_1} E_L(F)E_L({\cal H}),\\
 L^{-1}|A_j^e| &\le C(1+u+v)^{M_1} E_L({\cal H}),\\
 L^{-2}|D_k A_j^e| &\le C(1+u+v)^{M_1} E_L(F)E_L({\cal H}).
 \end{aligned}
\tag{16.2.6}
$$

 We spell out the first. On a region with both ordinary depths at least $c/J$,

$$
|V|+J^{-1}|\partial_k V|
         \le C|\nabla F|(|\nabla h|+|\nabla(hF)|).
$$

 Indeed $V$ is a rational coefficient in $F,\bar F$ times $h$ and two antiholomorphic derivatives of $\bar F$. A holomorphic derivative misses those derivatives, $|h||\nabla F|\le|\nabla(hF)|+|\nabla h|$, and $|\nabla F|\le C J$. For the cutoff derivative use the same scale. These estimates apply at the source points of [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2).

For example in $T_z$, denote the integrating point by $v'$ and the evaluated second coordinate by $w$. Its source depth $s_{v'}$ is at most $2s_z\le C(1+u)/L$. First take $s_{v'}\ge c_1/L$ with a sufficiently small absolute constant $c_1>0$. If $v'$ is close to zero the logarithmic depth in $e_L$ can be large. In the disk $|v'|\le1/2$ use the maximum modulus principle on $|v'|=1/2$ for the analytic derivatives making up the bound. This case requires $L\le C(1+u)$ by the support condition, so the full angular shift and the replacement depth cost only a polynomial in $1+u+v$. Elsewhere its logarithmic depth times $L$ is at most $C(1+u)$. Taking $c_0$ small enough, the bound for $|V|+L^{-1}|\partial_k V|$ on this part is therefore

$$
C L^2 (1+u+v+L|v'-w|)^{C_b} e_L(F)e_L({\cal H}).
$$

 For the conversion of angular distances one may also use $L\le C(1+v)$ if $|w|\le1/2$. By $|1-w\overline{v'}|\ge c(s_w+s_{v'}+|v'-w|)$, the power factor in the kernel is bounded by $C(1+u)^{A_0}(1+L|v'-w|)^{-A_0}$. Integrating against the Cauchy singularity costs $C/L$ after allowing the polynomial loss in $u,v$. A derivative in the parameter costs $C L$. For a derivative in $w$, away from $|v'-w|<c_2/L$ the differentiated kernel has the same estimate with a factor $C L$. Inside a smooth cutoff to twice this disk one transfers the derivative of $1/(w-v')$ by integration by parts to the power factor, the cutoff and the source, since $\partial_w(1/(w-v'))=-\partial_{v'}(1/(w-v'))$ distributionally. Here both depths are at least $c/L$ and the disk is interior by a sufficiently small choice of $c_2$. The cut at $c_1/L$ can be smooth and chosen below this entire disk in depth. This proves the asserted cost on the first part.

On each remaining dyadic strip $s_{v'}\asymp1/J,\ J\ge L$, with $s_{v'}<2c_1/L$, the Cauchy distance is at least $c/L$. The source bound is now $C J^2 (1+J/L+ (J/L)(u+v)+J|v'-w|)^{C_b} e_J(F)e_J({\cal H})$. The power factor is at most $C(L/J)^{A_0}(1+L|v'-w|)^{-A_0}$. The integral costs $C/L$ before the strip factor and a derivative costs at most $C J$. After division by $L$ or $L^2$, take $A_0$ so large that the remaining power of $L/J$ is at least $2B$. The sum is bounded by the product of the two $E_L$'s as claimed. The other variable follows by interchange. The last two estimates in [(16.2.6)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) now follow from [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2), the product rule, $\partial_k\bar z_j=0$ and the same pointwise calculation for $U_j$.

<a id="part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the"></a>

#### (iv) Radial reconstruction and negative frequencies of size comparable to the band

In [(15.5.13)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking)–[(15.5.14)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-2) apply the reconstruction to the coefficients [(16.2.4)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3), using the full field

$$
\Lambda=\sum_{j,k}D_k A_j^e .
$$

 This is valid outside the analytic quadrant because the radial second derivative minus $(p+q)^2$ there is $4\widehat\Lambda$, by the two Euler identities. In passing to depth zero use the continuous boundary values already checked. The second derivatives of individual nonphysical coefficients on the diagonal stay bounded for fixed smooth data. In fact on comparable ordinary depths $s$ the same integral estimates for fixed smooth $V$ and its first derivatives give $|T_j|=O(s),\ |\partial_k T_j|=O(1)$, by scaling the near disk and the smaller-depth strips. Thus the first derivatives have finite limits there.

Use the remainder [(15.5.14)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-2) on all frequencies. The same telescoping kernel bound by $C K_L$ for $s\asymp1/L$ as in [Theorem 15.5.2(iii)](fourier-support-and-analytic-square-functions.md#part-exact-pair-division-under-an-analytic-sum-the-radial-remainders-before-taking-norms) and [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates)–[(16.2.6)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) give a total second norm at most $C\|h\|_\mu$, even summing absolute values after grouping by the radial dyadic scale. Write $M_L(p,q,t)$ for the annular multiplier inside the integral for $B_L$ in [(15.5.13)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking), including the radial averaging factors. Its kernels cost $C L K_L,\ 1\le Lt\le2$, also after multiplying by a smooth function of direction.

Choose a smooth partition of directions as follows. Cover all negative indices of size at least a fixed small multiple of $|(p,q)|$ by pieces where a designated index is negative and at least $c_a |(p,q)|$ in magnitude. Include a smooth piece around [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement) supported inside the two strictly mixed cones of margin $\kappa/2$, identically one on a smaller neighborhood of [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement). On each mixed piece both the positive and the negative index have magnitude at least $c_\kappa L$. Apart from pieces strictly inside the analytic quadrant, the only pieces still needed lie inside the two narrow positive cones of [(16.2.1)](#equation-a-scalar-reduction-in-every-length-to-statement-and-notation), chosen to contain the positive axes in their interiors. This can be done by first cutting around the mixed cones, then around the positive axes, then covering the remaining compact sets. All pieces except the mixed pieces used around [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement) can have closed supports separated from [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement).

For a designated negative index $q$ use [(16.2.4)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3) at $x=y=t$ in $M_L$, with its directional cutoff. The resulting kernel before integration in $t,v$ is bounded by $C L e^{-c L(v-t)}K_L,\ v\ge t$. This follows by scaled differentiation of the exponential and periodization, as in [Theorem 15.5.2(iv)](fourier-support-and-analytic-square-functions.md#part-exact-pair-division-under-an-analytic-terms-near-the-two-mixed-cones). The second line of [(16.2.6)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) gives a bound $C K_L*E_L({\cal H})$ on that band. The corresponding terms outside the neighborhood of [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement) sum in second norm at cost $C\|h\|_\mu$. Indeed Jensen, $K_L*\mu\le Cw_L$, and [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates) give the square sum. Two bands at sufficiently distant scales have differences of supports outside [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement) and off zero, and hence are orthogonal. Use the transpose when $p$ is designated.

On the mixed pieces of orientation $p>0,\ q<0$ use instead

<a id="equation-a-scalar-reduction-in-every-length-to-radial-reconstruction-and-negative-frequencies-of"></a>

$$
\widehat B_{t,t}(p,q)=4\int_t^\infty\int_t^\infty
  e^{-p(x-t)+q(y-t)}\,\widehat{(D_z A_w^e)_{x,y}}(p,q)\,dx\,dy.
\tag{16.2.7}
$$

 This follows from [(16.2.4)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3) integrating also in $x$, since $D_z=(-\partial_x+p)/2$ on that mode. Both exponentials now give scaled decay. The last line of [(16.2.6)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) and the second estimate in [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates) bound the sum of absolute values of these bands in second norm by $C\|h\|_\mu$. The other orientation uses the transpose. This step needs both the signs and the margin.

<a id="part-a-scalar-reduction-in-every-length-near-a-positive-axis"></a>

#### (v) Near a positive axis

We record a one-variable fact used to extend a multiplier across the axis. For a uniformly bounded analytic row $f$ on the disk, smooth up to the boundary, with the same gap, let $b=R(f,\bar f)\overline{f'_i}$ with $R$ smooth and bounded together with its first derivatives on the gap set. There is a solution of $\bar\partial B_0=b$ bounded throughout the disk by a uniform constant. In fact $|b|\le C|f'|,\ |\partial b|\le C|f'|^2$. For every analytic polynomial $k$,

$$
\int b k\,dA=\int \partial(\zeta b k)\log(1/|\zeta|^2)\,dA .
$$

 The modulus is at most $C\|k\|_{H^1}$. To see this factor $k=k_1 k_2$ using its finite Blaschke factor and a square root of the remaining zero-free factor, with both second norms $\|k\|_1^{1/2}$ for nonzero $k$. Use Cauchy–Schwarz and the monomial identity with logarithmic weight for $k_i'$, and for $f' k_i=(f k_i)'-f k_i'$. The term without a derivative of $b,k$ uses in addition $\int |k_i|^2\log(1/|\zeta|^2)dA\le\|k_i\|_2^2$.

Hence choose a bounded boundary field with moments $\int \zeta B_0 k\,dm=\int b k\,dA$ by Hahn–Banach. Subtract an ordinary solid Cauchy primitive from these boundary values. The difference has no negative coefficients by Stokes, so its Poisson extension is analytic. Adding back the primitive gives the desired interior solution, initially bounded with a bound depending on the smooth data. At zero the difference from its boundary mean is bounded by $|\int b/\zeta\,dA|$, at most $C$ by integrating $\partial b$ against the logarithmic weight. The same argument after any disk automorphism has the same constants, since the new coefficient is $R(f\circ\phi,\overline{f\circ\phi})\overline{(f_i\circ\phi)'}$. This proves the uniform bound throughout. For a smooth parameter on a compact set, select solutions locally by adding the ordinary Cauchy primitive of the difference of coefficients and glue by a smooth partition of unity in the parameter. This preserves a uniform bound with fixed slack and gives a measurable field smooth in the open disk. The moment argument uses no assertion about derivatives in the parameter.

Write $\rho_z(p,q)$ for the narrow cutoff at $p>0$. In [(16.2.7)](#equation-a-scalar-reduction-in-every-length-to-radial-reconstruction-and-negative-frequencies-of) use

$$
D_z A_w^e=\bar w D_z U_w-\bar w D_z(dT_w).
$$

 For the first term, $D_z U_w$ is a sum of $b$'s from the preceding paragraph in variable $w$, multiplied by analytic factors $D_z h$ or $h D_z F_i$. Indeed $\partial_z$ misses the conjugated derivatives. Thus there is a field $W$ with $\bar D_w W=\bar w D_z U_w$ and

$$
|W|\le C\big(|D_z h|+|D_z(hF)|\big).
$$

 It is linear in $h$ by fixing the solutions for the coefficients in advance. On $q<0$, integration in $y$ in [(16.2.7)](#equation-a-scalar-reduction-in-every-length-to-radial-reconstruction-and-negative-frequencies-of) for this term gives the corresponding coefficient of $W_{x,t}$ with the factor two from that integration included. Consequently for this term use on the whole narrow cone

$$
2\int M_L(p,q,t)\rho_z(p,q)
                 \int_t^\infty e^{-p(x-t)}\widehat W_{x,t}(p,q)
                                                    \,dx\,dt .
$$

 This prescription on $q\ge0$ changes only analytic coefficients. The kernel estimate of [Criterion 16.2.1(iv)](#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the) with decay in $x-t$ and [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates) give square summability and then the second norm bound by the spectral separation. This step avoids the norm of a sharp projection in $q$. Repeat at $q>0$ with the variables interchanged.

Define $Q_z$ by summing the following bands, initially with zero completion on $q\ge0$:

<a id="equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis"></a>

$$
\boxed{\displaystyle
   -4\,\mathbf 1_{q<0}\int M_L(p,q,t)\rho_z(p,q)
       \int_t^\infty\int_t^\infty e^{-p(x-t)+q(y-t)}
       \widehat{(\bar w D_z(dT_w))_{x,y}}(p,q)\,dx\,dy\,dt .}
\tag{16.2.8}
$$

 Define $Q_w$ by interchange with $T_z$ as in [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2). The rest of the construction is $Q_0$. On every nonphysical index the sum agrees with [(16.2.4)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3) at the boundary, including the signs. We use no norm estimate on [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis). For the individual smooth data these fields are continuous. Indeed the angular derivatives of any fixed order of $T_j$ are uniformly bounded as in [Criterion 16.2.1(ii)](#part-a-scalar-reduction-in-every-length-a-closed-correction), and one ordinary derivative at depths at least $c/L$ costs at most $C_{\rm data} L$ after allowing for the cutoff derivative. This follows by the same small-disk integration by parts in [Criterion 16.2.1(iii)](#part-a-scalar-reduction-in-every-length-two-local-estimates) and covariance under rotations. Thus even with the sharp sign in [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis) one has arbitrarily rapid decay by angular integration by parts, using $p\gtrsim L,\ -q\ge1$. The completed $W$ bands converge uniformly by the kernel estimate and the fixed bounds on $D_z h,D_z(hF)$, giving $O_{\rm data}(L^{-1})$ per band. The other completed estimates have the same summability or better by smoothness. For the remainder near depth zero use the fixed diagonal bound for $\Lambda$ in [Criterion 16.2.1(iv)](#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the). Continuity and the quadrant condition give membership in $A$ by product Fejér approximation. This proves [(16.2.1)](#equation-a-scalar-reduction-in-every-length-to-statement-and-notation).

<a id="part-a-scalar-reduction-in-every-length-the-narrow-cone-estimate"></a>

#### (vi) The narrow-cone estimate

For $m=2$ one has $V=0$, recovering the division conclusion without a determinant of an inverse. In all lengths a sufficient estimate is

<a id="equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate"></a>

$$
\inf_{P\in A(\wedge^2)}
      \|d(Q_z+Q_w-P)\|_\mu\le C\|h\|_\mu .
\tag{16.2.9}
$$

 Indeed subtract $P$ inside the correction and use [(16.2.1)](#equation-a-scalar-reduction-in-every-length-to-statement-and-notation), with slack for the infimum. The result extends from smooth data by the fixed inverse and dilation correction in [Theorem 15.5.2(vi)](fourier-support-and-analytic-square-functions.md#part-exact-pair-division-under-an-analytic-exact-solutions-and-uniformity), and then by density to the closed space. Conversely a scalar solution of norm $C\|h\|_\mu$ in the algebra gives [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate) for these data, since the difference of solutions is closed and wedging it with any individual algebra inverse gives an analytic bivector primitive. No bound on that primitive alone is required.

In [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis) only $p$ is known to be comparable to $L$. A bound growing polynomially in $Ly$ from [(16.2.6)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates-2) is useless when $q=-1$. Also moving $d$ outside the multipliers before applying $d^2=0$ is unjustified. The operator includes the derivative of $d$, and its commutator with the cutoff remains even for the other term. One possibility is to exploit the depths in $\chi_z V$ before the integration in $y$, keeping cancellation under the final contraction. Neither [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate) nor unrestricted approximation follows here. At target one, [Lemma 16.2.2](#lemma-weighted-disk-moments-with-two-factors-and-the-deep-part) isolates the remaining interaction. Exact division for specific product weights is proved in [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary), [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors) and [Proposition 16.5.6](#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without).

<a id="lemma-weighted-disk-moments-with-two-factors-and-the-deep-part"></a>

### Lemma 16.2.2. Weighted disk moments with two factors and the deep part of the positive cone

This continues the scalar calculation in [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) for target $h=1$ only. We control every term of [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis) except the product of a high positive frequency of the exterior contraction with a low frequency of the integral at substantially deeper source points. Constants in this argument are uniform for the class in [Criterion 16.2.1(i)](#part-a-scalar-reduction-in-every-length-statement-and-notation), with the fixed cutoffs specified below.

<a id="part-weighted-disk-moments-with-two-factors-a-weighted-disk-lemma"></a>

#### (i) A weighted disk lemma

Use an arbitrary continuous strictly positive weight $\omega$ on the circle. All constants in this section are independent of its upper and lower bounds. For an integrable disk field $b$, prescribe just the negative coefficients of a boundary field $D$ by

$$
\int_{\mathbb T} \zeta k D\,dm=\int_{\mathbb D} k b\,dA
                                             \quad(k\text{ a polynomial in }\zeta).
$$

 Let $g,h_1,f$ and a fixed finite list $f_j$ be analytic disk contractions and let $\Phi$ be a bounded smooth coefficient in the $f_j,\overline{f_j}$ with first derivatives bounded. In an application to a smooth rational function on a gap set one can extend it smoothly with a cutoff away from the gap. Let $\chi$ be smooth with modulus bounded by one and derivative bounded by $C/s$ on its support in $1-|\zeta|^2\le C s$, $0<s\le1$, or take $\chi=1$. For

$$
b=\chi\Phi\,\tilde g\,\tilde h_1\,\overline{f'},
       \quad \tilde g\in\{g,\bar g\},\quad
                      \tilde h_1\in\{h_1,\overline{h_1}\},
$$

 there is a choice of $D$ with

<a id="equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma"></a>

$$
\|D\|_{2,\omega}\le
                         C(\|g\|_{2,\omega}+\|h_1\|_{2,\omega}).
\tag{16.2.10}
$$

 Only data smooth on the closed disk are needed below. Derivatives of the cutoff in this statement need only satisfy the indicated bound where they are nonzero, in the indicated collar. In particular the value of the cutoff may be one on the deeper part.

Take $B$ outer with $|B|^2=\omega$ and $k=B K$, so $\|K\|_2=\|k\|_{2,1/\omega}$. Here the outer can be obtained by exponentiating the analytic Schwarz integral of $\tfrac12\log\omega$. Write $d\lambda=\log(1/|\zeta|^2)dA$. For bounded analytic $u$ of norm at most one and $V\in H^2$ we have

$$
\|V'\|_{L^2(\lambda)}\le\|V\|_2,\quad
 \|u' V\|_{L^2(\lambda)}\le2\|V\|_2,\quad
 \|V\|_{L^2(\lambda)}\le\|V\|_2
$$

 by the weighted monomial identity and the product rule. In particular

<a id="equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma-2"></a>

$$
\|B' g h_1\|_{L^2(\lambda)}
 \le \|(B g)' h_1\|_{L^2(\lambda)}
                      +\|g' B h_1\|_{L^2(\lambda)}
 \le \|B g\|_2+2\|B h_1\|_2 .
\tag{16.2.11}
$$

 Both bounded factors are used in this step.

Apply $\int k b\,dA=\int\partial(\zeta k b)d\lambda$. The term differentiating $B$ is bounded by [(16.2.11)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma-2) times $\|f' K\|_{L^2(\lambda)}$. For the derivative of $K$ use $\|K'\|_{L^2(\lambda)}$ and $\|f' B g\|_{L^2(\lambda)}$. Derivatives of $g,h_1$ cost $\|g' B h_1\|_{L^2(\lambda)}$ or $\|h_1' B g\|_{L^2(\lambda)}$ paired against $f' K$. For $\Phi$ the derivative is bounded by $C\sum|f_j'|$, and the same argument applies. A derivative of the cutoff satisfies $\|(\partial\chi) B g\|_{L^2(\lambda)}\le C\|B g\|_2$ by integrating on the collar. The remaining term differentiating $\zeta$ uses the third monomial bound, and $\partial\overline{f'}=0$. Thus the integral is bounded by the right side of [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma) times $\|k\|_{2,1/\omega}$. Duality proves [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma). The identity was applied to the original polynomial and smooth data, so boundary derivatives of the outer function were never required.

<a id="part-weighted-disk-moments-with-two-factors-the-term-retained-from"></a>

#### (ii) The term retained from [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis)

Use $r=e^{-t},\ 1\le Lt\le2$ and angular variables $z,w$ on the unit circles. Write $K_{A_0}(rz,\xi)$ for the kernel of ${\cal R}_z$ in [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2). At target one $T_w=-{\cal R}_z(\chi_z V)$. Fix $c,C>0$ with $c L\le p\le C L$ on the support of $M_L\rho_z$. Let $S_L^z$ be a smooth low frequency cutoff in the $z$ angle, one on $|p|\le c L/8$, supported on $|p|\le c L/4$, obtained by scaling a fixed function. Let $d_{L,t}(z,\tau)$ be contraction by the $z$ frequency band of $F(rz,r\tau)$ given by a smooth cutoff identically one on $[3c L/4,(C+c/4)L]$, supported in $[c L/2,(2C+c)L]$. Here $\tau$ varies over the disk.

In [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis) first perform the $x$ integral. For $p>0$, $2\int_t^\infty e^{-p(x-t)}D_z\,dx$ recovers the coefficient at $t$, by integration by parts. The remaining negative $w$ coefficients are precisely the moments in [Lemma 16.2.2(i)](#part-weighted-disk-moments-with-two-factors-a-weighted-disk-lemma) for

<a id="equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from"></a>

$$
b_{L,t,z}(\tau)=-r\,d(rz,r\tau)T_w(rz,r\tau).
\tag{16.2.12}
$$

 Indeed $2\int_t^\infty e^{q(y-t)}\bar w\,(\cdot)_{t,y}\,dy$ on $q<0$, with $\bar w$ evaluated at radius $e^{-y}$, equals the disk moment of order $-q-1$ of $r(\cdot)(rz,r\tau)$. This accounts for the factor $r$ and the sign.

Replace [(16.2.12)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from) by

<a id="equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2"></a>

$$
b^{\rm deep}_{L,t,z}(\tau)=
 r\, d_{L,t}(z,\tau)
     \int_{s_\xi>16/L}
       (S_L^z K_{A_0})(rz,\xi)\,\chi_z(\xi,r\tau)V(\xi,r\tau)\,dA(\xi).
\tag{16.2.13}
$$

 The cutoff $S_L^z$ acts in the first angle of the kernel only. Choose the negative coefficients prescribed by [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2), with zero completion on $q\ge0$, apply the same $M_L\rho_z$ and integrate in $t$ and sum in $L$ as in [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive). Call this $Q_z^{\rm deep}$ and use the transposed prescription with the appropriate sign for $Q_w^{\rm deep}$. The term "deep" here compares the source depth $s_\xi=1-|\xi|^2$ to the scale $1/L$. On its support the other depth is also at least $s_\xi/2$.

We claim there are continuous bivectors $R_z,R_w$, with

<a id="equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3"></a>

$$
\begin{aligned}
 Q_z-Q_z^{\rm deep}-R_z&\in A(\wedge^2),\qquad
 Q_w-Q_w^{\rm deep}-R_w\in A(\wedge^2),\\
             \|R_z\|_\mu+\|R_w\|_\mu&\le C_* .
 \end{aligned}
\tag{16.2.14}
$$

 In particular [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate) for target one reduces to the same estimate with just [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) and its transpose. In proving this one must complete the negative coefficients before estimating norms. There is no claimed weighted boundedness of a sharp sign projection.

<a id="part-weighted-disk-moments-with-two-factors-the-high-positive-cutoff-supplies-a-second-analytic-factor"></a>

#### (iii) The high positive cutoff supplies a second analytic factor

Write $x=\arg z,\ \xi=\rho e^{i(x+\alpha)}$ in the integral at output angle $x$. Either kernel used below has the form $e^{-ix} k_{t,\rho}(\alpha)$ under this substitution. This holds after a multiplier in the output angle as well, by simultaneous rotation. For $s_\xi\le16/L$ keep the original kernel. For $s_\xi>16/L$ keep the kernel with $I-S_L^z$ applied. The omitted low part gives exactly [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) after the output cutoff by the frequency support of $S_L^z$ and the plateau in $d_{L,t}$.

Insert a smooth positive $z$ band $\Pi_L$ equal to one on $[cL,CL]$ and supported in $[cL/2,2CL]$ before the disk moment. The angular kernels of these multipliers cost $C_N L(1+L|v|)^{-N}$ for every fixed $N$, where $v$ is angular displacement in $[-\pi,\pi]$. For a fixed relative angle $\alpha$ the field to which $\Pi_L$ applies has, componentwise up to scalar factors and the kernel, the form

$$
e^{-ix} A(x,\tau)\,
       \overline{(\partial_z F_i)(\rho e^{i(x+\alpha)},r\tau)}
       \overline{(\partial_w F_j)(\rho e^{i(x+\alpha)},r\tau)} .
$$

 Here $A$ is smooth in the entries and conjugates of $F(r e^{ix},r\tau)$ and $F(\rho e^{i(x+\alpha)},r\tau)$ with fixed bounds. This uses [(16.2.2)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction) and the exterior contraction in [(16.2.12)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from). The cutoff $\chi_z$ is independent of $x$. If we freeze $A$ at the output angle $x$, the rest has only strictly negative frequencies in the integration angle $x-v$. Thus the difference $A(x-v,\tau)-A(x,\tau)$ may be inserted exactly. Decompose it by the real mean value formula, after a smooth extension off the gap set, into differences of the listed entries or their conjugates times bounded smooth coefficients. A derivative of a coefficient in $\tau$ costs only the sum of the absolute first derivatives of the underlying analytic contractions, also on the line segments of the mean value formula by linearity.

On $s_\xi\asymp1/J$, with $J$ dyadic, the first conjugated derivative divided by $C J$ is a disk contraction $g$ up to conjugation. The second one with the factor $r$ is a conjugated disk derivative. The difference from $A$, divided by two, supplies $h_1$ up to conjugation. The derivative of $\chi_z$ in $\tau$ costs $C J$ only in $1-|\tau|^2\le C/J$. Thus [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma) applies with an outside factor $C J$. This use of an analytic second factor is the reason for restricting the target to one. A high frequency of an unconstrained scalar target need not supply a bounded factor.

<a id="part-weighted-disk-moments-with-two-factors-summation"></a>

#### (iv) Summation

Use [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma) at angle $x$ with $\omega(w)=w_L(e^{ix},w)$ from [Lemma 15.5.1](fourier-support-and-analytic-square-functions.md#lemma-localized-analytic-energy-for-doubling-measures). This is continuous and strictly positive. In fact the marginals are Haar by [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement), so boundaries of the balls have zero mass. We detail the estimates before summing the strips. With $e_J$ as in [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive), $H=\max(L,J)$, and some fixed $M$ depending on its exponent $b$, the two factors on the right of [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma) have the boundary bound

<a id="equation-weighted-disk-moments-with-two-factors-and-summation"></a>

$$
|g|+|h_1|\le
 C (1+L|v|+L|\alpha|)^{b+1} \max(L/J,J/L)^M
                         e_H(F)(e^{ix},w).
\tag{16.2.15}
$$

 For $g$ use the ordinary derivative bound at depths $-\log\rho$ and $t$, with the outside divisor $C J$. For $h_1$ integrate the angular derivative along the arc of length $|v|$ at the indicated radius. Both depths are at least $c_0/H$, and after multiplication by $H$ are bounded above by $C\max(L/J,J/L)$ when $\rho\ge1/2$. At smaller $\rho$ use the maximum modulus principle for first derivatives on the circle of radius $1/2$ and allow the same polynomial loss, as then $J$ is bounded. This also proves the assertion for differences at radius $r$.

For completeness the kernel estimates needed with this polynomial loss are as follows. On the part $s_\xi\le16/L$, after integration in $\xi$ on the dyadic strip of $J$, the cost of the absolute kernel times $(1+L|\alpha|)^{b+1}$ is

$$
\le (C/L)\min(1,(L/J)^{A_0}).
$$

 Indeed $J\gtrsim L$, and $|1-rz\bar\xi|\gtrsim 1/L+|rz-\xi|$. The angular cost is bounded by $C(1+L|rz-\xi|)^{b+1}$ for radii bounded below. Otherwise $L$ is bounded on this part. The claim follows by integration of $1/|rz-\xi|$ with the power factor, taking $A_0$ sufficiently large. On $s_\xi>16/L$ one has $J\lesssim L$ and $|rz-\xi|\gtrsim 1/J+|\alpha|$, with absolute constants including small $\rho$. Each angular derivative of order $n$ of the unfiltered kernel costs at most

$$
C_n J^{n+1}(1+J|\alpha|)^{-A_0}.
$$

 Apply $I-S_L^z$, factoring out $L^{-n}$ and the derivative of order $n$. The remaining multiplier has symbol $(1-S(\xi))/(i\xi)^n$ in frequency divided by $L$, smooth at zero, where $S$ is the fixed low cutoff. For $n\ge2$ its kernel is bounded by $C_{n,N} L(1+L|\theta|)^{-N}$ for arbitrarily large fixed $N$ by differentiation and periodization. Consequently the integral with the same angular cost is at most

$$
(C_n/J)(J/L)^{n-b-1}.
$$

 The two powers of $1/J$ in the area estimate before multiplying by $J$ come from the radial strip width and angular integration. These estimates are valid for the rotational form of either kernel used in [Lemma 16.2.2(iii)](#part-weighted-disk-moments-with-two-factors-the-high-positive-cutoff-supplies-a-second-analytic-factor).

Integrate [(16.2.15)](#equation-weighted-disk-moments-with-two-factors-and-summation) against the absolute kernel bounds and the kernel of $\Pi_L$, including the factor $C J$ from [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma). For any needed fixed $B_1$, by choosing $A_0$ and $n$ sufficiently large in terms of $b,M,B_1$, the prescribed moments at $x$ have a completion with norm at most

<a id="equation-weighted-disk-moments-with-two-factors-and-summation-2"></a>

$$
C\left\|\,e_L(F)+
             \sum_{J\ge L}(L/J)^{B_1} e_J(F)\,\right\|_{2,\omega}.
\tag{16.2.16}
$$

 Indeed for $J<L$ in the high-pass estimate the remaining summable factor is $(J/L)^{n-b-1-M}$ and $H=L$. For $J\ge L$ in the other estimate it is bounded by $C(L/J)^{A_0-1-M}$. Only bounded ratios overlap. This argument can equivalently be made by taking absolute values of the moment functional on one polynomial before invoking duality, so it requires no measurable selection under the source integrals.

For each fixed $L$ the minimum second norm completion can be used measurably in $x,t$. To see this directly, the moment functional on $\tau$ times analytic polynomials extends to their closure in $L^2(1/\omega)$. Take Riesz representatives on the successive finite monomial spans by their positive definite Gram matrices. These are measurable and converge in that norm by the Hilbert projection theorem. Complex conjugation and division by $\omega$ give the required representative in $L^2(\omega)$. At fixed $L$ the weights are bounded above and away from zero uniformly in angle, so these choices yield a jointly measurable field up to null sets, also by second norm convergence on the joint parameter space.

Integrate [(16.2.16)](#equation-weighted-disk-moments-with-two-factors-and-summation-2) squared in $x$, giving exactly the weight $w_L$ on both angles. The kernel of $M_L\rho_z$ at time $t$ is bounded by $C L K_L$. Since $K_L*\mu\le C w_L$, Jensen and integration over the time interval of length $1/L$ give the square sum of band norms by [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates) and its tail version. The completed bands are supported away from [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement), so they sum with bounded second norm by orthogonality at separated scales. Completing after $\Pi_L$ only changes the output at $p>0,\ q\ge0$, hence by analytic polynomials for each band.

Finally, for the individual smooth data the original narrow bands with zero completion are absolutely summable in supremum norm by [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive). Those defined from [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) with zero completion have the same property. The factor $d_{L,t}$ is rapidly decreasing in supremum norm to any power of $1/L$ by analyticity across the boundary, the other kernel has bounded absolute integral after the smooth low cutoff, and all remaining costs, including the number of coefficients, grow at most polynomially. Thus one can complete only finitely many bands, taking the difference of zero-completed bands on the remaining tail with total supremum cost at most one. This gives a continuous $R_z$ with [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3), and the transpose gives $R_w$. The cutoff for that final tail may depend on the individual data. This does not affect the uniform norm bound.

<a id="part-weighted-disk-moments-with-two-factors-remaining-estimate"></a>

#### (v) Remaining estimate

The support condition in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) makes each retained negative $w$ moment decay at frequencies much larger than the inverse source depth. However the first coordinate contraction is evaluated near depth $1/L$, and its high positive frequency can multiply all low frequencies of the integral. An estimate for the latter on each individual dyadic source strip would still allow a logarithmic loss. One possibility is to control their sum modulo analytic terms in the second coordinate, or to exploit the final exterior contraction on the product before summing. This does not resolve [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate) for scalar target one. No assertion for a general scalar target in length greater than two is drawn from [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3).

<a id="proposition-a-common-completion-of-the-triple-moments-on-rotating-lines"></a>

### Proposition 16.2.3. A common completion of the triple moments on rotating lines

We give a result for all fixed finite lengths at target one. It concerns the full primitive before restriction to an angular frequency interval. It does not yet give the norm bound for [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2).

<a id="part-a-common-completion-of-the-triple-the-two-signs-of-the-total-index"></a>

#### (i) The two signs of the total index

Use the smooth data and the kernel $K_{A_0}$, the two cutoffs and the three-vector $V$ in [(16.2.2)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction)–[(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2), with $h=1$ and $A_0$ sufficiently large, say at least 20. The cutoffs are smooth functions of the ratio of ordinary depths $s_u/s_w$, constant off a fixed compact interval in that ratio. Write $z=\zeta,\ w=\zeta t$ on the torus. The total index $n=p+q$ of $z^p w^q$ is its $\zeta$ index.

There is a boundary three-vector $R$, with

<a id="equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total"></a>

$$
\mathop{\rm ess\,sup}_{t\in\mathbb T}
      \left(\int_{\mathbb T}|R(\zeta,\zeta t)|^2dm(\zeta)\right)^{1/2}
                   \le C_{m,\delta,A_0},
\tag{16.2.17}
$$

 having for every trigonometric polynomial $H$ with only $q\ge0$ the moments

<a id="equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2"></a>

$$
\begin{aligned}
 \int_{\mathbb T^2} z w H(z,w)R(z,w)\,dm_2
     &=\int_{\mathbb D^2} \chi_z(u,w)V(u,w)\,{\cal K}H(u,w)
                                                 \,dA(u)dA(w),\\
 {\cal K}H(u,w)&=\int_{\mathbb T} z K_{A_0}(z,u) H(z,w)\,dm(z).
 \end{aligned}
\tag{16.2.18}
$$

 This sign of $R$ corresponds to $-T_w$ in [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2). The moments prescribe precisely the negative $w$ coefficients. There is a transposed assertion. Neither requires a doubling hypothesis. The essential supremum in [(16.2.17)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total) uses angular Haar measure.

More precisely, the functional in [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) is bounded by $C\|H\|_{L^1(dm_2)}$ separately on $q\ge0,n\ge0$ and $q\ge0,n<0$. Thus $R$ can be chosen by taking two bounded torus fields and retaining complementary ranges of total indices. Indeed extend each functional by Hahn–Banach on the tests $zwH$. From the field for the first range retain the total indices $\le-2$, and from the second retain the indices $>-2$. This preserves the moments by orthogonality of characters under bilinear integration, and gives [(16.2.17)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total) by Parseval in $\zeta$. Equivalently the moment functional costs $C\int\|H(\zeta,\zeta t)\|_{L^2_\zeta}\,dm(t)$.

We prove the two bounds. We use the area estimates of [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses)–[§22.1(vi)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-pairing-over-tents), specifically [(22.1.7)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-pairing-over-tents)–[(22.1.9)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-2) and their proof for Hilbert space tests. Interior derivatives in the following estimates are ordinary, and $dA$ is normalized planar area.

<a id="part-a-common-completion-of-the-triple-estimates-on-comparable-and-separated-depths"></a>

#### (ii) Estimates on comparable and separated depths

We give a useful absolute estimate first. Let $P$ be a scalar analytic polynomial on the bidisk. Its nontangential maximal function with apertures $a_1,a_2\ge1$ in the two variables has first norm at most

<a id="equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths"></a>

$$
C (a_1 a_2)^2\|P\|_1 .
\tag{16.2.19}
$$

 For example apply iterated Poisson domination to $|P|^{1/2}$, then the two interval maximal operators in second norm. An aperture $a$ costs at most $C a$ before squaring, by enlarging the interval at each scale. We allow conjugation in the argument of either coordinate and a measure-preserving boundary change of variables $(z,w)\mapsto(z,w/z)$. Normalized derivatives with a fixed finite number of factors of the corresponding depth have the same estimate with enlarged apertures by Cauchy's inequality.

Consider boxes of angles of side comparable to $b$ in both coordinates and ordinary depths $s_u\asymp l,\ s_w\asymp b$, with $l\le C b$ and $l,b$ dyadic in $(0,1]$. At each fixed ratio $l/b$, the masses

<a id="equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths-2"></a>

$$
|F_u||F_w|\, dA(u)dA(w)
\tag{16.2.20}
$$

 satisfy a square Carleson bound with constant independent of the ratio. In detail, over an angular square of side $b_0$ sum the masses at $b\le b_0$ in that square. The sum is at most $C b_0^2$. To verify it, use $dA(u)dA(w)$ bounded by a constant times $ds_u ds_w\,dm_2$ in polar coordinates. Cauchy–Schwarz reduces the assertion to a square sum of $l F_u$ and of $b F_w$ with the normalized radial measures $ds_u/l,\ ds_w/b$. For the first, localize by the analytic peak $b_0^*$ at the center of this square defined as in [Lemma 15.5.1(iv)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) with $N=1/b_0$ and power at least two. It has second norm squared at most $C b_0^2$ under product Haar and modulus bounded below throughout the specified boxes. Use $|b_0^* F_u|\le|(b_0^* F)_u|+|(b_0^*)_u|$. For either analytic input replace the second radius by one in the full angular integral by Parseval. Then integrate in the first depth, using the disk derivative second norm estimate and bounded overlap of the strips in $l$. For the other derivative interchange coordinates. This proves the assertion, also for the largest depths.

Consequently the integral against [(16.2.20)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths-2) on these strips of any function bounded on each such box by the infimum over its angular square of a nonnegative maximal function $P^*$ costs $C\|P^*\|_1$ at each fixed ratio. Use dyadic angular squares at the stated scale and sum over maximal squares where the infimum exceeds a given threshold, then integrate the threshold. Fixed changes in the constants of comparison are harmless. In particular on comparable depths we can integrate a nontangential maximal bound for an analytic test, with the angle change in [(16.2.19)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths) if needed. In the changed coordinates the image of a square of side $b$ has diameter $O(b)$. This fact will also be used when both evaluation depths for the test are comparable to $b$ even though the first depth of $F$ is smaller.

<a id="part-a-common-completion-of-the-triple-tests-with-nonnegative-total-index"></a>

#### (iii) Tests with nonnegative total index

Now $H(z,w)=P(z,w/z)$ on the boundary for an analytic polynomial $P$, with $\|P\|_1=\|H\|_1$. At fixed $w$ in the disk the contour integral for ${\cal K}H$ has integrand

$$
\frac{1}{2\pi i}\frac1{z-u}
       \left(\frac{s_u}{1-z\bar u}\right)^{A_0}
                         P(z,w/z)\,dz .
$$

 First take $s_u\le s_w/8$. Move the contour to $|z|=\sqrt{1-s_w/2}$, between $|w|$ and $|u|$. The residue is $P(u,w/u)$. On the new circle the two evaluation depths of $P$ are comparable to $s_w$, and the absolute kernel against angle is bounded by

$$
C (s_u/s_w)^{A_0}s_w^{-1}
             (1+|\arg z-\arg u|_{\mathbb T}/s_w)^{-A_0-1}.
$$

 Here and below angular differences use the shorter distance. The bound follows from the radial separation and from the two denominators, including when $s_w$ is bounded below. On $s_w/8\le s_u\le2s_w$ move instead to $|z|=\sqrt{1-s_w/16}$, above $|u|$, and take no residue. The same bound holds with the ratio factor replaced by a constant. This puts both test depths at scales comparable to $s_w$ also in the second case.

The integrals of the contour errors in [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) cost $C\|P\|_1$. In fact $|V|\le C_\delta |F_u||F_w|$. On angular annuli of radius $2^j s_w$ use [(16.2.19)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths) with apertures $C2^j$ in both coordinates, and [(16.2.20)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths-2) with the square infimum estimate. The powers of the kernel allow summation in $j$, and the factor $(s_u/s_w)^{A_0}$ gives summation over separated depth ratios. This argument does not estimate the boundary integral by the average of the modulus of a boundary $H^1$ function at every scale.

For the residue one may use a smooth cutoff $\psi$ equal to one when $s_u/s_w\le1/16$, zero above $1/8$, at the cost of a comparable-depth error of the same kind. We may also include $\chi_z$ in $\psi$. This cutoff is one for all sufficiently small ratios. In $w=u\eta$ put $f(u,\eta)=F(u,u\eta)$. Then

$$
\int \psi V(u,w) P(u,w/u)\,dA(u)dA(w)
       =\int \tilde\psi(u,\eta) V_f(u,\eta)\,uP(u,\eta)
                                                    \,dA(u)dA(\eta).
$$

 Indeed $V_f=\bar u V(u,u\eta)$ by the chain rule and alternation in the two conjugate derivatives, and the Jacobian is $|u|^2$. The transformed cutoff vanishes away from $|u|$ near one and has derivatives supported where the two depths are comparable. Its derivatives of orders $(i,j)$, $i,j\le1$, are bounded by $C s_u^{-i}s_\eta^{-j}$. This follows from $s_{u\eta}=s_u+|u|^2 s_\eta$.

Apply the proof of [(22.1.6)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2) to $f$ and $uP$ with this cutoff. Terms without a derivative on it have the very same bounds by [(22.1.7)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-pairing-over-tents)–[(22.1.9)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-2). All terms with a differentiated cutoff are on comparable depths. The two integration-by-parts factors $s_u s_\eta$ absorb the cutoff derivatives and the remaining differentiated factors, since first and mixed derivatives of $f$ obey the corresponding Cauchy bounds. What remains is bounded by a constant times [(16.2.20)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths-2) for $f$ times a maximal bound for $uP$, including normalized derivatives if needed. This costs $C\|P\|_1$ by [Proposition 16.2.3(ii)](#part-a-common-completion-of-the-triple-estimates-on-comparable-and-separated-depths). For the integration by parts one may first truncate the radial integrals at radii tending to one. The cutoff times the integration-by-parts weights gives vanishing boundary terms, also after a derivative in the other variable, by the weighted derivative bounds just stated and smoothness of the individual data. This finishes the nonnegative case.

<a id="part-a-common-completion-of-the-triple-tests-with-negative-total-index"></a>

#### (iv) Tests with negative total index

Here all $p<0$, so $H(z,w)=J(\bar z,w)$ on the torus with $J$ analytic. For $k\ge1$ the transform in [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) on $z^{-k}$ is

$$
u^{-k}\left(1-s_u^{A_0}\sum_{i=0}^{k-1}
                \binom{A_0+i-1}{i}|u|^{2i}\right)
       = \bar u^k\sum_{j=0}^{A_0-1}\binom{k+j-1}{j}s_u^j .
$$

 The first equality with the integral follows by residues at $u,0$ when $u\ne0$. The polynomial identity after multiplication by $u^k$ follows by differentiating both sides in $|u|^2$ and comparing at zero. Use continuity at $u=0$. Thus with $D=x\partial_x$ on the first argument of $J$ the test in the integral becomes

<a id="equation-a-common-completion-of-the-triple-moments-tests-with-negative-total-index"></a>

$$
h(u,w)=\sum_{j=0}^{A_0-1}s_u^j
           \left[\binom{D+j-1}{j}J\right](\bar u,w).
\tag{16.2.21}
$$

 For $j>0$ only derivative orders $1\le a\le j$ occur. This formula allows unbarred integration by parts even though the test is no longer holomorphic in both variables.

We check the area estimates needed in [§22.1](fourier-projections-and-rectangles.md#section-fourier-subspaces-and-finite-sections). For any Hilbert space valued analytic polynomial $J_0$ on the disk, put $h_0$ equal to [(16.2.21)](#equation-a-common-completion-of-the-triple-moments-tests-with-negative-total-index) with $J_0$ as input and the second variable absent. Each of $h_0,\partial_u h_0,b'(u)\otimes h_0$ has conic area function of first norm at most $C_{A_0}\|J_0\|_1$ when $b$ is a disk contraction, also for the pointwise parameter variant of [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a). In the term $j=0$ the derivative is zero, and for multiplication apply [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a) to the analytic conjugate of $J_0(\bar u)$ with values in the conjugate Hilbert space, giving the identical pointwise norms. When $j>0$, use $|b'|\le C/s_u$ and note that $\partial_u$ only hits the power of $s_u$. It suffices to bound the area function for

$$
s_u^{a-1}|J_0^{(a)}(\bar u)|,\qquad a\ge1 .
$$

 By the submean and Cauchy estimates its square is bounded by a constant times the mean square of $J_0'$ over the disk about $\bar u$ of radius $s_u/8$. Integrating over a cone and reversing integrals bounds the resulting square by the area integral for $J_0'$ over a reflected cone of fixed larger aperture. Indeed the depths are comparable in each averaging disk and the possible centers have area $O(s_u^2)$. [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a) holds also at this enlarged aperture by its proof, since both the second norm area calculation and the maximal theorem allow fixed enlargements.

It follows that all the tests in the last display of the proof of [(22.1.6)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2), formed from $h$ of [(16.2.21)](#equation-a-common-completion-of-the-triple-moments-tests-with-negative-total-index), have area functions of first norm at most $C\|J\|_1$. Here are the order details. For $T_w T_u h$, first apply [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a) in $w$ with Hilbert parameter $u$ over its cone. The input $T_u h$ is analytic in $w$, even when $T_u$ means multiplication by $F_u$. Integrate in the other boundary angle and use the preceding disk assertion in $u$ for every boundary $w$. For $F_u\otimes\partial_w h$, first use the disk assertion in $u$ with Hilbert parameter $w$ over its cone, applied to $\partial_w J$, then [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a) in $w$ at each boundary first argument. This proves the needed reverse order in particular. For $F_{uw}\otimes h$ subtract $F_u\otimes\partial_w h$ from $\partial_w(F_u\otimes h)$. These estimates justify using [(22.1.7)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-pairing-over-tents) with $v=|F_u||F_w|$ after the two integrations by parts whenever no derivative falls on $\chi_z$.

The remaining cutoff terms are on comparable depths. The normalized derivatives of [(16.2.21)](#equation-a-common-completion-of-the-triple-moments-tests-with-negative-total-index) of the orders needed there are bounded by [(16.2.19)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths) for $J$ with the reflected first angle. Thus the argument for differentiated cutoffs in [Proposition 16.2.3(iii)](#part-a-common-completion-of-the-triple-tests-with-nonnegative-total-index) applies, with no change of variables in the area integral. This proves the negative case and completes [(16.2.17)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total)–[(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2).

<a id="part-a-common-completion-of-the-triple-scope"></a>

#### (v) Scope

The boundary kernel in [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) is the continuous extension obtained in [Criterion 16.2.1(ii)](#part-a-scalar-reduction-in-every-length-a-closed-correction). Vanishing when only the evaluated variable approaches the circle is unnecessary. Only continuity and the simultaneous diagonal estimates enter [(16.2.4)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-3) and [Criterion 16.2.1(iv)](#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the).

In particular convolution of $R$ in the two angular variables with kernels of uniformly bounded first norm preserves [(16.2.17)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total) up to that bound by Minkowski and translation. For a continuous such convolution the bound holds at every $t$, and integration against an arbitrary angular probability gives the same second norm bound. These statements alone do not give a square sum for the products with the varying bands $d_{L,t}$ in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2). Completion can introduce $q\ge0$ terms, and cutting sharply to $q<0$ need not be bounded for the weighted norms under consideration. These hypotheses alone have not yielded scalar division in every length. For the restricted mixed products, see the results for target one in [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary), [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors) and [Proposition 16.5.6](#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without).

<a id="proposition-a-logarithmic-cost-in-the-number-of-active-scales-on"></a>

### Proposition 16.2.4. A logarithmic cost in the number of active scales on rotation-invariant laws

We prove a bound at target one and in every fixed finite length. We use [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive), [Lemma 16.2.2](#lemma-weighted-disk-moments-with-two-factors-and-the-deep-part) and [Proposition 16.2.3](#proposition-a-common-completion-of-the-triple-moments-on-rotating-lines), with the limiting convention in [Proposition 16.2.3(v)](#part-a-common-completion-of-the-triple-scope).

<a id="part-a-logarithmic-cost-in-the-number-estimate"></a>

#### (i) Estimate

Let $\mu$ have full support and doubling constant at most $D_0$ on the torus, and be invariant under

<a id="equation-a-logarithmic-cost-in-the-number-of-estimate"></a>

$$
(z,w)\longmapsto(\zeta^a z,\zeta^b w),
            \qquad \zeta\in\mathbb T,
            \qquad a,b\in\mathbb N,\quad 1/B\le b/a\le B
\tag{16.2.22}
$$

 for one fixed pair of positive integers. Constants can depend on $B,D_0,m,\delta$ only. In particular this includes rotating lines over a full-support doubling angular law. The nonconstant spectrum lies on $ap+bq=0$, so the mixed margin required by [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) and [Theorem 15.5.5](fourier-support-and-analytic-square-functions.md#theorem-the-analytic-square-function-for-doubling-cone-laws) is available uniformly. Assume $F$ extends analytically across the closed bidisk and $\delta\le |F|\le1$ everywhere on it.

Use $e_L,w_L$ in [Criterion 16.2.1(iii)](#part-a-scalar-reduction-in-every-length-two-local-estimates) for dyadic $L\ge1$, with the exponents there chosen in terms of the stated constants. Set

$$
u_L=A^{-1}\int e_L(F)^2 w_L\,dm_2,\qquad \sum_L u_L\le1
$$

 by fixing $A$ sufficiently large in [(16.2.5)](#equation-a-scalar-reduction-in-every-length-to-two-local-estimates). Let $\mathcal I$ be the scales where either of the positive bands of the row in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) and its transpose can be nonzero. One may include extra scales. There is $G\in A(\mathbb D^2)^m,\ FG=1$, with

<a id="equation-a-logarithmic-cost-in-the-number-of-estimate-2"></a>

$$
\boxed{\quad\|G\|_\mu\le C\left(1+
        \left[\sum_{L\in\mathcal I} u_L(1+\log(1/u_L))^2\right]^{1/2}
                                   \right).\quad}
\tag{16.2.23}
$$

 A zero summand is interpreted by continuity. The use of $A$ for a constant is separate from the notation for the algebra. In particular the cost is at most $C(1+\log(1+\#\mathcal I))$ for finitely many active scales. For polynomials of separate degrees at most $d$, the bound is

<a id="equation-a-logarithmic-cost-in-the-number-of-estimate-3"></a>

$$
C(1+\log(1+\log(2+d))).
\tag{16.2.24}
$$

 No uniformity in $d$ is inferred. The same cost in [(16.2.23)](#equation-a-logarithmic-cost-in-the-number-of-estimate-2) applies if the defining weights $u_L$ are replaced by normalized integrated squares of the actual bands as specified in [Proposition 16.2.4(iv)](#part-a-logarithmic-cost-in-the-number-summation).

<a id="part-a-logarithmic-cost-in-the-number-a-variant-of-the-moment-completion"></a>

#### (ii) A variant of the moment completion

Take the moment problem [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) for an analytic row $f$ with the same gap. The following changes are allowed together.

- Split at $n=ap+bq=0$ with the parameters in [(16.2.22)](#equation-a-logarithmic-cost-in-the-number-of-estimate). The two retained pieces on the representing side are then $n\le-(a+b)$ and $n>-(a+b)$.

- Replace the cutoff $\chi_z$ by a smooth function of the two depths, supported on $s_u\le C_0 s_w$, equal to one on $s_u\le c_0 s_w$, with first and mixed partial derivatives bounded by $C s_u^{-i}s_w^{-j}$, $0\le i,j\le1$. Here $c_0,C_0$ are fixed positive constants with $c_0<C_0$.

- Additionally multiply it by $\phi(Ls_u)$, $0\le\phi\le1$, with $\phi=0$ up to 16 and $\phi=1$ from 32 on, a fixed smooth transition.

The two separate moment bounds by $C\|H\|_1$ still hold uniformly in $L,a,b$. We verify this. For $n<0,\ q\ge0$ one has $p<0$, so [Proposition 16.2.3(iv)](#part-a-common-completion-of-the-triple-tests-with-negative-total-index) applies. For $n\ge0,\ q\ge0$ the change on the torus now gives $P(x,\eta)=H(x^a,x^b\eta)$, analytic in both variables with unchanged first norm. Use the same contour in $z$ as in [Proposition 16.2.3(iii)](#part-a-common-completion-of-the-triple-tests-with-nonnegative-total-index) on a sufficiently small ratio $s_u\le c_1 s_w$, with the new radius squared $1-2c_1 s_w$. On the rest use $1-c_1 s_w/2$. Choose $c_1>0$ sufficiently small in terms of $B,c_0$. To evaluate the test at $z$ on either new circle, choose any $a$-th root $x$ and put $\eta=w/x^b$. All choices give $H(z,w)$. The test depths satisfy

$$
1-|x|^2\asymp s_w/a,\qquad
                  1-|\eta|^2\asymp s_w .
$$

 The kernel estimates are unchanged up to constants. For an angular displacement $O(2^j s_w)$ in the first variable and $O(s_w)$ in the second, each boundary root can be continued so the two new displacements are $O(2^j s_w/a)$ and $O_B(2^j s_w)$. Consequently [(16.2.19)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths) applies with apertures $C_B 2^j$. For the maximal function on the original angles use the average over boundary roots with the corresponding shifted second argument. Every branch majorizes the same evaluated modulus and the integral of the averaged majorant is bounded by the integral in the new coordinates. This proves the square infimum estimate of [Proposition 16.2.3(ii)](#part-a-common-completion-of-the-triple-estimates-on-comparable-and-separated-depths) as used for the contour errors. At ratios comparable to $c_1$ the same argument allows smoothing the cutoff on the residue.

In that residue put $u=x^a,\ w=x^b\eta$. The change covers the relevant region $a$ times up to null sets and the row becomes $g(x,\eta)=f(x^a,x^b\eta)$. Since the determinant is $a x^{a+b-1}$ and $V_g=\overline{a x^{a+b-1}} V_f$, the test is now $x^{a+b-1}P(x,\eta)$ including the multiplicity factor. The cutoff derivatives of orders $i,j\le1$ hitting the smoothed ratio are bounded by $C s_x^{-i}s_\eta^{-j}$. On their support $s_u\asymp s_w,\ s_x\asymp s_w/a,\ s_\eta\asymp s_w$. This follows from $a s_x\asymp s_u$ there and differentiation of $s_{x^b\eta}$.

For terms with these ratio derivatives the absolute estimate of [Proposition 16.2.3(iii)](#part-a-common-completion-of-the-triple-tests-with-nonnegative-total-index) has a uniform version even as $a$ grows. After paying for the differentiated factors by the depth weights, the two conjugated derivatives occur in an alternating product. Terms proportional to $f_w\wedge f_w$ vanish, leaving the bound

$$
|V_g|\le C a |x|^{a+b-1}|f_u|\,|f_w| .
$$

 The same numerator remains under unbarred differentiation of the denominator. Changing back to $u,w$ and accounting for multiplicity costs at most $C |f_u||f_w|\,dA(u)dA(w)$, because $|x|^{a+b-1}$ is bounded below in this region. The normalized test derivatives are bounded by the branch maximal functions just described by Cauchy's estimate, including the monomial factor. We can therefore use [(16.2.20)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths-2) at comparable depths in the original coordinates. Without ratio derivatives the unmodified [(22.1.7)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-pairing-over-tents)–[(22.1.9)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-2) estimates in the transformed coordinates suffice, subject to the extra cutoff checked next.

A derivative of $\phi$ in the first variable is bounded by $C/s$ on a single strip of depths $s\asymp 1/L$ in the reflected case and $s\asymp 1/(aL)$ on the transformed residue. In the latter case this is on the support of the residue, where $s_u$ is small. Products with a differentiated ratio were already covered. For the other terms use the additional allowable disk operator on the test in [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a),

$$
h\longmapsto s^{-1}\mathbf1_{s\asymp s_0}h
$$

 where $s=1-|x|^2$. Its conic area norm is bounded pointwise by a constant times the nontangential maximal function of $h$, since the strip in a cone has area $O(s_0^2)$. This gives the first norm bound by subharmonicity of the square root of the Hilbert norm and the maximal theorem. In the reflected case the normalized derivatives in [(16.2.21)](#equation-a-common-completion-of-the-triple-moments-tests-with-negative-total-index) satisfy the identical maximal bound by Cauchy estimates. The second-variable disk argument is unchanged, since after majorization this first-variable strip operator is independent of the second variable. This proves the variant. For fixed data the Stokes steps with the new cutoff are away from the joint outer corner and need no uniform boundary regularity of the data.

<a id="part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of"></a>

#### (iii) Exponential moments at the radii of [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2)

Let $R$ be the completion just proved, using the two bounded fields and complementary spectral projections. On almost every orbit in [(16.2.22)](#equation-a-logarithmic-cost-in-the-number-of-estimate) with respect to Haar base points it satisfies

<a id="equation-a-logarithmic-cost-in-the-number-of-exponential-moments-at-the-radii-of"></a>

$$
\int_{\mathbb T}
             \exp(c|R(\zeta^a z,\zeta^b w)|)\,dm(\zeta)\le C .
\tag{16.2.25}
$$

 In fact multiplication by $zw$ removes the integer displacement in the projection thresholds. Each of the two operations is then an ordinary half-line Fourier projection in the orbit parameter. This follows in second norm by polynomial approximation and Fubini, without any primitivity assumption on $a,b$. For a real input of modulus at most one take the analytic function with this Poisson real part and imaginary part zero at the origin. The circle means of the real parts of $\exp(\pm i c g)$ for this function $g$ are at most one, while the integrands are at least $(\cos c)\exp(\mp c\,\Im g)$ for $0<c<1$. Pass to boundary values by second norm convergence of the conjugate series along a subsequence and Fatou. Each half projection is a linear combination of this real input, its conjugate function and a bounded constant. Real and imaginary parts and finitely many vector components give [(16.2.25)](#equation-a-logarithmic-cost-in-the-number-of-exponential-moments-at-the-radii-of) by Hölder, adjusting $c$. By [(16.2.22)](#equation-a-logarithmic-cost-in-the-number-of-estimate), Fubini gives the same exponential bound for integration with $w_L\,dm_2$, whose total mass is an absolute constant. This avoids evaluating an almost everywhere choice on a singular orbit.

Replace the sharp restriction $s_\xi>16/L$ in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) by $\phi(Ls_\xi)$. This leaves [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3) valid. In the proof there keep the full kernel with factor $1-\phi$ on $s_\xi\le32/L$, and the high pass with factor $\phi$ for $s_\xi\ge16/L$. The former estimate uses only $J\gtrsim L$ and the lower bound $1-r\gtrsim 1/L$, the latter uses radial separation. Neither weight depends on the disk variable used in [(16.2.10)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma).

For $1\le Lt\le2,\ r=e^{-t}$ apply [Proposition 16.2.4(ii)](#part-a-logarithmic-cost-in-the-number-a-variant-of-the-moment-completion) to

$$
f(u,\tau)=F(u,r\tau),\qquad
    \chi_z(u,r\tau)\phi(Ls_u).
$$

 On $s_u\ge16/L$, $1-r^2\le 4/L$, so the support condition $s_u\le2s_{r\tau}$ implies $s_u\le4s_\tau$. To realize the exact hypotheses of [Proposition 16.2.4(ii)](#part-a-logarithmic-cost-in-the-number-a-variant-of-the-moment-completion) insert in $\chi_z(u,r\tau)$ an extra smooth cutoff in $s_u/s_\tau$ equal to one up to 4 and zero from 5 on. This does not change the product. The resulting cutoff before multiplication by $\phi$ is one for sufficiently small $s_u/s_\tau$, and has the stated derivative bounds since $s_{r\tau}\ge s_\tau$ and $\partial_\tau s_{r\tau}=r^2\partial_\tau s_\tau$. Here $V_f(u,\tau)=r V_F(u,r\tau)$. If $L\le16$ the product vanishes.

For each $u$ on this support the kernel $K_{A_0}(x,u)$ is holomorphic on an annulus containing $r\le |x|\le1$. Thus on passing from $x=z$ to $x=rz$ its Fourier coefficient $p$ acquires precisely the factor $r^p$, also for $p<0$. Apply to $R$ the first-angle multiplier

$$
S_L^z(p) r^p .
$$

 Its kernel has uniformly bounded first norm by smooth compact support after scaling and $1\le Lt\le2$. The resulting field $R_{L,t}$ retains [(16.2.25)](#equation-a-logarithmic-cost-in-the-number-of-exponential-moments-at-the-radii-of) in the integrated $w_L\,dm_2$ form, with adjusted constants. Indeed the absolute kernel normalized to mass one is an average of translations, and the original orbit bound holds at almost every translated base point. Jensen and Fubini suffice. This argument would not allow replacing the exceptional set by a set of zero $\mu$ mass without the regularized weights.

We have now obtained a completion for the negative second-coordinate moments of [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2), with the indicated smooth restriction, namely

<a id="equation-a-logarithmic-cost-in-the-number-of-exponential-moments-at-the-radii-of-2"></a>

$$
d_{L,t} R_{L,t}.
\tag{16.2.26}
$$

 To check it, the negative $\tau$ moments of $R_{L,t}$ are exactly those given by the filtered kernel at radius $r$ and $rV_F$, by [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) and the annulus identity. Multiplication by $d_{L,t}(z,\tau)$ is analytic in $\tau$, so may be put on the test by uniform polynomial approximation. This gives [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) including its factor $r$. In particular completing before the multiplication has introduced no unknown negative coefficients.

<a id="part-a-logarithmic-cost-in-the-number-summation"></a>

#### (iv) Summation

The squared integral of the norm of $d_{L,t}$ against $w_L$ is at most $C u_L$. Indeed undo $D_z$ on its positive frequency support by the smooth multiplier $L/p$ times the band cutoff, using the localized kernel and the definition of $e_L$ at the radii $r,r$. Also $d_{L,t}$ has bounded supremum norm by convolution on the row itself. With [(16.2.25)](#equation-a-logarithmic-cost-in-the-number-of-exponential-moments-at-the-radii-of), splitting at $C_1(1+\log(1/u_L))$ for $C_1$ large gives

<a id="equation-a-logarithmic-cost-in-the-number-of-summation"></a>

$$
\int |d_{L,t}R_{L,t}|^2 w_L\,dm_2
                         \le C u_L(1+\log(1/u_L))^2.
\tag{16.2.27}
$$

 For the upper tail use $x^2\mathbf1_{x>T}\le C_c e^{-cT/2}e^{cx}$. A zero input norm gives zero cost.

After $M_L\rho_z$ the norm in $L^2(\mu)$ is at most $CL$ times the square root of the left side by the kernel bound and $K_L*\mu\le Cw_L$. Integration in $t$ over the indicated interval cancels $L$. No selection of the two Hahn–Banach fields across $t$ is needed. In the finite frequency support of this output take the minimum norm in $L^2(\mu)$ for the prescribed negative coefficients with arbitrary other coefficients on that support. One may always use the fixed support envelope in the narrow cone at this scale. Positive definiteness of the Gram matrix follows from full support. This completion depends linearly on the prescribed coefficients, hence measurably on $t$, and costs no more than the bound just obtained. Changes at $q\ge0$ here are analytic since $p>0$.

The transpose uses [(16.2.22)](#equation-a-logarithmic-cost-in-the-number-of-estimate) with the two integers interchanged. Across well-separated dyadic scales orthogonality holds as in [Criterion 16.2.1(iv)](#part-a-scalar-reduction-in-every-length-radial-reconstruction-and-negative-frequencies-of-size-comparable-to-the). The continuous representative is obtained by completing finitely many bands and using the rapidly decaying zero completions on the tail for the individual data, as in [Lemma 16.2.2(iv)](#part-weighted-disk-moments-with-two-factors-summation). Equations [(16.2.1)](#equation-a-scalar-reduction-in-every-length-to-statement-and-notation) and [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3) now prove [(16.2.23)](#equation-a-logarithmic-cost-in-the-number-of-estimate-2). Alternatively take $u_L$ to be a constant times the sum for the two orientations of

$$
L\int_{1/L}^{2/L}\int |d_{L,t}|^2 w_L\,dm_2\,dt ,
$$

 normalized by a fixed constant so the sum is at most one. The same splitting proof works using this joint average in [(16.2.27)](#equation-a-logarithmic-cost-in-the-number-of-summation), followed by Cauchy–Schwarz in $t$.

The function $x(1+\log(1/x))^2$ is concave on $(0,1]$, since its second derivative is $-2\log(1/x)/x$. For $N$ active scales with total mass $s\le1$, Jensen gives at most $s(1+\log(N/s))^2\le C(1+\log N)^2$ for $N\ge1$. If there are none, only the constant is used. The band support gives $L\le C d$ for a nonzero band of a polynomial, proving [(16.2.24)](#equation-a-logarithmic-cost-in-the-number-of-estimate-3).

<a id="part-a-logarithmic-cost-in-the-number-what-is-missing"></a>

#### (v) What is missing

For $a=b=1$ and a trigonometric angular density of degree less than $M$, the same estimate transfers to the semigroup curve $(t^M,t^{M+1})$ by [(14.4.7)](angular-interpolation.md#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup), with the stated doubling dependence. The logarithmic expression can grow if energy spreads over many scales. The argument uses [(16.2.22)](#equation-a-logarithmic-cost-in-the-number-of-estimate) for one pair of integers for the whole law. Splitting at different half-lines for different components of a mixture does not produce a common completion. One can ask whether the dependence on the scales is necessary for the actual products or disappears after the exterior contraction of [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate). No sharp negative-frequency projection on the weighted space, uniform bounded-budget approximation, or full inversion follows here. The abstract example of [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction) and the estimates on genuine moments in [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two) and [Lemma 16.3.2](#lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales) distinguish these two settings.

<a id="proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction"></a>

### Proposition 16.2.5. A logarithmic loss with abstract triple moments even after contraction

Test of the information used in [Proposition 16.2.4](#proposition-a-logarithmic-cost-in-the-number-of-active-scales-on). We construct data with the two separate test bounds in [Proposition 16.2.3](#proposition-a-common-completion-of-the-triple-moments-on-rotating-lines), a common completion with the orbit exponential bound, and negative coefficients confined to the strictly negative quadrant. A positive band of a gapped row multiplied by low frequencies of that completion has distance growing logarithmically even after contraction and optimization over analytic corrections. The moments in this test are **not** generated by that row through [(16.2.2)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction). Its true triple form vanishes.

<a id="part-a-logarithmic-loss-with-abstract-triple-precise-model"></a>

#### (i) Precise model

Use $z=\zeta,\ w=\zeta t,\ dm_2=dm(\zeta)dm(t)$ and bilinear testing. In torus frequencies $z^p w^q=\zeta^{n}t^q$ write $n=p+q$. For each integer $N\ge8$ we produce a full-support probability

$$
d\mu=dm(\zeta)\beta(t)dm(t)
$$

 with $\beta$ strictly positive trigonometric polynomial and doubling constants bounded independently of $N$. The frequencies satisfy [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement) with any fixed $\kappa<1/\sqrt2$.

There are $N$ positive separated dyadic scales $L_j$, trigonometric polynomials $R,C_*$ with

<a id="equation-a-logarithmic-loss-with-abstract-triple-moments-precise-model"></a>

$$
\|C_*\|_\infty\le C,\qquad R=P_{n\le-2}C_* ,
             \qquad \{(p,q)\in\operatorname{spec}R:q<0\}
                                   \subset\{p<0,q<0\}.
\tag{16.2.28}
$$

 In particular on the tests $zwH,\ q_H\ge0,\ n_H\ge0$ the moments of $R$ equal those of $C_*$, and for $q_H\ge0,\ n_H<0$ they vanish. The second vanishing holds even on $q_H\ge0,\ p_H<0$ by the strict quadrant assertion. The orbit exponential estimate [(16.2.25)](#equation-a-logarithmic-cost-in-the-number-of-exponential-moments-at-the-radii-of) holds at $a=b=1$.

There are analytic polynomials $f_j(z)$ supported on $[0.99 L_j,1.01 L_j]$ with $\sum_j |f_j|\le1$ on the circle. Put

$$
F=2^{-1/2}(1,\sum_j f_j,0),\qquad
       d=\iota_F,\qquad d_j=2^{-1/2}\iota_{(0,f_j,0)} .
$$

 This row has norm at most one and gap $1/\sqrt2$ on the entire closed bidisk and has a constant inverse. Let $S_L^z$ be any first-coordinate Fourier multiplier equal to one on $|p|\le L/100$ and zero for $|p|\ge L/20$. With $e=e_1\wedge e_2\wedge e_3$, define the model product

$$
Q=\sum_{j=1}^N d_j\big((S_{L_j}^z R)e\big).
$$

 The result is

<a id="equation-a-logarithmic-loss-with-abstract-triple-moments-precise-model-2"></a>

$$
\boxed{\qquad
     \inf_{P\in A(\mathbb D^2;\wedge^2)}
                    \|d(Q-P)\|_{L^2(\mu)}\ \ge c\log N .\qquad}
\tag{16.2.29}
$$

 The same bound holds if one first keeps only $q<0$ in $Q$, or allows arbitrary completions of those terms in $q\ge0$ with $p\ge0$. Indeed all first indices in $Q$ are positive. The negative second indices left in each band can be confined to $|q|\le\epsilon p$ for any fixed $\epsilon>0$ by increasing the separations. This is just a product test, with no assertion that it gives the entire expression in [(16.2.8)](#equation-a-scalar-reduction-in-every-length-to-near-a-positive-axis).

<a id="part-a-logarithmic-loss-with-abstract-triple-angular-factors"></a>

#### (ii) Angular factors

Use the base $r(t)=1+\tfrac12\Re t$. We form $\beta$ as a finite product of blocks $\rho_j$, each a product of $r(t^M)$ at increasing positive integer frequencies with all successive ratios at least the fixed sufficiently large threshold of [Lemma 15.4.4](fourier-support-and-analytic-square-functions.md#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) and [Lemma 15.5.1](fourier-support-and-analytic-square-functions.md#lemma-localized-analytic-energy-for-doubling-measures). Ratios can be arbitrarily large. This gives the required doubling and full support by [Lemma 15.5.1(i)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-hypotheses), with common constants. The product of any selection of these factors has mean one because the last nonconstant frequency dominates all earlier degrees. The product of all blocks from any given block onwards has no nonzero frequency of magnitude less than half the first frequency in that block.

For each block require the frequencies to be multiples of a common integer $H_j$ as large as needed in the induction below. We can arrange an analytic polynomial $A_j$ of $t^{H_j}$ with

<a id="equation-a-logarithmic-loss-with-abstract-triple-moments-angular-factors"></a>

$$
\begin{aligned}
    |A_j-1/2|&\le1/2,\qquad A_j(0)=1/2,\\
    \int |1-A_j|^2\,\rho_j\,dm&\le(1000 N)^{-2}.
 \end{aligned}
\tag{16.2.30}
$$

 To verify this, first make $\int\sqrt{\rho_j}\,dm$ arbitrarily small. In appending one more factor at a sufficiently high multiple of $H_j$, this integral is multiplied in the limit by $\int\sqrt r\,dm<1$, by uniform trigonometric approximation of the two continuous functions. Thus finitely many steps suffice. Let $P_j$ be the analytic polynomial with real part $\rho_j$ on the circle and value one at zero. Then $A=P_j/(1+P_j)$ takes values in the specified disk and $A(0)=1/2$. Also

$$
\int |1-A|^2\rho_j\,dm
                      \le\int \frac{\rho_j}{(1+\rho_j)^2}dm
                      \le\int\sqrt{\rho_j}\,dm .
$$

 Fejér averaging retains the closed disk, frequency multiples and constant coefficient, and converges uniformly. This proves [(16.2.30)](#equation-a-logarithmic-loss-with-abstract-triple-moments-angular-factors) with slack.

Write $\beta_{j-1}=\prod_{i<j}\rho_i$ and $D_{j-1}(t)=\prod_{i<j} A_i(t)^2$, with empty products one. The frequency separations below guarantee

$$
\int |1-A_i|^2\beta_{j-1}\,dm=
                  \int |1-A_i|^2\rho_i\,dm\qquad (i<j).
$$

 In fact factors later than block $i$ are skipped by their gap above the degree of the input, and $|1-A_i|^2\rho_i$ has frequencies in $H_i\mathbb Z$, above the degree of $\beta_{i-1}$ except at zero. Telescoping and Cauchy–Schwarz give

<a id="equation-a-logarithmic-loss-with-abstract-triple-moments-angular-factors-2"></a>

$$
\Re\int D_{j-1}\beta_{j-1}\,dm\ge 1-2/1000 .
\tag{16.2.31}
$$

 Put $b_j=D_{j-1}(1-A_j)^2$. Since $|1-A_j|^2\le1-|A_j|^2$, the absolute values satisfy $\sum_j|b_j|\le1$ by telescoping. This construction supplies the same bounded angular sum even though the averages of the low parts in [(16.2.31)](#equation-a-logarithmic-loss-with-abstract-triple-moments-angular-factors-2) stay large at the successive intermediate laws.

<a id="part-a-logarithmic-loss-with-abstract-triple-frequency-choices-and-the-bounded-field"></a>

#### (iii) Frequency choices and the bounded field

At stage $j$, let $D\ge1$ dominate the sum of all previous frequencies chosen outside the blocks, including the $L_i$, and all previous block degrees and polynomial degrees, including the sums of $2\deg A_i,\deg\rho_i$ and the largest absolute ray indices already used. We can always increase $D$. Choose in order integers

$$
k_j>100 D,\qquad m_j>100 k_j,\qquad
     L_j>1000 N m_j\ \text{dyadic},\qquad H_j>100 L_j .
$$

 Take the block and its polynomial as in [Proposition 16.2.5(ii)](#part-a-logarithmic-loss-with-abstract-triple-angular-factors). At the next stage count all the new polynomial degrees and $Nm_j$ in $D$. Require the fixed minimum factor ratio also when a block changes. Increasing $L_j$ as needed gives the asserted arbitrarily narrow output cone.

On the circle let

$$
h(v)=\sum_{\ell=1}^N\frac{v^{-\ell}-v^\ell}{\ell},\quad
  h_-(v)=\sum_{\ell=1}^N\frac{v^{-\ell}}{\ell},\quad
  V(v)=N^{-2}|1+v+\cdots+v^{N-1}|^2 .
$$

 The first polynomial is uniformly bounded. For $v=e^{ix}$, split the sine sum at $1/|x|$, use $|\sin(\ell x)|\le\ell |x|$ initially and partial summation with interval sums bounded by $C/|x|$ afterwards, for $0<|x|\le\pi$. Also $0\le V\le1$, its mean is $1/N$, and its coefficients are $(N-|\ell|)_+/N^2$.

Use

$$
C_*=\sum_j h(\zeta^{m_j})t^{-k_j} b_j(t).
$$

 This is bounded by the preceding estimates. Its restriction $R$ in [(16.2.28)](#equation-a-logarithmic-loss-with-abstract-triple-moments-precise-model) replaces $h$ by $h_-$ exactly. The $q<0$ part of $R$ is

<a id="equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field"></a>

$$
\tfrac14\sum_j h_-(\zeta^{m_j})
                                  t^{-k_j} D_{j-1}(t) .
\tag{16.2.32}
$$

 Indeed the constant term of $(1-A_j)^2$ is $1/4$ and every nonconstant index is at least $H_j$. In [(16.2.32)](#equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field) each first index is at most $-m_j+k_j<0$. This proves [(16.2.28)](#equation-a-logarithmic-loss-with-abstract-triple-moments-precise-model). When $S_{L_j}^z$ acts on [(16.2.32)](#equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field), precisely the terms of indices $i\le j$ remain unchanged and the rest vanish by the separations. Thus after multiplication by $f_j$ the negative part lies near the positive first axis.

<a id="part-a-logarithmic-loss-with-abstract-triple-the-multiplier-and-a-witness"></a>

#### (iv) The multiplier and a witness

Define

$$
U_{j-1}(\zeta)=\prod_{i<j}(1-V(\zeta^{m_i})),\qquad
 f_j(z)=z^{L_j}V(z^{m_j})U_{j-1}(z)
$$

 on the circle, with the analytic polynomial extension for $f_j$. The indices of $V(z^{m_j})U_{j-1}(z)$ have absolute value less than $L_j/100$, so the support assertion follows. The moduli of the $f_j$ sum to at most one by telescoping. Frequency separation gives $\int U_{j-1}\,dm=(1-1/N)^{j-1}\ge1/4$, dropping one last nonconstant frequency at a time.

Consider the scalar test

$$
W=\sum_{j=1}^N
                     \zeta^{-L_j} V(\zeta^{m_j}) t^{k_j}.
$$

 Distinct summands have disjoint ray degrees, hence $\|W\|_\mu^2=N\int V^2\,dm\le1$. It annihilates the algebra under bilinear integration. In fact a monomial $\zeta^n t^q,\ 0\le q\le n$ can pair in the ray variable with term $j$ only for $|n-L_j|<L_j/100$. Then $k_j+q$ exceeds the degree of $\beta_{j-1}$ and is below the next spectral gap of $\beta$ after allowing the degree of $\beta_{j-1}$. Thus the angular integral is zero.

Write $T=\sum_j f_j S_{L_j}^z R$. Under pairing with $W$ the analytic part drops out, and in [(16.2.32)](#equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field) only the terms with $i\le j$ enter the $j$-th band. Their total degrees after multiplication are within $L_j/50$ of $L_j$, so only test $j$ can contribute. The angular integral is

$$
\int t^{k_j-k_i} D_{i-1}\beta\,dm
                  =\begin{cases}
                      0,&i<j,\\
                      \int D_{j-1}\beta_{j-1}\,dm,&i=j.
                    \end{cases}
$$

 For $i<j$ the exponent difference exceeds the degree of $\beta_{j-1}$, the factor $D_{i-1}$ has only nonnegative degrees, and the entire low product lies below the gap of the remaining blocks. For $i=j$ just discard those blocks. The ray integral at $i=j$ is

<a id="equation-a-logarithmic-loss-with-abstract-triple-moments-the-multiplier-and-a-witness"></a>

$$
\int U_{j-1}(\zeta)\, V(\zeta^{m_j})^2 h_-(\zeta^{m_j})\,dm(\zeta)
            =(1-1/N)^{j-1}\int V^2 h_-\,dm
            \ \ge\ c\,\frac{\log N}{N}.
\tag{16.2.33}
$$

 Here the degree of $U_{j-1}$ is below $m_j$. The coefficients of $V^2$ are nonnegative and those at $1\le\ell\le N/2$ are bounded below by $c/N$, by summing the convolution on $0\le i\le N/4$. This proves the last inequality. By [(16.2.31)](#equation-a-logarithmic-loss-with-abstract-triple-moments-angular-factors-2)–[(16.2.33)](#equation-a-logarithmic-loss-with-abstract-triple-moments-the-multiplier-and-a-witness),

$$
\Re\int WT\,d\mu\ge c\log N .
$$

 Contraction gives $dQ=-e_3 T/2$, with the exterior convention $\iota_{e_2^*}e=-e_1\wedge e_3$. For every analytic bivector $P$, the third component of $dP$ is analytic. Testing it and $dQ$ with $W$ proves [(16.2.29)](#equation-a-logarithmic-loss-with-abstract-triple-moments-precise-model-2).

<a id="part-a-logarithmic-loss-with-abstract-triple-scope-of-the-obstruction"></a>

#### (v) Scope of the obstruction

There is even a bounded field representing the **doubly negative** coefficients of $d(Re)$, namely $d(C_*e)$. Indeed each term of $C_*-R$ has positive total degree, and analytic multiplication preserves this. The obstruction therefore survives this additional separate completion condition. It shows why moving the outside contraction through the individual positive bands by the identity $d^2=0$, or relying just on the two moment tests and an analytic correction, would lose essential information.

The row here has $V_F=0$ in [(16.2.2)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction), whereas [(16.2.32)](#equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field) is nonzero. Consequently this does not prove a loss for the actual [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2), nor an obstruction to exact solutions for the row. The unknown estimate would have to use a compatibility beyond these abstract tests or a different construction. To generate the long negative sums in [(16.2.32)](#equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field) from an actual row requires energy in the high first-variable derivatives. The genuine moments satisfy the extra estimates of [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two) and [Lemma 16.3.2](#lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales).

<a id="section-localization-in-the-output-scales"></a>

## 16.3. Localization in the output scales

Positive output scales can be grouped in disjoint intervals. The estimate in [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each) uses one dual test for all the dyadic outputs in such intervals. The corresponding negative frequencies require the source restriction in the second variable.

<a id="lemma-a-weighted-estimate-for-the-actual-triple-form-between-two"></a>

### Lemma 16.3.1. A weighted estimate for the actual triple form between two frequency scales

We give a lemma for the target-one construction in [Lemma 16.2.2](#lemma-weighted-disk-moments-with-two-factors-and-the-deep-part) and [Proposition 16.2.4](#proposition-a-logarithmic-cost-in-the-number-of-active-scales-on). The left side uses frequencies at least $k$ in the second disk. The source has first depth at least $16/L$. The right side uses only a weighted integral of analytic derivative squares between these scales with a decreasing tail. This is extra information about actual moments, absent in [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction).

<a id="part-a-weighted-estimate-for-the-actual-the-estimate"></a>

#### (i) The estimate

Use normalized areas and angular Haar probabilities. Write $s_x=1-|x|^2$ and evaluate a boundary weight in the interior at the two angles. Fix $2\le k\le L$, integers. Assume that the continuous weight $W>0$ on the torus satisfies

<a id="equation-a-weighted-estimate-for-the-actual-triple-the-estimate"></a>

$$
W(x)/W(y)\le D(1+k\,\mathrm{dist}(x,y))^b ,
\tag{16.3.1}
$$

 with maximum angular distance and fixed $D,b$. The constants below may depend on $D,b$, on the length and whole-bidisk gap of the row $f$ and on the fixed cutoffs. The row has norm at most one and extends across the closure. Put

$$
V_f=2\,\frac{\bar f\wedge\overline{f_w}\wedge
                             \overline{f_u}}{|f|^6} .
$$

 Use the kernel $K_{A_0}$ of [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) with sufficiently large $A_0$ in terms of $b$, and ${\cal K}H=\int z K_{A_0}(z,u) H(z,w)\,dm(z)$. Use $\phi(Ls_u)$ and the ratio cutoff $\chi$ of [Proposition 16.2.4(ii)](#part-a-logarithmic-cost-in-the-number-a-variant-of-the-moment-completion), with fixed support $s_u\le C_0 s_w$ and transition on comparable depths. This permits the scaled second argument in [Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of).

For a sufficiently small fixed $\epsilon>0$ define

<a id="equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2"></a>

$$
\begin{aligned}
 \mathcal E(P)&=\int_{s_u,s_w\ge c_0/L}
              W e^{-\epsilon k(s_u+s_w)}
       \left[s_u s_w |P_{uw}|^2+
               \mathbf1_{s_u\asymp s_w}(|P_u|^2+|P_w|^2)\right]
                                                     dA(u)dA(w),\\
 E&=\mathcal E(f)+\mathcal E(f\otimes f).
 \end{aligned}
\tag{16.3.2}
$$

 Take $c_0>0$ small in terms of $C_0$, and the comparability interval in [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2) large enough to cover derivatives of $\chi$. For any trigonometric polynomial $H$ with second indices $q\ge k$, allowing **all** first indices, one has

<a id="equation-a-weighted-estimate-for-the-actual-triple-the-estimate-3"></a>

$$
\boxed{\quad
 \left|\int \phi(Ls_u)\chi(u,w)V_f(u,w)
                         {\cal K}H(u,w)\,dA(u)dA(w)\right|
                     \le C\sqrt E\,\|H\|_{2,1/W} .\quad}
\tag{16.3.3}
$$

 In particular there is a completion with second norm at most $C\sqrt E$ in $W\,dm_2$ for the coefficients $q\le-k-1$ of [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) with this cutoff. This follows by testing $zwH$ and duality, component by component. The lower frequencies are free in this conclusion.

<a id="part-a-weighted-estimate-for-the-actual-one-variable-operators"></a>

#### (ii) One-variable operators

We give details of the weighted area estimates used below. Weights denoted $\omega$ in one variable satisfy [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) there, also with an auxiliary angle fixed. Let $s=1-|x|^2$. We use the following three operators $T$ from the circle to the disk, listing their exterior multiplier $a(s)$ separately. In $a(s)\partial_x T$ the derivative never hits $a$.

1. $T={\cal K}$ in one variable, $a(s)=e^{-\eta k s}$ for a fixed $\eta>0$.

2. $T$ is Poisson extension after an even smooth Fourier cutoff $\theta(l/k)$ zero for $|l|\le k/2$, one for $|l|\ge k$. Here $a(s)=e^{\lambda k s}$ with a sufficiently small fixed $\lambda>0$.

3. $T$ agrees with ordinary Poisson extension on analytic inputs, $a(s)=e^{-\eta k s}$.

The following bounds are uniform, also on Hilbert space valued inputs. Use the arcs $I_x$ in [§22.1](fourier-projections-and-rectangles.md#section-fourier-subspaces-and-finite-sections), of normalized length $1-|x|$ about its direction. For $i=0,1$,

<a id="equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators"></a>

$$
\begin{aligned}
    \sup_{x:\xi\in I_x}
       \sqrt{\omega(\arg x)}\, a(s)s^i|\partial_x^i T h(x)|
           &\le C M(\sqrt{\omega}\,|h|)(\xi),\\
    \int \omega(\arg x) a(s)^2 s\,|\partial_x T h|^2\,dA
           &\le C\int \omega |h|^2\,dm .
 \end{aligned}
\tag{16.3.4}
$$

 Here $M$ is the interval maximal operator. In case 3 use a smooth extension of the analytic radial multiplier $r^l$ from $l\ge0$ to $l<0$, as detailed below. Only analytic inputs are used with this case.

Here are proofs with explicit kernel requirements. For case 1 the absolute kernel at angular displacement $v$, including $a(s)$, and also the kernel after $s\partial_x$, are at most

$$
C e^{-\eta k s}s^{-1}(1+|v|/s)^{-A_0-1}.
$$

 This follows directly from $|z-x|=|1-z\bar x|\asymp s+|v|$ for $|z|=1$. For case 3 at $r=|x|\ge1/2$, use the multiplier $B((- \log r)l)$ where $B$ is smooth, agrees with $e^{-v}$ for $v\ge0$ and vanishes for $v\le-1$. By differentiating and periodizing the scaled multiplier, the same kernel bounds hold to any fixed order. For $r<1/2$ use the analytic series on nonnegative indices and zero elsewhere, whose kernel and first derivative are bounded. Both prescriptions in case 3 and their derivatives agree on analytic inputs. The cutoff between them can also be smooth in $r$.

For case 2 with the positive exponential included the kernels of the operator and of its normalized derivative are bounded, for every large fixed $B_1$, by

<a id="equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-2"></a>

$$
C_{B_1} e^{-c k s}
       \left[s^{-1}(1+|v|/s)^{-2}(1+k|v|)^{-B_1}
               +\mathbf1_{ks\le1}\,k(1+k|v|)^{-B_1}\right].
\tag{16.3.5}
$$

 We justify the long-range part, where the high cutoff matters. For $r\ge1/2$ and $ks\le1$, on $|v|\le1/k$ subtract the low pass from the ordinary Poisson kernel. The latter and its normalized first derivative cost $Cs/(s+|v|)^2$, and the subtracted kernels cost $Ck$ by their support. For $|v|\ge1/k$, take $d\ge2$ differences of the multiplier. Their absolute sum is bounded by $C_d k^{1-d}$ for both normalized operators. Indeed the smooth symbol on each half-line is $e^{-|\log r|\,|l|}\theta(l/k)$, or for the derivative on the positive side a constant phase times $s l r^{l-1}\theta(l/k)$, zero on the negative side. Integrating $d$ derivatives costs $O_d(k^{1-d})$ on the transition and $O_d(s^{d-1})$ past it. The same bounds on differences follow by integrating derivatives on unit intervals with bounded overlap. Summation by parts gives $C_d k(k|v|)^{-d}$. For $ks\ge1$ all such estimates including the order-zero absolute sum have a factor $e^{-c k s}$, allowing fixed powers of $ks$ by reducing $c$. This follows by scaling $l$ by $k$ and using the support $|l|\ge k/2$. Taking extra differences and decreasing $c$ gives the first term of [(16.3.5)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-2) in this case. For $r<1/2$ exponential decay in $k$ follows by summing the series from order $k/2$, including the derivative, with bounded costs for the first few $k$. This proves [(16.3.5)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-2) when $\lambda$ is sufficiently small.

In these kernel bounds absorb $(1+k|v|)^{b/2}$ using sufficiently many powers. In cases 1 and 3 use $1+k|v|\le(1+ks)(1+|v|/s)$. The remaining kernels are integrable radial majorants at scales $s$ or $1/k$ with the latter used only for $s\le1/k$. This proves the first line of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators), by moving the square root of the weight to the input and using interval averages.

For the second line the unweighted case follows by Parseval. In case 1 use [(16.2.21)](#equation-a-common-completion-of-the-triple-moments-tests-with-negative-total-index) for negative $l$, and $x^l$ for nonnegative $l$. A differentiated term with $j\ge1$ on $l<0$ costs $C_{A_0}|l|^j s^{j-1}r^{|l|}$, of uniformly bounded squared integral against $s\,dA$, and the $j=0$ derivative is zero. For case 2 integrate $s l^2 r^{2l-2} e^{2\lambda k s}$ at $l\ge k/2$, using $r^{2l-2}\le e^{-(l-1)s}$ and handling bounded $l$ directly. For the smooth extension in case 3 the negative-index derivative for $r\ge1/2$ costs $C |l|\mathbf1_{s\le C/|l|}$, with zero derivative for the constant in that prescription. A smooth switch for $r<1/2$ costs only finitely many extra coefficients. Positive indices satisfy the usual disk estimate.

To pass to the weight partition angles into arcs of length comparable to $1/k$. For the same and a fixed number of neighboring arcs the unweighted bound suffices since all their weights are comparable. Between arcs of index distance $h\ge3$, the kernel of the ordinary derivative including $a$ is bounded by

<a id="equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-3"></a>

$$
C_M k^2 (1+h)^{-M} e^{-c k s}
\tag{16.3.6}
$$

 for sufficiently large fixed $M$. In cases 1 and 3 this follows from the normalized estimates with exponent larger than $M+2$. In case 2, when $ks<1$ do not divide the second term of [(16.3.5)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-2) by $s$. Use differences of the symbol $l r^{l-1}\theta(l/k)$ of the ordinary derivative, of orders $d>2$. Their absolute sum is $O_d(k^{2-d}+s^{d-2})=O_d(k^{2-d})$, by the same integration proof. When $ks\ge1$, [(16.3.5)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-2) suffices. Thus [(16.3.6)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators-3) holds. The block operator norm into the area space with measure $s\,dA$ is at most $C_M(1+h)^{-M}$, by Cauchy–Schwarz on the input arc, the output arc length and $\int s e^{-2c k s}ds\le C/k^2$. Weight conversion costs at most $C(1+h)^{b/2}$. Summing the block estimates proves the second line. The same proof works with a fixed angular enlargement of the cones in the first line.

<a id="part-a-weighted-estimate-for-the-actual-the-second-factor-after-integration-by-parts"></a>

#### (iii) The second factor after integration by parts

On $s_u\le C_0 s_w$, choose $\eta>0,\epsilon>0$ sufficiently small that

<a id="equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by"></a>

$$
e^{\epsilon k(s_u+s_w)/2}
                  \le e^{-\eta k s_u} e^{\lambda k s_w}.
\tag{16.3.7}
$$

 Write $G={\cal K}H$, so by the support of $H$ this is the product operator in cases 1 and 2 of [Lemma 16.3.1(ii)](#part-a-weighted-estimate-for-the-actual-one-variable-operators) before the exterior exponentials. Use $\omega=1/W$. Set $\tau=s_u s_w$. We claim

<a id="equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2"></a>

$$
\begin{gathered}
\int_{s_u\le C_0s_w} \frac{\tau e^{\epsilon k(s_u+s_w)}}{W} \Big[ |G_{uw}|+ |G_u|(1+|f_w|) + |G_w|(1+|f_u|) \\
\qquad {}+ |G|\big((1+|f_u|)(1+|f_w|)+|f_{uw}|\big) \Big]^2 dA(u)dA(w) \le C\|H\|_{2,1/W}^2.
\end{gathered}
\tag{16.3.8}
$$

 Subscripts on $G$ are unbarred derivatives. In all the following uses of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) the angle of the other variable can be fixed because [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) holds in each variable with the same constants.

For $G_{uw}$ apply the second line of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) in each variable in succession with [(16.3.7)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by). The conic maximal function of $\omega^{1/2} e^{-\eta k s_u}e^{\lambda k s_w}G$, and also with any of $s_u G_u,s_w G_w,\tau G_{uw}$ in its place, is bounded by $C M_u M_w(\sqrt{\omega}|H|)$ by the positive kernel estimates in [Lemma 16.3.1(ii)](#part-a-weighted-estimate-for-the-actual-one-variable-operators). Its second norm is therefore bounded by $C\|H\|_{2,1/W}$.

We use the tent estimates of [§22.1(vi)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-pairing-over-tents), the derivative localization preceding [(22.1.8)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a). In two variables the measures $\tau |f_{uw}|^2 dA^2$ and $\tau |f_u f_w|^2 dA^2$, where the last modulus denotes the product of Euclidean lengths, have mass $\le C|O|$ on the tent of any measurable $O$ on the torus. Here $s_x\asymp1-|x|$ only changes constants. The same tent bound for $\tau dA^2,\tau |f_u|^2dA^2,\tau|f_w|^2dA^2$ follows from the one-variable estimates and Fubini. For example at fixed $w$ use the angular set of first coordinates for which almost all the second arc lies in $O$, and bound its measure by averaging the sections over this arc. Integration of that average with $s_w\,dA(w)$ costs $C|O|$. Integrating distribution functions against these tent estimates bounds every term containing $G$ without differentiation by the maximal bound above. Indeed whenever the field exceeds a level its entire boundary rectangle belongs to the corresponding maximal level set.

For $G_u(1+|f_w|)$ use the one-variable tent estimate in $w$ at fixed $u$, then the first line of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) and the maximal theorem there. This leaves exactly the second line in $u$ for the derivative of the first operator. Reverse these steps for $G_w(1+|f_u|)$. This proves [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2).

We will also need

<a id="equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-3"></a>

$$
\int_{s_u\asymp 1/L,\ s_u\le C_0 s_w}
       \frac{\tau e^{\epsilon k(s_u+s_w)}}{W s_u^2}
                (|G_w|+(1+|f_w|)|G|)^2\,dA^2
                              \le C\|H\|_{2,1/W}^2 .
\tag{16.3.9}
$$

 First apply either the derivative estimate in $w$ or the one-variable tent estimate and maximal bound there at fixed $u$. This removes any occurrence of $f_w$ before the $u$ integral. Then in $u$ use the maximal estimate on a single strip with factor $1/s_u$. On this strip $\int ds_u/s_u$ is bounded.

<a id="part-a-weighted-estimate-for-the-actual-proof-of"></a>

#### (iv) Proof of [(16.3.3)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-3)

Apply the unbarred integration by parts of [(22.1.6)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2) in the two variables, using $2+x\partial_x$ with the factor $s_x$ in each variable. The cutoff keeps all integrals away from both boundary circles for fixed $L$. When neither cutoff is differentiated, the numerator in $V_f$ is untouched, and the absolute integral is bounded by the pairing of $C_\delta|f_u||f_w|$ with the bracket of [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2) against $\tau\,dA^2$. Its first squared factor with the weight $W e^{-\epsilon k(s_u+s_w)}$ is at most $C E$ by

$$
\sqrt2 |f_u||f_w|\le
         |(f\otimes f)_{uw}|+2|f_{uw}|.
$$

 Use [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2) for the other squared factor. When only $\phi$ is differentiated its derivative costs $C/s_u$ on the strip in [(16.3.9)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-3), so the same conclusion follows.

When any derivative hits $\chi$, the two depths are comparable. The depth factors absorb the cutoff derivatives, also a simultaneous derivative of $\phi$. Derivatives on the reciprocal denominator can be paid for by Cauchy bounds $|f_u|\le C/s_u,\ |f_w|\le C/s_w$. Thus the integrand is bounded by

$$
C |f_u||f_w|\big(|G|+s_u |G_u|+s_w |G_w|
                                            +\tau |G_{uw}|\big).
$$

 Use Cauchy–Schwarz with first factor $|f_u|$ in [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2). For the second use the maximal estimate in [Lemma 16.3.1(iii)](#part-a-weighted-estimate-for-the-actual-the-second-factor-after-integration-by-parts) and the two-variable tent bound on comparable depths for

$$
\mathbf1_{s_u\asymp s_w}|f_w|^2 dA^2 .
$$

 For clarity, to prove this last bound at a fixed $u$ apply the one-variable $w$ estimate with $s_w\,dA(w)$ instead, paying $C/s_u$. The angular set used consists of those second angles for which almost the entire first arc of $u$ is in $O$. Its crude average over $u$ would allow a logarithm. Retain the restriction to comparable depths as follows. Tile the two angles by dyadic squares of side comparable to the common depth. For a square of side $b_0$, the mass at common depths at most $C b_0$ over it is bounded by $C b_0^2$. This is exactly the $s_w f_w$ calculation in [(16.2.20)](#equation-a-common-completion-of-the-triple-moments-estimates-on-comparable-and-separated-depths-2), where on comparable depths the square of that normalized derivative against normalized strip measures gives $|f_w|^2dA^2$ up to constants. Equivalently use a product analytic peak on the square, replace the first radius by one using Parseval after differentiating in $w$, and integrate the disk derivative square in $w$ with weight $s_w$. If the boundary rectangle is contained up to null sets in $O$, the whole corresponding dyadic square is contained in $\{M_{\rm square}\mathbf1_O>c\}$, by comparability of the rectangle and its surrounding square. Sum the mass bound over the maximal such enlarged-set dyadic squares and use the maximal inequality. This gives $C|O|$ as needed. The second squared factor is consequently bounded by $C\|H\|_{2,1/W}^2$. This proves [(16.3.3)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-3).

No estimate for the unweighted signs of the first index separately was used in passing to $1/W$. A sharp sign cutoff need not satisfy [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators). Only the full kernel, with its two sides fitting together at the origin of frequency, was used.

<a id="lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales"></a>

### Lemma 16.3.2. Summing the actual moments on disjoint intervals of scales

We give an estimate at target one in every fixed length. We show that the obstruction of [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction) is excluded for the genuine moments of the row truncated as in [Proposition 16.2.4](#proposition-a-logarithmic-cost-in-the-number-of-active-scales-on). More generally we sum the high second frequencies at one selected first-coordinate scale in each of arbitrarily many intervals satisfying a weight condition.

<a id="part-summing-the-actual-moments-on-disjoint-intervals"></a>

#### (i) Intervals

Assume the data and the mixed-cone probability of [Criterion 16.2.1(i)](#part-a-scalar-reduction-in-every-length-statement-and-notation). Let $2\le k_j\le L_j$ be dyadic integers with $k_{j+1}\ge 2 L_j$. Require a continuous positive $W_j$ with common comparison constants satisfying

<a id="equation-summing-the-actual-moments-on-disjoint-intervals-intervals"></a>

$$
W_j\asymp w_{L_j},\qquad
     W_j(x)/W_j(y)\le D(1+k_j\,\mathrm{dist}(x,y))^b .
\tag{16.3.10}
$$

 Here $w_L=L^2\mu(B(x,1/L))$. This requires control at the **lower** end of the interval for a weight at its upper end. One can always take $k_j=L_j$ by doubling, but the conclusion of interest uses longer intervals. In [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2) take the kernel power large enough also for [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two).

For $1/L_j\le t\le2/L_j,\ r=e^{-t}$, or $t=0$, take the prescribed moments [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) with $f(u,\tau)=F(u,r\tau)$ and cutoff

$$
\chi_z(u,r\tau)\phi(L_j s_u)
$$

 as in [Proposition 16.2.4(ii)](#part-a-logarithmic-cost-in-the-number-a-variant-of-the-moment-completion)–[Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of). Denote by $R_{j,t}^0$ these moments with zero completion at $q\ge0$. Only the prescribed coefficients will be used. Then

<a id="equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2"></a>

$$
\boxed{\quad
   \sum_j\sup_t
      \inf_{\substack{R:\;\widehat R(p,q)=\widehat R_{j,t}^0(p,q)\\
                            p\in\mathbb Z,\ q\le-k_j-1}}
                        \|R\|_{2,W_j}^2\le C .\quad}
\tag{16.3.11}
$$

 The estimates are independent of the number and lengths of the intervals. The interchange of the two coordinates gives a second assertion with the cutoff interchanged.

<a id="part-summing-the-actual-moments-on-disjoint-localization-of-analytic-energy"></a>

#### (ii) Localization of analytic energy

For $P$ analytic across the closure let $\mathcal E_j$ be [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2) at $W_j,k_j,L_j$, with fixed positive exponential constant and fixed depth conditions. We prove

<a id="equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy"></a>

$$
\sum_j \sup_{0\le t\le2/L_j}
              \mathcal E_j(P(u,e^{-t}w))\le C\|P\|_\mu^2.
\tag{16.3.12}
$$

 First observe the full estimate $\mathcal E_j(P)\le C\|P\|_{2,W_j}^2$. For the mixed derivative use both derivative estimates in [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) case 3 on analytic inputs. For $|P_u|^2$ on comparable depths use [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) for the derivative in $u$ after integrating in $w$. At fixed $u$ the radial integration in the second variable costs $C s_u$ times the boundary second norm there by the first estimate of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) with damping and the maximal theorem. The weight inside the maximal function is at fixed first angle. This gives the claimed estimate, and the other derivative uses the reversed order.

Write $L=L_j,\ k=k_j,\ W=W_j$ temporarily. For the analytic dyadic decomposition $P=\mathrm{const}+\sum_J P_J$ of [Lemma 15.5.1](fourier-support-and-analytic-square-functions.md#lemma-localized-analytic-energy-for-doubling-measures) split the bands into $J<k,\ k\le J\le L,\ J>L$. Norms of the separate components in the measure $\mu$ and its regularizations are as in [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses)–[(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions). In particular

$$
\sum_J\|P_J\|_\mu^2\le C\|P\|_\mu^2
$$

 by [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses) and [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions), using [Theorem 15.5.5](fourier-support-and-analytic-square-functions.md#theorem-the-analytic-square-function-for-doubling-cone-laws). A constant input alone contributes zero.

On the middle part $P^{\rm mid}$, the shift by $e^{-t}$ in $w$ is a multiplier at degrees at most $2L$ with a smooth compact extension at scale $L$ and uniform derivative bounds in scaled coordinates because $Lt\le2$. Its norm on $L^2(W)$ on these inputs is uniformly bounded by [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals) and kernel decay. The full estimate just proved therefore bounds this part by

$$
C\|P^{\rm mid}\|_{2,W}^2\le C\|P^{\rm mid}\|_\mu^2
                            \le C'\sum_{k\le J\le L}\|P_J\|_\mu^2 .
$$

 The last inequality uses orthogonality at sufficiently large dyadic ratios by [(15.5.8)](fourier-support-and-analytic-square-functions.md#equation-exact-pair-division-under-an-analytic-square-statement). In fact for a mixed difference of two nonnegative indices the smaller magnitude of its coordinates cannot exceed the smaller of the two total degrees. The sum over $j$ is bounded by disjointness.

For $J<k$, at any radii the first derivatives on $P_J(u,e^{-t}w)$ have angular norm in $W$ bounded by

<a id="equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-2"></a>

$$
C J (1+J s_u+J s_w)^M\|P_J\|_\mu,
\tag{16.3.13}
$$

 and the mixed derivative has $J^2$ in place of $J$. To check this, at both radii at least $1/2$ use a smooth multiplier extension at scale $J$ as in [Lemma 15.5.1(iii)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale). After a shift of one index for each derivative, extend the radial powers of each remaining nonnegative index by a smooth bounded extension of $e^{-x}$ from $x\ge0$. At an original index zero the derivative factor is zero, so the shifted value there is immaterial. Scaled differentiation costs only a polynomial in $1+J s_u+J s_w+Jt$. The kernel is then controlled by the same polynomial times a rapidly decreasing kernel at $J$, bounded in $w_J$ by doubling. At radii below $1/2$, use Poisson extension from radius $1/2$ for the differentiated polynomial, with a possible polynomial factor in $J$ from the global weight ratio under translations in $w_J$. This is absorbed by $1+J s_u+J s_w$ since a depth is bounded below. The shift $t$ itself is at most $1$ and $Jt\le2$. Equivalently one applies the estimates in the unscaled disk variables to the shifted polynomial. Finally the output has absolute degrees $O(J)$, so [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) passes the bound from $w_J$ to $W\asymp w_L$. Integrating [(16.3.13)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-2) squared with [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2) costs at most $C(J/k)^2\|P_J\|_\mu^2$, including the mixed term which costs $C(J/k)^4\|P_J\|_\mu^2$.

For $J>L$, put $\rho=\exp(-c'/L)$ with $c'$ fixed sufficiently small in terms of the lower depth constant in [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2). Substitute $u=\rho x,\ w=\rho y$ on the region in [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2). There $s_x\asymp s_u,\ s_y\asymp s_w$, with the comparison interval for the first derivatives enlarged by a fixed factor. The full estimate, with the damping adjusted, gives an upper bound

<a id="equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-3"></a>

$$
C\|P_J(\rho z,\rho e^{-t}w)\|_{2,W}^2
                        \le C' e^{-c J/L}\|P_J\|_\mu^2 .
\tag{16.3.14}
$$

 Indeed on the positive band first factor out the common damping exponential in the total degree and use the smooth kernel extension of [Lemma 15.5.1(iii)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale). It acts on $w_J$ with exponentially small norm times a fixed polynomial in $1+J/L$. The ratio $w_L/w_J$ costs at most another polynomial by doubling. Decreasing the exponent absorbs them.

Use the triangle inequality for the square root of [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2) within each of the two tails. The scalar kernels $J/k$ below $k$ and $e^{-cJ/(2L)}$ above $L$ are summable in both dyadic indices, since the lower endpoints are distinct and the upper endpoints are distinct. Cauchy–Schwarz with these kernels, followed by summation, proves [(16.3.12)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy). All estimates were uniform in the shift in its indicated interval.

Apply [(16.3.3)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-3) and [(16.3.12)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy) to $P=F,F\otimes F$, both of norm at most one. For the scaled cutoff use [Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of) with the harmless extra ratio cutoff there. Duality gives [(16.3.11)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2).

<a id="part-summing-the-actual-moments-on-disjoint-consequence-in"></a>

#### (iii) Consequence in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2)

Use the smooth transition in [Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of) in place of the sharp cutoff in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2). For the band of first scale $L_j$ there, insert in addition a fixed smooth scaled multiplier $\gamma(q/k_j)$, equal to one on $q\le-2k_j$ and zero on $q\ge-k_j$. Here the symbol convention is $\gamma(x)=1$ for $x\le-2$, $\gamma(x)=0$ for $x\ge-1$. It is important to handle its long one-sided tail correctly. There are representatives of **the negative indices** of these bands summing at cost at most $C$ in $L^2(\mu)$, with freedom to change analytic terms.

Indeed take a completion in [(16.3.11)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2) at cost at most twice the minimum, or the minimum itself. Apply the $S_{L_j}^z(p)r^p$ multiplier of [Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of). It is bounded on $W_j$ by its kernel and [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals). Multiplication by the bounded $d_{L_j,t}$ preserves the prescribed range $q\le-k_j-1$ because its second frequencies are nonnegative. The negative coefficients in this range are those of the disk moments in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) by the annulus calculation in [Proposition 16.2.4](#proposition-a-logarithmic-cost-in-the-number-of-active-scales-on). To apply the new multiplier on this completed field use **the even extension** $\gamma(-|q|/k_j)$. This is the identity minus a smooth compact low pass, bounded on $W_j$ by [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals) at $k_j$. The extension on the positive side has no effect on the prescribed negative terms. Finally apply $M_{L_j}\rho_z$ as in [Proposition 16.2.4(iv)](#part-a-logarithmic-cost-in-the-number-summation) to pass to the original law, using $W_j\asymp w_{L_j}$. The factor $L_j$ cancels against the integration interval. One may take the finite minimum in the output support as in [Proposition 16.2.4](#proposition-a-logarithmic-cost-in-the-number-of-active-scales-on), so no simultaneous measurable selection is needed. All changes on $q\ge0$ in the output are analytic. Orthogonality of sufficiently separated bands gives the bound by [(16.3.11)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2). Use the same tail convention for smooth data as in [Lemma 16.2.2](#lemma-weighted-disk-moments-with-two-factors-and-the-deep-part). This avoids any estimate for a sharp projection.

<a id="part-summing-the-actual-moments-on-disjoint-exclusion-of-the-test-in"></a>

#### (iv) Exclusion of the test in [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction)

Use the notation of [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction) for its angular products. At the selected $L_j$ there take $W_j=\beta_{j-1}(w/z)$, and as lower endpoint in this argument take a dyadic $K_j$ between $k_j/4$ and $k_j/2$, where $k_j$ is now the carrier from [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction). The separations give $K_{j+1}\ge 2 L_j$. By [(15.5.2)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses-2) and [(15.4.18)](fourier-support-and-analytic-square-functions.md#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors), [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals) holds uniformly at $K_j,L_j$. All earlier factors have frequencies much smaller than $K_j$, and the next factor is above $100 L_j$. Fixed margins in these comparisons can be increased in [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction) if needed.

In [(16.3.11)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2) consider

$$
H_j^*=\zeta^{m_j}t^{k_j}\beta_{j-1}(t),
               \qquad (z,w)=(\zeta,\zeta t).
$$

 The letter $t$ here denotes an angular variable, independent of the real radius shift. Its second frequencies are all above $K_j$, and its squared norm in $1/W_j$ is one. For any one row $F$ obeying the gap, and any allowed real shifts, [(16.3.11)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2) therefore gives

<a id="equation-summing-the-actual-moments-on-disjoint-intervals-exclusion-of-the-test-in"></a>

$$
\sum_j\left|\int H_j^* R_{j,\mathrm{shift}}^0
                                                \,dm_2\right|^2\le C .
\tag{16.3.15}
$$

 In contrast replacing these prescribed moments by [(16.2.32)](#equation-a-logarithmic-loss-with-abstract-triple-moments-frequency-choices-and-the-bounded-field) makes every pairing have real part at least $(1-2/1000)/4$ by [(16.2.31)](#equation-a-logarithmic-loss-with-abstract-triple-moments-angular-factors-2) and the separation of the $m_j$. Thus the entire family of artificial moments cannot occur with a fixed gap and length for arbitrarily many such intervals.

Even the full ray factors of the final test in [Proposition 16.2.5](#proposition-a-logarithmic-loss-with-abstract-triple-moments-even-after-contraction) at index $j$ may replace $\zeta^{m_j}$ in $H_j^*$, namely $U_{j-1}(\zeta)V(\zeta^{m_j})^2$ after the opposite carriers cancel. Now the sum of the squared test norms is at most $N\int V^2dm\le1$. Cauchy–Schwarz bounds the sum of the corresponding absolute pairings with the genuine moments by a fixed constant. Multiplication on the source side by the first-coordinate cutoff in [Proposition 16.2.4](#proposition-a-logarithmic-cost-in-the-number-of-active-scales-on) does not change this conclusion by [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals). In reading this test at the original law, replacing $\beta$ by $\beta_{j-1}$ requires a frequency cutoff below the later blocks, as is supplied by the output band in [Lemma 16.3.2(iii)](#part-summing-the-actual-moments-on-disjoint-consequence-in). No such replacement for arbitrary test functions is claimed.

<a id="part-summing-the-actual-moments-on-disjoint-limit-of-the-estimate"></a>

#### (v) Limit of the estimate

There is only one selected output scale per interval in [Lemma 16.3.2(iii)](#part-summing-the-actual-moments-on-disjoint-consequence-in). Frequencies $-2k_j<q<0$ are not covered by that estimate. Even a very long interval where $W_j$ varies slowly can contain many contributing positive first-coordinate bands. Summing separate copies of [(16.3.11)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals-2) on many overlapping intervals would repeat the analytic energy. The single test of [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each) treats all dyadic outputs on these intervals. It still leaves a term in the general estimate [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate).

<a id="lemma-one-test-for-all-the-positive-output-scales-in-each"></a>

### Lemma 16.3.3. One test for all the positive output scales in each interval

This extends [Lemma 16.3.2](#lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales) to all dyadic outputs in the same intervals. It also controls every negative second frequency when the source in the second disk is restricted to a specific collar. The row length is arbitrary and fixed. Throughout $h=1$ in the original scalar equation. The test functions below are a separate use of duality.

<a id="part-one-test-for-all-the-positive-result"></a>

#### (i) Result

Use the hypotheses [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals) and notation of [Lemma 16.3.2](#lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales), writing $[k_j,B_j]$ for the intervals there to free $L$ for a varying dyadic output in an interval. Keep $B_j$ dyadic. Take the transition $\phi(Ls_u)$ for [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) as in [Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of). Write $d_L(z,w)$ for contraction by the first band of the row used in [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2), now on the boundary before radial evaluation. At each $L\in[k_j,B_j]$ define $R_L^0$ by [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) for $F$ and $\phi(Ls_u)\chi_z(u,w)$, initially with zero nonnegative second coefficients. Write

$$
T_L=d_L S_L^z R_L^0 .
$$

 There are completions $D_L$ with

<a id="equation-one-test-for-all-the-positive-output-result"></a>

$$
\begin{aligned}
       \widehat D_L(p,q)&=\widehat T_L(p,q)
                     \quad(p\in\mathbb Z,\ q\le-k_j-1),\\
       \sum_j\sum_{k_j\le L\le B_j}\|D_L\|_{2,W_j}^2&\le C .
 \end{aligned}
\tag{16.3.16}
$$

 For a second version insert an additional smooth cutoff $\psi(k_j s_w)$ in [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2), with $\psi=1$ up to 1 and zero from 2 on. Then the same conclusion holds **for all $q<0$**. Constants can depend on the fixed parameters of [Lemma 16.3.2](#lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales) and the cutoffs. By [(16.3.16)](#equation-one-test-for-all-the-positive-output-result), the cost in [Lemma 16.3.2(iii)](#part-summing-the-actual-moments-on-disjoint-consequence-in) for the selected high part holds for the sum over every output in the intervals. In the second version the entire corresponding contribution of [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) is controlled. The transposed conclusions hold as well.

Here is the link to the original radii. For $1\le Lt\le2,\ r=e^{-t}$, replace $w=r\tau$ in the second-disk moment of [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2). On the source support $s_u\ge16/L,\ s_w\ge s_u/2$, so $|w|<r$, and the transformed integral covers the whole support. For $q<0$, the factor $r$, the power $\tau^{-q-1}$ and the area change give $r^q w^{-q-1}$. In the first coordinate the kernel is holomorphic on an annulus containing $r\le|x|\le1$ for the source $u$, so the $p$-th coefficient of its product after filtering with the analytic band of the row gains $r^p$. Thus the output is the coefficient of $T_L$ times $r^{p+q}$ before $M_L\rho_z$. This also holds with the second cutoff evaluated at $w=r\tau$. The symbol $r^{p+q}$ on the output annulus has bounded derivatives in the scaled frequency variables and does not affect the kernel estimate there.

For $k_j\le L\le B_j$, [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals) implies

<a id="equation-one-test-for-all-the-positive-output-result-2"></a>

$$
W_j\asymp w_L .
\tag{16.3.17}
$$

 Indeed average $w_{B_j}$ over a ball of radius $1/L$. The upper bound by $Cw_L$ is immediate from the enlarged ball. The lower bound follows by taking centers and contributing measure points at distances at most $1/(2L)$ from the ball center and integrating the regularization on balls of radius $1/(2B_j)$ around the contributing points. Use doubling. The same average of $W_j$ is comparable to $W_j$ by [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals). Now use the even extension of the high cutoff from [Lemma 16.3.2(iii)](#part-summing-the-actual-moments-on-disjoint-consequence-in) in the first version of [(16.3.16)](#equation-one-test-for-all-the-positive-output-result), and no such cutoff in the second. The output kernel, [(16.3.17)](#equation-one-test-for-all-the-positive-output-result-2) and the orthogonality at large frequency ratios give the asserted second norms in $\mu$ for the summed bands. As before, complete finitely many outputs for continuity, using the tail of the fixed smooth data. For the high part this means the prescribed negative bands after multiplication by the indicated smooth cutoff, with free analytic terms.

<a id="part-one-test-for-all-the-positive-products-on-the-test-side"></a>

#### (ii) Products on the test side

Fix one interval $[k,B]$, $W=W_j,\ \omega=1/W$. Let $h_L$ be trigonometric polynomial bivectors with second frequencies at least $k+1$ in the first version, or at least 1 in the second. In the bilinear pairing with $T_L$, transfer $d_L$ and the first-angle filter to the test and divide by $zw$. Write

$$
H_L=(zw)^{-1}(S_L^z)^{\rm tr}(d_L^{\rm tr} h_L),
              \qquad H_*=\sum_{k\le L\le B}|H_L|,
              \qquad A^2=\sum_L\|h_L\|_{2,\omega}^2 .
$$

 The transpose is for bilinear pairings, with no conjugation. Thus $H_L$ has second indices at least $k$ or at least zero respectively and first indices bounded in modulus by $C L$. It need not be polynomial in the second variable but is smooth analytic there for the fixed data and fields, so approximation by truncation is valid. The fundamental estimate is

<a id="equation-one-test-for-all-the-positive-output-products-on-the-test-side"></a>

$$
\|H_*\|_{2,\omega}\le C A .
\tag{16.3.18}
$$

We include a proof of the one-variable fact used here. For fixed $w$ on the circle the first-coordinate smooth bands $b_L$ of any disk contraction $b$, supported on frequencies comparable to $L$ with smooth scaled symbols, satisfy

$$
\sum_{1/L\le |I|}\int_I |b_L|^2\,dm\le C |I|
$$

 on every arc $I$. Split the input on the doubled arc and its complement. On the former apply Parseval and bounded overlap of the bands to the full circle. On the latter the kernel bound $C_N L(1+L|v|)^{-N}$ gives summable powers of $L|I|$. This works for each coordinate of the row. If $K_L^1$ denotes a positive kernel with the same bound at a sufficiently high fixed exponent, then

$$
\sum_L \int |d_L|^2(K_L^1*g)^2\,dm\le C\|g\|_2^2
$$

 for $g\ge0$ on this circle. Indeed each convolution is bounded by a constant times the supremum of arc averages at radii at least $1/L$. Each witnessing arc is contained in the level set of the uncentered maximal function, so the component arcs of this open set and the preceding mass estimate give the level bound. Integrate levels and use the maximal theorem.

To prove [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side), transfer the absolute filter kernel to a nonnegative scalar test $g\in L^2(W)$. Cauchy–Schwarz bounds the pairing by $A$ times the square root of

$$
\sum_L\int |d_L|^2(K_L^1*_z g)^2 W\,dm_2 .
$$

 The factor $\sqrt W$ can be brought under the convolution by losing a fixed number of decay powers, since $L\ge k$. Apply the preceding estimate at each $w$ to the input $\sqrt W\,g$. This proves [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side).

<a id="part-one-test-for-all-the-positive-one-integration-by-parts-with-a-varying-cutoff-in-the"></a>

#### (iii) One integration by parts with a varying cutoff in the test

Use

<a id="equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a"></a>

$$
G(u,w)=\sum_{k\le L\le B}
                             \phi(Ls_u){\cal K}H_L(u,w).
\tag{16.3.19}
$$

 We claim that the maximal and area estimates of [Lemma 16.3.1(iii)](#part-a-weighted-estimate-for-the-actual-the-second-factor-after-integration-by-parts) used in [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2) apply to this $G$ with right side $C A$ in norm. In the second version, only require the estimates for $s_w\le 2/k,\ s_u\le C_0 s_w$, allowing fixed enlarged constants. We prove the claim because applying the area estimates separately for each $L$ need not give [(16.3.16)](#equation-one-test-for-all-the-positive-output-result).

On the boundary in $w$, the conic maximal function in $u$ of

$$
\sqrt\omega e^{-\eta k s_u}G
$$

 has second norm at most $C A$ by the positive kernels of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) case 1 and [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side), using $|\phi|\le C$. We also have

<a id="equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2"></a>

$$
\int_{\mathbb D\times\mathbb T}
       \omega e^{-2\eta k s_u}s_u\,|\partial_u G|^2
                                      \,dA(u)dm(w)\le C A^2 .
\tag{16.3.20}
$$

 For this write $G={\cal K}\sum H_L-\sum (1-\phi(Ls_u)){\cal K}H_L$. For the first term [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) gives [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2) by [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side). In the second sum only $L s_u\le32$ is used. At fixed radius on that region,

$$
\|\partial_u{\cal K}H_L\|_{2,\omega}\le C L\|H_L\|_{2,\omega}.
$$

 Indeed ${\cal K}$ preserves constants. Subtract the boundary value of $H_L$ at the output first angle under the differentiated kernel. The angular difference in weighted second norm costs $C |v|(1+k|v|)^{b/2}L\|H_L\|_{2,\omega}$ at displacement $v$ by the fundamental theorem of calculus and the smooth reproducing cutoff at $C L$ giving the weighted Bernstein estimate. The kernel bound of [Lemma 16.3.1(ii)](#part-a-weighted-estimate-for-the-actual-one-variable-operators) has bounded first absolute moment for the ordinary derivative even with this power of $1+k|v|$, since $k s_u\le32$. A derivative of the cutoff costs $C L$ times the undifferentiated estimate there. Hence the second sum after multiplying its derivative by $s_u$ has angular norm at most

$$
C\sum_{L s_u\le32} Ls_u\|H_L\|_{2,\omega}.
$$

 Its squared integral against $ds_u/s_u$ is bounded by $C\sum_L\|H_L\|_{2,\omega}^2\le C\|H_*\|_{2,\omega}^2$ by the geometric sum and Cauchy–Schwarz. This proves [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2).

On the product of disks the conic maximal estimates for $G,s_u G_u,s_w G_w,s_u s_w G_{uw}$ with the weights in [(16.3.7)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by) follow from the positive kernels applied to $H_*$, since $|s_u\partial_u\phi(Ls_u)|\le C$. Use case 2 of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) in $w$ for the first version. In the collar version use case 3, allowing the damping in $w$ in place of growth. The factor in [(16.3.7)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by) is bounded by a constant times the two damping factors on this collar. On the boundary in $w$ we also retain the preceding one-variable maximal bound for $G$.

For [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2), the terms without derivatives of $G$ are controlled by these maximal functions and the same tent estimates. For $G_{uw}$ apply the disk estimate in $w$ to $G_u$, then [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2). For $G_u(1+|F_w|)$ apply the one-variable maximal and tent estimates in $w$ to $G_u$, then again [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2). All these inputs are analytic in $w$ and in the first version have the required frequency lower bound. For the remaining product use

$$
F_u\otimes G_w
                   =\partial_w(F_u\otimes G)-F_{uw}\otimes G .
$$

 The second term was controlled above. For the derivative in the first term use [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) in $w$, since even $F_u\otimes G$ preserves the needed lower frequency. What remains is bounded by

$$
C \int_{\mathbb D\times\mathbb T}
                 \omega e^{-2\eta k s_u}s_u |F_u|^2 |G|^2
                                                        \,dA(u)dm(w),
$$

 bounded by $C A^2$ by the disk tent estimate for $F_u$ and the boundary-in-$w$ conic maximal bound. The term $G_w$ alone is easier, using the same proof with $F_u$ replaced by one. This proves the claim about [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2).

<a id="part-one-test-for-all-the-positive-finish"></a>

#### (iv) Finish

Pairing the $T_L$ with the tests gives a single integral of $\chi_z V_F G$, with $\psi(k s_w)$ in the second version. Integrate by parts exactly as in [Lemma 16.3.1(iv)](#part-a-weighted-estimate-for-the-actual-proof-of). The first cutoff is already inside $G$. Its support requires $s_u\ge16/B$, so on the ratio support both depths exceed $c_0/B$. The first squared factor can be taken to be the single $E$ in [(16.3.2)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate-2) for $k,B,W$, also for the terms with derivatives on the ratio cutoff. The latter use the comparable-depth tent estimate and the product maximal bounds of [Lemma 16.3.3(iii)](#part-one-test-for-all-the-positive-one-integration-by-parts-with-a-varying-cutoff-in-the). The terms without cutoff derivatives are covered by the preceding version of [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2).

If a derivative hits just $\psi$, its extra cost is $C/s_w$ on the strip $s_w\asymp 1/k$. The second factor to control is now

$$
\int_{s_w\asymp1/k,\ s_u\le C_0s_w}
             \omega\,\frac{s_u}{s_w}
               (|G_u|+(1+|F_u|)|G|)^2\,dA^2 .
$$

 For $G_u$, use the maximal estimate on the $w$ strip, then [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2) as $k s_u$ is bounded on the region. For the other terms at fixed $w$ use the disk tent estimate in $u$, with the product maximal function of [Lemma 16.3.3(iii)](#part-one-test-for-all-the-positive-one-integration-by-parts-with-a-varying-cutoff-in-the). More explicitly take the $u$ cones at this $w$, then bound the resulting maximal function by the product maximal bound at the second boundary angle of $w$, since $w$ lies in its cone. Integrate in $ds_w/s_w$ over the strip. The cost is at most $C A^2$. If both ratio and strip cutoff are differentiated this is already a comparable-depth term.

Consequently

$$
\left|\sum_{k\le L\le B}\int T_L h_L\,dm_2\right|
                   \le C\sqrt{E}\left(\sum_L\|h_L\|_{2,1/W}^2
                                                      \right)^{1/2}.
$$

 Use finite Hilbert sum duality, then [(16.3.12)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy) for $F,F\otimes F$ with $t=0$ to obtain [(16.3.16)](#equation-one-test-for-all-the-positive-output-result).

In particular, subtract the second version from the first on the high negative frequencies. On this entire collection of intervals one only needs to handle, up to the indicated smooth transitions, terms with

<a id="equation-one-test-for-all-the-positive-output-finish"></a>

$$
s_u\gtrsim 1/L,\quad s_w\gtrsim 1/k_j,\quad
                        -2k_j<q<0,\qquad k_j\le L\le B_j .
\tag{16.3.21}
$$

 The high cutoff in this subtraction still uses its even extension before applying output filters. No sharp negative projection is used. The remaining source has second depth larger than that allowed in the collar, and may sample first derivatives on much finer angular scales. The argument proves no summable bound for [(16.3.21)](#equation-one-test-for-all-the-positive-output-finish) with unrestricted changes of the weights. The fourth moments and alternating energy in [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed) and [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different) control the remaining terms for restricted mixed products, with the division conclusion in [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary).

<a id="section-alternating-derivatives-and-lacunary-products"></a>

## 16.4. Alternating derivatives and lacunary products

Fourth moments after smoothing bound the antisymmetric part of the derivative product. Combining the summable estimate with the scalar reduction yields [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary). The constant is independent of the number of factors and no upper bound on the successive scale ratios is imposed.

<a id="lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed"></a>

### Lemma 16.4.1. Fourth moments after smoothing across many factors of a mixed product

We give an estimate for summing the remaining terms [(16.3.21)](#equation-one-test-for-all-the-positive-output-finish). The fourth power permits using the upper half of a local distribution of the logarithm. Its gain will be used on the two derivatives in the actual triple form.

<a id="part-fourth-moments-after-smoothing-across-many-measures"></a>

#### (i) Measures

Fix $0<\alpha<1$ and a positive integer $D$. Put $\lambda=(1+\alpha^2)^{-1/2}$. Consider finitely or infinitely many factors

$$
r_i(z,w)=\lambda^2 |1+\alpha \xi_i\bar z^{a_i M_i}w^{b_i M_i}|^2,
    \qquad |\xi_i|=1,\qquad 1\le a_i,b_i\le D ,
$$

 on the torus, with positive integer $a_i,b_i,M_i$. Suppose $M_1\ge16,\ M_{i+1}\ge R M_i$, where $R$ is sufficiently large in terms of $D,\alpha$. There is no upper bound on the ratios. Use

$$
W_j=\prod_{i\le j} r_i,\quad W_0=1,\qquad
      k_j=2^{\lfloor\log_2 M_j\rfloor},\quad k_0=2 .
$$

 For a product of length $n$, put $k_{n+1}=+\infty$. Let $\mu$ be the final product law, taking weak limits in the infinite case. The signs and the assumptions are symmetric in the variables, since interchanging them conjugates the phase.

We recall the needed weight facts. Each subproduct is a probability and has nonzero spectrum in a fixed strictly mixed cone. Indeed in a nonconstant term the last selected frequency dominates the sum of all previous ones, and both magnitudes are between $M_i/2$ and $2D M_i$. This also gives stabilization of each coefficient and existence of the infinite product as a probability by trigonometric approximation. There are uniform constants for

<a id="equation-fourth-moments-after-smoothing-across-many-factors-measures"></a>

$$
\begin{aligned}
   W_j(x)/W_j(y)&\le C(1+k_j\mathrm{dist}(x,y))^b,\\
   w_L&\asymp W_j\quad\text{if }k_j\le L< k_{j+1},\qquad
               w_L(x)=L^2\mu(B(x,1/L)).
 \end{aligned}
\tag{16.4.1}
$$

 For the first bound use the log derivative $C M_i$ through the inverse distance and the bounded ratio of each later factor, as in [(15.4.18)](fourier-support-and-analytic-square-functions.md#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors). For the second, remove the factors above $C_0 L$, with $C_0$ a sufficiently large absolute constant. Their product has no nonzero coefficients through $C_0 L/2$ in maximum coordinate magnitude. Its mass on every ball of radius $1/L$ is comparable to $L^{-2}$ by the positive polynomial kernel argument of [Lemma 15.5.1(i)](fourier-support-and-analytic-square-functions.md#part-localized-analytic-energy-for-doubling-measures-hypotheses). The retained product differs from $W_j$ by at most a bounded number of factors, and is comparable on the ball by the first estimate. The proof works also at fixed multiples of this ball radius. This gives full support and a uniform doubling bound, independent of the phases and of the length. It uses only the stated frequency and factor bounds even though the phases need not be from a finite list. The hypotheses on the law in [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) follow by [Theorem 15.5.5](fourier-support-and-analytic-square-functions.md#theorem-the-analytic-square-function-for-doubling-cone-laws).

<a id="part-fourth-moments-after-smoothing-across-many-fourth-power-estimate"></a>

#### (ii) Fourth power estimate

Let $0\le j<l$ and set $h=l-j$. Use $j,l$ only when the indicated factors exist. Let $U(z,w)$ be a column defined for circle $z$, analytic in $w$ across the closed disk, of uniform norm at most one. Assume measurability in $z$. For any fixed $0<c_1\le c_2<\infty$, uniformly for

$$
c_1/k_{j+1}\le -\log r\le c_2/k_{j+1},
$$

 we have constants $c,C>0$ depending only on the preceding parameters such that

<a id="equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate"></a>

$$
\boxed{\quad
     \lambda^{2h}\int W_j(z,w)|U(z,rw)|^4\,dm_2
       \le C e^{-c\sqrt h}\int W_l(z,w)|U(z,w)|^2\,dm_2 .\quad}
\tag{16.4.2}
$$

 For columns of uniform norm $A$ multiply the right side by $A^2$. There is a symmetric assertion smoothing in $z$.

Fix $z,w_0$ on the circle. Use probability $d\nu(w)=P_r(w\bar w_0)dm(w)$, with $P_r$ the ordinary Poisson kernel. Put

$$
X(w)=\log\frac{W_l(z,w)}{\lambda^{2h}W_j(z,w)}
     =\sum_{i=j+1}^l \log|1+\alpha \eta_i w^{b_i M_i}|^2 ,
                \qquad \eta_i=\xi_i\bar z^{a_i M_i}.
$$

 We will prove

<a id="equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate-2"></a>

$$
|\mathbb E_\nu X|\le C,\quad
     \mathbb E_\nu X^2\ge c h-C,\quad
                 \mathbb E_\nu X^4\le C h^2.
\tag{16.4.3}
$$

 It follows by Hölder that $\mathbb E_\nu |X|\ge c\sqrt h-C$. The set $E$ of the largest half of $X$ by $\nu$-mass therefore has

$$
\mathbb E_\nu[X\mid E]\ge c\sqrt h-C.
$$

 Indeed split a level set if needed and take a median $s$. Then the top conditional mean is $\mathbb E X+\mathbb E|X-s|$, and $2\mathbb E|X-s|\ge\mathbb E|X-\mathbb E X|$. By [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures) the mean absolute value under $\nu$ of $\log(W_j(z,w)/W_j(z,w_0))$ is bounded. Integrate $C+b\log(1+k_j|\arg(w/w_0)|)$ against the Poisson kernel, using $k_j(1-r)\le C$. The same bound up to a factor two holds conditionally on $E$.

By the scalar subharmonic inequality applied to a norming scalar component at the point $rw_0$,

$$
\mathbb E_\nu[\log |U(z,w)|^2\mid E]
             \ge 2\mathbb E_\nu\log|U(z,w)|^2
             \ge 2\log |U(z,rw_0)|^2 .
$$

 The first inequality uses the upper bound one. A zero on the right causes no problem, and identically zero columns need no estimate. Jensen on $E$ now gives

$$
\int W_l(z,w)|U(z,w)|^2\,d\nu(w)
       \ge c\, W_j(z,w_0)\lambda^{2h} e^{c\sqrt h}
                                                  |U(z,rw_0)|^4 .
$$

 Integration in $w_0,z$ proves [(16.4.2)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate) by invariance of Haar.

<a id="part-fourth-moments-after-smoothing-across-many-local-logarithmic-moments"></a>

#### (iii) Local logarithmic moments

Here are the details of [(16.4.3)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate-2), allowing nondivisible frequencies. Write $n_i=b_i M_i,\ \rho=R/D$, so $n_{i+1}/n_i\ge\rho$ and $n_{j+1}\ge k_{j+1}$. The $i$-th summand $X_i$ has absolutely convergent Fourier expansion

$$
X_i=2\Re\sum_{v\ge1}(-1)^{v+1}
                           \alpha^v\eta_i^v w^{v n_i}/v.
$$

 It has Haar mean zero and common positive second moment $\sigma^2=2\sum_{v\ge1}\alpha^{2v}/v^2$. A multiple of $n_i$ other than zero has Poisson mean of modulus at most $e^{-c_1 n_i/k_{j+1}}$. Thus the first moment of the sum is bounded, and the sum of the individual second moments is $h\sigma^2+O(1)$, by the absolute coefficient bounds also for the squares. For $i<i'$, truncate the lower frequency series to $v<n_{i'}/(2n_i)$. In the remaining product with $X_{i'}$ all magnitudes of frequencies are at least $n_{i'}/2$. Consequently

$$
|\mathbb E_\nu X_i X_{i'}|
          \le C_\alpha\big(\alpha^{n_{i'}/(2n_i)}
                               + e^{-c_1 n_{i'}/(2k_{j+1})}\big).
$$

 The second term sums to a constant, uniformly for $\rho\ge 8$. The first sums to at most $C_\alpha h\sum_{s\ge1}\alpha^{\rho^s/2}$. Choose the lower threshold for $\rho$ so that, counting both orders, this costs at most $h\sigma^2/2$. This proves the second assertion.

For every $v\ge1$, every choice of phases $\gamma_i$ and the same set of $h$ indices,

$$
\mathbb E_\nu\left|\sum_i \gamma_i w^{v n_i}\right|^4
                  \le C h^2,\qquad |\gamma_i|=1 .
$$

 Expand with two plus and two minus signs. If all terms cancel in opposite pairs there are at most $2h^2$ choices. With just one canceled pair there are at most $C h$ choices for it including positions, and the remaining two distinct frequencies have difference at least half the larger. The exponential bound for their means sums over these ordered pairs to an absolute constant depending on $c_1$. With no such cancellation the net magnitude is at least $v n_{i'}/2$ for largest index $i'$, since $\rho\ge8$. The number of choices with a given largest index is at most $C(i'-j)^3$. The exponential bound again sums to a constant. Repeated same-sign entries only increase the leading magnitude in this last estimate. Minkowski over the absolutely summable coefficients of the logarithm proves the fourth moment assertion.

<a id="part-fourth-moments-after-smoothing-across-many-the-coefficient-in-the-moment-test"></a>

#### (iv) The coefficient in the moment test

In the variable $w$ take

$$
B_l(z,w)=\prod_{i\le l}
                    \lambda(1+\alpha\xi_i\bar z^{a_i M_i}w^{b_iM_i}),
                         \qquad |B_l|^2=W_l\text{ on the torus}.
$$

 For $r$ as in [(16.4.2)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate),

<a id="equation-fourth-moments-after-smoothing-across-many-factors-the-coefficient-in-the-moment-test"></a>

$$
|B_l(z,rw)|\le C\lambda^h \sqrt{W_j(z,w)} .
\tag{16.4.4}
$$

 For the earlier factors the log change is bounded by $C(1-r)\sum_{i\le j}n_i\le C$, because all factors before division by $\lambda$ have modulus at least $1-\alpha$. The later factors after removing $\lambda$ have product of moduli at most $\exp(\alpha\sum_{i>j} r^{n_i})\le C$. The bound holds on the whole smaller disk for the product of those later factors. The gain in [(16.4.2)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate) is in addition to the square of the attenuation in [(16.4.4)](#equation-fourth-moments-after-smoothing-across-many-factors-the-coefficient-in-the-moment-test). To exploit it one needs an energy estimate using the fourth power after exactly the same smoothing, or at another radius with comparable depth. The rule does not apply to arbitrary positive weights without a substitute for [(16.4.3)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate-2).

<a id="lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different"></a>

### Lemma 16.4.2. A summable energy bound for the alternating derivatives at different depths

This result concerns the mixed products of [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed). The antisymmetric part of the derivative product admits a direct fourth-power estimate. This is the part that occurs in the numerator of the triple form in [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two).

<a id="part-a-summable-energy-bound-for-the-statement"></a>

#### (i) Statement

Keep the measures, lengths, $W_j,k_j,\lambda$ and index conventions of [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed). Write $s_x=1-|x|^2$ and use normalized areas and Haar measures, with angular evaluation of the weights. Let $F$ be any finite row, analytic across the closed bidisk, of uniform Euclidean norm at most one. No gap is needed here. Fix $0<c_0<1<C_0$ and use

$$
\begin{aligned}
    D_{jl}&=\{c_0/k_{j+1}\le s_w\le C_0/k_j,\quad
                    c_0/k_{l+1}\le s_u\le C_0 s_w\},\qquad j<l,\\
    E_{jl}&=\int_{D_{jl}} W_j
       \left[s_u s_w\,|F_u\wedge F_w|^2+
                 \mathbf 1_{s_u\asymp s_w}|F_u|^2\right]dA^2 .
  \end{aligned}
$$

 The comparability in the indicator is any fixed one. Use zero as lower depth bound when the denominator is infinite. Then for every integer $h\ge1$

<a id="equation-a-summable-energy-bound-for-the-alternating-statement"></a>

$$
\boxed{\qquad
      \sum_{j:\ l=j+h}\lambda^{2h} E_{jl}
           \le C(1+h)e^{-c\sqrt h}\,\|F\|_\mu^2 .
       \qquad}
\tag{16.4.5}
$$

 Sum only over existing pairs of indices, including $j=0$. Constants are independent of the length of the product and of the sizes of the gaps between frequencies once the lower ratio condition of [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed) holds. The term with the indicator already satisfies the bound $C\lambda^{2h}\|F\|_\mu^2$ on summation. Apply [(16.3.12)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy) on the intervals $[k_j,k_{j+1}/2]$ with finite upper end, using [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures), the comparable depths and $s_w\le C_0/k_j$. In this application $j+1\le l$, so the upper end is always finite.

<a id="part-a-summable-energy-bound-for-the-an-alternating-product-on-a-collar"></a>

#### (ii) An alternating product on a collar

Suppose $W$ satisfies [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) at $k$. For any smooth analytic $P$ and any fixed $C_1$,

<a id="equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar"></a>

$$
\int_{s_x,s_y\le C_1/k}
                   W s_x s_y |P_x\wedge P_y|^2\,dA^2
                  \le C\int W |P|^4\,dm_2 .
\tag{16.4.6}
$$

 Indeed

$$
2P_x\wedge P_y=\partial_x(P\wedge P_y)
                                  -\partial_y(P\wedge P_x).
$$

 For the first term use the disk derivative bound [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators), case 3, in $x$ at fixed $y$. The damping is bounded below on the collar. This leaves the integral of $s_y W|P\wedge P_y|^2$ with $x$ on the circle. There

$$
2|P\wedge P_y|^2\le 2|P|^2|P_y|^2
                 \le |(P\otimes P)_y|^2
                 =2|P|^2|P_y|^2+2|\langle P,P_y\rangle|^2 .
$$

 Apply the disk estimate in $y$. The second term follows by reversing the variables. This proves [(16.4.6)](#equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar) using only second norms of analytic expressions. In particular no estimate for a sign projection at the boundary weight is involved.

<a id="part-a-summable-energy-bound-for-the-removing-low-degrees"></a>

#### (iii) Removing low degrees

Take the dyadic total-degree partition of [Lemma 15.4.4(ii)](fourier-support-and-analytic-square-functions.md#part-analytic-square-functions-at-a-fixed-slow-factors) made by subtracting adjacent smooth low cutoffs. Write

$$
Q_j=F(0,0)+\sum_{J<k_j} F_J,\qquad A_j=F-Q_j,\qquad
       B_j=\sum_{J<k_j}J\|F_J\|_\mu .
$$

 The $J$'s here and below are dyadic. Both $Q_j,A_j$ are uniformly bounded since $Q_j$ is a smooth low cutoff at scale $k_j$ on the positive quadrant with uniformly integrable kernel. On $s_u,s_w\le C_1/k_j$, including the boundary, the angular second norms of both derivatives of $Q_j$ in $W_j$ are bounded by $C B_j$, by [(16.3.13)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-2) and [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures). Also

<a id="equation-a-summable-energy-bound-for-the-alternating-removing-low-degrees"></a>

$$
\sum_j(B_j/k_j)^2\le C\sum_J\|F_J\|_\mu^2
                                     \le C'\|F\|_\mu^2 .
\tag{16.4.7}
$$

 Use summability of the dyadic kernel $J/k_j$ on $J<k_j$ in both indices and [(15.5.24)](fourier-support-and-analytic-square-functions.md#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization). The product proof [Lemma 15.4.4](fourier-support-and-analytic-square-functions.md#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) works here too, since the phase rotations leave all the required uniform coefficient and positive lower bounds unchanged.

Split

$$
F_u\wedge F_w=(Q_j)_u\wedge F_w+
                   (A_j)_u\wedge (Q_j)_w+(A_j)_u\wedge (A_j)_w .
$$

 For the first term in the energy use $|F_w|\le C/s_w$ and

$$
\int_0^{C_0/k_j}\int_0^{C_0 s_w}
                              \frac{s_u}{s_w}\,ds_u\,ds_w
                                     \le C/k_j^2 .
$$

 For the second, fix $w$ and use the disk tent estimate for $s_u |(A_j)_u|^2dA(u)$, valid uniformly by boundedness. Apply it on $s_u\le C_0^2/k_j$ to the field $\sqrt{W_j}|(Q_j)_w|$. Its conic maximal function on this collar has second norm bounded by the angular norm of $(Q_j)_w$ in the first variable with weight $W_j$, by [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) case 3 and the maximal theorem. Thus the integral in $u$ costs at most

$$
C\int_{\mathbb T} W_j(z,\arg w)|(Q_j)_w(z,w)|^2dm(z)
$$

 where the notation for the second angular argument means its direction. Integrate in the angle of $w$ and in $s_w\,ds_w$ up to $C_0/k_j$. Both terms consequently cost at most $C(B_j/k_j)^2$. These costs summed with $\lambda^{2h}$ suffice by [(16.4.7)](#equation-a-summable-energy-bound-for-the-alternating-removing-low-degrees).

<a id="part-a-summable-energy-bound-for-the-the-two-high-derivatives"></a>

#### (iv) The two high derivatives

Choose $0<\tau<c_0/16$, and set

$$
a_j=e^{-\tau/k_{j+1}},\qquad b_l=e^{-\tau/k_{l+1}},
                  \qquad P(x,y)=A_j(b_l x,b_l a_j y) .
$$

 Use $b_l=1$ if $k_{l+1}=\infty$. In $D_{jl}$ the substitution $u=b_l x,\ w=b_l a_j y$ gives $s_x\asymp s_u,\ s_y\asymp s_w$, since each lost depth is at most half its respective lower bound (and is zero in the first coordinate if that bound is zero). All new points are inside the bidisk and both depths are at most $C_1/k_j$ with $C_1$ fixed. Applying [(16.4.6)](#equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar) and then [(16.4.2)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate) to $U(z,w)=A_j(b_l z,b_l w)$ gives

<a id="equation-a-summable-energy-bound-for-the-alternating-the-two-high-derivatives"></a>

$$
\begin{aligned}
  \lambda^{2h}\int_{D_{jl}} s_u s_w W_j
                  |(A_j)_u\wedge(A_j)_w|^2 dA^2
       &\le C\lambda^{2h}\int W_j |P|^4 dm_2\\
       &\le C'e^{-c\sqrt h}
                   \|A_j(b_l z,b_l w)\|_{2,W_l}^2 .
 \end{aligned}
\tag{16.4.8}
$$

 Here $U$ is uniformly bounded by the cutoff estimate of [Lemma 16.4.2(iii)](#part-a-summable-energy-bound-for-the-removing-low-degrees), and the fourth moment is used after smoothing in the second variable at the first frequency of the omitted product.

To sum the right side, note that the shifted bands $F_J(b_l z,b_l w)$ are orthogonal in $W_l$ at sufficiently large dyadic ratios, by the mixed spectrum of that subproduct. For $k_j\le J<k_{l+1}$ one has

$$
\|F_J(b_l z,b_l w)\|_{2,W_l}\le C\|F_J\|_\mu.
$$

 For finite $k_{l+1}$, use $W_l\asymp w_{k_{l+1}/2}$, [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) and the total-degree multiplier $e^{-\tau(p+q)/k_{l+1}}$ smoothly extended on this band at scale $J$. Its scaled derivatives are bounded so it is bounded in $w_J$. At the terminal index $W_l\,dm_2=\mu$ and the shift is absent. For $J\ge k_{l+1}$ the bound gains $e^{-c' J/k_{l+1}}$ by the same smooth multiplier on a band of total degree at least $J/2$, absorbing the polynomial cost of the weight ratio and the multiplier derivatives as in [(16.3.14)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-3). Thus

$$
\sum_{j:\ l=j+h}\|A_j(b_l z,b_l w)\|_{2,W_l}^2
                        \le C(1+h)\|F\|_\mu^2 .
$$

 Indeed each $J$ belongs to at most $h+1$ of the ranges $k_j\le J<k_{j+h+1}$, and for fixed $J$ the tail exponentials sum to a constant over the distinct dyadic finite endpoints. Use [(16.4.7)](#equation-a-summable-energy-bound-for-the-alternating-removing-low-degrees)'s last square function estimate. Combining with [(16.4.8)](#equation-a-summable-energy-bound-for-the-alternating-the-two-high-derivatives) and [Lemma 16.4.2(iii)](#part-a-summable-energy-bound-for-the-removing-low-degrees) proves [(16.4.5)](#equation-a-summable-energy-bound-for-the-alternating-statement).

The use of the alternating product in [(16.4.6)](#equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar) requires retaining that product through both unbarred integrations by parts on the original conjugated numerator. The dual moment estimate using this numerator and the analytic square root of [Lemma 16.4.1(iv)](#part-fourth-moments-after-smoothing-across-many-the-coefficient-in-the-moment-test) enters [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary). This proof gives no uniform rate when the logarithmic fluctuations degenerate or the gaps lose their lower ratio. For variants allowing small fluctuations see [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors) and [Proposition 16.5.6](#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without).

<a id="theorem-exact-division-of-one-in-every-length-on-mixed-lacunary"></a>

### Theorem 16.4.3. Exact division of one in every length on mixed lacunary products

We combine [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive)–[Lemma 16.2.2](#lemma-weighted-disk-moments-with-two-factors-and-the-deep-part) and [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two), [Lemma 16.3.2](#lemma-summing-the-actual-moments-on-disjoint-intervals-of-scales), [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each), [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed) and [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different). We prove a uniform bound for individual algebra columns in the indicated laws. The argument uses the gap on the parent bidisk. The columns can depend on the whole law.

<a id="part-exact-division-of-one-in-every-claim-and-reduction"></a>

#### (i) Claim and reduction

Fix a positive integer $m$, $0<\delta<1$, $0<\alpha<1$, and a positive integer $D$. Consider any finite or infinite product probability of [Lemma 16.4.1(i)](#part-fourth-moments-after-smoothing-across-many-measures), with its lower ratio threshold depending only on $\alpha,D$, arbitrary phases and the allowed changing integer slopes. For any row $F\in A(\mathbb D^2)^m$ with $\delta\le |F|\le1$ on the whole closed bidisk, we obtain

<a id="equation-exact-division-of-one-in-every-length-claim-and-reduction"></a>

$$
\boxed{\quad\exists\,G\in A(\mathbb D^2)^m,\quad
                  FG=1,\qquad
              \|G\|_{L^2(\mu)}\le C(m,\delta,\alpha,D).\quad}
\tag{16.4.9}
$$

 A column is understood on the right of $F$. The bound uses neither the number of factors nor an upper bound on successive ratios. With no factors take Haar. The scalar case also follows by the reciprocal.

It suffices first to take rows smooth across the closure. The law satisfies the hypotheses of [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive) by [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures), including the strict mixed margin and [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses). Choose the kernel power large enough throughout [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive)–[Lemma 16.2.2](#lemma-weighted-disk-moments-with-two-factors-and-the-deep-part) and [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two)–[Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each), depending on the common weight constants. Use [(16.2.1)](#equation-a-scalar-reduction-in-every-length-to-statement-and-notation) for target one, with the boundary correction in [Proposition 16.2.3(v)](#part-a-common-completion-of-the-triple-scope). By [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3) and [Proposition 16.2.4(iii)](#part-a-logarithmic-cost-in-the-number-exponential-moments-at-the-radii-of) we need only complete [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) with its cutoff replaced by $\phi(Ls_u)$, and its transpose. Take $\phi=0$ through 16 and $\phi=1$ from 32 on.

Use the notation of [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each). Thus $T_L=d_L S_L^z R_L^0$, with $d_L$ contraction by the indicated first-coordinate band of the analytic row on the boundary. The field $R_L^0$ has moments [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) with $\phi(Ls_u)\chi_z(u,w)$, with free nonnegative second frequencies initially set to zero. It suffices to prove

<a id="equation-exact-division-of-one-in-every-length-claim-and-reduction-2"></a>

$$
\begin{aligned}
         \widehat D_L(p,q)&=\widehat T_L(p,q)
                           \quad(p\in\mathbb Z,\ q<0),\\
        \sum_l\sum_{k_l\le L<k_{l+1}}\|D_L\|_{2,W_l}^2&\le C,
 \end{aligned}
\tag{16.4.10}
$$

 for the dyadic $L$'s and some bivectors $D_L$. Here $k_0=2$, and $L=1$ gives zero. It is enough to prove a uniform bound for arbitrary finite truncations. One can take the individual minimum norms since each $W_l$ is continuous and strictly positive and the original fields are smooth for fixed $L$. Each Fourier condition is closed in that Hilbert space. The passage from [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) to [(16.4.9)](#equation-exact-division-of-one-in-every-length-claim-and-reduction) is detailed below.

<a id="part-exact-division-of-one-in-every-second-depths-and-a-test-at-a-smaller-radius"></a>

#### (ii) Second depths and a test at a smaller radius

Use a smooth $\psi$ on the nonnegative axis, one through 1 and zero from 2 on, and write $\psi_j(s)=\psi(k_j s)$ for $j>0$, $\psi_0(s)=1$ on $[0,1]$. In the moment for each $L$ of interval $l$ insert

<a id="equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at"></a>

$$
1=\psi_l(s_w)+
                            \sum_{0\le j<l}\big(\psi_j(s_w)-\psi_{j+1}(s_w)\big).
\tag{16.4.11}
$$

 For the first term [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) follows from the second version of [(16.3.16)](#equation-one-test-for-all-the-positive-output-result), with $B_l=k_{l+1}/2$ or the finite last dyadic output used if truncated. The weight hypothesis [(16.3.10)](#equation-summing-the-actual-moments-on-disjoint-intervals-intervals) is exactly [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures), and $\psi_0=1$ is allowed since $s_w\le2/k_0$ on the entire disk. This includes the case of an empty product.

For $j<l$ let $T_L^{jl}$ be the field for the indicated difference in [(16.4.11)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at). Set $h=l-j$. We claim

<a id="equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-2"></a>

$$
\left|\sum_{k_l\le L<k_{l+1}}\int T_L^{jl} h_L\,dm_2\right|
 \le C\lambda^h\sqrt{E_{jl}}\,
                  \left(\sum_L\|h_L\|_{2,1/W_l}^2\right)^{1/2},
\tag{16.4.12}
$$

 where $h_L$ are trigonometric polynomial tests with second indices at least one, only finitely many nonzero, using bilinear pairings. Take $E_{jl}$ in [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different) with $c_0$ small and $C_0$ large, fixed, and including the transition range of $\chi_z$.

Fix $r=e^{-\tau/k_{j+1}}$ with a sufficiently small absolute $\tau>0$. Each test has

<a id="equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-3"></a>

$$
\|h_L(z,ry)\|_{2,1/W_j}
                    \le C\lambda^h\|h_L(z,w)\|_{2,1/W_l}
\tag{16.4.13}
$$

 on the new boundary. In fact at fixed $z$ divide by the zero-free analytic product $B_l(z,w)$ from [(16.4.4)](#equation-fourth-moments-after-smoothing-across-many-factors-the-coefficient-in-the-moment-test). The quotient has disk second norm equal to the original $1/W_l$ norm in $w$ since $|B_l|^2=W_l$. Evaluate it at $ry$ by disk contraction and multiply by $B_l(z,ry)$, bounded by $C\lambda^h\sqrt{W_j(z,y)}$ there. Integrate over $z$. The use of the quotient only in this estimate leaves the actual scaled tests trigonometric with the same second frequency lower bound. No first-frequency restriction is necessary.

Set $f(u,y)=F(u,ry)$ and use $d_{L,r}$ for contraction by the same first band of $f$ at first radius one. The difference in [(16.4.11)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at) requires $1/k_{j+1}\le s_w\le2/k_j$, so $|w|<r$ and $s_y\asymp s_w$ under $w=ry$. Put

$$
\begin{aligned}
    H_L(z,y)&=(zy)^{-1}(S_L^z)^{\rm tr}
                       \big(d_{L,r}^{\rm tr} h_L(z,ry)\big),\\
    G_*(u,y)&=\sum_L \phi(Ls_u)\,\mathcal K H_L(u,y),\\
    \Xi(u,y)&=\chi_z(u,ry)
           \big(\psi_j(s_{ry})-\psi_{j+1}(s_{ry})\big).
 \end{aligned}
$$

 The first line denotes the analytic extension in $y$ of the boundary expression, regular at zero. The pairing on the left of [(16.4.12)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-2) before taking modulus is

<a id="equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-4"></a>

$$
\int_{\mathbb D^2}\Xi V_f G_*\,dA(u)dA(y).
\tag{16.4.14}
$$

 Indeed moving both operators to the tests gives [(16.2.18)](#equation-a-common-completion-of-the-triple-moments-the-two-signs-of-the-total-2) after division by $zw$. The support covers the change of variables. The denominator contributes $r^{-1}$, area contributes $r^2$, and $V_f(u,y)=r V_F(u,ry)$, giving precisely [(16.4.14)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-4). This computation does not rescale the first band or use a weighted projection on either sign.

<a id="part-exact-division-of-one-in-every-verification-of-the-two-factors-in"></a>

#### (iii) Verification of the two factors in [(16.4.12)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-2)

Let $A^2=\sum_L\|h_L(z,ry)\|_{2,1/W_j}^2$, and put $\omega=1/W_j$. We list the details allowing the use of [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each) with different lower ends on the test and on the source.

- Apply [Lemma 16.3.3(ii)](#part-one-test-for-all-the-positive-products-on-the-test-side)–[Lemma 16.3.3(iii)](#part-one-test-for-all-the-positive-one-integration-by-parts-with-a-varying-cutoff-in-the) to $f$, weight $W_j$, lower end $k_j$, and tests $h_L(z,ry)$ extended by zero at every other dyadic $L\ge k_j$ up through the last one used. The band Carleson estimate uses boundedness of $f$, the weight estimates use just $L\ge k_j$, and the estimates [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side)–[(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2) do not use comparison to $w_L$. Thus on $s_u\le C s_y,\ s_y\le C/k_j$ the squared integral of the bracket of [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2) for $G_*,f$ against $\omega s_u s_y dA^2$ is at most $C A^2$. The simultaneous conic maximal estimates there for $G_*$ and its normalized derivatives also hold with right side $C A$ in second norm. All damping factors used in that proof are bounded above and away from zero on this collar.

- Integrate by parts with $2+u\partial_u$ and $2+y\partial_y$ as in [Lemma 16.3.1(iv)](#part-a-weighted-estimate-for-the-actual-proof-of). The cutoffs keep the integrands away from both outer circles for the finite collection. The numerator $2\bar f\wedge\overline{f_y}\wedge\overline{f_u}$ is untouched by either derivative. In terms where no derivative hits $\Xi$, the first factor in Cauchy–Schwarz is therefore bounded by the square root of

  $$
  C_\delta\int_{\operatorname{supp}\Xi,\ s_u\ge16/L_{\max}}
                  W_j s_u s_y |f_u\wedge f_y|^2 dA^2
                               \le C_\delta' E_{jl}.
  $$

   Here $L_{\max}$ is the largest scale used. Return to $w=ry$ to check the inequality, using $L_{\max}<k_{l+1}$ if the endpoint is finite, $s_u\le2s_w$, and $s_y\asymp s_w$. The same support bounds apply to all differentiated cutoffs. The remaining factor is controlled by the estimate in [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2) just stated. In particular the product of two derivative norms is needed only on the test side there. Enlarging the first factor to that product would lose the direct use of [(16.4.6)](#equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar).

- If a derivative hits the ratio cutoff, the depths are comparable. Its first and mixed derivative bounds carry over under $w=ry$. The contribution is bounded by the product of the second norm of $f_u$ with $W_j dA^2$ on this part, at most $C\sqrt{E_{jl}}$, and that of

  $$
  |f_y|\big(|G_*|+s_u|(G_*)_u|+s_y|(G_*)_y|
                                     +s_u s_y|(G_*)_{uy}|\big)
  $$

   with $\omega dA^2$ there. The last norm costs $C A$ by the comparable-depth tent estimate in [Lemma 16.3.1(iv)](#part-a-weighted-estimate-for-the-actual-proof-of) and the product maximal estimates. A simultaneous derivative of the cutoff difference costs at most $C/s_y$, already allowed in this argument.

- If just the cutoff difference is differentiated, there are at most two strips, $s_y\asymp 1/k_j$ or $s_y\asymp 1/k_{j+1}$, with extra cost $C/s_y$. Retain the alternating first factor above. For the second, the strip bound in [Lemma 16.3.3(iv)](#part-one-test-for-all-the-positive-finish) works also at the smaller depth since its proof uses just $\int_{\rm strip}ds_y/s_y\le C$ and $k_j s_y\le C$. Explicitly for $(G_*)_u$ apply the one-variable maximal estimate in $y$ followed by [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2) in $u$, and for $(1+|f_u|)G_*$ use the disk tent estimate at fixed $y$ followed by the product maximal estimate. This bounds the second squared factor by $C A^2$.

These cases prove [(16.4.12)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-2) by [(16.4.13)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-3). Neither the derivative identity of [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different) nor this estimate needs a commutation of an exterior contraction past a boundary multiplier.

<a id="part-exact-division-of-one-in-every-summation-and-return-to-the-algebra"></a>

#### (iv) Summation and return to the algebra

By duality [(16.4.12)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-2) gives simultaneous completions for all negative second coefficients of $T_L^{jl}$ with sum of squared $W_l$ norms at most $C\lambda^{2h}E_{jl}$. Indeed extend the bilinear functional on the tests to their Hilbert sum in $1/W_l$ and represent it using the reciprocal weight. Testing all first indices and every strictly positive second index enforces precisely the equations in [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2). For a fixed $h$, sum over $j$, hence over distinct $l$, and apply [(16.4.5)](#equation-a-summable-energy-bound-for-the-alternating-statement). The resulting Hilbert sum norm is at most

$$
C\sqrt{1+h}\, e^{-c\sqrt h/2}\|F\|_\mu .
$$

 This is summable in $h$, by grouping between consecutive squares for example. The triangle inequality and the first term of [(16.4.11)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at) give [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2). Interchanging both coordinates conjugates the phases of the factors with slopes interchanged. The same proof gives [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) for the transpose, allowing the sign in [(16.2.3)](#equation-a-scalar-reduction-in-every-length-to-a-closed-correction-2).

For clarity about the output, at $1\le Lt\le2,\ r_t=e^{-t}$, apply to $D_L$ the multiplier

$$
M_L(p,q,t)\rho_z(p,q)\,r_t^{p+q}.
$$

 The negative second coefficients are exactly the required ones by the annulus computation of [Lemma 16.3.3(i)](#part-one-test-for-all-the-positive-result), including the radius of the analytic factor $d_L$. The compact annular kernel is bounded in modulus by $C L K_L$, because the extra factor has bounded derivatives in scaled frequency coordinates on this support. Jensen and $K_L*\mu\le C w_L$ give norm in $\mu$ at most $CL\|D_L\|_{2,W_l}$ by [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures). Integration in $t$ cancels $L$. Output bands at sufficiently separated scales are orthogonal under $\mu$ by the narrow positive cone and the strict spectral margin. Changes on $q\ge0$ are analytic polynomials on each band since $p>0$. As in [Lemma 16.2.2(iv)](#part-weighted-disk-moments-with-two-factors-summation) complete only finitely many bands and use the zero completions on the remaining tail of total uniform norm at most one for the fixed smooth data. This gives continuous representatives of the two contributions modulo analytic bivectors, with uniformly bounded second norm. Together with [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3) this proves [(16.2.9)](#equation-a-scalar-reduction-in-every-length-to-the-narrow-cone-estimate) for $h=1$. Subtract the analytic terms inside the correction in [(16.2.1)](#equation-a-scalar-reduction-in-every-length-to-statement-and-notation), using $d^2=0$, to obtain [(16.4.9)](#equation-exact-division-of-one-in-every-length-claim-and-reduction).

Finally for a general algebra row take an individual algebra inverse $J$, which exists by the character description of the bidisk algebra. For $F_a(z,w)=F(az,aw)$, $0<a<1$, let $G_a$ be the exact column just obtained. Then

$$
G=G_a+J(F_a-F)G_a
$$

 solves the original equation and has second norm at most $(1+\|J\|_\infty\|F_a-F\|_\infty)\|G_a\|_\mu$. Choose $a$ close enough to one to bound the parenthesis by two. Only this individual choice uses $J$.

For angular products ($a_i=b_i$) of finite total angular degree $d<N$, [(14.4.7)](angular-interpolation.md#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup) gives a uniform exact inverse on the semigroup curve with density $W_n(1,t)$ as well. Arbitrary positive trigonometric laws from the bounded-budget test need not have any such product structure. The argument gives no uniformity over vanishing amplitudes or general doubling laws, no simultaneous column for a mixture of these laws, and no general scalar right inverse for arbitrary targets beyond the earlier pair case. In particular [(16.4.9)](#equation-exact-division-of-one-in-every-length-claim-and-reduction) alone implies neither the unrestricted approximation estimate nor full inversion.

<a id="section-logarithmic-averages-and-mixed-polynomial-products"></a>

## 16.5. Logarithmic averages and mixed polynomial products

In [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors) the two coordinate averages of each logarithm are constant. The localization in [Proposition 16.5.4](#proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable) and [Lemma 16.5.5](#lemma-summing-the-actual-derivatives-with-variable-conditional-logarithms) removes this assumption in [Proposition 16.5.6](#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without). The factors still have bounded degree, mean one, uniform upper and positive lower bounds and strictly mixed nonconstant frequencies. The dilation ratios must exceed a fixed threshold. The conclusion bounds the weighted second norm of an exact algebra column for each law separately.

<a id="proposition-disk-and-product-estimates-when-the-weight-oscillates-inside-a"></a>

### Proposition 16.5.1. Disk and product estimates when the weight oscillates inside a scale interval

We extend the collar estimates used in [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each) and [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary). This allows many small density changes between successive endpoints in [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different). The weight on the interval need not be pointwise comparable to its average at the lower frequency. We include the weighted arguments to make explicit where uniformity is used.

<a id="part-disk-and-product-estimates-when-the-hypotheses-and-maximal-estimates"></a>

#### (i) Hypotheses and maximal estimates

Let $k\ge2$. Use $W=U v$ with $U,v$ continuous and strictly positive on the torus. Require [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) on $U$ at $k$, and on every one-coordinate slice, uniformly for $a=v,1/v$, require

<a id="equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates"></a>

$$
\langle a\rangle_I\langle a^{-2}\rangle_I^{1/2}\le D
                  \qquad\text{for every arc } I .
\tag{16.5.1}
$$

 Here the averages are Haar averages. In particular all assumptions are preserved by reciprocation. We will only need the region $s_x\le C_0/k$ in each interior variable, called the collar below, with $C_0$ any fixed constant. Weights inside the disk use angles. The constants are independent of the individual extrema of the weights. The same notation is used for one variable with the other angle fixed.

Write $M$ for the uncentered interval maximal operator, $M_q g=(M|g|^q)^{1/q}$ and $M_{\rm rec}$ for the maximal operator on rectangles of arcs in the product. Then

<a id="equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2"></a>

$$
\|M_{6/5}g\|_{2,a}\le C\|g\|_{2,a},
        \qquad \|M_{\rm rec}g\|_{2,a}\le C\|g\|_{2,a}.
\tag{16.5.2}
$$

 In the second inequality use both variables. For the first, [(16.5.1)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates) and Hölder give $M g\le C(M_a |g|^{3/2})^{2/3}$ on nonnegative functions, with $M_a$ formed with averages for $a\,dm$. The measure is doubling since $(|I|/|J|)^{3/2}\le D a(I)/a(J)$ for $I\subset J$, again by Hölder. The measure maximal operator is bounded in every exponent $>1$, by covering by triples of disjoint arcs for the weak first estimate and integrating levels after truncating the input at half the level. Apply this with exponent $2/((3/2)(6/5))>1$. Iteration in the variables proves the other assertion. Also by [(16.5.1)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates) on the reciprocal,

<a id="equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-3"></a>

$$
\langle a^2\rangle_I^{1/2}\le D\langle a\rangle_I,
          \qquad a(E)/a(I)\le D(|E|/|I|)^{1/2}
                                  \quad(E\subset I).
\tag{16.5.3}
$$

<a id="part-disk-and-product-estimates-when-the-area-estimates"></a>

#### (ii) Area estimates

Use $T$ of cases 1 and 3 in [Lemma 16.3.1(ii)](#part-a-weighted-estimate-for-the-actual-one-variable-operators) before any exterior damping. On the collar, also with Hilbert inputs, we have

<a id="equation-disk-and-product-estimates-when-the-weight-area-estimates"></a>

$$
\begin{aligned}
  \sup_{\xi\in I_x,\ s_x\le C_0/k}
        \sqrt{U(\arg x)}\, s_x^i|\partial_x^i T g(x)|
       &\le C M(\sqrt U\, |g|)(\xi),\qquad i=0,1,\\
  \int_{s_x\le C_0/k} W(\arg x)s_x|\partial_x T g|^2dA(x)
       &\le C\|g\|_{2,W}^2 .
 \end{aligned}
\tag{16.5.4}
$$

 Use the cones of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators), allowing any fixed enlargement. In the first line the supremum is over $x$ for given $\xi$. This is exactly the kernel argument for [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators), acting on the slow factor only. The first line has its second norm bound with $v$ by [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2).

We prove the second line. First take $U=1$ and let $\mathcal T g(\theta)$ denote the Hilbert-valued function of $s\in(0,1)$ given by $s^{1/2}\partial_x T g(\sqrt{1-s}\, e^{i\theta})$, restricted to the collar, with $ds$ norm. It is bounded in unweighted second norm by the Parseval argument of [Lemma 16.3.1(ii)](#part-a-weighted-estimate-for-the-actual-one-variable-operators). We use the extension in case 3 there on arbitrary inputs. The angular kernel has operator norm at most $C/d$ and each first angular derivative at most $C/d^2$ at distance $d>0$. Indeed before multiplying by $s^{1/2}$ the absolute bounds are $C_N s^{-2-i}(1+d/s)^{-N}$ for orders $i=0,1$, by differentiating the kernel in case 1 or the scaled smooth symbol in case 3. In case 1 take the power sufficiently large for all fixed orders here. Squaring and integrating against $s\,ds$ gives the assertions.

For completeness the unweighted bound in $q=6/5$ follows as follows. At height $t$ above the first mean of $|g|$, replace $g$ on the maximal dyadic arcs of mean $>t$ by its vector averages there, retaining $g$ elsewhere. The retained function has squared integral at most $2t\|g\|_1$. The differences have integral zero on each selected arc $I$ and summed first norms at most $2\|g\|_1$. Off the tripled arcs the integral of the kernel difference from the arc center is bounded in norm after taking absolute values, by $C\int_{d\ge c|I|}|I|d^{-2}\,dd\le C'$. The tripled arcs have total length at most $3\|g\|_1/t$. The second norm estimate on the retained part now gives weak type one, also trivial below the first mean. This argument can start with bounded $g$ and pass through finite partial sums in second norm. Applying weak type one to $|g|>t$ and the second norm bound to its complement, and integrating the resulting distribution bound against $t^{q-1}dt$, gives the strong $q$ estimate for $1<q<2$.

Put $P=|\mathcal T g|$, using the output Hilbert norm. For every arc $I$

$$
\langle |P-\langle P\rangle_I|\rangle_I
                         \le C\inf_I M_q g,\qquad q=6/5.
$$

 Apply the unweighted $q$ estimate to the part on the tripled arc. For the other part compare the vector outputs to the value at the center of $I$, using the kernel derivative and summing over distance annuli. On an annulus of distance $2^j |I|$ the cost is at most $C2^{-j}\inf_I M g$. Replacing the constant norm by the mean costs at most a factor two.

Let $M_d$ be the dyadic maximal operator. For $t\ge\langle P\rangle_{\mathbb T}$ take the maximal dyadic arcs of mean $>t$. Each has mean $\le2t$, so in an arc meeting $\{M_q g\le\epsilon t\}$ the proportion where $M_d P>4t$ is at most $C\epsilon$ by the unweighted weak first estimate for $M_d$ on the deviation from the mean. Hence [(16.5.3)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-3) gives

$$
v\{M_d P>4t\}
            \le v\{M_qg>\epsilon t\}+C\sqrt\epsilon\,v\{M_d P>t\}.
$$

 Integrate against $t\,dt$ and absorb for fixed small $\epsilon$. The omitted low levels cost at most $C v(\mathbb T)\langle P\rangle_{\mathbb T}^2\le C'\|M_qg\|_{2,v}^2$ by the unweighted $q$ estimate. Absorption is legitimate for the initial bounded data and continuous weights by the unweighted second norm estimate. Equation [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) proves the second line of [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) when $U=1$.

For general $U$ partition into arcs of length comparable to $1/k$. Use the last bound on each arc and a fixed enlargement at the input, since $U$ varies there by a bounded factor. For distances $d\ge c/k$ the Hilbert kernel bound improves to $C_N k(1+kd)^{-N}$ for a prescribed large $N$ by integrating only over the collar. Move $\sqrt U$ to the input by [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) and bound the remaining integral by $C M(\sqrt U\,|g|)$. Equation [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) gives the desired result.

<a id="part-disk-and-product-estimates-when-the-transfer-of-tent-estimates"></a>

#### (iii) Transfer of tent estimates

For a disk point or a product of two disk points $x$ write $R_x$ for its arc or rectangle of arcs in the cone definition. Let $\sigma$ be one of the unweighted tent measures used in [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two)–[Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each), including

$$
s_x|f_x|^2dA,\quad s_x s_y
        (1+|f_x|^2+|f_y|^2+|f_{xy}|^2+|f_x|^2|f_y|^2)dA^2,\quad
      \mathbf1_{s_x\asymp s_y}|f_y|^2dA^2 ,
$$

 for analytic contractions $f$. The disk case with $1$ replacing $|f_x|^2$ is included. Their unweighted mass on $\{x:R_x\subset O\}$ is at most $C|O|$ for measurable $O$, with containment up to null sets, by [§22.1(vi)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-pairing-over-tents) and [Lemma 16.3.1(iii)](#part-a-weighted-estimate-for-the-actual-the-second-factor-after-integration-by-parts)–[Lemma 16.3.1(iv)](#part-a-weighted-estimate-for-the-actual-proof-of). The hypotheses hold also after any fixed enlargement of the comparability interval. We claim

<a id="equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates"></a>

$$
\int_{\{x:R_x\subset O\}} v(\arg x)\,d\sigma(x)\le C v(O).
\tag{16.5.5}
$$

Here is a proof covering both dimensions. Every squared analytic norm in the density is bounded by its average over disks of radius $s_x/16$ in each coordinate, using a tensor for the product of norms. Reverse the integrals. At any resulting point $y$ the original and new depths are comparable in each coordinate, and all the possible original angles and arcs lie in an enlarged rectangle $\widetilde R_y\supset R_y$ of side lengths at most a fixed multiple of those of $R_y$. Use a whole circle when a point is near zero. If any such $R_x\subset O$ occurs, then $\widetilde R_y\subset O^*=\{M_{\rm rec}\mathbf1_O>c\}$ with a fixed $c>0$, using $M$ in one dimension. The radial range of the original points has length at most a constant times the corresponding depth in each variable. Thus after division by the averaging areas their weighted integral costs at most $C\langle v\rangle_{\widetilde R_y}$. The powers of depth compare directly, and a comparable-depth restriction only enlarges its interval by a fixed amount. This bounds the left side by

$$
C\int_{R_y\subset O^*}
                 \inf_{R_y} M_{\rm rec}(v\mathbf1_{O^*})\,d\sigma'(y)
        \le C'\int_{O^*} M_{\rm rec}(v\mathbf1_{O^*})\,dm .
$$

 The measure $\sigma'$ is the same type with any indicated enlargement. The last step is the unweighted tent bound integrated over levels, using $R_y\subset O^*$ also at low levels. In both dimensions Cauchy–Schwarz and [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) with $1/v$ bound the last integral by $C v(O^*)$. By [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) with $v$ this is at most $C'v(O)$. This proves [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates).

Consequently the integral of $|Y|^2W$ against one of these measures on the collar is bounded by the squared $L^2(v)$ norm of the conic maximal function of $\sqrt U\,Y$, up to a fixed constant. Use the level sets of that maximal function in [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates). The maximal estimates are for the slow factor inside the supremum. Moving the full weight inside the supremum is not required.

We need one discrete version in the first variable. For first-coordinate bands $d_L$ of the bounded row as in [Lemma 16.3.3(ii)](#part-one-test-for-all-the-positive-products-on-the-test-side), the measure $|d_L|^2dm$ summed over dyadic $L$, with the arc of length $1/L$ at the angular point, has the same bound [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates). First the unweighted Carleson estimate remains true with

$$
b_L(x)=\sup_{d(x,x')\le C/L}|d_L(x')|
$$

 in place of $|d_L|$. Indeed by smooth reproduction, for $L|I|\ge1$,

$$
\int_I b_L^2dm\le C\int_{I^*}|d_L|^2dm
                          +C_N |I|(L|I|)^{-N}
$$

 with $I^*$ a fixed enlargement. Use the kernel estimate and $\sup |d_L|\le C$. Sum by the unweighted estimate of [Lemma 16.3.3(ii)](#part-one-test-for-all-the-positive-products-on-the-test-side), including its proof for arbitrary open level sets by components. To obtain [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) average the original point over an arc of radius $c/L$, replacing $|d_L|$ there by $b_L$ at the new point. Reverse the integrals as above, with the enlarged arc and the unweighted estimate for $b_L$. This proves the discrete assertion. Arcs differing by fixed constants in length are allowed. For any positive rapidly decreasing arc kernel $K_L^1$ of [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each) it follows that

<a id="equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates-2"></a>

$$
\sum_{L\ge k}\int |d_L|^2 (K_L^1*|g|)^2 W\,dm
                                  \le C\|g\|_{2,W}^2.
\tag{16.5.6}
$$

 Indeed $\sqrt U$ transfers to the input at bounded kernel cost by [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate). At every angle in the corresponding arc the resulting convolution is bounded by the maximal function of $\sqrt U\,|g|$. Apply the discrete [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) to its level sets and use [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2).

<a id="part-disk-and-product-estimates-when-the-consequences-for-a-sum-of-tests"></a>

#### (iv) Consequences for a sum of tests

For the second version (the collar) in [Lemma 16.3.3(ii)](#part-one-test-for-all-the-positive-products-on-the-test-side)–[Lemma 16.3.3(iii)](#part-one-test-for-all-the-positive-one-integration-by-parts-with-a-varying-cutoff-in-the), use only $L\ge k$, any finite selection, and take $W$ as above. Use $\omega=1/W$, $A^2=\sum_L\|h_L\|_{2,\omega}^2$, and keep $s_u,s_w\le C_0/k$ for the product estimates. The following conclusions persist with the same form of constants.

1. [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side) follows by [(16.5.6)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates-2) in the proof of [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each). All product and one-variable conic maximal estimates of that proof use the square root of the slow part of $\omega$ inside the supremum and the measure $v^{-1}$ on the boundary. This follows by [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) or by applying its kernel estimates in succession to $H_*=\sum |H_L|$, then [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2).

2. The restriction of [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2) to the first collar holds. The full sum without the varying cutoff uses [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates). For the error where $Ls_u\le32$, use the first bandwidth $C L$ of $H_L$. At angular displacement $\theta$, smooth reproduction and the fundamental theorem of calculus give

   $$
   |H_L(x-\theta,w)-H_L(x,w)|
             \le C_N L|\theta|(1+L|\theta|)^N
                                          (K_L^1*_x |H_L|)(x,w)
   $$

    for sufficiently large fixed decay order $N$ of $K_L^1$, in angular coordinates. The derivative kernel of $\mathcal K$ kills constants. Integrating this difference against its modulus costs $C L K_L^1*|H_L|$ since $Ls_u\le32$, choosing the power in $\mathcal K$ after $N$. Thus the fixed-radius derivative bound in the proof of [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2) holds by [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) for $U^{-1}$ and [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) for $v^{-1}$. A derivative of the cutoff costs $C L$ times the undifferentiated bound. The dyadic sum against $ds_u/s_u$ in [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each) is unchanged. No weighted translation estimate for $v$ was used.

3. The bracket of [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2), with $G$ from [(16.3.19)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a), has squared integral on the product collar against $s_u s_w\omega\,dA^2$ bounded by $C A^2$. Terms without derivatives of $G$ use the product case of [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates). For $G_{uw}$ use [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) in $w$ on $G_u$, then the restricted [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2). For $G_u(1+|f_w|)$ use [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) at fixed $u$ and [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) for the maximal estimate in $w$, then the same [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2). For $f_u\otimes G_w$ use the derivative of $f_u\otimes G$ minus $f_{uw}\otimes G$ as in [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each). The disk area bound in $w$ and then the disk [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) in $u$ at boundary $w$ control this derivative. The term $G_w$ alone follows with $f_u$ replaced by one.

4. The ratio-cutoff estimate uses the comparable-depth [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) and the product maximal bounds. For a cutoff strip $s_w\asymp s_0\le C_0/k$ use the same estimate for $(G)_u$ as in [Theorem 16.4.3(iii)](#part-exact-division-of-one-in-every-verification-of-the-two-factors-in) by [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) in $w$ and the restricted [(16.3.20)](#equation-one-test-for-all-the-positive-output-one-integration-by-parts-with-a-2). For $(1+|f_u|)G$ use the disk [(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) in $u$ at fixed $w$, and bound the resulting conic maximum by the product one at the angle of $w$. Integration with $ds_w/s_w$ on the strip costs a constant. In these uses $v^{-1}(\arg u,\arg w)$ stays on the boundary angles under the two maximal bounds.

These arguments also prove [(16.4.6)](#equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar) for the present $W$, by using the two successive disk estimates [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates). We have only asserted estimates for collars. To transfer to the original law at all outputs one still needs comparisons at the upper endpoint and bounds for the averaged reciprocal weight at intermediate scales.

<a id="criterion-a-sufficient-criterion-using-two-averages-of-the-logarithm-on"></a>

### Criterion 16.5.2. A sufficient criterion using two averages of the logarithm on each disk

This gives a version of [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary) using the weighted collar estimates in [Proposition 16.5.1](#proposition-disk-and-product-estimates-when-the-weight-oscillates-inside-a). Both the weights and the intervals can depend on a finite upper cutoff. We give a single proof for the within-interval and between-interval terms.

<a id="part-a-sufficient-criterion-using-two-averages-hypotheses"></a>

#### (i) Hypotheses

Fix the full-support doubling probability $\mu$ with strict mixed Fourier margin of [Theorem 15.5.2](fourier-support-and-analytic-square-functions.md#theorem-exact-pair-division-under-an-analytic-square-function-bound), with common constants $D_0,\kappa$. Put $w_B(x)=B^2\mu(B(x,1/B))$. Fix $\eta_0=1,\ \eta_h>0$ for integers $h\ge1$ with

$$
\sum_{h\ge0}\sqrt{1+h}\,\eta_h<\infty .
$$

 For every dyadic $B\ge2$ suppose there are dyadic $k_j$, and continuous strictly positive weights $W_j$, with the following properties, with constants independent of $B$.

<a id="equation-a-sufficient-criterion-using-two-averages-of-hypotheses"></a>

$$
\begin{aligned}
       &2=k_0<k_1<\cdots<k_{n+1}=2B,\qquad B_j=k_{j+1}/2,\\
       &W_j\asymp w_{B_j},\qquad W_j=U_j v_j
          \ \text{satisfies Proposition 16.5.1(i) at }k_j,\quad 0\le j\le n.
 \end{aligned}
\tag{16.5.7}
$$

 In particular [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) is required of $U_j$, and [(16.5.1)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates) on the slices of $v_j$ and $1/v_j$.

Fix $\tau=2^{-12}$, set $a_j=\exp(-\tau/k_{j+1})$, and for $j<l\le n$, $h=l-j$, at a point $(z,w_0)$ of the torus consider

$$
X(w)=\log W_l(z,w)-\log W_j(z,w_0),\qquad
                           d\nu=P_{a_j}(w\bar w_0)\,dm(w).
$$

 Denote by $M^+_\nu X$ the average over the largest half by $\nu$-mass, splitting a level if necessary. Suppose for numbers $0<\Lambda_{jl}\le C\eta_h$, independent of the point,

<a id="equation-a-sufficient-criterion-using-two-averages-of-hypotheses-2"></a>

$$
\boxed{\quad
        \mathbb E_\nu X\le\log\Lambda_{jl}^2+C,\qquad
              M_\nu^+ X\ge\log(\Lambda_{jl}^2/\eta_h^2)-C .
                   \quad}
\tag{16.5.8}
$$

 Require this also interchanging variables. One may make all choices afresh for that orientation. Either orientation may use another sufficiently small fixed $\tau>0$.

Under these hypotheses the conclusion [(16.4.9)](#equation-exact-division-of-one-in-every-length-claim-and-reduction) holds at every fixed $m,\delta$, with a bound depending on these, the common constants and the indicated series. This is a sufficient criterion for exact algebra division of one at the individual law. Nothing in the hypotheses has been deduced here for arbitrary measures.

<a id="part-a-sufficient-criterion-using-two-averages-the-two-uses-of-the-logarithm"></a>

#### (ii) The two uses of the logarithm

For tests analytic in $w$ the first estimate gives

<a id="equation-a-sufficient-criterion-using-two-averages-of-the-two-uses-of-the-logarithm"></a>

$$
\|H(z,a_j w)\|_{2,1/W_j}\le
                          C\Lambda_{jl}\|H\|_{2,1/W_l}.
\tag{16.5.9}
$$

 For bounded analytic contractions in $w$ the second gives

<a id="equation-a-sufficient-criterion-using-two-averages-of-the-two-uses-of-the-logarithm-2"></a>

$$
\Lambda_{jl}^2\int W_j |P(z,a_j w)|^4dm_2
                          \le C\eta_h^2\int W_l |P(z,w)|^2dm_2 .
\tag{16.5.10}
$$

 Only smooth analytic inputs are needed. For [(16.5.9)](#equation-a-sufficient-criterion-using-two-averages-of-the-two-uses-of-the-logarithm) fix $z$, apply the subharmonic estimate for $\log |H|^2$ at $a_jw_0$, subtract $\log W_j(z,w_0)$, and use the first estimate of [(16.5.8)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses-2) and Jensen on the whole probability. This bounds $|H(z,a_jw_0)|^2/W_j(z,w_0)$ by $C\Lambda_{jl}^2$ times the Poisson average of $|H|^2/W_l$. Integrate. For [(16.5.10)](#equation-a-sufficient-criterion-using-two-averages-of-the-two-uses-of-the-logarithm-2) apply Jensen on the upper half of $X$ to $W_l|P|^2$, using that the conditional average of $\log |P|^2$ is at least $2\log |P(z,a_j w_0)|^2$ as in [(16.4.2)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate). Integrate in the same way. A fixed bound on $P$ other than one changes the right side by its square. For $j=l$, set $\Lambda_{jj}=1$ and use both inequalities with no second-coordinate shift and $\eta_0=1$.

<a id="part-a-sufficient-criterion-using-two-averages-energy-estimates-with-the-end-weights"></a>

#### (iii) Energy estimates with the end weights

Let $F$ be an analytic row across the closure, $|F|\le1$. For $j\le l$ define $D_{jl}, E_{jl}$ as in [Lemma 16.4.2(i)](#part-a-summable-energy-bound-for-the-statement) using $c_0=1/64$, a sufficiently large fixed $C_0$, and the weights and scales here. In particular

$$
c_0/k_{j+1}\le s_w\le C_0/k_j,\qquad
                     c_0/k_{l+1}\le s_u\le C_0 s_w .
$$

 Choose the comparable-depth indicator in the energy to include the ratio cutoff derivatives of [Criterion 16.2.1](#criterion-a-scalar-reduction-in-every-length-to-two-narrow-positive). We claim

<a id="equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights"></a>

$$
\sum_{j:\ l=j+h\le n}\Lambda_{jl}^2 E_{jl}
                   \le C(1+h)\eta_h^2\|F\|_\mu^2
                                    \qquad(h\ge0).
\tag{16.5.11}
$$

Write $F=Q_j+A_j$ as in [Lemma 16.4.2(iii)](#part-a-summable-energy-bound-for-the-removing-low-degrees) and put $b_j=\sum_{J<k_j}J\|F_J\|_\mu$. Then $\sum_j(b_j/k_j)^2\le C\|F\|_\mu^2$. As before, [(16.3.13)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-2) holds on the collar for the derivatives of $Q_j$ with bound $C b_j$ in $W_j$, since the passage from $w_J$ to $w_{B_j}$ uses only [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions). By the same estimates as in [Lemma 16.4.2(iii)](#part-a-summable-energy-bound-for-the-removing-low-degrees) both terms of the wedge involving a low derivative have energy at most $C(b_j/k_j)^2$. For the one-variable tent estimate in that argument use [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates)–[(16.5.5)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates) on the first collar. The comparable-depth integral of $|(Q_j)_u|^2$ costs the same by integration in the two depths.

For the remaining terms we record the boundary bound

<a id="equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights-2"></a>

$$
\sum_{j:\ l=j+h\le n}
                    \|A_j(a_l z,a_l w)\|_{2,W_l}^2
                           \le C(1+h)\|F\|_\mu^2 .
\tag{16.5.12}
$$

 On the sum of bands $k_j\le J< k_{l+1}$, [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) compares the shifted norm at $W_l$ with that at $\mu$, since the degree is $O(B_l)$. At $\mu$ there is orthogonality at sufficiently large ratios. On each such band the shift has bounded norm by [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) at $J$ and the smooth extension of the multiplier at $J$. For $J\ge k_{l+1}$, the norm bound gains $C e^{-c J/k_{l+1}}$ by the multiplier proof of [(16.3.14)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-3) at $B_l$. Within this tail use the triangle inequality and Cauchy–Schwarz with the exponential weights. Its squared cost sums over distinct dyadic $k_{l+1}$, and each $J$ occurs in at most $1+h$ of the middle ranges. [(15.5.24)](fourier-support-and-analytic-square-functions.md#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization) gives [(16.5.12)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights-2). This proof requires no spectral restriction on $W_l$.

For the comparable-depth integral of $|(A_j)_u|^2$ use the shift $u=a_j x,\ w=a_j y$. Both original depths are bounded below by a fixed multiple of $1/k_{j+1}$ on the comparable part. Here one may use the indicator $s_w/4\le s_u\le4s_w$ for the original variables, since $\chi_z$ changes only at ratio between $1/2$ and 2. Thus the shifted depths are comparable to the original ones. The upper bounds remain $C/k_j$. For $P=A_j(a_j x,a_j y)$ the integral is bounded by $C\|P\|_{2,W_j}^2$. At fixed $x$ use the disk maximal bound of [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) in $y$ on $P_x$, with available radial range $O(s_x)$, followed by [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2). Then apply the area bound in $x$. Sum using [(16.5.12)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights-2) at $h=0$ and $\Lambda_{jl}\le C\eta_h$.

Finally for the alternating product of the two high derivatives take $u=a_l x,\ w=a_l a_j y$ when $j<l$, and $u=a_l x,\ w=a_l y$ when $j=l$. The depth comparisons in [Lemma 16.4.2(iv)](#part-a-summable-energy-bound-for-the-the-two-high-derivatives) hold. Use [(16.4.6)](#equation-a-summable-energy-bound-for-the-alternating-an-alternating-product-on-a-collar) with [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates), then [(16.5.10)](#equation-a-sufficient-criterion-using-two-averages-of-the-two-uses-of-the-logarithm-2) on $A_j(a_l z,a_l w)$, whose uniform norm is bounded by the low cutoff construction. This part, including the factor $\Lambda_{jl}^2$, costs at most $C\eta_h^2\|A_j(a_l z,a_l w)\|_{2,W_l}^2$. Now [(16.5.12)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights-2) proves [(16.5.11)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights).

<a id="part-a-sufficient-criterion-using-two-averages-moment-tests-and-output"></a>

#### (iv) Moment tests and output

Prove [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) for $2\le L\le B$, using $k_l\le L\le B_l$ for the interval of each output. Split [(16.4.11)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at), indexing the first term $\psi_l$ by $j=l$. For $j<l$ use [(16.5.9)](#equation-a-sufficient-criterion-using-two-averages-of-the-two-uses-of-the-logarithm) in the rescaling in [Theorem 16.4.3(ii)](#part-exact-division-of-one-in-every-second-depths-and-a-test-at-a-smaller-radius) with $r=a_j$. For $j=l$ take $r=1$. In both cases the source lies in $D_{jl}$, including where a derivative hits a cutoff. In the case $j=l$, use $s_u\ge16/L,\ s_w\ge s_u/2$ and $L\le k_{l+1}/2$ to see both lower bounds. The case $k_0=2,\ \psi_0=1$ again fits this description.

The pairing is exactly [(16.4.14)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-4). Apply [Proposition 16.5.1(iv)](#part-disk-and-product-estimates-when-the-consequences-for-a-sum-of-tests) to the rescaled tests, in weight $1/W_j$, on the enlarged collar at $k_j$. These estimates apply since $L\ge k_j$ and the rescaled second frequencies of the tests remain strictly positive before division by the second variable. Each of the Cauchy–Schwarz first factors in [Theorem 16.4.3(iii)](#part-exact-division-of-one-in-every-verification-of-the-two-factors-in) is bounded by $C\sqrt{E_{jl}}$, retaining the wedge for the main and strip terms. A differentiated second cutoff uses at most two strips, including the possible smaller one at $1/k_{j+1}$. Thus the bilinear bound [(16.4.12)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-2) holds with $\Lambda_{jl}$ in place of $\lambda^h$, also for $h=0$. By Hilbert sum duality and [(16.5.11)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights) the norm cost of the completions at fixed $h$ is at most $C\sqrt{1+h}\,\eta_h$. Sum over $h$.

For the output multiplier of [Theorem 16.4.3(iv)](#part-exact-division-of-one-in-every-summation-and-return-to-the-algebra) the norm bound $C L$ from $W_l$ to $\mu$ still holds, even though $W_l$ may differ greatly from $w_L$ at intermediate scales. Indeed the kernel after division by $L$ is bounded by $C K_L$. Move $\sqrt{U_l}$ to the input using [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) at $k_l\le L$. The remaining integral is bounded by a rectangle maximal function, of bounded norm with $v_l$ by [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2). This proves the estimate first with output weight $W_l$. Now the output is a trigonometric polynomial of absolute degrees $O(L)$, hence $O(B_l)$, so [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) and [(16.5.7)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses) pass the estimate to $\mu$. The same proof applies to the transpose.

Complete the bands only through $B$, taking $B$ large enough for the budget of one on the remaining tail for these smooth data, using [Lemma 16.2.2(iv)](#part-weighted-disk-moments-with-two-factors-summation). The rest of [Theorem 16.4.3(iv)](#part-exact-division-of-one-in-every-summation-and-return-to-the-algebra) applies including the return to general algebra rows. This proves the criterion with no requirement of convergence or consistency of the intermediate weights as $B$ varies. In applications it is important that the profile $(\eta_h)$ and the constants work for every upper cutoff. The mixed products of [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors) can have individual logarithmic oscillations approaching zero.

<a id="proposition-exact-division-for-products-with-arbitrarily-small-factors"></a>

### Proposition 16.5.3. Exact division for products with arbitrarily small factors

Application of [Criterion 16.5.2](#criterion-a-sufficient-criterion-using-two-averages-of-the-logarithm-on). No positive lower bound on the oscillation of any factor is required. We do keep a uniform lower bound on its value.

<a id="part-exact-division-for-products-with-arbitrarily-statement"></a>

#### (i) Statement

Fix a positive integer $D$ and $0<d_0<1$. Take real trigonometric polynomials $r_i$ of absolute degrees at most $D$ in each variable, satisfying

<a id="equation-exact-division-for-products-with-arbitrarily-small-statement"></a>

$$
\begin{aligned}
   &d_0\le r_i\le d_0^{-1},\quad \int r_i\,dm_2=1,\quad
       \widehat r_i(p,q)=0\text{ off }\{(0,0)\}\cup\{pq<0\},\\
   &\int\log r_i(z,w)\,dm(w)=
            \int\log r_i(z,w)\,dm(z)=\gamma_i
                               \quad\text{on the respective circles}.
 \end{aligned}
\tag{16.5.13}
$$

 Thus both coordinate averages of the logarithm are constant. Let $M_1\ge16,\ M_{i+1}/M_i\ge R$, positive integers, with $R$ sufficiently large in terms of $D,d_0$. Use the probability

<a id="equation-exact-division-for-products-with-arbitrarily-small-statement-2"></a>

$$
d\mu=\prod_i r_i(z^{M_i},w^{M_i})\,dm_2
\tag{16.5.14}
$$

 for any finite list, or its weak limit for an infinite list. Then for each fixed $m,\delta$ the conclusion [(16.4.9)](#equation-exact-division-of-one-in-every-length-claim-and-reduction) holds with bound $C(m,\delta,D,d_0)$. Every row uses the gap on the whole closed bidisk. In particular one can take

$$
r_i(z,w)=p_i(\bar z^{a_i}w^{b_i}),
$$

 where $p_i$ are positive trigonometric polynomials of mean one, under the value and degree bounds of [(16.5.13)](#equation-exact-division-for-products-with-arbitrarily-small-statement) and with positive integer slopes. This includes the products of [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed) with any $0\le\alpha_i\le\alpha_*<1$, phases as there, and no restriction on $\sum_i \alpha_i^2$. Vanishing amplitudes are allowed.

All subproducts are probabilities with the uniform strict mixed margin by domination of earlier frequencies by the last one used. Coefficients stabilize, giving the weak limit by approximation. The proof of [(16.4.1)](#equation-fourth-moments-after-smoothing-across-many-factors-measures) works unchanged. In particular for any dyadic $B'\ge1$,

<a id="equation-exact-division-for-products-with-arbitrarily-small-statement-3"></a>

$$
w_{B'}\asymp \prod_{M_i<2B'}r_i(z^{M_i},w^{M_i}),
\tag{16.5.15}
$$

 since only boundedly many factors change at fixed multiples of $B'$. This gives a uniform doubling bound and full support. The comparison [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) at $K$ holds for any product of factors with $M_i\le K$ by the log derivative bound $C M_i$ and geometric separation as in [(15.4.18)](fourier-support-and-analytic-square-functions.md#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors).

<a id="part-exact-division-for-products-with-arbitrarily-choice-of-intervals-and-the-slice-bounds"></a>

#### (ii) Choice of intervals and the slice bounds

Put $e_i=\|r_i-1\|_{2,dm_2}$. By finite degree $\|r_i-1\|_{C^a}\le C_a e_i$ for each fixed derivative order $a$, and the same holds for $\log r_i$ by the value bounds. Entropy and variance satisfy, uniformly,

<a id="equation-exact-division-for-products-with-arbitrarily-small-choice-of-intervals-and-the-slice"></a>

$$
c e_i^2\le-\gamma_i\le C e_i^2,\qquad
    c e_i^2\le \int|\log r_i(z,w)-\gamma_i|^2dm(w)\le C e_i^2 .
\tag{16.5.16}
$$

 Indeed $x-1-\log x\asymp (x-1)^2$ on the allowed interval. Use the global and then the slice mean of $r_i$, both equal to one by the spectrum. The log slice mean is constant by [(16.5.13)](#equation-exact-division-for-products-with-arbitrarily-small-statement). Thus the slice variance of $r_i$ is comparable to $e_i^2$. Variances of $r_i$ and its logarithm are comparable by integrating squared differences at two independent points, since the logarithm is bi-Lipschitz there. The other orientation has the identical bounds.

Fix the upper cutoff $B$ in [Criterion 16.5.2](#criterion-a-sufficient-criterion-using-two-averages-of-the-logarithm-on) and retain the finite list $M_i<2B$. Group successive indices starting with the first into blocks $0,\ldots,n$, closing a block at the first time its sum of $e_i^2$ reaches one, and allowing the last block to have sum less than one. Do not append an empty block when the last is complete. If the list is empty take one empty block. Use $k_0=2,\ k_{n+1}=2B$, and for each later nonempty block $j\ge1$ set $k_j$ to the largest dyadic integer at most its first $M_i$. These integers are strictly increasing. Let $U_j$ be the product before block $j$, and $v_j$ the product in the block, in the scaled variables of [(16.5.14)](#equation-exact-division-for-products-with-arbitrarily-small-statement-2). Then $W_j=U_j v_j$ is exactly the product for $M_i<k_{j+1}$. This follows from the lower frequency ratio, also at the first index of a new block. Thus by [(16.5.15)](#equation-exact-division-for-products-with-arbitrarily-small-statement-3) we have $W_j\asymp w_{B_j}$ for $B_j=k_{j+1}/2$, and $U_j$ satisfies [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) at $k_j$.

To see [(16.5.1)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates), fix either variable, let $I$ be an arc of normalized length $t$ in the other, and split the block at $M_i\le 1/t$. The earlier part $v_{\rm low}$ varies on $I$ by a bounded factor by the log derivative estimate. For $s\in\{1,-1,2,-2\}$ we have

$$
r_i^s\le \exp(C e_i^2) q_{i,s},
$$

 where $q_{i,s}$ is a positive trigonometric polynomial with the same degree and spectrum restrictions and coordinate means one. For $e_i$ sufficiently small take $q_{i,s}=1+s(r_i-1)$, using the uniform Taylor bound and the uniform lower bound $1/2$ for this linear polynomial in $r_i$. Otherwise take $q_{i,s}=1$ and increase $C$. The product of the exponentials over the block costs a constant because the sum of $e_i^2$ is at most $1+\sup_i e_i^2$.

The remaining product of $q_{i,s}$ in the varying coordinate, with scales $M_i>1/t$, is a nonnegative probability density with no nonzero frequency below $1/(2t)$ in modulus. Its average on $I$ is at most a uniform constant. Indeed for small $t$ use a centered Fejér probability kernel of order $\lfloor1/(4t)\rfloor$, bounded below by $c/t$ there and having integral one against the product. For $t$ bounded away from zero use just the probability property. It follows that

$$
\langle v_j^s\rangle_I\le C v_{\rm low}(x)^s
                                           \qquad(x\in I).
$$

 This proves [(16.5.1)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates) for both signs and each coordinate, hence [(16.5.7)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses).

<a id="part-exact-division-for-products-with-arbitrarily-half-of-the-local-logarithm"></a>

#### (iii) Half of the local logarithm

Fix $j<l$, set $h=l-j$, and take the factors of blocks $j+1,\ldots,l$ as the index set $\mathcal I$. Then

$$
h-1\le S:=\sum_{\mathcal I}e_i^2\le C h,\qquad
                \log\Lambda_{jl}^2=\sum_{\mathcal I}\gamma_i .
$$

 In particular $\Lambda_{jl}\le C e^{-c h}$. For the notation of [(16.5.8)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses-2), put $K=k_{j+1}$, $r=e^{-\tau/K}$, fix $z,w_0$, and take the probability $d\nu=P_r(w\bar w_0)\,dm(w)$. Write

$$
\begin{aligned}
   X-\log\Lambda_{jl}^2&=Y+Z,\\
   Y(w)&=\log W_j(z,w)-\log W_j(z,w_0),\\
   Z(w)&=\sum_{\mathcal I} Z_i(w)
       =\sum_{\mathcal I}(\log r_i(z^{M_i},w^{M_i})-\gamma_i).
 \end{aligned}
$$

 We have $\mathbb E_\nu |Y|\le C$ by [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) on $W_j$ at $K$, integrating $C+C\log(1+K|\arg(w/w_0)|)$ as in [Lemma 16.4.1(ii)](#part-fourth-moments-after-smoothing-across-many-fourth-power-estimate). Each $Z_i$ has mean zero for Haar, and the Fourier coefficients at $v M_i,\ v\ne0$ are bounded by $C_N e_i(1+|v|)^{-N}$ for any fixed $N$, uniformly in the other angle. There are no other coefficients. Thus

<a id="equation-exact-division-for-products-with-arbitrarily-small-half-of-the-local-logarithm"></a>

$$
|\mathbb E_\nu Z|\le C,\qquad
       \mathbb E_\nu Z^2\ge c S-C,\qquad
       \mathbb E_\nu Z^4\le C(1+S)^2 .
\tag{16.5.17}
$$

Here are details of the moment checks. The Poisson means of the nonzero modes of $Z_i$ and $Z_i^2$ cost at most their absolute coefficient sums times $e^{-\tau M_i/K}$. These costs sum to a constant, since the first frequency in $\mathcal I$ is at least $K$. Thus [(16.5.16)](#equation-exact-division-for-products-with-arbitrarily-small-choice-of-intervals-and-the-slice) gives the required diagonal variance. For $i<i'$, truncate $Z_i$ at $|v|<M_{i'}/(2M_i)$, obtaining

$$
|\mathbb E_\nu Z_i Z_{i'}|
            \le C e_i e_{i'} \big((M_i/M_{i'})^2+
                                      e^{-\tau M_{i'}/(2K)}\big).
$$

 The exponential sums to a constant over the pairs due to separation. The first terms sum to $C S\sum_{b\ge1}R^{-2b}$ by Cauchy–Schwarz, which after counting both orders can be absorbed in half the uniform diagonal lower bound by choosing $R$ large. This proves the first two estimates.

For a fixed harmonic $v\ne0$, let $|c_i|\le e_i$. In the fourth power of the modulus of $\sum c_i w^{vM_i}$ the terms with two opposite pairs contribute at most $2S^2$. With just one opposite pair use at most $C S$ for the pair and the summable exponential bound for the two distinct remaining frequencies, with coefficients bounded. With no opposite pair the magnitude is at least $|v|M_{i'}/2$ for largest index $i'$ if $R\ge8$. The number of choices with largest index in position $p$ in the ordered list of factors is at most $C p^3$, so this cost is bounded too. The fourth norm is at most $C(1+S)^{1/2}$ independently of $v$. Sum the coefficient majorants over harmonics by Minkowski to prove [(16.5.17)](#equation-exact-division-for-products-with-arbitrarily-small-half-of-the-local-logarithm).

As in [(16.4.3)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate-2), Hölder and [(16.5.17)](#equation-exact-division-for-products-with-arbitrarily-small-half-of-the-local-logarithm) imply $\mathbb E_\nu |Z|\ge c\sqrt h-C$, and hence $M_\nu^+ Z\ge c'\sqrt h-C'$ by the median argument of [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed). On any half of the probability the mean of $|Y|$ is bounded by $2\mathbb E_\nu |Y|$. Taking the upper half of $Z$ as a candidate half for $X$ gives

$$
\mathbb E_\nu X\le\log\Lambda_{jl}^2+C,\qquad
    M^+_\nu X\ge\log\Lambda_{jl}^2+c'\sqrt h-C' .
$$

 This proves [(16.5.8)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses-2) with $\eta_h=e^{-c''\sqrt h}$ for $c''>0$ sufficiently small. The same proof applies in the other variable. All estimates hold uniformly in the cutoff, so [Criterion 16.5.2](#criterion-a-sufficient-criterion-using-two-averages-of-the-logarithm-on) proves [(16.4.9)](#equation-exact-division-of-one-in-every-length-claim-and-reduction) for [(16.5.14)](#equation-exact-division-for-products-with-arbitrarily-small-statement-2), including the infinite case. This step uses the original limit law in [(16.5.15)](#equation-exact-division-for-products-with-arbitrarily-small-statement-3) and [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions), and never takes weak limits against varying columns.

<a id="part-exact-division-for-products-with-arbitrarily-scope-of-the-extension"></a>

#### (iv) Scope of the extension

For example, take one-angle $p_i=1+\varepsilon_i\cos\theta$ with $\varepsilon_i=(i+1)^{-1/2}$. The block sums are bounded, but the maximum of a block product at angle zero grows without bound as its starting index tends to infinity. Indeed $\sum_{\rm block}\varepsilon_i^2\ge2$ on each complete block and $\sup_{\rm block}\varepsilon_i\to0$, so the sums of $\log(1+\varepsilon_i)$ diverge along such blocks. A pointwise bound comparing the end weight to the start weight of every block would be false here. The interval estimates of [Proposition 16.5.1](#proposition-disk-and-product-estimates-when-the-weight-oscillates-inside-a) handle this possibility. The angular semigroup consequence of [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary) for finite products of total angular degree less than the curve parameter still holds.

The constant log mean in [(16.5.13)](#equation-exact-division-for-products-with-arbitrarily-small-statement) does not follow just from mixed spectrum and upper and lower bounds. With $r=1+b(\cos(\theta_w-\theta_z)+\cos(\theta_w-2\theta_z))$ for $0<b<1/2$, at $\theta_z=\pi$ the slice equals one, whereas at $\theta_z=0$ strict Jensen makes the log average negative. In [(16.5.8)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses-2) such changes can repeat across arbitrarily many blocks. No unrestricted approximation estimate is asserted.

<a id="proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable"></a>

### Proposition 16.5.4. Conditional logarithms and an alternating estimate with one shallow variable

We give an extension of [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different) to the case of varying logarithmic means. The first depth will be restricted to a collar. The second can range over the entire disk. We work with finite prefixes throughout.

<a id="part-conditional-logarithms-and-an-alternating-estimate-products-and-notation"></a>

#### (i) Products and notation

Take the factors of [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors) satisfying just the **first** line of [(16.5.13)](#equation-exact-division-for-products-with-arbitrarily-small-statement), with the same degree and value bounds, and the frequencies of [(16.5.14)](#equation-exact-division-for-products-with-arbitrarily-small-statement-2) with a sufficiently large fixed lower ratio in terms of those bounds. In particular both one-variable means are one. Use all factors with $M_i<K$ for a finite $K\ge2$, allowing an empty product. Write

$$
\begin{aligned}
   W(z,w)&=\prod_{M_i<K} r_i(z^{M_i},w^{M_i}) \quad (|z|=|w|=1),\\
   g_i(z)&=-\int\log r_i(z^{M_i},w^{M_i})\,dm(w)\ge0,\\
   S(z,s)&=\sum_{M_i s\ge1}g_i(z),\qquad
        S_i(z)=\sum_{p\ge i}g_p(z),\qquad
        \widetilde g_i(z)=g_i(z)+M_i/K .
 \end{aligned}
$$

 All sums use only this prefix. Here $s=1-|w|^2$ for an interior point. Let $B(z,w)$ be the outer function in $w$ with squared boundary modulus $W(z,\cdot)$, positive at zero, and put

$$
V(z,w)=|B(z,w)|^2=\exp(\mathcal P_w\log W(z,\cdot)).
$$

 The Poisson integral $\mathcal P_w$ uses probability on the second circle. This $V$ is a scalar weight, distinct from the triple form $V_F$. First arguments always use directions when a weight is applied in the first disk.

Denote $e_i=\|r_i-1\|_{2,dm_2}$. At a fixed $z$, put $d_i(z)^2=\int|r_i(z^{M_i},w)-1|^2dm(w)$. By the variance argument of [Proposition 16.5.3(ii)](#part-exact-division-for-products-with-arbitrarily-choice-of-intervals-and-the-slice-bounds) with the conditional mean,

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation"></a>

$$
g_i(z)\asymp d_i(z)^2,\qquad
      \int g_i\,dm\asymp e_i^2,\qquad
      0\le g_i(z)\le C e_i^2 .
\tag{16.5.18}
$$

 The conditional variance of the log is comparable to $g_i(z)$. At fixed $z$ the nonzero log coefficients in $w$, at $v M_i$, are at most $C_N \sqrt{g_i(z)}(1+|v|)^{-N}$ in modulus. Indeed before scaling the circle, the finite-degree slice difference from one has every fixed derivative bounded by $C_N d_i(z)$. The value bounds give the same control of the log. This also treats slices where $g_i=0$.

For $w$ with angle $w_0$ and depth $s$, one has

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2"></a>

$$
\begin{aligned}
       V(z,w)&\asymp e^{-S(z,s)}
                    \prod_{M_i s<1} r_i(z^{M_i},w_0^{M_i}),\\
       s\,|\partial_w\log B(z,w)|^2
              &\le C\sum_i g_i(z) M_i e^{-c M_i s}.
 \end{aligned}
\tag{16.5.19}
$$

 For the first estimate the log error of a low factor is at most $C M_i s$ by the absolutely summable differentiated series and $1-|w|\le s$. Above the threshold the error from the mean is $C e^{-c M_i s}$. Sum by separation, with arbitrary choice of angle at zero. For the second, the analytic log of $B$ uses the positive Fourier coefficients of $\log W$ and half the constant. Each differentiated series costs $C \sqrt{g_i(z)}M_i e^{-c M_i s}$, including at small radii by $M_i\ge16$. Apply Cauchy–Schwarz and $\sum_i s M_i e^{-c M_i s}\le C$.

In the first angle $W,V(\cdot,w),\widetilde g_i$ each satisfy [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) at $K$ uniformly. For $V$ take the Poisson average of the log comparison for $W$. For $\widetilde g_i$ use $|g_i'|\le C M_i$ in the first angle and its added positive term. Also

$$
|S(z,s)-S(z',s)|+|S_i(z)-S_i(z')|
                      \le C(1+\log(1+K\,\mathrm{dist}(z,z'))) .
$$

 Sum first derivatives on the lower frequencies and bounded differences above the inverse distance. Consequently any fixed product of a bounded number of these moderate weights and factors such as $\exp(\pm c S),\ (1+S)^p,\ \exp(c\sqrt{1+S_i})$, with fixed parameters, is moderate at $K$ in that angle. This assertion does not concern the second angle.

<a id="part-conditional-logarithms-and-an-alternating-estimate-the-pointwise-fourth-moment"></a>

#### (ii) The pointwise fourth moment

Uniformly over $z$ and interior $w$, for every analytic Hilbert column $P$ in the second variable with uniform norm at most one, smooth across the closed disk,

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-the-pointwise-fourth-moment"></a>

$$
V(z,w)|P(w)|^4\le C e^{-c_*\sqrt{S(z,s)}}
                           \mathcal P_w(W(z,\cdot)|P|^2).
\tag{16.5.20}
$$

 To see this write the boundary log minus $\log V(z,w)$ as the sum of the low-frequency fluctuations and the centered high-frequency log series, up to a bounded additive term by [(16.5.19)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2). The low log product obeys [(16.3.1)](#equation-a-weighted-estimate-for-the-actual-triple-the-estimate) at scale $1/s$, with harmless adjustment at small scales. Thus the Poisson mean absolute difference from its value at $w_0$ is bounded as in [Lemma 16.4.1(ii)](#part-fourth-moments-after-smoothing-across-many-fourth-power-estimate). For the centered high series $Z$, subtracting the individual Haar means, the proof of [(16.5.17)](#equation-exact-division-for-products-with-arbitrarily-small-half-of-the-local-logarithm) gives

$$
|\mathbb E Z|\le C,\qquad
       \mathbb E Z^2\ge c S-C,\qquad
       \mathbb E Z^4\le C(1+S)^2
$$

 under the Poisson probability at $w$. In detail the first high frequency is at least $1/s$, and Poisson means of nonzero frequencies $a$ have modulus $\le e^{-s|a|/2}$. The diagonal Haar variances are at least $c g_i(z)$, and cross terms from the lower harmonic tails cost at most $C\sum_{i<i'}\sqrt{g_i g_{i'}}(M_i/M_{i'})^2\le C S\sum_{b\ge1} R^{-2b}$, absorbed by the fixed lower ratio $R$. The other cross terms have summable exponential bounds. For each harmonic the fourth moment counts two canceled pairs at cost $C S^2$, one at cost $C S$, and no pair at bounded cost, exactly as in [Proposition 16.5.3(iii)](#part-exact-division-for-products-with-arbitrarily-half-of-the-local-logarithm) with $e_i$ replaced by $\sqrt{g_i(z)}$. The uniform coefficient decay then gives the displayed bounds.

Hölder and the median calculation of [Lemma 16.4.1](#lemma-fourth-moments-after-smoothing-across-many-factors-of-a-mixed) imply that the upper-half mean of the boundary log exceeds $\log V(z,w)$ by at least $c_*\sqrt S-C$ after decreasing the constant. Indeed the mean absolute low error is bounded on this half as well as on the whole probability. Use conditional Jensen with $\log |P|^2$ as in [(16.4.2)](#equation-fourth-moments-after-smoothing-across-many-factors-fourth-power-estimate) to obtain [(16.5.20)](#equation-conditional-logarithms-and-an-alternating-estimate-with-the-pointwise-fourth-moment). A fixed larger uniform bound on $P$ only changes the constant.

<a id="part-conditional-logarithms-and-an-alternating-estimate-a-weighted-analytic-derivative"></a>

#### (iii) A weighted analytic derivative

Fix $0<\epsilon<c_*/4$ and put $R(v)=\exp(\epsilon\sqrt{1+v})$ for $v\ge0$, now using $R$ for a function, independently of the preceding frequency ratio. At fixed $z$ use the following positive functional on nonnegative disk functions $Y$, including their boundary values:

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative"></a>

$$
\begin{aligned}
  {\cal J}_z(Y)={}&\int_{\mathbb T} W(z,w)Y(w)\,dm(w)\\
  &+\sum_i\widetilde g_i R(S_i)
           \int_{\mathbb T} V(z,\rho_i w) Y(\rho_i w)dm(w)\\
  &+\int_{\mathbb D}V(z,w)R(S(z,s))
           \left(\sum_i \widetilde g_i M_i e^{-c M_i s}\right)Y(w)dA(w),
                     \qquad \rho_i^2=1-1/(2M_i).
 \end{aligned}
\tag{16.5.21}
$$

 Use the exponent $c$ of [(16.5.19)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2) or a smaller positive one. For analytic columns $H$ smooth up to the boundary,

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-2"></a>

$$
\int s R(S)V |H'|^2dA\le C{\cal J}_z(|H|^2).
\tag{16.5.22}
$$

 For analytic $P$ uniformly bounded by one we also have

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-3"></a>

$$
{\cal J}_z(|P|^4)\le C\int W|P|^2dm .
\tag{16.5.23}
$$

For [(16.5.22)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-2) subtract $(\partial_w\log B)BH$ from $(BH)'$. The subtracted term is handled by [(16.5.19)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2). The increasing step function $R(S(z,s))$ has initial value $R(0)$ and jump at $s=1/M_i$ at most $C g_i R(S_i)$. For any analytic $J$ the integral of $s|J'|^2$ over $s\ge1/M_i$ is bounded by $C\int |J(\rho_i w)|^2 dm(w)$, by changing radius by $\rho_i$, using comparability of depths there and the ordinary disk area estimate. Apply this to $BH$ for each jump and use the full disk estimate for the initial term.

For [(16.5.23)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-3) use [(16.5.20)](#equation-conditional-logarithms-and-an-alternating-estimate-with-the-pointwise-fourth-moment) and integrate the angular Poisson averages. At $\rho_i$ the difference of $S$ from $S_i$ is bounded, since at most one factor changes. In the continuous term,

$$
|S(z,s)-S_i(z)|\le C(1+|\log(M_i s)|)
$$

 by the lower frequency ratio. Hence the averaged cost of each index, excluding $\widetilde g_i$, is at most

$$
C e^{-c'\sqrt{S_i}}\int_0^\infty
                    e^{-c x}\exp(C\sqrt{1+|\log x|})\,dx
        \le C' e^{-c'\sqrt{S_i}}
$$

 with $c'>0$, by substituting $x=M_i s$ and taking $\epsilon$ as above. Finally $\sum_i g_i e^{-c'\sqrt{S_i}}\le\int_0^\infty e^{-c'\sqrt v}dv$ by the tail partial sums, and $\sum_i M_i/K\le C$. The boundary term uses $|P|\le1$, proving [(16.5.23)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-3).

We record two simpler bounds. For each fixed $p>1$,

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-4"></a>

$$
\begin{aligned}
    \int_0^1 \sup_{\arg w} \frac{s|\partial_w\log B|^2}
                                        {(1+S(z,s))^p}\,ds&\le C_p,\\
    \int_{\mathbb D}s V e^{-\sigma S}|H'|^2dA
            &\le C_\sigma\int W|H|^2dm,\qquad \sigma>0 .
 \end{aligned}
\tag{16.5.24}
$$

 For the first apply [(16.5.19)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2), comparing $(1+S)^{-p}$ with $C(1+S_i)^{-p}(1+|\log(M_i s)|)^p$ and summing as for [(16.5.23)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-3). For the second use the product rule for $BH$ and the first bound with $p=2$, since $e^{-\sigma S}\le C_\sigma(1+S)^{-2}$ and $\int|BH|^2$ on each circle is bounded by its boundary mean.

<a id="part-conditional-logarithms-and-an-alternating-estimate-the-alternating-product"></a>

#### (iv) The alternating product

Let $P(u,w)$ be an analytic row of norm at most one across the closed bidisk, meaning that it extends across and the bound is required on the closure. For fixed $C_0$ we obtain

<a id="equation-conditional-logarithms-and-an-alternating-estimate-with-the-alternating-product"></a>

$$
\boxed{\quad
 \int_{s_u\le C_0/K} s_u s_w\, V(z,w)R(S(z,s_w))
                         |P_u\wedge P_w|^2dA^2
                 \le C\int_{\mathbb T^2} W |P|^2dm_2,
                   \qquad z=u/|u| .\quad}
\tag{16.5.25}
$$

 For a larger fixed uniform bound on $P$, adjust the constant by its square. Use the identity from [Lemma 16.4.2](#lemma-a-summable-energy-bound-for-the-alternating-derivatives-at-different),

$$
2P_u\wedge P_w=\partial_u(P\wedge P_w)
                                          -\partial_w(P\wedge P_u).
$$

 For the first derivative apply [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) case 3 on the first collar at fixed $w$, since $V R(S)$ is moderate at $K$ in $z$. On the resulting first boundary use $|P\wedge P_w|^2\le\tfrac12|(P\otimes P)_w|^2$. Then [(16.5.22)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-2) and [(16.5.23)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-3) in the second variable give the claimed bound.

For the second derivative first apply [(16.5.22)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-2) at fixed $u$ to $H=P\wedge P_u$ in $w$. In each term of [(16.5.21)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative), keeping the second argument fixed, the weight is moderate at $K$ in the first angle with uniform constants. This uses the added $M_i/K$ for the factors $\widetilde g_i$, and remains true for the sum in the last term by positivity. Bound $|P\wedge P_u|^2\le\tfrac12|(P\otimes P)_u|^2$, then apply [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) case 3 on the first collar. By Fubini the result is bounded by $C\int {\cal J}_z(|P(z,\cdot)|^4)dm(z)$. Equation [(16.5.23)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-3) proves [(16.5.25)](#equation-conditional-logarithms-and-an-alternating-estimate-with-the-alternating-product). This order of the disk inequalities avoids restriction of a first-angle area estimate to level sets of $S$ with irregular edges.

In particular the same left side with $R(S)$ replaced by $(1+S)^p\mathbf1_{S\ge b}$, $b\ge0$, gains a factor $C_p e^{-c\sqrt b}$ on the right. For summing over first collars the norm on the right has to concern a suitable high part of $F$. Repeating [(16.5.25)](#equation-conditional-logarithms-and-an-alternating-estimate-with-the-alternating-product) on the whole row would allow an unbounded sum. Localization of the remaining low derivative terms and the resulting division bound are treated in [Lemma 16.5.5](#lemma-summing-the-actual-derivatives-with-variable-conditional-logarithms) and [Proposition 16.5.6](#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without).

<a id="lemma-summing-the-actual-derivatives-with-variable-conditional-logarithms"></a>

### Lemma 16.5.5. Summing the actual derivatives with variable conditional logarithms

We keep the setting of [Proposition 16.5.4](#proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable). This argument supplies a uniform energy estimate on every finite range of scales. One component controls the terms where the slice logarithm changes little for many consecutive factors.

<a id="part-summing-the-actual-derivatives-with-variable-blocks-prefixes-and-the-target"></a>

#### (i) Blocks, prefixes and the target

Use the full law $\mu$ of [(16.5.14)](#equation-exact-division-for-products-with-arbitrarily-small-statement-2), allowing the infinite product, under the degree, value and mixed-spectrum bounds of the first line of [(16.5.13)](#equation-exact-division-for-products-with-arbitrarily-small-statement), with sufficiently large fixed lower ratio. The constant-log condition is omitted throughout. Apply [Proposition 16.5.3(ii)](#part-exact-division-for-products-with-arbitrarily-choice-of-intervals-and-the-slice-bounds) up to a finite dyadic cutoff $B$ with its blocks $0,\ldots,n$, $k_0=2,\ k_{n+1}=2B$, and $B_t=k_{t+1}/2$. Nothing in [(16.5.15)](#equation-exact-division-for-products-with-arbitrarily-small-statement-3) or the proof of [(16.5.7)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses) there uses the constant-log condition. Use $W_t$ for the end weight through block $t$, thus $W_t\asymp w_{B_t}$, and $W_{-1}=1$. Write

$$
B^{<t}(z,w),\quad V^{<t}(z,w),\quad S^{<t}(z,s)
$$

 for [Proposition 16.5.4](#proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable)'s outer, squared modulus and tail sum at $K=k_t$, so the boundary weight is $W_{t-1}$. Superscript $\le a$ means $<a+1$. On the second boundary $z$ is still the first angle. Throughout $s_x=1-|x|^2$.

Fix $0<c_0<1<C_0$ and $p>1$. We use $z=u/|u|$ and the regions

$$
D_t=\{c_0/k_{t+1}\le s_u\le C_0/k_t,\quad
                                      s_w\ge c_0/k_t\}.
$$

 For every row $F$ analytic across the closed bidisk, of norm at most one there on the closure, the assertion is

<a id="equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target"></a>

$$
\boxed{\quad\sum_{t=0}^n\int_{D_t}
    s_u s_w V^{<t}(z,w)(1+S^{<t}(z,s_w))^p |F_u\wedge F_w|^2dA^2
                   \le C\|F\|_\mu^2 .\quad}
\tag{16.5.26}
$$

 All constants are uniform in $B$. For second depths $\le C_0/k_t$, with $s_u\le2s_w$, a separate estimate using $W_t$ on the boundary angles holds:

<a id="equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target-2"></a>

$$
\sum_t\int_{\substack{c_0/k_{t+1}\le s_u\le C_0/k_t\\
                          s_u\le2s_w,\ s_w\le C_0/k_t}}
       W_t\left(s_u s_w|F_u\wedge F_w|^2+
              \mathbf1_{s_u\asymp s_w}|F_u|^2\right)dA^2
                                  \le C\|F\|_\mu^2 .
\tag{16.5.27}
$$

 Indeed this is [(16.5.11)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights) at $h=0$, with fixed constants adjusted. Its proof uses only [(16.5.7)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses), and the small radial shift used there can be made sufficiently small in terms of $c_0$. The indicator can use any fixed comparability interval.

<a id="part-summing-the-actual-derivatives-with-variable-a-low-frequency-estimate-in-the-second-disk"></a>

#### (ii) A low-frequency estimate in the second disk

Let $0\le a<t$, and let $P_a$ be an analytic polynomial of absolute degrees at most $C_1 k_{a+1}$, with $C_1$ fixed. The following bound will be used:

<a id="equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the"></a>

$$
\int_{\mathbb T\times\mathbb D}
         s_w V^{<t}(z,w)e^{-S^{<t}(z,s_w)}
                         |(P_a)_w(z,w)|^2dm(z)dA(w)
                \le C e^{-c(t-a)}\|P_a\|_\mu^2 .
\tag{16.5.28}
$$

 We first verify an angular comparison. Write $K=k_{a+1},\ s=s_w$, and split the factors strictly after block $a$ and strictly before $t$ at $M_i s=1$. With $w_0$ the direction of $w$, [(16.5.19)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2) gives

<a id="equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the-2"></a>

$$
V^{<t} e^{-S^{<t}}\le C V^{\le a}e^{-S^{\le a}}
        \prod_{\substack{i\ {\rm between}\\ M_i s<1}}
                                r_i(z^{M_i},w_0^{M_i})
        \prod_{\substack{i\ {\rm between}\\ M_i s\ge1}}
                                (1-c_1 d_i(z)^2).
\tag{16.5.29}
$$

 Here $d_i(z)^2$ is [Proposition 16.5.4](#proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable)'s conditional variance of the factor. By [(16.5.18)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation) and its bounded range we can take $c_1>0$ sufficiently small so that $e^{-2g_i(z)}\le1-c_1 d_i(z)^2$ and the right-hand factor is positive. It is a trigonometric polynomial in the first angle at scale $M_i$ of base degree $\le2D$ and mean $1-c_1 e_i^2$. The preceding low factors on that circle have mean one.

The two products on the right together form a positive polynomial $T(z)$ with no nonzero frequencies below $K/2$ in modulus, and mean

$$
m_T=\prod_{\substack{i\ {\rm between}\\ M_i s\ge1}}
                       (1-c_1 e_i^2).
$$

 Indeed all intervening $M_i\ge K$, with sufficient separation even for base degree $2D$. Thus its mass on every arc of length $1/K$ is at most $C m_T/K$, by the positive kernel argument in [Proposition 16.5.3(ii)](#part-exact-division-for-products-with-arbitrarily-choice-of-intervals-and-the-slice-bounds) (and the mean alone for bounded $K$). Consequently for any trigonometric polynomial $Q$ of degree $\le C_1 K$ and any weight $U$ moderate at $K$ on that circle,

$$
\int U T |Q|^2dm\le C m_T\int U |Q|^2dm .
$$

 Use $|Q|^2\le C K_K^1*|Q|^2$ by smooth reproduction, transfer $U$ under the kernel with a fixed decay loss and sum the arc bounds. This applies with $U=V^{\le a}e^{-S^{\le a}}$ at fixed $w$ by [Proposition 16.5.4(i)](#part-conditional-logarithms-and-an-alternating-estimate-products-and-notation).

For $s\ge1/K$ all intervening factors are in the last product of [(16.5.29)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the-2). Each intervening block has sum of $e_i^2$ at least one, since the last possibly incomplete block cannot intervene. Therefore $m_T\le C e^{-c(t-a)}$. After the angular estimate use [(16.5.24)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-4) with $\sigma=1$ at the prefix through $a$, and [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) with $W_a\asymp w_{K/2}$ to obtain [(16.5.28)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the) on this part.

For $s<1/K$ at most $C(1+\log(1/(Ks)))$ intervening indices have $M_i s<1$, by separation. They lose at most that order of the sum of $e_i^2$. Reducing the exponent if needed gives

$$
m_T\le C e^{-c'(t-a)}(K s)^{-1}.
$$

 Indeed one may weaken $1-c_1 e_i^2\le e^{-c_1 e_i^2}$ to any smaller positive exponent before this count. On this part $V^{\le a}\asymp W_a(z,w_0)$ by [(16.5.19)](#equation-conditional-logarithms-and-an-alternating-estimate-with-products-and-notation-2), and the angular second norm in $W_a$ of $(P_a)_w$ at that radius is at most $C K\|P_a\|_\mu$. Use [(16.3.13)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-2)'s smooth multiplier proof at scale $K$ for polynomials of degrees $O(K)$ and $Ks\le1$, then [(15.5.3)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions). Integration with $s\,ds$ gives [(16.5.28)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the) since $K^2\int_0^{1/K} s(Ks)^{-1}ds=1$. This proof does not require uniform smallness of the factors on every first angle.

<a id="part-summing-the-actual-derivatives-with-variable-decomposition-by-the-size-of-the-tail-sum"></a>

#### (iii) Decomposition by the size of the tail sum

Write the analytic row in [Lemma 15.4.4](fourier-support-and-analytic-square-functions.md#lemma-analytic-square-functions-at-a-fixed-frequency-ratio)'s smooth telescoping dyadic bands as

$$
F=F(0,0)+\sum_{a=0}^n P_a+P_{\rm tail},
          \qquad P_a=\sum_{k_a\le J<k_{a+1}} F_J ,
$$

 including $J=1$ also in $P_0$ and putting $J\ge k_{n+1}$ in the tail. Define

$$
Q_r=F(0,0)+\sum_{a<r}P_a,\qquad A_r=F-Q_r .
$$

 Thus $Q_0$ is just the constant. The uniform norms of $A_r,Q_r$ are bounded by a fixed constant by the smooth low cutoff, and

$$
\sum_a\|P_a\|_\mu^2+\sum_J\|F_J\|_\mu^2\le C\|F\|_\mu^2
$$

 by [(15.5.24)](fourier-support-and-analytic-square-functions.md#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization) and orthogonality at large ratios. The degree hypothesis in [(16.5.28)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the) holds for these $P_a$.

For each integer $b\ge0$ retain on $D_t$ only $b\le S^{<t}<b+1$. Set

$$
d_b=\lceil C_2(b+1)\rceil,\qquad r=\max(0,t-d_b)
$$

 for a large fixed $C_2$ to be chosen. The split used on this set is

<a id="equation-summing-the-actual-derivatives-with-variable-conditional-decomposition-by-the-size-of-the"></a>

$$
F_u\wedge F_w=(Q_r)_u\wedge F_w+
                   (A_r)_u\wedge (Q_r)_w+(A_r)_u\wedge(A_r)_w .
\tag{16.5.30}
$$

For the first term fix $u$, use $1+S^{<t}\le 2+b$ and extend the second integral to the entire disk. The remaining weight is $|B^{<t}(z,w)|^2$. The disk area bound for $|F_w|^2$ acting on the analytic column $B^{<t}(Q_r)_u$ costs its boundary squared norm up to a constant, by the product rule as in [(16.2.11)](#equation-weighted-disk-moments-with-two-factors-and-a-weighted-disk-lemma-2). At first depths $\le C_0/k_t$ the angular norm of $(Q_r)_u$ in $W_{t-1}$ is at most $C\sum_{J<k_r} J\|F_J\|_\mu$ if $r>0$, by [(16.3.13)](#equation-summing-the-actual-moments-on-disjoint-intervals-localization-of-analytic-energy-2), since $W_{t-1}\asymp w_{k_t/2}$. For $r=0$ this derivative is zero. Integrating with $s_u\,ds_u$ and summing over $t$, the cost is at most

$$
C(2+b)^p 2^{-2d_b}\|F\|_\mu^2 .
$$

 Indeed $k_r/k_t\le2^{-d_b}$ for $r>0$ and the sums with kernel $J/k_r$ are bounded in squared norm by [(16.4.7)](#equation-a-summable-energy-bound-for-the-alternating-removing-low-degrees).

For the second term dominate the weight on this set by

$$
(2+b)^p e^{b+1} V^{<t}e^{-S^{<t}} .
$$

 The final two factors form a weight moderate at $k_t$ in $z$, for each fixed $w$. Use the first-disk tent estimate for the bounded analytic $A_r$ and the collar maximal estimate [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) on the input $(Q_r)_w$. This integrates out $s_u |(A_r)_u|^2$ at cost bounded by the weighted first boundary norm squared of $(Q_r)_w$, as in [Lemma 16.4.2(iii)](#part-a-summable-energy-bound-for-the-removing-low-degrees). In the remaining norm with $s_w\,dA(w)$ use [(16.5.28)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the) and the triangle inequality. For $r=0$ there is no term. The total over $t$ is bounded by

$$
\begin{aligned}
     C(2+b)^p e^{b+1}
          \sum_t\left(\sum_{a<t-d_b}
                         e^{-c(t-a)/2}\|P_a\|_\mu\right)^2
              &\le C'(2+b)^p e^{b+1-c' d_b}\|F\|_\mu^2 .
 \end{aligned}
$$

 Use summability of the exponential kernel in both indices. Choose $C_2$ so large that this is summable over $b$. The compensating exponential in [(16.5.28)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the) here comes from a first-angle average. A pointwise inequality in the first angle in its place can fail.

<a id="part-summing-the-actual-derivatives-with-variable-the-two-high-derivatives"></a>

#### (iv) The two high derivatives

Fix $\tau>0$ sufficiently small in terms of $c_0$, and put

$$
\beta_t=e^{-\tau/k_{t+1}},\qquad \rho_t=e^{-\tau/k_t}.
$$

 On $D_t$, substitute $u=\beta_t x,\ w=\beta_t\rho_t y$, and put $P(x,y)=A_r(\beta_t x,\beta_t\rho_t y)$. Then both depths in the new disk variables are comparable to the original ones, and $s_x\le C/k_t$. The old and new $S^{<t}$'s differ by at most a fixed constant, since the thresholds change by bounded factors. The $V^{<t}$'s are comparable by the uniform bound $C k_t$ on the radial derivative of $\log |B^{<t}|$ from the sum of the differentiated log series. For the third term of [(16.5.30)](#equation-summing-the-actual-derivatives-with-variable-conditional-decomposition-by-the-size-of-the) retain the lower bound on $S^{<t}$ and apply [(16.5.25)](#equation-conditional-logarithms-and-an-alternating-estimate-with-the-alternating-product) and its last consequence to $P$. The cost at $t,b$ is at most

<a id="equation-summing-the-actual-derivatives-with-variable-conditional-the-two-high-derivatives"></a>

$$
C e^{-c\sqrt b}
                   \|A_r(\beta_t z,\beta_t\rho_t w)\|_{2,W_{t-1}}^2
                \le C' e^{-c\sqrt b}
                   \|A_r(\beta_t z,\beta_t w)\|_{2,W_t}^2 .
\tag{16.5.31}
$$

 To see the second inequality use

$$
\mathcal P_{\rho_t w}\log W_t(z,\cdot)
                                \ge\log W_{t-1}(z,w)-C .
$$

 Earlier factors change by bounded total log error. For the block $t$, the negative means have bounded sum since $g_i(z)\le C e_i^2$, and the oscillating terms cost at most $C\sum_{M_i\ge k_t}e^{-\tau M_i/k_t}\le C'$. Apply the log subharmonic inequality and Jensen to the product with the squared analytic row norm in the second variable, then integrate in both angles. This explains the extra second-coordinate shift. Without it the comparison of the two boundary norms would have no uniform pointwise justification.

By [(16.5.12)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights-2) the sum over $t$ of the last squared norms in [(16.5.31)](#equation-summing-the-actual-derivatives-with-variable-conditional-the-two-high-derivatives) costs $C(1+d_b)\|F\|_\mu^2$. For $t\ge d_b$ use [(16.5.12)](#equation-a-sufficient-criterion-using-two-averages-of-energy-estimates-with-the-end-weights-2) at gap $d_b$, including $J=1$ for the possible endpoint $r=0$. For $t<d_b$ each norm costs at most a constant times $\|F\|_\mu^2$ by the individual middle and tail estimates of its proof. Thus the third cost sums over $b$ too. This proves [(16.5.26)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target) and completes the energy calculation.

One can ask whether the dual moment tests can be estimated with reciprocal weight $1/V^{<t}$ and the reciprocal power of $1+S^{<t}$. That estimate must also decay when the positive output scale lies many blocks above the first source depth. The present energy result alone gives no such decay for the tests.

<a id="proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without"></a>

### Proposition 16.5.6. Scalar division in all lengths on mixed polynomial products without a slice-log restriction

We build on [Proposition 16.5.4](#proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable) and [Lemma 16.5.5](#lemma-summing-the-actual-derivatives-with-variable-conditional-logarithms). Here the positive output scale is compared to the depth in the **first** disk. Local averages in that angle give the required decay of the tests, even when particular second-coordinate slices have zero logarithmic change.

<a id="part-scalar-division-in-all-lengths-on-mixed-products-with-variable-oscillations"></a>

#### (i) Mixed products with variable oscillations

Fix $D\ge1,\ 0<d_0<1$, and let $r_i$ be real trigonometric polynomials in two variables of absolute degrees at most $D$, with

$$
d_0\le r_i\le d_0^{-1},\qquad \int r_i\,dm_2=1,\qquad
         \operatorname{spec} r_i\subset\{(0,0)\}\cup\{pq<0\}.
$$

 Take a finite or infinite list of positive integers $M_i$, with $M_1\ge16,\ M_{i+1}\ge R M_i$ for a sufficiently large fixed $R$ depending only on $D,d_0$. For the probability $\mu$ given by the product [(16.5.14)](#equation-exact-division-for-products-with-arbitrarily-small-statement-2), including the weak limit in the infinite case, we obtain

<a id="equation-scalar-division-in-all-lengths-on-mixed-mixed-products-with-variable-oscillations"></a>

$$
\boxed{\quad\exists\,G\in A(\mathbb D^2)^m,\qquad
       FG=1,\qquad \|G\|_{2,\mu}\le C(m,\delta,D,d_0)\quad}
\tag{16.5.32}
$$

 for every positive integer $m$, $0<\delta<1$, and every algebra row $F$ with $\delta\le|F|\le1$ on the whole closed bidisk. There is no lower bound on individual oscillations and no upper bound on the ratios. In particular the example in [Proposition 16.5.3(iv)](#part-exact-division-for-products-with-arbitrarily-scope-of-the-extension) with a vanishing oscillation on some slices is included. The statement is for the target one. It does not give a common column over changing measures.

Use [Theorem 16.4.3(i)](#part-exact-division-of-one-in-every-claim-and-reduction), [Criterion 16.5.2(iv)](#part-a-sufficient-criterion-using-two-averages-moment-tests-and-output) and [Lemma 16.5.5(i)](#part-summing-the-actual-derivatives-with-variable-blocks-prefixes-and-the-target). The uniform doubling and mixed margin follow as in [Proposition 16.5.3](#proposition-exact-division-for-products-with-arbitrarily-small-factors), hence [(15.5.1)](fourier-support-and-analytic-square-functions.md#equation-localized-analytic-energy-for-doubling-measures-hypotheses) by [Theorem 15.5.5](fourier-support-and-analytic-square-functions.md#theorem-the-analytic-square-function-for-doubling-cone-laws). We prove [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) through an arbitrary dyadic output $B$ for smooth analytic data, with the weights $W_l$ of [Lemma 16.5.5](#lemma-summing-the-actual-derivatives-with-variable-conditional-logarithms). They satisfy [(16.5.7)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses), so the output estimate in [Criterion 16.5.2(iv)](#part-a-sufficient-criterion-using-two-averages-moment-tests-and-output) applies independently of [(16.5.8)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses-2). All kernel orders are taken sufficiently large for the uniform constants in those proofs. It suffices to handle the first orientation.

<a id="part-scalar-division-in-all-lengths-on-split-at-the-first-source-depth"></a>

#### (ii) Split at the first source depth

Use [(16.2.13)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-2) as in [Theorem 16.4.3](#theorem-exact-division-of-one-in-every-length-on-mixed-lacunary), with the smooth cutoff $\phi(Ls_u)$ and $T_L=d_L S_L^z R_L^0$ in the boundary moment formulation of [Lemma 16.3.3](#lemma-one-test-for-all-the-positive-output-scales-in-each). Fix an output interval $k_l\le L\le B_l=k_{l+1}/2$. For $\psi,\psi_0,\psi_t$ as in [(16.4.11)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at), put

$$
\theta_t(s)=\psi_t(s)-\psi_{t+1}(s),\qquad 0\le t\le l ,
$$

 using also $\psi_{n+1}(s)=\psi(k_{n+1}s)$. Insert the sum of $\theta_t(s_u)$ in the integral. This is exactly one on the support of $\phi(Ls_u)$, since $s_u\ge16/L$ there. For fixed $t$ write

$$
k=k_t,\quad K=k_{t+1},\quad h=l-t,\qquad
           1/K\le s_u\le2/k,\qquad s_w\ge s_u/2
$$

 on the support including ratio cutoffs. Split again by $\zeta=\psi(k s_w/8)$ and $1-\zeta$. In the first part, called the collar, $s_w\le16/k$. In the second, called the deeper part, $s_w\ge8/k$, so $\chi_z=1$ with no ratio derivatives. Let $E_t$ be the sum of the two individual energies at $t$ on the left of [(16.5.26)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target) and [(16.5.27)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target-2), using $p=2$, small fixed $c_0$, large $C_0$ and a suitably enlarged ratio interval. Then $\sum_t E_t\le C\|F\|_\mu^2$.

For either part denote the contribution by $T_L^{tl}$, suppressing the part in the notation. For trigonometric polynomial bivectors $h_L$ with second frequencies at least one, let

$$
A^2=\sum_{k_l\le L\le B_l}\|h_L\|_{2,1/W_l}^2 .
$$

 We will show

<a id="equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth"></a>

$$
\left|\sum_L\int T_L^{tl}h_L\,dm_2\right|
                         \le C e^{-c h}\sqrt{E_t}\,A .
\tag{16.5.33}
$$

 All integrals on tests are bilinear. Choose fixed $\tau=2^{-12}$ and use

$$
(r,W_*)=
    \begin{cases}
       (\exp(-\tau/K),W_t),&\text{collar},\\
       (\exp(-\tau/k),W_{t-1}),&\text{deeper part}.
    \end{cases}
$$

 In the deeper case $W_{-1}=1$. On each support $w=r y$ gives $s_y\asymp s_w$ and covers the full source, since $1-r^2$ is at most half the lower depth bound. Set $f(u,y)=F(u,r y)$ and

<a id="equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth-2"></a>

$$
\begin{aligned}
    H_L^0(z,w)&=(zw)^{-1}(S_L^z)^{\rm tr}
                                      (d_L^{\rm tr}h_L)(z,w),\\
    H_L(z,y)&=r H_L^0(z,r y)
             =(zy)^{-1}(S_L^z)^{\rm tr}
                                 (d_{L,r}^{\rm tr} h_L(z,r y)),\\
    G_*(u,y)&=\theta_t(s_u)\sum_L\phi(Ls_u)\mathcal K H_L(u,y).
 \end{aligned}
\tag{16.5.34}
$$

 Here $d_{L,r}$ uses the first band of $f$ with first radius one. These tests are analytic in the second variable after the indicated removable division. By the same area, numerator and monomial factors as in [(16.4.14)](#equation-exact-division-of-one-in-every-length-second-depths-and-a-test-at-4), the pairing in [(16.5.33)](#equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth) is

<a id="equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth-3"></a>

$$
\int_{\mathbb D^2}\Xi(u,y) V_f(u,y)G_*(u,y)\,dA^2 ,
\tag{16.5.35}
$$

 where $\Xi=\chi_z(u,r y)\psi(k s_{r y}/8)$ on the collar and $1-\psi(k s_{r y}/8)$ on the deeper part, and $V_f$ is the original triple form of [Lemma 16.3.1](#lemma-a-weighted-estimate-for-the-actual-triple-form-between-two). In particular it is $r V_F(u,r y)$. There is no differentiation of an angle-dependent weight in this change of variables.

<a id="part-scalar-division-in-all-lengths-on-attenuation-before-applying-the-first-kernel"></a>

#### (iii) Attenuation before applying the first kernel

Put $\omega=1/W_*$. In both cases $W_*$ satisfies [Proposition 16.5.1(i)](#part-disk-and-product-estimates-when-the-hypotheses-and-maximal-estimates) at $k$, with slow part $W_{t-1}$ and remaining part $v_t$ or 1. Also $W_*$ is moderate at $K$ in the first angle. For any analytic test $H^0$ in the second variable,

<a id="equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel"></a>

$$
|H^0(z,r y)|^2\le C W_*(z,y) D_{tl}(z)
                       \mathcal P_{r y}(|H^0(z,\cdot)|^2/W_l(z,\cdot)),
    \qquad D_{tl}(z)=\exp\left(-\sum_{i\text{ in blocks }t+1,\ldots,l}
                                                    g_i(z)\right)
\tag{16.5.36}
$$

 on the second boundary $|y|=1$, where $g_i$ is from [Proposition 16.5.4](#proposition-conditional-logarithms-and-an-alternating-estimate-with-one-shallow-variable). To check this, use the log subharmonic inequality on $H^0$ and Jensen. The log of $W_*$ changes under Poisson averaging at the indicated radius by at most $C$, using the frequency sum $O(K)$ or $O(k)$ respectively. For the later factors the log means contribute the displayed negative sum and the error is bounded by $C\sum_{M_i\ge K}e^{-\tau M_i/K}$. In the deeper case the additional block $t$ has nonpositive log means and error bounded by $C\sum_{M_i\ge k}e^{-\tau M_i/k}$. The same proof applies to a zero test by continuity.

For $h\le1$, ignore $D_{tl}\le1$ and apply [(16.5.36)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel) to $h_L$. Then $\sum_L\|h_L(z,r y)\|_{2,\omega}^2\le C A^2$, by integrating the Poisson averages in both angles. Thus for $G_*$ before the factor $\theta_t$ the estimates of [Proposition 16.5.1(iv)](#part-disk-and-product-estimates-when-the-consequences-for-a-sum-of-tests) hold with right side $C A$ in norm on the collars. We in particular get the first-variable conic maximal estimate on the second boundary, and

<a id="equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-2"></a>

$$
\int_{\mathbb D\times\mathbb T}
                   s_u\,\omega |(G_*)_u|^2dA(u)dm(y)
                                      \le C e^{-2c h} A^2.
\tag{16.5.37}
$$

 Indeed the two possible derivative strips of $\theta_t$ have bounded $\int ds_u/s_u$ and $|s_u\partial_u\theta_t|\le C$, so the maximal bound covers the extra derivative. The product maximal estimates for $G_*$ and normalized derivatives in the collar follow in the same way. For bounded $h$ inserting the exponential only changes constants.

For $h\ge2$ the lower ratio can be taken so large that $L s_u\ge32$ on the entire support of $\theta_t$, since $k_l\ge k_{t+2}\ge32K$. Thus

$$
G_*=\theta_t\,{\cal K}H,\qquad
                 H=r H^0(z,r y),\quad H^0=\sum_L H_L^0 .
$$

 By [(16.3.18)](#equation-one-test-for-all-the-positive-output-products-on-the-test-side) with [(16.5.6)](#equation-disk-and-product-estimates-when-the-weight-transfer-of-tent-estimates-2) at $k_l$, $\|H^0\|_{2,1/W_l}\le C A$. Partition the first circle into arcs of length $1/K$ in turns, and let $\mathcal A_K H$ denote the piecewise mean of the absolute value over these arcs. Then

<a id="equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-3"></a>

$$
\|\mathcal A_K H\|_{2,\omega}
                                           \le C e^{-c h}A .
\tag{16.5.38}
$$

 Indeed the mean of $D_{tl}$ on each such arc is at most $C e^{-c' h}$. Majorize each exponential by $1-c_1 d_i(z)^2$ as in [(16.5.29)](#equation-summing-the-actual-derivatives-with-variable-conditional-a-low-frequency-estimate-in-the-2) with sufficiently small $c_1$. The majorant product has mean $\le e^{-c_1\sum e_i^2}\le C e^{-c_1 h}$ since at most the last block can be incomplete, and no nonzero frequencies through $K/2$ after a harmless strict decrease of this cutoff. Use the one-angle arc estimate of [Lemma 16.5.5(ii)](#part-summing-the-actual-derivatives-with-variable-a-low-frequency-estimate-in-the-second-disk). Now use Cauchy–Schwarz on [(16.5.36)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel) on each first arc, varying $W_*$ there by a bounded factor. The squared mean of $|H|$, divided by $W_*$, is at most $C e^{-c'h}$ times the arc average of the Poisson term in [(16.5.36)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel). Integration proves [(16.5.38)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-3). No uniform pointwise exponential decay of $D_{tl}$ was used.

<a id="part-scalar-division-in-all-lengths-on-first-angle-smoothing-and-derivatives"></a>

#### (iv) First-angle smoothing and derivatives

For $h\ge2$ we justify [(16.5.37)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-2) and the maximal estimates with gain $e^{-c h}$ in norm. At $s_u\ge1/K$, in the positive majorant for the kernel of $\mathcal K$ or $s_u\partial_u\mathcal K$, one may replace $|H|$ by $\mathcal A_K H$ at bounded cost. The majorant $C s_u^{-1}(1+d/s_u)^{-N}$ varies by a bounded factor on every arc of the partition. The same works with a second kernel acting on $y$ in case 3 of [(16.3.4)](#equation-a-weighted-estimate-for-the-actual-triple-one-variable-operators) by integrating the positive majorants on the two boundary variables. Consequently [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) and [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) give the stated conic maximal estimates for the first variable on the boundary in $y$, and on both collars for the product field and its normalized derivatives, with [(16.5.38)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-3) as input. The derivative of $\theta_t$ is allowed as in [Proposition 16.5.6(iii)](#part-scalar-division-in-all-lengths-on-attenuation-before-applying-the-first-kernel). Here as in [Proposition 16.5.1](#proposition-disk-and-product-estimates-when-the-weight-oscillates-inside-a) the slow square root of $\omega$ is inside the supremum and the remaining weight is on the boundary.

For the first-variable area estimate let $\overline H_K$ be the piecewise **vector** means of $H$. Their norms are at most $\mathcal A_K H$, so [(16.5.4)](#equation-disk-and-product-estimates-when-the-weight-area-estimates) applies to this part. For $H-\overline H_K$ subtract the differentiated kernel at each arc center before integrating that arc. The angular derivative bound on this kernel, with the first derivative already normalized by $s_u$, gives

$$
|s_u\partial_u {\cal K}(H-\overline H_K)(u,y)|
         \le \frac{C}{K s_u}\,
                 (P_{s_u}^1*_z \mathcal A_K H)(\arg u,y),
         \qquad P_s^1(\theta)=s^{-1}(1+|\theta|/s)^{-N},
$$

 on the support, by differentiating the explicit kernel as in [Proposition 16.5.1(ii)](#part-disk-and-product-estimates-when-the-area-estimates). Angles in the last formula have shortest absolute value. The power in $\mathcal K$ is chosen large enough for $N$. Move the slow square root to the input, use [(16.5.2)](#equation-disk-and-product-estimates-when-the-weight-hypotheses-and-maximal-estimates-2) for the remaining weight, and integrate using $\int_{1/K}^1 (Ks)^{-2}ds/s\le1/2$. The derivative of $\theta_t$ again costs the maximal estimate on at most two strips. This proves [(16.5.37)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-2) with no factor depending on $K/k$.

<a id="part-scalar-division-in-all-lengths-on-pairing-on-the-collar"></a>

#### (v) Pairing on the collar

Integrate by parts in [(16.5.35)](#equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth-3) with the two unbarred operators and depth factors of [Lemma 16.3.1(iv)](#part-a-weighted-estimate-for-the-actual-proof-of). The finite support cutoffs and $s_y\asymp s_w$ on the source permit this without outer boundary terms. For the collar all estimates of [Proposition 16.5.1(iv)](#part-disk-and-product-estimates-when-the-consequences-for-a-sum-of-tests), items 3–4, hold at cost $C e^{-c h}A$ in norm. Indeed their proofs after the first-variable step use only analyticity in $y$, the boundary conic estimate in $u$, [(16.5.37)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-2), and the product maximal estimates on the collar, now obtained in [Proposition 16.5.6(iii)](#part-scalar-division-in-all-lengths-on-attenuation-before-applying-the-first-kernel)–[Proposition 16.5.6(iv)](#part-scalar-division-in-all-lengths-on-first-angle-smoothing-and-derivatives). The first cutoff $\theta_t$ has already been included in the test.

As in [Theorem 16.4.3(iii)](#part-exact-division-of-one-in-every-verification-of-the-two-factors-in) retain the alternating numerator for the ordinary and strip terms, and the comparable-depth first derivative term for ratio derivatives. On returning to $w=r y$ the squared first factors are bounded by $C E_t$ by [(16.5.27)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target-2), since the weights on angles are $W_t$. This proves [(16.5.33)](#equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth) on the collar, including simultaneous derivatives of the ratio and second strip cutoff.

<a id="part-scalar-division-in-all-lengths-on-pairing-on-the-deeper-part"></a>

#### (vi) Pairing on the deeper part

Here $W_*=W_{t-1}$ is moderate at $k$, and $\Xi$ is a second-variable cutoff only. Denote $z=u/|u|$, $B_0=B^{<t}(z,y)$, $S=S^{<t}(z,s_y)$ and use

$$
J=G_*/B_0,\qquad J_1=(G_*)_u/B_0,\qquad
                          b=\partial_y\log B_0 .
$$

 At fixed $u$ both $J,J_1$ are analytic in $y$. There is no assertion that the first derivative of $J$ equals $J_1$. We form these quantities only after the integrations by parts. By [(16.5.37)](#equation-scalar-division-in-all-lengths-on-mixed-attenuation-before-applying-the-first-kernel-2) and the boundary maximal estimate of [Proposition 16.5.6(iii)](#part-scalar-division-in-all-lengths-on-attenuation-before-applying-the-first-kernel)–[Proposition 16.5.6(iv)](#part-scalar-division-in-all-lengths-on-first-angle-smoothing-and-derivatives),

<a id="equation-scalar-division-in-all-lengths-on-mixed-pairing-on-the-deeper-part"></a>

$$
\int_{\mathbb D\times\mathbb T}s_u |J_1|^2dA(u)dm(y)
      +\int_{\mathbb T^2}\left(\sup_{u:\xi\in I_u}
                        |J(u,y)|\right)^2dm(\xi)dm(y)
                             \le C e^{-2ch} A^2 .
\tag{16.5.39}
$$

 The boundary denominator has exactly squared modulus $W_{t-1}$. By analyticity in $y$ the product conic maximal function of $J$ has the same bound in squared norm. Apply the one-variable maximal operator in $y$ to the boundary-in-$y$ supremum over $u$, using Poisson domination.

We verify the required version of [(16.3.8)](#equation-a-weighted-estimate-for-the-actual-triple-the-second-factor-after-integration-by-2). Divide each term in its bracket, now for $G_*,f$, by $|B_0|$, and use the measure

$$
s_u s_y(1+S)^{-2}\,dA(u)dA(y).
$$

 The sum of the integrals of the squared terms is bounded by $C e^{-2ch}A^2$, as follows.

- Terms with $J$ and no derivatives of the test use the product maximal estimate just obtained and the ordinary tent bounds of [Lemma 16.3.1(iii)](#part-a-weighted-estimate-for-the-actual-the-second-factor-after-integration-by-parts).

- Terms with $J_1(1+|f_y|)$ use the disk area and tent estimates in $y$ then [(16.5.39)](#equation-scalar-division-in-all-lengths-on-mixed-pairing-on-the-deeper-part). For $(G_*)_{uy}/B_0=\partial_y J_1+b J_1$, the first term uses the ordinary disk derivative estimate. The second uses [(16.5.24)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-4) at $p=2$, since the circular second mean of $J_1$ at every radius is bounded by its boundary mean in that variable.

- For $(1+|f_u|)|(G_*)_y|/|B_0|$ use $(G_*)_y/B_0=\partial_y J+b J$. Both $J$ and $f_u\otimes J$ are analytic in $y$. Use

  $$
  f_u\otimes\partial_y J=
                        \partial_y(f_u\otimes J)-f_{uy}\otimes J .
  $$

   The last term is already controlled. Apply the disk derivative estimate and [(16.5.24)](#equation-conditional-logarithms-and-an-alternating-estimate-with-a-weighted-analytic-derivative-4) to $J$ and $f_u\otimes J$. What remains is the integral of $s_u(1+|f_u|^2)|J|^2$ on the first disk and second boundary, bounded by [(16.5.39)](#equation-scalar-division-in-all-lengths-on-mixed-pairing-on-the-deeper-part) and the first disk tent estimate.

A derivative of $\Xi$ costs $C/s_y$ on one strip at depth comparable to $1/k$. Its second squared factor, even dropping the discount $(1+S)^{-2}$, costs at most

$$
C \int_{\rm strip}\frac{s_u}{s_y}
                    (|J_1|+(1+|f_u|)|J|)^2dA^2
                                  \le C' e^{-2ch} A^2 .
$$

 For $J_1$ integrate its circle means at each fixed $u$. For the other terms apply the disk tent bound in $u$ at fixed $y$, using the product maximal bound for $J$ at the angle of $y$, and integrate $ds_y/s_y$ on this single strip.

It remains to identify the first factor. Neither unbarred derivative hits the conjugate numerator of $V_f$. Thus we use the norm of $f_u\wedge f_y$ with squared weight $s_u s_y |B_0|^2(1+S)^2$ on the support. Returning to $w=r y$ changes $\log |B^{<t}|$ by at most $C$ by the derivative sum $O(k)$ times $1-r$, and $S^{<t}$ by a bounded amount since the depths are comparable. All other factors from the change of variables are bounded. Therefore [(16.5.26)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target) supplies the first squared cost $C E_t$. This proves [(16.5.33)](#equation-scalar-division-in-all-lengths-on-mixed-split-at-the-first-source-depth) for the deeper part.

<a id="part-scalar-division-in-all-lengths-on-conclusion"></a>

#### (vii) Conclusion

For fixed $t,l$, use Hilbert sum duality on all first indices and strictly positive test indices in $w$ as in [Theorem 16.4.3(iv)](#part-exact-division-of-one-in-every-summation-and-return-to-the-algebra). Thus the negative coefficients of the two parts together can be completed with sum over $L$ of squared norms in $W_l$ at most $C e^{-2c(l-t)} E_t$. Fix $h=l-t$, sum over $t$, and take square roots. The resulting bound is $C e^{-ch}\|F\|_\mu$ by [(16.5.26)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target)–[(16.5.27)](#equation-summing-the-actual-derivatives-with-variable-conditional-blocks-prefixes-and-the-target-2). The triangle inequality in the output Hilbert sum over all $l,L$, then the geometric sum over $h$, proves [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) up to the cutoff $B$. No sign projection on a weighted boundary space was used.

Interchanging the two circles preserves all the assumptions so the transposed [(16.4.10)](#equation-exact-division-of-one-in-every-length-claim-and-reduction-2) follows with the appropriate sign of the original triple term. Use [(16.5.7)](#equation-a-sufficient-criterion-using-two-averages-of-hypotheses) and the output multiplier proof in [Criterion 16.5.2(iv)](#part-a-sufficient-criterion-using-two-averages-moment-tests-and-output), then the finite completion and dilation correction of [Theorem 16.4.3(iv)](#part-exact-division-of-one-in-every-summation-and-return-to-the-algebra). This proves [(16.5.32)](#equation-scalar-division-in-all-lengths-on-mixed-mixed-products-with-variable-oscillations) for the original $\mu$. For infinite products it is the same law at every cutoff, using [(16.5.15)](#equation-exact-division-for-products-with-arbitrarily-small-statement-3). There is no appeal to weak convergence for varying columns.

The proof still uses uniform lower separation of consecutive frequencies relative to the base degrees and value bounds. It does not apply to unrestricted densities in the bounded-budget approximation problem. Its use of the bounded scalar target one is essential in the earlier reduction [(16.2.14)](#equation-weighted-disk-moments-with-two-factors-and-the-term-retained-from-3). No simultaneous estimate over mixtures or full corona theorem is claimed.

---

[Previous · Fourier support and analytic square functions](fourier-support-and-analytic-square-functions.md) | [Next · Analytic disks and extensions](analytic-disks-and-extensions.md)
