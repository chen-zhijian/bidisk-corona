# Chapter 35. Singular counts and inverse moments

[The bidisk corona problem](../README.md) · Volume VII. Spectral estimates and analytic operator calculus

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/spectral-estimates.html#chapter-singular-counts-and-inverse-moments) · [PDF](../books/spectral-estimates.pdf#page=119) · [LaTeX](../books/spectral-estimates.tex) · [Bibliography](../references.md)

Normalized inverse moments become more informative when applied at several thresholds and to invariant families of vectors. The decisive parameters in a relative count are the change in threshold, the decay of the error and any factor depending on a shift multiplicity. The matrix divisor argument in [Theorem 35.5.3](#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor) eliminates that factor.

- [§35.1 Multiplicity and mixtures](#section-multiplicity-and-mixtures)
- [§35.2 Commuting cuts and inverse moments](#section-commuting-cuts-and-inverse-moments)
- [§35.3 Exponential trace bounds and rank growth](#section-exponential-trace-bounds-and-rank-growth)
- [§35.4 One shift and relative spectral intervals](#section-one-shift-and-relative-spectral-intervals)
- [§35.5 Matrix divisors and sharp counts](#section-matrix-divisors-and-sharp-counts)
- [§35.6 Forward counts and rational targets](#section-forward-counts-and-rational-targets)

<a id="section-multiplicity-and-mixtures"></a>

## 35.1. Multiplicity and mixtures

A weighted curve model can supply many copies of a spectral test. Mixtures have a separate cost at the smallest singular scale. Estimates on narrow intervals compare the dimension of the exceptional space with the mass of the corresponding vectors.

<a id="lemma-many-simultaneous-copies-of-the-weighted-spectral-test"></a>

### Lemma 35.1.1. Many simultaneous copies of the weighted spectral test

The finite matrix in [Theorem 11.4.7](semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test) admits a test by any prescribed growing singular-value index below the envelope, on the actual wandering space. A second statement transfers the entire scalar spectral distribution for a fixed torus problem to a rectangle of targets in operator norm. This uses the power substitution in [Proposition 11.4.10](semigroup-curves-and-concentrated-measures.md#proposition-local-laurent-budgets-on-the-semigroup-curves), without requiring divisibility of $N$ by a substitution degree.

<a id="part-many-simultaneous-copies-of-the-weighted-statements"></a>

#### (i) Statements

Use [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with $L(N)=N^{1/4}$, fixed length $m$, and $\delta\le |F|\le1$ on the whole closed bidisk. For $c=N(N-1)$, let $S$ be the truncated shift below $c$, $p=\rho\circ\gamma_N=|a|^2$ with $a$ the outer polynomial, and $X_a=a(S)\operatorname{span}\{t^j:j\in\Gamma_N,\ j<c\}$. Put

$$
R=(F\circ\gamma_N)(S)|_{X_a^m},\quad Z=S^N|_{X_a},\quad
 W=\ker Z^*,\quad P_h=\mathbf1_{[0,h^2]}(RR^*).
$$

 For every integer sequence $1\le q=q(N)=o(N^{1/4})$, with singular values in decreasing order and zero padding,

<a id="equation-many-simultaneous-copies-of-the-weighted-spectral-statements"></a>

$$
\boxed{\displaystyle
 B_z=\lim_{h\downarrow0}\liminf_{N\to\infty}
       \sup_{F,\rho} s_q(P_h|_W)
    =\lim_{h\downarrow0}\limsup_{N\to\infty}
       \sup_{F,\rho} s_q(P_h|_W).}
\tag{35.1.1}
$$

 These are suprema over the original admissible tests. There is also a finite-budget version with $e_K(v)=\inf_{\|x\|\le K}\|v-Rx\|$ and $B_z(K)$ the worst $L^2$ error at budget $K$ before the limit,

<a id="equation-many-simultaneous-copies-of-the-weighted-spectral-statements-2"></a>

$$
B_z(K)=\lim_{N\to\infty}\sup_{F,\rho}
       \sup_{\substack{Y\subset W\\\dim Y=q}}
         \inf_{v\in Y,\ \|v\|=1}e_K(v).
\tag{35.1.2}
$$

 An empty subspace choice has value zero. There is no increase of the budget in [(35.1.2)](#equation-many-simultaneous-copies-of-the-weighted-spectral-statements-2).

<a id="part-many-simultaneous-copies-of-the-weighted-a-uniform-upper-estimate-on-the-wandering-space"></a>

#### (ii) A uniform upper estimate on the wandering space

For any unit $v\in W$ the law $(\gamma_N)_*(|v|^2dm)$ belongs to $\mathcal P_z$. Indeed multiplying $v$ by an algebra test restricted to the curve and truncating below $c$ preserves $X_a$, and multiplying also by $t^N$ gives a vector in $Z X_a$. The discarded terms are orthogonal to $v$. Test the finite problem by the componentwise truncation of $v(G\circ\gamma_N)$, for any feasible column $G$ on this new law. This gives

<a id="equation-many-simultaneous-copies-of-the-weighted-spectral-a-uniform-upper-estimate-on-the"></a>

$$
e_K(v)\le B_z(K),\qquad
              \|P_h v\|\le B_z(K)+hK.
\tag{35.1.3}
$$

 No polynomial density is needed for the new law. These bounds prove both upper estimates.

<a id="part-many-simultaneous-copies-of-the-weighted-simultaneous-transfer-at-unchanged-budget"></a>

#### (iii) Simultaneous transfer at unchanged budget

Fix torus data $F_*,\lambda_*=\rho_*dm_2\in\mathcal P_z$ with the given parent gap, $\rho_*$ a strictly positive trigonometric polynomial. Set

$$
F=F_*(z^q,w^q),\quad \rho=\rho_*(z^q,w^q),\quad
 {\cal C}_q=\operatorname{span}\{z^i w^j:0\le i,j<q\},\quad
            V_N H=a(H\circ\gamma_N).
$$

 Use the Haar norm on ${\cal C}_q$. These lifted data are admissible for all sufficiently large $N$, since the power substitutions preserve the closed-bidisk gap and the moment condition by averaging over rotations. All required degrees are $o(N^{1/4})$, and the density bounds are fixed. The map $V_N$ takes values in $X_a$ without truncation since $\deg a+(2N+1)q<c$ eventually. It is isometric. Indeed the integral of $|H|^2\rho$ on the curve equals its torus integral by the degree bound, and rotation averaging kills the off-diagonal terms.

Moreover $V_N\operatorname{span}\{1,w,\ldots,w^{q-1}\}\subset W$. For these targets testing $t^N a$ times a semigroup monomial against $a w^j$ reduces to integrating $z^{1+b}w^{l-j}\rho$ on the curve with $b,l\ge0$. Since the lower frequencies exceed $-N$ in each variable, only the origin can contribute from the resonance lattice $\mathbb Z(N+1,-N)$. The torus mean is zero by rotation averaging, since a multiple of $q$ strictly above $-q$ is nonnegative and the first power remains positive.

For every fixed $K>0$ we claim

<a id="equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget"></a>

$$
\sup_{\|H\|_2=1,\ H\in{\cal C}_q}
       |e_K(V_N H)-b_K(F_*,\lambda_*)|\longrightarrow0.
\tag{35.1.4}
$$

 For the upper bound take a fixed feasible polynomial column $G_*$ with slack and error arbitrarily near the infimum. Use the finite truncation of $a H G_*(z^q,w^q)$ on the curve. Its norm is at most $K$ by the same integral calculation as for $H$. For the residual $H(1-F_*G_*)(z^q,w^q)$, first approximate the fixed residual uniformly by a polynomial. Its lifted weighted norm after multiplication by $H$ then agrees with its base norm for all sufficiently large $N$. The approximation cost is uniform since $\|V_N H\|=1$. Quotient contraction proves the upper bound.

For the lower bound take $x\in X_a^m,\ \|x\|\le K$ and its lift $g=x/a\in H_{\Gamma_N}^m$. This is the exact norm lift in [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget), since $a$ is invertible in the disk algebra and $t^c H^2\subset H_{\Gamma_N}$. With $f=F\circ\gamma_N$ we have

$$
H\circ\gamma_N-fg=\frac{V_N H-Rx}{a}+y,\qquad y\in t^cH^2.
$$

 Apply the transfer operator $\mathcal J$ of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) with product Fejér kernel $\Phi_D$ of degree $D=\lfloor N/4\rfloor$, integrating against **unweighted** curve Haar. The crucial point is

<a id="equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget-2"></a>

$$
\mathcal J y=0,\qquad (2N+1)D<c
\tag{35.1.5}
$$

 for large $N$, since every retained coefficient probes only a Fourier index of absolute value $\le (2N+1)D$. No inverse on this discarded tail is needed.

Write $\lambda=\rho\,dm_2$. The frequency argument of [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) makes $\mathcal J g$ analytic. Jensen gives $\|\mathcal J u\|_\lambda\le(1+o(1))\|u\|_{L^2(p)}$ for arbitrary inputs $u$, and

$$
\|F\mathcal Jg-\mathcal J(fg)\|_\lambda=o(1)K.
$$

 Indeed the kernel mass of an increment outside angular radius $\eta/q$ in either coordinate is $O(q/(D\eta))$. Inside, apply uniform continuity of the fixed $\rho_*,F_*$ at scale $2\eta$, using the fixed positive lower bound on $\rho_*$ in the two Jensen estimates. Take $N\to\infty$, then $\eta\downarrow0$. Also $\mathcal J(H\circ\gamma_N)$ is just the product Fejér mean of $H$ by absence of aliases, so its difference from $H$ costs $O_{\rho_*}(q/D)$ in $\lambda$-norm by Parseval. Using [(35.1.5)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget-2) and rescaling the budget to $K$ gives an algebra column $J$ such that

$$
\|J\|_\lambda\le K,\qquad
             \|H-FJ\|_\lambda\le\|V_N H-Rx\|+o(1).
$$

 All error terms are uniform over the target sphere and ball at this fixed budget.

Write $H=\sum h_{ij}z^i w^j$, and split $J$ into its $q^2$ residue classes $z^i w^j J_{ij}(z^q,w^q)$. By orthogonality the sums of the squared norms of the base columns and of the residuals $h_{ij}-F_*J_{ij}$ are the respective lifted squares. Thus $\sum\bar h_{ij}J_{ij}$ is feasible at base budget $K$ with error at most the lifted error by Cauchy–Schwarz. This proves [(35.1.4)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget).

At each $K$, fixed torus data as above attain arbitrarily close to $B_z(K)$ by the positive polynomial convolution in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). Fix such data before sending $N$ to infinity. The $q$-dimensional subspace in $W$ gives [(35.1.2)](#equation-many-simultaneous-copies-of-the-weighted-spectral-statements-2) by [(35.1.4)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget) and [(35.1.3)](#equation-many-simultaneous-copies-of-the-weighted-spectral-a-uniform-upper-estimate-on-the). Since $e_{1/h}(v)\le\|P_hv\|$ on the unit sphere by inversion above $h$, the singular-value minimax principle gives the lower bound in [(35.1.1)](#equation-many-simultaneous-copies-of-the-weighted-spectral-statements). This order of the limits avoids a uniformity claim as $K\to\infty$ in [(35.1.4)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget).

<a id="part-many-simultaneous-copies-of-the-weighted-a-spectral-strengthening"></a>

#### (iv) A spectral strengthening

For the fixed base pair of [Lemma 35.1.1(iii)](#part-many-simultaneous-copies-of-the-weighted-simultaneous-transfer-at-unchanged-budget) let $R_*$ be row multiplication on the analytic closure in $L^2(\lambda_*)$, and $\sigma_*$ the spectral probability of $R_* R_*^*$ at $1$. For every continuous function $\phi$ on $[0,1]$,

<a id="equation-many-simultaneous-copies-of-the-weighted-spectral-a-spectral-strengthening"></a>

$$
\left\|V_N^*\phi(RR^*)V_N-
                 \left(\int\phi\,d\sigma_*\right)I_{{\cal C}_q}\right\|
                   \longrightarrow0.
\tag{35.1.6}
$$

 The same holds for $\mathbf1_{[0,h^2]}$ at any $0<h<1$ with $\sigma_*(\{h^2\})=0$.

Indeed for $\lambda_0>0$ minimize $\|v-Rx\|^2+\lambda_0\|x\|^2$. The value is the quadratic form of $\lambda_0(\lambda_0+RR^*)^{-1}$ by the normal equation, also in the base Hilbert space. Equivalently minimize $e_K(v)^2+\lambda_0 K^2$ over $0\le K\le1/\sqrt{\lambda_0}$, using $x=0$ for comparison. The base error is $b_K$ by density with slack. All the error functions are one-Lipschitz in $K$ by radial rescaling and row contraction, so a fixed finite net in that interval suffices in [(35.1.4)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget), including the trivial value at zero. This gives [(35.1.6)](#equation-many-simultaneous-copies-of-the-weighted-spectral-a-spectral-strengthening) for these resolvents by the uniform bound on the quadratic forms. The uniform closure of their linear span with constants is an algebra by partial fractions and taking limits at repeated parameters. It separates points, so is dense by Stone–Weierstrass. Continuous upper and lower approximations give the assertion for the projection at a continuity point.

For example take any $h_j\downarrow0$ with $h_j<1/2$. For each $j$ choose a base pair within $1/j$ of $B_z(1/h_j)$. Pick a continuity threshold $h'_j\in[h_j,2h_j]$ for that pair. Its base projected norm is at least $B_z(1/h_j)-1/j$ and at most $B_z(h_j^{-1/2})+2\sqrt{h_j}$ by the same ball estimates. Taking $N_j$ sufficiently large for [(35.1.6)](#equation-many-simultaneous-copies-of-the-weighted-spectral-a-spectral-strengthening) gives

$$
\|V_{N_j}^*P_{h'_j} V_{N_j}-B_z^2 I\|\longrightarrow0 .
$$

 This uses the whole rectangle of dimension $q(N_j)^2$, of which the first column of $q(N_j)$ targets belongs to $W$. Under $B_z>0$ it forces a simultaneous obstruction for every linear combination, with no selection of singular vectors by individual monomials.

<a id="part-many-simultaneous-copies-of-the-weighted-numerical-check"></a>

#### (v) Numerical check

The deterministic [NumPy calculation](../computations/weighted-matrix-copies.py) forms the shifted outer basis explicitly. It uses $q=2,\ \rho=|1+0.22(w/z)^2|^2/(1+0.22^2)$ on the torus and $F=(z^2-0.38,z^2w^2-0.54)/2.1$. Subtracting $w^2 F_1$ from $F_2$ gives a closed-bidisk gap at least $0.16/(2.1\sqrt2)$. The degrees, density bounds and conditional moments are admissible for every listed $N$. For $N=16,17,23,31,40$ the isometry and wandering errors were below $3\cdot10^{-16}$. For $\phi(x)=0.015/(0.015+x)$, the operator distances to the respective normalized traces times the identity were approximately $1.39\cdot10^{-3},1.39\cdot10^{-3},7.54\cdot10^{-5},1.39\cdot10^{-6},9.43\cdot10^{-9}$. This checks the implementation on one fixed pair. It does not estimate any supremum.

<a id="part-many-simultaneous-copies-of-the-weighted-remaining-issue"></a>

#### (vi) Remaining issue

An upper bound tending to zero on the $q(N)$-th singular value in [(35.1.1)](#equation-many-simultaneous-copies-of-the-weighted-spectral-statements) would suffice even if the first few directions were exceptional. For example, a uniform estimate $o(q(N))$ on ${\rm tr}(P_W P_h P_W)$ in the two successive limits would suffice. The argument supplies no such estimate. Amplification retains an arbitrarily chosen fixed problem through long stretches of $N$, and cannot by itself exclude positive $B_z$.

<a id="proposition-resolving-the-bottom-singular-scale-of-a-mixture"></a>

### Proposition 35.1.2. Resolving the bottom singular scale of a mixture

We extend [Theorem 3.3.2(iii)](finite-budgets-and-relaxed-moments.md#part-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests). We give a rank criterion for full division using relaxed laws and a stronger necessary condition for failure at equality. Neither condition for failure is excluded here.

<a id="part-resolving-the-bottom-singular-scale-of-the-finite-tests"></a>

#### (i) The finite tests

Use [Lemma 35.1.1(i)](#part-many-simultaneous-copies-of-the-weighted-statements), including the parent gap on the closed bidisk, degree and size bounds with $L(N)=N^{1/4}$, and $1\le q=q(N)=o(N^{1/4})$. Fix $0<r<1$, in particular $r=1/2$. Replace the exact moment condition on $\rho$ by **both** relaxed requirements of [(3.3.9)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on) and the preceding paragraph. Thus for all $h\in A,\ g\in A_{\Gamma_N}$,

$$
\left|\int zh\,\rho\,dm_2\right|\le r\|h\|_{2,\rho},
 \qquad \left|\int t^N g\,p\,dm\right|\le r\|g\|_{2,p}.
$$

 Write $X=X_a,\ T=(RR^*)^{1/2},\ Z=S^N|_X,\ W_k=X\ominus Z^kX$. Extend projections by zero on the orthogonal complement of $X$ in circle $L^2$. Let $\lambda(F)$ be the reciprocal infimum of algebra inverse norms. For $F=F_*(z^q,w^q)$, this is $\lambda(F_*)$ by substitution in one direction and averaging over rotations in the other. The average descends by polynomial approximation. Every test satisfies

<a id="equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests"></a>

$$
T\ge\lambda(F) I_X .
\tag{35.1.7}
$$

 Truncate multiplication by an algebra inverse on $X$. The resulting right inverse has norm at most the uniform column norm.

Let $l_j(T)$ denote the $j$-th **smallest** eigenvalue, set equal to 1 beyond the dimension. Then

<a id="equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests-2"></a>

$$
\lim_{N\to\infty}\inf_{F,\rho}l_{q(N)^2}(T)
                       =\inf_{F_*}\lambda(F_*).
\tag{35.1.8}
$$

 In particular, one uniform positive lower bound on this growing index for all sufficiently large $N$ would suffice for full division. This uses relaxed weights. The corresponding minimum singular value criterion on exact weights does not follow from this proof.

<a id="part-resolving-the-bottom-singular-scale-of-the-mixture-before-truncation"></a>

#### (ii) The mixture before truncation

Use a fixed base row $F_*$ and its norming law $\sigma$ from [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). The only needed property is

$$
\left|\int F_*G\,d\sigma\right|\le\lambda(F_*)\|G\|_{2,\sigma}.
$$

 Use a strictly positive polynomial density $b$ instead of $\sigma$, increasing the coefficient by any prescribed $\kappa>0$. Convolve by product Fejér kernels using independent rotations. Freezing the row costs at most the root mean square of its uniform rotation modulus times the output second norm, by Cauchy–Schwarz. Average the old estimate by Jensen. Mixing a fraction $\eta$ of Haar then costs at most $\sqrt\eta$ times the final norm. The approximants converge weakly, so finitely many additional fixed continuous integrals may be approximated at the same time.

Let $d$ be any strictly positive polynomial density of an exact slice probability. Use

$$
\rho_*=(1-r^2)d+r^2 b,\quad \rho=\rho_*(z^q,w^q),\qquad
  p=\rho\circ\gamma_N,\quad d_N=d(t^{Nq},t^{(N+1)q}),\quad
  b_N=b(t^{Nq},t^{(N+1)q}).
$$

 For all sufficiently large $N$ these satisfy both moment requirements at exactly $r$. In the exact summand, rotation averaging gives exact moments on the torus. On the curve the mean of each $z^{1+i}w^j d(z^q,w^q)$, $i,j\ge0$, is its torus mean, since both frequency lower bounds exceed $-N$. This handles every semigroup multiple by density. Both parts have mass one by the same alias calculation. Use Cauchy–Schwarz on the second part. The degree and size restrictions hold eventually for the fixed base data.

Use the rectangle ${\cal C}_q$ and isometry $V_N H=a(H\circ\gamma_N)$ from [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). With $v=V_N H,\ \|H\|_2=1$, define ambient vectors

$$
B=\frac{r^2 b_N}{p}v,\qquad
             A_0=\frac{(1-r^2)d_N}{p}v=v-B.
$$

 We have $\langle v,B\rangle=r^2,\ \|B\|\le r,\ \|A_0\|\le\sqrt{1-r^2}$ by rotation averaging and quadrature. All estimates are simultaneous on the entire unit sphere. In addition

<a id="equation-resolving-the-bottom-singular-scale-of-a-the-mixture-before-truncation"></a>

$$
P_X A_0\in W_q,\qquad
   \|R^*P_X B\|\le r(\lambda(F_*)+\kappa)+o_N(1).
\tag{35.1.9}
$$

 The first inclusion also holds with $W_1$ for $H$ in the $w$-only span. Indeed in the integral against $Z^q a(S)t^j$, $j\in\Gamma_N$, the discarded tail divided by $a$ has frequencies at least the conductor $c$ and pairs to zero with $(H\circ\gamma_N)d_N$ by degree. In the torus integral the first power after subtracting the exponent in $H$ stays strictly positive, and a second exponent above $-q$ surviving rotation is nonnegative. The alias argument still applies. With $w$-only targets the first shift 1 suffices.

For the second estimate take $x\in X^m,\ \|x\|=1$ and $g=x/a$ in the semigroup space as in [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). Since $f=F\circ\gamma_N$, again dropping the tail above the conductor in the pairing,

$$
\langle Rx,B\rangle
       =r^2\int fg\,\overline{H\circ\gamma_N}\,b_N\,dm .
$$

Write $\widetilde b=b(z^q,w^q)$. Apply [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test)'s product Fejér transfer $\mathcal J$ at degree $D=\lfloor N/4\rfloor$. Replacing the last integral by $\int \mathcal J(fg)\bar H\widetilde b\,dm_2$ costs $o_N(1)$. Indeed smoothing the test $H\widetilde b$ changes its torus second norm by at most $O_b(q/D)$ in the sense of the norm of the difference, by Parseval. The same norm of the difference holds on the curve by the degree bound. Use $\|fg\|_2\le1/\sqrt{\min\rho_*}$. The Jensen and uniform continuity estimates after [(35.1.5)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget-2) replace $\mathcal J(fg)$ by $F\mathcal Jg$ at cost $o_N(1)$ and give $\|\mathcal Jg\|_{2,\widetilde b}\le(1+o_N(1))/r$, since $p\ge r^2 b_N$. Split the analytic $\mathcal Jg$ into residue classes modulo $q$. Orthogonality for $\widetilde b$, the base estimate for $b$ and Cauchy–Schwarz against the coefficients of $H$ give [(35.1.9)](#equation-resolving-the-bottom-singular-scale-of-a-the-mixture-before-truncation). The data including $\kappa,b,d$ are fixed before $N\to\infty$.

<a id="part-resolving-the-bottom-singular-scale-of-forcing-multiplicity-at-the-minimum"></a>

#### (iii) Forcing multiplicity at the minimum

For [(35.1.8)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests-2) take a point $\omega$ with $\sigma\{w=\omega\}=0$. The analytic polynomial $Q=1-((1+\bar\omega w)/2)^L$ has $Q(\omega)=0$ and tends to 1 in $L^2(\sigma)$. For any $\epsilon>0$, first choose $L$, then smooth $\sigma$ and the exact law $dm(z)\,\delta_\omega(dw)$ as above so that

<a id="equation-resolving-the-bottom-singular-scale-of-a-forcing-multiplicity-at-the-minimum"></a>

$$
\|1-Q\|_{2,b}+\|Q\|_{2,d}<\epsilon .
\tag{35.1.10}
$$

Write $Q_N=Q(t^{Nq},t^{(N+1)q})$. Then $Q_N v\in X$ with no truncation eventually, and

<a id="equation-resolving-the-bottom-singular-scale-of-a-forcing-multiplicity-at-the-minimum-2"></a>

$$
\|B-Q_N v\|^2\le
          r^2\|1-Q\|_{2,b}^2+(1-r^2)\|Q\|_{2,d}^2
                      - (r^2-\|B\|^2).
\tag{35.1.11}
$$

 In fact this is equality by expanding the square and integrating the polynomials, including the factor $|H|^2$. Consequently $\|P_X B\|\ge\sqrt{r^2-\epsilon^2}-\epsilon$. This is a lower bound on the least singular value of the map $H\mapsto P_X B$. Its image therefore has dimension $q^2$ for small $\epsilon$. By [(35.1.9)](#equation-resolving-the-bottom-singular-scale-of-a-the-mixture-before-truncation) its largest Rayleigh quotient for $T^2$ is at most

$$
\left(\frac{r(\lambda(F_*)+\kappa)+o_N(1)}
                     {\sqrt{r^2-\epsilon^2}-\epsilon}\right)^2.
$$

 This proves [(35.1.8)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests-2) by min-max, first sending $N\to\infty$, then the auxiliary errors to zero for each fixed parent. The reverse bound is [(35.1.7)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests).

<a id="part-resolving-the-bottom-singular-scale-of-simultaneous-split-at-equality"></a>

#### (iv) Simultaneous split at equality

**Conditional consequence.** Suppose now there is failure with $s\le1$. Take **any** sequence $F_{*,j}$ with $\lambda_j=\lambda(F_{*,j})\to0$ and **any** exact slice laws for the other summands. We may keep strictly positive polynomial exact summands as given or smooth general ones arbitrarily finely. There exist smoothings $b_j$ of the norming laws, $\theta_j\downarrow0$, and cutoffs $h_j\downarrow0$ with $h_j/\lambda_j\to\infty$, such that the following holds for all sufficiently large $N$ depending on $j$. Write $E_j=\mathbf1_{[\lambda_j,(1+\theta_j)\lambda_j]}(T)$, $P_{h_j}=\mathbf1_{[0,h_j]}(T)$.

Uniformly on the unit sphere of the entire rectangle,

<a id="equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality"></a>

$$
\boxed{\quad \|B\|=r+o(1),\quad
    \|E_j v-B\|+\|P_{h_j}v-B\|+\|P_{W_q}v-A_0\|=o(1).\quad}
\tag{35.1.12}
$$

 The last assertion holds also with $W_1$ on the $w$-only span. In particular, the integrated squared magnitude captured at the bottom scale tends to exactly $1/4$ at $r=1/2$. The density overlap $\int r^2 b_N(1-r^2)d_N/p\,dm$ tends to zero, by taking $H=1$. These are necessary properties in the equality case. The rank conclusion alone in [(35.1.8)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests-2) is unconditional.

To prove [(35.1.12)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality), first obtain algebra scalars $Q\in zA,\ 1-Q=F_*J$ with

<a id="equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality-2"></a>

$$
\sup_{d}\|Q\|_{2,d}=o(1),\qquad \|Q\|_\infty\le 2,\qquad
             \lambda_j(1+\|J\|_\infty)=o(1),
\tag{35.1.13}
$$

 using slowly improving uniform budgets. Indeed take $W=(1-F_*H_0)/s'\in zA$, $\|W\|_\infty\le1$, with $s'>1$ tending to 1, using the common budget at each step. Put $a_0=1/s'$, $t_0=1-\sqrt{1-a_0}$, and use

$$
Q=\frac{(1-t_0 a_0)W}{a_0(1-t_0 W)}.
$$

 Thus $1-Q=(1-s'W)/(1-t_0 W)$ and $\|Q\|_\infty\le(1-t_0 a_0)/(a_0(1-t_0))=1+o(1)$. The exact-law norm squared of $Q$ is bounded by $(1-t_0 a_0)^2/[a_0^2(1-t_0^2)]$, since $\|1/(1-t_0 W)\|_{2,d}^2\le(1-t_0^2)^{-1}$ by integrating the real part of $(1+t_0 W)/(1-t_0 W)$. Take $s'\downarrow1$ sufficiently slowly for [(35.1.13)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality-2). In the smoothed norming law with $\kappa_j=o(\lambda_j)$, one has $\int Q b_j\,dm_2=1+o(1)$ by [(35.1.13)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality-2). Thus $\|1-Q\|_{2,b_j}=o(1)$ using the sharper uniform bound $1+o(1)$. Replace $Q$ by a polynomial in $zA$ with uniform error $o(1)$ when applying [(35.1.11)](#equation-resolving-the-bottom-singular-scale-of-a-forcing-multiplicity-at-the-minimum-2). It follows that $\|B\|=r+o(1)$ and ${\rm dist}(B,Z^qX)=o(1)$. Hence $P_{W_q}v=A_0+o(1)$ by [(35.1.9)](#equation-resolving-the-bottom-singular-scale-of-a-the-mixture-before-truncation) and ${\rm dist}(A_0,X)=o(1)$. The assertion on the smaller span follows identically.

Choose $N$ large enough at each $j$ for the transfer error in [(35.1.9)](#equation-resolving-the-bottom-singular-scale-of-a-the-mixture-before-truncation) to be $o(\lambda_j)$. Then

$$
0\le \|R^*P_X B\|^2/\lambda_j^2-\|P_X B\|^2=o(1)
$$

 uniformly. By [(35.1.7)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests) and spectral integration, $\|(I-E_j)B\|=o(1)$ for some $\theta_j\downarrow0$ sufficiently slowly, also using the small distance to $X$. The complementary term satisfies

$$
\|P_{h_j}A_0\|\le o(1)+h_j\|J\|_\infty .
$$

 Indeed $A_0$ differs by $o(1)$ from the truncation of $(1-Q_N)v$ with the original analytic $Q$, and this truncation is $R$ applied to the truncation of $J_Nv$. Choose $h_j$ between the scales $\lambda_j$ and $1/(1+\|J\|_\infty)$ using [(35.1.13)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality-2), passing to a subsequence for monotonicity if necessary. Alternatively first choose nondecreasing uniform bounds for $1+\|J\|_\infty$ diverging sufficiently slowly that their product with $\sup_{i\ge j}\lambda_i$ tends to zero, then take the geometric mean of the reciprocal bound and that supremum. This proves [(35.1.12)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality) on the full sequence.

<a id="part-resolving-the-bottom-singular-scale-of-limit-of-the-test"></a>

#### (v) Limit of the test

A proof by spectral separation would have to rule out the required multiplicity for **all** admissible parents and relaxed weights. No uniform upper estimate on that multiplicity is obtained by increasing $q$. In particular the density lower bound and degree required in the approximation of a norming law may deteriorate arbitrarily with the parent. The proof above fixes them before passing to large $N$, and cannot impose $N$ comparable to the reciprocal inverse norm.

<a id="lemma-coupled-energy-for-commuting-scalar-data"></a>

### Lemma 35.1.3. Coupled energy for commuting scalar data

This result concerns a limitation on the use of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) in [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a). The missing hypothesis in this example is the vanishing error for the **whole row** in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Uniform division and strictness remain open.

<a id="part-coupled-energy-for-commuting-scalar-data-statement-and-conventions"></a>

#### (i) Statement and conventions

Use normalized Haar measures, $dA_0=dx\,dy/\pi$, $\ell(b)=\log(1/|b|^2)$ and Euclidean norms. On the analytic closure $H=\overline{A(\mathbb D^2)}^{\,L^2(\mu)}$ use the Wold model of $M_z$, with wandering space $W$, $1\leftrightarrow X$ and $M_g\leftrightarrow A_g$. Let $\mathbb E_b$ denote Poisson averaging in the first coordinate and $d\mu_b=P_b(z)d\mu$. For a finite algebra row $g$ put

$$
D_g(b)^*=A_g(b)^*X(b)-\mathbb E_b[A_g^* X],\qquad
 I(g)=\int_{\mathbb D}\ell\,\|A_g'(b)D_g(b)^*\|^2dA_0(b).
$$

There are scalar bidisk polynomials $f$, rows $F=(\delta,\sqrt{1-\delta^2}\, f)$ with $\delta=1/2$ and $\delta\le |F|\le1$ on the **closed** bidisk, and probabilities $\mu$ with strictly positive trigonometric polynomial densities and Haar first marginal, varying along a sequence, with the following properties.

- The first coordinate satisfies [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) with $x_0=\|X(0)\|^2=o(1)$ and $\sup_{b,\|g\|_\infty\le1}\|D_g(b)\|=o(1)$, allowing arbitrary finite row length. The columns $H_b$ with $Q_b=F H_b$ are uniformly bounded, $Q_b(b,w)=1$, and $\operatorname{dist}(Q_b,[0,1])=o(1)$ uniformly on the closed bidisk.

- The coupled energy satisfies

  <a id="equation-coupled-energy-for-commuting-scalar-data-statement-and-conventions"></a>

  $$
  I(f)\to 1/6,\qquad
            I(F)\to (1-\delta^2)^2/6=3/32 .
  \tag{35.1.14}
  $$

   In particular this exceeds $c_\delta^4/4$ for the gap constant in [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors), where $c_\delta\le\delta$ by testing the constant row $(\delta,0)$. The exact pointwise gap of $A_F(b)^*$ has infimum $\delta$ since $A_f(0)=0$.

- For each fixed integer $r\ge1$, $f^r$ satisfies the dual annihilation and small conditional error in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), without a gap. For $F$ the infimum of that conditional error tends to $\delta$. In particular $\|M_F^*1\|\to\delta$, so [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) fails. The row has the constant inverse $(1/\delta,0)^t$.

The example tests the use of the projection conclusions in isolation. The matrix example in [Proposition 36.1.1(vii)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a-quantitative-obstruction) and [Proposition 40.1.6](harmonic-metrics-and-kernel-projections.md#proposition-a-noncommuting-complex-with-harmonic-transport) exhibit different obstructions with noncommuting blocks. [Proposition 40.1.3](harmonic-metrics-and-kernel-projections.md#proposition-a-slow-vector-on-commuting-symbols) has commuting symbols and a scalar generator with zeros. The construction below uses ordinary scalar algebra multipliers throughout. It requires neither an endpoint assumption nor the existence of a failure sequence.

<a id="part-coupled-energy-for-commuting-scalar-data-an-atomic-computation"></a>

#### (ii) An atomic computation

Let $M=n\to\infty,\ K=nM,\ N_j=(4M)^j,\ P_j=MN_j$ for $1\le j\le n$. The integer $P_j$ here is an exponent. Index $i=(j,k)$ with $0\le k<M$, and take $\omega_k=\exp(2\pi i k/M)$. Assign the $K$-th roots of unity $u_i$ bijectively to the indices. Put

<a id="equation-coupled-energy-for-commuting-scalar-data-an-atomic-computation"></a>

$$
x_i(z)=\frac1{M\sqrt n}\sum_{a=0}^{M-1}\bar\omega_k^a z^{aN_j},
\qquad
 p_i(w)=\left(\frac1K\sum_{l=0}^{K-1}(\bar u_i w)^l\right)^2,
\qquad
 f(z,w)=\sum_{i=(j,k)} p_i(w)z^{P_j}.
\tag{35.1.15}
$$

 Orthogonality gives $\sum_k|x_{j,k}|^2=1/n$ and $\sum_i|p_i|=1$ on their respective circles, while $p_i(u_l)=\mathbf1_{i=l}$. Thus $\|f\|_\infty\le1$ by the maximum principle and the row has the required gap.

First use $\mu_0=\sum_i |x_i(z)|^2 dm(z)\delta_{u_i}(dw)$. The map $h\mapsto (x_i h(z,u_i))_i$ realizes the analytic closure as the whole direct sum of $K$ scalar Hardy spaces. Indeed each $x_i$ has all zeros on the circle and is outer. Equivalently, multiplication by a factor $1-\bar v z$, $|v|=1$, has dense range, since a vector orthogonal to that range would have Taylor coefficients of constant modulus. Products retain density. The $p_i$ separate the summands. This is a Wold model with $X=(x_i)_i$ and diagonal $A_f$ having entries $z^{P_j}$. Every frequency in $x_i$ is less than $P_j$. Consequently $M_{f^r}^*1=0$ for $r\ge1$.

For a positive integer $r$, the $i$-th coordinate of $D_{f^r}(b)^*$ is

$$
\frac1{M\sqrt n}\sum_{a<M}\bar\omega_k^a
       \bar b^{\,rP_j-aN_j}(|b|^{2aN_j}-1).
$$

 Indeed the harmonic extension in its definition has only strictly negative boundary frequencies. Write $T_r=A_{f^r}'D_{f^r}^*$. For positive integers $r,s$, orthogonality in $k$ and $\int_{\mathbb D}\ell |b|^{2l-2}dA_0=l^{-2}$ for $l>0$ give

<a id="equation-coupled-energy-for-commuting-scalar-data-an-atomic-computation-2"></a>

$$
\begin{aligned}
 \int_{\mathbb D}\ell\, T_s^*T_r\,dA_0
   &=\frac{rs}{M}\sum_{a=0}^{M-1}
     \left[\frac1{(r+s-a/M)^2}-\frac2{(r+s)^2}
                     +\frac1{(r+s+a/M)^2}\right]\\
   &\longrightarrow
      U_{rs}:=\frac{2rs}{(r+s)^2((r+s)^2-1)}.
\end{aligned}
\tag{35.1.16}
$$

 In the product with the same index $a$, the two angular frequencies are both $aN_j-1$. Apart from the common factor $1/(nM^2)$, the radial factor before expanding the square is $rsP_j^2 |b|^{2((r+s)P_j-aN_j)-2}(1-|b|^{2aN_j})^2$. The last line follows by integrating the bracket from 0 to 1 in the variable $a/M$. In particular $U_{rr}=1/(2(4r^2-1))$. The constant block in $F$ contributes zero and $A_F'D_F^*=(1-\delta^2)T_1$.

The scalar mixed term in the Green calculation of [Proposition 36.1.1(vii)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a-quantitative-obstruction) also has an explicit value. For the same frequency $a$ the factor from differentiating $x_i$ is $aN_j$, and the radial power before multiplying by $|b|^{2aN_j}-1$ is $|b|^{2rP_j-2}$. Thus

$$
\int_{\mathbb D}\ell\,(X')^*T_r\,dA_0
 =\frac1M\sum_{a=0}^{M-1}\frac{ra}{M}
    \left[\frac1{(r+a/M)^2}-\frac1{r^2}\right].
$$

 At $r=1$ its limit is $\int_0^1 x((1+x)^{-2}-1)dx=\log 2-1$. For the whole row $F$ the limit is $(1-\delta^2)(\log 2-1)$.

For the row $F^{\otimes q}$ of all ordered products of $q$ entries, the vector in the integral is $\sum_{r=1}^q b_{q,r}T_r$, where $b_{q,r}=\binom qr\delta^{2(q-r)}(1-\delta^2)^r$. For each fixed $q$ the limiting energy in this atomic model is $\sum_{r,s=1}^q b_{q,r}b_{q,s}U_{rs}>0$. The adjoint norm on 1 is $\delta^q$, and the gap also drops to $\delta^q$. Increasing the power does not keep the prescribed gap.

<a id="part-coupled-energy-for-commuting-scalar-data-slice-filters-at-every-center"></a>

#### (iii) Slice filters at every center

For $b\in\mathbb D$ call a group $j$ unresolved if $N_j(1-|b|)\ge1$. Let $U$ denote those groups and $a_b=\#U^c/n$. Uniformly in $b$,

<a id="equation-coupled-energy-for-commuting-scalar-data-slice-filters-at-every-center"></a>

$$
d_b:=\sum_i|x_i(b)|^2
 =\frac1{nM}\sum_j\sum_{a=0}^{M-1}|b|^{2aN_j}
 =a_b+O(1/M+1/n).
\tag{35.1.17}
$$

 For $j\in U$ the sum over $a$ is bounded by $1/(1-e^{-2})$. Among the other groups at most one has $MN_j(1-|b|)>1$. The normalized deficit for each remaining group is bounded by $2MN_j(1-|b|)$, with bounded geometric sum.

Take $\alpha=(\log M)^{-1/2}$, $\beta=K^{-3}$ and, for large $M$,

<a id="equation-coupled-energy-for-commuting-scalar-data-slice-filters-at-every-center-2"></a>

$$
\begin{aligned}
 q_i(w)&=1-(1-\bar u_i w)^\beta,\\
 B_{i,b}(z)&=\frac{(1-\bar\omega_k z^{N_j})^\alpha}
                    {(1-\bar\omega_k b^{N_j})^\alpha}
                                            \quad(j\in U),\\
 Q_b(z,w)&=1-\sum_{i=(j,k),\, j\in U}q_i(w)(1-B_{i,b}(z)),
 \qquad H_b=(Q_b/\delta,0)^t .
 \end{aligned}
\tag{35.1.18}
$$

 Use the principal powers continuous at zero. The denominator before taking its power has modulus at least $1-e^{-1}$. Thus $B_{i,b}$ is within $C\alpha$ of $[0,1]$, by the bounds on modulus and argument of these powers. Also $q_i$ is within $C\beta$ of that interval. At any $w$ in the closed disk, all except a closest $u_i$ have distance at least $c/K$ from $w$, and their $|q_l(w)|$ sum to at most $C K\beta\log K$, by the logarithm formula. Therefore $Q_b$ has distance $O(\alpha+K\beta\log K)$ from $[0,1]$ uniformly, and $Q_b(b,w)=1$.

At $w=u_i$ the value of $Q_b$ differs by $O(K\beta\log K)$ from 1 if $j\notin U$ and from $B_{i,b}$ otherwise. On the unresolved groups the pushforward of $P_b\,dm$ by $z^{N_j}$ is the Poisson law at $b^{N_j}$, with bounded density. For $K_M(v)=M^{-1}|\sum_{a<M}v^a|^2$,

$$
\int K_M(v)|1-v|^{2\alpha}dm(v)\le C M^{-2\alpha}=o(1).
$$

 Indeed use $K_M(e^{it})\le C\min(M,1/(Mt^2))$ on $[-\pi,\pi]$, splitting at $1/M$ and taking $2\alpha\le1/2$. Since $|x_i|^2=K_M(\bar\omega_k z^{N_j})/(nM)$, summation shows that $Q_b$ differs from the resolved-group indicator in $L^2(P_b\mu_0)$ by $o(1)$, uniformly in $b$.

<a id="part-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion"></a>

#### (iv) Regularization and the full projection conclusion

For each fixed $n=M$ replace $\mu_0$ by

<a id="equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion"></a>

$$
\mu=\tau m_2+(1-\tau)\sum_i |x_i(z)|^2dm(z)\nu_i(dw),
  \qquad d\nu_i=K_L(\bar u_i w)dm(w),\quad 0<\tau<1,
\tag{35.1.19}
$$

 where $L$ will be large and $\tau$ small. This gives the stated regularity and first marginal. For any fixed $n$, differences $Q_b(z,w)-Q_b(z,u_i)$ tend to zero in $L^2(\nu_i)$ as $L\to\infty$, uniformly in $b,z,i$, by continuity of the finitely many $q_l$ and boundedness of the coefficients $1-B_{l,b}$. Thus we can make this extra error at most $1/n$. The Haar term contributes $O(\tau)$ to bounded means. In particular, uniformly in $b$,

<a id="equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion-2"></a>

$$
\int Q_b\,d\mu_b=a_b+o(1),\qquad
 J_b:=\int |Q_b|^2d\mu_b=a_b+o(1),\qquad
 \int\operatorname{dist}(Q_b,\{0,1\})^2d\mu_b=o(1).
\tag{35.1.20}
$$

To identify the Wold profile for the new law, embed $H$ isometrically in a vector Hardy space by

$$
Jh=\left(\sqrt\tau\,h,\ (\sqrt{1-\tau}\,x_i h)_i\right)
 \ \in H_z^2\left(L^2(dm_w)\oplus\bigoplus_i L^2(\nu_i)\right).
$$

 The formula holds first for polynomials and extends by density. The embedding intertwines the shifts, so in Wold coordinates it is multiplication by an analytic contraction $\Theta$, isometric a.e. on the boundary. Indeed the images of constant wandering vectors determine $\Theta$ by shift commutation, and their boundary pairings are constant by orthogonality of shifts, using separability. The contractive bound follows by Poisson averaging. Thus

$$
\tau+(1-\tau)d_b=\|\Theta(b)X(b)\|^2
          \le \|X(b)\|^2 \le J_b .
$$

 The upper estimate uses $A_{Q_b}(b)=I$, since $1-Q_b$ is divisible by $z-b$ in the algebra, and the Poisson formula for $A_{Q_b}X$. Indeed boundary fiber pairings of analytic vectors in the Wold model are the physical pairings integrated in the second coordinate. This follows on testing their Fourier coefficients with shifts, using Haar first marginal. In particular $\|X\|=1$ a.e. on the circle. By [(35.1.17)](#equation-coupled-energy-for-commuting-scalar-data-slice-filters-at-every-center), [(35.1.20)](#equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion-2) and the exact variance identity,

<a id="equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion-3"></a>

$$
x_b=\|X(b)\|^2=a_b+o(1),\qquad
 \mathbb E_b\|A_{Q_b}X-X(b)\|^2=J_b-x_b=o(1).
\tag{35.1.21}
$$

 This proves the first two lines of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), including $x_0=o(1)$. For each fixed regular test radial Hardy convergence gives $x_{r\zeta}\to1$ a.e. as $r\uparrow1$.

For the last line, let $v$ be a constant unit vector of $W^d$ and $g$ any contractive algebra row of length $d$. The scalar bound $|1-Q_b|^2\le\Re(1-Q_b)+o(1)$ gives

$$
\mathbb E_b\|(I-A_{Q_b}^{\oplus d})v\|^2=o(1)
$$

 by the fiber pairing and $A_{Q_b}(b)=I$, with no factor $d$. Insert $A_{Q_b}$ in $\mathbb E_b X^* A_g v$ at cost $o(1)$ by commuting through $A_g$ and using Cauchy–Schwarz. Replacing $X^* A_{Q_b} A_g v$ in that pairing by $(A_{Q_b}X)^* A_g v$ costs at most $2\|\Im Q_b\|_\infty=o(1)$ by the same physical fiber pairing. Finally [(35.1.21)](#equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion-3) and the Poisson formula give

$$
\mathbb E_b X^* A_g v=X(b)^* A_g(b)v+o(1).
$$

 The errors are uniform over $b,g,v,d$. Thus the small discrepancy input of [(24.4.15)](ordered-paths-and-singular-tests.md#equation-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a) holds, and $X\to0$ uniformly on compact subdisks by [(35.1.17)](#equation-coupled-energy-for-commuting-scalar-data-slice-filters-at-every-center), [(35.1.21)](#equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion-3). In particular the directional argument there and the normalization argument in [Proposition 24.4.4(i)](ordered-paths-and-singular-tests.md#part-normalized-directions-and-the-boundary-distribution-a-normalization-estimate) apply to this $X$. This does not assert small discrepancy for all vectors in these spaces.

<a id="part-coupled-energy-for-commuting-scalar-data-retaining-the-energy-and-checking-the-dual-error"></a>

#### (v) Retaining the energy and checking the dual error

Fix $n$ first. Write $e_i$ for the unit constant in component $L^2(\nu_i)$ of the target of $J$. As $L\to\infty,\ \tau\to0$, $\operatorname{dist}(e_i,JH)\to0$ in Hardy norm. To see this, choose a polynomial $h_i(z)$ with $x_i h_i$ near 1 in scalar Hardy norm, then use $h_i p_i$ as input to $J$. Each of the finitely many other components tends to zero and the Haar term has norm $O_{h_i}(\sqrt\tau)$. The projection of $e_i$ onto $JH$ is $\Theta v_i$ for $v_i=\Theta(0)^* e_i$, by the constant Fourier coefficient. Hence

$$
\|\Theta v_i-e_i\|_2=o(1),\quad
   v_l^*v_i=\mathbf1_{i=l}+o(1),\qquad
   X=\sum_i x_i v_i+o_{H^2}(1).
$$

 Here and through the compact-radius argument the errors tend to zero at fixed $n$. The last estimate follows by applying $\Theta$ and using the formula for $J1$.

For each fixed $r\ge1$, multiplication by $f^r$ after embedding agrees with $A_{f^r}$ before embedding. On $e_i$ that physical multiplier tends in second norm to $z^{rP_j} e_i$, by continuity and concentration. Thus

$$
A_{f^r}v_i=z^{rP_j}v_i+o_{H^2}(1),\qquad
 A_{f^r}^*v_i=\bar z^{\,rP_j}v_i+o_{L^2}(1)
$$

 on the circle. The second assertion follows by expanding its squared error, using contractivity and the first assertion in the cross term. By Poisson extension and Cauchy estimates, on each compact subdisk $A_{f^r}'(b)v_i$ has the indicated diagonal derivative up to $o(1)$. Also $D_{f^r}(b)^*$ agrees there up to $o(1)$ with the sum of the atomic coordinates from [Lemma 35.1.3(ii)](#part-coupled-energy-for-commuting-scalar-data-an-atomic-computation) times $v_i$. Indeed the adjoint products on the boundary follow from the last display and the bounded scalar $x_i$, and interior products use each factor separately. The operator derivative has bounded norm on that compact disk by Cauchy, independently of regularization. These facts and the asymptotic orthonormality give convergence of all the indicated squared integrals on that disk since $\ell$ is integrable there.

For **fixed** $n$ there is also uniform control of the outer annulus as $L,\tau$ vary. Indeed $1\perp z^{d+1}H$ for $d=(M-1)N_n$, since the first-coordinate frequencies of the density in [(35.1.19)](#equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion) lie in $[-d,d]$. The same orthogonality holds for the atomic law. Hence $X$ is a Wold polynomial of degree $\le d$, and $\|X'\|_\infty\le C_n$ by the coefficient bound from $\|X\|_2=1$. For any contractive row $g$, Poisson extension and Cauchy–Schwarz give

$$
\|D_g(b)^*\|
  =\left\|\mathbb E_b[A_g(\zeta)^*(X(b)-X(\zeta))]\right\|
  \le C_n\big(\mathbb E_b|\zeta-b|^2\big)^{1/2}
  =C_n(1-|b|^2)^{1/2}.
$$

 Since $\|A_g'(b)\|\le C/(1-|b|)$, the integrand of $I(g)$ including $\ell$ is bounded by a constant depending only on $n$ on $1/2\le|b|<1$. The mixed integrands with $X'$ or another $T_s$ have the same property. On compact subdisks the approximation for $X$ above also passes to its derivative by Cauchy's formula. This proves convergence to the atomic integrals on the whole disk at each fixed $n$.

For each $n$ now choose $L,\tau$ for [(35.1.20)](#equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion-2), with $\tau\le1/n$, and for agreement to within $1/n$ of the atomic integrals for $f^r,F^{\otimes q}$, the mixed products in [(35.1.16)](#equation-coupled-energy-for-commuting-scalar-data-an-atomic-computation-2) and the scalar mixed terms for $1\le r,s,q\le n$. Only then let $n\to\infty$. This proves [(35.1.14)](#equation-coupled-energy-for-commuting-scalar-data-statement-and-conventions), the limits [(35.1.16)](#equation-coupled-energy-for-commuting-scalar-data-an-atomic-computation-2) and the stated scalar mixed and tensor energy limits for the regular examples. No uniform outer-annulus estimate in $n$ is used.

One may additionally require $\|X-\sum_i x_i v_i\|_2\le1/n$ and the Gram matrix of the $v_i$ within $1/n$ of the identity in operator norm. Then the coefficient dispersion in [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) holds as well. The positive frequencies of one group lie between $N_j$ and $(M-1)N_j$, so any positive octave meets at most one group. Its total squared norm in the atomic model is at most $1/n$. The Gram estimate and the second-norm approximation transfer this bound up to $o(1)$.

Finally view [(35.1.19)](#equation-coupled-energy-for-commuting-scalar-data-regularization-and-the-full-projection-conclusion) as a law with a mixture label. On label $i$ replace $f^r$ by $z^{rP_j}$, and on the Haar part keep $f^r$. The resulting scalar annihilates algebra tests in the integral, by the maximum frequency of $|x_i|^2$ in the first variable and the positive $z$-powers of $f$. Condition this replacement on $(z,w)$ and subtract it from $f^r$ to obtain an error $E_r$. By conditional Jensen,

$$
\operatorname*{ess\,sup}_{z}
       \int |E_r|^2d\mu_z
 \le \max_i\sup_{|z|=1}
       \int |f(z,w)^r-z^{rP_j}|^2d\nu_i(w)\longrightarrow0
$$

 at fixed $n,r$, by uniform continuity. Impose this bound $\le1/n$ for $r\le n$ when choosing $L$. This verifies the small error assertion for each fixed power and yields $\|M_{f^r}^*1\|\to0$. For $F$ the error $(\delta,\sqrt{1-\delta^2}E_1)$ works, and the first constant test forces every admissible error to have first component of mean $\delta$. Its conditional bound is therefore at least $\delta$. The norm of $M_F^*1$ follows by taking the two components in the Hilbert sum. In particular no choice with the error $\rho$ of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) can give $\rho\sup_b\|H_b\|_\infty=o(1)$, since every slice lift with $Q_b(b,w)=1$ has norm at least 1.

<a id="part-coupled-energy-for-commuting-scalar-data-numerical-check-and-scope"></a>

#### (vi) Numerical check and scope

As a separate check of the normalization in [(35.1.16)](#equation-coupled-energy-for-commuting-scalar-data-an-atomic-computation-2), substitute $x=P_j\log(1/|b|^2)$ and sum the squared moduli over $k$ before using Fourier orthogonality. The radial integrand after combining the groups, at any fixed angle $t$ of $b^{N_j}$, is

$$
\frac{rs\,x e^{-(r+s)x}}{M^2}
 \sum_{k=0}^{M-1}\left|
 \sum_{a=0}^{M-1}e^{ia(t-2\pi k/M)}
         (-2\sinh(xa/(2M)))\right|^2 .
$$

 With $t=0.371$, composite Simpson quadrature on $[0,48]$ with 8192 equal subintervals, $M=4,8,16,32$ and $(r,s)=(1,1),(1,2),(2,2),(2,3)$, the largest absolute difference from the finite sum in [(35.1.16)](#equation-coupled-energy-for-commuting-scalar-data-an-atomic-computation-2) was below $7.5\cdot10^{-11}$. This checks the finite computation only. The limiting assertions use the proof above.

The open issue is an estimate using the small adjoint error and the gap for the **same full row**. One can ask whether the mixed terms $\int\ell\,\langle X',A_F'D_F^*\rangle dA_0$ admit a cancellation using that $P_+(A_F^*X)$ is small in every component. The all-center bounds alone permit [(35.1.14)](#equation-coupled-energy-for-commuting-scalar-data-statement-and-conventions).

<a id="criterion-ranks-in-narrow-singular-value-intervals"></a>

### Criterion 35.1.4. Ranks in narrow singular value intervals (conditional)

Under $S_z\le1$, a nonempty low singular space of the actual curve matrices forces many singular values in every fixed relative interval immediately above the cutoff. At equality in the relaxed moment test the spectral weight of those additional directions can nevertheless tend to zero. We also give a necessary Fourier tail bound at that endpoint.

<a id="part-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses"></a>

#### (i) Statement and hypotheses

Fix $m\ge1,\ 0<\delta<1$, let $A=A(\mathbb D^2)$, and use all rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**. Use Euclidean norms and normalized Haar measures. The hypothesis throughout is

$$
s=S_z(m,\delta)=\lim_{K\to\infty}\sup_F
 \inf_{\|H\|_\infty\le K,\ 1-FH\in zA}\|1-FH\|_\infty\le1.
$$

 No strict bound or uniform inverse is assumed.

Use [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget) and [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). Take $N\ge2,\ \gamma_N(t)=(t^N,t^{N+1}),\ \Gamma=\langle N,N+1\rangle,\ c=N(N-1)$. For any strictly positive trigonometric polynomial $p$ on the circle of mean one, write $p=|a|^2$ with $a$ the outer polynomial, $a(0)>0$. Let $S$ shift the monomials below degree $c$ forward, discarding the last output. Put

$$
X=a(S)\operatorname{span}\{t^j:j\in\Gamma,\ j<c\},\quad
 M_b=(b\circ\gamma_N)(S)|_X,\quad Z=M_z,\quad
 R=M_F:X^m\longrightarrow X,\quad B=RR^* .
$$

 Matrices of multipliers are interpreted entrywise. This calculus is multiplicative by semigroup invariance and triangular truncation. It is contractive also for rows and columns by orthogonal compression of boundary multiplication. Some entry of $F$ has nonzero constant term and gives an invertible triangular truncation on $X$, so $B>0$. Also $Z^{N-1}=0$.

Write $P_h=\mathbf1_{[0,h^2]}(B)$, $d_h=\operatorname{rank} P_h$. For every $\tau>0,\ 0<\alpha<1$ we claim

<a id="equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses"></a>

$$
\boxed{\displaystyle
 \lim_{h\downarrow0}\ \inf_{\substack{N,F,p\\ d_h>0}}
 \frac{d_{(1+\tau)h}-d_h}{d_h^\alpha}=+\infty .}
\tag{35.1.22}
$$

 An empty infimum is $+\infty$. In particular no fixed relative gap above a nonempty low cluster persists down to zero. There is no moment restriction in [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses). [Criterion 35.1.4(vi)](#part-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-the-fourier-tail) adds the hypotheses for the weighted target.

<a id="part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent"></a>

#### (ii) A commuting family from the parent

Fix $0<\epsilon<1$. We need the bounded ratio cases of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), with the power estimate of [Theorem 2.8.2](duality-and-the-slice-norm.md#theorem-sharp-control-of-the-second-coefficient). Choose a polynomial $\psi$ fixing 0 and 1 and mapping $|v|\le1+\xi$ to within $\epsilon$ of $[0,1]$ for some $\xi>0$. Indeed $1-(1-v)^\theta$ has that property with strict slack on the unit disk for small positive $\theta$, since $1-v$ has argument of modulus at most $\pi/2$ away from zero. Approximate in the disk algebra, correct the two endpoint values by an affine term and enlarge the disk slightly.

For $i\ge1$, [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $n=i,D=2i$ gives

$$
p_i=z^i H_i,\qquad z^i(1-p_i)=FG_i,\quad
 \|H_i\|_\infty\le1+\xi,\qquad \|G_i\|_\infty\le C_\xi .
$$

 Set $q_i=\psi(p_i)$, $q_0=1$. We have

$$
q_i=z^i b_i,\quad \|b_i\|_\infty\le1+\epsilon,\qquad
 z^i(1-q_i)=FJ_i,\quad \|J_i\|_\infty\le C_\epsilon,
$$

 by scalar polynomial division at 0 and 1 and the boundary norm, including $b_0=1,J_0=0$. Here and below these constants can depend on $m,\delta$.

For $i\le j$, $q_j(1-q_i)=Fz^{j-i}b_jJ_i$. The differences $q_i-q_{i+1}$ also have uniformly bounded lifts through $F$. In fact solve $z^i=FU+z^{i+1}V$ at bounded cost by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), valid also at $i=0$. Then

$$
q_i(1-q_{i+1})=F b_i[U(1-q_{i+1})+VJ_{i+1}].
$$

 Subtract the reverse product. These estimates use the same family $q_i$ for every pair of indices.

Let $T_i=M_{q_i}^*$, $0\le i\le N-1$. They commute, $T_0=I,\ T_{N-1}=0$. By the boundary compression, $\|T_i\|,\|I-T_i\|\le1+\epsilon$ and $\|T_i-T_i^*\|\le2\epsilon$. Fix $h>0$ and put $P=P_h,\ E=P_{(1+\tau)h}-P,\ Q=I-P-E$. Taking adjoints of the lifts and using $\|R^*P\|\le h$ gives, with $\kappa=C_\epsilon h$ independent of $N,F,p$,

<a id="equation-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent"></a>

$$
\|(I-T_i)T_jP\|\le\kappa\quad(i\le j),\qquad
 \|(T_i-T_{i+1})P\|\le\kappa .
\tag{35.1.23}
$$

A second estimate controls escape past the whole interval. The identity $R^*T_i=T_i^{\oplus m}R^*$ gives

$$
\|B^{-1/2}(BT_i-T_i^*B)B^{-1/2}\|\le 2\epsilon,
$$

 since $R^*B^{-1/2}$ is isometric. Write $U=QT_iP,\ V=QT_i^*P$ and $B_H,B_L$ for the restrictions to $QX,PX$. For nonzero blocks the preceding estimate gives $B_H U-VB_L=B_H^{1/2}J B_L^{1/2}$ with $\|J\|\le2\epsilon$. Multiply on the left by $B_H^{-1}$ and use $\|V-U\|\le2\epsilon$ to obtain

<a id="equation-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent-2"></a>

$$
\|U\|\le\frac{\|U\|+2\epsilon}{(1+\tau)^2}
                  +\frac{2\epsilon}{1+\tau},
 \qquad \boxed{\ \|QT_iP\|\le2\epsilon/\tau.\ }
\tag{35.1.24}
$$

 The last inequality is trivial for an empty block. No inverse singular value enters the bound.

<a id="part-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices"></a>

#### (iii) Subspaces associated with intervals of indices

Take $0<b<10^{-4}$, followed by $0<\epsilon\le b\min(1,\tau)/128$, followed by $h$ sufficiently small that $\kappa\le b/128$. For $0\le i\le j\le N-1$, write

$$
D=T_i-T_j,\qquad C_{ij}=P(\Re D)P|_{PX},\qquad
 r(i,j)=\#\{\text{eigenvalues of }C_{ij}\ge b\}
$$

 with multiplicities. We use $\Re T=(T+T^*)/2$.

For the spectral subspace $L$ of $C_{ij}$ in $[b,2b]$, the map $ED:L\to EX$ is injective. Every unit $y$ in its image satisfies

<a id="equation-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices"></a>

$$
\|(I-T_l)y\|\le20\sqrt b\quad(l\le i),\qquad
 \|T_u y\|\le20\sqrt b\quad(u\ge j).
\tag{35.1.25}
$$

 Indeed $\|(D^2-D)P\|\le4\kappa$ by expanding the square and using [(35.1.23)](#equation-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent), including the diagonal terms. Also $\|D-D^*\|\le4\epsilon,\ \|D\|\le4$. Hence for unit $x\in L$,

$$
\|Dx\|^2\ge b-4\kappa-16\epsilon\ge 3b/4,\qquad
 \|(I-E)Dx\|\le2b+2\epsilon+4\epsilon/\tau\le3b .
$$

 Here the $P$ component uses $C_{ij}$, the $Q$ component uses [(35.1.24)](#equation-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent-2). In particular $\|EDx\|\ge\sqrt b/2$. By [(35.1.23)](#equation-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent), $\|(I-T_l)Dx\|,\|T_uDx\|\le2\kappa$ at the indicated indices. For the latter subtract $T_u(I-T_i)x$ from $T_u(I-T_j)x$. Replacing $Dx$ by $EDx$ costs at most $6b$ in each bound. Normalize to obtain [(35.1.25)](#equation-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices), uniformly on the whole image.

For each index $v$ use the orthogonal projection on $EX$

$$
\Pi_v=\mathbf1_{[1/2,\infty)}\big(E(\Re T_v)E|_{EX}\big).
$$

 If $j\le v$, every unit vector in the image above has $\|\Pi_v y\|^2\le\eta$. If $i\ge v$, it has $\|(I-\Pi_v)y\|^2\le\eta$, where $\eta=2000b<1/2$. Indeed replacing $T_v$ by its real part costs at most $\epsilon$, and the spectral threshold costs a factor at most two in norm. The two bounds use $4(21\sqrt b)^2\le\eta$.

<a id="part-ranks-in-narrow-singular-value-intervals-counting-the-dimensions"></a>

#### (iv) Counting the dimensions

Assume $d=d_h>0$. We construct a binary tree of index intervals. A node $[i,j]$ carries an integer $1\le k\le r(i,j)$. The root $[0,N-1]$ carries $d$, since $C_{0,N-1}=I_{PX}$. At each node distribute the $k$ labels between its children and vectors attached at this node. The attached vectors will be orthonormal within the node and satisfy [(35.1.25)](#equation-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices) for the node interval.

Let $t=\lceil k/2\rceil$ and choose the first $n$ in $[i,j]$ with $r(i,n)\ge t$. This exists and $n>i$, since $C_{ii}=0$. Set

$$
v=n-1,\qquad a_1=r(i,v)<t,\qquad a_2=\min(k-t,r(v,j)).
$$

 Give $a_1,a_2$ labels to $[i,v],[v,j]$ respectively, discarding zero children. Attach $k-a_1-a_2$ vectors at this node as follows.

- If $a_2=k-t$, at least $t-a_1$ eigenvalues of $C_{i,n}$ lie in $[b,2b]$. In decreasing order the entries in positions $a_1+1,\ldots,t$ are at least $b$, while the corresponding eigenvalues of $C_{i,v}$ are strictly below $b$. The operator norm of the step is at most $\kappa$ by [(35.1.23)](#equation-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent). Use [(35.1.25)](#equation-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices) for $[i,n]$, which implies the required bounds for $[i,j]$.

- If $a_2<k-t$, then $r(v,j)=a_2$. On a subspace of $PX$ of codimension at most $a_1+a_2$, both $C_{i,v}$ and $C_{v,j}$ have quadratic forms strictly below $b$ on unit vectors, by intersecting their respective lower spectral spaces. Their sum $C_{ij}$ has at most $a_1+a_2$ eigenvalues at least $2b$ by min-max. So at least $k-a_1-a_2$ eigenvalues are in $[b,2b]$. Use [(35.1.25)](#equation-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices) for $[i,j]$.

In each case choose the required number of orthonormal vectors in the image from [Criterion 35.1.4(iii)](#part-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices). The procedure works for $k=1$ by the first case. Both children carry at most $\lfloor k/2\rfloor$ labels, even if a child interval coincides with its parent. Only the integer counts must decrease. This argument requires no monotonicity of the matrices $C_{i,n}$.

Thus all $d$ labels are attached by depth $L=\lceil\log_2 d\rceil$, with the root at depth zero. Some depth contains $M\ge d/(1+L)$ attached vectors, counted with their labels. Keep only those labels. At every earlier split the two possible children holding retained labels are distinguished by $\Pi_v$ with error at most $\eta$ on every individual descendant vector by [Criterion 35.1.4(iii)](#part-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices). This uses containment of the descendant intervals. Vectors from distinct nodes need not be orthogonal.

<a id="part-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of"></a>

#### (v) Entropy estimate and conclusion of [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses)

Let $f=\operatorname{rank}E$, which is positive by [Criterion 35.1.4(iv)](#part-ranks-in-narrow-singular-value-intervals-counting-the-dimensions). For a positive trace-one matrix $\rho$ on $EX$ write ${\cal S}(\rho)=-\operatorname{tr}\rho\log_2\rho$ with $0\log_2 0=0$, and write $H_2$ for the binary entropy. Form the uniform mixture of the rank-one vector projections on the retained labels below each nonempty node. For a node with child mixtures $\rho_0,\rho_1$ and proportions $p_0,p_1$, its mixture $\rho$ satisfies

<a id="equation-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of"></a>

$$
{\cal S}(\rho)\ge
 \sum_{i=0}^1 p_i{\cal S}(\rho_i)+H_2(p_0)-H_2(\eta).
\tag{35.1.26}
$$

 A missing child contributes zero. A proof is included below. At the selected depth the entropy is the base-two logarithm of the number of attached labels at that node by orthonormality. Iterating [(35.1.26)](#equation-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of) up the tree gives

$$
\log_2 f\ \ge\ {\cal S}(\rho_{\rm root})
          \ \ge\ \log_2 M-L H_2(\eta).
$$

 Indeed the logarithms of the counts obey the same recursion with the error term removed, and entropy is at most the logarithm of the ambient dimension. Consequently

<a id="equation-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of-2"></a>

$$
f\ge\frac{d\,2^{-L H_2(\eta)}}{1+L}.
\tag{35.1.27}
$$

For clarity, the finite dimensional argument for [(35.1.26)](#equation-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of) is as follows. For trace-one matrices $\omega,\sigma$ with ${\rm supp}\,\omega\subset{\rm supp}\,\sigma$, and orthogonal projections $J_0,J_1$ summing to the identity, put $x_i=\operatorname{tr}(J_i\omega)$, $y_i=\operatorname{tr}(J_i\sigma)$. Then

$$
\operatorname{tr}\omega(\log_2\omega-\log_2\sigma)
           \ \ge\ \sum_i x_i\log_2(x_i/y_i).
$$

 To see this first take positive definite matrices and omit zero projections. On Hilbert–Schmidt matrices the positive operator $\Delta X=\sigma X\omega^{-1}$ has logarithm $X\mapsto(\log\sigma)X-X\log\omega$, by simultaneous diagonalization of left and right multiplication. Compress by the isometry $V e_i=J_i\sqrt\omega/\sqrt{x_i}$. Then $V^*\Delta V=\operatorname{diag}(y_i/x_i)$, and $V(\sqrt{x_i})_i=\sqrt\omega$. The compression inequality

$$
V^*(-\log\Delta)V\ \ge\ -\log(V^*\Delta V)
$$

 follows by integrating the inverse compression inequality for $\Delta+tI,\ t\ge0$, using the integral of $(\Delta+tI)^{-1}-(1+t)^{-1}I$. The inverse inequality follows from the Schur complement of the complementary block. Evaluate on $(\sqrt{x_i})_i$ and change the log base. For singular matrices approximate both by mixing with the same vanishing fraction of $I/f$. The support inclusion guarantees convergence, as is seen in an eigenbasis of $\sigma$ for the cross term.

Apply this inequality to $(\rho_i,\rho)$ with weights $p_i>0$ and the two projections $I-\Pi_v,\Pi_v$. The weighted left side is ${\cal S}(\rho)-\sum_i p_i{\cal S}(\rho_i)$. Expanding the weighted right side gives the entropy of the child index minus its conditional entropy given the projection outcome. Given that outcome the child index is determined by the binary error indicator. Its conditional entropy is at most $H_2(\eta)$ by concavity, since the mean error probability is at most $\eta<1/2$. This proves [(35.1.26)](#equation-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of).

Choose $b$ so small that $1-H_2(2000b)>\alpha$. From [(35.1.27)](#equation-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of-2), $f\ge c_\alpha d^\alpha$ for all $d\ge1$ with $c_\alpha>0$ independent of $\tau$. Only the cutoff on $h$ depends also on $\tau,m,\delta$. Divide $(h,(1+\tau)h]$ into any fixed number $J$ of consecutive intervals of ratio $(1+\tau)^{1/J}$. Take $h$ sufficiently small for all their left endpoints at this new ratio. Their lower counts $d_{\rm left}$ are at least $d$, so the sum of their rank increases is at least $J c_\alpha d^\alpha$. This proves [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses). The order fixes $J,\alpha,\tau$ before the small cutoff. It gives neither a linear rank bound nor a rate uniform as $\tau\downarrow0$.

<a id="part-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-the-fourier-tail"></a>

#### (vi) Saturation of the relaxed test and the Fourier tail

Use [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases), [(3.3.9)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on), in particular $r=1/2$. Take $0<r<1$ fixed. In the direct test $p=\rho\circ\gamma_N$, the positive torus polynomial density satisfies the degree and size restrictions of [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) with $L(N)=N^{1/4}$, and **both** inequalities

$$
|\textstyle\int zg\,\rho\,dm_2|\le r\|g\|_{2,\rho}\quad(g\in A),
 \qquad
 |\textstyle\int t^N g\,p\,dm|\le r\|g\|_{2,p}\quad(g\in A_\Gamma).
$$

 For all large $N$, $\deg a<c$, so $u=a\in X,\ \|u\|=1$. The curve inequality is equivalent to $\|Z^*u\|\le r$. Indeed, on $aH_\Gamma=X\oplus t^cH^2$ from [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget), the functional taking $ag$ to $\langle t^Nag,u\rangle$ vanishes on the last summand and has norm $\|Z^*u\|$ on $X$. Density of the semigroup polynomials handles all tests. Here inner products are linear in the first variable.

Under hypothetical failure with $s\le1$, [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases), [(3.3.9)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on) at both powers two and [(11.4.50)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget-3) give sequences $h\downarrow0$ with $\|P_hu\|\to r$. The value in [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases) is the **integrated squared** error $r^2$, while [(11.4.50)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget-3) uses the error norm. One may take $N$ arbitrarily large by [Theorem 3.3.2](finite-budgets-and-relaxed-moments.md#theorem-quadratic-moment-tolerance-on-the-semigroup). We now give necessary conditions for any such saturation.

For the amplified version let $F=F_*(z^q,w^q)$ with $q\ge1$ integral and $F_*$ in the parent class. Let $v\in X$ be any unit vector satisfying $\|(Z^*)^q v\|\le r$, including $q=1,\ v=u$ above. Write $W=M_w$. As $h\downarrow0$,

$$
\|P_h v\|\le r+o(1).
$$

 If $\|P_hv\|\to r$, then for every fixed $p_0>0$, uniformly over integers $1\le D\le \exp(h^{-p_0})$, put $L_D=(ZW)^{qD}$. We claim

<a id="equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and"></a>

$$
\boxed{\quad P_hv=L_D L_D^*v+o(1),\qquad
       \|P_{[(2N+1)qD,c)}^{\rm coeff}v\|\ge r-o(1).\quad}
\tag{35.1.28}
$$

 The second projection is ordinary coefficient truncation in $H^2$. The product $L_D L_D^*$ need not be a projection. All convergence statements are uniform for families of such $v$ with uniform saturation.

Indeed choose $\beta>0$ with $p_0\beta<1$. By [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent) at $n=0$, for each fixed $\xi>0$ there are identities

$$
1=F_*G_z+z^D H_z=F_*G_w+w^D H_w,\qquad
 \|H_z\|_\infty,\|H_w\|_\infty\le1+\xi,\qquad
 \|G_z\|_\infty,\|G_w\|_\infty\le C_{\xi,\beta}(1+\log(1+D))^\beta.
$$

 Coordinate exchange preserves the parent class. Substitute the second identity into the last term of the first. This gives

$$
1=F_*J+(zw)^D H_zH_w,\qquad J=G_z+z^D H_zG_w .
$$

 After power substitution and compression, take adjoints on $x=P_hv$. Then

$$
\|x\|\le C'_{\xi,\beta} h(1+\log(1+D))^\beta\|x\|
                  +(1+\xi)^2\|L_D^*x\| .
$$

 For fixed $\xi,\beta$ the first coefficient is $o(1)$ uniformly in the stated range. Then let $\xi\downarrow0$. It follows that $\|L_D^*x\|=\|x\|+o(1)$ and also $\|(Z^*)^q x\|=\|x\|+o(1)$ by contraction and commutation.

For either $U=L_D$ or $U=Z^q$, positivity and contractivity give $\|(I-UU^*)x\|^2\le\|x\|^2-\|U^*x\|^2=o(1)$. Thus $\langle U^*x,U^*(v-x)\rangle=o(1)$ by orthogonality. For $U=Z^q$ this proves the upper bound and, at saturation, $\|(Z^*)^q(v-x)\|=o(1)$. Hence $\|L_D^*(v-x)\|=o(1)$, proving the first part of [(35.1.28)](#equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and). The range of $L_D$ starts at frequency $(2N+1)qD$, proving the second. In particular, for any $h'\ge h$ with $h'\to0$, the upper bound also gives

<a id="equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-2"></a>

$$
\|(P_{h'}-P_h)v\|=o(1).
\tag{35.1.29}
$$

For [(35.1.12)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality) take $h=(1+\theta_j)\lambda_j$. On the whole rectangle of unit vectors $v=V_N H$, the condition $\|(Z^*)^qv\|\le r$ follows from [(35.1.9)](#equation-resolving-the-bottom-singular-scale-of-a-the-mixture-before-truncation) and $\|B_{\rm mix}\|\le r$, writing $B_{\rm mix}$ for [Proposition 35.1.2](#proposition-resolving-the-bottom-singular-scale-of-a-mixture)'s vector $B$. Equations [(35.1.7)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests), [(35.1.12)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality) give saturation and $d_h\ge q^2$. For every fixed $\tau,\alpha$ as in [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses), the rank in $(h,(1+\tau)h]$ divided by $q^{2\alpha}$ therefore tends to infinity. Yet by [(35.1.29)](#equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-2) the norm of this interval projection on the unit sphere of the rectangle tends to zero. The order fixes the parent and smoothing at each $j$ before taking $N$ sufficiently large.

<a id="part-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-the-torus-law"></a>

#### (vii) What the direct test forces on the torus law

There is a stronger interpretation of the tail condition for $q=1,\ v=u$ under both relaxed moment requirements. Assume saturation as in [Criterion 35.1.4(vi)](#part-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-the-fourier-tail). Let

$$
{\cal K}=\overline{zA}^{\,L^2(\rho\,dm_2)},\qquad g=P_{\cal K}1 .
$$

 Then $\|g\|_{2,\rho}\le r$. For each fixed $p_0>0$ and all $D$ in [(35.1.28)](#equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and) there exist $Q\in (zw)^D A$ such that, uniformly as $h\downarrow0$,

<a id="equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on"></a>

$$
\sup_{\overline{\mathbb D}^2}\operatorname{dist}(Q,[0,1])=o(1),
 \qquad \|Q-g\|_{2,\rho}=o(1),\qquad
 \int Q\,\rho\,dm_2=r^2+o(1),\qquad
 \int |Q|^2\rho\,dm_2=r^2+o(1).
\tag{35.1.30}
$$

To prove this, use $Q=\psi((zw)^D H_zH_w)$ from [Criterion 35.1.4(ii)](#part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent) and [Criterion 35.1.4(vi)](#part-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-the-fourier-tail). For each small $\epsilon>0$ take $\psi$ as in [Criterion 35.1.4(ii)](#part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent) and choose the slack in [Criterion 35.1.4(vi)](#part-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-the-fourier-tail) small enough for $(1+\xi)^2$ to fit inside its disk. The factor $(1-\psi(t))/(1-t)$ is a fixed polynomial. Thus $1-Q=FJ'$ with $\|J'\|_\infty\le C_{\epsilon,\beta}(1+\log(1+D))^\beta$. Take $\epsilon\downarrow0$ so slowly that $h\|J'\|_\infty=o(1)$ uniformly in the stated range. This diagonal choice is possible since the bound times $h$ tends to zero at each fixed $\epsilon$. Consequently

$$
M_Q^*x=x+o(1),\qquad M_Q^*(u-x)=o(1),\quad x=P_hu .
$$

 The second estimate uses $\|Z^*(u-x)\|=o(1)$ and $\|Q/z\|_\infty\le1+\epsilon$.

For every $b\in A$, the exact identity

$$
\int b\,\rho\,dm_2=\int (b\circ\gamma_N)p\,dm
                     =\langle M_bu,u\rangle
$$

 holds. Indeed on analytic monomials the two lower frequency bounds after multiplying by $\rho$ exceed $-N$, so the only surviving multiple of $(N+1,-N)$ is zero. Uniform approximation and $\deg a<c$ give the rest. Applying this identity to $Q$ yields $\int Q\rho\,dm_2=\langle u,M_Q^*u\rangle=r^2+o(1)$. The range of $Q$ gives $|Q|^2\le\Re Q+o(1)$ uniformly. Since $Q\in{\cal K}$, expanding $\|Q-g\|_{2,\rho}^2$ and using $\|g\|_{2,\rho}\le r$ proves [(35.1.30)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on) and $\|g\|_{2,\rho}=r+o(1)$. The quadrature here was used only on analytic functions.

Two consequences give checks on the shape of a possible obstruction.

**High frequencies in both coordinates.** Let ${\cal V}_D$ be the complex integrable torus functions with $\widehat\sigma(-i,-j)=0$ for all $i,j\ge D$, using $\widehat\sigma(k,l)=\int z^{-k}w^{-l}\sigma\,dm_2$. Then uniformly for the same $D$,

<a id="equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-2"></a>

$$
\inf_{\sigma\in{\cal V}_D}\|\rho-\sigma\|_1=r^2+o(1),\qquad
 \inf_{\sigma\in{\cal V}_D}
    \|(\rho-\sigma)/\sqrt{\rho}\|_2=r+o(1).
\tag{35.1.31}
$$

 For the lower bounds, $Q$ annihilates every such $\sigma$ by uniform polynomial approximation of $Q/(zw)^D$. Use [(35.1.30)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on) with the uniform norm and then weighted Cauchy–Schwarz. For the upper bounds use $\sigma=(1-\bar g)\rho$, which annihilates $zA$ by orthogonality. Its two costs are $\int |g|\rho\,dm_2=r^2+o(1)$ and $\|g\|_{2,\rho}$. The first follows since $|Q|=\Re Q+o(1)$ uniformly. In particular the polynomial density must have a nonzero Fourier coefficient with **both** indices at most $-D$.

**A decomposition into positive measures.** Every such saturating sequence admits the following asymptotic form of the mixture in [Theorem 3.3.2](finite-budgets-and-relaxed-moments.md#theorem-quadratic-moment-tolerance-on-the-semigroup). Put

$$
d\nu_0=|1-g|^2\rho\,dm_2,\qquad d\nu_1=|g|^2\rho\,dm_2 .
$$

 Their masses tend to $1-r^2,r^2$, respectively. The first measure annihilates $zA$ exactly since $(1-g)zA\subset{\cal K}$ by invariance under bounded analytic multipliers from $A$, and $1-g\perp{\cal K}$. Moreover

<a id="equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-3"></a>

$$
\|\rho\,dm_2-\nu_0-\nu_1\|_{\rm TV}=o(1),\qquad
 \int |g|\,|1-g|\rho\,dm_2=o(1),\qquad
 \sup_{G\in A^m,\ \|G\|_{2,\nu_1}\le1}
            \left|\int FG\,d\nu_1\right|=o(1).
\tag{35.1.32}
$$

 Here total variation means the full mass of the absolute difference. Indeed $|Q|\,|1-Q|=\Re Q-|Q|^2+o(1)$ uniformly, with vanishing integral by [(35.1.30)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on). Cauchy–Schwarz permits replacing $Q$ by $g$ in this product in first norm. The first bound follows by expanding $|g+(1-g)|^2$.

To prove the relative second-norm estimate we first show

<a id="equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-4"></a>

$$
|\textstyle\int FGQ\,\rho\,dm_2|
                             \le o(1)\|G\|_{2,\rho}
                              \qquad (G\in A^m).
\tag{35.1.33}
$$

 The unrestricted curve norm of $G$ does not follow from the torus norm by quadrature. Instead put $L=N^{1/4},\ k=\lfloor N/8\rfloor$. In the present limit $N\to\infty$, already by [(35.1.28)](#equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and). Let $\Phi_{s-1}$ be the circle Fejér kernel with coefficients $(1-|n|/s)_+$. Use $K=2\Phi_{2k-1}-\Phi_{k-1}$ and $U=2\Phi_{2k-1}+\Phi_{k-1}$. Replace $G$ by $G_0=(K\otimes K)*G$. This preserves the integral on the left exactly. Only indices of $G$ between 0 and $L$ in each variable can enter, by analyticity of $FQ$ and the degree bound on $\rho$. The multiplier equals one there for large $N$.

Since $|K|\le U$ and $U$ has mass 3, Cauchy–Schwarz gives

$$
\|G_0\|_{2,\rho}^2\le 9\int |G|^2 ((U\otimes U)*\rho)\,dm_2
                                  \le C\|G\|_{2,\rho}^2 .
$$

 Indeed $(U\otimes U)*\rho-9\rho$ has uniform norm $O(L^3/k)$ by summing over $O(L^2)$ coefficients of $\rho$, each bounded by one, with multiplier error $O(L/k)$. Since $\rho\ge1/L$ and $L^4/k=O(1)$, this is sufficient. By the degree bound $2k-1+L<N$, the integrals of $|G_0|^2\rho$ on the torus and curve agree. Therefore $\|M_{G_0}u\|\le C^{1/2}\|G\|_{2,\rho}$. Finally

$$
\int FG_0 Q\,\rho\,dm_2=\langle R M_{G_0}u,M_Q^*u\rangle,
             \qquad \|R^*M_Q^*u\|\le h+o(1),
$$

 by analytic quadrature and $M_Q^*u=x+o(1)$. This proves [(35.1.33)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-4). The transfer bound here uses the specified envelope.

Now $\|\bar g-Q\|_{2,\rho}=o(1)$ by [(35.1.30)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on) and the small imaginary part of $Q$. Replace $Q$ in [(35.1.33)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-4) by $\bar g$ by Cauchy–Schwarz. The result extends by continuity to the analytic closure in $L^2(\rho)$. Apply it to the column $Gg$ in that closure, of norm $\|G\|_{2,\nu_1}$. Its pairing is exactly $\int FG\,d\nu_1$. This proves [(35.1.32)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-3). It does not give the stronger relative first-norm estimate of [(3.3.6)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests).

Normalizing each positive measure by its own mass gives probabilities whose mixture with coefficients $1-r^2,r^2$ differs from $\rho\,dm_2$ by $o(1)$ in total variation. In fact the distance in this norm from $\rho\,dm_2$ to the exact slice **probabilities** tends to $2r^2$. The normalized $\nu_0$ gives the upper bound by the mixture. For the lower bound use the test $2Q-1$, of norm at most $1+o(1)$, against the difference of probabilities and use [(35.1.30)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on).

<a id="part-ranks-in-narrow-singular-value-intervals-the-missing-uniform-rank-bound"></a>

#### (viii) The missing uniform rank bound

As a finite check on the label arithmetic in [Criterion 35.1.4(iv)](#part-ranks-in-narrow-singular-value-intervals-counting-the-dimensions), enumerate $1\le k\le256$, $t=\lceil k/2\rceil$, $0\le a_1<t$, $0\le a_2\le k-t$. In all $1\,422\,784$ triples the prescribed attached count $t-a_1$ in the first case or $k-a_1-a_2$ in the second is positive, the counts sum to $k$, and both children have size at most $\lfloor k/2\rfloor$. This checks only the integer recursion. The spectral dimension assertions and entropy estimate use the proofs in [Criterion 35.1.4(iii)](#part-ranks-in-narrow-singular-value-intervals-subspaces-associated-with-intervals-of-indices)–[Criterion 35.1.4(v)](#part-ranks-in-narrow-singular-value-intervals-entropy-estimate-and-conclusion-of).

The conditional lower bound [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses) leaves open the possibility of extremely crowded spectra. Applied to the hypothetical failure sequences in [Proposition 35.1.2](#proposition-resolving-the-bottom-singular-scale-of-a-mixture), [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses) and [(35.1.29)](#equation-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-2) require extra ranks with vanishing weight on the tested rectangle. For the direct test [(35.1.31)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-2) requires the smoothing degrees themselves to be very large. They can depend on the parent before $N$ is chosen. The decomposition [(35.1.32)](#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-3) also accommodates the original [Theorem 3.3.2](finite-budgets-and-relaxed-moments.md#theorem-quadratic-moment-tolerance-on-the-semigroup) mixture. No strict improvement below $1/4$ is proved.

A concrete sufficient upper bound to test next, under $s\le1$, would be fixed $\tau>0,\ 0<\alpha<1,\ C<\infty$ with $d_{(1+\tau)h}-d_h\le C d_h^\alpha$ on the relaxed family whenever $d_h>0$ at arbitrarily small common cutoffs $h$. By [(35.1.22)](#equation-ranks-in-narrow-singular-value-intervals-statement-and-hypotheses) such an estimate would force the absence of low singular values at one common cutoff and rule out failure by [(35.1.8)](#equation-resolving-the-bottom-singular-scale-of-a-the-finite-tests-2). The first missing step is any such uniform upper estimate. Controlling ranks only on the rectangle in [(35.1.12)](#equation-resolving-the-bottom-singular-scale-of-a-simultaneous-split-at-equality) cannot supply it.

<a id="proposition-a-trace-bound-for-relative-spectral-intervals"></a>

### Proposition 35.1.5. A trace bound for relative spectral intervals (conditional)

This uses the near-real cut and spectral separation argument of [Criterion 35.1.4](#criterion-ranks-in-narrow-singular-value-intervals). A trace calculation on a single increasing family of orthogonal projections improves the dimension loss. All constants below are independent of the number and rank of the cuts.

<a id="part-a-trace-bound-for-relative-spectral-the-rank-statement"></a>

#### (i) The rank statement

Fix the parent length and closed-bidisk gap and suppose $S_z\le1$. In the setting of [Theorem 11.4.7](semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test), use the notation of [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). There is **no** moment, degree, or size restriction on the weight. More generally take **any two commuting contractions** $S_1,S_2$ on a nonzero finite-dimensional Hilbert space $X$. Write

$$
R=F(S_1,S_2),\qquad A=RR^*,\qquad P_h=\mathbf1_{[0,h^2]}(A),\qquad d(h)={\rm rank}\,P_h .
$$

 In the semigroup case use $S_1=S^N|_{X_a},S_2=S^{N+1}|_{X_a}$ with $S$ the shift below the conductor. An individual algebra inverse gives $A>0$.

For every $\tau>0$ we have

<a id="equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement"></a>

$$
\boxed{\quad
       \inf_{d(h)>0}\frac{d((1+\tau)h)-d(h)}{d(h)}
                           \longrightarrow\infty
                      \qquad(h\downarrow0).\quad}
\tag{35.1.34}
$$

 The infimum ranges over all the indicated data at each $h$, with the empty infimum infinite. In particular for every $p>0$

<a id="equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement-2"></a>

$$
\sup \frac{{\rm tr}\,A^{-p}}{\dim X}<\infty.
\tag{35.1.35}
$$

 The constant can depend on $p,m,\delta$ and the uniform budgets in the non-strict endpoint assumption. There is no asserted bound independent of $p$.

<a id="part-a-trace-bound-for-relative-spectral-trace-calculation-for-a-nest"></a>

#### (ii) Trace calculation for a nest

Let $P,B,Q$ be orthogonal projections with sum $I$ on a Hilbert space, with $d={\rm rank}\,P>0,\ f={\rm rank}\,B$ finite. Let $0=L_0\le L_1\le\cdots$ be orthogonal projections with $P L_i P\to P$. A finite family ending at $P L_i P=P$ may be extended constantly. Write $D_i=L_{i+1}-L_i$. Suppose

$$
\sup_i\|D_iP\|\le u,\qquad
             \sup_i\|Q L_iP\|\le v .
$$

 Then

<a id="equation-a-trace-bound-for-relative-spectral-intervals-trace-calculation-for-a-nest"></a>

$$
(1/6-3u^2-v^2)d\le\sqrt{2df}.
\tag{35.1.36}
$$

Indeed on $P$ write $C_i=P L_i P,\ H_i=P D_iP$, so $0\le H_i\le u^2 I$ and $\sum H_i=I$. For $g(t)=t^2/2-t^3/3$ one has

$$
\big|{\rm tr}\big[g(C_i+H_i)-g(C_i)-(C_i-C_i^2)H_i\big]\big|
                         \le 3 u^2{\rm tr}\,H_i.
$$

 Expand and use cyclicity, $0\le C_i,H_i\le I$ and ${\rm tr}\,H_i^2\le u^2{\rm tr}\,H_i$. Since $g(1)=1/6$, and $C_i-C_i^2=P L_i (B+Q)L_iP$, summation yields

$$
(1/6-3u^2-v^2)d\le
            \sum_i\|D_iP L_i B\|_{\rm HS}^2 .
$$

For an initial segment $i<n$, put $T=\sum_{i<n}D_iP L_i$. The partial sum on the right is $\|TB\|_{\rm HS}^2\le\sqrt f\|TT^*\|_{\rm HS}$ by trace Cauchy–Schwarz. For $i\le j<n$ the $i,j$ block of $TT^*$ equals

$$
D_iP L_iP D_j=D_i T P D_j.
$$

 The other blocks follow by symmetry and it vanishes off these rows and columns. Hence $\|TT^*\|_{\rm HS}^2\le 2\|TP\|_{\rm HS}^2\le2\|T\|_{\rm HS}^2\le 2d$ using $\sum\|D_iP\|_{\rm HS}^2\le d$. Let $n\to\infty$. This is the only triangular truncation needed.

<a id="part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts"></a>

#### (iii) Dilation and scalar cuts

Here are details for the commuting-contraction version. Put $S=S_1,\ T=S_2$ temporarily, $D_S=(I-S^*S)^{1/2}$ and similarly for $T$. On $E=X\oplus X$ choose a unitary

$$
U(D_STx,D_Tx)=(D_Sx,D_TSx)
$$

 by equality of squared norms $\|x\|^2-\|STx\|^2$ and finite dimension. With $J$ projection onto the first copy of $X$, define on $X\oplus H^2(E)$

$$
\begin{aligned}
 V_1(x,g)&=(Sx,(D_Sx,0)+(I-J+tJ)Ug),\\
 V_2(x,g)&=(Tx,U^*[(0,D_Tx)+(J+t(I-J))g]).
 \end{aligned}
$$

These are isometries by orthogonality to the indicated constant defect term. Either product is $(STx,(D_STx,D_Tx)+tg)$, and $X$ is invariant under both adjoints with the prescribed restrictions. The pair extends to commuting unitaries on the increasing union completion of copies of this space with embedding $V_1V_2$ from one copy to the next. The same pair acts compatibly on each copy, and its product on the union is surjective since it maps the next copy onto the embedded preceding one. The joint spectral theorem now gives contractive matrix bounds for all algebra functions and the bound $\|M_b-M_b^*\|\le2\|\Im b\|_\infty$ by compression. Here $M_b=b(V_1,V_2)$ on the isometric dilation, and the same bounds hold on $X$.

Fix small $\epsilon>0$. By [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) and the assumption $S_z\le1$, take $q_0=1$ and, for every $i\ge1$,

$$
q_i=z^i b_i,\qquad z^i(1-q_i)=FJ_i,\qquad
 \|\Im q_i\|_\infty\le\epsilon,\quad
 \|q_i\|_\infty\le1+\epsilon,\quad \|J_i\|_\infty\le C_\epsilon .
$$

 Indeed solve $z^i=FG_i+z^{2i}H_i$ with $\|H_i\|_\infty\le1+\xi$, $\|G_i\|_\infty\le C_\xi$. Compose $z^i H_i$ with a polynomial fixing 0 and 1 and mapping the disk of radius $1+\xi$ within $\epsilon$ of the unit interval. This exists by uniform approximation of $1-(1-t)^\theta$ on the unit disk with endpoint correction, choosing $\theta$ small first and $\xi>0$ last. Polynomial division at 1 gives the column bound.

<a id="part-a-trace-bound-for-relative-spectral-uniform-control-on-the-cuts"></a>

#### (iv) Uniform control on the cuts

First suppose $\|S_1\|<1$. Work on the dilation with $P=P_h,\ B=P_{(1+\tau)h}-P_h,\ Q=I-P-B$, extending $P,B$ by zero off $X$. Take the increasing projections

$$
L_i=I-V_1^i V_1^{*i}.
$$

 They satisfy $P L_iP\to P$ since $V_1^{*i}|_X=S_1^{*i}$. For a unit $x\in P X$, $\|M_F^*x\|\le h$. Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $n=i,\ D=i+1$, giving

$$
\|V_1^{*i}x\|\le C_\epsilon h+
                         (1+\epsilon)\|V_1^{*(i+1)}x\|.
$$

 Thus one may take $u^2=2(\epsilon+C_\epsilon h)$ in [(35.1.36)](#equation-a-trace-bound-for-relative-spectral-intervals-trace-calculation-for-a-nest), by subtracting the squared norms. In these bounds the constants may increase from line to line.

Write $T_i=M_{q_i}^*|_X$. On $P$,

<a id="equation-a-trace-bound-for-relative-spectral-intervals-uniform-control-on-the-cuts"></a>

$$
\|(T_i-(I-L_i))P\|\le 2\epsilon+C_\epsilon h.
\tag{35.1.37}
$$

 Indeed $L_iM_{q_i}=0$, giving the bound $2\epsilon$ for the low component by near reality. The remaining difference on $x$ has norm $\|M_{z^i(1-q_i)}^*x\|\le C_\epsilon h$.

On $X$, adjoint commutation gives $R^*T_i=T_i^{\oplus m}R^*$. Thus

$$
\|A^{-1/2}(AT_i-T_i^*A)A^{-1/2}\|\le2\epsilon
$$

 by the isometry $R^*A^{-1/2}$ and near reality. Write $Q_0=Q|_X,\ Y=Q_0 T_i P,\ Y'=Q_0 T_i^* P$.

For nonempty blocks multiply the last inequality on the left by the inverse square root on $Q_0$ and on the right by the square root on $P$. Since the two singular scales are separated by $1+\tau$,

$$
\|Y\|\le 2\epsilon/(1+\tau)+
                      (\|Y\|+2\epsilon)/(1+\tau)^2 ,
              \qquad \|Y\|\le 2\epsilon/\tau .
$$

 Here we used $\|Y-Y'\|\le2\epsilon$. It follows from [(35.1.37)](#equation-a-trace-bound-for-relative-spectral-intervals-uniform-control-on-the-cuts) that $v=2\epsilon/\tau+2\epsilon+C_\epsilon h$ works in [(35.1.36)](#equation-a-trace-bound-for-relative-spectral-intervals-trace-calculation-for-a-nest), including the part of $Q$ outside $X$.

<a id="part-a-trace-bound-for-relative-spectral-growth-and-moments"></a>

#### (v) Growth and moments

At fixed $\tau$ first choose $\epsilon$, then $h_0>0$ so that $3u^2+v^2\le1/12$ for $0<h<h_0$. From [(35.1.36)](#equation-a-trace-bound-for-relative-spectral-intervals-trace-calculation-for-a-nest),

$$
d((1+\tau)h)\ge(1+1/288)d(h).
$$

 The bound also holds for $\|S_1\|=1$. Replace it by $t S_1$ for $0<t<1$, apply the bound at a slightly larger threshold $h'<h_0$, then use finite-dimensional norm convergence as $t\uparrow1$ and let $h'\downarrow h$. More explicitly the approximating lower count at $h'$ is at least the limiting count at $h$ eventually, and its upper count at $(1+\tau)h'$ cannot have limsup larger than the limiting count at that closed threshold. The convergence of the matrices follows by uniform polynomial approximation and the dilation bound.

For any positive integer $k$ apply this argument with $1+\tau$ replaced by $(1+\tau)^{1/k}$. For all sufficiently small $h$ depending on $k,\tau$, the rank grows by a factor at least $(1+1/288)^k$ across the interval. This proves [(35.1.34)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement).

For $p>0$ take $\tau=1$ and fix $a\in(0,1)$ so that the doubling factor below $a$ is at least $2^{2p+1}$. Then $d(2^{-j}a)\le2^{-j(2p+1)}\dim X$ for $j\ge0$. The spectrum of $A^{1/2}$ above $a$ contributes at most $a^{-2p}$ to the normalized trace in [(35.1.35)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement-2). The interval $(2^{-j-1}a,2^{-j}a]$ contributes at most $2^{2p-j}a^{-2p}$. Summing proves [(35.1.35)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement-2).

For the semigroup, the orthogonal low spectral projection has rank at most $C_p h^{2p}\dim X_a$, and every eigenvalue of $A^{1/2}$ is at least $(C_p\dim X_a)^{-1/(2p)}$. Neither bound controls the spectral mass at a single vector nor supplies a dimension-independent lower bound. In particular the multiplicity supplied by [Proposition 35.1.2](#proposition-resolving-the-bottom-singular-scale-of-a-mixture) can still occupy an arbitrarily small fraction of the space. The uniform order of limits in the endpoint problem remains open.

<a id="section-commuting-cuts-and-inverse-moments"></a>

## 35.2. Commuting cuts and inverse moments

Commuting cuts permit trace estimates to be used on successively smaller spaces. This yields bounds for every fixed normalized inverse moment and quantitative decay for the exceptional proportion. The dependence on the order of the moment remains important.

<a id="proposition-an-unconditional-inverse-moment-for-finite-commuting-pairs"></a>

### Proposition 35.2.1. An unconditional inverse moment for finite commuting pairs

The argument retains only a fixed, possibly large, dilation of the singular threshold, and gives one strictly positive exponent without assuming $S_z\le1$. It uses the isometric dilation and triangular calculation of [Proposition 35.1.5](#proposition-a-trace-bound-for-relative-spectral-intervals), with a logarithmic trace in place of the cubic one.

<a id="part-an-unconditional-inverse-moment-for-finite-statement"></a>

#### (i) Statement

Fix $m,\delta$ and let $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk. For **every** commuting pair of contractions $S_1,S_2$ on a nonzero finite-dimensional space $X$, put

$$
R=F(S_1,S_2),\qquad A=RR^*,\qquad d(h)={\rm rank}\,\mathbf1_{[0,h^2]}(A).
$$

 There exist $\Lambda>1,\ c>0,\ h_0>0$, depending only on $m,\delta$, such that

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-statement"></a>

$$
d(\Lambda h)\ge(1+c)d(h)
                      \qquad (0<h<h_0).
\tag{35.2.1}
$$

 Consequently there exist $p>0,\ C<\infty$ depending only on these parameters such that

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-statement-2"></a>

$$
{\rm tr}\, A^{-p}\le C\dim X.
\tag{35.2.2}
$$

 In particular the weight in the semigroup tests need not satisfy a moment or size condition. This estimate permits growth of the inverse operator norm with dimension.

<a id="part-an-unconditional-inverse-moment-for-finite-the-only-power-estimate-used"></a>

#### (ii) The only power estimate used

There is $M=M(m,\delta)\ge2$ such that for every $i\ge1$

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used"></a>

$$
z^i=FG_i+z^{2i} b_i,\qquad
                 \|G_i\|_\infty,\|b_i\|_\infty\le M.
\tag{35.2.3}
$$

 This is the fixed ratio case of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). We include a direct proof to separate it from sharp residual and logarithmic estimates.

On the open $z$-disk choose a smooth column $V(z)$ valued in the disk algebra in $w$ with $FV=1$ and

$$
|V|\le C,\qquad |\bar\partial V|\le C/(1-|z|)
$$

 in that algebra norm. Indeed the ordinary disk corona bound on a slice gives disk algebra inverses of uniformly bounded norm by dilation and division by the resulting scalar product. On a disk about the slice center $u$ of radius $c(1-|u|)$ the frozen solution can be divided by its pairing with $F$, with uniform bounds by Cauchy's estimate for $F$ and small fixed $c$. Blend these holomorphic solutions by a smooth partition. For example take a maximal disjoint family of disks of radii $c(1-|u|)/10$. The fourfold enlargements cover by comparability of radii at contact. The eightfold enlargements have bounded overlap by area comparison. Normalize bumps supported on those enlargements and equal to one on the fourfold ones, with gradient bounded by a constant times the reciprocal radius. This proves the two bounds.

On $|z|<r_i=1-1/(2i)$ solve

$$
\bar\partial U_{jk}
           = z^i (V_j\bar\partial V_k-V_k\bar\partial V_j)
$$

 by integrating the right side at $\xi$ against

$$
\frac{1-|\xi|^2}{(1-\bar\xi z)(z-\xi)}\,dA_0(\xi)
$$

 on this disk, with area divided by $\pi$. The holomorphic correction to the Cauchy kernel preserves its distributional derivative.

The solution is bounded uniformly in $i$. On $s\le 1-|\xi|<2s$ the integral of the absolute kernel is $O(s)$. Within distance $s$ of $z$, use $2/|z-\xi|$. Outside use $4s/|z-\xi|^2$ and the area bound $C s R$ in a disk of radius $R\ge s$ intersected with the shell, by circular arc length and radial integration. Sum the dyadic distances. The right side is bounded by $C e^{-i s}/s$. Summing over $s=2^j/(2i)\le1$ proves the assertion. All integrations are valid in the disk algebra norm.

Consequently

$$
Y_k=z^i V_k-\sum_j F_j U_{jk}
$$

 is holomorphic in $z$, uniformly bounded there in the disk algebra norm, and $FY=z^i$, by skew symmetry and $F\bar\partial V=0$. To recover a bounded algebra column on the full disk, take the Taylor coefficients of $Y(s_i z)$ with $s_i=1-3/(4i)<r_i$, using the multiplier $\chi(k/i)s_i^{-k}$, where $\chi$ is smooth, compactly supported and one on $[0,2]$. Its convolution kernels have uniformly bounded first norm because the real symbols $\chi(t)\exp(-it\log s_i)$ (here $i$ denotes the positive integer) have common support and bounded first two derivatives. Explicitly bound the Fourier sum by $C i$ and, by two summations by parts, by $C/(i|1-e^{\mathrm i\theta}|^2)$, then integrate. This gives a polynomial column $G_i$ in $z$ agreeing with $Y$ below degree $2i$. The residual divided by $z^{2i}$ is analytic and uniformly bounded by its boundary values. This proves [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used).

<a id="part-an-unconditional-inverse-moment-for-finite-an-oblique-cut"></a>

#### (iii) An oblique cut

Use the isometries $V_1,V_2$ from [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) on their dilation space, and first suppose $\|S_1\|<1$. Set $E_i=V_1^i V_1^{*i}$, $D_i=E_i-E_{i+1}$. Use the mutually orthogonal projections

$$
P=\mathbf1_{[0,h^2]}(A),\qquad
     B=\mathbf1_{(h^2,\Lambda^2 h^2]}(A),\qquad Q=I-P-B
$$

 on the dilation, extending $P,B$ by zero. Assume $d={\rm rank}\,P>0$. Write

$$
C_i=P E_iP|_{PX},\qquad H_i=P D_iP|_{PX}=C_i-C_{i+1}.
$$

 Thus $C_0=I,\ C_i\downarrow0$, using the strict contraction on $X$.

For $i\ge1$, take $T_i=M_{z^i b_i}^*|_X$, and $T_0=I$ on $X$. For $x\in PX$, the following hold simultaneously:

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut"></a>

$$
\|T_i x\|\le M\|E_i x\|,\qquad
 \|E_i(T_i-I)x\|\le Mh\|x\|,\qquad
 \|Q T_i x\|\le (M/\Lambda)\|x\|.
\tag{35.2.4}
$$

 The first estimate uses the right factor $V_1^{*i}$ in the adjoint. The second applies [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used) in adjoint form. The third uses $T_i x\in X$ and $\|R^*T_i x\|\le M\|R^*x\|$ by commutation. For $i=0$ the estimates are immediate.

Pair $T_i x$ with $E_i x$ and insert $P+B+Q$ between them. By [(35.2.4)](#equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut), after division by $\|E_i x\|$ when nonzero,

$$
\|E_i x\|\le M(\|C_i x\|+\|B E_i x\|+(h+1/\Lambda)\|x\|).
$$

 Thus on $PX$ one has

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut-2"></a>

$$
P E_i B E_iP \ \ge\ \frac{C_i}{3M^2}-C_i^2-
                                    (h+1/\Lambda)^2 I.
\tag{35.2.5}
$$

 We also have

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut-3"></a>

$$
C_i\le 2M^2(C_{i+1}+h^2 I).
\tag{35.2.6}
$$

 For $i\ge1$, apply [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used) to estimate $\|V_1^{*i}x\|$ by $Mh\|x\|+M\|V_1^{*2i}x\|$, and use $2i\ge i+1$. At zero, solve $1=FG+zb$ using a frozen inverse at zero and division of the residual by $z$, enlarging $M$ at the outset.

<a id="part-an-unconditional-inverse-moment-for-finite-logarithmic-trace"></a>

#### (iv) Logarithmic trace

Fix $0<a<1$ and assume $h^2\le a$. Write $W_i=(C_i+a I)^{-1}$ and $\gamma=1/(2M^2+1)$. Then

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-logarithmic-trace"></a>

$$
\sum_i {\rm tr}\,H_i W_i\ge \gamma d\log((1+a)/a),\qquad
 \sum_i {\rm tr}\,H_i W_i^2\le d/a.
\tag{35.2.7}
$$

 Indeed $C_{i+1}+aI\ge\gamma(C_i+a I)$ by [(35.2.6)](#equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut-3). On the line $C_i-t H_i+a I$ the inverse is bounded by $\gamma^{-1}W_i$, so the drop in log determinant is at most $\gamma^{-1}{\rm tr}\,H_i W_i$ by differentiation and integration over $0\le t\le1$.

For the second estimate use $W_{i+1}-W_i\ge W_i H_i W_i$, by conjugating the inequality $(I-Y)^{-1}\ge I+Y$ for $0\le Y<I$. Telescope both inequalities, retaining $W_\infty=a^{-1}I$.

Multiply [(35.2.5)](#equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut-2) on both sides by $W_i$, pair with $H_i$ by trace, and sum. Since $C_i W_i^2=W_i-a W_i^2,\ C_i^2 W_i^2\le I$, we get

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-logarithmic-trace-2"></a>

$$
\sum_i\|D_i P W_i P E_i B\|_{\rm HS}^2
     \ge d\left(\frac{\gamma\log((1+a)/a)-1}{3M^2}
                     -1-\frac{(h+1/\Lambda)^2}{a}\right).
\tag{35.2.8}
$$

 Choose $a$ so small that the fraction with denominator $3M^2$ is at least 4. Next take $\Lambda\ge2/\sqrt a$ and $h_0=\sqrt a/2$. For $h<h_0$ the bracket is at least 2.

<a id="part-an-unconditional-inverse-moment-for-finite-a-rank-upper-bound-for-the-same-sum"></a>

#### (v) A rank upper bound for the same sum

Let $W(t)$ be a real polynomial approximating $(t+a)^{-1}$ on $[0,1]$ to uniform error at most $1/4$. The error after substitution for $W_i$ in [(35.2.8)](#equation-an-unconditional-inverse-moment-for-finite-commuting-logarithmic-trace-2) has squared Hilbert–Schmidt norms summing to at most $d/16$, by $\sum_i\|D_iP\|_{\rm HS}^2=d$. Hence the new sum is at least $d$ by the triangle inequality.

Write $\|Y\|_4^4={\rm tr}(YY^*)^2$ for the Schatten fourth norm to the fourth power. For any finite-rank $Y$, let

<a id="equation-an-unconditional-inverse-moment-for-finite-commuting-a-rank-upper-bound-for-the"></a>

$$
U_n(Y)=\sum_{i<n}D_i Y E_i,\qquad
                 \|U_n(Y)\|_4\le\sqrt2\|Y\|_4.
\tag{35.2.9}
$$

 In fact for $T=U_n(Y)$ the $i,j$ block of $TT^*$ for $i\ge j$ is $D_i Y E_i Y^* D_j$, also the block of $T Y^*$. Thus $\|TT^*\|_{\rm HS}^2\le2\|TY^*\|_{\rm HS}^2\le2\|T\|_4^2\|Y\|_4^2$ by trace Cauchy–Schwarz.

Set $T_0'=U_n(P)$ and $T_{k+1}'=U_n(T_k'P)$. Their $i$-th rows for $i<n$ are exactly $D_i P C_i^k P E_i$, by induction interpreting $C_i^0$ as the identity on $PX$. Their fourth norms are at most $2^{(k+1)/2}d^{1/4}$. For $W(t)=\sum_k w_k t^k$, set $T'=\sum_k w_k T'_k$, $L=\sum_k |w_k|2^{(k+1)/2}$. Then

$$
\sum_{i<n}\|D_i P W(C_i)P E_i B\|_{\rm HS}^2
        =\|T'B\|_{\rm HS}^2
        \le L^2\sqrt{d\,{\rm rank}\,B}.
$$

 The last step uses Cauchy–Schwarz for the trace of $B(T')^*T'$. Let $n\to\infty$. This proves ${\rm rank}\,B\ge L^{-4}d$.

<a id="part-an-unconditional-inverse-moment-for-finite-consequences-and-limitation"></a>

#### (vi) Consequences and limitation

We have proved [(35.2.1)](#equation-an-unconditional-inverse-moment-for-finite-commuting-statement) with $c=L^{-4}$ for strict first contraction. The passage from $t S_1$ to $S_1$ at a closed threshold is exactly [Proposition 35.1.5(v)](#part-a-trace-bound-for-relative-spectral-growth-and-moments). For any $0<p<\log(1+c)/(2\log\Lambda)$, iterate at thresholds $\Lambda^{-j}h_0$ to get

$$
d(\Lambda^{-j}h_0)\le(1+c)^{-j}\dim X.
$$

 Summing geometric intervals gives [(35.2.2)](#equation-an-unconditional-inverse-moment-for-finite-commuting-statement-2) with, for example,

$$
C=h_0^{-2p}\left(1+
               \frac{\Lambda^{2p}}{1-\Lambda^{2p}/(1+c)}\right).
$$

 In particular, in every finite commuting-contraction test there is a right inverse $R^*A^{-1}$ with the average of the $2p$-th powers of its singular values bounded by $C$. No averaging over the parent or the representation occurs here.

The proof does not bound a prescribed diagonal entry of $A^{-p}$, including the entry at the vector of the polynomial law in the semigroup. It gives no uniform operator bound. Increasing the dimension may put one bad direction in a negligible part of the normalized trace, as in the unresolved issue after [(35.1.35)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement-2). One can ask whether a localized version can weight the trace by the spectral mass of one cyclic vector while retaining the upper bound in [(35.2.9)](#equation-an-unconditional-inverse-moment-for-finite-commuting-a-rank-upper-bound-for-the).

<a id="proposition-commuting-cuts-with-hereditary-trace-bounds"></a>

### Proposition 35.2.2. Commuting cuts with hereditary trace bounds

This result concerns an abstract obstruction. The construction uses finite matrices. It has no uniformly gapped scalar bidisk realization.

<a id="part-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement"></a>

#### (i) Scope and statement

The question is whether the trace estimates of [Proposition 35.1.5](#proposition-a-trace-bound-for-relative-spectral-intervals) and [Proposition 35.2.1](#proposition-an-unconditional-inverse-moment-for-finite-commuting-pairs) can control one cyclic vector by passing to invariant subspaces and quotients. We test the matrix properties of the cuts, including the commutation and lifted differences used in [Criterion 35.1.4(ii)](#part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent).

Write $Y=R^*$, so $A=Y^*Y$. Here $Y$ is square. We construct invertible contractions $Y$ and decreasing commuting idempotents $T_i$ commuting with $Y$, with $T_0=I,\ T_n=0$. The algebra $\mathcal C$ they generate is unital and commutative. The eigenvalue moduli of $Y$ tend uniformly to one. The least singular value tends to zero.

Use **every unital contractive algebra representation** of $\mathcal C$ on a nonzero finite-dimensional Hilbert space $X$. This includes all finite amplifications $\mathcal C\otimes I_s$ and their nonzero subquotients $X=\mathcal M/\mathcal N$ with $\mathcal N\subseteq\mathcal M$ common invariant subspaces for this algebra. Indeed the quotient identifies isometrically with $\mathcal M\ominus\mathcal N$, and compression is contractive and multiplicative by invariance of both subspaces. Reuse $Y,T_i$ for the image operators and **recompute** $A=Y^*Y$ there. Write $P_h=\mathbf1_{[0,h^2]}(A)$, $d(h)=\operatorname{rank}P_h$.

For each fixed $\tau>0$, uniformly over this entire family, there is $h_\tau>0$ such that

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement"></a>

$$
d((1+\tau)h)\ \ge\ \exp\!\big(c\exp(1/(6h))\big)\,d(h)
                       \qquad(0<h<h_\tau) .
\tag{35.2.10}
$$

 Here $c>0$ is absolute. In particular

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement-2"></a>

$$
\sup_X\frac{\operatorname{tr}\exp(\exp(A^{-1/2}/16))}{\dim X}
 <\infty,\qquad
 \sup_X\frac{\operatorname{tr}A^{-p}}{\dim X}<\infty
 \quad\text{for every fixed }p>0.
\tag{35.2.11}
$$

 Yet on the original spaces there are unit vectors $x$ cyclic for $\mathcal C$ with $\langle A^{-p}x,x\rangle\to\infty$ for every $p>0$. Even the low-space approximation in [(35.1.37)](#equation-a-trace-bound-for-relative-spectral-intervals-uniform-control-on-the-cuts) will hold here with $O(h)$ in place of $2\epsilon+C_\epsilon h$. [Proposition 35.2.2(v)](#part-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic-repetition) gives exact adjacent lifts in $\mathcal C$ and explains the difference from powers of a contraction. The constants and rates in [(35.2.10)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement)–[(35.2.11)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement-2) concern this example only.

<a id="part-commuting-cuts-with-hereditary-trace-bounds-a-tensor-product-of-weighted-cyclic-shifts"></a>

#### (ii) A tensor product of weighted cyclic shifts

For integers $J$ sufficiently large let

$$
\alpha=\frac{\log\log J}{J},\quad n=J^J,\quad
 Ue_k=e_{k+1\bmod J},\quad B e_k=e^{\alpha k/J}e_k
                  \quad(0\le k<J)
$$

 on the standard basis of $\mathbb C^J$. All logarithms are natural unless marked. Put

$$
W=e^{-\alpha/J}BUB^{-1},\qquad
 Y=W^{\otimes J},\qquad C=B^{\otimes J}.
$$

 Every weight of $W$ is one except the wrap weight $e^{-\alpha}$. Thus $\|Y\|=1$. Since $Y=e^{-\alpha}C U^{\otimes J} C^{-1}$, every eigenvalue has modulus $e^{-\alpha}$. By direct diagonalization of $A=(W^*W)^{\otimes J}$,

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-a-tensor-product-of-weighted-cyclic"></a>

$$
\sigma_{\min}(Y)=e^{-J\alpha}=\frac1{\log J},\qquad
 \frac{\operatorname{tr}A^{-p}}{n}
 =\left(1+\frac{e^{2p\alpha}-1}{J}\right)^J\longrightarrow1.
\tag{35.2.12}
$$

 The minimum occurs at $x=e_{J-1}^{\otimes J}$.

Choose the orthonormal Fourier eigenbasis of $U$, with every coefficient of modulus $J^{-1/2}$, and let $L_i^0$ project onto the first $i$ words of its tensor basis ordered lexicographically, with the last digit fastest. Set

$$
T_i=C(I-L_i^0)C^{-1}\qquad(0\le i\le n).
$$

 These idempotents commute with $Y$ and satisfy $T_i T_j=T_{\max(i,j)}$. The differences $T_i-T_{i+1}$ are the coordinate idempotents in this conjugated basis. Since $C^{-1}x$ is a nonzero multiple of $x$, all its tensor Fourier coefficients are nonzero. Consequently the images of $x$ under those differences span the full space, proving cyclicity. At $h=1/\log J$ we have $P_hx=x$ and $(P_{(1+\tau)h}-P_h)x=0$ for every $\tau>0$. Every diagonal entry of $A^{-p}$ in the original orthonormal tensor Fourier basis equals the average in [(35.2.12)](#equation-commuting-cuts-with-hereditary-trace-bounds-a-tensor-product-of-weighted-cyclic), by flatness of its coefficients.

<a id="part-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest"></a>

#### (iii) Uniform estimates for the whole nest

We claim

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest"></a>

$$
\max_i\|T_i-(I-L_i^0)\|
           \le C_0\sqrt J\,\alpha\le C_1 J^{-1/3}.
\tag{35.2.13}
$$

 All constants denoted by $C_j$ below are absolute. Keep $J,\alpha$ fixed and define $b_l$ to be the maximum on the left with $l$ tensor digits, $0\le l\le J$. We have $b_0=0$. In the first Fourier digit, before conjugation by $B\otimes I$, the cut is a block diagonal $D$ with all blocks zero or identity except possibly one conjugated cut on the remaining $l-1$ digits. If $b_{l-1}\le1$, then $\|D\|\le2$. With $B=e^{\alpha H}$, $0\le H\le I$, we have

$$
(B\otimes I)D(B^{-1}\otimes I)
       =D+\alpha[H\otimes I,D]+O(\alpha^2).
$$

 The remainder bound is uniform by the exponential series and $\|[H\otimes I,Z]\|\le2\|Z\|$. Every diagonal block of the commutator vanishes since the first-digit matrix entries of $H$ act by scalars on the other digits.

Group the exceptional block against the remaining blocks, choosing any one block when none is exceptional. Subtract the original orthogonal cut. The four block norms are bounded entrywise by

$$
\begin{pmatrix}
        b_{l-1}+C_2\alpha^2&C_2\alpha\\
        C_2\alpha&C_2\alpha
       \end{pmatrix}.
$$

 Indeed the unperturbed difference is supported in the exceptional block, and there the first-order term vanishes. The operator norm is bounded by the Frobenius norm of this scalar majorant, by applying the block triangle inequality to the two input component norms. Thus $b_l^2\le b_{l-1}^2+C_3\alpha^2$. Since $J\alpha^2\to0$, induction closes for all sufficiently large $J$. This proves [(35.2.13)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest).

Let $\eta=2C_1 J^{-1/3}$, enlarging $C_1$ if needed, and start the sequence late enough that $\eta\le1$. In any of the representations in [Proposition 35.2.2(i)](#part-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement) we claim

$$
\|T_i\|,\|I-T_i\|\le1+\eta,\quad
 \|T_i-T_i^*\|\le\eta,\qquad
 \|Y^{-1}\|\le\log J.
$$

 The inverse is induced from the original inverse, a polynomial in $Y$ by finite dimensionality. The skew-adjoint estimate needs care because the algebra need not be closed under adjoints. For any nonzero idempotent $D$, the matrix relative to $(\ker D)^\perp\oplus\ker D$ has first column $(I,K)^{\mathsf T}$ and second column zero. Consequently $\|D-D^*\|^2=\|K\|^2=\|D\|^2-1$. A contractive representation therefore preserves the upper bound on the skew-adjoint part, also when it sends the idempotent to zero. The other bounds follow by contractivity. Moreover $\Delta_i=T_i-T_{i+1}$ satisfies $Y\Delta_i=\lambda_i\Delta_i$ with $|\lambda_i|=e^{-\alpha}$, also when the image of $\Delta_i$ in a quotient vanishes. Hence

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-2"></a>

$$
\Delta_i=Y(\lambda_i^{-1}\Delta_i),\qquad
 \|\Delta_i y\|\le C_4\|Y y\|.
\tag{35.2.14}
$$

 This uses commutation and $\|\Delta_i\|\le 4$.

In each representation form $E_i$ afresh as the orthogonal projection onto $(\ker T_i)^\perp$. They decrease from $I$ to zero by nesting. We have $T_i E_i=T_i,\ E_i T_i=E_i$ since $T_i$ kills its kernel and $T_i y-y\in\ker T_i$. The two-block matrix relative to $(\ker T_i)^\perp\oplus\ker T_i$ therefore gives

$$
\|T_i-E_i\|=\|T_i-T_i^*\|\le\eta.
$$

 If $P_h\ne0$, then $h\ge1/\log J$, so $\eta\le 2C_1\exp(-1/(3h))$. Thus for $0<h\le1$, including $P_h=0$,

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-3"></a>

$$
\|(T_i-E_i)P_h\|\le 2C_1 e^{-1/(3h)},\qquad
 \|(E_i-E_{i+1})P_h\|\le C_5 h.
\tag{35.2.15}
$$

 The second estimate uses [(35.2.14)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-2) and the first at each endpoint. The choice of $\alpha$ makes the global perturbation much smaller than the minimum singular value. Repeating cuts alone would preserve the size of each nonzero jump.

The oblique estimates of [(35.2.4)](#equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut), [(35.2.6)](#equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut-3) hold as well. For $y\in P_h X$ we have $\|T_i y\|\le 2\|E_i y\|$, $E_i(T_i-I)y=0$, and $\|(I-P_{\Lambda h})T_i y\|\le 2\|y\|/\Lambda$ for $\Lambda>1$, by the spectral lower bound there and $\|YT_i y\|\le 2h\|y\|$. By [(35.2.14)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-2), $\|E_i y\|\le\|T_i y\|\le2\|E_{i+1} y\|+C_4 h\|y\|$, which gives [(35.2.6)](#equation-an-unconditional-inverse-moment-for-finite-commuting-an-oblique-cut-3) after squaring and increasing the constant.

<a id="part-commuting-cuts-with-hereditary-trace-bounds-relative-ranks-and-trace-bounds-in-all-contractive-representations"></a>

#### (iv) Relative ranks and trace bounds in all contractive representations

Let $t>0,\ P=P_s,\ B'=P_{(1+t)s}-P_s,\ Q=I-P-B'$ for $s>0$. In this section $s$ denotes a spectral cutoff. From $Y T_i=T_iY$ we have

$$
A^{-1/2}(A T_i-T_i^* A) A^{-1/2}
         =(Y A^{-1/2})^*(T_i-T_i^*)(Y A^{-1/2})
$$

 of norm at most $\eta$. For completeness, put $Z=Q T_i P,\ Z'=Q T_i^* P$, and let $A_Q,A_P$ denote the restrictions to the indicated spectral blocks. Then $A_Q Z-Z'A_P=A_Q^{1/2}K A_P^{1/2}$ with $\|K\|\le\eta$. Multiplying on the left by $A_Q^{-1}$ gives

$$
\|Z\|\le\frac{\|Z\|+\eta}{(1+t)^2}+\frac{\eta}{1+t},
 \qquad \|Z\|\le\eta/t.
$$

 This is automatic for an empty block. Thus with $L_i=I-E_i$ and $s\le1$ we may take

$$
u=C_5s,\qquad v=\eta(1+1/t)
$$

 in [(35.1.36)](#equation-a-trace-bound-for-relative-spectral-intervals-trace-calculation-for-a-nest), which only uses an increasing orthogonal nest with $\|(L_{i+1}-L_i)P\|\le u,\ \|QL_iP\|\le v$. Its estimate is

$$
(1/6-3u^2-v^2)d(s)
        \le\sqrt{2d(s)\big(d((1+t)s)-d(s)\big)}.
$$

 In particular $3u^2+v^2\le1/12$ gives a rank factor at least $1+1/288$.

Fix $\tau>0$, suppose $d(h)>0$, and split $[h,(1+\tau)h]$ into $k=\lfloor e^{1/(6h)}\rfloor$ equal logarithmic steps. Use $t=(1+\tau)^{1/k}-1\ge\log(1+\tau)/k$. For this same matrix throughout the subdivision,

$$
u\le C_5(1+\tau)h,\qquad
 v\le2C_1 e^{-1/(3h)}
             \left(1+\frac{k}{\log(1+\tau)}\right).
$$

 Both tend uniformly to zero. Multiplying the rank factors proves [(35.2.10)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement) with $c=\tfrac12\log(1+1/288)$. This calculation uses only the abstract trace lemma [(35.1.36)](#equation-a-trace-bound-for-relative-spectral-intervals-trace-calculation-for-a-nest), independent of any slice bound.

Take $\tau=1$ and any $0<a<\min(h_1,1)$, writing $h_1$ for the cutoff in [(35.2.10)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement) at this ratio. At $s_j=2^{-j}a$, $j\ge0$, [(35.2.10)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement) gives $d(s_j)/\dim X\le \exp(-c\exp(1/(6s_j)))$. The part of the normalized trace in [(35.2.11)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement-2) with singular values in $(s_j/2,s_j]$ is bounded by

$$
\exp\!\left(\exp(1/(8s_j))-c\exp(1/(6s_j))\right).
$$

 This is summable. The part above $a$ is bounded by $\exp(\exp(1/(16a)))$, proving [(35.2.11)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement-2) including the power bounds by scalar comparison. In particular, even this rapid rank growth can coexist with a vanishing singular minimum. Here $\log\log n=\log J+\log\log J$ and the minimum in [(35.2.12)](#equation-commuting-cuts-with-hereditary-trace-bounds-a-tensor-product-of-weighted-cyclic) has order $1/\log\log n$.

<a id="part-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic-repetition"></a>

#### (v) Exact lifts of intervals and dyadic repetition

The adjacent lift [(35.2.14)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-2) costs a bounded amount in the same algebra, independently of $J$. More generally for $0\le a<b\le n$, $k=b-a$,

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic"></a>

$$
\|(T_a-T_b)Y^{-1}\|\le C_6\log(e+k).
\tag{35.2.16}
$$

 For $k>J$, this follows from $\|Y^{-1}\|\le\log J$. For $k\le J$, on the original space the interval meets at most two blocks of words with fixed first $J-1$ digits. The idempotent $D$ of each full such block is a difference of two cuts, so $\|D\|\le4$. Write $D=D'\otimes I$ where $D'$ is the conjugated single-word idempotent of the first $J-1$ digits. Since $D'$ lies in one eigenspace for right multiplication by $W^{\otimes (J-1)}$, with eigenvalue of modulus $e^{-\alpha(J-1)/J}$,

$$
\|D Y^{-1}\|
          = e^{\alpha(J-1)/J}\|D'\|\,\|W^{-1}\|
          \le 4e^{2\alpha}.
$$

 Multiply this operator on the left by $T_a-T_b$ and sum over the at most two blocks. This proves [(35.2.16)](#equation-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic) on the original space and thus also in every representation in [Proposition 35.2.2(i)](#part-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement) by multiplicativity and contractivity.

Repeat cuts using the integer clock

$$
\phi(i)=\min\big(n,\#\{l\ge0:2^l\le i\}\big),\qquad
             \widehat T_i=T_{\phi(i)}\qquad(i\ge0).
$$

 Here $l$ runs through integers. For integers $0\le i<j$, $\phi(j)-\phi(i)\le1+\log_2(j/(i+1))$, by counting powers in $[i+1,j]$. Consequently

<a id="equation-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic-2"></a>

$$
\begin{aligned}
  \widehat T_i&=Y G_{ij}+\widehat T_j,\qquad
        G_{ij}=(\widehat T_i-\widehat T_j)Y^{-1}\in\mathcal C,\\
 \|G_{ij}\|&\le C_7\log\!\big(e+\log(j/(i+1))\big)
       \le C_\beta(1+\log(1+j/(i+1)))^\beta
                         \quad(\beta>0).
 \end{aligned}
\tag{35.2.17}
$$

 The constants are independent of $J,i,j$, and the representation. The lift is uniformly bounded for $j=i+1$ and $j=2i,\ i\ge1$. Also $\widehat T_i\widehat T_j=\widehat T_{\max(i,j)}$, and

$$
\|(\widehat T_i\widehat T_j-\widehat T_{i+j})Y^{-1}\|\le C_8
$$

 because $\phi(i+j)-\phi(\max(i,j))\le1$. Thus there is a bounded lift of the failure of the power law. The estimates in [(35.2.15)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-3) remain valid upon this repetition, which omits no cuts.

For any prescribed $\epsilon>0$ the sequence satisfies $\|T_i-T_i^*\|\le2\epsilon,\ \|T_i\|,\|I-T_i\|\le1+\epsilon$ for all sufficiently large $J$. If these inequalities are required simultaneously for the whole family at that $\epsilon$, on the finitely many exceptional $J$ one can use $I$ at index zero and zero thereafter, with the same choice for the orthogonal cuts. For the one new jump $\Delta_0=I$, replace the eigenvalue formula in [(35.2.14)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-2) by $I=Y Y^{-1}$. Its norm estimate and [(35.2.15)](#equation-commuting-cuts-with-hereditary-trace-bounds-uniform-estimates-for-the-whole-nest-3)–[(35.2.17)](#equation-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic-2) hold with constants depending also on $\epsilon$, using the finite maximum of $\|Y^{-1}\|$ on the exceptional indices. Keep the original algebra and representations throughout. The ranks and trace bounds are unchanged.

<a id="part-commuting-cuts-with-hereditary-trace-bounds-limits-of-the-example"></a>

#### (vi) Limits of the example

The lifts in [(35.2.17)](#equation-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic-2) compare cuts. [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) compares actual powers of a common coordinate and uses a column of analytic functions on the closed bidisk. The repeated cuts here fail even the exact power law. For instance $\widehat T_1^2=\widehat T_1\ne\widehat T_2$ on the original spaces. The orthogonal $E_i$ arise from kernels. There is no claimed common isometric dilation producing these projections from coordinate powers, no parent row, and no law or moment condition on $x$.

In fact there is no realization of the whole example as $R=F(S_1,S_2)$ for scalar bidisk algebra functions uniformly bounded below by a fixed $\delta>0$ on the closed bidisk and commuting contractions $S_1,S_2$. The reciprocal belongs to the algebra with norm at most $1/\delta$, so the contraction calculus of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) would bound $\|Y^{-1}\|$ by $1/\delta$, contradicting [(35.2.12)](#equation-commuting-cuts-with-hereditary-trace-bounds-a-tensor-product-of-weighted-cyclic). The example makes no assertion against the full corona problem or the possibility of a bound using the analytic realization. It rules out deducing such a bound solely from the stated cut identities, approximate power laws with bounded lifts, and even the hereditary trace estimates [(35.2.10)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement)–[(35.2.11)](#equation-commuting-cuts-with-hereditary-trace-bounds-scope-and-statement-2).

One can ask whether the exact common coordinate in [Proposition 35.1.5](#proposition-a-trace-bound-for-relative-spectral-intervals) controls the spectral weight of one cyclic vector through a sum over all cuts with coefficients chosen from that vector, with a bound independent of the number of cuts. Any such proof using only the abstract estimates above would also apply to $x$ in [Proposition 35.2.2(ii)](#part-commuting-cuts-with-hereditary-trace-bounds-a-tensor-product-of-weighted-cyclic-shifts) and so must fail.

<a id="proposition-all-normalized-inverse-moments-for-finite-commuting-pairs"></a>

### Proposition 35.2.3. All normalized inverse moments for finite commuting pairs

We remove the hypothesis on $S_z$ in the moment assertion [(35.1.35)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement-2). The conclusion concerns a normalized trace. It does not give an operator bound. The argument does not assert [(35.1.34)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement) at every threshold.

<a id="part-all-normalized-inverse-moments-for-finite-statement-and-selection-of-a-scale"></a>

#### (i) Statement and selection of a scale

Fix $m,\delta$ and a parent $F\in A(\mathbb D^2)^{1\times m}$ satisfying $\delta\le |F|\le1$ on the closed bidisk. For commuting contractions $S_1,S_2$ on a nonzero finite-dimensional Hilbert space $X$, write

$$
R=F(S_1,S_2),\quad A=RR^*,\quad P_t=\mathbf1_{[0,t^2]}(A),
 \qquad d(t)={\rm rank}\, P_t .
$$

 We use the isometric dilation and matrix norm bound of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts). The individual algebra inverse implies $A>0$. For every $p>0$ we claim

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-statement-and-selection-of-a-scale"></a>

$$
{\rm tr}\,A^{-p}\le C(p,m,\delta)\dim X .
\tag{35.2.18}
$$

 In particular this holds for every semigroup compression in [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test), without any moment or size constraint on the positive weight.

It suffices to treat $\|S_1\|<1$, since replacing $S_1$ by $r S_1$ and letting $r\uparrow1$ gives norm convergence for each fixed test. Suppose for some fixed $a>0$ that $d(t)t^{-a}/\dim X$ is unbounded. On each of a sequence of tests with unbounded maxima choose $h$ attaining its maximum over $t>0$, necessarily at a singular value. Pass to a sequence of maxima tending to infinity. Then $h\to0,\ d=d(h)>0$, and

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-statement-and-selection-of-a-scale-2"></a>

$$
d(Lh)\le L^a d \qquad(L\ge1).
\tag{35.2.19}
$$

 We will contradict this simultaneously for all fixed $L$ using dyadic cuts, in two uniformly equivalent metrics.

<a id="part-all-normalized-inverse-moments-for-finite-a-bounded-last-coefficient"></a>

#### (ii) A bounded last coefficient

We need only the following weak part of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). For each integer $k\ge1$ and $i\ge1$,

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-a-bounded-last-coefficient"></a>

$$
z^i=FG_{ik}+z^{(1+k)i} b_{ik},\qquad
 \|G_{ik}\|_\infty\le C_k,\quad \|b_{ik}\|_\infty\le M.
\tag{35.2.20}
$$

 At $i=0$ replace this by $1=FG_{0k}+z^k b_{0k}$. The important point is that $M$ is independent of $k$, while $C_k$ need only be finite for each $k$. Both may depend on $m,\delta$.

Here are details to reduce dependence on earlier power estimates. Use [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used) repeatedly from $n=i$ until the doubled exponent reaches or exceeds $D+j$, absorbing any excess in the last coefficient. For $n=0$ first use the frozen inverse at zero to reach exponent one. With $D=n+d_0,\ d_0=k\max(1,i)$, this gives

$$
z^n=FU+z^{D+j} W,\qquad
 \|U\|_\infty+\|W\|_\infty\le C(2+(D+j)/(n+1))^C
$$

 because the cost per doubling is bounded by a fixed factor.

Use the averaging identity in the proof of [Theorem 2.8.2](duality-and-the-slice-norm.md#theorem-sharp-control-of-the-second-coefficient), specifically [§2.8(v)](duality-and-the-slice-norm.md#subsection-projection-duality-and-the-sharp-power-a-factor-of-prescribed-order). For $a_0=e^{-1/d_0}\xi$, $\xi\in\mathbb T$, take frozen disk inverses $W_{a_0}(w)$ at $a_0$, continuous in the parameter with uniform bound by local continuation and a finite partition of unity. Set $c_{a_0}=1-FW_{a_0}$. On $|z|=1$ average

$$
T=\int (z/a_0)^{d_0} P_{a_0}(z)c_{a_0}\,dm(\xi),\quad
 V_j=\int (z^{d_0+j}/a_0^{d_0}-a_0^j)P_{a_0}(z)W_{a_0}\,dm(\xi).
$$

 The Poisson kernel equals $(1-|a_0|^2)z/((z-a_0)(1-\bar a_0 z))$ there. The pole cancels in both integrands. Hence $T\in z^{d_0+1}A(\mathbb D^2)$, both norms are bounded uniformly, and $z^j(1-T)=FV_j+E_j$ with $\|E_j\|_\infty\le C e^{-j/d_0}$ by the Poisson average of $(z/a_0)^{d_0}$ and the remaining term with $a_0^j$. Thus

$$
z^n=F[U(1-T)+z^D W V_j]+z^D[T/z^{d_0}+WE_j].
$$

 Take $j=J_k d_0$ with $J_k$ large enough to make $C(2+(1+J_k)k+1)^C e^{-J_k}\le1$, increasing the constants as necessary. This proves [(35.2.20)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-bounded-last-coefficient).

<a id="part-all-normalized-inverse-moments-for-finite-summed-comparison-on-a-dyadic-family"></a>

#### (iii) Summed comparison on a dyadic family

Put $N=S_1^*$, $T_i=(z^i b_{i1})(S_1,S_2)^*$ for $i\ge1$, with the star on the value of the whole scalar function, and $T_0=I$. Use the indices

$$
\mathcal I=\{0,1,2,4,8,\ldots\},\qquad
 i^+=\max(1,2i),\qquad l_i=\max(1,i).
$$

 Let $B$ be any positive matrix with $I\le B\le2I,\ N^*B N\le B$. View $X$ as a Hilbert space with norm $\|\cdot\|_B$, dilate $N$ as the restriction of the adjoint of an isometry $V_B$ to a coinvariant copy $J_B X$, and denote the tail projections there by

$$
E_i^B=V_B^i V_B^{*i}, \qquad D_i^B=E_i^B-E_{i^+}^B .
$$

 For instance use the defect-space shift dilation of the adjoint of $N$ in this metric. The embedding $J_B$ satisfies $J_B^*J_B=B$ when the adjoint is taken with the original metric on $X$. In particular $J_B^* E_i^B J_B=N^{*i} B N^i$.

Fix $L\ge1$. Let $Y_i$ be arbitrary operators from finite-dimensional spaces into $P_{Lh}X$, with $\sup_i\|Y_i\|\le1,\ \sum_i\|Y_i\|_2^2\le d$, using the original metric and Hilbert–Schmidt norm $\|\cdot\|_2$. Along [(35.2.19)](#equation-all-normalized-inverse-moments-for-finite-commuting-statement-and-selection-of-a-scale-2) we claim, uniformly for these families and $B$,

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family"></a>

$$
\sum_{i\in\mathcal I}\big(
 \|J_B T_i Y_i-E_i^B J_B Y_i\|_2^2
       +\|D_i^B J_B Y_i\|_2^2\big)=o(d).
\tag{35.2.21}
$$

 All little-oh estimates are along the chosen sequence. A fixed multiple of either family bound is harmless.

First,

$$
\|E_i^B J_B(T_i-I)Y_i\|_2=\|J_B N^i(T_i-I)Y_i\|_2
                  \le C Lh\|Y_i\|_2
$$

 by [(35.2.20)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-bounded-last-coefficient) with $k=1$, including the trivial case $i=0$. To control the low frequencies of $T_iY_i$, set $U_{ik}=b_{ik}(S_1,S_2)^* T_i Y_i$. Then

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family-2"></a>

$$
\|N^{kl_i} U_{ik}-T_iY_i\|_2\le C_k Lh\|Y_i\|_2,\qquad
 \|U_{ik}\|\le M^2,\qquad
 \|R^*U_{ik}\|_2\le M^2 Lh\|Y_i\|_2.
\tag{35.2.22}
$$

 For the first bound, multiply the adjoint equation from [(35.2.20)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-bounded-last-coefficient) by $b_{i1}(S_1,S_2)^*$ for $i>0$. At zero use the separate identity. The last bound uses commutation of all scalar adjoints with each component of $R^*$.

Fix $H\ge1$. The part $(I-P_{Hh})U_{ik}$ has Hilbert–Schmidt norm at most $M^2 L\|Y_i\|_2/H$. Applying $I-E_{i^+}^B$ to $J_B N^{kl_i}U_{ik}$ measures exactly the norm of the part of $J_B U_{ik}$ in the projection

$$
D_{ik}'=E_{kl_i}^B-E_{kl_i+i^+}^B .
$$

 For $1\le k\le K$ these intervals have multiplicity at most $C\log(2K)$ over all $i$. Indeed for an integer slot $v>0$, a positive dyadic $i$ must satisfy $v/(K+2)<i\le v$, with at most two $k$'s per $i$, and the zero index adds at most one. The assertion holds for the projections by the orthogonal differences of integer tails. Consequently

$$
\sum_{i,k\le K}^{\prime}\|D_{ik}'J_B P_{Hh} U_{ik}\|_2^2
 \le M^4 \sum_{i,k\le K}^{\prime}\|D_{ik}'J_B P_{Hh}\|_2^2
 \le C M^4\log(2K)\,d(Hh).
$$

 Here the prime means all $i\in\mathcal I,\ 1\le k\le K$. Squaring the three bounds and averaging in $k$ yields

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family-3"></a>

$$
\frac1d\sum_i\|(I-E_{i^+}^B)J_B T_iY_i\|_2^2
 \le C M^4\left(\frac{H^a\log(2K)}{K}+\frac{L^2}{H^2}\right)
              +C_{K,L}'h^2 .
\tag{35.2.23}
$$

 First let $h\to0$, then $K\to\infty$, then $H\to\infty$. Together with the high-frequency estimate this proves [(35.2.21)](#equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family), since $D_i^B\le E_i^B$ and $D_i^B\le I-E_{i^+}^B$.

<a id="part-all-normalized-inverse-moments-for-finite-a-second-metric-and-spectral-separation"></a>

#### (iv) A second metric and spectral separation

Use both $I$ and

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation"></a>

$$
B=I+A(A+h^2 I)^{-1}.
\tag{35.2.24}
$$

 For the latter, $N^*A N\le A$ by $R^*N=N^{\oplus m}R^*$. The quadratic form of $B-I$ on $x$ is the infimum over $x=u+v$ of $h^{-2}\langle Au,u\rangle+\|v\|^2$, as seen by minimizing in each eigendirection. Applying $N$ to the decomposition proves $N^* B N\le B$. The norm comparison is uniform even at the very bottom singular value.

Compressing [(35.2.21)](#equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family) by $J_B^*$ gives

$$
\sum_i\|(B T_i-N^{*i} B N^i)Y_i\|_2^2=o(d).
$$

 Since $N^{*i} B N^i$ is self-adjoint, the same estimate on a second family $Z_i$ as in [Proposition 35.2.3(iii)](#part-all-normalized-inverse-moments-for-finite-summed-comparison-on-a-dyadic-family) and Cauchy–Schwarz imply

$$
\sum_i {\rm tr}\, Z_i^*(B T_i-T_i^* B)Y_i=o(d).
$$

 Use the identity metric as well, with the family $B Y_i$, whose range stays in $P_{Lh}X$, to obtain

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation-2"></a>

$$
\sum_i {\rm tr}\, Z_i^*[B,T_i]Y_i=o(d).
\tag{35.2.25}
$$

 Here and below the two families have the same domain at each index.

Now take $Y_i$ with range in $PX=P_hX$. Fix $b>1,\ L>b$, and let $Q_L=P_{Lh}-P_{bh}$. Use $Z_i=Q_L T_i Y_i$, which meets the family bounds up to a fixed factor. On $PX$, $B\le3I/2$, whereas on $Q_L X$ it is at least $c_b I$, where $c_b=1+b^2/(1+b^2)>3/2$. Apply [(35.2.25)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation-2) to $B^jY_i,\ B^{-j-1}Z_i$ for $0\le j<n$, first keeping $n$ fixed. Telescoping gives

$$
\sum_i\|Z_i\|_2^2
     = \sum_i {\rm tr}\,Z_i^* B^{-n} T_i B^n Y_i+o_n(d).
$$

 The absolute value of the main term is at most $M^2 d(3/(2c_b))^n$. Taking the limit along the sequence, then $n\to\infty$, proves $\sum_i\|Q_L T_i Y_i\|_2^2=o(d)$ for fixed $L$. The remaining part above $Lh$ contributes at most $M^2 d/L^2$ by commutation with $R^*$. Letting $L\to\infty$ and using [(35.2.21)](#equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family) in the original metric, identify $X$ with its copy in that dilation and extend the spectral projections by zero. With $E_i=E_i^I$ we have proved

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation-3"></a>

$$
\sum_i\|(I-P_{bh}) E_i Y_i\|_2^2=o(d)
                       \qquad(b>1\ \text{fixed}).
\tag{35.2.26}
$$

<a id="part-all-normalized-inverse-moments-for-finite-rank-growth-at-the-selected-scale"></a>

#### (v) Rank growth at the selected scale

On the original dilation let $D_i=E_i-E_{i^+},\ H_i=P D_iP,\ C_i=P(I-E_i)P$, as operators on $PX$ for the compressions. Since $N$ is strict, $\sum_i H_i=I_{PX}$. Use $Y_i=H_i^{1/2}$ in [(35.2.21)](#equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family) and [(35.2.26)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation-3). It follows that

$$
\sum_i{\rm tr}\,H_i^2=o(d),\qquad
 \sum_i\|(I-P_{bh})(I-E_i)Y_i\|_2^2=o(d).
$$

 The first identity uses $\|D_iY_i\|_2^2={\rm tr}\,H_i^2$. In the second we used $Y_i\in PX$ in the sense of its range.

For $g(t)=t^2/2-t^3/3$, the difference between ${\rm tr}(g(C_i+H_i)-g(C_i))$ and ${\rm tr}(C_i-C_i^2)H_i$ is bounded by $3{\rm tr}\,H_i^2$ by direct expansion. Sum, use $g(1)-g(0)=1/6$ and $C_i-C_i^2=P(I-E_i)(I-P)(I-E_i)P$. Writing $B_0=P_{bh}-P$, we get

<a id="equation-all-normalized-inverse-moments-for-finite-commuting-rank-growth-at-the-selected-scale"></a>

$$
(1/6-o(1))d=\sum_i\|D_i P(I-E_i)B_0\|_2^2
                   \le \sqrt{2d\,{\rm rank}\, B_0}.
\tag{35.2.27}
$$

 The equality uses cyclicity of trace. The upper bound is the triangular calculation in [Proposition 35.1.5(ii)](#part-a-trace-bound-for-relative-spectral-trace-calculation-for-a-nest) applied to this dyadic nest. For a finite initial segment, $T=\sum D_i P(I-E_i)$ has $\|T\|_2^2\le d$ and the $i,j$ blocks of $TT^*$ for $i\le j$ equal those of $TP$. Thus $\|TT^*\|_2^2\le2d$, and trace Cauchy–Schwarz bounds $\|TB_0\|_2^2$. Increase the segment to exhaust the sum.

It follows that $\liminf d(bh)/d\ge1+1/72$. Choose $b>1$ with $b^a<1+1/72$, contradicting [(35.2.19)](#equation-all-normalized-inverse-moments-for-finite-commuting-statement-and-selection-of-a-scale-2). We have proved for each $a>0$ a uniform estimate $d(t)\le C_a t^a\dim X$. Taking $a>2p$ and summing on the intervals $(2^{-j-1},2^{-j}]$ for the singular values gives [(35.2.18)](#equation-all-normalized-inverse-moments-for-finite-commuting-statement-and-selection-of-a-scale).

The independent choices of the cutoff $H$, shift count $K$ and large spectral threshold $L$ are essential here. The argument supplies no individual diagonal bound on $A^{-p}$, even for a cyclic vector. The abstract construction in [Proposition 35.2.2](#proposition-commuting-cuts-with-hereditary-trace-bounds) illustrates that difficulty. This proof uses the common analytic coordinate in [(35.2.22)](#equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family-2) and does not produce either the uniform approximation of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) or strictness at one.

<a id="proposition-amplification-at-the-least-singular-value"></a>

### Proposition 35.2.4. Amplification at the least singular value (conditional)

For a fixed finite representation we determine the largest possible limiting fraction of singular values at its minimum under arbitrary finite amplification and restriction of the adjoints. The estimate approaching that minimum depends on the original representation. For metrics given by inverse powers of the row square we give uniform bounds at every threshold, with sharp rank factors.

<a id="part-amplification-at-the-least-singular-value-setting-and-questions"></a>

#### (i) Setting and questions

Fix $m\ge1,\ 0<\delta<1$. Let $F\in A(\mathbb D^2)^{1\times m}$, with $\delta\le|F|\le1$ throughout the closed bidisk. Take any commuting pair $S=(S_1,S_2)$ of contractions on a nonzero finite-dimensional Hilbert space $X$. With the calculus of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) put

$$
T_j=F_j(S),\qquad R=[T_1,\ldots,T_m],\qquad
 {\cal L}(Y)=\sum_{j=1}^m T_jYT_j^*,\qquad A=RR^*={\cal L}(I).
$$

 An individual algebra inverse of $F$ gives $A>0$. For a positive definite matrix $B$ write $d_h(B)=\operatorname{rank}\mathbf1_{[0,h^2]}(B)$. Write $\lambda=\min\sigma(A)>0,\ E=\ker(A-\lambda I)$, and let $\mathscr A$ be the unital algebra generated by $S_1^*,S_2^*$.

The normalized trace bounds of [(35.2.2)](#equation-an-unconditional-inverse-moment-for-finite-commuting-statement-2) and, assuming $S_z\le1$, [(35.1.35)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement-2) do not directly control one prescribed vector. One might try to increase the fraction of small singular values by changing the representation. All representations below keep the same parent. No assertion about the unrestricted corona bound follows here.

For $r\ge1$ a finite integer, use $X^r=\mathbb C^r\otimes X$ and write $D^{(r)}=I_r\otimes D$. Allow any nonzero $U\subset X^r$ invariant under $\mathscr A^{(r)}$. Take the pair whose adjoints on $U$ are the restrictions of the amplified adjoints. These still commute and are contractions. By polynomial approximation the new row square is

$$
A_U=P_U A^{(r)}|_U .
$$

 Indeed $T_j^{*(r)}$ preserves $U$, and the squared norm of the new adjoint row on $x\in U$ is $\sum_j\|T_j^{*(r)}x\|^2$. In particular $A_U\ge\lambda I_U$.

We prove

<a id="equation-amplification-at-the-least-singular-value-setting-and-questions"></a>

$$
\boxed{\displaystyle
 \lim_{h\downarrow\sqrt\lambda}\ \sup_{r,U}
             \frac{d_h(A_U)}{\dim U}
   =\sup_{r,U}\frac{d_{\sqrt\lambda}(A_U)}{\dim U}
   =\max_{\substack{0\ne W\subset X\\ \mathscr A W\subset W}}
             \frac{\dim(E\cap W)}{\dim W}.}
\tag{35.2.28}
$$

 Here $F,S,X$ are fixed before the limit, and $r,U$ may vary with $h$. [Proposition 35.2.4(ii)](#part-amplification-at-the-least-singular-value-the-exact-minimum)–[Proposition 35.2.4(iv)](#part-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of-this-representation) give the proof. [Proposition 35.2.4(v)](#part-amplification-at-the-least-singular-value-which-metrics-these-statements-cover)–[Proposition 35.2.4(vii)](#part-amplification-at-the-least-singular-value-tests-of-the-range-and-rank-factors) concern changes of metric, including ones that need not be restrictions of amplifications.

<a id="part-amplification-at-the-least-singular-value-the-exact-minimum"></a>

#### (ii) The exact minimum

Define the dimension ratio

$$
c=\min_{0\ne V\subset E}\frac{\dim(\mathscr A V)}{\dim V},
 \qquad \mathscr A V=\operatorname{span}\{Dv:D\in\mathscr A,\ v\in V\}.
$$

 The possible ratios form a finite set and $c\ge1$. The maximum on the right of [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions) is $1/c$. For one inequality take $V=E\cap W$ when nonzero. For the reverse take $W=\mathscr A V$ for a minimizer. This already gives the lower bound for [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions) with $r=1$.

At the exact minimum the spectral space in $U$ is $U\cap E^r$ by positivity of $A-\lambda I$. For $1\le j\le r$ consider the vectors in $U$ with coordinates $1,\ldots,j-1$ zero and let $W_j\subset X$ be their image in coordinate $j$. Each $W_j$ is invariant under $\mathscr A$, and $\dim U=\sum_j\dim W_j$ by successive kernel and image dimensions. Applying the same process to $U\cap E^r$ gives

$$
\dim(U\cap E^r)\le\sum_j\dim(W_j\cap E)\le \dim U/c .
$$

 A vector of small Rayleigh quotient above the minimum need not have a small quotient on each coordinate separately. To handle the limit with unbounded $r$ we use the following finite-dimensional estimate.

<a id="part-amplification-at-the-least-singular-value-scaling-the-maps-out-of-the-bottom-eigenspace"></a>

#### (iii) Scaling the maps out of the bottom eigenspace

Fix a vector-space basis $D_1,\ldots,D_l$ of $\mathscr A$, and let $L_i=D_i|_E:E\to X$. For each $0<c'<c$ there are positive definite matrices $H$ on $E$ and $J\le I$ on $X$ such that $B_i=JL_iH^{1/2}$ satisfy

<a id="equation-amplification-at-the-least-singular-value-scaling-the-maps-out-of-the"></a>

$$
\sum_i B_i^*B_i=c'I_E,\qquad
            \sum_i B_iB_i^*\le I_X .
\tag{35.2.29}
$$

 We include the minimization argument, as dependence on these matrices matters.

For $H>0$ minimize

$$
{\cal F}(H)=\log\det\left(I_X+\sum_i L_i H L_i^*\right)
                         -c'\log\det H .
$$

 To check coercivity, suppose a sequence escapes compact subsets of the positive definite cone with bounded upper values of ${\cal F}$. Pass to a subsequence with ordered eigenvalues $s_1\ge\cdots\ge s_e>0$, $e=\dim E$, and corresponding orthonormal eigenbases $v_1,\ldots,v_e$ converging to a basis $v_1^0,\ldots,v_e^0$. Pass again so the number $k$ of $s_j\ge1$ is fixed.

Among the columns $L_i v_j^0$ for $j=1,\ldots,k$, select independent columns greedily in increasing order of $j$, including a column whenever it enlarges the span. If $n_j$ are the numbers selected at each index, then

$$
\sum_{j=1}^u n_j=\dim\big(\mathscr A\operatorname{span}\{v_1^0,\ldots,v_u^0\}\big)
                              \ge cu\qquad(1\le u\le k).
$$

 The corresponding columns with $v_j$ in place of $v_j^0$ have Gram determinant bounded below by a fixed positive constant along the subsequence. Using only these selected columns in the positive sum inside the first determinant gives a lower bound $C\prod_{j\le k}s_j^{n_j}$. Indeed for their matrix $M$ with the columns scaled by $\sqrt{s_j}$, use $\det(I+MM^*)=\det(I+M^*M)\ge\det(M^*M)$. The empty product is one.

Summation by parts on the decreasing nonnegative numbers $\log s_j,\ j\le k$, now gives

$$
{\cal F}(H)\ge \log C+
    (c-c')\sum_{j\le k}\log s_j+c'\sum_{j>k}\log(1/s_j).
$$

 The right side diverges on escape from compact sets. Thus a positive definite minimizer exists. Define $J=(I+\sum_i L_iHL_i^*)^{-1/2}$. Differentiating at the minimum in every Hermitian direction yields $\sum_i L_i^*J^2L_i=c'H^{-1}$, giving the first equality in [(35.2.29)](#equation-amplification-at-the-least-singular-value-scaling-the-maps-out-of-the). The second sum is $I-J^2$.

<a id="part-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of-this-representation"></a>

#### (iv) Uniformity over all finite amplifications of this representation

If $E=X$, [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions) holds immediately. Otherwise let $\mu>\lambda$ be the next distinct spectral value of $A$. For $\lambda\le h^2<\mu$ set

$$
\eta_h=\frac{h^2-\lambda}{\mu-h^2},\qquad
       K_{c'}=\|H\|\sum_i\|D_i\|^2 .
$$

 We prove, with $K_{c'}$ independent of $r,U,h$,

<a id="equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of"></a>

$$
(c'-K_{c'}\eta_h)\,d_h(A_U)\le\dim U .
\tag{35.2.30}
$$

 In this proof suppress the superscripts for ampliations. Let $L=\mathbf1_{[0,h^2]}(A_U)U$. Every $x\in L$ satisfies

$$
\lambda\|P_E x\|^2+\mu\|(I-P_E)x\|^2\le
          \langle Ax,x\rangle\le h^2\|x\|^2,\qquad
 \|(I-P_E)x\|^2\le\eta_h\|P_E x\|^2 .
$$

 Thus $x\mapsto H^{-1/2}P_E x$ is injective on $L$. Take an orthonormal basis of its image, writing each basis vector as $y=H^{-1/2}P_E x$. For each $i$, $JD_i x\in JU$ by invariance. Therefore

$$
\operatorname{dist}(B_i y,JU)
   \le\|J D_i(I-P_E)x\|
   \le\|D_i\|\sqrt{\eta_h\|H\|}.
$$

 By the first part of [(35.2.29)](#equation-amplification-at-the-least-singular-value-scaling-the-maps-out-of-the), $\sum_i\|P_{JU}B_i y\|^2\ge c'-K_{c'}\eta_h$. Summing over the orthonormal basis gives the left side of [(35.2.30)](#equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of) as a lower bound. Extending to a full orthonormal basis of $E^r$ gives an upper bound ${\rm tr}(P_{JU}\sum_i B_i B_i^*)\le\dim U$, proving [(35.2.30)](#equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of). First send $h\downarrow\sqrt\lambda$ for fixed $c'$, then $c'\uparrow c$. This proves [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions).

The factor $1/c$ itself is at most $C\lambda^p$ for the constants of [(35.2.2)](#equation-an-unconditional-inverse-moment-for-finite-commuting-statement-2), by applying that bound on a maximizing $W$ in [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions). Under $S_z\le1$, [Proposition 35.1.5](#proposition-a-trace-bound-for-relative-spectral-intervals) gives the same conclusion for each fixed positive $p$ with its own constant. Thus at the exact minimum even unrestricted multiplicity in the starting amplification cannot improve on the best original invariant subspace. The constants $K_{c'}$ and $\mu-\lambda$ in [(35.2.30)](#equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of) have no established uniform control along a sequence of different representations.

<a id="part-amplification-at-the-least-singular-value-which-metrics-these-statements-cover"></a>

#### (v) Which metrics these statements cover

Given $Y>0$ on $X$, use the squared norm $\langle Y^{-1}x,x\rangle$. The pair in ordinary Hilbert space coordinates is $S_{i,Y}=Y^{-1/2}S_iY^{1/2}$, and both operators are contractions precisely when $S_iYS_i^*\le Y$ for $i=1,2$. In that case the new row square is

<a id="equation-amplification-at-the-least-singular-value-which-metrics-these-statements-cover"></a>

$$
A_Y=Y^{-1/2}{\cal L}(Y)Y^{-1/2}.
\tag{35.2.31}
$$

 This follows by similarity, first on polynomials and then by uniform approximation.

Suppose $G=[G_1,\ldots,G_r]:X^r\to X$ is onto and each $G_j$ commutes with $S_1,S_2$. For $Y=GG^*$, $S_iYS_i^*=G S_i^{(r)}S_i^{*(r)}G^*\le Y$. Moreover $V=G^*Y^{-1/2}:X\to X^r$ is an isometry, and

$$
S_i^{*(r)}V=V S_{i,Y}^*,\qquad V^*A^{(r)}V=A_Y .
$$

 Thus [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions) and [(35.2.30)](#equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of) bound these metrics even with no fixed bound on the number of summands. In particular this covers $Y=A$ and $Y={\cal L}^k(I)$ for positive integers $k$. For the latter use all products of $k$ entries of $R$, which are commuting, and note that ${\cal L}^k(I)\ge\lambda^k I$ by positivity.

<a id="part-amplification-at-the-least-singular-value-inverse-powers-of-the-row-square"></a>

#### (vi) Inverse powers of the row square

Take $Y=A^\theta$. For $0\le\theta\le1$ the generators remain contractions. The endpoint $\theta=1$ follows from [Proposition 35.2.4(v)](#part-amplification-at-the-least-singular-value-which-metrics-these-statements-cover) with $G=R$. For the intermediate cases apply the scalar three-lines inequality to matrix coefficients of $A^{-z/2}S_i A^{z/2}$ on $0\le\Re z\le1$. Imaginary powers are unitary, and in fixed finite dimension the function is bounded on this strip.

Write $B_\theta=A_{A^\theta}$. For all $h>0$,

<a id="equation-amplification-at-the-least-singular-value-inverse-powers-of-the-row-square"></a>

$$
\boxed{\qquad
 d_h(B_\theta)\le
 \begin{cases}
 d_h(A)&\theta=0,\\
 (m+1)d_h(A)&0<\theta<1,\\
 m\,d_h(A)&\theta=1 .
 \end{cases} \qquad}
\tag{35.2.32}
$$

 For the middle line take the subspace of vectors $x$ for which $x,T_1^*x,\ldots,T_m^*x$ are all orthogonal to $\mathbf1_{[0,h^2]}(A)X$. Its codimension is at most $(m+1)d_h(A)$. If the upper spectral space is empty the bound is trivial. Otherwise let $b>h^2$ be its least spectral value. On this subspace

$$
\langle{\cal L}(A^\theta)x,x\rangle
      \ge b^\theta\langle Ax,x\rangle
      \ge b\langle A^\theta x,x\rangle.
$$

 Use [(35.2.31)](#equation-amplification-at-the-least-singular-value-which-metrics-these-statements-cover) and min-max on the image of this subspace by $A^{\theta/2}$. At $\theta=1$ the condition on $x$ is unnecessary. At $\theta=0$ the row square is unchanged. In particular $\min\sigma(B_\theta)\ge\lambda$. For $\theta<1$, $B_\theta\ge\lambda^\theta A^{1-\theta}$ by positivity of ${\cal L}$, so the multiplicity at $\lambda$ cannot increase.

The following trace comparison holds for **every** $p>0$ with a factor independent of $p$, without assuming $S_z\le1$.

<a id="equation-amplification-at-the-least-singular-value-inverse-powers-of-the-row-square-2"></a>

$$
{\rm tr}\, B_\theta^{-p}\le
                         m^\theta {\rm tr}\, A^{-p}.
\tag{35.2.33}
$$

 Indeed $V=R^*A^{-1/2}$ is isometric and

$$
B_\theta=A^{(1-\theta)/2}\,C_\theta\,A^{(1-\theta)/2},
       \qquad C_\theta=V^*(A^\theta)^{(m)}V .
$$

 Write $a_j,b_j$ for the eigenvalues of $A,B_\theta$ in increasing order. The $j$-th smallest eigenvalue of $C_\theta$ is at least $a_{\lceil j/m\rceil}^\theta$ by compression. Taking the operator norm of the $k$-th exterior power of the inverse product gives

$$
\prod_{j\le k} b_j^{-1}
       \le\prod_{j\le k}a_j^{-(1-\theta)} a_{\lceil j/m\rceil}^{-\theta}.
$$

 In fact the norm for each positive definite factor is the product of its $k$ largest eigenvalues. Take logs of the displayed products. The resulting two decreasing sequences have the same partial-sum inequalities after applying $x\mapsto(x-t)_+$ and summing over the full sequence, since $\sum_j(x_j-t)_+=\max_{k\ge0}(\sum_{j\le k}x_j-kt)$ over the available prefixes. Integrate against $p^2e^{pt}\,dt$ on the real line to compare sums of $e^{px_j}$. This gives

$$
{\rm tr}\,B_\theta^{-p}
 \le\sum_j a_j^{-p(1-\theta)} a_{\lceil j/m\rceil}^{-p\theta}
 \le\left(\sum_j a_j^{-p}\right)^{1-\theta}
    \left(\sum_j a_{\lceil j/m\rceil}^{-p}\right)^\theta ,
$$

 by Hölder, with endpoints immediate. Each old eigenvalue enters the second sum at most $m$ times. This proves [(35.2.33)](#equation-amplification-at-the-least-singular-value-inverse-powers-of-the-row-square-2), including exponents below one.

<a id="part-amplification-at-the-least-singular-value-tests-of-the-range-and-rank-factors"></a>

#### (vii) Tests of the range and rank factors

All examples here are finite commuting contractions from actual closed-bidisk parents depending on the first coordinate only. They test intermediate estimates. The gap is positive for each specified parent and can depend on the example.

**Powers outside the interval.** On $\mathbb C^2$ use $S_1=e_2e_1^*,S_2=0$ and $F=(1+az)/(1+a)$ for $0<a<1$. The gap is $(1-a)/(1+a)$. Write $C=(1+a)^2 A$, so $C_{11}=1,\ C_{12}=a,\ C_{22}=1+a^2,\ \det C=1$. The norm of $A^{-\theta/2}S_1 A^{\theta/2}$ is

$$
\sqrt{(C^{-\theta})_{22}(C^\theta)_{11}}=(C^\theta)_{11}.
$$

 The last equality uses determinant one in dimension two. This is a strictly convex function of real $\theta$, since its spectral expansion is a positive combination of exponentials with nonzero exponents. It equals one at 0 and 1. Thus it exceeds one on both complementary open rays. The contraction property of [Proposition 35.2.4(vi)](#part-amplification-at-the-least-singular-value-inverse-powers-of-the-row-square) cannot be extended to all real powers.

**Sharpness of the middle line of [(35.2.32)](#equation-amplification-at-the-least-singular-value-inverse-powers-of-the-row-square).** Fix $m\ge1$ and $0<\theta<1$. On coordinates $e_0,\ldots,e_m$ take $S_1e_i=e_{i+1}$ for $i<m$, $S_1e_m=s e_0,\ 0<s<1$, and $S_2=0$. First use the unscaled list of operators $c_j S_1^j,\ 1\le j\le m$, with $c_j>0,\ c_1=1$. Write $a_i(s)$ for the diagonal entries of its row square and $b_i(s)$ for those after the metric change. Direct multiplication gives

<a id="equation-amplification-at-the-least-singular-value-tests-of-the-range-and-rank"></a>

$$
\begin{aligned}
 a_i(s)&=\sum_{j=1}^i c_j^2+s^2\sum_{j=i+1}^m c_j^2,\\
 b_i(s)&=a_i(s)^{-\theta}
 \left(\sum_{j=1}^i c_j^2 a_{i-j}(s)^\theta+
       s^2\sum_{j=i+1}^m c_j^2 a_{m+1+i-j}(s)^\theta\right).
 \end{aligned}
\tag{35.2.34}
$$

 As $s\downarrow0$, $b_0(s)=O(s^{2-2\theta})\to0$. For $i\ge1$,

$$
\lim_{s\downarrow0} b_i(s)=
      \frac{\sum_{j=1}^{i-1} c_j^2 a_{i-j}(0)^\theta}
           {(\sum_{j=1}^i c_j^2)^\theta}.
$$

 The first such limit is zero. Choose $c_2,\ldots,c_m$ successively large enough that all these limits are below $1/2$. The numerator at each stage involves only earlier choices. Then take $s>0$ small enough that all $b_i(s)<3/4$ and $a_0(s)<3/4$. All other $a_i(s)\ge1$.

For the parent, interpolate a polynomial $P$ taking one chosen logarithm of each root $\zeta$ of $z^{m+1}=s$ at that root. Since $S_1^{m+1}=sI$ and the roots are simple, $e^{P(S_1)}=S_1$. Take the row $(e^{P(z)},c_2z^2,\ldots,c_mz^m)$, scaled by a common positive factor $t$ so that its uniform norm is at most one. Its first entry is uniformly bounded away from zero on the closed disk. Both row squares in [(35.2.34)](#equation-amplification-at-the-least-singular-value-tests-of-the-range-and-rank) are multiplied by $t^2$ since the metric scalar cancels in the similarity. At $h=t\sqrt{3/4}$ the old count is 1 and the new count is $m+1$.

As a finite numerical check of [(35.2.34)](#equation-amplification-at-the-least-singular-value-tests-of-the-range-and-rank), take $m=3,\ \theta=1/2,\ (c_1,c_2,c_3)=(1,3,30),\ s=10^{-6}$. Direct substitution before scaling gives the old diagonal $(9.1\cdot10^{-10},1.000000000909,10.0000000009,910)$ and the new diagonal approximately $(0.0000317782,0.0000301693,0.316314,0.404076)$. This checks the order of the weights and the counts at squared threshold $3/4$.

**Sharpness at $\theta=1$.** Use the forward shift on $e_0,\ldots,e_{m-1}$ with last output zero and $S_2=0$. Take the unscaled row $(c_0,c_1z,\ldots,c_{m-1}z^{m-1})$ with $c_0=1/2$ and $c_1=1$ when present. The two diagonal lists are

$$
a_i=\sum_{j=0}^i c_j^2,\qquad
 b_i=c_0^2+\frac{\sum_{j=1}^i c_j^2 a_{i-j}}{a_i}.
$$

 Here $b_0=1/4,\ b_1=9/20$ when present. Choose $c_i$ successively for $i\ge2$ so $b_i<1$, possible since the limit in $c_i$ is $2c_0^2=1/2$. Scaling the row by $t=1/\sqrt{a_{m-1}}$ gives gap $t/2$ and at threshold $h=t$ gives counts 1 and $m$. For $m=1$ the sharp factor is trivially one.

**Arbitrarily large increases for more general metrics.** On $e_0,\ldots,e_{n-1}$ use the same forward shift $S_1$ and $S_2=0$. Fix $F=(a,bz)$ with $a,b>0,\ a^2+b^2=1$. For fixed $a<h<1$, the old count is 1. Take

$$
Y=\sum_{j=0}^{n-1} t^j S_1^j S_1^{*j},\qquad t>1 .
$$

 This is a metric of [Proposition 35.2.4(v)](#part-amplification-at-the-least-singular-value-which-metrics-these-statements-cover) with $r=n$. Its diagonal entries are $y_i=1+t+\cdots+t^i$. The transformed shift weights $\sqrt{y_i/y_{i+1}}$ are below $t^{-1/2}$. Thus all $n$ singular values are below $h$ if $a^2+b^2/t<h^2$. This is consistent with [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions), since $E=\mathbb C e_0$ is already invariant under both adjoints, so $c=1$. Its minimum singular value $a$ equals the fixed parent gap.

<a id="part-amplification-at-the-least-singular-value-remaining-question"></a>

#### (viii) Remaining question

The fixed representation in [(35.2.28)](#equation-amplification-at-the-least-singular-value-setting-and-questions) is essential to the proof of the limiting statement. For changing data the bound [(35.2.30)](#equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of) loses information when the gap above the minimum is small or the scaling matrices are large. In particular, [(35.1.34)](#equation-a-trace-bound-for-relative-spectral-intervals-the-rank-statement) already forces small relative spectral gaps near zero if $S_z\le1$. A concrete test is to replace $E$ in [Proposition 35.2.4(ii)](#part-amplification-at-the-least-singular-value-the-exact-minimum)–[Proposition 35.2.4(iv)](#part-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of-this-representation) by a low spectral interval, control the scaling constants on that larger space and compare its invariant closure with the next spectral interval. The same calculation gives [(35.2.30)](#equation-amplification-at-the-least-singular-value-uniformity-over-all-finite-amplifications-of) for such an $E$ when $\lambda$ is kept as the global minimum and $\mu$ is the first value outside $E$, with $c,c',K_{c'}$ recomputed for the chosen $E$. No uniform comparison on those enlarged spaces is shown here.

The result does not treat arbitrary contractive representations of the generated algebra or all invariant subquotients as in the abstract test [Proposition 35.2.2](#proposition-commuting-cuts-with-hereditary-trace-bounds). It gives no way to exclude isolated small spectral weight at a prescribed target as the dimension varies. Both the uniform approximation problem and the strict endpoint remain open.

<a id="lemma-quantitative-cuts-and-stretched-exponential-traces"></a>

### Lemma 35.2.5. Quantitative cuts and stretched exponential traces

This quantifies [(35.2.20)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-bounded-last-coefficient)–[(35.2.27)](#equation-all-normalized-inverse-moments-for-finite-commuting-rank-growth-at-the-selected-scale). We keep the actual fraction of low singular values in the shift count. We also obtain a faster decay estimate for the number of large changes across dyadic intervals. The full uniform inverse bound is open.

<a id="part-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies"></a>

#### (i) Fixed data, conclusions and dependencies

Fix $m\ge1,\ 0<\delta<1$ and use Euclidean norms. Let $F\in A(\mathbb D^2)^{1\times m}$ satisfy $\delta\le|F|\le1$ on the **closed bidisk**. Take commuting contractions $S_1,S_2$ on a nonzero finite-dimensional Hilbert space $X$, with

$$
n=\dim X,\qquad R=F(S_1,S_2),\quad A=RR^*,\quad
 P_h=\mathbf1_{[0,h^2]}(A),\quad d(h)=\operatorname{rank}P_h,
 \quad q(h)=d(h)/n .
$$

 The contraction calculus and isometric dilation are from [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts). The individual algebra inverse gives $A>0$, and $A\le I$. There are no weight or moment restrictions.

Let $\gamma>0$ be an available exponent in the power estimate [(35.2.38)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4) below. Put $\kappa=1/(1+\gamma)$. We claim that constants $c,C>0$ independent of $n,S_1,S_2,F$ satisfy

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies"></a>

$$
\boxed{\quad q(h)\le C\exp(-c h^{-\kappa})\quad(0<h\le1),
 \qquad \frac1n\operatorname{tr}\exp(c A^{-\kappa/2})\le C .\quad}
\tag{35.2.35}
$$

 Constants in consecutive estimates may decrease or increase. In particular

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-2"></a>

$$
\sigma_{\min}(R^*)\ge c(1+\log n)^{-(1+\gamma)},\qquad
 \left(\frac{\operatorname{tr}A^{-p}}n\right)^{1/(2p)}
     \le C(1+p)^{1+\gamma}\quad(p\ge1).
\tag{35.2.36}
$$

 Here $\sigma_{\min}(R^*)=\inf_{\|x\|=1}\|R^*x\|$. A more local assertion will be used to prove [(35.2.35)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies). For $0<h\le1,\ q=q(h)>0$, put

$$
e(h,q)=h\big(1+\log(1/(q h^2))\big)^\gamma.
$$

 There are constants $D_0<\infty,\ e_0>0$, uniform in the same sense, such that

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-3"></a>

$$
\boxed{\quad e(h,q)\le e_0\quad\Longrightarrow\quad
 d((1+D_0 e(h,q))h)\ge(1+1/288)d(h).\quad}
\tag{35.2.37}
$$

 This is a relative rank estimate when the lower count is a sufficiently large fraction on the indicated scale. We do not obtain that assertion at every small threshold without the condition.

The power input is that for all integers $v>u\ge0$ there exist algebra coefficients with

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4"></a>

$$
z^u=FG+z^v b,\qquad
 \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le C\big(1+\log(1+v/(u+1))\big)^\gamma.
\tag{35.2.38}
$$

 Constants depend only on $m,\delta$ and the chosen power bound. The exponent can be chosen as follows.

- **Unconditional.** Some $0<\gamma<1$ works by [(17.7.19)](analytic-disks-and-extensions.md#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2), with the disk coordinate $p=z$ and the single map $\Phi(t)=t$. Condition [(17.7.4)](analytic-disks-and-extensions.md#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) there holds with any fixed $0<r<1$ and $c=r/2$ by disk automorphisms, so $\Lambda$ is absolute. For algebra data dilate the bounded analytic coefficients radially. For each fixed equation the residual tends to zero uniformly by uniform continuity of $F$ and the convergence of the two dilated powers. Correct the residual by an individual algebra inverse of $F$, choosing the dilation so that this correction costs at most one. This gives [(35.2.38)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4). See also [§2.8(iv)](duality-and-the-slice-norm.md#subsection-projection-duality-and-the-sharp-power-sharp-control-of-the-second-coefficient) and [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). This yields $\kappa>1/2$.

- **Shorter unconditional input.** The exponent $\gamma=1$, hence $\kappa=1/2$, follows using only the fixed ratio estimate [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used). A proof is in [Lemma 35.2.5(ii)](#part-quantitative-cuts-and-stretched-exponential-traces-the-logarithmic-power-estimate-at-exponent-one).

- **Conditional.** If $S_z\le1$, where $S_z$ is the limiting worst uniform residual at increasing uniform column budgets subject to $1-FH\in z A(\mathbb D^2)$, [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent)–[(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2) gives each fixed $\gamma>0$, with constants depending on $\gamma$. This gives each fixed $0<\kappa<1$. There is no uniform passage to $\kappa=1$.

<a id="part-quantitative-cuts-and-stretched-exponential-traces-the-logarithmic-power-estimate-at-exponent-one"></a>

#### (ii) The logarithmic power estimate at exponent one

For integers $a\ge1$ take $P_a'=z^a b_a$ with $z^a(1-P_a')=FG_a$ and $\|G_a\|_\infty,\|b_a\|_\infty\le M$ from [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used). Use $P'_0=b_0=1,\ G_0=0$. For $a<b\le2a$ take $X=G_a,\ Y=z^{2a-b}b_a$ in $z^a=FX+z^bY$. For $a=0,\ b=1$ use a bounded disk inverse at the slice $z=0$ and divide its residual by $z$. In either case

$$
P'_b(1-P'_a)=F z^{b-a} b_b G_a,\qquad
 P'_a(1-P'_b)=F b_a\big[X(1-P'_b)+YG_b\big].
$$

 Subtract to lift $P'_a-P'_b$ through $F$ at constant cost. Sum along doubling indices from $u$ to $v$, starting with the step from zero to one if necessary, and truncating the last step at $v$. There are $O(1+\log(1+v/(u+1)))$ intervals. The resulting $P'_u-P'_v=FJ$ gives

$$
z^u=F(G_u+z^u J)+z^v(z^u b_v).
$$

 Only the first budget grows. This is the direct sum of neighboring lifts used before the balanced recursion in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers).

<a id="part-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families"></a>

#### (iii) An estimate for arbitrary families

Use the dyadic indices $\mathcal I=\{0,1,2,4,8,\ldots\}$, $l_i=\max(1,i)$, $i^+=\max(1,2i)$, and $N=S_1^*$. For $i\in\mathcal I,\ k\ge1$, apply [(35.2.38)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4) to

$$
z^i=F G_{ik}+z^{i+kl_i} b_{ik},\quad
        \|G_{ik}\|_\infty\le C(1+\log(1+k))^\gamma,\quad
        \|b_{ik}\|_\infty\le M .
$$

 Fix all choices once. Write $\widehat b_{ik}=b_{ik}(S_1,S_2)^*$, and set $T_i=N^i\widehat b_{i1}$ for $i>0$, $T_0=I$. Enlarge $M$ to at least one.

Take any matrix $I\le B\le2I$ with $N^*BN\le B$. Use the dilation from [Proposition 35.2.3(iii)](#part-all-normalized-inverse-moments-for-finite-summed-comparison-on-a-dyadic-family), that is, $J_B^*J_B=B,\ V_B^* J_B=J_B N$ with $V_B$ isometric on the dilation space. Write

$$
E_i^B=V_B^i V_B^{*i},\qquad D_i^B=E_i^B-E_{i^+}^B,\qquad
 W_i^B y=\big(J_B T_i y-E_i^B J_B y,\ D_i^B J_B y\big).
$$

 For any operators $Y_i$ from arbitrary finite-dimensional spaces to $X$, with only finitely many nonzero at first, and integer $K\ge1$, we have

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families"></a>

$$
\boxed{\displaystyle
 \sum_{i\in\mathcal I}\|W_i^B Y_i\|_2^2
 \le C\left(\frac nK\sup_i\|Y_i\|^2
     +(1+\log K)^{2\gamma}\sum_i\|R^*Y_i\|_2^2\right).}
\tag{35.2.39}
$$

 Here $\|\cdot\|_2$ is the Hilbert–Schmidt norm and the unmarked norm is the operator norm. In particular there is no low spectral range requirement on the family. Infinite sums follow by taking finite partial sums.

Indeed $\|E_i^B J_B(T_i-I)Y_i\|_2\le C\|R^*Y_i\|_2$ by the equation at $k=1$ for $i>0$, and the left side is zero at $i=0$. Take $U_{ik}=\widehat b_{ik}T_iY_i$. As in [(35.2.22)](#equation-all-normalized-inverse-moments-for-finite-commuting-summed-comparison-on-a-dyadic-family-2),

$$
\|U_{ik}\|\le M^2\|Y_i\|,\quad
 \|N^{kl_i}U_{ik}-T_iY_i\|_2
       \le C(1+\log(1+k))^\gamma\|R^*Y_i\|_2 .
$$

 For $i>0$ take the adjoint power equation and multiply on the left by $\widehat b_{i1}$, using the commutation of the scalar adjoints. At zero use the equation directly. Applying $I-E_{i^+}^B$ to $J_B N^{kl_i} U_{ik}$ gives the same Hilbert–Schmidt norm as applying

$$
D_{ik}'=E_{kl_i}^B-E_{kl_i+i^+}^B
$$

 to $J_B U_{ik}$, by the isometric dilation.

Average over $K\le k<2K$. The integer intervals for $D_{ik}'$ have absolute bounded overlap over **both** indices. For a positive slot $r$ and positive dyadic $i$, one must have $r/(2K+2)<i\le r/K$, with at most three dyadic choices, then at most two choices of $k$. Index zero adds at most one. Hence $\sum_{i,k}D_{ik}'\le7I$ by orthogonal integer differences. In this average we use all $X$, so

$$
\sum_{i,k}\|D_{ik}'J_B U_{ik}\|_2^2
 \le M^4\sup_i\|Y_i\|^2\,\sum_{i,k}\|D_{ik}'J_B\|_2^2
 \le 14 M^4 n\sup_i\|Y_i\|^2 .
$$

 The resulting bound on $\sum_i\|(I-E_{i^+}^B)J_B T_iY_i\|_2^2$, together with the high-frequency bound above, proves [(35.2.39)](#equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families) since $D_i^B\le E_i^B,\ I-E_{i^+}^B$.

<a id="part-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio"></a>

#### (iv) Spectral separation at a variable ratio

For the rank estimate suppose first that $\|S_1\|<1$. Fix $h\in(0,1],\ d=d(h)>0,\ q=d/n,\ e=e(h,q)$. Normalize a family by requiring

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio"></a>

$$
\sup_i\|Y_i\|\le 1,\qquad
 \sum_i\|Y_i\|_2^2\le d,\qquad
 \sum_i\|R^*Y_i\|_2^2\le h^2d .
\tag{35.2.40}
$$

 Take $K=\lceil1/(qh^2)\rceil$. Then [(35.2.39)](#equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families) gives $\sum_i\|W_i^B Y_i\|_2^2\le C e^2 d$, uniformly on such families. We also allow fixed multiples by homogeneity.

Use the identity metric and

$$
B=I+A(A+h^2 I)^{-1}.
$$

 This is [(35.2.24)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation). The inequalities $N^*N\le I,\ N^* A N\le A$ follow by contractivity and $R^*N=N^{\oplus m}R^*$. Taking the infimum of $h^{-2}\langle Au,u\rangle+\|v\|^2$ over $x=u+v$ gives the form of $B-I$, by minimizing separately in each eigendirection. Applying $N$ to such decompositions proves $N^*BN\le B$.

Let $Y_i,Z_i$ each satisfy [(35.2.40)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio) with the same domain at index $i$. Compress the first component of $W_i^B$ by $J_B^*$, giving $BT_i-N^{*i}BN^i$. Since the second term is self-adjoint, applying [(35.2.39)](#equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families) to both families and using Cauchy–Schwarz gives

$$
\left|\sum_i\operatorname{tr} Z_i^*(BT_i-T_i^*B)Y_i\right|\le Ced .
$$

 The same argument with the identity metric and the family $BY_i$ in place of $Y_i$ is allowed up to a factor two because $B$ commutes with $A$. Subtract to obtain

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio-2"></a>

$$
\left|\sum_i\operatorname{tr} Z_i^*[B,T_i]Y_i\right|
          \le Ced .
\tag{35.2.41}
$$

Now restrict $Y_i$ to have range in $P=P_h$, retaining the first two bounds of [(35.2.40)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio). Fix $1<b\le2$, put $Q=I-P_{bh}$ on $X$, and use $Z_i=QT_iY_i$. These satisfy [(35.2.40)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio) up to $M$, **including the third bound**. Indeed

$$
\|R^*Q T_iY_i\|_2\le\|R^*T_iY_i\|_2
       =\|T_i^{\oplus m}R^*Y_i\|_2\le M\|R^*Y_i\|_2
$$

 since $Q$ commutes with $A$. This avoids a separate upper threshold in the spectral comparison.

Write $a_0=3/2,\ c_b=1+b^2/(1+b^2)$. On $P X$ we have $B\le a_0 I$, on $QX$ we have $B\ge c_b I$. For each integer $j\ge0$ use the families

$$
(B/a_0)^j Y_i,\qquad (c_b B^{-1})^{j+1} Z_i .
$$

 These satisfy the same bounds uniformly in $j,b$, again by commutation with $A$ and their spectral supports. Undoing these normalizations in [(35.2.41)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio-2) gives

$$
\left|\sum_i\operatorname{tr}Z_i^* B^{-j-1}
                     [B,T_i]B^jY_i\right|
             \le Ced\,a_0^j c_b^{-j-1}.
$$

 Sum in $j$. The left expressions before absolute values telescope, with the final remainder at depth $l$ bounded by $M^2d(a_0/c_b)^l$ by Cauchy–Schwarz. Thus

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio-3"></a>

$$
\sum_i\|Q T_iY_i\|_2^2
          \le \frac{Ced}{c_b-a_0}\le \frac{C'ed}{b-1}.
\tag{35.2.42}
$$

 In the last inequality $c_b-a_0=(b^2-1)/(2(1+b^2))$. The entire dependence on the relative gap in this step is explicit.

<a id="part-quantitative-cuts-and-stretched-exponential-traces-counting-and-iteration"></a>

#### (v) Counting and iteration

Identify $X$ with $J_I X$ in the ordinary dilation. Write $E_i=E_i^I,\ D_i=D_i^I,\ L_i=I-E_i$. Extend the spectral projections $P_s$ by zero outside $X$. Take

$$
C_i=P L_iP,\qquad H_i=P D_iP,\qquad Y_i=H_i^{1/2}
$$

 on $PX$, viewing the range of $Y_i$ in $X$. We have $\sum_i H_i=I_{PX}$ since $\|N\|<1$. Thus [(35.2.40)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio) holds. By [(35.2.39)](#equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families), [(35.2.42)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio-3) and $Y_i\in PX$ in the sense of its range,

$$
\begin{aligned}
 \sum_i\operatorname{tr}H_i^2
      &=\sum_i\|D_iY_i\|_2^2\le Ce^2d,\\
 \sum_i\|(I-P_{bh})L_iY_i\|_2^2
      &\le C\left(e^2+\frac e{b-1}\right)d .
 \end{aligned}
$$

 In the second line use $E_iY_i-T_iY_i$ for the full dilation error, including any component outside $X$.

For $g(t)=t^2/2-t^3/3$ expand the trace difference from $C_i$ to $C_i+H_i$. The linear term is $\operatorname{tr}(C_i-C_i^2)H_i$ and the remainder is bounded by $3\operatorname{tr}H_i^2$, since both matrices are positive contractions. Sum, using $g(1)-g(0)=1/6,\ C_i-C_i^2=P L_i(I-P)L_iP$. With $B_0=P_{bh}-P$, the preceding bounds give

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-counting-and-iteration"></a>

$$
\left(\frac16-C_*\left(e^2+\frac e{b-1}\right)\right)d
    \le \sum_i \|D_iP L_i B_0\|_2^2
    \le \sqrt{2d\,\operatorname{rank}B_0}.
\tag{35.2.43}
$$

 The first inequality uses cyclicity on the term containing $B_0$. The last is [Proposition 35.1.5(ii)](#part-a-trace-bound-for-relative-spectral-trace-calculation-for-a-nest), the triangular calculation in [(35.2.27)](#equation-all-normalized-inverse-moments-for-finite-commuting-rank-growth-at-the-selected-scale). For clarity, for a finite initial segment put $T=\sum_i D_iP L_i$. Then $\|T\|_2^2\le d$ and for $i\le j$ the $i,j$ block of $TT^*$ equals that of $TP$, since $L_i L_j=L_i$. Hence $\|TT^*\|_2^2\le2\|TP\|_2^2\le2d$. Trace Cauchy–Schwarz bounds $\|T B_0\|_2^2$, and the segment may increase to exhaust the sum.

Choose $D_0$ large enough that $C_*/D_0\le1/24$. Then choose $e_0>0$ small enough that $C_*(2e_0)^2\le1/24$ and $2D_0e_0\le1$. With $b=1+D_0e$, [(35.2.43)](#equation-quantitative-cuts-and-stretched-exponential-traces-counting-and-iteration) gives [(35.2.37)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-3) even for $e\le2e_0$ in this strict contraction case.

For a general contraction $S_1$, take $r S_1$ with $r\uparrow1$. The row matrices converge in norm by uniform polynomial approximation and the dilation bound. Suppose $e(h,q)\le e_0$. For $h'>h$ sufficiently close, $h'<1$ and the approximating counts at $h'$ eventually equal $d(h)$, by finiteness of the spectrum. We can ensure $e(h',q)<2e_0$. The limiting count at the closed threshold $(1+D_0e(h',q))h'$ is at least the limsup of the approximating counts. Let $h'\downarrow h$, again using the closed threshold and finite spectrum. This proves [(35.2.37)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-3).

For $0<h\le1/2,\ q=q(h)>0$, put $x=1+\log(1/(qh^2))$. If $2h x^\gamma>e_0$, then $h x^{1+\gamma}>e_0/2$. Otherwise iterate [(35.2.37)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-3) from $h$ while the current cutoff $s$ is below $2h$. Since $q(s)\ge q$,

$$
e(s,q(s))\le2h x^\gamma\le e_0.
$$

 At each step the count grows by a factor at least $1+1/288$, while the cutoff grows by a factor at most $1+2D_0h x^\gamma$. Therefore a finite number $j$ of steps reaches $2h$, and

$$
\frac{\log 2}{2D_0h x^\gamma}\le j
       \le \frac{\log(1/q)}{\log(1+1/288)}
       \le \frac{x}{\log(1+1/288)} .
$$

 In either case $x\ge c_0 h^{-1/(1+\gamma)}$. Subtracting $1+2\log(1/h)$, negligible at that rate, proves the first bound of [(35.2.35)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies), after adjusting constants at larger $h$. The zero count needs no argument.

To get the second bound, view the singular values of $R^*$ with their uniform probability measure, and let $V$ be the inverse singular value to power $\kappa$. The first bound gives $\Pr(V\ge v)\le C e^{-cv}$ for $v\ge1$. Integrate the tail of $\exp(cV/2)$. The minimum in [(35.2.36)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-2) follows by taking $q\ge1/n$ at that point. For the moment bound use $\sup_{v>0} v^{2p/\kappa} e^{-cv/2}=(4p/(c\kappa e_{\rm nat}))^{2p/\kappa}$, where $e_{\rm nat}=\exp(1)$. This gives [(35.2.36)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-2).

<a id="part-quantitative-cuts-and-stretched-exponential-traces-large-changes-across-one-dyadic-interval"></a>

#### (vi) Large changes across one dyadic interval

There is a stronger estimate for a more localized question. Let $\mathcal Y\subset X$ be any subspace with $\|R^*|_{\mathcal Y}\|\le h$, including $P_h X$ or the line through a unit vector of adjoint error at most $h$. For $\lambda>0$, let $r_i$ count the singular values at least $\lambda$ of $W_i^B|_{\mathcal Y}$. Whenever $\lambda\ge C_0 h$ we have

<a id="equation-quantitative-cuts-and-stretched-exponential-traces-large-changes-across-one-dyadic-interval"></a>

$$
\boxed{\displaystyle
          \sum_{i\in\mathcal I}r_i
            \le C n\lambda^{-2}\exp\big(-c(\lambda/h)^{1/\gamma}\big).}
\tag{35.2.44}
$$

 The same estimate holds if only $D_i^B J_B|_{\mathcal Y}$ is used, by the positive ordering of the two squares. The metric $B$ is as in [Lemma 35.2.5(iii)](#part-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families). Strictness of $S_1$ is unnecessary in this estimate.

Indeed, for any finite selection of indices use $Y_i$ isometric from an $r_i$-dimensional space onto the specified right singular space in $\mathcal Y$, and zero elsewhere. With $r$ the sum of the selected ranks, [(35.2.39)](#equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families) gives

$$
\lambda^2 r\le C_1 n/K+C_1(1+\log K)^{2\gamma}h^2 r.
$$

 Take $K=\lfloor\exp(c_1(\lambda/h)^{1/\gamma})\rfloor$ with $c_1$ small and then $C_0$ large, so $1+\log K\le2c_1(\lambda/h)^{1/\gamma}$ and the second term is at most $\lambda^2 r/2$. The bound is uniform in the finite selection. This proves [(35.2.44)](#equation-quantitative-cuts-and-stretched-exponential-traces-large-changes-across-one-dyadic-interval).

For example, suppose $x$ is a unit vector with $\|R^*x\|\le h$. If

$$
\|N^i x\|^2-\|N^{i^+}x\|^2\ge\lambda^2
$$

 for some $i\in\mathcal I$, then the left side equals $\|D_i^I J_I x\|^2$, so $\sum r_i\ge1$ on the line of $x$. For fixed $\lambda>0$ and small $h$, this forces $n\ge c_\lambda\exp(c_\lambda h^{-1/\gamma})$. This exponent exceeds one for the unconditional fractional-kernel input. It concerns a fixed positive loss on one interval. More generally the same consequence with changed constants holds if a fixed positive loss is carried by at most a fixed number of such intervals.

Neither contractivity nor the telescoping sum of the losses alone forces that concentration. For a check, on $\mathbb C^J$ take $N$ diagonal with entries $\exp(-2^{-j})$, $1\le j\le J$, and $x=J^{-1/2}(1,\ldots,1)$. The total loss is one, but each dyadic loss is at most $C/J$. At $i=0$ sum $1-\exp(-2\cdot2^{-j})\le2\cdot2^{-j}$ before dividing by $J$. At $i=2^l$ the summands are $e^{-2t}-e^{-4t}\le\min(2t,e^{-2t})$, $t=2^{l-j}$, summable over all integer differences $l-j$. One can take $S_1=N^*, S_2=0$ and a constant unit row, in which case the adjoint error is one. This check addresses only the geometry and supplies no small-error example at fixed gap.

<a id="part-quantitative-cuts-and-stretched-exponential-traces-remaining-loss"></a>

#### (vii) Remaining loss

The averages in [(35.2.39)](#equation-quantitative-cuts-and-stretched-exponential-traces-an-estimate-for-arbitrary-families) use actual powers of a common analytic coordinate. The approximate power laws of [Proposition 35.2.2(v)](#part-commuting-cuts-with-hereditary-trace-bounds-exact-lifts-of-intervals-and-dyadic-repetition) alone do not provide the shift identity for $D_{ik}'$. In the present argument the cost $(1+\log K)^\gamma$ remains in the root mean square error. Spectral separation in [(35.2.42)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio-3) then divides by $b-1$. Those two steps yield $h x^{1+\gamma}\gtrsim1$ in the iteration. For $0<\gamma<1$, one possible route to the full exponential rate would be a bound $C h d$ in [(35.2.41)](#equation-quantitative-cuts-and-stretched-exponential-traces-spectral-separation-at-a-variable-ratio-2) on the normalized families actually used in its telescoping, uniformly in the density $q$. Indeed, in a test with $x\le 1/h$ the remaining $e^2$ term in [(35.2.43)](#equation-quantitative-cuts-and-stretched-exponential-traces-counting-and-iteration) is then at most $h^{2-2\gamma}$, allowing a step $b-1$ of order $h$. Establishing such a bound or controlling cancellations in that sum is a useful comparison. Even a full exponential trace estimate would still leave a dimension loss on a single small singular direction. No uniform inverse, unrestricted approximation or strict slice estimate is obtained.

<a id="lemma-large-ratios-along-fractional-orbits"></a>

### Lemma 35.2.6. Large ratios along fractional orbits (conditional)

For a single target, the part of a forward orbit with substantial relative projection onto a low singular space has exponentially small fractional weight. The analogous adjoint statement concerns a small Rayleigh quotient. We prove a common estimate and iterate it over the two coordinates. It does not bound the ratio at the initial vector alone.

<a id="part-large-ratios-along-fractional-orbits-setting-and-assertions"></a>

#### (i) Setting and assertions

Fix $m\ge1,\ 0<\delta<1$. Take $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ throughout the **closed bidisk**, using Euclidean norms. On a nonzero finite-dimensional Hilbert space $X$ let $S_1,S_2$ be commuting contractions and put

$$
R=F(S_1,S_2),\qquad A=RR^*,\qquad
 P_h=\mathbf1_{[0,h^2]}(A).
$$

 We use the contractive matrix calculus of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts). An individual algebra inverse gives $A>0$, and $A\le I$. For $y\in X$ write

$$
\nu(y)=\|A^{-1/2}y\|=\min_{R g=y}\|g\|.
$$

 In fact the minimizing vector is $R^*A^{-1}y$, orthogonal to $\ker R$.

Choose $P=p(S_1,S_2)$, where $p$ is a coordinate, or a product of the two coordinates. Independent disk automorphisms may be applied to the coordinates before this choice. Require the spectral radius of $P$ to be less than one. This includes strict contractions in the indicated coordinates and also the nilpotent coordinate shifts in [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). For $x\ne0$ use either of the following pairs of nonnegative sequences.

$$
\begin{array}{c|c|c|c}
 & y_i & u_i & v_i\\ \hline
 \text{forward}&P^i x&\nu(y_i)&\|y_i\|\\
 \text{adjoint}&P^{*i}x&\|y_i\|&\|R^*y_i\|
\end{array}
$$

 Both entries vanish together. On the other indices let $r_i=u_i/v_i$, and set $r_i=0$ when both vanish. For $0<\alpha\le1$ let

$$
c_i=c_i^{(\alpha)}=[t^i](1-t)^{-\alpha},\qquad
 B_T=\{i:r_i\ge T\},\qquad
 U(E)=\sum_{i\in E}c_i u_i^2,\quad V(E)=\sum_{i\in E}c_i v_i^2.
$$

 Write $U,V$ for the corresponding sums over all indices. They are finite and positive since $P^i$ decays geometrically up to a constant depending on the fixed matrix. The estimates below are independent of that constant.

Use any available exponent $\gamma>0$ in [(35.2.38)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4). Unconditionally some $0<\gamma<1$ works. Under $S_z(m,\delta)\le1$ one can take **any fixed** $\gamma>0$, with constants depending on that choice. There are constants $c,C>0$ depending only on $m,\delta$ and the chosen power estimate such that, simultaneously for all the data above and every $T>0$,

<a id="equation-large-ratios-along-fractional-orbits-setting-and-assertions"></a>

$$
\boxed{\quad
 \frac{U(B_T)}{U}+\frac{V(B_T)}{V}
       \le C\exp(-c\alpha T^{1/\gamma}),\qquad
 U\le C\alpha^{-2\gamma}V .
 \quad}
\tag{35.2.45}
$$

 In particular the forward sequence satisfies, for $h>0,\ 0<\tau\le1$,

<a id="equation-large-ratios-along-fractional-orbits-setting-and-assertions-2"></a>

$$
\frac{\displaystyle\sum_{\|P_h P^i x\|\ge\tau\|P^i x\|}
                     c_i\|P^i x\|^2}
      {\displaystyle\sum_i c_i\|P^i x\|^2}
 \le C\exp[-c\alpha(\tau/h)^{1/\gamma}] .
\tag{35.2.46}
$$

 Indeed $\|P_h y\|\le h\nu(y)$ by spectral resolution. For the adjoint sequence,

<a id="equation-large-ratios-along-fractional-orbits-setting-and-assertions-3"></a>

$$
\frac{\displaystyle\sum_{\|R^*P^{*i}x\|\le h\|P^{*i}x\|}
                       c_i\|P^{*i}x\|^2}
      {\displaystyle\sum_i c_i\|P^{*i}x\|^2}
 \le C\exp[-c\alpha h^{-1/\gamma}] .
\tag{35.2.47}
$$

 This uses $U(B_{1/h})$. A large relative projection by itself does not imply the small Rayleigh quotient used in [(35.2.47)](#equation-large-ratios-along-fractional-orbits-setting-and-assertions-3).

<a id="part-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate"></a>

#### (ii) Beginning again the power estimate

The input for integers $D>n\ge0$ is

<a id="equation-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate"></a>

$$
p^n=FG+p^D b,\qquad
 \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le C_0(1+\log(1+D/(n+1)))^\gamma,\quad M\ge1.
\tag{35.2.48}
$$

 For a coordinate this is [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with fixed slack, or [(17.7.19)](analytic-disks-and-extensions.md#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2) at the identity disk map. The passage to algebra coefficients is described in [§2.8(iv)](duality-and-the-slice-norm.md#subsection-projection-duality-and-the-sharp-power-sharp-control-of-the-second-coefficient) and [Lemma 35.2.5(i)](#part-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies). For the conditional exponent use [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent). Swapping coordinates leaves the class of parents unchanged, so the same hypothesis on the class works for the second coordinate. For automorphisms first compose the parent with their inverses and pull the resulting identities back. All norms and the closed-bidisk gap are preserved. For $p=p_1p_2$ use the two identities $p_j^n=FG_j+p_j^D b_j$ to obtain

$$
p^n=F(G_1p_2^n+p_1^D b_1G_2)+p^D b_1b_2 .
$$

 The coefficient bounds have the same form upon increasing $C_0,M$ by fixed factors. In particular [(35.2.48)](#equation-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate) includes $n=0$ in every case.

For a scalar algebra multiplier $B=b(S_1,S_2)$ one has

$$
\nu(By)\le\|B\|\,\nu(y).
$$

 Indeed if $Rg=y$, then $R B^{\oplus m}g=By$. This proves the forward monotonicity of $u_i$ by taking $B=P$. In the adjoint case $R^*P^*=(P^*)^{\oplus m}R^*$ proves the monotonicity of $v_i$. The other entries decrease by contractivity.

Fix $0\le b_0\le t$ and an integer $L\ge2$. Take $n=t-b_0,\ D=L(n+1)$ in [(35.2.48)](#equation-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate). In the forward case apply the identity at the pair to $y_{b_0}$ and take the norm $\nu$. The term through $R$ has preimage $G(S_1,S_2)y_{b_0}$, while the remaining term is $B y_{b_0+D}$. In the adjoint case apply the adjoint identity to $y_{b_0}$ and use the ordinary norm. Both estimates give

<a id="equation-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate-2"></a>

$$
u_t\le C_0(1+\log(1+L))^\gamma v_{b_0}
                  +M u_{b_0+L(t-b_0+1)} .
\tag{35.2.49}
$$

 The freedom to choose $b_0$ separately at each level is important.

<a id="part-large-ratios-along-fractional-orbits-fractional-weights-on-shifted-intervals"></a>

#### (iii) Fractional weights on shifted intervals

For integers $J\ge1$,

$$
W_J=\sum_{0\le i<J}c_i=\prod_{k=1}^{J-1}(1+\alpha/k)
                     \asymp J^\alpha
$$

 with absolute constants. The identity follows by the binomial recursion. For the estimate sum $0\le s-\log(1+s)\le s^2/2$ at $s=\alpha/k$, using the harmonic sum comparison with $\log J$. For any $b_0\ge0,\ L\ge2$,

<a id="equation-large-ratios-along-fractional-orbits-fractional-weights-on-shifted-intervals"></a>

$$
\frac{\sum_{b_0\le i<b_0+J}c_i}{\sum_{b_0\le i<b_0+LJ}c_i}
 \le\frac{W_J}{W_{LJ}}\le C L^{-\alpha}.
\tag{35.2.50}
$$

 Indeed $c_{i+1}/c_i=(i+\alpha)/(i+1)$ is nondecreasing. So $c_{b_0+i}/c_i$ is nondecreasing in $i$. Its average with weights $c_i$ on the first $J$ terms cannot exceed that on the first $LJ$ terms. This proves the inequality also for $\alpha=1$.

<a id="part-large-ratios-along-fractional-orbits-enlargement-within-a-level"></a>

#### (iv) Enlargement within a level

We prove a stronger comparison with a lower ratio threshold. There are uniform constants $c,C,T_*>0$ and $K=4M$ such that

<a id="equation-large-ratios-along-fractional-orbits-enlargement-within-a-level"></a>

$$
U(B_T)\le C\exp(-c\alpha T^{1/\gamma})\, U(B_{T/K})
                    \qquad(T\ge T_*).
\tag{35.2.51}
$$

 Choose $L=\lfloor\exp(c_0 T^{1/\gamma})\rfloor$ with $c_0>0$ small enough and $T_*$ sufficiently large, in that order, so that $L\ge2$, $\log L\ge c_0 T^{1/\gamma}/2$, and the first coefficient in [(35.2.49)](#equation-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate-2) is at most $T/4$.

Partition the positive entries of $u_i$ by $a/2<u_i\le a$ for $a=2^{-j}u_0,\ j\ge0$. In each level meeting $B_T$, choose $b_0,t$ to be the first and last such indices in that level. They exist since $u_i\to0$. Then $v_{b_0}\le a/T$, $u_t>a/2$. Put $J=t-b_0+1$. By [(35.2.49)](#equation-large-ratios-along-fractional-orbits-beginning-again-the-power-estimate-2),

$$
u_{b_0+LJ}>a/(4M).
$$

 On the whole interval $I_a=[b_0,b_0+LJ)$ of integer indices, monotonicity now gives

$$
a/K<u_i\le a,\qquad v_i\le a/T,\qquad i\in B_{T/K}.
$$

 All the original indices in the level meeting the ratio threshold lie in the prefix of length $J$. Thus by [(35.2.50)](#equation-large-ratios-along-fractional-orbits-fractional-weights-on-shifted-intervals) their $U$-weight is at most

$$
C L^{-\alpha}a^2\sum_{i\in I_a}c_i .
$$

 For a fixed $i$, the sum of $a^2$ over contributing intervals is at most $(4/3)K^2u_i^2$ by the geometric series and $a<K u_i$. This counts overlaps without any dependence on the number of levels and proves [(35.2.51)](#equation-large-ratios-along-fractional-orbits-enlargement-within-a-level).

The bound for $U(B_T)/U$ follows at once, with the constant enlarged for $T<T_*$. Choose $T_0=C_1\alpha^{-\gamma}$ with $C_1$ fixed so large that $U(B_{T_0})\le U/2$. On the remaining indices $u_i\le T_0 v_i$, so $U\le 2T_0^2 V$. For $T\ge T_0$,

$$
V(B_T)\le T^{-2} U(B_T)
 \le 2C(T_0/T)^2\exp(-c\alpha T^{1/\gamma})\,V .
$$

 For $T<T_0$ use $V(B_T)\le V$ and enlarge the constant. This proves [(35.2.45)](#equation-large-ratios-along-fractional-orbits-setting-and-assertions).

For either distribution $\pi_i=c_i u_i^2/U$ or $\pi_i=c_i v_i^2/V$, integrating the tail gives

<a id="equation-large-ratios-along-fractional-orbits-enlargement-within-a-level-2"></a>

$$
\sum_i \pi_i \exp(c'\alpha r_i^{1/\gamma})\le C',
 \qquad
 \left(\sum_i \pi_i r_i^q\right)^{1/q}
             \le C'\alpha^{-\gamma}(1+q)^\gamma\quad(q\ge1).
\tag{35.2.52}
$$

 For instance use $0<c'<c$, integrate the tail of $\alpha r_i^{1/\gamma}$ against $c'e^{c't}\,dt$, then maximize $t^{q\gamma}e^{-c't}$. These are moments of the scalar ratios. For $q>2$ the forward quantity $r_i^q$ is bounded **above** by $\langle A^{-q/2}y_i,y_i\rangle/\|y_i\|^2$ by Jensen at a nonzero $y_i$. Thus [(35.2.52)](#equation-large-ratios-along-fractional-orbits-enlargement-within-a-level-2) does not give the analogous upper estimate for those matrix powers.

<a id="part-large-ratios-along-fractional-orbits-iteration-over-two-coordinates"></a>

#### (v) Iteration over two coordinates

Let $P,Q$ each be an allowed multiplier of spectral radius less than one. The two may use different automorphisms. Use $y_{ij}=P^i Q^j x$ in the forward case or $y_{ij}=P^{*i}Q^{*j}x$ in the adjoint case. Define $u_{ij},v_{ij},r_{ij},B_T,U,V$ as before using weights $c_i^{(\alpha)}c_j^{(\beta)}$, where $0<\alpha,\beta\le1$. Then

<a id="equation-large-ratios-along-fractional-orbits-iteration-over-two-coordinates"></a>

$$
\boxed{\quad
 U(B_T)\le C^2\exp[-c(\alpha+K^{-1/\gamma}\beta)T^{1/\gamma}]
                     U(B_{T/K^2})\quad(T\ge K T_*).
 \quad}
\tag{35.2.53}
$$

 For fixed $j$, [(35.2.51)](#equation-large-ratios-along-fractional-orbits-enlargement-within-a-level) holds along $i$ with the same constants and the vector at $i=0$. A zero vector gives the zero estimate. Multiply by $c_j^{(\beta)}$ and sum. On the resulting right side fix $i$ and apply [(35.2.51)](#equation-large-ratios-along-fractional-orbits-enlargement-within-a-level) along $j$ at threshold $T/K$, possible by commutation in each orientation. This proves [(35.2.53)](#equation-large-ratios-along-fractional-orbits-iteration-over-two-coordinates) and also allows reversing the order. For a single threshold against the full sum one can simply use the coordinate with the larger exponent, since $\max(\alpha,\beta)\ge(\alpha+\beta)/2$. Consequently [(35.2.45)](#equation-large-ratios-along-fractional-orbits-setting-and-assertions)–[(35.2.47)](#equation-large-ratios-along-fractional-orbits-setting-and-assertions-3) and [(35.2.52)](#equation-large-ratios-along-fractional-orbits-enlargement-within-a-level-2) hold for the product weights with $\alpha$ replaced by $\alpha+\beta$ after changing fixed constants. For small thresholds one uses $\alpha+\beta\le2$.

Taking $P=Q$ recovers a one-parameter result with exponent $\alpha+\beta$ by the binomial series. Repeating the argument works for any fixed finite list of commuting multipliers of the indicated kind. The threshold reduction in [(35.2.53)](#equation-large-ratios-along-fractional-orbits-iteration-over-two-coordinates) accumulates and no bound uniform in the list length is claimed.

<a id="part-large-ratios-along-fractional-orbits-relation-to-earlier-tests-and-the-obstruction-at-index-zero"></a>

#### (vi) Relation to earlier tests and the obstruction at index zero

The adjoint bound $U\le C\alpha^{-2\gamma} V$ is the fractional norm estimate in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) in the conditional setting. The arguments in [§8.4(vi)](delayed-division-and-powers.md#subsection-slower-growth-for-fractional-tests-giving-a-small-weight-to-long-orbits)–[§8.4(ix)](delayed-division-and-powers.md#subsection-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-weights), [§8.4(xiv)](delayed-division-and-powers.md#subsection-slower-growth-for-fractional-tests-how-long-a-difficult-orbit-must-be), already contain the adjoint estimate [(8.4.7)](delayed-division-and-powers.md#equation-slower-growth-for-fractional-tests-giving-a-small-weight-to-long) and a forward average through the trace [(8.4.12)](delayed-division-and-powers.md#equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-2) with rank-one input. The latter derivation introduces a factor $m$. Our direct use of the minimizing preimage requires no additional factor $m$ beyond the supplied power estimates. Both earlier estimates control a sum over the full orbit. The point of [(35.2.51)](#equation-large-ratios-along-fractional-orbits-enlargement-within-a-level) is the bound for the share at a specified large ratio, with an explicit comparison to a second threshold. No normalized trace estimate such as [Proposition 35.2.3](#proposition-all-normalized-inverse-moments-for-finite-commuting-pairs) or [Lemma 35.2.5](#lemma-quantitative-cuts-and-stretched-exponential-traces) is needed for that step.

For the forward sequence define the normalized mass

$$
D_\alpha(P,x)=\sum_{i\ge0}c_i\|P^i x\|^2/\|x\|^2.
$$

 Keeping the index zero in $V(B_T)$ with $T=\nu(x)/\|x\|$ gives

<a id="equation-large-ratios-along-fractional-orbits-relation-to-earlier-tests-and-the"></a>

$$
D_\alpha(P,x)\ge C^{-1}
       \exp\!\left[c\alpha\left(\frac{\nu(x)}{\|x\|}\right)^{1/\gamma}\right].
\tag{35.2.54}
$$

 This is simultaneous over all allowed $P$, hence holds for the infimum over them whenever the collection is nonempty. The adjoint version takes $D_\alpha(P^*,x)$ and $T=\|x\|/\|R^*x\|$ by using $U(B_T)$. In particular either applies to a unit minimum eigenvector of $A$, with $T=(\min\sigma A)^{-1/2}$. If $P^N=0$ then $D_\alpha(P,x)\le W_N$. At $\alpha=1$ comparison gives $T\le C(1+\log N)^\gamma$, consistent with the earlier nilpotent estimate. If $\|P\|<1$, the upper bound $(1-\|P\|^2)^{-\alpha}$ similarly recovers a norm-dependent bound.

Positive sums or integrals of the inequalities before division by $U,V$ preserve the same estimates for fixed parameters and common constants, assuming measurable data and finite integrated denominators. For example, integrating [(35.2.46)](#equation-large-ratios-along-fractional-orbits-setting-and-assertions-2) in this way controls the ratio of integrated weights for the pointwise overlap event. It does not permit replacing that event by an arbitrarily chosen spectral subspace of a different representation.

**Check on [Proposition 35.2.4(vii)](#part-amplification-at-the-least-singular-value-tests-of-the-range-and-rank-factors).** Use $P=S_1$ the forward shift on $e_0,\ldots,e_{n-1}$ truncated at the end, $S_2=0$, and the parent $F=(a,bz)$, $a,b>0,\ a^2+b^2=1$. The row square is $\operatorname{diag}(a^2,1,\ldots,1)$. At $x=e_0,\ a\le h<1,\ 0<\tau\le1$, the left side of [(35.2.46)](#equation-large-ratios-along-fractional-orbits-setting-and-assertions-2) is $1/W_n$, while $D_\alpha(P,x)=W_n$ can grow arbitrarily. The other coordinate has mass one. For the diagonal metric change of [Proposition 35.2.4](#proposition-amplification-at-the-least-singular-value) with parameter $t>1$, the new shift norm is at most $t^{-1/2}$, so the mass is at most $(1-1/t)^{-\alpha}$. All singular values can then be below a fixed $h>a$ if $a^2+b^2/t<h^2$. The threshold stays above the fixed parent gap and the constants depend on that gap.

One can ask whether every very small singular direction can be represented with controlled normalized mass in some allowed coordinate while retaining a fixed fraction of its initial ratio. Neither the original representation nor [Proposition 35.2.4](#proposition-amplification-at-the-least-singular-value)'s changes of metric provide that control here. The exponential tail permits an exceptionally small share of the orbit at index zero. It leaves the unrestricted approximation and strict endpoint open.

<a id="proposition-radial-jumps-of-products-and-a-trace-class-obstruction"></a>

### Proposition 35.2.7. Radial jumps of products and a trace class obstruction

We examine the approximation hypothesis in [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation), [(34.6.8)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) and [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors), [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors). The conclusion is negative for a proposed extension of the factorization method. The examples have easy inverses.

<a id="part-radial-jumps-of-products-and-a-statement"></a>

#### (i) Statement

Allow sums of scalar words

<a id="equation-radial-jumps-of-products-and-a-trace-statement"></a>

$$
L\,T_s(p_s)\cdots T_1(p_1)v,
\tag{35.2.55}
$$

 where $T_i$ are holomorphic contractions on the disk, acting between Hilbert spaces of any dimension, and $\|v\|\le1$. Holomorphicity on each fixed input suffices. Allow each parameter to be an arbitrary product of nonnegative integer powers of disk automorphisms of $z$ or $w$, with a unimodular scalar. Constants are absorbed into the matrices. A fixed complexity bound $M\ge1$ bounds the number of words, their lengths, $\|L\|$ and the number of distinct powered factors in each parameter. Exponents are unrestricted. Denote this class by $\mathcal W_M$. No positive division theorem for this enlargement of [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors) is needed.

There is a sequence $f_N$ in the bidisk algebra, of norm at most one and minimum modulus tending to one on the **closed** bidisk, such that for every fixed $M$

<a id="equation-radial-jumps-of-products-and-a-trace-statement-2"></a>

$$
\lim_{N\to\infty}\inf_{g\in\mathcal W_M}\|f_N-g\|_\infty=1 .
\tag{35.2.56}
$$

 Here the test norm can be taken on the open bidisk. For the rows $F_N=2^{-1/2}(f_N,f_N^2)$ and each fixed $M$,

<a id="equation-radial-jumps-of-products-and-a-trace-statement-3"></a>

$$
\liminf_{N\to\infty}\inf_{\|v\|=1,\ g\in\mathcal W_M}
          \|F_N v-g\|_\infty\ge 2^{-1/2},\qquad v\in\mathbb C^2.
\tag{35.2.57}
$$

 Nevertheless the Hankel matrices of [(34.6.8)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) for either variable, uniformly in the other variable and section size, tend to zero in **every fixed** Schatten norm $S_p,\ p>1$, for both entries and hence the row. In particular replacing $S_1$ by any such $S_p$ does not imply the uniform approximation [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation), even if one entry may first be set aside after a constant unitary rotation. The same obstruction applies to the monomials of [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors). It does not disprove division under an $S_p$ hypothesis.

<a id="part-radial-jumps-of-products-and-a-functions-and-sampling"></a>

#### (ii) Functions and sampling

Use $N$ large, $D_N=\lfloor\log N\rfloor$, $x_l=1-2^{-l}$ and

<a id="equation-radial-jumps-of-products-and-a-trace-functions-and-sampling"></a>

$$
\begin{gathered}
B_N(z)=\prod_{l=1}^{D_N}\frac{x_l-z}{1-x_l z},\quad b_N=2\lceil N/(2\log N)\rceil,\quad t_N=\frac{\pi}{b_N\log 2}, \\
c_N=1-2^{-2N},\quad f_N=e^{-\pi t_N/2}(1-c_N B_N(z)w)^{\mathrm i t_N}.
\end{gathered}
\tag{35.2.58}
$$

 Use the principal logarithm. The modulus is between $e^{-\pi t_N}$ and one. Thus $F_N$ eventually qualifies for every fixed gap $0<\delta<1$, with inverse column $(\sqrt2/f_N,0)^t$.

Angles $\theta$ are measured in turns. Use a fixed closed arc $J_0$ of positive length away from $1$ on the circle. The products converge holomorphically in the disk and through that arc to $B$, the infinite product, by summability of $1-x_l$ and the formula for each factor minus one. In particular all derivatives are uniformly bounded near the arc. At $u=e^{2\pi\mathrm i\theta}$ consider

$$
z_j=r_j u,\quad w_j=r_j\overline{B_N(u)},\qquad
                 r_j=1-2^{-j}.
$$

 For large $j\le N$, uniformly on the arc,

$$
2^{-j}\le |1-c_N B_N(z_j)w_j|\le C2^{-j}.
$$

 The lower bound uses $|w_j|=r_j$, the upper bound uses the derivative estimate. At the successive levels $j=j_l=l b_N/2,\ 1\le l\le n=\lfloor2N/b_N\rfloor$, this gives

<a id="equation-radial-jumps-of-products-and-a-trace-functions-and-sampling-2"></a>

$$
f_N(z_{j_l},w_{j_l})=(-\mathrm i)^l+O(t_N).
\tag{35.2.59}
$$

 The angles may change at each observation. We will take the midpoint of the level $j$ dyadic interval containing $\theta$.

<a id="part-radial-jumps-of-products-and-a-choosing-one-arc-for-all-parameters"></a>

#### (iii) Choosing one arc for all parameters

For the list in a proposed approximant, there is a dyadic arc $J\subset J_0$ of length bounded below in terms of $M,J_0$ only, on which every nonconstant parameter has boundary phase

<a id="equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters"></a>

$$
p(u,\overline{B_N(u)})=e^{2\pi\mathrm i X(\theta)},\qquad
                  c d\le |X'(\theta)|\le C d,\qquad
 d=\sum a(1-|x|^2)>0 .
\tag{35.2.60}
$$

 Here $a$ is each exponent and $x$ the zero of its automorphism, over both variables. All its zeros stay a fixed distance from the corresponding arc of boundary inputs. The constants hold for all sufficiently large $N$.

To prove this, take any sequence with $N\to\infty$, pass to fixed counts, and extract limits of all zeros in the closed disk and of the weights $a(1-|x|^2)/d$. Exclude the finitely many points on $J_0$ corresponding to limiting boundary zeros, using that $B$ is nonconstant and holomorphic through the arc. On compact subarcs of what remains the normalized derivatives converge. Their limits are

$$
\sum_z\frac{\lambda_x}{|u-x|^2}
     -\frac{u B'(u)}{B(u)}
                       \sum_w\frac{\lambda_y}{|B(u)-\overline y|^2},
 \qquad \sum_z\lambda_x+\sum_w\lambda_y=1.
$$

 This follows by differentiating each automorphism on the circle. Neither a single nonempty side with positive weights nor the difference of two such sides can vanish identically. For the difference, an identity would give

<a id="equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters-2"></a>

$$
Q(z)=B'(z)R(B(z)),
\tag{35.2.61}
$$

 with nonzero rational $Q,R$ obtained by summing $\lambda_x/((z-x)(1-\overline x z))$ and its counterpart with conjugated zeros. Indeed divide by $u$ on the circle and continue meromorphically into the disk. Between consecutive real zeros $x_l,x_{l+1}$ of $B$ is a critical point. At each, if the local mapping degree is $k>1$, the order on the right of [(35.2.61)](#equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters-2) is $k-1+k\,\mathrm{ord}_{B(z)} R$, never zero. A nonzero rational function cannot have infinitely many zeros or poles. This proves the assertion. Choose one closed dyadic subarc avoiding all exceptional points and all zeros of the finitely many limiting derivatives. The estimates hold there along the subsequence with fixed positive constants. A sequence violating the claim with lower constants and minimum length tending to zero and upper constants tending to infinity would contradict this argument.

For $\theta\in J$ and $j$ large enough depending only on the uniform constants, write $p_j=p(r_j u,r_j\overline{B_N(u)})$ and $\ell_j=d2^{-j}$. Uniformly

<a id="equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters-3"></a>

$$
-\log |p_j|\asymp\ell_j,\qquad
 \left|\arg p_j/(2\pi)- X(\theta)\right|_{\mathbb R/\mathbb Z}
                           \le C\ell_j .
\tag{35.2.62}
$$

 Indeed $1-|\alpha_x(r u)|^2=(1-r^2)(1-|x|^2)/|1-\bar x r u|^2$, and the radial logarithmic derivative has modulus bounded by $C(1-|x|^2)$ away from the zero and reflected pole. Sum these bounds with their powers. This argument allows arbitrarily small $d$.

<a id="part-radial-jumps-of-products-and-a-a-square-estimate-for-one-factor"></a>

#### (iv) A square estimate for one factor

Evaluate the ray at the midpoint of the dyadic cell of level $j$ containing $\theta$, and let $T_j(\theta)$ be the resulting $T(p_j)$. For a dyadic interval $I\subset J$ of level $j_0$, any increasing list $j(1),\ldots,j(a)\ge j_0$ of sufficiently large levels and fixed input $v$, we claim

<a id="equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor"></a>

$$
\sum_{l<a}\int_I\|(T_{j(l+1)}-T_{j(l)})v\|^2\,d\theta
                              \le C |I|\|v\|^2 .
\tag{35.2.63}
$$

 All constants are independent of the number of levels, exponents and Hilbert spaces. For $\ell_j\ge1$, subtract $T(0)$. The difference has norm at most $2e^{-c\ell_j}$ by [(35.2.62)](#equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters-3) and Schwarz on scalar pairings. The squares sum to a bounded constant, and there is at most one crossing. For the remaining levels replace $T(\cdot)$ first by $T(r\,\cdot)$ with $r<1$, so the boundary data below are continuous. For any finite list we can then pass to $r\uparrow1$.

Change variable to $x=X(\theta)$, unrolling the circle to the real line. By [(35.2.60)](#equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters) its Lebesgue measure is comparable to $d\,d\theta$. Extend $X$ monotonically to the line with the same two derivative bounds almost everywhere by affine continuation. The images of dyadic intervals are nested partitions with lengths comparable to $\ell_j$. Let $\mathbb E_j$ be averaging on those intervals with respect to $dx$, $I'=X(I)$, and $g(x)=T(e^{2\pi\mathrm i x})v$ with the preliminary dilation understood. Under this change $T_j v$ is the Poisson average $P_j g$ on the line at one point per cell. Indeed the line kernel $a/(\pi(a^2+(y-x_0)^2))$ periodizes to the circle Poisson kernel of radius $e^{-2\pi a}$, by its Fourier transform. We have $a\asymp\ell_j,\ |x_0-x|\le C\ell_j$ on that cell by [(35.2.62)](#equation-radial-jumps-of-products-and-a-trace-choosing-one-arc-for-all-parameters-3), choosing its lift there. Thus the kernel $K_j(x,y)$ and its $y$ derivative satisfy

$$
|K_j(x,y)|\le C\ell_j/(\ell_j+|x-y|)^2,\qquad
 |\partial_y K_j(x,y)|\le C\ell_j/(\ell_j+|x-y|)^3
$$

 for $x\in I'$. We show

<a id="equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor-2"></a>

$$
\sum_{j\ge j_0,\ \ell_j<1}\|(P_j-\mathbb E_j)g\|_{L^2(I')}^2
       \le C |I'|\,\|v\|^2,
\tag{35.2.64}
$$

 restricting to sufficiently large levels throughout. The $\mathbb E_j g$ themselves have squared jumps bounded by $|I'|\|v\|^2$ on any such subsequence, by orthogonality on $I'$. This proves [(35.2.63)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor).

For [(35.2.64)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor-2), discard $g$ outside the concentric triple of $I'$, at pointwise cost $C2^{j_0-j}\|v\|$ on $I'$ by the kernel bound. Expand the remaining $L^2$ function on the line into $g_{j_0}=\mathbb E_{j_0}g$ and $g_k=(\mathbb E_k-\mathbb E_{k-1})g,\ k>j_0$, using the localized $g$. If $k>j$, the box average vanishes and cancellation on each level $k-1$ interval, with the derivative estimate, gives

$$
\|P_j g_k\|_{L^2(I')}\le C2^{j-k}\|g_k\|_2.
$$

 In detail, subtract the kernel at the midpoint of the interval. Its length is at most $C\ell_k\le C\ell_j$, so the difference is dominated by $C\ell_k\ell_j/(\ell_j+|x-y|)^3$, whose convolution norm has the asserted bound.

For $k\le j$ the box average is $g_k$ itself. A function $h=g_k$ constant on consecutive cells of lengths at least $c\ell_k$ satisfies

$$
\|h(\cdot+u)-h\|_2\le C\min(1,\sqrt{|u|/\ell_k})\|h\|_2 .
$$

 For small translations integrate on the strips of length $|u|$ at the ends of the cells, bounding squared differences by twice the two squared values. For larger translations use the triangle inequality. Integrate this inequality against $C\ell_j/(\ell_j+|u|)^2$, using unit mass of the original Poisson kernel to subtract $h(x)$. This gives $C2^{-(j-k)/2}\|g_k\|_2$ for the error in $L^2(I')$. Discrete convolution with the two summable geometric bounds, followed by orthogonality of the input differences, proves [(35.2.64)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor-2).

<a id="part-radial-jumps-of-products-and-a-products-with-changing-inputs"></a>

#### (v) Products with changing inputs

Use probability measure $d\theta/|J|$ on $J$. Write $Y_l$ for the evaluated vector after $s$ factors at a list of $a$ increasing levels as in [(35.2.63)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor), starting after the level of $J$. We claim

<a id="equation-radial-jumps-of-products-and-a-trace-products-with-changing-inputs"></a>

$$
\left(\sum_{l<a}\|Y_{l+1}-Y_l\|_2^2\right)^{1/2}
              \le C_s(1+\log a)^{s-1},\qquad s\ge1 .
\tag{35.2.65}
$$

 Here the $2$-norm integrates the squared Hilbert norm. Constants may depend on $M$. The initial case is [(35.2.63)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor). To append one factor write $A_l=T_{j(l)}$ for it. The increment of $A_lY_l$ is

$$
A_{l+1}(Y_{l+1}-Y_l)+(A_{l+1}-A_l)Y_l .
$$

 Only the second term needs work. Its part with $Y_1$ in place of $Y_l$ is controlled by [(35.2.63)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor) on the level $j(1)$ cells, since $Y_1$ is constant there. For the rest, decompose each prefix of the increment indices $[1,l)$ by its binary expansion into aligned blocks, taking the largest lengths first. At a fixed length these are disjoint or identical over all prefixes, aligned starting at 1, and at most one occurs in each prefix. A block $[u,v)$ contributes $Y_v-Y_u$, constant on the level $j(v)$ cells. It occurs only with $l\ge v$. By [(35.2.63)](#equation-radial-jumps-of-products-and-a-trace-a-square-estimate-for-one-factor) on those cells, summing the squared contributions of this block over all its occurrences costs at most $C\|Y_v-Y_u\|_2^2$. At a fixed length, the sum of these last squares is bounded by [(35.2.65)](#equation-radial-jumps-of-products-and-a-trace-products-with-changing-inputs) squared for the subsequence of distinct block endpoints. Now sum the square roots of the bounds over at most $1+\log_2 a$ lengths. This proves the induction.

Apply [(35.2.65)](#equation-radial-jumps-of-products-and-a-trace-products-with-changing-inputs) to all terms in [(35.2.55)](#equation-radial-jumps-of-products-and-a-trace-statement) at the $n$ levels of [(35.2.59)](#equation-radial-jumps-of-products-and-a-trace-functions-and-sampling-2). Drop up to three final levels and center each group of four by subtracting its mean. This is an orthogonal projection in the averaged square norm over levels and angles. The centered values of $g\in\mathcal W_M$ have norm at most $C_M(1+\log n)^M/\sqrt{n-3}=o(1)$, by bounding deviations within each block by the three consecutive jumps. By [(35.2.59)](#equation-radial-jumps-of-products-and-a-trace-functions-and-sampling-2) the centered values of $f_N$ have norm $1+O(t_N)$. Those of $F_N v$ have norm $2^{-1/2}+O(t_N)$ since the two sequences of fourth roots and their squares are orthogonal and centered on each block. The uniform error dominates the projected square norm of the difference. This gives [(35.2.56)](#equation-radial-jumps-of-products-and-a-trace-statement-2) and [(35.2.57)](#equation-radial-jumps-of-products-and-a-trace-statement-3), using the zero approximant for the scalar upper bound.

<a id="part-radial-jumps-of-products-and-a-checking-the-slice-norms"></a>

#### (vi) Checking the slice norms

For $0<t$ small, write $a_k=[v^k](1-v)^{\mathrm i t}$. For $k\ge1$,

$$
|a_k|\le\frac{t}{k}\prod_{l\ge1}(1+t^2/l^2)^{1/2}\le Ct/k,
 \qquad
 a_k=c(t)\int_0^1 s^{k-1-\mathrm i t}(1-s)^{\mathrm i t}\,ds,
 \quad |c(t)|\le Ct .
$$

 The coefficient recursion has ratio $(k-\mathrm i t)/(k+1)$, as does the integral by integration by parts. For $k=1$ the integral tends to one and $a_1=-\mathrm i t$. Thus for $|q|\le c_N$ the Hankel matrix of $(1-qv)^{\mathrm i t}$ has operator norm at most $Ct$, by comparison with the Hilbert matrix. For instance use Schur weights $(j+1)^{-1/2}$, splitting the sum at $j=i$. Its trace norm is at most

$$
Ct\int_0^1\frac{|q|}{1-|qs|^2}\,ds\le C t (1+N),
$$

 since the integral represents the matrix by rank one matrices built from $((qs)^j)_{j\ge0}$. Consequently its $S_p$ norm for $p>1$ is at most $C t(1+N)^{1/p}$ by summing singular values to power $p$.

For the $w$ variable this applies directly with $t=t_N,2t_N$. For $z$, first take $v$ as variable with $q=c_N w$, then compose with $B_N$. The full Hankel matrix is the block of multiplication from $L^2\ominus H^2$ to $H^2$ in the monomial bases, using negative powers in decreasing order. Composition with $B_N$ replaces this block, up to unitary equivalence, by $D_N$ copies. Indeed $K=H^2\ominus B_N H^2$ has dimension $D_N$ by the independent vanishing conditions at the zeros. The spaces $B_N^j K,\ j\in\mathbb Z$, are orthogonal, those with $j\ge0$ span $H^2$ after closure since $\bigcap_{j\ge0}B_N^j H^2=0$, and all together span $L^2$. For the last assertion, orthogonality to every $B_N^{-j}H^2,\ j\ge0$, puts the conjugate of the vector in every $B_N^j zH^2$. In this decomposition multiplication by $B_N$ shifts one step. Polynomial approximation gives the claim for the composed symbol.

Thus for either power, both directions and every finite section, we have

<a id="equation-radial-jumps-of-products-and-a-trace-checking-the-slice-norms"></a>

$$
\|H\|_{S_p}\le C t_N[(1+N)D_N]^{1/p}=o_p(1)
                     \qquad(1<p<\infty\text{ fixed}).
\tag{35.2.66}
$$

 For the row use isometric embeddings of the component outputs and the triangle inequality. At $p=1$ the upper bound grows, consistent with [(34.6.8)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three). No limiting estimate at $p=1$ is used.

<a id="part-radial-jumps-of-products-and-a-limits-of-the-monomial-comparison"></a>

#### (vii) Limits of the monomial comparison

This is an obstruction even when uniformly bounded norms on individual factors are allowed, by absorbing the product of these bounds into $L$. The Hilbert dimensions and all powers may grow with $N$. The number of factors is essential. On the other hand allowing the single parameter $B_N(z)w$ of unrestricted Blaschke degree immediately represents the example. A different question is whether division can be proved uniformly for such parameters by using analytic data on a whole neighborhood of each level set. The level set extension estimate used for monomials in [§6.4](structured-data-and-the-singular-reduction.md#section-a-singular-inner-function-and-a-complementary-idempotent) requires separate checking in that setting. Neither unrestricted approximation nor strictness follows here.

<a id="proposition-short-and-long-shifts-in-the-spectral-comparison"></a>

### Proposition 35.2.8. Short and long shifts in the spectral comparison (conditional)

We improve the exponent in [(35.2.35)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies). The new estimate uses three Hilbert norms and a positive square built from the longer shift. It reaches exponential decay in the reciprocal singular value if the power estimate is available at exponent $1/2$. This includes the conditional setting $S_z\le1$. Even then the conclusion is a normalized trace bound.

<a id="part-short-and-long-shifts-in-the-quantifiers-and-input"></a>

#### (i) Quantifiers and input

Fix the length $m\ge1$ and $0<\delta<1$. Let $\mathcal A=A(\mathbb D^2)$, with Euclidean norms for rows and columns. Use all $F\in\mathcal A^{1\times m}$ with $\delta\le|F|\le1$ on the **closed bidisk** and all pairs of commuting contractions $S_1,S_2$ on a finite-dimensional Hilbert space $X$ of dimension $n>0$. Set

$$
R=F(S_1,S_2),\quad A=RR^*,\quad
 P_h=\mathbf1_{[0,h^2]}(A),\quad d(h)=\operatorname{rank}P_h,
 \quad q(h)=d(h)/n .
$$

 Use the isometric dilation and contractive matrix calculus of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts). We have $0<A\le I$ by the algebra inverse for the individual row and the matrix norm bound.

Take any fixed $\gamma>0$ for which the following statement holds with constants $M\ge1$ and $C_{\rm p}$ independent of $F,u,v$. For every pair of integers $v>u\ge0$ there are $G\in\mathcal A^m,\ b\in\mathcal A$ such that

<a id="equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input"></a>

$$
z^u=F G+z^v b,\qquad \|b\|_\infty\le M,\quad
 \|G\|_\infty\le C_{\rm p}(1+\log(1+v/(u+1)))^\gamma .
\tag{35.2.67}
$$

 This is [(35.2.38)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4). Its short unconditional proof at $\gamma=1$ is in [Lemma 35.2.5(ii)](#part-quantitative-cuts-and-stretched-exponential-traces-the-logarithmic-power-estimate-at-exponent-one), from [(35.2.3)](#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used) by summing neighboring lifts. [(17.7.19)](analytic-disks-and-extensions.md#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2) gives some $0<\gamma<1$ with $\Phi(t)=t,\ p=z$, as detailed in [Lemma 35.2.5(i)](#part-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies). The bounded analytic coefficients there can be dilated and the small equation error for fixed data corrected by an individual algebra inverse. Under $S_z\le1$, [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent)–[(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2) and [Theorem 2.8.2](duality-and-the-slice-norm.md#theorem-sharp-control-of-the-second-coefficient) give every fixed $\gamma>0$. Here $S_z$ is the limiting worst uniform error with a uniform column budget increasing to infinity and the residual constrained to $z\mathcal A$, for these same parameters.

Put

$$
\rho=\min\left(1,\frac{2}{1+2\gamma}\right).
$$

 We prove, with positive constants depending only on the fixed parameters and bounds in [(35.2.67)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input),

<a id="equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-2"></a>

$$
\boxed{\quad q(h)\le C\exp(-c h^{-\rho})\quad(0<h\le1),
       \qquad \frac1n\operatorname{tr}\exp(c A^{-\rho/2})\le C .\quad}
\tag{35.2.68}
$$

 Constants may change in consecutive estimates. In particular the short power argument gives $\rho=2/3$, the fractional kernel input gives $\rho>2/3$, and under $S_z\le1$ we can take $\rho=1$ using just $\gamma=1/2$. No unconditional power estimate with $\gamma\le1/2$ is assumed available.

For the local assertion suppose $0<h\le1,\ d=d(h)>0,\ q=q(h)$. Define

$$
x=1+\log(1/(q h^2)),\qquad e=h x^\gamma,\qquad t=h+e^2 .
$$

 There are constants $D_*\ge1,\ t_0>0$ depending only on the same data such that

<a id="equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-3"></a>

$$
\boxed{\quad t\le t_0\quad\Longrightarrow\quad
          d((1+D_* t)h)\ge(1+1/288)d(h) .\quad}
\tag{35.2.69}
$$

 The term $e$ in the relative step of [(35.2.37)](#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-3) has been replaced by $h+e^2$. We only use [(35.2.69)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-3) for $t$ small.

<a id="part-short-and-long-shifts-in-the-three-metrics-and-two-shifts"></a>

#### (ii) Three metrics and two shifts

Write $N=S_1^*$. Use

$$
B=\big(I+A(A+h^2I)^{-1}\big)^{1/2},\qquad
                D\in\{I,B,B^2\}.
$$

 Each $D$ lies between $I$ and $2I$ and satisfies $N^*D N\le D$. In fact $N^* A N\le A$ since $R^*N=N^{\oplus m}R^*$. As in [(35.2.24)](#equation-all-normalized-inverse-moments-for-finite-commuting-a-second-metric-and-spectral-separation), the form of $B^2-I$ at $y$ is the infimum of $h^{-2}\langle Au,u\rangle+\|v\|^2$ over $y=u+v$, by minimizing in each eigendirection. Applying $N$ to the decomposition gives the contraction for $B^2$. To get the one for $B$, apply the scalar three-lines theorem to the matrix coefficients of $B^z N B^{-z}$ on $0\le\Re z\le1$. Imaginary powers are unitary, the function is bounded in the strip, and the right edge uses $\|B N B^{-1}\|\le1$. At $z=1/2$ we get the required norm bound.

In metric $D$, use an isometry $V_D$ and an embedding $J_D$ into its space with $J_D^*J_D=D,\ V_D^* J_D=J_D N$, taking adjoints of $J_D$ with the original norm on $X$. For example, on $X$ with the $D$ norm let $T$ be the adjoint of $N$. Embed into the first summand of $X\oplus\ell^2(\mathbb N;X)$ and use $(y,v_1,v_2,\ldots)\mapsto (Ty,(I-T^*T)^{1/2}y,v_1,v_2,\ldots)$, where this adjoint and square root use that metric. For the tail projections write

$$
E_a^D=V_D^a V_D^{*a}\quad(a\ge0).
$$

 Use the indices

$$
\mathcal I=\{0,1,2,4,8,\ldots\},\qquad
 l_i=\max(1,i),\qquad i^+=\max(1,2i).
$$

 We always use the original norm on operators into $X$. Write $\|\cdot\|_2$ for Hilbert–Schmidt norm and, on families with a common domain at each index for a pairing, write

$$
\|U\|_\Sigma^2=\sum_{i\in\mathcal I}\|U_i\|_2^2,\qquad
       (U,Y)_\Sigma=\sum_i\operatorname{tr}Y_i^*U_i .
$$

 Letters acting on a family operate at each index. A constant operator acts at every index. It suffices first to use finitely supported families. We call a family $U$ into $X$ normalized if

<a id="equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts"></a>

$$
\sup_i\|U_i\|\le1,\qquad \|U\|_\Sigma\le\sqrt d,\qquad
                  \|R^*U\|_\Sigma\le h\sqrt d .
\tag{35.2.70}
$$

 Bounds with fixed factors are allowed by homogeneity. In particular $BU$ satisfies them with factor $\sqrt2$, since $B$ commutes with $A$.

Set $K=\lceil1/(qh^2)\rceil$. For $i\in\mathcal I,\ 1\le k\le2K$, fix [(35.2.67)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input) at $u=i,\ v=i+k l_i$ and denote the coefficients by $G_{ik}, b_{ik}$. Put $L_{ik}=N^{k l_i} b_{ik}(S_1,S_2)^*$. Thus

$$
N^i(I-L_{ik})=G_{ik}(S_1,S_2)^*R^*,\quad
 \|G_{ik}\|_\infty\le C(1+\log(1+k))^\gamma,\quad
 \|L_{ik}\|\le M .
$$

 All scalar adjoints commute with one another and with the entries of $R^*$. Define the short operators $T_0=I,\ T_i=L_{i1}$ for $i>0$. We now choose longer ones $C_i=L_{i,k_i}$ with $K\le k_i\le2K$ satisfying

<a id="equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2"></a>

$$
\sum_{D\in\{I,B,B^2\}}\sum_{i\in\mathcal I}
       \|(I-E_{i^+}^D)J_D C_i\|_2^2
                \le C n/K\le C h^2 d .
\tag{35.2.71}
$$

 Here the norm is for the whole input space $X$.

Indeed, the Hilbert–Schmidt norm of $(I-E_{i^+}^D)J_D L_{ik}$ is at most $M$ times that of $(E_{kl_i}^D-E_{kl_i+i^+}^D)J_D$. This follows by $V_D^{*kl_i}J_D=J_D N^{kl_i}$ and the shift identity $V_D^a(I-E_b^D)V_D^{*a}=E_a^D-E_{a+b}^D$. For $K\le k\le2K$ the intervals $[kl_i,kl_i+i^+)$ have bounded multiplicity over both indices. For a positive slot $v$, a positive $i$ must satisfy $v/(2K+2)<i\le v/K$, allowing at most three dyadic choices. There are at most two $k$'s for each such $i$ and one more possibility at $i=0$. Slot zero is absent. The resulting sum of projections is bounded by $7I$, so the sum of squared norms for one metric is at most $7 M^2\operatorname{tr}D\le14 M^2 n$. For each $i$ minimize the sum for the three metrics over $k$ in the indicated range. Averaging proves [(35.2.71)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2). These choices do not depend on the families in [(35.2.70)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts).

<a id="part-short-and-long-shifts-in-the-an-estimate-on-a-positive-square"></a>

#### (iii) An estimate on a positive square

Let $\Delta_i=T_i-C_i$. For normalized $U$ and any of the three metrics,

<a id="equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square"></a>

$$
\begin{aligned}
 \|(E_i^D J_D(I-T_i)U_i)_i\|_\Sigma&\le C h\sqrt d,\\
 \|(E_i^D J_D(I-C_i)U_i)_i\|_\Sigma&\le C e\sqrt d,\\
                         \|\Delta U\|_\Sigma&\le C e\sqrt d .
 \end{aligned}
\tag{35.2.72}
$$

 The first two use $\|E_i^D J_D y\|=\|J_D N^i y\|$ and the power equations, since $1+\log(1+2K)\le Cx$. At zero the short error vanishes. For the third, use

$$
T_i-C_i=T_i(I-C_i)-C_i(I-T_i).
$$

 For $i>0$ each left factor in the products contains $N^i$ and the remaining factor after removing that power has norm at most $M$. Move the power next to the following parenthesis by commutation. At $i=0$ use $I-C_0$ directly.

For any normalized families $U,Y$, [(35.2.71)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2) and the first line of [(35.2.72)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square) give

<a id="equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-2"></a>

$$
|(B^j C U,(I-T)Y)_\Sigma|\le C' h d
                           \qquad (j=0,1,2).
\tag{35.2.73}
$$

 To see this, put $D=B^j$ and pair the embedded families. In the part $I-E_i^D$ the embedded $C U$ costs $O(h\sqrt d)$, using $I-E_i^D\le I-E_{i^+}^D$ and the individual operator bounds on $U_i$. In $E_i^D$ the embedded $(I-T)Y$ costs $O(h\sqrt d)$. The other norms in these pairings are $O(\sqrt d)$.

With $[B,C]_i=BC_i-C_i B$, put $Z=[B,C]U$. We claim the full norm estimate

<a id="equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-3"></a>

$$
\|Z\|_\Sigma\le C'(\sqrt h+e)\sqrt d .
\tag{35.2.74}
$$

 Use both expressions

$$
Z=BCU-CBU
    =(I-T)BU-B(I-T)U+\Delta BU-B\Delta U .
$$

 Pair the second expression with the first. The first two terms of the second expression contribute $O(hd)$ by [(35.2.73)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-2), moving $B$ across each pairing as needed. The powers on the $C$ side are precisely $0,1,2$. The other terms contribute $O(e\sqrt d\,\|Z\|_\Sigma)$ by [(35.2.72)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square). Solving the resulting quadratic proves [(35.2.74)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-3).

Define $H_i=I-C_i$ on $X$ and $W_i=H_i^*H_i$. Then

<a id="equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-4"></a>

$$
\boxed{\quad |([B,W]U,Y)_\Sigma|\le C' (h+e^2)d .\quad}
\tag{35.2.75}
$$

 In fact $|([B,C]U,HY)_\Sigma|\le C'(h+e^2)d$. Write $H=I-T+\Delta$. The $I-T$ term uses [(35.2.73)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-2) on $BCU-CBU$. The other term uses [(35.2.74)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-3), the third bound of [(35.2.72)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square), and $e\sqrt h\le(e^2+h)/2$. Finally, $[B,W]=H^*[B,H]-[B,H]^*H$, with $[B,H]=-[B,C]$, so the same bound with $U,Y$ interchanged finishes the proof.

In particular we have gained a power of $e$ in the tested commutator for $W$, with a separate cost $h$. The proof gives no such bound for the commutator with $C$ itself.

**Numerical check of the signs only.** For $k=0,\ldots,99$ form real matrices of size four with indices $a,b=0,\ldots,3$, taking $B=\operatorname{diag}(1+a/8)$, $C_{ab}=\sin(2a+5b+k)$, $T_{ab}=\cos(a+3b-k/10)$. Set $H=I-C,\ W=H^*H,\ \Delta=T-C$. With ordinary double precision the largest Hilbert–Schmidt discrepancy in the expansion of $[B,C]$ in [(35.2.74)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-3) and the product identity for $[B,W]$ after [(35.2.75)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-4) was below $2\cdot10^{-15}$. These arbitrary matrices test the two algebraic identities only.

<a id="part-short-and-long-shifts-in-the-spectral-comparison"></a>

#### (iv) Spectral comparison

Identify $X$ with its copy in the ordinary dilation $D=I$. Let

$$
E_i=E_i^I,\qquad L_i=I-E_i,\qquad
                       D_i=E_i-E_{i^+}.
$$

 The projections $D_i$ are unrelated to the metric letter $D$. For every normalized family $U$,

<a id="equation-short-and-long-shifts-in-the-spectral-spectral-comparison"></a>

$$
\|(D_i U_i)_i\|_\Sigma+
  \|(H_i U_i-L_i U_i)_i\|_\Sigma+
  \|((W_i-H_i)U_i)_i\|_\Sigma\ \le\ C' e\sqrt d .
\tag{35.2.76}
$$

 The $D_i$ estimate follows from $D_i\le E_i,\ D_i\le I-E_{i^+}$ by splitting $U_i=H_i U_i+C_i U_i$ and using [(35.2.71)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2)–[(35.2.72)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square). The same bounds on $E_i H_i U_i$ and $L_i C_i U_i$ prove the middle term. For the last term, extend $C_i:X\to X$ as a map into the ordinary dilation and take the adjoint from there. Then $W_i-H_i=-C_i^*H_i$ on $X$. Replacing $H_i U_i$ by $L_i U_i$ costs $O(e\sqrt d)$ in this estimate. Furthermore

$$
\sum_i\|C_i^* L_i U_i\|_2^2
            \le\sum_i\|L_i C_i\|_2^2\le C' h^2 d
$$

 by the global Hilbert–Schmidt estimate [(35.2.71)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2) for the ordinary metric. This use of the whole input space is important for the adjoint.

Suppose now the range of each $U_i$ lies in $P X$, $P=P_h$, and the first two bounds of [(35.2.70)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts) hold. The third follows. Fix $1<b\le2$, let $Q=I_X-P_{bh}$ on $X$, and take $Y_i=Q H_i U_i$. This family satisfies [(35.2.70)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts) with factor $1+M$, since $Q$ commutes with $A$ and all the entries of $R^*$ commute with $H_i$. More explicitly

$$
\|R^*Q H_i U_i\|_2\le\|R^* H_i U_i\|_2
     \le(1+M)\|R^*U_i\|_2 .
$$

 This is why $H_i$ is used in the choice of the test family even though [(35.2.75)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-4) involves $W_i$.

Let $a=\sqrt{3/2},\ c_b=\sqrt{1+b^2/(1+b^2)}$, so $B\le a I$ on $PX$ and $B\ge c_b I$ on $QX$. For each $j\ge0$, [(35.2.75)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-4) applies with the same fixed factors to

$$
(B/a)^j U,\qquad (c_b B^{-1})^{j+1}Y ,
$$

 by the respective spectral supports and commutation with $A$. Thus

$$
|(B^{-j-1}[B,W]B^j U,Y)_\Sigma|
                   \le C' t d\,a^j c_b^{-j-1}.
$$

 The sum before absolute values telescopes to $(W U,Y)_\Sigma$, since the remainder at depth $l$ has modulus at most $(1+M)^3 d (a/c_b)^l$. Hence

$$
\|Y\|_\Sigma^2=(H U,Y)_\Sigma
     \le C'td/(c_b-a)+C'e\sqrt d\,\|Y\|_\Sigma
$$

 by [(35.2.76)](#equation-short-and-long-shifts-in-the-spectral-spectral-comparison), taking real parts. As $c_b-a\ge c'(b-1)$ throughout this interval, we conclude by absorption and [(35.2.76)](#equation-short-and-long-shifts-in-the-spectral-spectral-comparison) that

<a id="equation-short-and-long-shifts-in-the-spectral-spectral-comparison-2"></a>

$$
\sum_i\|(I-P_{bh})L_i U_i\|_2^2
             \le C'\left(e^2+\frac{t}{b-1}\right)d .
\tag{35.2.77}
$$

 Here $P_{bh}$ is extended by zero off $X$, so the errors include the parts outside $X$. The limits over $j$ at each fixed $b>1$ cost exactly the displayed geometric factor.

<a id="part-short-and-long-shifts-in-the-from-the-comparison-to-ranks"></a>

#### (v) From the comparison to ranks

First assume $\|S_1\|<1$. Define on $PX$ the compressions $M_i=P D_iP,\ K_i=P L_iP$. Then $K_0=0,\ K_{i^+}=K_i+M_i$ and $\sum_i M_i=I_{PX}$, since $\|E_i y\|=\|N^i y\|\to0$ for $y\in X$. Take $U_i=M_i^{1/2}$ with range viewed in $PX$. These satisfy [(35.2.70)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts), by summing the traces of $M_i$. All the family bounds used here hold for these infinite families by finite partial sums. In particular

$$
\sum_i\operatorname{tr} M_i^2
    =\sum_i\|D_i U_i\|_2^2\le C'e^2 d .
$$

 Use $g(s)=s^2/2-s^3/3$. By expansion and cyclicity the difference of $\operatorname{tr}(g(K_i+M_i)-g(K_i))$ from $\operatorname{tr}((K_i-K_i^2)M_i)$ has modulus at most $3\operatorname{tr}M_i^2$, since $K_i,M_i$ are positive contractions. Telescope, using $g(1)=1/6$ and $K_i-K_i^2=P L_i(I-P)L_iP$. With $P'=P_{bh}-P$ this yields, by [(35.2.77)](#equation-short-and-long-shifts-in-the-spectral-spectral-comparison-2),

<a id="equation-short-and-long-shifts-in-the-spectral-from-the-comparison-to-ranks"></a>

$$
\left(\frac16-C_*\left(e^2+\frac{t}{b-1}\right)\right)d
      \le\sum_i\|D_iP L_i P'\|_2^2
      \le\sqrt{2d\,\operatorname{rank}P'} .
\tag{35.2.78}
$$

 The equality of the terms from $\|P'L_i U_i\|_2^2$ with the middle terms uses $U_i U_i^*=P D_iP$.

For the upper bound, apply the triangular calculation of [Proposition 35.1.5(ii)](#part-a-trace-bound-for-relative-spectral-trace-calculation-for-a-nest). On a finite initial segment take $V=\sum_i D_i P L_i$. Then $\|V\|_2^2\le d$, by the orthogonality of the ranges and $\sum_i\|D_i P\|_2^2\le d$. For $i\le j$ in the segment the $i,j$ block of $VV^*$ is $D_i P L_iP D_j$, the same block as that of $VP$. By symmetry and orthogonality $\|VV^*\|_2^2\le2\|VP\|_2^2\le2d$. Trace Cauchy–Schwarz gives $\|V P'\|_2^2\le\sqrt{2d\,\operatorname{rank}P'}$. Increase the segment to obtain [(35.2.78)](#equation-short-and-long-shifts-in-the-spectral-from-the-comparison-to-ranks).

Choose $D_*\ge1$ with $C_*/D_*\le1/24$. Then choose $t_0>0$ so $2C_*t_0\le1/24,\ 2D_*t_0\le1$. For $t\le2t_0$ use $b=1+D_* t$. As $e^2\le t$, we have $\operatorname{rank}P'\ge d/288$, giving [(35.2.69)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-3) with room for approximation.

For a general $S_1$ with $t\le t_0$, replace it by $r S_1,\ 0<r<1$, tending to $S_1$. Norm convergence of the row follows by uniform polynomial approximation and the dilation bound. At every sufficiently close $h'>h$, the approximating count at $h'$ eventually equals $d(h)$ by finite-dimensional spectral continuity, and $h'<1$ with $t(h',q)<2t_0$. Apply the strict case at $h'$. The limiting count at the closed upper threshold $(1+D_* t(h',q))h'$ is at least the limsup of the approximating counts. Let $h'\downarrow h$ and use the same closed-threshold property at the limit. This proves [(35.2.69)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-3).

<a id="part-short-and-long-shifts-in-the-tail-estimate-and-remaining-question"></a>

#### (vi) Tail estimate and remaining question

Take $0<h\le1/2$ with $q=q(h)>0$. Throughout $[h,2h]$, $q(s)\ge q$, hence $t(s,q(s))\le4t$. If $4t>t_0$, then $x t> t_0/4$. Otherwise iterate [(35.2.69)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-3) until reaching or passing $2h$. There must be a finite number $j$ of steps because the positive count grows by a factor at least $1+1/288$ and is bounded by $n$. The cutoff grows by a factor at most $1+4D_* t$ at each step. Therefore

$$
\frac{\log 2}{4D_*t}\le j
         \le\frac{\log(1/q)}{\log(1+1/288)}
         \le\frac{x}{\log(1+1/288)} .
$$

 In either case $h x+h^2 x^{1+2\gamma}=xt\ge c'>0$. At least one summand is at least $c'/2$, giving $x\ge c h^{-\rho}$. Subtract $1+2\log(1/h)$, negligible at this rate, and adjust constants for larger $h$. This proves the first estimate of [(35.2.68)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-2), including the trivial case $q=0$. With the uniform probability on the singular values of $R^*$, let $v$ be the reciprocal singular value to power $\rho$. Then $\Pr(v\ge s)\le C\exp(-cs)$ for $s\ge1$. Integration against $(c/2)\exp(cs/2)$ gives the second estimate after decreasing $c$.

For comparison with a single vector, [(35.2.68)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-2) implies only

$$
\inf_{\|y\|=1}\|R^*y\|
                    \ge c'(1+\log n)^{-1/\rho}.
$$

 Indeed $q(h)\ge1/n$ at the smallest singular value. This applies to the semigroup compressions of [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test) with arbitrary strictly positive polynomial weight, by using their commuting contractions. There is no estimate independent of $n$ here, even under the non-strict slice hypothesis. No solution of the uniform approximation or strict endpoint problem follows from this argument.

The first remaining loss in [(35.2.75)](#equation-short-and-long-shifts-in-the-spectral-an-estimate-on-a-positive-square-4) comes from the pairing of $[B,C]U$ with $\Delta Y$, controlled by $O((\sqrt h+e)e d)$. A bound $O(hd)$ for that pairing on the specific spectral families of [Proposition 35.2.8(iv)](#part-short-and-long-shifts-in-the-spectral-comparison), with its geometric factors preserved, would give reciprocal exponential decay whenever $0<\gamma<1$. Indeed at $x\le1/h$ the separate $e^2$ term in [(35.2.78)](#equation-short-and-long-shifts-in-the-spectral-from-the-comparison-to-ranks) then tends to zero, while the relative step could be chosen of order $h$. This stronger pairing estimate is open here. Replacing an outer $C$ by the identity in a commutator calculation without retaining the term $\Delta Y$ would drop exactly the error that still needs control.

<a id="section-exponential-trace-bounds-and-rank-growth"></a>

## 35.3. Exponential trace bounds and rank growth

A product of separated multipliers and a second delayed correction strengthen the spectral tail estimates. Under the non-strict slice hypothesis [Proposition 35.3.2](#proposition-all-exponential-rates-at-the-non-strict-endpoint) allows every fixed exponential rate in its trace bound. The constants need not be uniform over these rates.

<a id="proposition-exponential-trace-bound-from-separated-products-of-smoothed-cuts"></a>

### Proposition 35.3.1. Exponential trace bound from separated products of smoothed cuts

This removes the exponent restriction in [(35.2.68)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input-2) for exponential decay in the reciprocal of the singular value. We use a fixed finite number of moments of a smoothed spectral multiplier. The argument concerns a normalized trace. It leaves the uniform lower singular value problem open.

<a id="part-exponential-trace-bound-from-separated-products-statement"></a>

#### (i) Statement

For fixed $m\ge1,\ 0<\delta<1$, take all algebra rows $F\in A(\mathbb D^2)^{1\times m}$ satisfying $\delta\le |F|\le1$ on the **closed bidisk**, and all commuting contractions $S_1,S_2$ on an $n$-dimensional Hilbert space $\mathcal X,\ n\ge1$. Use the Euclidean norm and set

$$
R=F(S_1,S_2),\quad A=RR^*,\quad P_h=\mathbf1_{[0,h^2]}(A),
 \qquad d(h)=\operatorname{rank}P_h,\quad q(h)=d(h)/n .
$$

 As in [Proposition 35.2.8](#proposition-short-and-long-shifts-in-the-spectral-comparison), $0<A\le I$ by individual algebra division and the commuting dilation calculus. There exist $c,C>0$, depending only on $m,\delta$, such that

<a id="equation-exponential-trace-bound-from-separated-products-of-statement"></a>

$$
\boxed{\quad q(h)\le C e^{-c/h}\quad(0<h\le1),\qquad
       n^{-1}\operatorname{tr}\exp(c A^{-1/2})\le C.\quad}
\tag{35.3.1}
$$

 In particular the smallest singular value of $R^*$ is at least $c'/(1+\log n)$.

Use any fixed $0<\gamma<1$ in [(35.2.67)](#equation-short-and-long-shifts-in-the-spectral-quantifiers-and-input), namely

$$
z^u=F G+z^v b,\quad \|b\|_\infty\le M,\quad
 \|G\|_\infty\le C(1+\log(1+v/(u+1)))^\gamma
                      \qquad(v>u\ge0,\ u,v\text{ integers}).
$$

 Such an exponent is unconditional by [Lemma 35.2.5(i)](#part-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies) from Fractional kernels [(17.7.19)](analytic-disks-and-extensions.md#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2), or by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) when $S_z\ge1$, with uniform inversion already sufficient if $S_z<1$. We need no bound uniform as $\gamma$ changes. Fix a positive integer $p\ge2$. For $0<h\le1,\ d=d(h)>0,\ q=q(h)$, put

$$
x=1+\log(1/(q h^2)),\qquad e=h x^\gamma,\qquad t=h+e^p .
$$

 We prove for constants depending also on the chosen power bound and on $p$

<a id="equation-exponential-trace-bound-from-separated-products-of-statement-2"></a>

$$
\boxed{\quad t\le t_0\quad\Longrightarrow\quad
       d((1+D_*t)h)\ge (1+1/288)d(h).\quad}
\tag{35.3.2}
$$

 Fixing $p$ with $p(1-\gamma)\ge1$ will give [(35.3.1)](#equation-exponential-trace-bound-from-separated-products-of-statement).

<a id="part-exponential-trace-bound-from-separated-products-a-smoothing-multiplier-with-finitely-many-metric-tests"></a>

#### (ii) A smoothing multiplier with finitely many metric tests

Let $N=S_1^*$, so $N^*AN\le A$ by commutation with the entries of $R^*$. Put

$$
\phi(v)=\int_1^2\frac{ds}{v+s}=\log\frac{v+2}{v+1},\qquad
 D=\phi(A/h^2).
$$

 We have $0<D\le I$, $\|R^*D\|\le C h$. For every integer $j\ge1$ there is a real integrable signed density $w_j$ on $(1,2)$ such that

<a id="equation-exponential-trace-bound-from-separated-products-of-a-smoothing-multiplier-with-finitely-many"></a>

$$
\phi(v)^j=\int_1^2\frac{w_j(s)}{v+s}\,ds\qquad(v\ge0).
\tag{35.3.3}
$$

 Indeed the analytic continuation defined by the integral off $[-2,-1]$ has upper and lower boundary values at $-s$ equal to $\log((2-s)/(s-1))\mp i\pi$. Use the lower minus upper values of the power, divided by $2\pi i$, for $w_j$. This follows by the Cauchy integral formula around the slit, since the power decays at infinity and the endpoint circle terms are $O_j(r(1+|\log r|)^j)$. On the straight sides the logarithms are dominated in absolute value by $C+|\log(s-1)|+|\log(2-s)|$, allowing integration in the limit.

Consequently $D^j$ is a real linear combination with finite total variation of the metrics

$$
I,\qquad M_s=I+A(A+s h^2 I)^{-1},\quad 1\le s\le2,
$$

 because $(v+s)^{-1}=s^{-1}(2-(1+v/(v+s)))$. These metrics lie between $I$ and $2I$ and make $N$ a contraction by the infimum formula in [Proposition 35.2.8(ii)](#part-short-and-long-shifts-in-the-three-metrics-and-two-shifts). Use the ordinary metric and the metrics $M_s$ with the finite positive measure

$$
\omega=\delta_I+\left(1+\sum_{j=1}^{4p+4}|w_j(s)|\right)ds .
$$

 Here the first summand is at the ordinary metric, separately indexed. All coefficients just needed through order $4p+4$ have bounded densities against this measure, with constants allowed to depend on $p$.

<a id="part-exponential-trace-bound-from-separated-products-families-delayed-shifts-and-the-two-types-of-errors"></a>

#### (iii) Families, delayed shifts and the two types of errors

Use $i\in\mathcal I=\{0,1,2,4,8,\ldots\},\ l_i=\max(1,i),\ i^+=\max(1,2i)$ as in [Proposition 35.2.8](#proposition-short-and-long-shifts-in-the-spectral-comparison). All family operators below act separately at each $i$, with multiplication and adjoints taken at that index. A constant operator acts at every index. Write

$$
\|U\|_\Sigma^2=\sum_i\|U_i\|_{\rm HS}^2,\qquad
 \|U\|_{\rm sup}=\sup_i\|U_i\|.
$$

 For $h\le a\le1$ write $J=O_\circ(a)$ to mean there is a decomposition $J=J_0+J_1$ with

$$
\|J_0\|_{\rm sup}\le C a,\qquad
            \|J_1\|_\Sigma\le C h\sqrt d .
$$

 All families so denoted will themselves have bounded sup norm. The estimates are preserved by adjoints, finite sums and multiplication on either side by families of bounded sup norm. In particular if $J=O_\circ(e)$ and $e\le1$, then $J^p=O_\circ(h+e^p)$ when $t\le1$, by telescoping against $J_0^p$. On a family $U$ with $\|U\|_{\rm sup}\le1,\ \|U\|_\Sigma\le\sqrt d$, one has $\|JU\|_\Sigma\le C'a\sqrt d$.

Use [Proposition 35.2.8(ii)](#part-short-and-long-shifts-in-the-three-metrics-and-two-shifts) with $K=\lceil1/(qh^2)\rceil$. For $1\le k\le2K$ use the power input at $u=i,\ v=i+kl_i$, with coefficients $G_{ik},b_{ik}$, and set

$$
L_{ik}=N^{k l_i} b_{ik}(S_1,S_2)^*,\quad
 T_0=I,\quad T_i=L_{i1}\ (i>0),\quad
 C_i=L_{i,k_i}\ (K\le k_i\le2K),\qquad V_i=I-T_i .
$$

 These are bounded families, and $N^i(I-L_{ik})=G_{ik}(S_1,S_2)^*R^*$. For each metric $M$ use [Proposition 35.2.8](#proposition-short-and-long-shifts-in-the-spectral-comparison)'s isometric dilation with embedding $J_M$, tail projections $E_i^M$ and $\|E_i^M J_M y\|=\|M^{1/2}N^iy\|$. Choose the $k_i$ so that

<a id="equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two"></a>

$$
\int\sum_i\|(I-E_{i^+}^M)J_M C_i\|_{\rm HS}^2\,d\omega(M)
                         \le C n/K\le C h^2d.
\tag{35.3.4}
$$

 For fixed $M$ the sum over $i$ and all $K\le k\le2K$ with $L_{ik}$ in place of $C_i$ is at most $14M_0^2 n$ by the interval overlap in [(35.2.71)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2), where $M_0$ denotes the scalar bound on the delayed coefficients. Integrate this and minimize the integrated cost separately for each $i$. The squared norms are traces of forms using $M-N^{*i^+}MN^{i^+}$, so measurability requires no common choice of dilations.

In the ordinary dilation identify $\mathcal X$ with its embedded copy, and write $E_i=E_i^I,\ L_i=I-E_i$. Here $L_i$ is a projection, distinct from the double-index operators $L_{ik}$. We have

<a id="equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2"></a>

$$
\begin{gathered}
\|(T-C)D\|_{\rm sup}\le C'e,\quad \|E V D\|_{\rm sup}\le C'h,\quad \|E(I-C)D\|_{\rm sup}\le C'e, \\
CD-ED=O_\circ(e),\quad VD-LD=O_\circ(e).
\end{gathered}
\tag{35.3.5}
$$

 Indeed apply the power input and $\|R^*D\|\le C'h$. For the first bound use $T-C=T(I-C)-C(I-T)$ and commute the available $N^i$ onto each following factor, using $T_0=I$ at zero. The last two estimates follow by [(35.3.4)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two) for $I$ and the first three bounds.

The following products have the smaller error for $0\le j\le 4p+4$:

<a id="equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3"></a>

$$
C^*D^j V D=O_\circ(h).
\tag{35.3.6}
$$

 For an individual metric write $C_i^* M V_iD=(J_M C_i)^*J_M V_iD$, and split at $E_i^M$. The high part has sup norm $O(h)$ by the short power equation for $N^i V_i D$. The other part has squared $\Sigma$ norm with integral at most $C h^2 d$ by [(35.3.4)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two). Both parts are expressible by the metric and powers of $N$. Integrate against the signed metric representation above, using Cauchy–Schwarz for the second part. This proves [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3), with the ordinary metric alone at zero.

<a id="part-exponential-trace-bound-from-separated-products-separating-two-positive-operators-by-taking-a-power"></a>

#### (iv) Separating two positive operators by taking a power

Work on $\mathcal X$. Set

$$
J=D C D,\quad H=D V D,\quad
   X=JJ^*,\quad Y=HH^*,\quad B=D^4,\qquad Z=B-X-Y .
$$

 Then

<a id="equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking"></a>

$$
\begin{aligned}
 J-J^*,\ H-H^*,\ J+H-D^2 &= O_\circ(e),\\
 X B^j Y &= O_\circ(h)\qquad (0\le j\le p),\\
 Z &= O_\circ(e).
 \end{aligned}
\tag{35.3.7}
$$

 For the first line, [(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2) compares $J,H$ with the selfadjoint compressions $D E D,D L D$, extending $D$ by zero off $\mathcal X$. The middle line uses $J^*B^jH=D C^*D^{4j+2}V D$ and [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3). Finally expand $B$ using $(J+H)(J+H)^*$ up to $O_\circ(e)$. The cross product $JH^*$ differs from $J^*H$ by $O_\circ(e)$, and $J^*H=O_\circ(h)$. The adjoint has the same estimate. This proves the last line without a bound on $[D,C]$ in operator norm.

Consider the selfadjoint family

$$
W=(B-X)^p=(Y+Z)^p .
$$

 We claim

<a id="equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking-2"></a>

$$
[B,W]=O_\circ(h+e^p).
\tag{35.3.8}
$$

 Indeed $X Z^j Y=O_\circ(h)$ for $0\le j\le p$, since on expanding $Z=B-X-Y$ each word between the outside letters contains a consecutive string $X B^r Y$ with $0\le r\le j$. Take the first $Y$ and the last $X$ before it. Now $[B,W]=[X,W]$. In $X(Y+Z)^p$, all words containing a $Y$ contribute $O_\circ(h)$ by the preceding observation applied at that first $Y$. The exceptional term $XZ^p$ is $O_\circ(h+e^p)$ by [(35.3.7)](#equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking) and the family decomposition. Take adjoints for the other product. This argument only uses a fixed finite number of signed metric representations.

<a id="part-exponential-trace-bound-from-separated-products-what-the-power-represents-at-the-bottom-of-the-spectrum"></a>

#### (v) What the power represents at the bottom of the spectrum

Here we only need an estimate tending to zero. For any family $U$ with $\|U\|_{\rm sup}\le1,\ \|U\|_\Sigma\le\sqrt d$, one has

<a id="equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the"></a>

$$
\|[D,C]D U\|_\Sigma\le C(\sqrt h+e)\sqrt d .
\tag{35.3.9}
$$

 Let $J'=D C D-C D^2$. Pair $J'U$ with itself using the second expression

$$
J'=V D^2-D V D-D(T-C)D+(T-C)D^2 .
$$

 The terms with $V$ paired with the original expression cost $O(hd)$ by [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3) with $j=0,1,2$, moving the left powers of $D$ across the pairing. The remaining terms cost $C e\sqrt d\,\|J'U\|_\Sigma$ by [(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2). This gives [(35.3.9)](#equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the).

Write $\epsilon_0=\sqrt h+e$. Since $J^*$ may be replaced by $J$ at error $O_\circ(e)$, and $JH=O_\circ(e)$ by [(35.3.7)](#equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking) and [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3), we obtain

<a id="equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the-2"></a>

$$
X=J D^2+O_\circ(e),\qquad
            \|(X-C B)U\|_\Sigma\le C\epsilon_0\sqrt d
\tag{35.3.10}
$$

 by [(35.3.9)](#equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the) with $D^2 U$. The same comparison can be iterated as follows. Put $G=B-X$. We have

$$
\|(G-VB)U\|_\Sigma\le C\epsilon_0\sqrt d,\qquad
       \|([B,V]D)U\|_\Sigma\le C\epsilon_0\sqrt d .
$$

 For the second inequality use $V=I-C-(T-C)$ and [(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2), [(35.3.9)](#equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the), expanding the commutator of the fourth power. Moreover $\|(V^2-V)D\|_{\rm sup}\le C h$, since $V^2-V=-T(I-T)$ and the short equation applies for $i>0$, with zero at $i=0$. All these estimates apply also to inputs satisfying the family bounds with fixed factors. Inductively $G^jU$ differs from $V B^j U$ by at most $C_j\epsilon_0\sqrt d$ in $\Sigma$ norm for $1\le j\le p$. Indeed replace $G^j$ in $G G^j U$ by $V B^j$, replace the first $G$ by $V B$ on that bounded family, commute $B$ past $V$ on $B^jU$ and reduce $V^2$. Thus by [(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2)

<a id="equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the-3"></a>

$$
\|(W-L B^p)U\|_\Sigma
                              \le C_p\epsilon_0\sqrt d .
\tag{35.3.11}
$$

 This comparison takes place in the ordinary dilation space. In particular it includes the component off $\mathcal X$.

<a id="part-exponential-trace-bound-from-separated-products-spectral-gap-comparison-and-completion"></a>

#### (vi) Spectral gap comparison and completion

Put $P=P_h,\ Q=I_{\mathcal X}-P_{bh}$, $1<b\le2$. On the range of $P$ we have $B\ge a I,\ a=\phi(1)^4>0$, while on the range of $Q$ we have $B\le a_b I,\ a_b=\phi(b^2)^4$. The gap $a-a_b\ge c_0(b-1)$ follows from the strictly negative derivative on $[1,4]$. Hence

$$
\|Q W P U\|_\Sigma
                         \le C\frac{t}{b-1}\sqrt d .
$$

 Indeed expand $QWP$ as the sum of $Q B^j[W,B] B^{-j-1}P$ over $j\ge0$. The remainder goes to zero in sup norm by the ratio $a_b/a$. Applied to $U$, each term has $\Sigma$ norm bounded by $C t\sqrt d\,a_b^j a^{-j-1}$ by [(35.3.8)](#equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking-2). Apply this result and [(35.3.11)](#equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the-3) to $B^{-p}P U$, for which the family bounds hold with factor $a^{-p}$. With $P_{bh}$ extended by zero one gets

<a id="equation-exponential-trace-bound-from-separated-products-of-spectral-gap-comparison-and-completion"></a>

$$
\|(I-P_{bh})L P U\|_\Sigma
                      \le C_p\left(\epsilon_0+\frac{t}{b-1}\right)\sqrt d.
\tag{35.3.12}
$$

 Also for $D_i'=E_i-E_{i^+}$, [(35.3.4)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two)–[(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2) give $\|(D_i' P U_i)_i\|_\Sigma\le C e\sqrt d$. In detail insert $D D^{-1}P$, replace $D$ by $CD$ after applying $D_i'\le E_i$, and use $D_i'\le I-E_{i^+}$ on $CD$.

For $\|S_1\|<1$, use the rank calculation of [Proposition 35.2.8(v)](#part-short-and-long-shifts-in-the-from-the-comparison-to-ranks) with $M_i=P D_i'P,\ K_i=P L_iP$ on the range of $P$, and $U_i=M_i^{1/2}$. These satisfy our family bounds since $\sum M_i=I$ there. The last estimate gives $\sum\operatorname{tr}M_i^2\le C e^2 d$. Telescoping the trace of $K_i^2/2-K_i^3/3$ and applying [(35.3.12)](#equation-exponential-trace-bound-from-separated-products-of-spectral-gap-comparison-and-completion) gives, for $P'=P_{bh}-P$,

$$
\left(\tfrac16-C_p\left(h+e^2+\frac{t^2}{(b-1)^2}\right)\right)d
 \le\sum_i\|D_i'P L_i P'\|_{\rm HS}^2
 \le\sqrt{2d\,\operatorname{rank}P'} .
$$

 The last bound is [(35.2.78)](#equation-short-and-long-shifts-in-the-spectral-from-the-comparison-to-ranks), using the triangular sum $\sum_i D_i'P L_i$. All estimates are valid by finite partial sums. Choose $D_*$ large and then $t_0$ small so at $b=1+D_* t,\ t\le2t_0$ the left coefficient is at least $1/12$ and $b\le2$. Here $e^2\le t^{2/p}$ suffices. This gives [(35.3.2)](#equation-exponential-trace-bound-from-separated-products-of-statement-2) with slack. For arbitrary $S_1$ apply the strict case to $rS_1$ as $r\uparrow1$, at slightly larger $h'>h$ for which the count is eventually $d(h)$ and $t(h',q)<2t_0$. Norm continuity by polynomial approximation and the closed upper threshold give the result on taking the limit and then $h'\downarrow h$, exactly as in [Proposition 35.2.8(v)](#part-short-and-long-shifts-in-the-from-the-comparison-to-ranks).

Finally, for $0<h\le1/2$ with $q(h)>0$, throughout $[h,2h]$ the value of $t$ is bounded by $2^p t(h,q(h))$. When this exceeds $t_0$ we have $xt\ge c_p$ directly. Otherwise the count grows by the fixed factor in [(35.3.2)](#equation-exponential-trace-bound-from-separated-products-of-statement-2) at each step and so there are at most $C x$ steps before doubling the cutoff. The step factor is at most $1+D_*2^p t$, giving $x t\ge c_p$ also in this case. Thus

$$
h x+h^p x^{1+p\gamma}\ge c_p.
$$

 For $p(1-\gamma)\ge1$ this implies $x\ge c'_p/h$ by considering each term separately. Subtract $1+2\log(1/h)$ and adjust constants. Integration of the resulting exponential tail at a smaller exponent proves [(35.3.1)](#equation-exponential-trace-bound-from-separated-products-of-statement).

The linear $h$ in [(35.3.8)](#equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking-2) comes from the high part of $V D$ in [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3). Even if a smaller term were available there, passing from normalized trace to a bound on every singular value would be a separate issue. The argument does not control the spectral weight of the particular vector in the semigroup test [Theorem 11.4.7](semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test).

**Numerical sign checks only.** For [(35.3.3)](#equation-exponential-trace-bound-from-separated-products-of-a-smoothing-multiplier-with-finitely-many), use $s=1+(1+e^{-u})^{-1}$, density $\Im(-u+i\pi)^j/\pi$, Jacobian $(2+2\cosh u)^{-1}$. Sum with mesh $1/64$ including both endpoints on $[-70,70]$, for $v=0,0.2,1,5$ and $1\le j\le6$. The largest absolute discrepancy in double precision was below $3\cdot10^{-14}$. Truncation at 25 had errors near $5\cdot10^{-4}$ at order six. For the second expression for $J'$ in [Proposition 35.3.1(v)](#part-exponential-trace-bound-from-separated-products-what-the-power-represents-at-the-bottom-of-the-spectrum) take NumPy `default_rng(357)`, eight uniform $[0,1)$ values on the diagonal of $D$, then two independent standard normal arrays of size eight square for $T,C$ in that order. The difference in Hilbert–Schmidt norm was below $3\cdot10^{-16}$. These tests check signs and are unnecessary for the estimates.

<a id="proposition-all-exponential-rates-at-the-non-strict-endpoint"></a>

### Proposition 35.3.2. All exponential rates at the non-strict endpoint (conditional)

A second delayed mask improves the high part of the product estimate in [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3). Its cost enters inside a square root with an extra factor of the singular threshold. The original short mask is retained.

<a id="part-all-exponential-rates-at-the-non-hypothesis-and-conclusion"></a>

#### (i) Hypothesis and conclusion

Keep the entire finite commuting-pair setting of [Proposition 35.3.1(i)](#part-exponential-trace-bound-from-separated-products-statement), with fixed $m,\delta$, all parent rows gapped on the closed bidisk and $A=RR^*,\ q(h)=n^{-1}\operatorname{rank}\mathbf1_{[0,h^2]}(A)$. Assume $S_z\le1$ for this class. For each $0<\eta\le1$ fix $K_\eta\ge1$ such that for every such parent and every integer $i\ge1$ there are algebra coefficients

<a id="equation-all-exponential-rates-at-the-non-strict-hypothesis-and-conclusion"></a>

$$
z^i(1-z^i b'_i)=F G'_i,\qquad
       \|b'_i\|_\infty\le1+\eta,\qquad \|G'_i\|_\infty\le K_\eta .
\tag{35.3.13}
$$

 Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with the power estimate of [Theorem 2.8.2](duality-and-the-slice-norm.md#theorem-sharp-control-of-the-second-coefficient) at ratio two. Also fix one power bound of [Proposition 35.3.1(i)](#part-exponential-trace-bound-from-separated-products-statement) with $\gamma=1/8$, available by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) under this hypothesis, or by [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent)–[(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2). This bound is fixed independently of $\eta$.

For $0<h\le1$ set

$$
\alpha(h)=\min\left(1,\inf_{0<\eta\le1}
                                   \sqrt{\eta+hK_\eta}\right).
$$

 Thus $\sqrt h\le\alpha(h)\le1$, and $\alpha(h)\to0$ by first fixing $\eta$, then letting $h\downarrow0$, then decreasing $\eta$. We prove

<a id="equation-all-exponential-rates-at-the-non-strict-hypothesis-and-conclusion-2"></a>

$$
\boxed{\quad q(h)\le C\exp(-c/(h\alpha(h))),\qquad
       \sup_{F,S_1,S_2} n^{-1}\operatorname{tr}\exp(L A^{-1/2})
                          <\infty\quad\text{for every fixed }L>0.\quad}
\tag{35.3.14}
$$

 Here $c,C$ can be chosen independently of the function $\eta\mapsto K_\eta$. The all-rate bounds can depend on it and on $L$. In particular the norm of the minimum-norm right inverse divided by $1+\log n$ tends uniformly to zero as $n\to\infty$. No rate of convergence to $S_z$ is assumed.

<a id="part-all-exponential-rates-at-the-non-a-product-in-every-contraction-metric"></a>

#### (ii) A product in every contraction metric

Keep the notation of [Proposition 35.3.1(ii)](#part-exponential-trace-bound-from-separated-products-a-smoothing-multiplier-with-finitely-many-metric-tests)–[Proposition 35.3.1(iv)](#part-exponential-trace-bound-from-separated-products-separating-two-positive-operators-by-taking-a-power), in particular $N=S_1^*,\ D=\phi(A/h^2),\ B=D^4,\ V=I-T$. Take $p=4$, $q=q(h)>0$ and

$$
x=1+\log(1/(q h^2)),\quad e=h x^{1/8},\quad
  K=\lceil 1/(q h^4)\rceil,\qquad t=h\alpha(h)+e^4 .
$$

 We only need $t\le t_0$ small. The larger value of $K$ still has $1+\log(1+2K)\le C x$. It makes the right side of [(35.3.4)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two) at most $C h^4d$ for the same integrated choice of the long masks $C_i$. In the family decomposition $O_\circ(a)$ use $\|J_1\|_\Sigma\le C h^2\sqrt d$ for the exceptional term throughout this argument. We use $a\ge h^2$. All algebra rules remain valid. In particular [(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2) holds, and [(35.3.6)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-3) for the original $V$ still holds with $O_\circ(h)$.

All metrics $M$ of [Proposition 35.3.1(ii)](#part-exponential-trace-bound-from-separated-products-a-smoothing-multiplier-with-finitely-many-metric-tests) make **both** $N=S_1^*$ and $S_2^*$ commuting contractions. Indeed the proof using $A$ and the infimum formula applies to each coordinate. Therefore for

$$
U_i=N^i b'_i(S_1,S_2)^*\qquad (i>0)
$$

 the operator norm in every $M$ metric is at most $1+\eta$, by the two-contraction functional calculus applied to the conjugate-coefficient functions. Write ${}^\dagger$ for the $M$ adjoint. For any $y$ in that Hilbert space,

<a id="equation-all-exponential-rates-at-the-non-strict-a-product-in-every-contraction-metric"></a>

$$
\|(I-U_i^\dagger)y\|_M^2\le
       (2\eta+\eta^2)\|y\|_M^2+2\Re\langle(I-U_i)y,y\rangle_M .
\tag{35.3.15}
$$

 This follows by expansion. With $y=N^i C_i D v$, $\|v\|\le1$, we have $\|y\|_M\le C$ and

$$
\|(I-U_i)y\|_M
    =\|C_i G'_i(S_1,S_2)^* R^* Dv\|_M
                      \le C K_\eta h .
$$

 The equality uses commutation and [(35.3.13)](#equation-all-exponential-rates-at-the-non-strict-hypothesis-and-conclusion), while the estimate uses the ordinary calculus and norm equivalence. Thus

$$
\|(I-U_i^\dagger)N^i C_i D\|_{\mathcal X\to M}
                         \le C\sqrt{\eta+hK_\eta}.
$$

 When $\alpha(h)<1$, choose one $\eta$ within factor two of the infimum in its definition and use

$$
V_i'=(I-U_i)V_i\ (i>0),\qquad V'_0=0 .
$$

 When $\alpha(h)=1$, just use $V'=V$. In both cases

$$
\|V'\|_{\rm sup}\le C,\quad
       \|(V'-V)D\|_{\rm sup}\le C h,\quad
       \|N^i V_i D\|\le C h .
$$

 The middle estimate uses the delayed factor $N^i$ of $U_i$ and the final estimate, which is the **original** fixed-cost short equation. All three constants are independent of $\eta$.

We obtain for $0\le j\le 4p+4$

<a id="equation-all-exponential-rates-at-the-non-strict-a-product-in-every-contraction-metric-2"></a>

$$
D C^*D^j V' D=O_\circ(h\alpha(h)).
\tag{35.3.16}
$$

 The additional $D$ on the left is important. For a single metric $M$, the high part of $D C_i^* M V'_i D$ pairs $N^i C_i D$ with $N^i V'_i D$ in that metric, by polarization in the dilation. For $\alpha(h)<1,\ i>0$, move $I-U_i$ to the first vector as $I-U_i^\dagger$. The preceding estimates give $C h\alpha(h)$ for the operator norm. At zero this part is zero, and at $\alpha(h)=1$ the original bound suffices. The low part uses [(35.3.4)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two) with the improved exceptional term. Integrate the signed metric representations as in [Proposition 35.3.1(iii)](#part-exponential-trace-bound-from-separated-products-families-delayed-shifts-and-the-two-types-of-errors). In particular, taking a very expensive additional mask does not change the first factor $h$ here.

<a id="part-all-exponential-rates-at-the-non-commutator-and-decay"></a>

#### (iii) Commutator and decay

Use exactly the $J=D C D,\ X=JJ^*,\ W=(B-X)^p$ of [Proposition 35.3.1](#proposition-exponential-trace-bound-from-separated-products-of-smoothed-cuts). Only in the proof of [(35.3.8)](#equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking-2), take $H'=D V'D,\ Y'=H'H'^*,\ Z'=B-X-Y'$. These differ from their original versions in sup norm by $O(h)$, so $Z'=O_\circ(e)$. Now $J^* B^j H'=D C^*D^{4j+2}V'D$ is covered by [(35.3.16)](#equation-all-exponential-rates-at-the-non-strict-a-product-in-every-contraction-metric-2). Therefore the separated products $X B^j Y'$ cost $O_\circ(h\alpha(h))$ for $0\le j\le p$, and the word expansion gives

<a id="equation-all-exponential-rates-at-the-non-strict-commutator-and-decay"></a>

$$
[B,W]=O_\circ(t).
\tag{35.3.17}
$$

 There is no change to $W$ itself. Use the **original** $V$ throughout [Proposition 35.3.1(v)](#part-exponential-trace-bound-from-separated-products-what-the-power-represents-at-the-bottom-of-the-spectrum) for its comparison [(35.3.11)](#equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the-3), which only requires the old linear product bound. The gap comparison and rank calculation of [Proposition 35.3.1(vi)](#part-exponential-trace-bound-from-separated-products-spectral-gap-comparison-and-completion) give

$$
t\le t_0\ \Longrightarrow\
        d((1+D_*t)h)\ge(1+1/288)d(h).
$$

 All constants here are independent of the selected $\eta$ and of $K_\eta$. In the passage to general contractions, $\alpha$ is continuous for $h>0$ since for $u\ge h$, $\alpha(h)\le\alpha(u)\le\sqrt{u/h}\,\alpha(h)$ by taking the infima. In the doubling argument the same inequality controls the step sizes throughout $[h,2h]$. For $h\le1/2$ we obtain

$$
c\le x t=h\alpha(h)x+h^4 x^{3/2}.
$$

 Thus $x\ge c'\min(1/(h\alpha(h)),h^{-8/3})=c'/(h\alpha(h))$, using $\alpha(h)\ge\sqrt h$. Subtraction of $1+2\log(1/h)$ and adjustment for large $h$ give the first part of [(35.3.14)](#equation-all-exponential-rates-at-the-non-strict-hypothesis-and-conclusion-2). The second follows by integrating the tail once $c/\alpha(h)>2L$ for all sufficiently small $h$. At the minimum singular value use $q\ge1/n$ for the asserted little-oh consequence, or take logarithms of the all-rate bound for fixed $L$ before increasing $L$.

For example, the further assumption $K_\eta\le C_0\eta^{-a}$, $a\ge0$, would yield $\alpha(h)\le C_1 h^{1/(2a+2)}$ by taking $\eta=h^{1/(a+1)}$. No such polynomial bound is proved. Even all fixed exponential rates allow a single exceptional direction as dimension increases. Removing the dimension loss and proving the non-strict hypothesis remain separate questions.

<a id="proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent"></a>

### Proposition 35.3.3. A localized rank estimate at the reciprocal power-transfer exponent (conditional)

We use the metric calculation of [Proposition 35.3.1](#proposition-exponential-trace-bound-from-separated-products-of-smoothed-cuts) and the idea from [Proposition 35.3.2](#proposition-all-exponential-rates-at-the-non-strict-endpoint) of changing just one factor in its separated products. The new corrections act on finite Hilbert spaces. They need not be algebra multipliers. The rank used to choose the long shifts is a local spectral count.

<a id="part-a-localized-rank-estimate-at-the-setting-and-results"></a>

#### (i) Setting and results

Fix row length $m\ge1$ and $0<\delta<1$. Take all $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le|F|\le1$ throughout the **closed bidisk**, with Euclidean norms, and all commuting contractions $S_1,S_2$ on a Hilbert space $\mathcal X$ of finite dimension $n>0$. Write

$$
R=F(S_1,S_2),\qquad A=RR^*,\qquad P_h=\mathbf1_{[0,h^2]}(A),
 \qquad d(h)=\operatorname{rank}P_h .
$$

 We have $0<A\le I$ by individual algebra inversion and the two-contraction matrix calculus of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts).

Fix any available $\gamma>0$ and constants $M,M_1\ge1$ in the following power estimate for all these parents and all integers $v>u\ge0$:

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results"></a>

$$
z^u=F G+z^v b,\qquad \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le M_1(1+\log(1+v/(u+1)))^\gamma .
\tag{35.3.18}
$$

 Use algebra coefficients. See [Lemma 35.2.5(i)](#part-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies) for the unconditional availability of some $\gamma<1$ and [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) for every $\gamma>1-(2/\pi)\arcsin(1/S_z)$ when $S_z\ge1$. For $S_z<1$ uniform inversion already supplies [(35.3.18)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) with any positive exponent.

We claim that for constants $L>2,\ c,C>0$ depending only on these fixed data,

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-2"></a>

$$
\boxed{\displaystyle d(h)\le C\exp(-c h^{-1/\gamma})\,d(Lh)
                  \qquad(0<h\le1).}
\tag{35.3.19}
$$

 In particular, decreasing $c$ if necessary,

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-3"></a>

$$
\boxed{\displaystyle
  \frac1n\operatorname{tr}\exp(c A^{-1/(2\gamma)})\le C,\qquad
  \|A^{-1/2}\|\le C (1+\log n)^\gamma .}
\tag{35.3.20}
$$

 Under $S_z\le1$ this gives every fixed power of the reciprocal singular value in an exponential trace, each with its own constants. The estimate still permits a single small singular value in large dimension.

We first work with $\|S_1\|<1$. Fix $\sigma>1/\gamma$. For sufficiently small $h>0$ with $d=d(h)>0$, and $H\ge h$, put

$$
p=\lceil(\sigma+2)\log(1/h)\rceil,\quad
       K=\lceil e^{p^2}d(H)/d\rceil,\qquad
       \epsilon=h(1+\log(1+2K))^\gamma+h/H .
$$

 For a fixed $\epsilon_*>0$ small enough, we will prove

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-4"></a>

$$
\epsilon\le\epsilon_*
        \quad\Longrightarrow\quad
        d((1+h^\sigma)h)\ge(1+1/288)d .
\tag{35.3.21}
$$

 The smallness threshold on $h$ and $\epsilon_*$ are uniform in $H$, the row and the operators. All constants below may depend on the fixed data and on $\sigma$.

<a id="part-a-localized-rank-estimate-at-the-delays-with-a-local-input-space"></a>

#### (ii) Delays with a local input space

Set $N=S_1^*$ and

$$
\phi(v)=\int_1^2(v+s)^{-1}\,ds,\qquad D=\phi(A/h^2),\quad
 B=D^4,\qquad a=\phi(1)^4>0 .
$$

 Thus $\|D\|\le1,\ \|R^*D\|\le C h$. Use the metrics $\mathcal M=I$ and $\mathcal M_s=I+A(A+s h^2 I)^{-1}$ for $1\le s\le2$. Each lies between $I$ and $2I$ and makes $N$ contractive by $N^*AN\le A$ and the infimum formula in [Proposition 35.2.8(ii)](#part-short-and-long-shifts-in-the-three-metrics-and-two-shifts). There are isometric dilations with embeddings $J_{\mathcal M}$ and nested tail projections $E_l^{\mathcal M}$ as there. In particular

$$
(J_{\mathcal M})^* E_l^{\mathcal M} J_{\mathcal M}
                =N^{*l}\mathcal M N^l .
$$

 Identify $\mathcal X$ with its copy for the ordinary metric and drop the metric label in that dilation.

Here is the quantitative issue for the growing order of metric tests. By [(35.3.3)](#equation-exponential-trace-bound-from-separated-products-of-a-smoothing-multiplier-with-finitely-many), $D^j$, $1\le j\le m_0$, is an integral of the metrics with signed coefficients. The jump formula is

$$
\phi(v)^j=\int_1^2\frac{w_j(s)}{v+s}\,ds,\qquad
 w_j(s)=\pi^{-1}\Im\left(\log\frac{2-s}{s-1}+i\pi\right)^j .
$$

 The formula follows by taking the jump of the analytic continuation across the slit $[-2,-1]$, with vanishing endpoint circles as in [Proposition 35.3.1](#proposition-exponential-trace-bound-from-separated-products-of-smoothed-cuts). The absolute integral of $w_j$ is at most $(C j)^j$, by $\int_0^1|\log t|^j\,dt=j!$. Use

$$
\omega=\delta_I+\left(1+\sum_{j=1}^{m_0}|w_j(s)|\right)ds .
$$

 Since $(A/h^2+sI)^{-1}=(2I-\mathcal M_s)/s$, the mass of $\omega$ and the densities in absolute value for $I,D,\ldots,D^{m_0}$ against $\omega$ are at most $\exp(C m_0\log(2+m_0))$. We take $m_0=4p+2+m_1$, with $m_1$ a fixed integer chosen later. Throughout, factors $\exp(O_{m_1}(p\log(2+p)))$ are harmless against $e^{-p^2/2}$. We only use that allowance for errors already carrying the latter factor.

Use $i\in\mathcal I=\{0,1,2,4,8,\ldots\}$, $l_i=\max(1,i),\ i^+=\max(1,2i)$. For $1\le k\le2K$, take coefficients at $u=i,\ v=i+k l_i$ in [(35.3.18)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) and use hats for adjoints of the evaluated coefficients. Thus

$$
N^i(I-N^{k l_i}\widehat b_{ik})=\widehat G_{ik}R^* .
$$

 Write $T_i=N^i\widehat b_{i1}$ for $i>0,\ T_0=I,\ V_i=I-T_i$, with $\|N^i V_i D\|\le C h$. Introduce

$$
C_{ik}=N^{k l_i}P_H\widehat b_{ik} .
$$

 The unindexed $C$ denotes the family $(C_i)_i$ in operator products and a positive constant in bounds. For every fixed positive integer $J_0$, choose $K\le k_i\le2K,\ C_i=C_{i k_i}$ so that

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space"></a>

$$
\int\sum_i
  \|(I-E_{2^{J_0}l_i}^{\mathcal M})J_{\mathcal M} C_i\|_{\rm HS}^2
              \,d\omega(\mathcal M)
       \le C_{J_0} M^2\|\omega\|\, d(H)/K .
\tag{35.3.22}
$$

 Indeed for fixed metric the squared cost with $C_{ik}$ is at most $M^2$ times

$$
\|(E_{k l_i}^{\mathcal M}-E_{(k+2^{J_0})l_i}^{\mathcal M})
                           J_{\mathcal M}P_H\|_{\rm HS}^2
$$

 by the shift identity of [(35.2.71)](#equation-short-and-long-shifts-in-the-spectral-three-metrics-and-two-shifts-2). For $K\ge2^{J_0}$, positive slots in those intervals admit at most three positive dyadic choices of $i$, and $i=0$ adds one. Each permits at most $2^{J_0}$ choices of $k$. Sum and use $\|J_{\mathcal M}P_H\|_{\rm HS}^2\le2d(H)$, then integrate and minimize over $k$ at each index. Measurability follows from the displayed compression formula for the projections. This proves [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space).

For a family of operators write $\|U\|_\Sigma^2=\sum_i\|U_i\|_{\rm HS}^2,\ \|U\|_{\rm sup}=\sup_i\|U_i\|$. In what follows, call a family negligible if its $\Sigma$ norm is at most

$$
\sqrt d\exp(-p^2/2+O(p\log(2+p))) .
$$

 The implicit constant can depend on any fixed polynomial or integer in the construction. This bound persists under sums of at most exponential length in $p$, products with $O(p)$ uniformly bounded factors, or integration with the above densities when the input bound holds in the integrated second norm. These statements follow from the triangle inequality, the ideal property of the Hilbert–Schmidt norm and Cauchy–Schwarz. We say that a family has size $u$ up to negligible error if it is a sum of a family of sup norm at most $u$ and a negligible one.

For the cut without $P_H$ we have the sup estimates of [(35.3.5)](#equation-exponential-trace-bound-from-separated-products-of-families-delayed-shifts-and-the-two-2) with error $O(h(1+\log(1+2K))^\gamma)$. Inserting $P_H$ costs at most $C h/H$ on input $D$ since

$$
\|(I-P_H)\widehat b_{ik} D\|
       \le H^{-1}\|R^*\widehat b_{ik} D\|
       \le C h/H .
$$

 The last step uses commutation with every component of $R^*$ before the insertion. In particular for $L_i=I-E_i$, in the ordinary dilation,

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2"></a>

$$
\begin{aligned}
   \|(T-C)D\|_{\rm sup}+\|E(I-C)D\|_{\rm sup}&\le C\epsilon ,\\
   CD-ED,\quad VD-LD&\text{ have size } C\epsilon
                   \text{ up to negligible error}.
 \end{aligned}
\tag{35.3.23}
$$

 Indeed use [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) on the low part of $C$, and $E_i$ is measured by $N^i$. To check the first bound directly before insertion, for $C_i^0=N^{k_i l_i}\widehat b_{ik_i}$ use $T_i-C_i^0=T_i(I-C_i^0)-C_i^0(I-T_i)$. At $i>0$ both left factors supply a commuting $N^i$, and at zero $T_0=I$. No commutation of $C_i$ is asserted.

A second consequence of [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) will be used repeatedly. Given integers $0\le u_i\le v_i\le 2^{J_0}l_i$ and any uniformly bounded family $Z_i$, we may replace

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3"></a>

$$
(N^{u_i}C_i)^* D^j Z_i
          \quad\text{by}\quad
      (N^{v_i}C_i)^* D^j N^{v_i-u_i} Z_i
\tag{35.3.24}
$$

 up to negligible error, for $0\le j\le m_0$. For a single metric in place of $D^j$ the difference is

$$
(J_{\mathcal M}C_i)^*(E_{u_i}^{\mathcal M}-E_{v_i}^{\mathcal M})
                              V_{\mathcal M}^{u_i}J_{\mathcal M} Z_i .
$$

 This follows from $V_{\mathcal M}^{*u}J_{\mathcal M}=J_{\mathcal M}N^u$ and $V_{\mathcal M}^u(I-E_{v-u}^{\mathcal M})V_{\mathcal M}^{*u}=E_u^{\mathcal M}-E_v^{\mathcal M}$, where $V_{\mathcal M}$ denotes that isometry. Hence [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) controls its integrated squared $\Sigma$ norm. Integrate the signed representation, keeping the two principal terms together for each power. In particular $C^* D^j V D$ has size $C h$ up to negligible error, by $u_i=0,\ v_i=i,\ \|N^i V_i D\|\le C h$. The constant here is independent of $j$, since the principal term uses $D^j$ itself.

<a id="part-a-localized-rank-estimate-at-the-correcting-the-short-side-after-each-shift"></a>

#### (iii) Correcting the short side after each shift

Let $r\ge1$ be a fixed integer, as large as needed later, and use $J_0=2r$. Write $P_0'=P_{\sqrt h},\ Q_0'=I-P_0'$. At each positive $i$ put $a_l=2^l i$ and recursively set

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each"></a>

$$
\begin{aligned}
  g_0 &= N^i V_i D,\\
  g_{l+1}&=N^{a_l}(I-T_{a_l})P_0'g_l
         =\widehat G_{a_l,1} R^* P_0' g_l\qquad(0\le l<J_0),\\
  U'_i &= V_i D-\sum_{l=0}^{J_0-1}\widehat b_{a_l,1} P_0' g_l .
 \end{aligned}
\tag{35.3.25}
$$

 Set $U'_0=0$. At each positive index the norm of $g_l$ is at most $C h(C\sqrt h)^l$, since the short lifts cost a fixed constant and $\|R^*P_0'\|\le\sqrt h$. In particular $\|U'-VD\|_{\rm sup}\le C h$ with constant independent of $r$ for sufficiently small $h$.

Choose any $\eta>0$ fixed. There is a fixed real polynomial $f$ of degree $m_1$, with $0\le f(t)\le1$ on $[0,1]$, vanishing to order at least $r$ at zero, and

$$
\sup_{0\le t\le1} t(1-f(t))\le\eta .
$$

 For example take $f(t)=(1-(1-t)^b)^r$, since $t(1-f(t))\le rt(1-t)^b\le r/(b+1)$. Fix such a positive integer $b$. We have

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2"></a>

$$
\boxed{\displaystyle
     C^* D^j f(D) U'
       \text{ has size } C_{r,\eta} h^{r+1}
       \text{ up to negligible error},\quad 0\le j\le4p+2 .}
\tag{35.3.26}
$$

 In particular the constant multiplying $h^{r+1}$ does not grow with $p$.

To see this, write $M'=D^j f(D)$. Formula [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) applies by linearity. At $i>0$, shift the original term with $V_iD$ forward by $i$, obtaining $(N^i C_i)^*M' g_0$. Shift the $l$-th correction forward by $a_l$, obtaining $(N^{a_l} C_i)^*M' T_{a_l}P_0'g_l$, before the minus sign. Pairing with the current term gives

$$
(N^{a_l} C_i)^*M'\big(Q_0'g_l+(I-T_{a_l})P_0'g_l\big).
$$

 Leave the first summand in place and shift the second from $a_l$ to $2a_l$ by [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3). This gives the next term $(N^{a_{l+1}} C_i)^*M'g_{l+1}$. Thus the sum up to negligible error is exactly

$$
\sum_{l=0}^{J_0-1}(N^{a_l} C_i)^* M' Q_0'g_l
                 +(N^{a_{J_0}} C_i)^*M' g_{J_0}.
$$

 All shifts are within the range in [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space). On $Q_0'$ the norm of $D$ is at most $h$, by its defining integral. Therefore $\|M'Q_0'\|\le b^r h^r$, uniformly in $j$. The last $g_{J_0}$ costs $O_r(h^{1+r})$. This proves [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2), also at zero where the product vanishes. The signed integrals in [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) have already been taken before using the spectral smallness of $M' Q_0'$.

<a id="part-a-localized-rank-estimate-at-the-a-spectral-projection-in-place-of-the-power"></a>

#### (iv) A spectral projection in place of the power

On $\mathcal X$ introduce the families

$$
J=D C D,\quad U=D V D,\quad U''=D f(D) U',\quad
   X=JJ^*,\quad Y=U''U''^*,\quad G=B-X,\quad Z=G-Y .
$$

 All are uniformly bounded in sup norm with bounds independent of $r,\eta,p$ for sufficiently small $h$, and $\|U''-U\|_{\rm sup}\le C(\eta+h)$. From [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2), $J-J^*, U-U^*, J+U-D^2$ have size $C\epsilon$ up to negligible error. Here compress the ordinary dilation projections between copies of $D$ for the adjoint comparisons. We have $J^* U=D C^* D^2 V D$ of size $C h$ by [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3), up to negligible error. Thus expanding $(J+U)(J+U)^*$ as in [(35.3.7)](#equation-exponential-trace-bound-from-separated-products-of-separating-two-positive-operators-by-taking) gives

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of"></a>

$$
\begin{aligned}
     Z&\text{ has size } C(\epsilon+\eta)
                                  \text{ up to negligible error},\\
     X B^j Y&\text{ has size } C_{r,\eta} h^{r+1}
               \text{ up to negligible error}\qquad(0\le j\le p).
 \end{aligned}
\tag{35.3.27}
$$

 The second estimate uses $J^*B^j U''=D C^* D^{4j+2} f(D) U'$ and [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2). Choose $\eta$ and the initial bound $\epsilon_*$ so that $Z=Z_0+Z_1$ with $\|Z_0\|_{\rm sup}\le a/(2e_{\rm nat})$, $Z_1$ negligible, where $e_{\rm nat}$ is the base of natural logarithms.

Define the orthogonal projection $W_i=\mathbf1_{[a/2,\infty)}(G_i)$ at each index. We claim

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of-2"></a>

$$
[B,W]\text{ has size } C h^{\sigma+2}
                                     \text{ up to negligible error}.
\tag{35.3.28}
$$

 Indeed telescoping gives

$$
X G^p=X Z^p+\sum_{l=0}^{p-1} X G^l Y Z^{p-1-l}.
$$

 Replacing $Z^p$ with $Z_0^p$ costs a negligible error by telescoping with the one factor $Z_1$. In $X(B-X)^lY$ every word contains $X B^j Y$, using the last $X$ before $Y$. The exponential number of words and the other uniformly bounded factors cost at most $C_0^p$ for a constant $C_0$ independent of $r,\eta,p$. Multiply on the right by $G^{-p}W$ understood as zero off $W$, of norm at most $(2/a)^p$. Consequently $XW$ has size at most

$$
C e^{-p}+ C_{r,\eta}(2C_0/a)^p h^{r+1}
$$

 up to negligible error. Take the fixed integer $r$ so large that $r+1>(\sigma+2)(1+\log(2C_0/a))$, enlarging $C_0$ to at least one. Both terms are $O(h^{\sigma+2})$. Since $W$ commutes with $G$, $[B,W]=[X,W]$, and taking adjoints finishes [(35.3.28)](#equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of-2). Only after $r,\eta$ are fixed do we need $h$ sufficiently small to absorb the negligible errors, including those from [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space). In particular $\epsilon_*$ in this argument can still be decreased.

<a id="part-a-localized-rank-estimate-at-the-identifying-the-projection-on-low-inputs"></a>

#### (v) Identifying the projection on low inputs

Call a family $Y_0$ of inputs normalized if $\|Y_0\|_{\rm sup}\le1,\ \|Y_0\|_\Sigma\le\sqrt d$. In this section write $J_1\approx J_2$ if

$$
\|(J_1-J_2)Y_0\|_\Sigma\le C(\sqrt h+\epsilon)\sqrt d
$$

 for all normalized inputs. This comparison is preserved by multiplication on either side by uniformly bounded families. Negligible errors on such inputs fit inside the right side for small $h$. Use the **original** $V$ in this section.

We record the calculation giving

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs"></a>

$$
[D,C]D\approx0,\qquad X\approx CB,\quad
   G\approx VB,\qquad [B,V]D\approx0 .
\tag{35.3.29}
$$

 For the first one, pair $(D C D-C D^2)Y_0$ with itself using the alternative expression for the first factor

$$
V D^2-D V D-D(T-C)D+(T-C)D^2 .
$$

 Terms with $V$ cost $O(h d)$ by the consequence of [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) for $C^*D^j V D,\ j=0,1,2$, moving the left factors of $D$ across the pairing as in [(35.3.9)](#equation-exponential-trace-bound-from-separated-products-of-what-the-power-represents-at-the). The remaining terms cost $C\epsilon\sqrt d$ times the norm being estimated, by [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2). This gives the first comparison. Next $X\approx J D^2$ since $J^*\approx J,\ J+U\approx D^2,\ JU\approx J^*U\approx0$. Use the first comparison to obtain $J D^2\approx CB$. This gives the third comparison using [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2), and the last follows by expanding $[D^4,C]$ and using $V=I-C-(T-C)$. None of these arguments commute the inserted projection with $N$.

Set $P=P_h$. Since $D$ is bounded below on $P$, [(35.3.29)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs) gives $[B,V]P\approx0$. Also $(V^2-V)P\approx0$ by the short equation and $T_i=N^i\widehat b_{i1}$ at $i>0$, with zero defect at $i=0$. Therefore

$$
(GV-VB)P\approx0,\qquad G(I-V)P\approx0 .
$$

 Indeed $GV P\approx V B V P\approx V^2 B P\approx V B P$. Now $B\ge a$ on $P$ while $G\le a/2$ on $I-W$. Thus $(I-W)VP\approx0$, by applying the preceding comparison in the formula

$$
(I-W) V P=-\int_0^\infty
    e^{tG}(I-W)(GV-VB)P\,e^{-tB}P\,dt .
$$

 This follows by differentiating $e^{tG}(I-W)V P e^{-tB}P$. At each $t$ the two spectral factors are bounded by $e^{at/2}$ and $e^{-at}$, so testing on normalized families and integrating costs at most $2/a$. On $W$ use the bounded inverse of $G$ to get $W(I-V)P\approx0$. We conclude, using [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2) on $D^{-1}P$, that in the ordinary dilation

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs-2"></a>

$$
W P\approx V P\approx L_i P .
\tag{35.3.30}
$$

 Here $L_i P$ denotes the family over $i$, with no omission of components off $\mathcal X$. The constants in this comparison are independent of the growing $p$.

<a id="part-a-localized-rank-estimate-at-the-rank-growth-and-localization"></a>

#### (vi) Rank growth and localization

Take $b=1+h^\sigma$ and $Q=I_{\mathcal X}-P_{bh}$. On $Q$, $B\le\phi(b^2)^4\le a-c_0 h^\sigma$ for a fixed $c_0>0$, by differentiating on $[1,4]$. As in the previous separation integral, apply [(35.3.28)](#equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of-2) between $Q$ and $P$ to get

$$
\|Q W P Y_0\|_\Sigma\le C h^2\sqrt d
$$

 for every normalized $Y_0$. Explicitly integrate $e^{tB}Q[W,B]P e^{-tB}P$ from zero to infinity, using the factor $e^{-c_0 t h^\sigma}$. It follows from [(35.3.30)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs-2) that

<a id="equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization"></a>

$$
\|((I-P_{bh}) L_i P Y_{0,i})_i\|_\Sigma
                \le C(\sqrt h+\epsilon)\sqrt d .
\tag{35.3.31}
$$

 Extend $P_{bh}$ by zero outside $\mathcal X$. Also for $D_i'=E_i-E_{i^+}$, [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space)–[(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2) show

$$
\|(D_i' P Y_{0,i})_i\|_\Sigma\le C\epsilon\sqrt d .
$$

 Indeed insert $D D^{-1}P$. Use $D_i'\le E_i$ on $(I-C_i)D$ and $D_i'\le I-E_{i^+}$ on $C_iD$.

For completeness, use the trace argument of [Proposition 35.2.8(v)](#part-short-and-long-shifts-in-the-from-the-comparison-to-ranks) on $P\mathcal X$ with $M_i=P D_i'P,\ K_i=P L_iP$. By the strictness of $S_1$, $K_0=0,\ K_{i^+}=K_i+M_i,\ \sum_i M_i=I_{P\mathcal X}$. Thus $Y_{0,i}=M_i^{1/2}$ is normalized and $\sum_i\operatorname{tr} M_i^2\le C\epsilon^2 d$. Telescope the traces of $g(K_i)=K_i^2/2-K_i^3/3$. By expansion and cyclicity, the error from replacing a difference by $\operatorname{tr}((K_i-K_i^2)M_i)$ is at most $3\operatorname{tr} M_i^2$. Use $K_i-K_i^2=P L_i(I-P)L_iP$, $P'=P_{bh}-P$, and [(35.3.31)](#equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization). This gives

$$
\left(\tfrac16-C(h+\epsilon^2)\right)d
          \le\sum_i\|D_i'P L_iP'\|_{\rm HS}^2
          \le\sqrt{2d\,\operatorname{rank}P'} .
$$

 For the last inequality on a finite initial segment take $T=\sum_i D_i'P L_i$. Then $\|T\|_{\rm HS}^2\le d$ by orthogonality, and for $i\le j$ the $i,j$ block of $TT^*$ equals that of $TP$ by $L_iL_j=L_i$. Hence $\|TT^*\|_{\rm HS}^2\le2d$. Apply trace Cauchy–Schwarz to $T^*T$ and $P'$, then take increasing segments. Choosing $\epsilon_*$ and the threshold on $h$ small enough makes the left coefficient at least $1/12$, proving [(35.3.21)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-4).

Choose a fixed $L>4$ large enough that $2/L\le\epsilon_*/2$. If $h$ is sufficiently small and

$$
d(h)>0,\qquad \log(d(Lh)/d(h))< c h^{-1/\gamma},
$$

 then at every threshold $u\in[h,2h]$ take $H=Lh$ unchanged, recomputing $p,K,\epsilon$ with $u$ in place of $h$. Uniformly on that interval,

$$
\epsilon\le
         2h\left(C_\sigma(1+\log^2(1/h))+c h^{-1/\gamma}\right)^\gamma
                +2/L\le\epsilon_* ,
$$

 first choosing $c>0$ sufficiently small, then $h$ small. Thus [(35.3.21)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-4) applies at every successive cutoff until it reaches or passes $2h$. Each step multiplies the threshold by at most $1+(2h)^\sigma$, so at least $(\log 2)(2h)^{-\sigma}$ steps are needed. They are finite and the last threshold is below $4h$. This forces $\log(d(Lh)/d(h))\ge c' h^{-\sigma}$, a contradiction since $\sigma>1/\gamma$. Adjusting the constant for larger $h$ proves [(35.3.19)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-2) for strict first contractions.

For general $S_1$ replace it by $t S_1$, $0<t<1$, and pass to $t\uparrow1$. Row convergence follows from polynomial approximation and the matrix calculus. At every sufficiently close $h'>h$ the approximating count at $h'$ is eventually $d(h)$, by finite spectral continuity. At $Lh'$ the limsup of the counts is at most the count of the limiting matrix at that closed threshold. Let $h'\downarrow h$ to obtain [(35.3.19)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-2) for small $h$, and enlarge the constant for the remaining range. Finally divide by $n$ and use $d(Lh)\le n$, integrate the exponential tail at a smaller rate, and use $d(h)\ge1$ at the minimum. This proves [(35.3.20)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-3).

<a id="part-a-localized-rank-estimate-at-the-checks-and-limitation"></a>

#### (vii) Checks and limitation

**Numerical identity check only.** In [(35.3.25)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each) and the expansion in the proof of [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2), take $i=1,\ J_0=5$, dimension eight, $P_0'=\operatorname{diag}(0,1,0,1,0,1,0,1)$. With NumPy `default_rng(359)`, use eight independent uniforms on $[0,1)$ for phases divided by $2\pi$ of the diagonal unitary $N$, then eight more for the diagonal of $D$. In order take $C_i,V_i,\widehat b_{a_l,1}$ for $0\le l<5$ as complex matrices with a fresh real standard normal array followed by an imaginary one, both divided by six. Form $T_{a_l}=N^{a_l}\widehat b_{a_l,1}$ and use the first expression for $g_{l+1}$. With $M'=D^j,\ 0\le j\le12$, the maximum Hilbert–Schmidt discrepancy of $C_i^* M'U'_i$ from the expanded sum was below $2\cdot10^{-15}$. Here [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) is exact because of simultaneous diagonalization of $N,D$. These matrices test signs and shift indices only. They are not constructed from corona data.

The projection $P_H$ in [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) acts **before** the long shift and **after** the coefficient on its input. Moving it across the shift would require a commutation that need not hold. The corrected family $U'$ in [(35.3.25)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each) is used only in $Y$ for the mixed products. Using it as a commuting scalar multiplier in the short power equation would be unjustified. The remainders in [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) are controlled by [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) with an order growing like $\log(1/h)$, while the number of corrective shifts $2r$ stays fixed. The large metric densities never multiply the principal $h^{r+1}$ error. The orthogonal projection $W$ avoids a factor $a^{-p}$ in [(35.3.30)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs-2), where even a small fixed error must remain small.

For comparison, [(35.2.44)](#equation-quantitative-cuts-and-stretched-exponential-traces-large-changes-across-one-dyadic-interval) has the reciprocal power-transfer exponent for a prescribed fixed loss in one dyadic interval. Here no such loss is assumed. The local rank comparison is still compatible with very large invariant closures of small spectral subspaces, as in the issue raised by [Proposition 35.2.4](#proposition-amplification-at-the-least-singular-value). It gives no dimension-free estimate at one prescribed vector. A further test is whether at some intermediate threshold a low spectral direction of large wandering projection forces a smaller choice of input space in [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) than $P_H\mathcal X$, with the same uniform bound on the discarded part in [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2). This step and the full corona bound remain open.

<a id="proposition-weighted-singular-counts-and-one-hankel-orbit"></a>

### Proposition 35.3.4. Weighted singular counts and one Hankel orbit

The local comparison in [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) gives dimension-free inequalities in every fixed Schatten norm, with an admissibility condition on the weight. A comparison at two singular levels applies to the actual moment matrix generated by a single bad vector. We give the simultaneous version on the wandering space of [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test) and a separate necessary condition on norming laws. The estimates keep a dependence on the size of the orbit.

<a id="part-weighted-singular-counts-and-one-hankel-two-weighted-comparisons"></a>

#### (i) Two weighted comparisons

Let $m\ge1,\ 0<\delta<1$ be fixed. Use every row $F\in A(\mathbb D^2)^{1\times m}$ with Euclidean norm between $\delta$ and one on the **closed bidisk**. Take commuting contractions $S_1,S_2$ on a separable Hilbert space $X$, including finite spaces, and put

$$
N_i=S_i^*,\qquad R=F(S_1,S_2),\qquad A=RR^*.
$$

 Then $0<A\le I$ with bounded inverse for each individual row by algebra inversion and the contractive matrix calculus. For infinite spaces the proof in [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) works by adjoining a spare infinite-dimensional summand to the defect space $E$ before extending the isometry to a unitary. Embed each defect pair by a zero on that summand and let $J$ still project onto the first copy of $X$. Both complements then have countably infinite dimension. The product and dilation calculations are unchanged.

Fix $\gamma>0$ and uniform constants in [(35.3.18)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results), the estimate

$$
z^u=FG+z^v b,\qquad \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le M_1(1+\log(1+v/(u+1)))^\gamma
 \qquad(v>u\ge0)
$$

 for integers and algebra coefficients. Some $\gamma<1$ is available unconditionally. For $S_z\ge1$, [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) gives every $\gamma>1-(2/\pi)\arcsin(1/S_z)$. For $S_z<1$ algebra inversion is already uniform. Constants below may depend on these fixed data, including the chosen exponent.

For a bounded operator $T$ between Hilbert spaces write $n_T(t)=\operatorname{rank}\mathbf1_{[t,\infty)}(|T|)$, $t>0$, allowing infinity. Let $H:\mathcal Y\to X$ be bounded, $D=HH^*$. There are constants $L>1,\ c,C>0$ such that for every $t,\lambda>0$,

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons"></a>

$$
\boxed{\displaystyle
 n_U(t)\le n_V(\lambda)
           + C\exp[-c(t/\lambda)^{1/\gamma}]\, n_U(t/L) .}
\tag{35.3.32}
$$

 Here the choices, with the condition required for both $i=1,2$, are

$$
\begin{array}{c|c|c|c}
 &\text{condition}&U&V\\ \hline
 \text{adjoint}&N_iD N_i^*\le D&H&R^*H\\
 \text{forward}&S_iD S_i^*\le D&A^{-1/2}H&H .
\end{array}
$$

 For example the condition holds if $H$ intertwines a pair of contractions into the indicated pair. The two comparisons give, for $1\le p<\infty$,

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-2"></a>

$$
\boxed{\displaystyle
     \|U\|_{\mathcal S_p}\le C p^\gamma \|V\|_{\mathcal S_p}.}
\tag{35.3.33}
$$

 The same bound holds for $\sup_{t>0} t n_U(t)^{1/p}$ in terms of the corresponding expression for $V$. In particular for every positive trace-class $D$ with the respective condition,

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-3"></a>

$$
\operatorname{tr} D\le C\operatorname{tr}(A D)
       \quad\text{or}\quad
 \operatorname{tr}(A^{-1}D)\le C\operatorname{tr} D .
\tag{35.3.34}
$$

 The $p$-th powers in [(35.3.33)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-2) concern products of operators. For example the forward estimate bounds the trace of $(H^* A^{-1}H)^{p/2}$. Replacing this by $\operatorname{tr}(H^* A^{-p/2}H)$ would require a new argument.

<a id="part-weighted-singular-counts-and-one-hankel-an-enlargement-of-the-row-square"></a>

#### (ii) An enlargement of the row square

Use $L_0,c_0,C_0$ in [(35.3.19)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-2). We need the following version. Let $B\ge0$ be bounded and $N_i^* B N_i\le B$ for $i=1,2$. Set $\Lambda=A+B$ and

$$
d_\Lambda(h)=\operatorname{rank}\mathbf1_{[0,h^2]}(\Lambda).
$$

 Then

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square"></a>

$$
d_\Lambda(h)\le C_0 e^{-c_0 h^{-1/\gamma}}d_\Lambda(L_0 h)
                                                  \qquad(0<h\le1).
\tag{35.3.35}
$$

 We explain the extension of [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) in detail, since neither the norm of $B$ nor the dimension can enter these constants.

First suppose $\|S_1\|<1$ and $d_\Lambda(L_0 h)<\infty$. For each scalar $b$ in the bidisk algebra write $\widehat b=b(S_1,S_2)^*$. The quotient of $X$ by the null space of $B$, completed for the norm $\|B^{1/2}x\|$, carries the commuting contractions induced by $N_i$. Apply the calculus to the polynomial with conjugated coefficients and pass to the uniform limit, using continuity of the map from the original space to this completion. This gives

$$
\widehat b^* B\widehat b\le\|b\|_\infty^2 B,\qquad
 \widehat b^*\Lambda\widehat b\le\|b\|_\infty^2\Lambda .
$$

 The second uses $R^*\widehat b=\widehat b^{\oplus m}R^*$. In particular $N_1$ is contractive for $\Lambda$.

Use $\Lambda$ in place of the spectral matrix in [Proposition 35.3.3(ii)](#part-a-localized-rank-estimate-at-the-delays-with-a-local-input-space)–[Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization). The analytic equations, their evaluation at $S_1,S_2$, and the factor $R^*$ in each of them stay unchanged. Here are the required checks, writing $D_0=\phi(\Lambda/h^2)$ for the operator called $D$ there and $P_s=\mathbf1_{[0,s^2]}(\Lambda)$.

- The metrics $I+\Lambda(\Lambda+s h^2 I)^{-1}$ for $1\le s\le2$ are between $I$ and $2I$. Contractivity follows from the infimum formula in [Proposition 35.2.8(ii)](#part-short-and-long-shifts-in-the-three-metrics-and-two-shifts) for the sum of the ordinary squared norm and the scaled $\Lambda$-form. The signed integral for $D_0^j$ applies on the entire positive half-line. It has exactly the same bounds.

- We have $\|R^*D_0\|\le\|\Lambda^{1/2}D_0\|\le C h$, $\|R^*P_{\sqrt h}\|\le\sqrt h$. At the insertion in [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2), for cutoff $H_0$, use

  $$
  \|(I-P_{H_0})\widehat b D_0\|
       \le H_0^{-1}\|\Lambda^{1/2}\widehat b D_0\|
       \le C\|b\|_\infty h/H_0 .
  $$

   These are the estimates required for the long coefficients and the correction in [(35.3.25)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each). The other small factor there, $\|D_0(I-P_{\sqrt h})\|\le h$, follows from the scalar integral.

- In [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) take $H_0=L_0 h$ throughout the successive steps starting at the displayed $h$ in [(35.3.35)](#equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square), recomputing the short threshold as in [Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization). The Hilbert–Schmidt sum uses only the finite rank of $P_{H_0}$. All signed integrations of the resulting errors can be done on finite initial segments and individual matrix elements, with the integrated squared estimates by the Hilbert–Schmidt triangle inequality and monotone convergence. The principal terms of [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) are bounded operators. The products, powers and spectral separation integrals [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2)–[(35.3.31)](#equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization) use only bounded operators, except for inverses restricted to spectral sets with the specified positive lower bounds. The correction projection $P_{\sqrt h}$ at a short threshold can have infinite rank. No trace is taken on it.

- In the last trace calculation the initial projection and its enlargement are both below $P_{H_0}$. The normalized input families are Hilbert–Schmidt and the telescoping traces are finite. The dyadic tail tends to zero on these inputs since $\|S_1\|<1$. Thus the growth step [(35.3.21)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-4) and the iteration to $2h$ use precisely the same constants. For larger $h$ use monotonicity of counts.

For general $S_1$ pass to the strict pair $rS_1,S_2$ with $r\uparrow1$ and the same $B$. The hypotheses on $B$ persist. The resulting row squares converge in norm by polynomial approximation. To avoid any assumption of spectral gaps, first take $h'>h$ and $h''>h'$. By the variational principle the limiting count at $h$ is bounded by the approximating count at $h'$, and the approximating count at $L_0 h'$ is bounded by the limiting count at $L_0 h''$, eventually. This proves [(35.3.35)](#equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square) directly if the latter counts are finite near $h$. In general one can first **increase** $L_0$ by a fixed factor, say two, and only assume finiteness at that enlarged threshold. This gives [(35.3.35)](#equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square) with the enlarged constant by letting $h'\downarrow h$ at fixed $h''<2h$, using monotonicity for the upper count. We use that version below. Constants at $h$ bounded away from zero can always be enlarged. If the right count is infinite there is no constraint.

<a id="part-weighted-singular-counts-and-one-hankel-comparing-two-singular-distributions"></a>

#### (iii) Comparing two singular distributions

Suppose first $N_i D N_i^*\le D$. For $\epsilon>0$ the operator $D+\epsilon I$ satisfies the same inequalities. Therefore

$$
N_i^*(D+\epsilon I)^{-1}N_i\le (D+\epsilon I)^{-1},
$$

 by contractivity of $(D+\epsilon I)^{-1/2}N_i(D+\epsilon I)^{1/2}$. Take

$$
B=\lambda^2(D+\epsilon I)^{-1},\qquad
 \epsilon=t^2/(4L_0^2),\qquad h=\sqrt2\,\lambda/t .
$$

 On the intersection of the singular subspace of $H$ for values at least $t$ with the one of $R^*H$ for values below $\lambda$, the map $y\mapsto Hy$ is injective and

$$
\langle\Lambda Hy,Hy\rangle
     \le \lambda^2\|y\|^2+\lambda^2\|y\|^2
     \le h^2\|Hy\|^2.
$$

 Indeed $\|(D+\epsilon I)^{-1/2}H\|\le1$. This proves $n_H(t)\le n_{R^*H}(\lambda)+d_\Lambda(h)$. In the other direction $\Lambda\ge B$ gives

$$
d_\Lambda(L_0h)\le d_B(L_0h)
                   =n_H(t/(2L_0)).
$$

 Use the equality of the positive spectral counts of $HH^*$ and $H^*H$. Applying [(35.3.35)](#equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square) proves the first line of [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons) with $L=2L_0$, and $h>1$ only needs a larger constant by monotonicity.

The forward assertion follows from this same estimate in a changed representation. Suppose $S_iD S_i^*\le D$ and use the bounded weight

$$
D_\lambda=\lambda^2 D(\lambda^2 I+D)^{-1},
      \qquad 0\le D_\lambda\le D,\quad D_\lambda\le\lambda^2 I .
$$

 This satisfies $S_iD_\lambda S_i^*\le D_\lambda$. For $D$ bounded below by a positive scalar, use $D_\lambda^{-1}=D^{-1}+\lambda^{-2}I$, in which the $S_i$ are contractive. Otherwise apply this to $D+\epsilon I$ and use continuity. Put $Z=\overline{\operatorname{ran}D_\lambda^{1/2}}$. The maps $N'_i D_\lambda^{1/2}x=D_\lambda^{1/2}N_i x$ extend to commuting contractions on $Z$ by the given inequalities and density. Write $R'=F((N'_1)^*,(N'_2)^*)$, and consider

$$
H'=D_\lambda^{1/2}A^{-1/2}: X\longrightarrow Z .
$$

 Since $N_i^* A N_i\le A$, the commuting pair $A^{1/2}N_i A^{-1/2}$ consists of contractions. The map $H'$ intertwines it into $N'_i$, so the adjoint case applies. Moreover

$$
H'^*H'=A^{-1/2}D_\lambda A^{-1/2}\le UU^*,\qquad
 (R')^* H'=(D_\lambda^{1/2})^{\oplus m}R^*A^{-1/2}.
$$

 The second identity follows componentwise first for polynomials. The final factor $R^*A^{-1/2}$ is an isometry, so $\|(R')^*H'\|\le\lambda$. On the spectral subspace of $UU^*$ above or at $t^2$, impose the condition that $A^{-1/2}x$ be orthogonal to the spectral subspace of $D$ above or at $\lambda^2$. This costs codimension at most $n_H(\lambda)$. On the remaining subspace

$$
\|H'x\|^2\ge\tfrac12\|U^*x\|^2\ge(t^2/2)\|x\|^2
$$

 because $D_\lambda\ge D/2$ on the lower part. Hence

$$
n_U(t)\le n_H(\lambda)+n_{H'}(t/\sqrt2).
$$

 Apply the adjoint comparison at levels $t/\sqrt2,2\lambda$ to $H'$ and use $n_{H'}(s)\le n_U(s)$. Increasing $L$ by $\sqrt2$ and decreasing $c$ by a fixed factor gives [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons) with coefficient one on the first count. Directly using $D$ in place of $D_\lambda$ would introduce the multiplicity $m$ there through the repeated diagonal block. The zero weight gives a trivial comparison.

For [(35.3.33)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-2) take $\lambda=t/D_p$, $D_p=C_1 p^\gamma$, with $C_1$ so large that $C e^{-c D_p^{1/\gamma}}L^p\le1/2$ for all $p\ge1$. Integrate [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons) against $p t^{p-1}dt$ and absorb the last term. The absorption is valid when the right norm is finite, since individual inversion already gives finiteness of the left norm. For example in the adjoint case $H=A^{-1}R(R^*H)$. Taking the supremum of $t^p n_U(t)$ instead gives the weak estimate by the same absorption. Taking $H=D^{1/2}$ and $p=2$ gives [(35.3.34)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-3).

<a id="part-weighted-singular-counts-and-one-hankel-a-relative-dimension-for-the-forward-problem"></a>

#### (iv) A relative dimension for the forward problem

For a nonzero projection $P$ of finite rank $q$ in finite dimension set

$$
\mathcal D(P)=\inf\left\{\operatorname{tr}D(I+D)^{-1}:
           D\ge P,\ S_i D S_i^*\le D\ (i=1,2)\right\}.
$$

 Then $q/2\le\mathcal D(P)\le\dim X/2$, using monotonicity of $D(I+D)^{-1}$ and $D=I$. We obtain

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-a-relative-dimension-for-the-forward"></a>

$$
\boxed{\displaystyle
 s_q(A^{-1/2}P)
       \le C\big(1+\log(2\mathcal D(P)/q)\big)^\gamma .}
\tag{35.3.36}
$$

 Indeed $Y=D(I+D)^{-1}\ge P/2$ is still forward admissible. For positive definite $D$, invert to obtain $Y^{-1}=I+D^{-1}$ in which $S_i^*Y^{-1}S_i\le Y^{-1}$, and use $D+\epsilon I$ and continuity for the rest. For $p\ge2$,

$$
q^{1/p}s_q(A^{-1/2}P)
 \le\sqrt2\,\|A^{-1/2} Y^{1/2}\|_{\mathcal S_p}
 \le C p^\gamma (\operatorname{tr}Y)^{1/p},
$$

 by the order comparison of the two output squares, [(35.3.33)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-2) and $Y\le I$. Take the infimum then $p=2+\log(2\mathcal D(P)/q)$. If the projection onto the singular values of $R$ at most $h$ has norm at least $\tau$ on each unit vector in $P X$, the left side of [(35.3.36)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-relative-dimension-for-the-forward) is at least $\tau/h$. Here and below this projection on the target is $\mathbf1_{[0,h^2]}(A)$.

**Limitation on actual wandering vectors.** In [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test) take $\rho=1$ and $a=1$, with $P$ the projection onto $1\in W=\ker (S^N|_{X_a})^*$. Every monomial $t^g$ with $g\in\Gamma_N,\ g<c_N=N(N-1)$ is the image of 1 by a word in $S^N,S^{N+1}$. Thus each feasible $D$ dominates the rank-one projection onto each such monomial, by successive application of the two inequalities. Each corresponding diagonal entry of $D(I+D)^{-1}$ is at least $1/2$. The monomials form an orthonormal basis, so $\mathcal D(P)=\dim X_a/2$ already at one wandering vector. This remains an example with the constant parent $(1,0,\ldots,0)$. The relative dimension can be large even where division is immediate.

<a id="part-weighted-singular-counts-and-one-hankel-a-single-adjoint-orbit-on-the-actual-curves"></a>

#### (v) A single adjoint orbit on the actual curves

Use the admissible data of [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test) and [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget). In unweighted circle $L^2(dm)$ take the polynomial subspace $X=X_a=a(S)\operatorname{span}\{t^j:j\in\Gamma_N,\ j<c_N\}$, using $S_1=S^N|_X,\ S_2=S^{N+1}|_X$ with the truncated shift $S$. Put $P_h=\mathbf1_{[0,h^2]}(A)$. Take any orthonormal list $y_1,\ldots,y_q\in X$ whose span satisfies $\|R^* y\|\le h\|y\|$. For example, when $s_q(P_h|_W)\ge\tau>0$ one may choose an orthonormal basis for the image under $P_h$ of a $q$-dimensional space of wandering vectors where the lower bound is $\tau$.

Define rows of functions and a matrix weight by

$$
Y=(y_l)_{l=1}^q,\qquad Q_j=(F_j(S_1,S_2)^*y_l)_{l=1}^q,\qquad
 M_Y=I_q+Y^*Y+h^{-2}\sum_{j=1}^m Q_j^*Q_j .
$$

 Let $\mathcal Y$ be the closure of vector polynomials in $\bar t^N,\bar t^{N+1}$ for the squared norm $\int b^*M_Y b\,dm$. Consider the linear operator

$$
H b=P_X(Y b),\qquad b\in\mathcal Y ,
$$

 with ordinary orthogonal projection $P_X$. It has finite rank. For $q=1$ this is the moment operator of a single adjoint orbit. Indeed for $g,l\in\Gamma_N$ and $u=P_{<c_N}a$, its matrix pairing against $S^l u$ on input $\bar t^g$ is $\langle y_1,S^{g+l}u\rangle$, with first argument linear. The inputs have the indicated weight and these pairings are not orthonormal coordinates.

There are constants $b_0,c_1,c_2>0$, independent of the data and the list length, with

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the"></a>

$$
\boxed{\displaystyle
 c_1 q\,\exp(c_2 h^{-1/\gamma})\ \le\ n_H(b_0)
 \ \le\ b_0^{-2}\int_{\mathbb T} K_X(t)\,
                  Y(t)M_Y(t)^{-1}Y(t)^*\,dm(t) .}
\tag{35.3.37}
$$

 Here $K_X(t)=\sum_{v\in\mathcal B}|v(t)|^2\le c_N$ for any orthonormal basis $\mathcal B$ of $X$. The comparison is for $0<h\le1$.

To prove this, multiplication by the two conjugate powers preserves $\mathcal Y$ isometrically. On a polynomial input $b$, $Y b$ has no frequencies at or above $c_N$. For such functions one can replace $Y b$ by $P_X(Y b)$ before multiplying by a conjugate semigroup monomial and projecting back to $X$. This follows by testing against $v\in X$, since the truncation of $t^g v$ lies in $X$ for $g\in\Gamma_N$. Thus $H$ intertwines the two conjugate powers into $N_i$. By the same identity and adjoint commutation,

$$
(R^* H b)_j=P_X(Q_j b).
$$

 One may first check this for individual monomial inputs and then pass by linearity and continuity. Hence $\|H\|\le1,\ \|R^*H\|\le h$. On constant vectors $v$ the input norm is at most $\sqrt3 |v|$ by the hypothesis on the span, while $\|Hv\|=|v|$. We have $n_H(1/\sqrt3)\ge q$. Use [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons) with $t=1/\sqrt3,\ \lambda=2h$ to obtain the left side of [(35.3.37)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the), $b_0=1/(\sqrt3 L)$.

For the upper bound extend the domain of $H$ to the full weighted space. Its adjoint on $v\in X$ is $M_Y^{-1}Y^*v$. Summing these squared norms over $\mathcal B$ bounds the Hilbert–Schmidt square of the restriction and proves [(35.3.37)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the). The kernel bound follows by extending $\mathcal B$ to a basis of all polynomials below $c_N$. In particular

$$
Y M_Y^{-1}Y^*\le |Y|^2/(1+|Y|^2)\le1 .
$$

 This also gives a lower bound on the amount of Haar support measured by the integral of this last fraction. The input norm in [(35.3.37)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the) allows high powers above the conductor. They have zero output, but disregarding their effect on the quotient norm without a comparison could distort the singular values.

**A check on weakening the test.** Dropping the $Q_j$ term makes the necessary lower count easier to satisfy. With $a=1,\ d=\lfloor(N-2)/2\rfloor,\ g=dN+d(N+1)$, take $y=(1+t^g)/\sqrt2$ for $N\ge4$. This has overlap $1/\sqrt2$ with the wandering constant. For every $k=iN+j(N+1)$, $0\le i,j\le d,\ k>0$, the output on $\bar t^k$ is $t^{g-k}/\sqrt2$. These monomials are distinct and in $X$, since $g<c_N$ and the exponent lists are unique in this rectangle. The reduced weight $1+|y|^2\le3$ gives at least $(d+1)^2-1$ singular values at least $1/\sqrt6$. Thus high rank together with large wandering overlap is possible as a statement about moments of a vector. For the constant parent $R^*$ is isometric and the small-row assumption fails as $h\downarrow0$. This example does not test that assumption.

<a id="part-weighted-singular-counts-and-one-hankel-norming-laws"></a>

#### (vi) Norming laws

There is also a necessary condition independent of the curve representation. Let $\sigma$ be any torus probability, $X=\overline{A(\mathbb D^2)}^{L^2(\sigma)}$, $S_i$ the coordinate multipliers and $P_X$ the analytic projection. On the conjugate analytic closure define $J b=P_X b$. If $\|R^*1\|\le h\le1$, then

<a id="equation-weighted-singular-counts-and-one-hankel-orbit-norming-laws"></a>

$$
n_J(b_0)\ \ge\ c_1\exp(c_2 h^{-1/\gamma}).
\tag{35.3.38}
$$

 Indeed use the conjugate polynomial closure with weight $1+h^{-2}|R^*1|^2$ relative to $\sigma$, with pointwise Euclidean norm of the column, and restrict $J$ to that input space via the contractive inclusion. The new operator $H$ intertwines conjugate multiplication into the two adjoints by invariance of $X$ under analytic multiplication. On conjugate polynomials $(R^*H b)_j=P_X(b\,M_{F_j}^*1)$. Thus $\|R^*H\|\le h$, and the constant input has norm at most $\sqrt2$ with output 1. Apply [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons) as in [Proposition 35.3.4(v)](#part-weighted-singular-counts-and-one-hankel-a-single-adjoint-orbit-on-the-actual-curves). The inclusion gives $HH^*\le JJ^*$, proving [(35.3.38)](#equation-weighted-singular-counts-and-one-hankel-orbit-norming-laws) also when the original map is noncompact.

For the exact norming law of [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) put $h=1/K(F)$, the reciprocal algebra inverse cost. For each fixed row one can instead smooth this probability by product Fejér kernels and mix in vanishing positive Haar mass, retaining $\|R^*1\|\le h+o(1)$ on the new spaces. Indeed for a rotated law, pulling back an algebra column to the old law changes the tested row by at most its uniform modulus of continuity at that rotation. The rotated estimate has constant $h$ plus this modulus. Integrate the estimates by Cauchy–Schwarz over the rotations, using concentration at the identity and the bound 1 for the additional Haar component. Polynomial density gives the asserted norm estimate. The order is to fix the row before this limit.

For a positive polynomial density of bidegrees $D_z,D_w$, $J$ has rank at most $(D_z+1)(D_w+1)$. Conjugate monomials exceeding either degree pair to zero with every analytic monomial. Hence [(35.3.38)](#equation-weighted-singular-counts-and-one-hankel-orbit-norming-laws) requires exponentially many significant singular values in this finite matrix for a sequence of sufficiently accurate smoothed norming laws under failure. The weight, hence its degree, is not prescribed before the row.

<a id="part-weighted-singular-counts-and-one-hankel-finite-check-and-remaining-step"></a>

#### (vii) Finite check and remaining step

**Numerical evidence for the identities only.** Use $N=13,\ \rho=|1+0.22w/z|^2/(1+0.22^2)$ on the torus, $F=(z^2-0.38,z^2w^2-0.54)/2.1$ as in the parent test of [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). The gap is at least $0.16/(2.1\sqrt2)$ by subtraction with coefficient $w^2$. The density is admissible by its mixed frequencies and its maximum and minimum. Take $a=(1+0.22t)/\sqrt{1+0.22^2}$. In NumPy use reduced QR on the columns $v_g=S^g a$, $g\in\Gamma_N,\ g<c_N$ in increasing order. Form $A$ in these 78 orthonormal coordinates. For the first two eigenvectors from ascending Hermitian diagonalization the second singular level was $0.1020575171$ to the displayed digits. Form the ordinary unweighted arrays $[P_X(\bar t^g y_l)]_{g,l}$ and the corresponding arrays with $y_l$ replaced by each $Q_{jl}$, by backward coefficient shifts and orthogonal projection. Applying $R^*$ to the first array gave the stacked latter arrays to operator norm error below $3\cdot10^{-15}$. This checks the moment identity on monomial inputs.

Take $D=\sum_g v_g v_g^*$ in the same orthonormal coordinates, forward admissible since each shift takes the list into a sublist with possible zeros. For $\lambda=0.5,0.95,1,1.05,2$, the largest eigenvalue of $S_i D_\lambda S_i^*-D_\lambda$ was below $5\cdot10^{-14}$ on each axis. At $t=1,1.1,\ldots,19.9$ the count of $A^{-1/2}D A^{-1/2}$ at or above $t^2$ never exceeded the sum of the count of $D$ at or above $\lambda^2$ and that of $A^{-1/2}D_\lambda A^{-1/2}$ at or above $t^2/2$. This tests the forward comparison before the exponential estimate.

The two counts [(35.3.37)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the) and [(35.3.38)](#equation-weighted-singular-counts-and-one-hankel-orbit-norming-laws) localize the obstruction to the orbit actually generated by the tested vectors, without a logarithm of the ambient dimension. They do not bound those orbits uniformly. For [(35.3.37)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the) a further test is to control the matrix of the moments of $P_h W$ in its indicated weighted norm by using both the parent equation and the exact wandering constraint. An estimate on moments of the original wandering vector alone does not control those of its spectral projection. Neither $B_z=0$ nor strictness at $S_z=1$ follows here.

<a id="proposition-rank-growth-in-every-fixed-relative-interval-at-the-non"></a>

### Proposition 35.3.5. Rank growth in every fixed relative interval at the non-strict endpoint (conditional)

The input projection in [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) can be placed arbitrarily close to the cutoff under the non-strict hypothesis. We use the long inverse on a short delayed mask and compare two adjoints.

<a id="part-rank-growth-in-every-fixed-relative-result"></a>

#### (i) Result

Fix $m,\delta$ as in [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent), closed-bidisk algebra parents $F$ with $\delta\le|F|\le1$ on the closed bidisk, and arbitrary finite commuting contractions $S_1,S_2$. Use $N=S_1^*, R=F(S_1,S_2), A=RR^*, P_h=\mathbf1_{[0,h^2]}(A), d(h)=\operatorname{rank}P_h$. If $S_z(m,\delta)\le1$, then for every fixed $\tau,\gamma>0$

<a id="equation-rank-growth-in-every-fixed-relative-interval-result"></a>

$$
\boxed{\displaystyle d(h)\le C_{\tau,\gamma}\exp(-c_{\tau,\gamma} h^{-1/\gamma})
                              d((1+\tau)h)\qquad(0<h\le1).}
\tag{35.3.39}
$$

 All constants can also depend on $m,\delta$. This strengthens the conditional relative interval comparison of [Criterion 35.1.4](#criterion-ranks-in-narrow-singular-value-intervals). It gives no rate uniform as $\tau\downarrow0$.

<a id="part-rank-growth-in-every-fixed-relative-two-metrics-and-the-backward-lift"></a>

#### (ii) Two metrics and the backward lift

Assume $\|S_1\|<1$ first. Fix $0<\eta<1$, and use the hats, indices $i=0,1,2,4,\ldots,\ l_i=\max(1,i)$ and delays $1\le k\le 2K$ of [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent). For each $i>0$ take a **separate short mask** by [Criterion 35.1.4(ii)](#part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent), written in adjoint form

$$
T_i=N^i\widehat b_i,\quad N^i(I-T_i)=\widehat J_i R^*,
 \quad \|b_i\|_\infty\le1+\eta,\quad \|J_i\|_\infty\le C_\eta .
$$

 Here $q_i=z^i b_i$ takes values within $\eta$ of $[0,1]$. Use $T_0=I$. For each $i,k$ including zero index use [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at $n=i,D=i+k l_i$, with exponent $\gamma$ and terminal norm at most $1+\eta$. If $S_z<1$ use uniform inversion for that estimate. Write

$$
V=N^{k l_i},\qquad U=\widehat b_{ik},\qquad
 N^i(I-VU)=\widehat G_{ik}R^*,\quad
 \|G_{ik}\|_\infty\le C_{\eta,\gamma}(1+\log(1+2K))^\gamma .
$$

 The symbol $V$ in this section denotes the long shift only.

In the two Hilbert metrics $I$ and $M=I+A(A+h^2 I)^{-1}$, both adjoint coordinates are commuting contractions as in [Proposition 35.3.2(ii)](#part-all-exponential-rates-at-the-non-a-product-in-every-contraction-metric). Hence $U,V$ have norms at most $1+\eta,1$, respectively, and $T_i$ differs from its metric adjoint by at most $2\eta$ in each metric. For the latter assertion use the two-contraction unitary dilation on the conjugate-coefficient polynomial approximants to $q_i$. In particular

<a id="equation-rank-growth-in-every-fixed-relative-interval-two-metrics-and-the-backward-lift"></a>

$$
\|[M,T_i]\|\le 8\eta.
\tag{35.3.40}
$$

 Indeed insert $T_i^*M$ between $MT_i$ and $T_i M$ and use $I\le M\le2I$.

Let $D$ be a positive contraction depending spectrally on $A$, with $\|R^*D\|\le 3h$. For $X=T_iD,\ Y=U X$ we have

$$
\|VY-X\|\le e=C_{\eta,\gamma} h(1+\log(1+2K))^\gamma .
$$

 This uses the factor $N^i$ in $T_i$, commutation and the long equation, with the constant enlarged. There is no division by $N$. For either metric $M'$, with metric adjoint $V^\dagger$, expand the square on $x=Xv,\ y=Yv,\ \|v\|\le1$:

$$
\|y-V^\dagger x\|_{M'}^2
      \le ((1+\eta)^2-1)\|x\|_{M'}^2
                     +2\|Vy-x\|_{M'}\|x\|_{M'} .
$$

 Consequently $Y-V^*X$ and $MY-V^* MX$ have ordinary norm at most $C\sqrt{\eta+e}$. By [(35.3.40)](#equation-rank-growth-in-every-fixed-relative-interval-two-metrics-and-the-backward-lift) this yields

<a id="equation-rank-growth-in-every-fixed-relative-interval-two-metrics-and-the-backward-lift-2"></a>

$$
\|[M,Y]\|\le C\sqrt{\eta+e}.
\tag{35.3.41}
$$

 This estimate uses both metrics for the same $U$ and $V$.

<a id="part-rank-growth-in-every-fixed-relative-filter-and-truncation"></a>

#### (iii) Filter and truncation

Take $0<\tau\le1$ and for a single step assume $H\ge (1+\tau/2)h$. Write $\phi(v)=\log((v+2)/(v+1)),\ t_*=\phi(1)$. For a fixed positive integer $l$ use

$$
D=d_l(A/h^2),\qquad d_l(v)=1-(1-\phi(v)^l)^{\lceil t_*^{-l}\rceil}.
$$

 Thus $0<d_l\le1,\ d_l(1)\ge1-e_{\rm nat}^{-1}>1/2$, and $d_l'(v)<0$ at finite $v\ge0$. For $v\ge1$, $d_l(v)\le2(\phi(v)/t_*)^l$. For $v\ge4$ use $\phi(v)\le1/v$ to see $\sqrt v d_l(v)\le3$, and for $v\le4$ it is at most two. On $v\ge1/h$ the filter is $O(h)$ uniformly for small $h$.

For $H_0=(1+\tau/4)h$, the spectra of $M$ on $P_{H_0}$ and $I-P_H$ are separated by at least $c\tau$, by differentiating $1+v/(1+v)$ on $[1,4]$. Thus [(35.3.41)](#equation-rank-growth-in-every-fixed-relative-interval-two-metrics-and-the-backward-lift-2) and the separated exponential integral of [Proposition 35.3.3(v)](#part-a-localized-rank-estimate-at-the-identifying-the-projection-on-low-inputs) give

<a id="equation-rank-growth-in-every-fixed-relative-interval-filter-and-truncation"></a>

$$
\|(I-P_H) U T_i D\|\le C\tau^{-1}\sqrt{\eta+e}
     +8\left(\frac{\phi((1+\tau/4)^2)}{t_*}\right)^l .
\tag{35.3.42}
$$

 Indeed apply the integral to $(I-P_H)Y P_{H_0}$, and use the filter on the remaining inputs. Denote the right side by $\Delta$.

Replace the long operator in [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) with

$$
C_{ik}=N^{k l_i}P_H\widehat b_{ik} T_i .
$$

 Then $\|(C_{ik}-T_i)D\|\le e+\Delta$ and $\|N^i(I-C_{ik})D\|\le C_\eta h+e+\Delta$. In the latter bound use the short equation. We can take $C_\eta h\le e$ by the initial choice of constant. The projection is applied before the shift and after both coefficients.

<a id="part-rank-growth-in-every-fixed-relative-carrying-the-change-through-the-rank-proof"></a>

#### (iv) Carrying the change through the rank proof

Here we use [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space)–[(35.3.31)](#equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization) with the following explicit adjustments. Fix $\sigma>1/\gamma$, take $p=\lceil(\sigma+2)\log(1/h)\rceil,\ K=\lceil e_{\rm nat}^{p^2} d(H)/d(h)\rceil$ when $d(h)>0$. Put $B=D^4,\ a=d_l(1)^4\ge1/16$. Write $V_i=I-T_i$.

- In the signed metric bounds before [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) replace the maximal degree $m_0=4p+2+m_1$ by $m_0\deg(d_l\text{ as polynomial in }\phi)$. The sum of absolute polynomial coefficients grows at most as $C_l^{m_0}$. Every negligible estimate therefore retains the form $\sqrt{d(h)}\exp(-p^2/2+O_{l,m_1}(p\log(2+p)))$, including after integration in [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3). In [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) the right multiplier after the input projection in written product order has norm at most four. Thus the same averaging over $k$ works with a fixed factor. The two bounds following [(35.3.42)](#equation-rank-growth-in-every-fixed-relative-interval-filter-and-truncation) prove [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2) with $\epsilon=e+\Delta$, since $\|E_i x\|=\|N^i x\|$ in the ordinary dilation for original vectors.

- In [(35.3.25)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each) use the separate short coefficients $b_{a_j},J_{a_j}$ at every correction. This gives $\|g_j\|\le C_\eta h(C_\eta\sqrt h)^j$. The same shift expansion, with $\|D(I-P_{\sqrt h})\|\le C h$, gives [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2), with constant depending also on $\eta$. For clarity denote the tolerance in the polynomial $f$ of [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) by $\eta'$. In [(35.3.27)](#equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of) the first error is at most $C(\epsilon+\eta')+C_\eta h$ plus negligible terms. The mixed product bound has the same power $h^{r+1}$ as before. The constants governing norms of the words in [(35.3.28)](#equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of-2) are absolute once $C_\eta\sqrt h$ is sufficiently small. Thus take $r$ as in [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) with the lower bound $1/16$ for $a$.

- In [(35.3.29)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs)–[(35.3.30)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs-2) the test error is $C(\epsilon+\sqrt{C_\eta h})\sqrt{d(h)}$ for sufficiently small $h$, by the same pairing using the short equation and the uniform lower bound for $D$ on $P_h$. The spectral gap at the next threshold in [Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization) is at least $c_l h^\sigma$, because the derivative of $d_l^4$ is strictly negative on $[1,4]$. This only changes the projected commutator error to $C_l h^2\sqrt{d(h)}$. In particular, the coefficient of $\epsilon$ in [(35.3.31)](#equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization) can be kept independent of $l,\eta$. The trace and triangular block calculation then give

  <a id="equation-rank-growth-in-every-fixed-relative-interval-carrying-the-change-through-the-rank"></a>

  $$
  d((1+h^\sigma)h)\ge(1+1/288)d(h)
  \tag{35.3.43}
  $$

   for $\epsilon$ below an absolute positive tolerance and $h$ sufficiently small depending on all fixed parameters.

First take the tolerance in this last assertion and $\eta'$ sufficiently small. For fixed $\tau$, choose $l$ large and then $\eta$ and the allowed upper bound on $e$ small by [(35.3.42)](#equation-rank-growth-in-every-fixed-relative-interval-filter-and-truncation). These are fixed choices before shrinking $h$. Fix now the final threshold $H=(1+\tau)h$ and suppose

$$
d(h)>0,\qquad \log(d(H)/d(h))<c h^{-1/\gamma}.
$$

 At every intermediate $u\in[h,(1+\tau/4)h]$ we have $H\ge(1+\tau/2)u$. Recompute the filter, $p,K$ and all estimates with $u$ in place of $h$, keeping $H$ fixed. The error $e$ is bounded by

$$
2C_{\eta,\gamma} h
       (C_\sigma(1+\log^2(1/h))+c h^{-1/\gamma})^\gamma .
$$

 Choose $c>0$ small enough, then $h$ small, to meet its allowed bound. Iterate [(35.3.43)](#equation-rank-growth-in-every-fixed-relative-interval-carrying-the-change-through-the-rank) up to the first crossing of $(1+\tau/4)h$. The last threshold is below $H$ and there are at least $c_\tau h^{-\sigma}$ steps. Since $\sigma>1/\gamma$, the rank increase contradicts the assumed logarithmic upper bound. This proves [(35.3.39)](#equation-rank-growth-in-every-fixed-relative-interval-result) after enlarging the prefactor for larger $h$. Scaling the first contraction inward and taking closed thresholds from above as in [Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization) removes strictness.

The near-contraction cost of the long lift was used in the ordinary and the resolvent metrics in [Proposition 35.3.5(ii)](#part-rank-growth-in-every-fixed-relative-two-metrics-and-the-backward-lift). A fixed bound $S>1$ in place of $1+\eta$ leaves a defect of size $\sqrt{S^2-1}$ in that argument. Likewise the steep filter degree can be very large. Simply substituting a shrinking $\tau(h)$ in [(35.3.39)](#equation-rank-growth-in-every-fixed-relative-interval-result) would not justify rank growth on that moving scale. A further test is whether one can dispense with the near-contraction hypothesis by constructing preimages in the narrower space directly from several successive bounded lifts.

<a id="proposition-schwarz-transfer-for-hankel-counts-at-a-wandering-law"></a>

### Proposition 35.3.6. Schwarz transfer for Hankel counts at a wandering law (conditional)

We give a lower count at every threshold below $1/\max(1,S_z)$ for arbitrary two-sided kernels, and an upper comparison at extremal laws when $S_z>1$. The latter uses a disk of probabilities. Its singular value estimate is sharp on actual torus laws without the small-row condition. We give a separate necessary condition on the *one-variable marginal* for improving the cost in [(39.4.11)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements). No counterexample to uniform division is asserted.

Use $A=A(\mathbb D^2)$, Euclidean norms and fixed $m,\delta$, with $\delta\le |F|\le1$ throughout the closed bidisk for $F\in A^{1\times m}$. Put $s=S_z(m,\delta)$, $s_0=\max(1,s)$. For a torus probability $\rho$ put $X_\rho=\overline A^{L^2(\rho)}$ and let $J_\rho:\overline{X_\rho}\to X_\rho$ be orthogonal projection restricted to conjugate functions. Its bilinear pairing is $\int fg\,d\rho$ with the first argument of the inner product linear. The same notation on one circle uses the disk algebra. Write $a_{n+1}(H)$ for distance to operators of rank at most $n$, or equivalently the infimum of the norm restricted to closed subspaces of codimension at most $n$. For $t>0$ let $n_H(t)$ count the spectral subspace of $|H|$ on $[t,\infty)$, allowing infinity. We use strict slack when passing from approximation numbers to counts.

<a id="part-schwarz-transfer-for-hankel-counts-at-a-short-absolute-comparison"></a>

#### (i) A short absolute comparison

Let $S_1,S_2$ be commuting contractions on a Hilbert space $X$, $N_i=S_i^*$, $R=F(S_1,S_2)$, and let $H:Y\to X$ be bounded with

$$
N_1HH^*N_1^*\le HH^*,\qquad \|R^*H\|\le\lambda .
$$

 Only one axis inequality is needed. For every $\gamma>1-(2/\pi)\arcsin(1/s_0)$, $\epsilon>0$, uniformly in $n\ge0$,

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-a-short-absolute-comparison"></a>

$$
\boxed{\displaystyle
  \|H\|\le (s_0+\epsilon)a_{n+1}(H)
                 +C_{\epsilon,\gamma}\lambda[1+\log(1+n)]^\gamma .}
\tag{35.3.44}
$$

 Constants throughout can also depend on $m,\delta$.

Indeed $N_1H=HT$ for a contraction $T$ on $Y$. Define $T^*$ by $H^*v\mapsto H^*N_1^*v$, extend continuously and use zero on the orthogonal complement. Take a unit $y\in Y$ and a subspace $U\subset Y$ of codimension at most $n$. Use [(3.5.45)](finite-budgets-and-relaxed-moments.md#equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests) at $k=2$ with the first factor $Q$ in $z$, requiring $\widetilde Q(T)y\in U$, where $\widetilde Q(z)=\overline{Q(\bar z)}$. The conjugates of the equations against an orthonormal basis of $U^\perp$ are linear in $Q$. They extend to polynomial tests by setting $w=0$ first. Thus

$$
1=FG+QB,\qquad \|Q\|_\infty\le1,\quad\|B\|_\infty\le s_0+\epsilon,
  \quad\|G\|_\infty\le C_{\epsilon,\gamma}[1+\log(1+n)]^\gamma .
$$

 Take adjoints on $Hy$. By the commuting two-contraction calculus as in [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts), the first term costs at most $\lambda\|G\|_\infty$. The second costs at most $(s_0+\epsilon)\|H|_U\|$, since $Q(S_1)^*Hy=H\widetilde Q(T)y$. Infimize in $U$, then take the supremum in $y$.

For each fixed $0<b<1/s_0$, $0<t\le\|H\|$, $\lambda>0$, this gives

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-a-short-absolute-comparison-2"></a>

$$
n_H(bt)\ \ge\ C^{-1}\exp(c(t/\lambda)^{1/\gamma}).
\tag{35.3.45}
$$

 Choose $(s_0+\epsilon)b<1$, and if $n=n_H(bt)$ is finite, substitute $a_{n+1}(H)\le bt$. Also $n\ge1$. This improves the unconditional permitted *absolute* threshold in [(39.4.13)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties), within the stated exponent range. It does not give the factor $n_H(t)$ of [(3.5.2)](finite-budgets-and-relaxed-moments.md#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-2). In [Proposition 39.4.2(ii)](localization-and-domination.md#part-factoring-every-target-through-prescribed-linear-a-dual-construction-with-two-penalties)–[Proposition 39.4.2(iii)](localization-and-domination.md#part-factoring-every-target-through-prescribed-linear-uniform-control-and-separation) choose $1/L<b<1/s_0$ for any $L>s_0$, recovering that constant in [(39.4.11)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements). [Proposition 3.5.6(ix)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists) already gives this latter conclusion directly with length control.

<a id="part-schwarz-transfer-for-hankel-counts-at-a-disk-of-laws-and-a-sharp-singular-value-estimate"></a>

#### (ii) A disk of laws and a sharp singular value estimate

Let $\nu\in\mathcal P_z$, so $\int zA\,d\nu=0$, and take any $q\in zA$ with $\|q\|_\infty\le1$. For $a\in\mathbb D$ define

$$
\frac{d\mu_a}{d\nu}
       =\Re\frac{1+\bar a q}{1-\bar a q}
       =\frac{1-|a q|^2}{|1-\bar a q|^2},\qquad
             T_r(b)=\frac{r+b}{1+rb}\quad(0\le r,b\le1).
$$

 These are probabilities, and $a\mapsto\int p\,d\mu_a$ is analytic for $p\in A$. Indeed all the terms containing positive powers of $q$ vanish in the integral. We claim, uniformly at every $n\ge0$,

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-a-disk-of-laws-and-a"></a>

$$
\boxed{\displaystyle
       a_{n+1}(J_{\mu_a})\le T_{|a|}\big(a_{n+1}(J_\nu)\big).}
\tag{35.3.46}
$$

 An inner assumption on $q$ is unnecessary.

Lift to the joint law $\pi$ of $x=(z,w)\sim\nu$ and a circle point $\xi$ conditionally distributed by the Poisson measure at $q(x)$, taking a point mass for boundary values. The marginal of $\xi$ is Haar since $\int q^k\,d\nu=0$ for $k>0$. The lift of $\mu_a$ is $\pi_a=P_a(\xi)\pi$ with $P_a(\xi)=(1-|a|^2)/|1-\bar a\xi|^2$, by the Poisson formula. Let $X$ be the closure of polynomials in $z,w,\xi$ for $\pi$. Its set of functions is unchanged under $\pi_a$, with equivalent norms for each fixed $a$. Denote the corresponding Hankel operators by $\mathcal J_a$. Restriction of the bilinear form to functions of $x$ gives $a_j(J_{\mu_a})\le a_j(\mathcal J_a)$ by isometric inclusion and its adjoint. At $a=0$ there is equality. In fact conditional expectation $E$ given $x$ is a contraction $X\to X_\nu$, equal on polynomials to evaluation at $\xi=q(x)$, and

$$
\int fg\,d\pi=\int (Ef)(Eg)\,d\nu.
$$

 The polynomial identity extends by continuity. This factors $\mathcal J_0$ through $J_\nu$ by two contractions.

Use the isometry $M_\xi$ on $X$ with its original norm and let $W=X\ominus\xi X$. Write

$$
X=\bigoplus_{j\ge0}\xi^j W\ \oplus\ X_u,
                 \qquad X_u=\bigcap_{j\ge0}\xi^jX .
$$

 This follows by successive orthogonal differences. For $f,g\in X$, the function $A_{f,g}(\xi)=\mathbb E_\pi(fg\mid\xi)$ has no negative Fourier coefficients, since $\int \xi^j fg\,d\pi=0$ for $j\ge1$, first on polynomials and then by continuity. If $f\in X_u$, all Fourier coefficients vanish by writing $f=\xi^k f_k$ for arbitrarily large $k$. For $f,g\in W$,

$$
\mathbb E_\pi(|f|^2\mid\xi)=\|f\|_\pi^2,\qquad
                    |A_{f,g}(\xi)|\le\|f\|_\pi\|g\|_\pi .
$$

 The first statement uses orthogonality to all positive shifts of $f$ and conjugation. The second uses conditional Cauchy–Schwarz. Poisson extension therefore gives a bounded analytic bilinear form $A(a)$ on $W$ with norm at most one. Use the same notation for its operator $\overline W\to W$.

On finite sums $f=\sum_{j\ge0}\xi^j f_j+f_u$, define $E_a f=\sum_j a^j f_j\in W$. This map is contractive in the norm for $\pi_a$. Indeed the conditional inner products of $W$-vectors are constant by polarization, so the squared norm of the sum without $f_u$ is the Poisson integral of $\|\sum_j \xi^j f_j\|_W^2$, which dominates the squared evaluated norm. Its cross term with $f_u$ vanishes even conditionally. All integer translates of a vector of $X_u$ remain in $X_u$ and are orthogonal to $W$. Thus $E_a$ extends by density, and inclusion of $W$ is an isometric right inverse. By the preceding Fourier identities,

$$
\int fg\,d\pi_a=A(a)[E_a f,E_a g].
$$

 Consequently $\mathcal J_a$ and $A(a)$ have the same approximation numbers by the two contractive factorizations.

Restrict the first input of $A(0)$ to a closed subspace of codimension at most $n$ on which the norm is at most $b$. For any unit vector therein and any unit second input the scalar analytic pairing is Schur, with absolute value at zero at most $b$. Schwarz–Pick bounds its value at $a$ by $T_{|a|}(b)$. Infimizing gives [(35.3.46)](#equation-schwarz-transfer-for-hankel-counts-at-a-a-disk-of-laws-and-a).

**Sharpness on actual laws.** Fix $0\le b<1$ and $D\ge2$, take $z$ Haar and $w$ uniformly distributed on the $D$ roots of

$$
w^D=\frac{b+z}{1+bz}.
$$

 Then $\nu\in\mathcal P_z$ by averaging in $w$, and take $q=z$. The space $W$ above has basis $1,w,\ldots,w^{D-1}$. Indeed the root average makes these powers conditionally orthonormal, and reduction by the displayed identity gives the orthogonal Hardy sum of their $z$-translates. Here $\xi=z$ almost surely so the enlarged space is the original one. The form $A(a)$ on this basis has the $1,1$ entry for the two constants equal to one, and the remaining block is the reversal permutation multiplied by $(b+a)/(1+ba)$. Thus apart from the leading one there are $D-1$ singular values $b$ at zero and $T_r(b)$ at $a=r\in[0,1)$, counting zero entries of this block if $b=0$. This attains [(35.3.46)](#equation-schwarz-transfer-for-hankel-counts-at-a-a-disk-of-laws-and-a) at all indices $2,\ldots,D$. The example checks only the law comparison. It supplies no parents with small row action.

<a id="part-schwarz-transfer-for-hankel-counts-at-realizing-the-comparison-at-an-extremal-test"></a>

#### (iii) Realizing the comparison at an extremal test

For the rest assume **$s>1$**, put $r=1/s$, $d^2=1-r^2$. By [(11.1.1)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-which-estimate-would-solve-the-problem) take a sequence of torus laws $\sigma$ and unit vectors $x\in X_\sigma$, with moving parents, such that

$$
\|M_F^*x\|\longrightarrow0,\qquad
                 \|M_z^*x\|\longrightarrow r .
$$

 Use the convention of [(38.8.1)](power-tests-and-norming-laws.md#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving)–[(38.8.2)](power-tests-and-norming-laws.md#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving-2). Put $\tau=|x|^2\sigma$, $u=(I-M_zM_z^*)x$, $d_x=\|u\|\to d$, $\nu=|u|^2\sigma/d_x^2$. Then $\nu\in\mathcal P_z$ since $u\perp zX_\sigma$. Set

$$
h=D_F(\tau)=
            \sup_{\|G\|_\infty\le1}\left|\int FG\,d\tau\right|.
$$

 Here $0<h\le\|M_F^*x\|$ by individual inversion and by testing on $Gx$.

The simple version of the extremal tilt suffices. From the definition of $s$, choose $r_j\uparrow r$ slowly and Schur $q=r_j(1-FG)\in zA$ with $\|G\|_\infty\|M_F^*x\|\to0$. This uses one uniform budget at each fixed slack before choosing the diagonal. Then $M_q^*x=rx+o(1)$, $qx\perp u$, and $\|(x-u)/r\|\to1$. Pairing $qx$ with $(x-u)/r$ gives limit one, whence

$$
(1-rq)x=u+o(1),\qquad \int(1-|q|^2)d\tau=o(1).
$$

 The first equality is in the Hilbert norm. Taking squared absolute values gives $|1-rq|^2\tau=d_x^2\nu+o_{\rm TV}(1)$, using Cauchy–Schwarz. In particular $\int(1-|q|^2)d\nu=o(1)$. The denominators are bounded away from zero since $r<1$. We obtain

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal"></a>

$$
\|\tau-\mu_r\|_{\rm TV}=o(1),\qquad
       D_F(\mu_r)=o(1),\qquad
       a_{n+1}(J_{\mu_r})\le T_r(a_{n+1}(J_\nu)) .
\tag{35.3.47}
$$

 The total variation norm is the integral of the absolute density. Here the final comparison is exact for every $n$, including moving $n$. Total variation proximity alone does not compare the projections for $\tau,\mu_r$, and $D_F(\mu_r)=O(h)$ has not been shown.

We can preserve the original rate $h$ in a **two-sided kernel**, as in [Proposition 39.4.2](localization-and-domination.md#proposition-factoring-every-target-through-prescribed-linear-constraints-modulo-the-parent). For each fixed $\eta>0$, along the same sequence there are Hilbert spaces of analytic functions with a bounded operator $H$ from the conjugate space into the analytic space such that, for both coordinates $N_i=M_i^*$ on the output and $R=M_F$,

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal-2"></a>

$$
\begin{aligned}
   &\|H\|=1,\qquad N_iHH^*N_i^*\le HH^*,\qquad
                     \|R^*H\|\le C_\eta h,\\
   &a_{n+1}(H)\le T_r(a_{n+1}(J_\nu))+\eta
                    \qquad\text{for all }n\ge0 .
 \end{aligned}
\tag{35.3.48}
$$

 These hold eventually for each $\eta$, with the same $H$ for all $n$.

Indeed choose a column measure $E$ on the torus of variation $h$ representing $G\mapsto\int FG\,d\tau$ on algebra columns, by Hahn–Banach and the measure representation theorem. For small fixed $\xi>0$ use

$$
\omega=\mu_r+\xi^{-1}|\tau-\mu_r|+\xi |E|/h ,
           \qquad
          \langle v,H_0\bar f\rangle_\omega=\int fv\,d\tau
$$

 on the closures for this finite measure. Its mass is $1+\xi+o(1)$. The form for $\mu_r$ is a restriction by two contractions from the closures for $\omega$, so every approximation number is at most the corresponding one of $J_{\mu_r}$. The difference of the forms has norm at most $\xi$ by the chosen domination. The constant pair gives $\|H_0\|\ge1/\omega(\mathbb T^2)$. Intertwining follows from multiplication in the bilinear form as in [Proposition 39.4.2](localization-and-domination.md#proposition-factoring-every-target-through-prescribed-linear-constraints-modulo-the-parent). Testing $R^*H_0$ on algebra inputs gives the pairing $\int f FG\,d\tau=\int f G^{\mathsf T}dE$, bounded by $(h/\xi)\|f\|_{2,\omega}\|G\|_{2,\omega}$. Normalize by $\|H_0\|$, taking $\xi$ sufficiently small depending on $\eta$ and then the sequence index sufficiently large. This proves [(35.3.48)](#equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal-2).

In particular if an absolute lower count of the form [(35.3.45)](#equation-schwarz-transfer-for-hankel-counts-at-a-a-short-absolute-comparison-2) at $t=1$ holds for all two-sided kernels at a threshold $b'>r$, then for **every** fixed $0<b<1$ with $T_r(b)<b'$ every such extremal sequence satisfies

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal-3"></a>

$$
n_{J_\nu}(b)\ \ge\
                         C^{-1}\exp(c h^{-1/\gamma}).
\tag{35.3.49}
$$

 Choose $\eta<b'-T_r(b)$ in [(35.3.48)](#equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal-2). If $n=n_{J_\nu}(b)$ is finite then $a_{n+1}(H)<b'$, hence $n\ge n_H(b')$. This proves the assertion. A sequence with smaller growth would obstruct the stronger count. The existence of such a sequence is open.

<a id="part-schwarz-transfer-for-hankel-counts-at-necessary-one-variable-counts-for-factorization"></a>

#### (iv) Necessary one-variable counts for factorization

Write $\beta=(\operatorname{pr}_w)_*\nu$, a probability on the second circle. The identity

$$
\int p\,d\nu=\int p(0,w)\,d\beta(w)\qquad (p\in A)
$$

 follows from the exact moment condition. It does **not** imply that $p\mapsto p(0,\cdot)$ is contractive from $X_\nu$ to $X_\beta$. On the law $w=z$ with $z$ Haar, the polynomial $w-z$ is zero on the joint law and nonzero after evaluation. We use pointwise bounds on the actual factors instead.

Suppose for a fixed $L\ge1,\gamma>0$ that for every codimension at most $n$ polynomial subspace $Y$ one can achieve

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization"></a>

$$
1=FG+\sum_j u_j v_j,\qquad u_j\in Y,\qquad
       \sup\sum_j|u_j|^2,\ \sup\sum_j|v_j|^2\le L,
       \qquad \|G\|_\infty\le C[1+\log(1+n)]^\gamma .
\tag{35.3.50}
$$

 All factors are algebra functions with the constrained ones polynomial. Only one subspace, the constant target, and no synthesis estimate are used. The budget precedes the row and subspace. For every fixed $0<b<1$ with $L T_r(b)<1$, necessarily

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization-2"></a>

$$
\boxed{\displaystyle n_{J_\beta}(b)
                         \ \ge\ C'^{-1}\exp(c' h^{-1/\gamma}) .}
\tag{35.3.51}
$$

 This is also necessary if the stronger all-kernel count at a threshold $b'>T_r(b)$ in [Proposition 35.3.6(iii)](#part-schwarz-transfer-for-hankel-counts-at-realizing-the-comparison-at-an-extremal-test) holds. Indeed [Proposition 39.4.2(ii)](localization-and-domination.md#part-factoring-every-target-through-prescribed-linear-a-dual-construction-with-two-penalties)–[Proposition 39.4.2(iii)](localization-and-domination.md#part-factoring-every-target-through-prescribed-linear-uniform-control-and-separation) then give [(35.3.50)](#equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization) for $1/b'<L<1/T_r(b)$. If only counts for norm-one kernels are assumed, scale each kernel by its norm there, using its positive uniform lower bound in the separation step.

To prove [(35.3.51)](#equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization-2) suppose $n=n_{J_\beta}(b)$ is finite, and require $\overline{u(0,\cdot)}$ to be orthogonal to the corresponding high input subspace. These are at most $n$ complex linear constraints after conjugation. For $P=L^{-1}\sum_j u_jv_j$ we have $\|P\|_\infty\le1$, and

$$
\left|\int P\,d\nu\right|
       \le \frac bL
             \left(\sum_j\|u_j(0,\cdot)\|_{2,\beta}^2\right)^{1/2}
             \left(\sum_j\|v_j(0,\cdot)\|_{2,\beta}^2\right)^{1/2}
       \le b .
$$

 Apply scalar Schwarz–Pick to $a\mapsto\int P\,d\mu_a$, then [(35.3.47)](#equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal) and [(35.3.50)](#equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization), to get

$$
1\le C h [1+\log(1+n)]^\gamma+L T_r(b)+o(1).
$$

 The last error is uniform in the degrees, lengths and $n$, since $P$ is Schur. This proves [(35.3.51)](#equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization-2) eventually. For example if $\beta$ has trigonometric polynomial density of degree $D$, all input powers above $D$ pair to zero and its rank is at most $D+1$. A Haar marginal gives rank one.

<a id="part-schwarz-transfer-for-hankel-counts-at-rigidity-at-the-original-cost"></a>

#### (v) Rigidity at the original cost

There is also a consequence requiring no improved count or factorization theorem. Take $\gamma$ as in [Proposition 35.3.6(i)](#part-schwarz-transfer-for-hankel-counts-at-a-short-absolute-comparison). Let $0<b<1$ and $k\ge0$ be allowed to move along the extremal sequence in [Proposition 35.3.6(iii)](#part-schwarz-transfer-for-hankel-counts-at-realizing-the-comparison-at-an-extremal-test). Suppose

$$
n=n_{J_\beta}(b)<\infty,\qquad
             h[1+\log(1+n+k)]^\gamma\longrightarrow0.
$$

 For arbitrary $k$ additional linear tests on the individual factors as in [(3.5.45)](finite-budgets-and-relaxed-moments.md#equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests), we can achieve

<a id="equation-schwarz-transfer-for-hankel-counts-at-a-rigidity-at-the-original-cost"></a>

$$
\begin{aligned}
  &1=FG+UV,\quad h\|G\|_\infty=o(1),\qquad U=U(w),\\
  &\|U\|_\infty\le1,\quad\|V\|_\infty\le L=s+o(1),\\
  &\|UV/L-q\|_{2,\nu}^2+\|UV/L-q\|_{2,\tau}^2
                                    \le C_r b+o(1).
 \end{aligned}
\tag{35.3.52}
$$

 The factor $U$ is in the **opposite** coordinate from the wandering constraint. Both factors are polynomials and satisfy the tests exactly. Indeed impose also the $n$ equations of [Proposition 35.3.6(iv)](#part-schwarz-transfer-for-hankel-counts-at-necessary-one-variable-counts-for-factorization) on $U$, and apply [Proposition 3.5.6](finite-budgets-and-relaxed-moments.md#proposition-single-products-exact-moments-and-bounded-balanced-cuts) at the original cost $L=s+\epsilon$ with slack tending to zero sufficiently slowly. The hypothesis first beats the budget for each fixed slack. Put $P=UV/L$ and $f(a)=\int P\,d\mu_a$. Then $|c|=|f(0)|\le b$, $f(r)=r+o(1)$ by [(35.3.47)](#equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal), and $f'(0)=\int P\bar q\,d\nu$.

For $b\le1/2$, the Schur function $\psi(a)=(f(a)-c)/(a(1-\bar c f(a)))$ has $|1-\psi(r)|\le C_r b+o(1)$. The nonnegative harmonic function $1-\Re\psi$ has value at zero at most $(1+r)/(1-r)$ times its value at $r$, by the Poisson formula or Harnack. Thus $\Re f'(0)=(1-|c|^2)\Re\psi(0)\ge1-C_r b-o(1)$. Expanding the squared norm gives [(35.3.52)](#equation-schwarz-transfer-for-hankel-counts-at-a-rigidity-at-the-original-cost) for $\nu$. Use the bounded density of $\mu_r$ relative to $\nu$ and [(35.3.47)](#equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal) to include $\tau$. The bound at $b>1/2$ follows by enlarging $C_r$. In particular an extremal with slowly growing marginal counts down to $b\to0$ would force the same phase $q$ to admit all these factorizations in the physical second norm. The conclusion is not a uniform algebraic division of $q$ by $U$.

**Boundary of the argument.** At $L=s$ the inequality $LT_r(b)<1$ already fails at $b=0$ by equality. Indeed on the original extremal sequence any exact [(35.3.50)](#equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization) with $\|G\|_\infty h\to0$ and $P\in zA$ has $\liminf L\ge s$ by the same calculation at zero. This applies to the single-axis method if a factor is required to vanish along that whole slice. It is consistent with the unconditional bound of [Proposition 3.5.6](finite-budgets-and-relaxed-moments.md#proposition-single-products-exact-moments-and-bounded-balanced-cuts). Vanishing on the entire slice is an infinite-codimension requirement. No proof here forces a low-complexity marginal $\beta$ in an extremal sequence. The sharp examples in [Proposition 35.3.6(ii)](#part-schwarz-transfer-for-hankel-counts-at-a-disk-of-laws-and-a-sharp-singular-value-estimate) do not have verified small row action, and [(35.3.48)](#equation-schwarz-transfer-for-hankel-counts-at-a-realizing-the-comparison-at-an-extremal-2) compares a weighted kernel rather than the actual $J_\tau$. One can ask whether one can choose an extremal sequence whose marginal has a smaller count in [(35.3.51)](#equation-schwarz-transfer-for-hankel-counts-at-a-necessary-one-variable-counts-for-factorization-2), or use the large family of nearly real one-variable tests that would follow from all thresholds $b'<1$ to improve division on the wandering law.

<a id="proposition-variable-costs-of-ordered-cuts-and-local-spectral-counts"></a>

### Proposition 35.3.7. Variable costs of ordered cuts and local spectral counts (conditional)

We track the cost of [Lemma 41.2.4](tensor-powers-and-ordered-lifts.md#lemma-sublinear-gluing-by-ordered-cuts-of-a-carleson-density) as the exponent approaches its lower limit. The first method groups the exponential weights of [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts) into shells and sums the ordered lifts by parts. Their number can now vary without a hidden branching constant. A second, binary method does better close to the non-strict endpoint. We apply it to power transfer with an explicit dependence on the **original** one-slice budget. [Proposition 35.3.7(vi)](#part-variable-costs-of-ordered-cuts-and-local-rank-with-no-power-lower-bound-on-the-cost) and [Proposition 35.3.7(vii)](#part-variable-costs-of-ordered-cuts-and-consequences-and-limitations) give a spectral comparison for arbitrary increasing power-transfer costs, including costs slower than every positive power.

<a id="part-variable-costs-of-ordered-cuts-and-statements-and-inputs"></a>

#### (i) Statements and inputs

Fix $m\ge1,\ 0<\delta<1$. Use $A=A(\mathbb D^2)$ and all rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk. Norms of vectors are Euclidean. Constants may depend on $m,\delta$. Write $s=S_z(m,\delta)$ as in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers). For $0<\tau\le1$ put

<a id="equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs"></a>

$$
\begin{aligned}
 Q(\tau)&=1+\inf\{K\ge1:\ \forall F\ \exists V\in A^m,\
      \|V\|_\infty\le K,\ 1-FV\in zA,\ \|1-FV\|_\infty\le s+\tau\},\\
 \Lambda_\tau&=Q(\tau/16)+\log(e/\tau).
 \end{aligned}
\tag{35.3.53}
$$

 This is finite at each positive tolerance by definition and the finite slice bound. If $s<1$, uniform inversion follows from $V/(FV)$. Consider $s\ge1$ for the statements involving $Q$.

- The graph estimate [(41.2.44)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2) holds with $C_\gamma M^\gamma$ replaced by

  <a id="equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-2"></a>

  $$
  C M^{1-a_0}\log(eM)\,[\log(e\log(eM))]^2,\qquad
               a_0=\frac4\pi\arctan(1/S_0),
  \tag{35.3.54}
  $$

   where $S_0>1$ is the fixed centered disk bound from [(41.2.38)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products). Under $s\le1$ there is also the bound

  <a id="equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-3"></a>

  $$
  C\,\gamma^{-1}(1+K_{c\gamma}) M^\gamma
                        \qquad(0<\gamma\le1).
  \tag{35.3.55}
  $$

   Here $K_\epsilon$ is the **mask adjustment** cost in [Lemma 41.2.4(viii)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-sharp-recentering-and-its-limitation). We do not identify it with $Q(\epsilon)$.

- For $D>n\ge0$ integers put $L=1+\log(1+D/(n+1))$. At $s=1$, for every $0<\eta,\gamma\le1$ there are $G\in A^m,H\in A$ with

  <a id="equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-4"></a>

  $$
  z^n=FG+z^D H,\qquad \|H\|_\infty\le 1+\eta,\qquad
   \|G\|_\infty\le C(\Lambda_\eta+\gamma^{-2}\Lambda_{c\gamma^2} L^\gamma).
  \tag{35.3.56}
  $$

   The corresponding estimate at $s>1$ is [(35.3.67)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-4) below. These delay bounds use only [(35.3.53)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs) for the variable budget.

- Suppose for all $n,D,F$ the same power equation is available with terminal norm $\le M_*$ fixed and column bound $\mathcal B(L)$, where $\mathcal B:[1,\infty)\to[1,\infty)$ is nondecreasing. For arbitrary finite commuting contractions $S_1,S_2$, write $R=F(S_1,S_2)$ and $d(h)=\operatorname{rank}\mathbf1_{[0,h^2]}(RR^*)$. We obtain

  <a id="equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5"></a>

  $$
  \boxed{\quad d(h)\le e^{-T}d(L_0h)\quad
        \text{if } T\ge1,\quad 0<h\le c/\mathcal B(C T).\quad}
  \tag{35.3.57}
  $$

   The constants $c,C,L_0>0$ can be chosen using only $M_*$ and a fixed bound for the short lifts at $D\le2(n+1)$, besides $m,\delta$. We can always use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at slack one for the short lifts. No regular variation of $\mathcal B$ or positive lower growth exponent is required. At $s\le1$ there is a variant for every fixed $L_0>1$, with a near-contraction requirement on $M_*$.

For example, if $s=1$ and **additionally** $Q(\tau)\le C_\beta\tau^{-\beta}$ for some $\beta>0$, then on all such pairs of dimension $d\ge1$,

<a id="equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-6"></a>

$$
\|(RR^*)^{-1/2}\|\le
                C_\beta'[\log(e+\log d)]^{2+2\beta}.
\tag{35.3.58}
$$

 In [(35.3.56)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-4)–[(35.3.58)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-6) the notation $c,C$ allows different fixed positive constants at different occurrences. [Proposition 35.3.7(vii)](#part-variable-costs-of-ordered-cuts-and-consequences-and-limitations) gives estimates without any rate assumption on $Q$.

<a id="part-variable-costs-of-ordered-cuts-and-summation-over-shells-of-ordered-pairs"></a>

#### (ii) Summation over shells of ordered pairs

Work in $A$ or in $H^\infty(\mathbb D^2)$. Suppose a finite scalar list $p_0,\ldots,p_n$, $n\ge2$, satisfies

$$
p_j(1-p_i)=FW_{ij},\qquad \|W_{ij}\|_\infty\le B
                                  \qquad (0\le i<j\le n).
$$

 No diagonal products are assumed. Take a scalar function $b$ holomorphic on a neighborhood of the closed ranges and of $0,1$, with $b(1)=a,\ b(0)=-a,\ 0<a\le1$. On the ranges assume

$$
|\Re b|\le1,\qquad |b|\le U,\qquad
     \left|\frac{b-a}{1-p}\right|,\quad
     \left|\frac{b+a}{p}\right|\le V,\qquad U,V\ge1 ,
$$

 where $p$ is the argument and the quotients have their removable values. Then

<a id="equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs"></a>

$$
\begin{aligned}
 p_0-p_n&=FW+\sum_{j=1}^n h_j(p_{j-1}-p_j),\\
 \sum_j|h_j|&\le C n^{1-a}\log(en),\\
 \|W\|_\infty&\le C BUV n^{1-a}\log(en)
                     \min\{\log(en),(1-a)^{-1}\}.
 \end{aligned}
\tag{35.3.59}
$$

 At $a=1$ interpret the last inverse as infinity. Constants here are absolute. If every input product is given only up to scalar errors of norms at most $e_0$, the output identity is valid up to an error bounded by the last expression with $B$ replaced by $e_0$.

Take the least dyadic integer $N\ge n$. Write $u_i=b(p_i)$ for $0\le i\le n$ and extend it by $a$ on the left and $-a$ on the right. Set

$$
h_j=\exp\left(\frac12\sum_{\ell=2}^{2N-1}
              \frac{u_{j-\ell}-u_{j+\ell-1}-2a}{\ell}\right).
$$

 The omission of $\ell=1$ also occurs in [Proposition 9.7.2(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) and [Lemma 41.2.4(iv)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-leaving-out-the-nearest-two-indices). For $q\in\{2,4,\ldots,N\}$ let $E_{jq}$ be the exponent restricted to $q\le\ell<2q$, and $H_{jq}$ the exponential of the part with $\ell\ge2q$. Thus $H_{j1}=h_j$ with the same tail convention. Then

<a id="equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs-2"></a>

$$
h_j-1=\sum_{q\ge2} H_{jq} D_{jq} E_{jq},\qquad
          D_{jq}=\int_0^1 \exp(t E_{jq})\,dt
\tag{35.3.60}
$$

 by telescoping from outside in. All sums over $q$ here are dyadic through $N$.

We first check the two tail bounds

<a id="equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs-3"></a>

$$
|H_{jq}|\le C(N/q)^{1-a},\qquad
  \sum_{j=1}^n |H_{jq}|\le C N(q/N)^a\log(eN/q).
\tag{35.3.61}
$$

 The first follows from $|\Re u_i|\le1$. For the second, take the real step function $u$ with values $\Re u_i$ on the intervals of length one centered at the integers $-2N,\ldots,3N$, zero elsewhere. Evaluate all scalar functions at one fixed bidisk point. Set $d=2q,\ Z(z)=\int_{\mathbb R}u(t)/(z-t)\,dt$ on the upper half-plane. For $j-1\le x\le j$,

$$
\Re Z(x+\mathrm i d)=
          \sum_{\ell=d}^{2N-1}\frac{\Re u_{j-\ell}-\Re u_{j+\ell-1}}{\ell}
              +O(1).
$$

 The $O(d)$ nearest intervals have coefficients bounded by $1/d$, the paired coefficients for $\ell\ge d$ have errors $O(\ell^{-2}+d^2\ell^{-3})$, and the remaining intervals have distance $\gtrsim N$. This proves the comparison also for $d=2N$. In particular $|\Re Z|\le C\log(eN/q)$ there. Since $|\Im Z|\le\pi$, the positive harmonic function $\Re e^{\lambda Z}$ dominates $\cos(\pi\lambda)e^{\lambda\Re Z}$ for $\lambda=1/2-1/(4\log(eN/q))$. At $\mathrm i(d+N)$ its value is bounded by an absolute constant by support length. Use the Poisson integral from the line of height $d$, with density at least $c/N$ on $[0,n]$, as in [(26.1.23)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate). This bounds the integral of $e^{\lambda\Re Z}$ on that segment of the line by $C N\log(eN/q)$. Replacing $\lambda$ by $1/2$ costs an absolute factor by the bound for $\Re Z$. Multiplication by $\exp(-a\sum_{\ell=d}^{2N-1}1/\ell)\le C(q/N)^a$ proves [(35.3.61)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs-3).

For a fixed shell set $A_j=H_{jq}D_{jq}$. With $\Delta_j$ the forward difference,

$$
|A_j|\le C|H_{jq}|,\qquad
       |\Delta_j A_j|\le C(U/q)|H_{jq}|.
$$

 Indeed the sequences of coefficients $1/\ell$ restricted to the shell or the outer tail, extended by zero, have total variation at most $C/q$. Thus the exponents change by $O(U/q)$ and their real parts change by $O(1/q)$. The real part of $E_{jq}$ is bounded absolutely. The integral formula for differences of exponentials gives the two assertions without an exponential cost in $U$.

Let $d_j=p_{j-1}-p_j$. Every nonzero contribution to $E_{jq}d_j$ uses one of the identities

$$
\begin{array}{ll}
 (u_i-a)d_j=\dfrac{u_i-a}{1-p_i}F(W_{i,j-1}-W_{i,j})
                                            & (i\le j-2),\\[4pt]
 (-u_i-a)d_j=\dfrac{-u_i-a}{p_i}F(W_{j,i}-W_{j-1,i})
                                            & (i\ge j+1).
 \end{array}
$$

 Terms outside the original list vanish. For either side use $c_{ji}=\mathbf1_{q\le\ell<2q}/(2\ell)$ on the indicated pairs with $\ell=j-i$ or $i-j+1$, zero otherwise. Then $\sum_i c_{ji}\le C,\ \sum_i|\Delta_j c_{ji}|\le C/q$. For **fixed** $i$, sum the displayed first differences of lifts against $A_j c_{ji}$ by parts over $1\le j\le n$, extending absent lifts by zero. The divided factor depends only on $i$. Thus summing the costs over $i$ on both sides gives at most

$$
C B V\left(|H_{1q}|+|H_{nq}|+\frac Uq\sum_j |H_{jq}|\right)
         \le C B U V (N/q)^{1-a}\log(eN/q).
$$

 Here the absolute values are taken pointwise before taking the supremum. Summing in $q$ gives the last bound in [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs) by the geometric series or the number of shells. Use the negative of this lift of $\sum_j(h_j-1)d_j$ in [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs). The same linear calculation acts on scalar errors. This proves the claim.

<a id="part-variable-costs-of-ordered-cuts-and-binary-splitting-and-graph-consequences"></a>

#### (iii) Binary splitting and graph consequences

For strict products there is a useful binary alternative. At an interval $[a',c']$ of at least two differences take $j=\lfloor(a'+c')/2\rfloor$. Retain $p_{j-1}-p_{j+1}$ as two adjacent differences without weights. Give $p_{a'}-p_{j-1}$ weight $h_0(p_j)$, and $p_{j+1}-p_{c'}$ weight $h_1(p_j)$. Suppose the analytic scalar functions satisfy

$$
|h_0|+|h_1|\le R_0,\qquad
   |(1-h_0(p))/p|,\quad |(1-h_1(p))/(1-p)|\le D_0,\qquad
   R_0,D_0\ge1
$$

 on the ranges. The left discrepancy lifts by $W_{j-1,j}-W_{a',j}$ times the first divided factor. The right discrepancy uses $W_{j,j+1}-W_{j,c'}$ times the second. Empty sides cost zero. Thus all products are strict. Child intervals have at most half the original length. At length one use the single adjacent difference without recursion. The path weights at depth $l$ sum in modulus to at most $R_0^l$ pointwise, so there is a representation of the form [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs) with

<a id="equation-variable-costs-of-ordered-cuts-and-local-binary-splitting-and-graph-consequences"></a>

$$
\sum_j |h_j|\le C\log(en)R_0^{\lceil\log_2 n\rceil},\qquad
   \|W\|_\infty\le C B D_0\log(en)R_0^{\lceil\log_2 n\rceil}.
\tag{35.3.62}
$$

 Here $h_j$ in the displayed estimate denotes the resulting coefficient of the $j$-th difference.

For $|2p-1|\le1+\epsilon,\ 0<\epsilon\le1$, put $r=(1+\epsilon)^{-1},\ y=(2p-1)r$. Take

$$
h_0=\left(\frac{1-y}{1+r}\right)^2,\qquad
      h_1=\left(\frac{1+y}{1+r}\right)^2 .
$$

 They take value one at $p=0,1$, respectively. Their divided factors are bounded by an absolute constant by polynomial factorization. By $|y|\le1$ one can use $R_0=4/(1+r)^2\le e^\epsilon$, the last inequality following by differentiation in $\epsilon$ from zero.

**Applying both estimates.** Recall the hypotheses of [Lemma 41.2.4(v)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-sublinear-correction-of-smooth-data). There $f,G_0,D_0$ have bound $A_0>0$, $FG_0=f+D_0(x,y,B(x))$, $D_0(x,y,t(y))=0$, and the summed $\bar\partial_x$ derivatives of $G_0,D_0$ are bounded by $A_0\sigma(x)$. The pointwise cost of $\sigma$ is one against $1-|x|$ and its disk Carleson cost is $M\ge1$. Use the regularity and instance-dependent continuation in the last variable specified in that section. Here $B(x)$ denotes the Blaschke product. Take $n=\lceil\max(2,M)\rceil$, using [(41.2.35)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) for this integer. The masks [(41.2.38)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products) have endpoints 1 and 0 and strict lifts [(41.2.39)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2) with a fixed bound. Every adjacent target $f(p_{j-1}-p_j)$ has a pair of cost $C A_0$ in [(41.2.44)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2) by the derivative correction there. Therefore in a representation as in [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs), the total cost is at most

$$
C A_0\left(\|W\|_\infty+\sup_{x,y}\sum_j|h_j|\right).
$$

 Use the same last-variable continuation, dilation and individual correction as in [Lemma 41.2.4(v)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-sublinear-correction-of-smooth-data) to obtain algebra outputs for $f\in A$, allowing an additional $O(A_0)$. This works also for unimodular constant $t$.

Take $S=S_0(1+1/\log(en))$ and $b(p)=(4/\pi)\arctan((2p-1)/S)$. On the disk [(41.2.38)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products), the arctangent branch at zero gives $|\Re b|\le1$, with

$$
a=(4/\pi)\arctan(1/S)\ge a_0-C/\log(en),\qquad
       U,V\le C\log(e\log(en)).
$$

 Indeed use the logarithmic formula for arctangent at radius $S_0/S$, and bounded derivatives on fixed neighborhoods of $0,1$ in the $p$-plane, since the singularities are $(1\pm\mathrm i S)/2$. Away from those neighborhoods divide by the fixed lower bound on the distance to the relevant point. Now $a\le a_0<1$, so [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs) proves [(35.3.54)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-2).

Under $s\le1$ let $K_\epsilon\ge1$ be any common finite bound for the columns $Y_i$ in the truncated mask adjustment in [Lemma 41.2.4(viii)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-sharp-recentering-and-its-limitation) at tolerance $\epsilon$. To recall the uniformity, [(19.3.2)](adaptive-disk-observations.md#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) applies with the independent disk variable in both $F$ and the analytic part of [(41.2.47)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-3), keeping the second coordinate free. The mixed symbol then approximates $2\chi-1$, and only **after** substitution does the correcting analytic term have the original row as a factor. The singular-space normality hypothesis holds for the moving coordinate automorphisms by the slice identity with every positive slack, as in [Lemma 41.2.4(viii)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-sharp-recentering-and-its-limitation). The quotient estimate from [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) applied to sequences of individual masks supplies the common bound. The passage to untruncated masks increases it by at most a fixed constant, using agreement of derivatives on each compact subdisk before passing to a Montel subsequence. This avoids an estimate of the original density on the omitted collar.

For the adjusted $U_i$ one has $\|U_i\|\le C(1+K_\epsilon)$, with unchanged $\bar\partial_x U_i$, and $|2p_i-1|\le1+\epsilon$. The cost of [(41.2.39)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2) is at most **linear** in $1+K_\epsilon$. Indeed the preliminary column $\chi_j U_i-(1-p_i)U_j$ has this bound, and its derivative costs the same factor times $|\nabla\chi_i|+|\nabla\chi_j|$ since the new $p_i$ is bounded holomorphic. The correcting Jones integral is linear in that derivative with uniformly bounded coefficients. In the adjacent pairs of [Lemma 41.2.4(v)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-sublinear-correction-of-smooth-data) only the term $-f(U_{j-1}-U_j)$ changes, so their bounds are at most $C A_0(1+K_\epsilon)$ with the old derivative bounds. Applying [(35.3.62)](#equation-variable-costs-of-ordered-cuts-and-local-binary-splitting-and-graph-consequences) thus gives the factor

$$
C(1+K_\epsilon)\log(eM)\exp(C\epsilon\log M)
$$

 in place of $C_\gamma M^\gamma$. Choose $\epsilon=c\gamma$ with $c$ small, using $\log(eM)\le C\gamma^{-1} M^{\gamma/2}$, to prove [(35.3.55)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-3).

In particular the same replacements hold for [(41.2.34)](tensor-powers-and-ordered-lifts.md#equation-sublinear-gluing-by-ordered-cuts-of-a-graph-bound) with $M=1/p$ for targets bounded by $L_B^p$, or $M=M_B=1+\log(1/\inf L_B)$ for all unit targets, by [Lemma 41.2.4(vi)](tensor-powers-and-ordered-lifts.md#part-sublinear-gluing-by-ordered-cuts-of-application-checks-and-remaining-issue) with fixed multiplicative changes of $M$. No estimate on the degree of the last-variable polynomial is obtained.

<a id="part-variable-costs-of-ordered-cuts-and-what-the-single-slice-pays-for-a-bounded-ratio"></a>

#### (iv) What the single slice pays for a bounded ratio

For $D>n\ge0,\ D\le2(n+1),\ 0<\eta\le1$, there are algebra coefficients

<a id="equation-variable-costs-of-ordered-cuts-and-local-what-the-single-slice-pays-for"></a>

$$
z^n=FG+z^D H,\qquad
        \|H\|_\infty\le s+\eta,\quad \|G\|_\infty\le C\Lambda_\eta .
\tag{35.3.63}
$$

 Here the only use of power transfer with a constant left unspecified is [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at **fixed** slack one. We specify the dependence in the proof of [Theorem 2.8.2](duality-and-the-slice-norm.md#theorem-sharp-control-of-the-second-coefficient).

Put $d=D-n,\ \theta=c_s\eta,\ r=\exp(-\theta/d)$, with $0<c_s<1/2$ small enough that $e^\theta(s+\eta/8)\le s+\eta/2$. For $a=r\xi$, $|\xi|=1$, take

$$
c_a=1-FW_a\in(z-a)A,\quad
             \|c_a\|\le s+\eta/8,\qquad \|W_a\|\le 2Q(\eta/16)
$$

 continuously in $a$. Indeed use [(35.3.53)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs) after a disk automorphism for each starting choice at $a_0$. For $a$ close to $a_0$, divide that column by its scalar pairing with $F$ at $z=a$, uniformly close to one. This preserves the slice condition and gives the stated slack. Use a finite partition of unity on the parameter circle. Vanishing on the interior slice gives divisibility in $A$ by the local analytic difference quotient, continuous also in the parameter on each sufficiently small arc.

On $|z|=1$ use $P_a(z)=(1-r^2)z/((z-a)(1-\bar a z))$, the nonnegative Poisson density. As in [(38.2.29)](power-tests-and-norming-laws.md#equation-powers-and-projections-an-analytic-factor-with-a-prescribed), take normalized Haar averages in $\xi$,

$$
T=\int(z/a)^d P_a(z)c_a\,dm(\xi),\qquad
 V_j=\int (z^{d+j}/a^d-a^j)P_a(z)W_a\,dm(\xi).
$$

 Both poles at $z=a$ cancel in the respective formulas. This gives $T\in z^{d+1}A,\ V_j\in A^m$, with norms bounded by $s+\eta/2,\ C Q(\eta/16)$ by the torus test. Since $\int(z/a)^dP_a(z)\,dm(\xi)=1$ there by the Fourier coefficients of the Poisson kernel, the algebra error

$$
E_j=z^j(1-T)-FV_j=\int a^jP_a(z)(1-c_a)\,dm(\xi)
                           \quad (|z|=1)
$$

 satisfies $\|E_j\|\le C_s\exp(-\theta j/d)$. Take $j=\lceil C_s' d\,\eta^{-1}\log(e/\eta)\rceil$ sufficiently large for $(s+1)\|E_j\|\le\eta/2$. By [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) take

$$
z^n=FX+z^{D+j}Y,\qquad
           \|Y\|\le s+1,\quad \|X\|\le C\log(e/\eta),
$$

 using $(D+j)/(n+1)\le C_s\eta^{-1}\log(e/\eta)$. Then

$$
G=X(1-T)+z^D Y V_j,\qquad H=T/z^d+Y E_j
$$

 give [(35.3.63)](#equation-variable-costs-of-ordered-cuts-and-local-what-the-single-slice-pays-for) by direct multiplication. The norm of the quotient follows from the torus and its analyticity from the vanishing order.

<a id="part-variable-costs-of-ordered-cuts-and-independent-tolerances-in-the-delay-equation"></a>

#### (v) Independent tolerances in the delay equation

Fix $0<\eta,\tau\le1$, the first for the output coefficient and the second for intermediate masks. As in [Proposition 26.1.3(ii)](ordered-weights-and-exponents.md#part-an-explicit-exponent-for-delayed-division-delayed-division), form the increasing list from $n$ to $D$ by doubling, using $0\to1$ when needed and ending at $D$ without overshoot. It has $l\le C L$ intervals. For each positive index $i$ in the list use [(35.3.63)](#equation-variable-costs-of-ordered-cuts-and-local-what-the-single-slice-pays-for) at $i,2i$ with tolerance $\tau$, writing

$$
P_i=z^i H_i,\qquad z^i(1-P_i)=F G_i,\qquad
          \|H_i\|\le s+\tau,\quad \|G_i\|\le C\Lambda_\tau.
$$

 Use $P_0=H_0=1,\ G_0=0$ if needed. For $i\le j$, $P_j(1-P_i)$ lifts by $z^{j-i}H_j G_i$, of cost $C\Lambda_\tau$. For adjacent $i<j$ use $z^i=FX+z^jY$ from [(35.3.63)](#equation-variable-costs-of-ordered-cuts-and-local-what-the-single-slice-pays-for), whence

$$
P_i(1-P_j)=F H_i[X(1-P_j)+YG_j].
$$

 Thus $P_i-P_j$ lifts at the same order by subtracting the reverse product. All costs are linear in $\Lambda_\tau$.

Apply the ordered estimates to $P_n-P_D$ with the list reindexed consecutively. If $l=1$ use just the adjacent lift. Take a fresh $P_D'=z^D H_D'$ at tolerance $\eta$, with its own $G_D'$. The difference $P_D-P_D'$ lifts by $H_D G_D'-H_D'G_D$, of cost $C(\Lambda_\eta+\Lambda_\tau)$. Thus for a lift $J$ of $P_n-P_D'$ the outputs

<a id="equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation"></a>

$$
G=G_n+z^nJ,\qquad H=z^n H_D'
\tag{35.3.64}
$$

 give the power equation and $\|H\|\le s+\eta$. No factor depending on $L$ multiplies $\Lambda_\eta$.

For $s=1$ take $S=1+\tau,\ \alpha=1/S,\ d=(1-\alpha^2)^{1/2},\ b=\alpha/(1+d)$. For $|p|\le S,\ y=p/S$, use [(26.1.13)](ordered-weights-and-exponents.md#equation-an-explicit-exponent-for-delayed-division-and-binary-coefficients)

$$
h_0(p)=\left(\frac{1-\alpha y}{1-by}\right)^2,\qquad
 h_1(p)=\left(\frac{d}{1-by}\right)^2 .
$$

 Here $R_0=1+d$, by checking the sum of moduli on $|y|=1$. Take $D_0=C/\sqrt\tau$ in [(35.3.62)](#equation-variable-costs-of-ordered-cuts-and-local-binary-splitting-and-graph-consequences). For $h_0$, use $h_0(0)=1$, its uniform norm bound and the disk Schwarz estimate. For $h_1$, use $1-by-d=b\alpha(1-p)$ and $1-b\ge c d$, so

$$
\left|\frac{1-h_1(p)}{1-p}\right|
                \le b\alpha\,\frac{|1-by|+d}{|1-by|^2}\le C/d .
$$

 Since $d\asymp\sqrt\tau$, [(35.3.62)](#equation-variable-costs-of-ordered-cuts-and-local-binary-splitting-and-graph-consequences)–[(35.3.64)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation) give

<a id="equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-2"></a>

$$
\|G\|\le C\left(\Lambda_\eta+
          \Lambda_\tau\,\tau^{-1/2}\log(eL)
                          \exp(C\sqrt\tau\log L)\right).
\tag{35.3.65}
$$

 Taking $\tau=c\gamma^2$ for sufficiently small fixed $c$ proves [(35.3.56)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-4) by absorbing the logarithm at cost $C/\gamma$. Taking $\tau=(\log(eL))^{-2}$ instead gives

<a id="equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-3"></a>

$$
\|G\|\le C\left(\Lambda_\eta+
             [\log(eL)]^2\Lambda_{1/[\log(eL)]^2}\right).
\tag{35.3.66}
$$

 In particular, on any regular law with $T_z=M_z^*$ and unit $x$ with $\|M_F^*x\|=h$, [(35.3.64)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation) at $n=0$ gives

$$
(1+\eta)\|T_z^D x\|\ge1-h\|G\|.
$$

 This follows by applying the adjoint of the equation to $x$. For variable $D$, if $h\to0$ and $h[\log(eL)]^2\Lambda_{1/[\log(eL)]^2}\to0$, [(35.3.66)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-3) forces $\|T_z^D x\|\to1$, first fixing $\eta$ then decreasing it. With the extra polynomial hypothesis of [(35.3.58)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-6) this includes $\log\log(e^e+D)=o(h^{-1/(2+2\beta)})$.

For fixed $s>1$, apply [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs) with $S=s+2\tau$ and $b$ the strip map of [Proposition 26.1.4(iii)](ordered-weights-and-exponents.md#part-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights),

$$
b(p)=\frac4\pi\arctan\left(\frac{p/S-r}{1-rp/S}\right),\qquad
             r=\frac{1/S}{1+\sqrt{1-S^{-2}}}.
$$

 Thus $a=a(S)=(2/\pi)\arcsin(1/S)\ge a(s)-C_s\tau$. The argument of arctangent has modulus at most $1-c_s\tau$ on $|p|\le s+\tau$ by the automorphism formula and $r\le r(s)<1$. The derivative is uniformly bounded in fixed neighborhoods of $p=0,1$ since $s>1$. As in [Proposition 35.3.7(iii)](#part-variable-costs-of-ordered-cuts-and-binary-splitting-and-graph-consequences) this gives $U,V\le C_s\log(e/\tau)$. Since $1-a\ge1-a(s)>0$, [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs) and [(35.3.64)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation) give

<a id="equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-4"></a>

$$
\|G\|\le C_s\left(\Lambda_\eta+
        \Lambda_\tau[\log(e/\tau)]^2 L^{1-a(s)+C_s\tau}\log(eL)\right).
\tag{35.3.67}
$$

 In particular $\tau=1/\log(eL)$ retains $L^{1-a(s)}$ up to a fixed factor and the displayed separate costs. All formulas include a constant to account for $l\le C L$. The estimates may be minimized over $\tau$ with a fixed factor by choosing within twice the infimum.

<a id="part-variable-costs-of-ordered-cuts-and-local-rank-with-no-power-lower-bound-on-the-cost"></a>

#### (vi) Local rank with no power lower bound on the cost function

We give the changes to [Proposition 35.3.3(ii)](#part-a-localized-rank-estimate-at-the-delays-with-a-local-input-space)–[Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization) in detail. The polynomial degree and **number of short corrections** there must now both be allowed to grow. Simply replacing the fixed exponent by an exponent tending to zero in that proof gives no uniform result.

We prove [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5) also for separable Hilbert spaces and the enlarged square

$$
A'=RR^*+B',\qquad B'\ge0\ \text{bounded},\qquad
           N_i^*B'N_i\le B',\quad N_i=S_i^*,\quad i=1,2 ,
$$

 with $d(h)$ the count for $A'$. As in [Proposition 35.3.4(ii)](#part-weighted-singular-counts-and-one-hankel-an-enlargement-of-the-row-square), a statement with infinite count on the right is void. We first work with strict first contraction $\|S_1\|<1$. Use the dilation estimates [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space)–[(35.3.31)](#equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization) with its $A$ replaced by $A'$. In particular $P_u=\mathbf1_{[0,u^2]}(A')$, $D=\phi(A'/u^2)$, $\phi(v)=\log((v+2)/(v+1))$, $B=D^4,\ a=\phi(1)^4>0$. Here $u$ denotes the current short spectral threshold and $D$ in the rank argument denotes the filter. The shift in [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) is $N=N_1$. The signed metric formula there applies to $D^j$ for every finite $j$. Contractivity in the added form implies $\widehat b^* A'\widehat b\le \|b\|_\infty^2 A'$ for the adjoint of any scalar bidisk algebra multiplier, as proved in [Proposition 35.3.4](#proposition-weighted-singular-counts-and-one-hankel-orbit) by the matrix calculus on the completion for the $B'$-form and the original row commutation.

**A step at a prescribed order.** Let $0<d(u)\le d(H)<\infty$, $H\ge2u$, and take any sufficiently large integer $p$. Use

$$
K=\lceil e^{p^2}d(H)/d(u)\rceil,\qquad
     \epsilon=u\mathcal B(1+\log(2+2K))+u/H .
$$

 At indices $i=0,1,2,4,\ldots,\ l_i=\max(1,i)$ take the long equation at $n=i,\ D_{\rm power}=i+k l_i,\ K\le k\le2K$. Its parameter $L$ is at most $1+\log(2+2K)$. For $i>0$ take separate short equations at $i,2i$ with both coefficients uniformly bounded by fixed constants. Thus $T_i=N^i\widehat b_i,\ V_i=I-T_i,\ N^i V_i=\widehat J_i R^*$, with $T_0=I$, for short terminal and column coefficients $b_i,J_i$. As in [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) use $C_{ik}=N^{k l_i}P_H\widehat b_{ik}$ for the long terminal coefficient, selecting $k_i$ there. We claim there are fixed $u_*,\epsilon_*>0,\ p_*$ such that

<a id="equation-variable-costs-of-ordered-cuts-and-local-local-rank-with-no-power-lower"></a>

$$
u\le u_*,\quad \epsilon\le\epsilon_*,\quad p\ge p_*
       \quad\Longrightarrow\quad
       d((1+e^{-p/2})u)\ge (1+1/288)d(u).
\tag{35.3.68}
$$

Here are the uniformity checks for the growing order.

1. Put $r=p,\ J_0=2p$ in [(35.3.25)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each). For the polynomial $f$ there, fix the required small tolerance $\eta'>0$ and choose a fixed integer $b_0$ with $b_0\eta'\ge4$. Use

   $$
   f(t)=\sum_{k=p}^{b_0p}\binom{b_0p}k t^k(1-t)^{b_0p-k}.
   $$

    Then $0\le f\le1$ on $[0,1]$ and $t(1-f(t))\le\eta'$ for sufficiently large $p$. For $t\ge\eta'$ the complementary sum is at most $2^p(1-t/2)^{b_0p}$ by weighting its terms by $2^{p-k}$; for $t<\eta'$ the assertion is immediate. The absolute coefficient sum is at most $3^{b_0p}$ by expansion, and

   $$
   0\le f(t)\le 2^{b_0p}t^p\quad(0\le t\le1).
   $$

    Thus the degree $m_1=b_0p$ grows linearly and the factor in front of $t^p$ grows at most exponentially in $p$. The former polynomial choice in [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) with $r=p$ would give a bound of order $(C p t)^p$, unusable here when $p u$ is large.

2. In the signed metric representation before [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space), the degree $m_0=4p+2+b_0p$ still gives masses and densities $\exp(O_{b_0}(p\log(2+p)))$, by the bound $(Cj)^j$ for the absolute integral of the $j$-th jump density. In the proof of [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) we have $K\ge2^{J_0}$ for $p$ large, and an individual slot costs at most $4\cdot2^{J_0}$ choices of indices and shifts. Hence, with $\|Y\|_\Sigma^2=\sum_i\|Y_i\|_{\rm HS}^2$, the negligible errors after [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space)–[(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) are still bounded by

   $$
   \sqrt{d(u)}\,\exp(-p^2/2+O_{b_0}(p\log(2+p))).
   $$

    Indeed $(d(H)/K)^{1/2}\le \sqrt{d(u)}e^{-p^2/2}$. The same estimate with changed fixed constants survives summing the $2p$ corrections, the polynomial expansion, all words of length $O(p)$ in uniformly bounded families, and multiplication by any fixed exponential in $p$. We only apply the large signed-density bounds to errors with this small factor. The principal terms after shifting in [(35.3.24)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-3) use $D^j$ of norm at most one. For [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2), the loss from $P_H$ is at most $C u/H$ on input $D$ by the enlarged form inequality, and the long equation costs $C u\mathcal B(1+\log(2+2K))$ there. The comparison $T_i-C_{ik}^0=T_i(I-C_{ik}^0)-C_{ik}^0(I-T_i)$ before the insertion, $C_{ik}^0=N^{k l_i}\widehat b_{ik}$, uses only the two equations, commutation and the delay $k l_i\ge i$. The comparison at zero uses $T_0=I$.

3. For [(35.3.25)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each) the bound is $\|g_j\|\le C u(C\sqrt u)^j,\ 0\le j\le2p$, because $\|R^*P_{\sqrt u}\|\le\sqrt u$. We may keep $C\sqrt u\le1/2$. In particular the corrected $U'$ still differs from $VD$ by $O(u)$. In the shifted expansion proving [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2), the terms with $I-P_{\sqrt u}$ have multiplier norm at most $2^{b_0p}u^p$, since $\|D(I-P_{\sqrt u})\|\le u$. Sum the geometric bound on $g_j$, and use $C u(C^2 u)^p$ for $g_{2p}$. Consequently the principal bound in [(35.3.26)](#equation-a-localized-rank-estimate-at-the-reciprocal-correcting-the-short-side-after-each-2), and then for $XB^jY$ in [(35.3.27)](#equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of), is $C u(C_1u)^p$ with a constant $C_1$ depending on $b_0$ and the fixed coefficient norms. It is uniform in all the tested powers $j$. The shifts reach at most $2^{2p}l_i$, within [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space). All $X,Y,G=B-X,Z=G-Y$ from [Proposition 35.3.3(iv)](#part-a-localized-rank-estimate-at-the-a-spectral-projection-in-place-of-the-power) have fixed sup bounds since $0\le f\le1$. In particular their bounds may be fixed before choosing $b_0$.

4. The first estimate of [(35.3.27)](#equation-a-localized-rank-estimate-at-the-reciprocal-a-spectral-projection-in-place-of) is unchanged, with principal error at most $C(\epsilon+\eta'+u)$. Fix $\eta'$ and the admissible bounds on $\epsilon,u$ small enough that $Z=Z_0+Z_1$ with $\|Z_0\|_{\rm sup}\le a/(2e)$ and $Z_1$ negligible. In the expansion for $XW$, $W_i=\mathbf1_{[a/2,\infty)}(G_i)$, the $Z_0^p$ term after multiplying by $G^{-p}W$ costs at most $C e^{-p}$. The terms with $X(B-X)^jY$ cost at most $C u(C_2 u)^p$ in all, including the number of words, the other bounded factors, and $(2/a)^p$ from the spectral inverse. Every word contains a factor $XB^kY$ with $k\le p$. Now fix $u_*$ sufficiently small that $C_2 u_*\le e^{-1}$. This proves

   $$
   [B,W]=[X,W]\ \text{has sup bound } C e^{-p}
                          \text{ up to negligible error}.
   $$

    Thus one can separate $P_u$ and $I-P_{(1+e^{-p/2})u}$ in [Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization) with gap at least $c e^{-p/2}$ in $B$ by the derivative of $\phi^4$ on $[1,4]$. The projected error in $W P_u$ is at most $C e^{-p/2}$ up to negligible error, by the separated integral there.

5. On the normalized families of [Proposition 35.3.3(v)](#part-a-localized-rank-estimate-at-the-identifying-the-projection-on-low-inputs), the estimates [(35.3.29)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs)–[(35.3.31)](#equation-a-localized-rank-estimate-at-the-reciprocal-rank-growth-and-localization) have error bounded by

   $$
   C(\sqrt u+\epsilon+e^{-p/2})\sqrt{d(u)} .
   $$

    Indeed the negligible errors are bounded by $e^{-3p}\sqrt{d(u)}$ after choosing $p_*$ large enough. In the first pairing of [(35.3.29)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs) they may enter before a square root, still within this bound. The other tests of that section use the original short $V_i$, fixed powers of $D$ and a fixed separation $a/2$. The shrinking separation enters only in step 4 above. The estimate on the dyadic pieces $D_i'=E_i-E_{i^+}$ in [Proposition 35.3.3(vi)](#part-a-localized-rank-estimate-at-the-rank-growth-and-localization) costs $C(\epsilon+e^{-p/2})\sqrt{d(u)}$, by [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space)–[(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2). Thus the trace calculation there with $P'=P_{(1+e^{-p/2})u}-P_u$ gives

   $$
   \left(\frac16-C(u+\epsilon^2+e^{-p})\right)d(u)
                              \le\sqrt{2d(u)\operatorname{rank}P'}.
   $$

    The finite-rank conditions needed for this calculation follow from $d(H)<\infty$. In the infinite-dimensional case, the integrated estimates above can be taken on finite initial segments and passed by monotone convergence as in [Proposition 35.3.4(ii)](#part-weighted-singular-counts-and-one-hankel-an-enlargement-of-the-row-square). Choosing the left coefficient at least $1/12$ proves [(35.3.68)](#equation-variable-costs-of-ordered-cuts-and-local-local-rank-with-no-power-lower).

**Iteration.** Choose $L_0>4$ large enough that $2/L_0\le\epsilon_*/2$. Suppose $d(h)>e^{-T}d(L_0h)$ with the upper rank finite. Set $H=L_0h$ and

$$
p=p_*+\lceil4\log(e+T)\rceil .
$$

 At each threshold $u\in[h,2h]$, recompute $K$ with $u$. Then

$$
1+\log(2+2K)\le C(1+p^2+T)\le C' T .
$$

 Here $T\ge1$, and $p_*$ is fixed before $T$. Taking $h\le c/\mathcal B(C'T)$ with sufficiently small fixed $c$ ensures both smallness conditions of [(35.3.68)](#equation-variable-costs-of-ordered-cuts-and-local-local-rank-with-no-power-lower). Iterate up to the first crossing of $2h$, still below $H$. At least $(\log2)e^{p/2}$ steps are needed. Each increases the logarithm of rank by at least $\log(1+1/288)$, contradicting the bound $T$ on their total after enlarging $p_*$ once. This proves [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5) for strict first contraction. In general replace $S_1$ by $r S_1,\ r\uparrow1$, keeping $B'$. Polynomial approximation and contractivity give norm convergence of the enlarged squares. By the variational principle the limiting count at $h$ is at most the approximating count at $h'>h$, and the approximating count at $L_0 h'$ at most the limiting one at $L_0 h''$ for $h''>h'$, eventually. Taking $h<h'<h''<2h$ gives [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5) on doubling $L_0$ and halving $c$. This needs no uniform spectral gap.

**Closer relative thresholds.** Under $s\le1$, given $0<\alpha\le1$, the comparison [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5) holds at $L_0=1+\alpha$ provided $M_*\le1+\eta_0(\alpha)$ for some fixed positive $\eta_0(\alpha)$. Now constants may also depend on $\alpha$ and the costs of the fixed near-real short masks of [Criterion 35.1.4(ii)](#part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent). We detail the interaction with [Proposition 35.3.5(ii)](#part-rank-growth-in-every-fixed-relative-two-metrics-and-the-backward-lift)–[Proposition 35.3.5(iv)](#part-rank-growth-in-every-fixed-relative-carrying-the-change-through-the-rank-proof).

For strict first contraction and $H\ge(1+\alpha/2)u$, replace $D$ by $d_l(A'/u^2)$, $d_l(v)=1-(1-\phi(v)^l)^{\lceil\phi(1)^{-l}\rceil}$. Here $l$ is fixed before $p$. Use [Criterion 35.1.4](#criterion-ranks-in-narrow-singular-value-intervals) short masks at tolerance $\eta_0$, of bound $1+\eta_0$ and within $\eta_0$ of $[0,1]$ on the bidisk. As in [Proposition 35.3.5](#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non) the two adjoint coordinates are contractions for both metrics $I$ and $M=I+A'(A'+u^2 I)^{-1}$. Their calculus gives $\|[M,T_i]\|\le8\eta_0$ by the near-reality estimate in both metrics. This remains valid for the enlarged $A'$ since $N_i^* A' N_i\le A'$ is the only form condition needed. Put

$$
V=N^{k l_i},\quad U=\widehat b_{ik},\quad X=T_iD,\quad Y=UX .
$$

 Using $\|R^*D\|\le3u$ from the scalar filter bound in [Proposition 35.3.5](#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non), one has $\|VY-X\|\le e_0=C u\mathcal B(1+\log(2+2K))$ by the long equation and the delay in $T_i$, also at $i=0$. The backward comparison of [(35.3.41)](#equation-rank-growth-in-every-fixed-relative-interval-two-metrics-and-the-backward-lift-2) gives $\|[M,Y]\|\le C\sqrt{\eta_0+e_0}$. Indeed in either metric $M'$ use $\|Yv\|_{M'}\le(1+\eta_0)\|Xv\|_{M'}$ and expand the squared norm of $Yv-V^\dagger Xv$ for unit $v$, with the adjoint in that metric. It is $O(\eta_0+e_0)$. Use both comparisons and $[M,X]=[M,T_i]D$ to obtain the commutator.

Consequently $C_{ik}=V P_H U T_i$ gives the comparisons in [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2) with error bounded by

$$
C_{\eta_0}u+e_0+C\alpha^{-1}\sqrt{\eta_0+e_0}
              +8\left(\frac{\phi((1+\alpha/4)^2)}{\phi(1)}\right)^l .
$$

 This is [(35.3.42)](#equation-rank-growth-in-every-fixed-relative-interval-filter-and-truncation), by separating the $M$ spectra below $(1+\alpha/4)u$ and above $H$, using the filter on the rest. In [(35.3.22)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space) the extra factor $T_i$ has norm at most two. In step 2 above the signed metric degree changes by the fixed factor $\deg_\phi d_l$, hence the negligible bound retains its form with constants depending on $l$. In step 3 the bound on $g_j$ uses $C_{\eta_0}$ and $\|D(I-P_{\sqrt u})\|\le C u$, still giving a principal bound $C_{\eta_0}u(C_{1,\eta_0}u)^p$. In step 4 now $a=d_l(1)^4\ge1/16$ and the last separation is at least $c_l e^{-p/2}$ since $(d_l^4)'<0$ on $[1,4]$. In step 5 one can use $C\sqrt{C_{\eta_0}u}+C_l e^{-p/2}$ in place of $C(\sqrt u+e^{-p/2})$. The coefficient multiplying the error in [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2) remains absolute, by the norm bounds on $D,T_i,C_i$, the fixed lower bound for $a$ and the fixed separation $a/2$ in [(35.3.30)](#equation-a-localized-rank-estimate-at-the-reciprocal-identifying-the-projection-on-low-inputs-2).

Thus first fix the small tolerances in steps 1 and 4 and the required fixed smallness of the error in [(35.3.23)](#equation-a-localized-rank-estimate-at-the-reciprocal-delays-with-a-local-input-space-2). Take $l$ large, then $\eta_0$ and the permitted $e_0$ small, then $u_*$ small and $p_*$ large. With $H=(1+\alpha)h$ iterate to the first crossing of $(1+\alpha/4)h$, so $H\ge(1+\alpha/2)u$ at every input. The number of steps is at least $c_\alpha e^{p/2}$ and the contradiction is the same. For a general pair start with $\alpha/2$ in this strict argument and use $h<h'<h''$ with $(1+\alpha/2)h''<(1+\alpha)h$ in the limiting comparison. No uniformity as $\alpha\downarrow0$ is asserted.

<a id="part-variable-costs-of-ordered-cuts-and-consequences-and-limitations"></a>

#### (vii) Consequences and limitations

For finite dimension $d$, use $T=1+\log d$ in [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5). Since the count is integral, $d(h)=0$ for the indicated $h$. Thus

<a id="equation-variable-costs-of-ordered-cuts-and-local-consequences-and-limitations"></a>

$$
\|(RR^*)^{-1/2}\|
                   \le C\mathcal B(C(1+\log d)).
\tag{35.3.69}
$$

 The same profile gives a weighted Schatten comparison. Use $N_i=S_i^*$ on a separable Hilbert space, a bounded $H$ mapping into it and $D_0=HH^*$. For $1\le p<\infty$,

<a id="equation-variable-costs-of-ordered-cuts-and-local-consequences-and-limitations-2"></a>

$$
\|U\|_{\mathcal S_p}\le C\mathcal B(Cp)\|V\|_{\mathcal S_p},
   \quad
 \begin{array}{c|c|c}
   \text{condition for both }i&U&V\\ \hline
   N_i D_0 N_i^*\le D_0&H&R^*H\\
   S_i D_0 S_i^*\le D_0&(RR^*)^{-1/2}H&H .
 \end{array}
\tag{35.3.70}
$$

 Indeed use [Proposition 35.3.4(iii)](#part-weighted-singular-counts-and-one-hankel-comparing-two-singular-distributions) with [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5) in place of [(35.3.35)](#equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square). Writing $n_U(t)$ for the count of singular values at least $t$, this gives

$$
n_U(t)\le n_V(\lambda)+e^{-T}n_U(t/L_1)
           \quad\text{if }t/\lambda\ge C\mathcal B(C T).
$$

 For the first line use $B'=\lambda^2(D_0+t^2 I/(4L_0^2))^{-1}$ and $h=\sqrt2\lambda/t$ there. For the second line use the changed representation for $\lambda^2 D_0(\lambda^2 I+D_0)^{-1}$ in [Proposition 35.3.4(iii)](#part-weighted-singular-counts-and-one-hankel-comparing-two-singular-distributions) with the first comparison at $t/\sqrt2,2\lambda$. These changes cost only fixed factors in $L_1$ and in the threshold for $t/\lambda$. Take $T=1+p\log L_1$ with $L_1>1$, and $\lambda=t/(C\mathcal B(C T))$. Integrate against $p t^{p-1}dt$ and absorb $e^{-T}L_1^p<1/2$. As in [Proposition 35.3.4](#proposition-weighted-singular-counts-and-one-hankel-orbit) the left norm is finite whenever the right one is, by individual inversion. The same argument with a supremum gives the weak Schatten estimate.

At $s=1$ take [(35.3.65)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-2) with $\eta=1$ for the profile in [(35.3.69)](#equation-variable-costs-of-ordered-cuts-and-local-consequences-and-limitations)–[(35.3.70)](#equation-variable-costs-of-ordered-cuts-and-local-consequences-and-limitations-2). In particular, for every $0<\gamma\le1$ the factors on the right can be taken to be

$$
C\,\gamma^{-2}\Lambda_{c\gamma^2}\,(1+\log d)^\gamma,\qquad
     C\,\gamma^{-2}\Lambda_{c\gamma^2}\,p^\gamma ,
$$

 respectively. Constants outside $\Lambda$ are uniform in $\gamma$. This follows because the short coefficients in [(35.3.57)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-5) are fixed separately. Taking [(35.3.66)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-3) yields [(35.3.58)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-6) under the additional rate assumption there. At fixed $s>1$ one can instead take the profile [(35.3.67)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-4), for example with $\eta=1,\ \tau=1/\log(eL)$. The profiles used for these conclusions are nondecreasing, or one can minimize the nondecreasing profiles at constant $\tau$ pointwise and allow a factor of two for attainment. In the variable choice for [(35.3.67)](#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-4) the factor $L^{C_s\tau}$ can simply be replaced by $e^{C_s}$.

**Checks.** For a pair with $S_1^D=0$, the power equation at $n=0$ already gives $\|(RR^*)^{-1/2}\|\le \mathcal B(1+\log(1+D))$ by evaluating the right inverse. The rank calculation removes the nilpotence hypothesis at the cost of replacing $D$ by a dimension parameter inside the logarithm. For the commutator calculation the degree of the polynomial in step 1 and the largest shift $2^{2p}l_i$ both vary, while the length $K$ satisfies $\log K=O(T)$. An order proportional to $T$ instead of $\log(e+T)$ with the same $K$ prescription would fail this check. In the graph application, replacing $p_j$ by an adjusted mask does not justify a diagonal lift $p_j(1-p_j)$, which is why both [(35.3.59)](#equation-variable-costs-of-ordered-cuts-and-local-summation-over-shells-of-ordered-pairs) and [(35.3.62)](#equation-variable-costs-of-ordered-cuts-and-local-binary-splitting-and-graph-consequences) avoid it.

No rate for $Q(\tau)$ or $K_\epsilon$ has been established here. Even under the polynomial assumption of [(35.3.58)](#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs-6), the bound grows with dimension and allows the least singular value of a growing family of matrices to tend to zero. The first remaining issue for a bounded delayed cost at $s=1$ is control of the accumulated discrepancies in [(35.3.62)](#equation-variable-costs-of-ordered-cuts-and-local-binary-splitting-and-graph-consequences) as the levels increase. One possibility is to use the special factorization $W_{ij}=z^{j-i}H_jG_i$ of [Proposition 35.3.7(v)](#part-variable-costs-of-ordered-cuts-and-independent-tolerances-in-the-delay-equation) in the summation by parts of [Proposition 35.3.7(ii)](#part-variable-costs-of-ordered-cuts-and-summation-over-shells-of-ordered-pairs), in place of an independent supremum estimate of each term. Neither the non-strict slice bound nor strictness under hypothetical failure follows from these estimates.

<a id="section-one-shift-and-relative-spectral-intervals"></a>

## 35.4. One shift and relative spectral intervals

The one-shift comparison uses an inequality invariant under a single adjoint action. For finite multiplicity one can take any enlargement $L>s$. The sharpness claim for $s>1$ relies on extremal laws in that branch. The following section explains why a multiplicity loss is unnecessary.

<a id="proposition-a-large-sharp-block-in-the-weighted-wandering-test"></a>

### Proposition 35.4.1. A large sharp block in the weighted wandering test (conditional)

Assume positive approximation error. Use [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) and [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), [(3.1.1)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost)–[(3.1.3)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-3), [(3.1.8)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2), and [Theorem 11.4.7](semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test), [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test), [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts), [Proposition 35.3.3](#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent), [Proposition 35.3.4](#proposition-weighted-singular-counts-and-one-hankel-orbit) with their original gap. The cost of the column in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) precedes the choice of all the data. The issue here is an upper bound on the exceptional directions of [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). We show that if such directions persist then the actual matrix weight of [Proposition 35.3.4](#proposition-weighted-singular-counts-and-one-hankel-orbit) admits a very large family of nearly isometric input combinations. On the positive backward shifts the norm ratio is instead asymptotic to the reciprocal slice coefficient. This ratio is optimal on the entire delayed input space for a slightly augmented weight.

<a id="part-a-large-sharp-block-in-the-statements-and-normalization"></a>

#### (i) Statements and normalization

Fix the length and closed-bidisk gap, and suppose

$$
d=B_z>0,\qquad s=S_z>1,\qquad r=1/s,\quad d^2=1-r^2.
$$

 Fix any integer sequence $q=q(N)\to\infty,\ q=o(N^{1/4})$. Choose

$$
\gamma>1-(2/\pi)\arcsin r,\qquad h\downarrow0,\qquad
 D=D(h)\ge1,\qquad h[1+\log(2+D)]^\gamma=o(1).
$$

 For example one can take any $D=\lceil\exp(h^{-\kappa})\rceil$ with $0<\kappa<1/\gamma$. For each $h$ and all sufficiently large $N$ depending on it there are admissible data of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with

<a id="equation-a-large-sharp-block-in-the-weighted-statements-and-normalization"></a>

$$
\inf_{|v|=1}\|P_h Vv\|\ge d-o(1),\qquad
 V=(a,aw,\ldots,aw^{q-1}):\mathbb C^q\longrightarrow W,
\tag{35.4.1}
$$

 where $z=t^N,w=t^{N+1}$, $p=|a|^2$, and $X,W,R,P_h$ are as in [Lemma 35.1.1](#lemma-many-simultaneous-copies-of-the-weighted-spectral-test). The error notation throughout means a bound tending to zero by taking $N$ sufficiently large at each step of the sequence $h\downarrow0$. In particular no growth rate of $N$ uniform in the base data is assumed.

Use the isometric polar factor $Y=(y_0,\ldots,y_{q-1})$ of $P_h V$, rows $Q_i=F_i(S_1,S_2)^*Y$, and

$$
M=I+Y^*Y+h^{-2}\sum_i Q_i^*Q_i,\qquad H b=P_X(Yb).
$$

 Here $M$ is a pointwise weight, $Y$ both a row of scalar functions and a map to $X$, and the domain is the $M$-weighted closure of vector polynomials in $\bar z,\bar w$. Write $\mathcal Y_z$ for the closure of those divisible by $\bar z$. There are subspaces of dimensions at least

<a id="equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-2"></a>

$$
\begin{array}{c|c|c}
     &\text{dimension}& \|Hb\|/\|b\|_M\\ \hline
      \text{full domain}&(1-o(1))q&1+o(1)\\
      \mathcal Y_z &(1-o(1))q^2D&r+o(1)
 \end{array}
\tag{35.4.2}
$$

 with uniform ratios on nonzero inputs. In both cases

$$
\|R^*H b\|=o(h)\|b\|_M .
$$

 Moreover on the second subspace the same ratio holds with $M$ replaced by

<a id="equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-3"></a>

$$
M'=M+\eta^{-1}E^* E,\qquad
       \eta\downarrow0,\qquad
       \left\|\int (M'-M)\,dm\right\|_{\rm op}=o(1) .
\tag{35.4.3}
$$

 For this weight, on **every** delayed input,

<a id="equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-4"></a>

$$
\|H b\|^2+(r^2+\eta)h^{-2}\|R^*H b\|^2
                   \le (r^2+\eta)\|b\|_{M'}^2.
\tag{35.4.4}
$$

 In [(35.4.4)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-4) one uses the $M'$-closure. We do not claim that the small integrated difference in [(35.4.3)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-3) is small on arbitrary inputs. The estimates concern a selected family of admissible tests, not every family with [(35.4.1)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization).

<a id="part-a-large-sharp-block-in-the-selection-and-the-common-multiplier"></a>

#### (ii) Selection and the common multiplier

Choose a fixed base $F_*,\rho_*$ at each $h$ as in [Lemma 35.1.1(iii)](#part-many-simultaneous-copies-of-the-weighted-simultaneous-transfer-at-unchanged-budget) within $o(1)$ of the worst error at budget $h^{-2}$, then substitute $z^q,w^q$ in both. This leaves the original length and gap, preserves the moments and meets the envelope for all sufficiently large $N$. [(35.1.4)](#equation-many-simultaneous-copies-of-the-weighted-spectral-simultaneous-transfer-at-unchanged-budget), at this fixed budget before increasing $N$, gives

$$
(d-o(1))|v|\le\|P_{h^2}Vv\|\le\|P_h Vv\|\le(d+o(1))|v|.
$$

 The first comparison uses inversion above $h^2$, the last [(35.1.3)](#equation-many-simultaneous-copies-of-the-weighted-spectral-a-uniform-upper-estimate-on-the) with budget $h^{-1/2}$. For clarity, $V$ is isometric by averaging and the absence of frequency aliases. It takes values in $W$ since the pre-truncation degree is below the conductor and the tests against $z^{1+i}w^{j-\ell}\rho,\ i,j\ge0,\ 0\le\ell<q$, have lower frequencies above $-N$. Of the resonance lattice only zero can contribute, and the surviving torus integral is zero by the base moment constraint. In particular the unshifted $a$ is wandering. From

$$
Y=P_hV(V^*P_hV)^{-1/2},\qquad V^*Y=dI+o(1),
     \qquad \|(P_h-P_{h^2})V\|_{\rm op}=o(1)
$$

 we get the preimages of norm at most $(d-o(1))^{-1}$ and $\|R^*Y\|_{\rm op}=o(h)$.

Apply [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at the **base** with initial exponent zero and final exponent $D+1$. Choose slack slowly decreasing to zero so that the cost times $h$ tends to zero. After the same power substitution this gives

$$
P=r_h(1-FG)\in z^{q(D+1)}A,\quad \|P\|_\infty\le1,\quad
    r_h\to r,\qquad h\|G\|_\infty=o(1).
$$

 There is no logarithmic charge for $q$. Regard $P$ also as a multiplier on the curve. By the truncated calculus $P(S_1,S_2)^*Y=rY+o(1)$ in operator norm. In physical $L^2(dm)$, $PY$ is orthogonal to $V$ by wandering and truncation. For every unit vector $v$,

$$
\|(Y-dV)v\|^2=r^2+o(1),\qquad
 \langle PYv,(Y-dV)v\rangle=r+o(1),\qquad \|PYv\|\le1.
$$

 Hence

<a id="equation-a-large-sharp-block-in-the-weighted-selection-and-the-common-multiplier"></a>

$$
E=(1-rP)Y-dV,\quad \|E:\mathbb C^q\to L^2\|=o(1),
    \qquad
    \left\|\int (1-|P|^2)Y^*Y\,dm\right\|=o(1).
\tag{35.4.5}
$$

 Choose $\eta\downarrow0$ with $\eta^{-1}\|E\|_{\rm op}^2=o(1)$. This proves [(35.4.3)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-3). On delayed inputs $P_X(Vb)=0$ by wandering. Consequently

$$
\|H b\|\le r\|Yb\|_2+\|Eb\|_2,\qquad
 \|R^*H b\|^2\le\sum_i\|Q_i b\|_2^2 .
$$

 The latter is [Proposition 35.3.4(v)](#part-weighted-singular-counts-and-one-hankel-a-single-adjoint-orbit-on-the-actual-curves), using that $Yb$ has no frequencies at or above the conductor before projection. Cauchy–Schwarz proves [(35.4.4)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-4).

<a id="part-a-large-sharp-block-in-the-many-correlated-inputs"></a>

#### (iii) Many correlated inputs

Set $Z_\ell=d a w^\ell/(1-rP)$. For $0\le\ell<q$ and $0\le k\le qD$ use the actual vector polynomials

$$
b_{k\ell}=\frac{\bar z^k}{q-\ell}
                     \sum_{j=\ell}^{q-1}\bar w^{\,j-\ell} e_j .
$$

 Their unweighted squared norms are $1/(q-\ell)$. Jensen on this sum and [(35.4.5)](#equation-a-large-sharp-block-in-the-weighted-selection-and-the-common-multiplier) give, uniformly,

<a id="equation-a-large-sharp-block-in-the-weighted-many-correlated-inputs"></a>

$$
\|Y b_{k\ell}-\bar z^k Z_\ell\|_2^2+
 h^{-2}\sum_i\|Q_i b_{k\ell}\|_2^2+
 \eta^{-1}\|E b_{k\ell}\|_2^2=o(1).
\tag{35.4.6}
$$

 For the first summand use $y_j-Z_j=E_j/(1-rP)$. The mean of $1/(q-\ell)$ over $\ell$ tends to zero. This is why the identity in the original weight need not cause a fixed loss. The parent terms are small here because the narrower spectral projection retained the entire witness space.

The family $(\bar z^k Z_\ell)_{k,\ell}$ is the image of an orthonormal basis under a contraction, and all its squared norms are $1-o(1)$. The same is true with $Z_\ell$ replaced by $P Z_\ell$. Indeed each of

$$
\frac{d^2}{|1-rP|^2},\qquad \frac{d^2|P|^2}{|1-rP|^2}
 \quad\text{is dominated by}\quad
        \frac{1-r^2|P|^2}{|1-rP|^2}
        =1+2\Re\sum_{n\ge1}r^n P^n .
$$

 With the last weight the functions $\bar z^k a w^\ell$ have exactly identity Gram matrix. At weight one this follows by the isometry of $V$ and wandering for nonzero shift differences. In the series every positive $P^n$ still has a strictly positive first power after any difference of shifts, and the conjugate terms vanish by reversal. The diagonal losses are $o(1)$ since $\int (1-|P|^2)|a|^2\,dm=o(1)$ by [(35.4.5)](#equation-a-large-sharp-block-in-the-weighted-selection-and-the-common-multiplier) at $j=0$.

For $k=0$ the outputs are $Z_\ell+o_{L^2}(1)$, because $Z_\ell=y_\ell+o_{L^2}(1)$. For $k\ge1$ they are

$$
H b_{k\ell}=r\bar z^k P Z_\ell+o_{L^2}(1).
$$

 Indeed the backward shifts of $a w^\ell$ project to zero. Also $\bar z^k P Z_\ell\in a H^2_{\Gamma_N}$ by divisibility, and its tail at or above the conductor has norm $o(1)$ by $r\bar z^k P Z_\ell=\bar z^k(Z_\ell-d a w^\ell)$ and the approximation by $y_\ell$. [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget) identifies the remaining part with its projection to $X$. No cancellation of an undivided delay has been used.

Finally handle the two lists $k=0$ and $k\ge1$ separately. For a list of length $L$, the positive Gram deficits of the model contractions have trace $o(L)$. The synthesis operators of all the errors in [(35.4.6)](#equation-a-large-sharp-block-in-the-weighted-many-correlated-inputs), the unweighted input term, and the output errors have squared Hilbert–Schmidt norms $o(L)$. Remove the spectral space of the sum of these positive input squares and deficits above a threshold tending sufficiently slowly to zero. This removes $o(L)$ dimensions and makes every error uniformly small in operator norm on the remainder. There the actual inputs have both weighted norms $1+o(1)$ on unit coefficients and so give an injective parametrization. This proves [(35.4.2)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-2) including the row estimate.

<a id="part-a-large-sharp-block-in-the-checks-and-gap"></a>

#### (iv) Checks and gap

Using only the $q$ constant inputs would pay at least the identity term in $M$. Retaining only the first term of each sum for $b_{k\ell}$ would pay it again on the shifts. Conversely deleting $M'-M$ in [(35.4.4)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-4) would require control of $Eb$ on all delayed inputs that [(35.4.5)](#equation-a-large-sharp-block-in-the-weighted-selection-and-the-common-multiplier) does not furnish. A rank estimate at a threshold strictly above $r$ on the augmented delayed part would be compatible with all these calculations.

[(35.3.19)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-2) and [(35.3.37)](#equation-weighted-singular-counts-and-one-hankel-orbit-a-single-adjoint-orbit-on-the) require large counts at lower thresholds. Even the stronger rectangle here can fit below the conductor because $N$ follows the chosen base pair and $D$. [Proposition 35.3.5](#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non) at $s\le1$ is not used. What is missing is a uniform incompatibility of these nearly norm-preserving directions with a gapped analytic parent. One test is to use the full pointwise square identity of [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost) on extremal laws in place of the added error weight, and estimate the dimension of the part where the upper bound is nearly attained.

<a id="proposition-schatten-comparison-under-one-shift"></a>

### Proposition 35.4.2. Schatten comparison under one shift

[(35.3.33)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons-2) gives a comparison under two inequalities on the weight. For the adjoint problem at $2\le p<\infty$, one of them suffices. The proof uses long blocks of a Hankel matrix, with a base exponential in $p$ so that the passage to all blocks costs an absolute constant. The estimate is useful even when the second coordinate does not act on the input. It does not assert [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons) under this weaker hypothesis.

<a id="part-schatten-comparison-under-one-shift-result"></a>

#### (i) Result

Fix length $m$, gap $0<\delta<1$ on the entire closed bidisk, and commuting contractions $S_1,S_2$ on a separable Hilbert space $\mathcal X$. For an algebra row with $\delta\le |F|\le1$ use

$$
R=F(S_1,S_2),\qquad N=S_1^* .
$$

 Use any fixed available constants $M,M_1\ge1,\ \gamma>0$ of [(35.3.18)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results), so uniformly for all parents and integers $v>u\ge0$

$$
z^u=FG+z^v b,\quad \|b\|_\infty\le M,\quad
  \|G\|_\infty\le M_1[1+\log(1+v/(u+1))]^\gamma .
$$

 In particular [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) gives any $\gamma>1-(2/\pi)\arcsin(1/S_z)$ when $S_z\ge1$. If $S_z<1$ uniform inversion immediately gives the comparison.

Let $H:\mathcal D\to\mathcal X$ be bounded and suppose just

$$
N H H^*N^*\le HH^* .
$$

 Then, with constants independent of dimensions, $p$, the parent and $H$,

<a id="equation-schatten-comparison-under-one-shift-result"></a>

$$
\boxed{\displaystyle
     \|H\|_{\mathcal S_p}\le C p^\gamma\|R^*H\|_{\mathcal S_p},
                \qquad 2\le p<\infty.}
\tag{35.4.7}
$$

 The same holds for the norm

$$
\|H\|_{p,\mathrm w}=
        \sup_{n\ge1} n^{1/p-1/2}
                  \left(\sum_{j=1}^n s_j(H)^2\right)^{1/2} .
$$

 At $p=2$ this is the Hilbert–Schmidt norm. At $p>2$ it is equivalent to the usual weak norm with equivalence loss at most $(1-2/p)^{-1/2}$. For every positive trace-class $D$ with $N D N^*\le D$ this gives

<a id="equation-schatten-comparison-under-one-shift-result-2"></a>

$$
\operatorname{tr} D\le C\operatorname{tr}(RR^*D).
\tag{35.4.8}
$$

 There is no assumption on $S_2^*D S_2$. Either coordinate can be used by symmetry.

In the proof $\|\cdot\|_*$ denotes either norm in [(35.4.7)](#equation-schatten-comparison-under-one-shift-result). We may assume the right side finite and hence the left side finite by individual algebra inversion, without using its constant in any estimate. In particular the operators are compact. We can discard any superfluous input kernel. The two-contraction calculus used below is that of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) and [Proposition 35.3.4(i)](#part-weighted-singular-counts-and-one-hankel-two-weighted-comparisons).

<a id="part-schatten-comparison-under-one-shift-shift-reduction"></a>

#### (ii) Shift reduction

There is a contraction $T$ with $NH=HT$, by extending $H^*x\mapsto H^*N^*x$ continuously and by zero on the remaining complement, then taking adjoints. Dilate $T$ to an isometry $U$ on a space containing $\mathcal D$, with $P_{\mathcal D}U=T P_{\mathcal D}$. Explicitly send $(x,d_0,d_1,\ldots)$ to $(Tx,(I-T^*T)^{1/2}x,d_0,d_1,\ldots)$ using copies of the defect space. Replace $H$ by $H P_{\mathcal D}$, preserving all nonzero singular values in both norms. Thus $NH=HU$.

Split the isometry as its unitary part and its unilateral shift part by orthogonal differences of successive ranges. Each part is estimated separately. On the unitary part $H_0$, put $A=H_0^*H_0$ and write $U_0$ for the restricted unitary. Then $U_0^* A U_0\le A$ implies equality by compactness. Indeed the positive top eigenspace of the smaller operator must lie in the top eigenspace of the larger and their dimensions agree. Continue on the complement, accounting for all positive eigenvalues. Thus $U_0$ preserves the finite-dimensional positive eigenspaces of $A$, and $H_0$ sends an eigenbasis there to eigenvectors of $N$ with unimodular eigenvalues. Such eigenspaces of $N$ are orthogonal for different eigenvalues and invariant under $S_2^*$ by commutation. On the eigenspace for $\bar\zeta$, the restriction of $R^*$ is the adjoint disk calculus of $F(\zeta,\cdot)$ at the adjoint of the restricted $S_2^*$. The uniform one-variable inverse gives a lower bound $c_{m,\delta}>0$ there, also on the orthogonal sum since the image components stay in their respective eigenspaces. This proves the desired estimate on $H_0$.

On the remaining part keep the symbol $H$ and identify its input with $\ell^2(\mathbb N_0;\mathcal E)$ with right shift $U$. Then $N^l H x=H U^l x\to0$ for every $x$ by weak convergence and compactness. The map

$$
J y=\big((I-N^*N)^{1/2}N^i y\big)_{i\ge0}
$$

 is isometric on the closure of the range of $H$ by telescoping. Hence $JH$ has the same singular values as $H$ and is a block Hankel matrix, since its $(i,j)$ block is $(I-N^*N)^{1/2}N^{i+j}H|_{\mathcal E_0}$. The output defect dimension need not equal the input multiplicity.

<a id="part-schatten-comparison-under-one-shift-two-block-estimates"></a>

#### (iii) Two block estimates

For disjoint column blocks $P_j$,

<a id="equation-schatten-comparison-under-one-shift-two-block-estimates"></a>

$$
\|\bigoplus_j L P_j\|_*\le\|L\|_*
\tag{35.4.9}
$$

 where $LP_j$ denotes restriction to the block. Indeed its input square after the direct sum is a pinching of $L^*L$, with possible compression. For finitely many blocks average diagonal sign changes and use either the Schatten $p/2$ norm or the sum of the first $n$ eigenvalues. Pass to finite sections for countably many blocks. The row version follows by adjoints. Thus retaining rectangles with mutually disjoint row blocks, or mutually disjoint column blocks, then taking their direct sum, is contractive. The norms are unitarily invariant and obey the triangle inequality, the latter for the weak version by the supremum over input subspaces of dimension $n$ in the Hilbert–Schmidt norm. Repeating an operator $L$ in a direct sum $k$ times increases the norm by **at least** $k^{1/p}$, by using $kn$ terms in the weak formula.

Choose an integer $B=\lceil 8^p\rceil$ and index blocks by

$$
I_{-1}=\{0\},\qquad I_j=[B^j,B^{j+1})\cap\mathbb Z
                                \quad(j\ge0),
$$

 with corresponding input projections $P_j$. For a block Hankel matrix $L$,

<a id="equation-schatten-comparison-under-one-shift-two-block-estimates-2"></a>

$$
\|L\|_*\le C_0\|\bigoplus_j L P_j\|_*
\tag{35.4.10}
$$

 with an absolute $C_0$. To see this, split by the **signed** difference of the two block indices. The norm on one such block diagonal equals the norm of the direct sum of its rectangles. The three differences of size at most one cost at most the right side without $C_0$, each. At absolute difference $g\ge2$, let $j$ be the larger index and $a=B^j$. Translate the smaller block forward by $l$ and the larger backward by $l$, where $a/4\le l\le a/2$ is integral. Each rectangle is unchanged after identification, since the sum of the two indices is unchanged entrywise. The shorter index interval has length at most $B^{j-g+1}$, also for index $-1$. We can use $k=\lfloor B^{g-1}/8\rfloor$ such translates with the shifted short intervals disjoint. Every translated input interval lies in $[a/4,Ba)$, hence within the union of blocks $j-1,j$.

For fixed $j$, the direct sum of the $k$ rectangles is therefore contractively bounded in [(35.4.9)](#equation-schatten-comparison-under-one-shift-two-block-estimates) by the restriction to the two input blocks, using disjoint rows if the short interval was on the output and disjoint columns otherwise. More precisely these are block pinching and compression operations on each such restricted matrix, so the same estimate applies to the direct sum over $j$. Splitting the two-block inputs by the triangle inequality costs at most twice $\|\bigoplus_j L P_j\|_*$, since either list of single input blocks has no repetition. Dividing by $k^{1/p}$ bounds this signed diagonal by $2\cdot16^{1/p}B^{-(g-1)/p}\|\bigoplus_j L P_j\|_*$. The series over both signs is summable with absolute constant. The sum gives $L$ by entrywise identification, or use finite sections followed by the singular value variational principle. This proves [(35.4.10)](#equation-schatten-comparison-under-one-shift-two-block-estimates-2).

<a id="part-schatten-comparison-under-one-shift-transferring-the-column-blocks"></a>

#### (iv) Transferring the column blocks

Put $K=\lceil(8M)^p\rceil$. For each $j\ge0$ write $a=B^j,\ u=\lfloor a/2\rfloor$. Use $K$ integer shifts

$$
L_{jl}=(K+l)Ba,\quad 0\le l<K,\qquad v=u+L_{jl}.
$$

 For index $-1$ take $u=0,\ L_{-1,l}=K+l$. In every case $v/(u+1)\le 1+4KB$. The adjoint of the power transfer followed by $H$ gives

$$
H U^u=\widehat G R^*H+\widehat b H U^v ,
$$

 where the hats denote adjoints of the evaluated multipliers and the coefficients may depend on $j,l$. Restrict to the input interval $I_j-u$, thereby estimating the original block $H P_j$ in terms of $(R^*H)|_{I_j-u}$ and $H|_{I_j+L_{jl}}$, with harmless isometric relabeling. All $\|\widehat G\|\le C p^\gamma$ and $\|\widehat b\|\le M$.

The intervals $I_j-u$ are disjoint within each parity of $j$ (index $-1$ is also disjoint from the positive slots). The intervals $I_j+L_{jl}$ are disjoint over **all** $j,l$, since at given $j\ge0$ their lengths are less than $Ba$, they lie between $KBa$ and $2KBa$, and the singleton list is below $2K$. Taking direct sums for all $j,l$ and using [(35.4.9)](#equation-schatten-comparison-under-one-shift-two-block-estimates) therefore yields

<a id="equation-schatten-comparison-under-one-shift-transferring-the-column-blocks"></a>

$$
K^{1/p}\|\bigoplus_j H P_j\|_*
       \le C p^\gamma K^{1/p}\|R^*H\|_*+ M\|H\|_* .
\tag{35.4.11}
$$

 For the weak norm the upper bound for $K$ repetitions used here is also exactly $K^{1/p}$. For $n/K$ nonintegral, the partial sum of repeated squares equals $K$ times the linearly interpolated partial sum at $n/K$. This is bounded by $K\|L\|_{p,\mathrm w}^2(n/K)^{1-2/p}$ by concavity, including the first segment from zero.

For absorption one can replace $8M$ in $K$ by $8(1+C_0)M$, which leaves every cost estimate unchanged up to a fixed multiplicative constant. Apply [(35.4.10)](#equation-schatten-comparison-under-one-shift-two-block-estimates-2) to $JH$, noting that $J$ preserves the norm on each input block, and absorb $C_0 M K^{-1/p}\|H\|_*$. This proves [(35.4.7)](#equation-schatten-comparison-under-one-shift-result) by adding the unitary part. Use $H=D^{1/2}$, $p=2$ for [(35.4.8)](#equation-schatten-comparison-under-one-shift-result-2).

<a id="part-schatten-comparison-under-one-shift-a-check-on-a-single-orbit-and-the-limitation"></a>

#### (v) A check on a single orbit and the limitation

For $x\in\mathcal X$ put $H_x e_j=N^j x$. When the right side is finite, [(35.4.8)](#equation-schatten-comparison-under-one-shift-result-2) implies

<a id="equation-schatten-comparison-under-one-shift-a-check-on-a-single-orbit"></a>

$$
\sum_{j\ge0}\|N^j x\|^2
               \le C\sum_{j\ge0}\|(N^{\oplus m})^j R^* x\|^2.
\tag{35.4.12}
$$

 Individual inversion gives finiteness on the left first. Independently apply [(35.3.18)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) with $u=j-\lfloor j/2\rfloor,\ v=u+K(j+1)$ to $N^{\lfloor j/2\rfloor}x$. Upon squaring and summing, the row terms have bounded duplication and the delayed terms at indices $j+K(j+1)$ sum to at most $1/(K+1)$ of the full left side by monotonicity. Taking $K+1>4M^2$ gives [(35.4.12)](#equation-schatten-comparison-under-one-shift-a-check-on-a-single-orbit).

Increasing the block base with $p$ is essential to this proof of the exponent. Keeping a fixed dyadic base in [(35.4.10)](#equation-schatten-comparison-under-one-shift-two-block-estimates-2) would give a loss of order $p$ by the same summation. Neither [(35.4.7)](#equation-schatten-comparison-under-one-shift-result) nor [(35.4.12)](#equation-schatten-comparison-under-one-shift-a-check-on-a-single-orbit) compares the operator norms at $p=\infty$. In the wandering problem one must still control how much singular mass of the one-coordinate orbit is carried by the actual parent terms at remote indices. A related question concerns the exact extremal identity of [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost) with this orbit, including changes of disk center and earlier shifts.

<a id="proposition-relative-singular-counts-under-one-shift"></a>

### Proposition 35.4.3. Relative singular counts under one shift (conditional)

The one-axis hypothesis of [Proposition 35.4.2](#proposition-schatten-comparison-under-one-shift) also suffices in the adjoint case of [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons), with a fixed enlargement. We use a finite-index invariant subspace and a Hankel approximation, proving the needed versions below. Neither invariance nor approximation is asserted for the pair of shifts acting together.

<a id="part-relative-singular-counts-under-one-shift-result"></a>

#### (i) Result

Use [Proposition 35.4.2(i)](#part-schatten-comparison-under-one-shift-result) with the given $m,\delta,M,M_1,\gamma$ and set

$$
N=S_1^*,\quad R=F(S_1,S_2),\qquad
          n_T(t)=\operatorname{rank}{\bf1}_{[t,\infty)}(|T|).
$$

 Only $NHH^*N^*\le HH^*$ is required. For fixed $c,C>0,\ L>1$ depending only on the given data, every bounded $H$ as above, and every $t,\lambda>0$,

<a id="equation-relative-singular-counts-under-one-shift-result"></a>

$$
\boxed{\displaystyle
      n_H(t)\le n_{R^*H}(\lambda)
           + C\exp[-c(t/\lambda)^{1/\gamma}]\, n_H(t/L).}
\tag{35.4.13}
$$

 Counts may be infinite. The first count on the right has coefficient one. As in [Proposition 35.3.4(iii)](#part-weighted-singular-counts-and-one-hankel-comparing-two-singular-distributions), integration and absorption now give the one-axis [(35.4.7)](#equation-schatten-comparison-under-one-shift-result) in **all** $1\le p<\infty$, also for $\sup_t t n_T(t)^{1/p}$. Explicitly put $\lambda=t/(D p^\gamma)$, choose $D$ so large that $C\exp(-cD^{1/\gamma}p)L^p\le1/2$, and integrate against $pt^{p-1}dt$ or take the supremum after multiplying by $t^p$. Individual inversion supplies the needed finiteness when the right-hand norm is finite.

The proof does not produce $L=1+\epsilon$, nor does it invoke [Proposition 35.3.5](#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non) at $S_z>1$.

<a id="part-relative-singular-counts-under-one-shift-two-finite-index-tools"></a>

#### (ii) Two finite-index tools

Here are proofs of the forms of invariant selection and Adamyan–Arov–Krein approximation used here. For background on the scalar approximation theorem see Peller, §6 [[36]](../references.md#ref-peller). We include arbitrary separable multiplicities.

**Invariant selection.** Let $U$ be an isometry, $Z$ an operator on its domain with values in another space, $U^* Z^*Z U\le Z^*Z$. For $a>0$ with $n_Z(a)<\infty$ there is a closed $U$-invariant subspace of codimension at most $n_Z(a)$ on which $\|Z\|\le 2a$. The factor two can be replaced by any fixed number greater than one.

Choose $a<b<2a$ outside the spectrum of $|Z|$, which is possible by the finite count. Then $B=b^2 I-Z^*Z$ is boundedly invertible and $U^* B U\ge B$. Split into its positive and negative subspaces with Hilbert norm induced by $|B|$. The form is now $\|x_+\|^2-\|x_-\|^2$, and the negative space has finite dimension at most $n_Z(a)$. In these equivalent norms $U$ is still bounded below. Seek an invariant graph of a contraction $K$ from positive to negative. Write $U$ in these coordinates with blocks $A,B_1,C,D$. For each such $K$,

$$
\|(C+DK)x\|\le\|(A+B_1K)x\|,\qquad
     \|(A+B_1K)x\|\ge c_0\|x\|,\quad c_0>0.
$$

 The first inequality uses the form, and the second follows by the first and boundedness below on the graph.

Fix a finite-dimensional subspace $E$ of the positive space and let $G$ be the finite-dimensional sum of $E,AE,\operatorname{ran} B_1$. On the closed ball of contractions $K:G\to\mathcal X_-$ put $P=(A+B_1K)|_E,\ Q=(C+DK)|_E$. The map

$$
K\longmapsto Q(P^*P)^{-1}P^*
$$

 on this ball is continuous and takes values in it by the two estimates. A fixed point exists by Brouwer and satisfies $KP=Q$. Use the zero map for empty $E$. Extend by zero to the whole positive space. Along an increasing exhaustion by finite-dimensional spaces with dense union take a pointwise norm-convergent subsequence on a countable dense set and then everywhere, by finite dimensionality of the target and contractivity. The limiting equation is $K(A+B_1K)=C+DK$ by uniform boundedness and pointwise convergence on fixed vectors. Its graph gives the subspace. The whole-negative case simply uses the zero subspace.

**Block Hankel approximation.** Suppose $Z U=U_1^* Z$ for unilateral shifts on two vector Hardy spaces. If $d=n_Z(a)<\infty$, there is a block Hankel operator $Z_0$ with rank at most $d$ and $\|Z-Z_0\|\le 2a$.

By invariant selection, $Z/(2a)$ on an invariant subspace $\mathcal M$ of codimension at most $d$ is a contraction $Q$ intertwining the indicated shifts. Extend the input shift to multiplication by the coordinate on the bilateral space. Extend $Q$ successively to $U^{-1}\mathcal M,U^{-2}\mathcal M,\ldots$. At one step with current domain $\mathcal M'$, prescribe all but the zeroth output coordinate on $f\in U^{-1}\mathcal M'$ by the tail $U_1 Q U f$. This agrees with the old values by intertwining. On $\mathcal M'$ the zeroth coordinate map has squared norm at $f$ bounded by

$$
\|f\|^2-\|Q U f\|^2 .
$$

 This positive form is defined on the larger space. Extend the coordinate by passing to the completed quotient for the form, extending there by zero on the orthogonal complement, and pulling back. This gives the required contraction on the larger space, still intertwining because the tail is prescribed. The increasing union has closure containing the original Hardy space. Indeed the distance of $U^n f$ to $\mathcal M$ tends to zero there, by weak convergence and the finite-dimensional complement. Restrict the extended contraction to the original space. Subtract $2a$ times it from $Z$ to get $Z_0$, which intertwines and vanishes on $\mathcal M$.

<a id="part-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row-on-an-invariant-domain"></a>

#### (iii) Uniform norm and a small row on an invariant domain

We may assume $d=n_H(t/L)$ and $d_1=n_{R^*H}(\lambda)$ are finite, taking $L\ge 10^4(1+M)$. Assume $t/\lambda$ is sufficiently large, as the remaining range uses monotonicity. Replace $H$ by

$$
H'=H(I+H^*H/t^2)^{-1/2}.
$$

 It has norm at most $t$, and $n_{H'}(t/\sqrt2)\ge n_H(t)$. Both counts on the right of [(35.4.13)](#equation-relative-singular-counts-under-one-shift-result) do not increase. The one-axis inequality persists. In fact $D=HH^*$ satisfies $N D N^*\le D$. For invertible $D$ equivalently $N^* D^{-1}N\le D^{-1}$, by conjugating to a contraction. Add $t^{-2}I$ to this latter weight and invert again to obtain the assertion for $H'H'^*=D(I+D/t^2)^{-1}$. For general $D$ apply this to $D+\epsilon I$ and pass in norm.

As in [Proposition 35.4.2(ii)](#part-schatten-comparison-under-one-shift-shift-reduction) dilate the input to get $N H'=H'U$ with $U$ isometric, preserving all positive counts. Put $Z=R^*H'$. Then $ZU=N^{\oplus m}Z$, so invariant selection gives a restriction $T$ of $H'$ to an invariant input, still intertwining an isometry into $N$, with

<a id="equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row"></a>

$$
\|T\|\le t,\quad\|R^*T\|\le2\lambda,\quad
  n_T(t/\sqrt2)\ge n_H(t)-d_1,\qquad n_T(t/L)\le d.
\tag{35.4.14}
$$

 The lower bound is by intersection, requiring no inverse on the selected subspace.

On the unitary part of this isometry the restriction $T_u$ has norm at most $t/L$, after taking $t/\lambda$ sufficiently large in terms of $L$. Indeed if larger, the positive top eigenvalue of $T_u^*T_u$ is isolated of finite multiplicity by [(35.4.14)](#equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row), and its eigenspace is preserved by the unitary, by the argument in [Proposition 35.4.2(ii)](#part-schatten-comparison-under-one-shift-shift-reduction). On it the disk estimate there gives $\|T_u\|\le C_{m,\delta}2\lambda$, a contradiction.

On the unilateral part write $T_s$ and keep $U$ for that shift. Use $J y=((I-N^*N)^{1/2}N^i y)_{i\ge0}$, a contraction. The matrix $L_s=JT_s$ is block Hankel and

<a id="equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row-2"></a>

$$
\|T_s f\|^2-\|L_s f\|^2
          =\lim_{n\to\infty}\|T_s U^n f\|^2
          \le(t/L)^2\|f\|^2.
\tag{35.4.15}
$$

 This uses only the finite spectral count at $t/L$ and weak convergence of $U^n f$, not compactness of the entire operator. From the unitary estimate and [(35.4.15)](#equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row-2),

$$
n_T(t/\sqrt2)\le n_{L_s}(t/2).
$$

 For example on the high subspace of $T$, the shifted input component is injective and its image by $L_s$ has norm at least $(1/\sqrt2-2/L)t$ on unit full inputs.

<a id="part-relative-singular-counts-under-one-shift-exponentially-few-exceptional-blocks"></a>

#### (iv) Exponentially few exceptional blocks

Let

$$
K=B=\lfloor\exp(c_1(t/\lambda)^{1/\gamma})\rfloor
$$

 with $c_1>0$ sufficiently small and $t/\lambda$ large so $B\ge16$ and

$$
2\lambda M_1[1+\log(2+4KB)]^\gamma\le t/32 .
$$

 Use the intervals $I_j$ of [Proposition 35.4.2(iii)](#part-schatten-comparison-under-one-shift-two-block-estimates) with this base and the shifts $L_{jl}$, initial powers $u$ of [Proposition 35.4.3(iv)](#part-relative-singular-counts-under-one-shift-exponentially-few-exceptional-blocks) there. Let $e_j$ be the rank at threshold $t/16$ of $T_s|_{I_j}$. Every unit vector $f$ in this high input subspace satisfies for all $0\le l<K$

$$
t/16\le \|T_s f\|\le t/32+M\|T_s U^{L_{jl}}f\| .
$$

 Indeed apply the transfer to the input translated down by $u$, which is legal on this block. This uses $\|R^*T_s\|\le2\lambda$. The translated high bases are orthonormal over all $j,l$ since their input intervals are disjoint by [Proposition 35.4.2(iv)](#part-schatten-comparison-under-one-shift-transferring-the-column-blocks). Project them onto the spectral input space of $T_s$ at $t/L$. Every squared projected norm is at least $(32M)^{-2}-L^{-2}$, since $\|T_s\|\le t$. Bessel's inequality thus gives

<a id="equation-relative-singular-counts-under-one-shift-exponentially-few-exceptional-blocks"></a>

$$
\sum_j e_j\le C_M d/K .
\tag{35.4.16}
$$

Retain just the three signed block diagonals of $L_s$ with differences $-1,0,1$, writing $\mathcal B$ for this linear operation of operator norm at most three. Outside a subspace of codimension at most $\sum e_j$, meaning on the orthogonal complement of the sum of the exceptional input spaces, $\mathcal B L_s$ has norm at most $3t/16$. This follows by orthogonality of the row blocks within each signed diagonal and $\|J\|\le1$.

Apply [Proposition 35.4.3(ii)](#part-relative-singular-counts-under-one-shift-two-finite-index-tools) to $L_s$ at $t/L$. There is a block Hankel $Z_0$ of rank at most $d$, norm at most $2t$, with $\|L_s-Z_0\|\le2t/L$. Then

<a id="equation-relative-singular-counts-under-one-shift-exponentially-few-exceptional-blocks-2"></a>

$$
\|(I-\mathcal B) Z_0\|_{\mathcal S_2}^2
                       \le (4/B)\|Z_0\|_{\mathcal S_2}^2
                       \le 16t^2 d/B.
\tag{35.4.17}
$$

 Indeed on the anti-diagonal of ordinary indices with sum $n$, every entry block has the same Hilbert–Schmidt square. A discarded slot has smaller index at most $n/B$, and no slot is discarded unless $n\ge B$. The two ends contain at most $4(n+1)/B$ slots altogether. The remaining error $(I-\mathcal B)(L_s-Z_0)$ costs at most $8t/L$ in operator norm.

After excluding at most $C d/B$ further dimensions, the term in [(35.4.17)](#equation-relative-singular-counts-under-one-shift-exponentially-few-exceptional-blocks-2) has norm at most $t/16$. The three bounds sum to less than $t/2$, proving $n_{L_s}(t/2)\le C(d/K+d/B)$. Combine with [(35.4.14)](#equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row)–[(35.4.15)](#equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row-2) to prove [(35.4.13)](#equation-relative-singular-counts-under-one-shift-result).

<a id="part-relative-singular-counts-under-one-shift-scope"></a>

#### (v) Scope

The Hankel approximation concerns $JT_s$ on the unilateral part, with target a backward shift. Extending directly into an arbitrary contraction is in general false. For example evaluation of the first nonzero coefficient on $zH^2$ intertwines the shift there into zero but cannot so extend to $H^2$. This is why [(35.4.15)](#equation-relative-singular-counts-under-one-shift-uniform-norm-and-a-small-row-2) is used. Nor may the term $d/B$ be estimated by the same crude slot count on a general finite-rank spectral part without Hankel structure.

At a law from [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost) one can use the input of all functions of the first coordinate only. The second-coordinate invariance required by the original weighted comparison is unavailable there. The remaining problem is to make the count in [(35.4.13)](#equation-relative-singular-counts-under-one-shift-result) incompatible with the exact square identity or to improve the enlargement. A lower count at a threshold above the reciprocal coefficient times the starting norm would have different consequences from the fixed enlargement used here.

<a id="lemma-sharp-transfer-at-a-prescribed-degree-ratio"></a>

### Lemma 35.4.4. Sharp transfer at a prescribed degree ratio

For any finite Blaschke denominator one may select an inner target of a smaller prescribed degree. The bound in the first column then uses the **ratio** of degrees. Two details matter. A group outside the patch is replaced by powers at a bounded number of centers. The small Carleson estimate for patching the last coefficient uses only that coefficient's size.

<a id="part-sharp-transfer-at-a-prescribed-degree-statement"></a>

#### (i) Statement

Use the bidisk algebra $A$, Euclidean norms, fixed $m\ge1,\ 0<\delta<1$ and rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**. Write $s=S_z(m,\delta)\ge1$, and fix

$$
\gamma>1-\frac2\pi\arcsin(1/s),\qquad \epsilon>0.
$$

 For every finite Blaschke product $Q(z)$ of degree $n\ge1$ and integer $0\le d<n$, there is a finite Blaschke product $P(z)$ of degree at most $d$, independent of the individual row, for which every row admits

<a id="equation-sharp-transfer-at-a-prescribed-degree-ratio-statement"></a>

$$
\boxed{\quad P=FG+QH,\qquad \|H\|_\infty\le s+\epsilon,\qquad
   \|G\|_\infty\le C_{\epsilon,\gamma,m,\delta}
       [1+\log(1+n/(d+1))]^\gamma .\quad}
\tag{35.4.18}
$$

 The coefficients are in the algebra. Degree zero is allowed. One may obtain degree exactly $d$ by multiplying the equation by an inner factor. At $s<1$ uniform inversion is already available. No divisibility of the column by the target is claimed. In particular [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) does not give uniform inversion by division by $P$.

The inputs are the $P=1$ case of [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements), and the smooth slice inverse and linear Cauchy solver from [Proposition 36.2.5(i)](normal-actions-at-the-slice-threshold.md#part-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-identity). We give the geometry including constants up to absolute factors. All dyadic arcs use normalized lengths, and all zeros are counted with multiplicity. Write

$$
t_z=1-|z|,\quad \phi_a(z)=(z-a)/(1-\bar a z),\quad
 D_a(z)=1-|\phi_a(z)|^2,\quad D(z)=\sum_{a:Q(a)=0}D_a(z).
$$

<a id="part-sharp-transfer-at-a-prescribed-degree-selecting-finitely-many-arcs"></a>

#### (ii) Selecting finitely many arcs

Fix an integer $K\ge1$. For a dyadic arc $I$, write $l_I=|I|$, $\xi_I$ for its midpoint on the circle, $x_I=(1-l_I)\xi_I$. Use boxes $S_I$ with angle in $I$ and $0<t_z\le l_I$, and tiles $S_I\setminus\bigcup_{\text{children }J}S_J$. Use half-open arcs and assign zero to the root tile. For any fixed $Q$ only finitely many tiles contain zeros.

Mark every $I$ with $D(x_I)>K$. The number of these marks is at most $C n/K$. Indeed, on the arc $I$

$$
D(x_I)\le C l_I W(\xi),\qquad
       W(\xi)=\sum_a (1-|a|^2)/|1-\bar a\xi|^2 .
$$

 Use $|\xi-x_I|\le(1+\pi)l_I$ and $|1-\bar a x_I|\ge l_I$. At each boundary point sum $1/l_I$ over the marked arcs containing it. The geometric sum is at most $C W(\xi)/K$. Integrating proves the count since $\int W\,dm=n$. Finiteness also follows from boundedness of $W$ for fixed $Q$.

Select all marked arcs and perform this additional bottom-up selection. Maintain the count of zeros of each box outside its already selected strict descendant boxes. Select the arc if the count is at least $K$, or if both child trees already contain a selected arc. Once selected, the box passes zero free zeros to its parent. Include the root at the end. Call the set $\mathcal J$. The count-triggered selections use disjoint batches of at least $K$ actual zeros. The other new selections before adding the root are branch nodes of the compressed selected tree and number at most the number of its leaves. Consequently

<a id="equation-sharp-transfer-at-a-prescribed-degree-ratio-selecting-finitely-many-arcs"></a>

$$
|\mathcal J|\le 1+C n/K.
\tag{35.4.19}
$$

 Any box has at most two maximal selected **strict** descendant boxes, since two incomparable ones in a child tree would cause selection of their lowest common ancestor. Outside those maximal boxes the free count is below $K$ if the arc itself is unselected. At a selected arc the free count is at most $2K$ plus the number in its own tile. Indeed each child passes fewer than $K$ zeros.

For each $I\in\mathcal J$ take a smooth $0\le\chi_I\le1$ equal to one on $|z-\xi_I|\le 8l_I$, zero for $|z-\xi_I|\ge16l_I$, with gradient bounded by $C/l_I$. In particular the root cutoff is one. Order by increasing lengths, arbitrarily at a tie, and put

$$
\theta_I=\chi_I\prod_{J<I}(1-\chi_J).
$$

 These form a nonnegative partition of unity. Differentiating or using the recursion for the remaining mass gives

$$
\sum_I|\bar\partial\theta_I|
           \le 2\sum_I|\bar\partial\chi_I|.
$$

 For a derivative falling on one factor, the sum of later partition weights conditional on surviving that factor is at most one. Whenever $\theta_I\ne0$, the point is outside the closed $8l_J$ neighborhoods of all strictly smaller selected arcs $J$.

<a id="part-sharp-transfer-at-a-prescribed-degree-local-equations"></a>

#### (iii) Local equations

Use an absolute constant $C_0$ sufficiently large. If $D(x_I)>C_0 K$, then wherever $\theta_I\ne0$ one has $l_I/2<t_z\le16l_I$. For if $t_z\le l_I/2$, the dyadic arc $J$ of length $l_I/2$ in the direction of $z$ satisfies $|z-\xi_J|\le (1+\pi)l_J$ and $|x_J-x_I|\le C l_I$. Thus $D(x_J)\ge cD(x_I)>K$ by the formula for $D_a$. This forces $\chi_J=1$, a contradiction. For these large values of $D$ use the local solution $(V,0)$, where

$$
F V=1,\qquad |V|+t_z|\bar\partial V|\le C_{m,\delta}
$$

 from [Proposition 36.2.5](normal-actions-at-the-slice-threshold.md#proposition-exact-division-from-a-carleson-integral), smooth in the interior in $z$ and disk algebra valued in $w$. Only a compact subdisk occurs in these terms for the individual tree.

For $D(x_I)\le C_0 K$ we construct a product $Q_I$ of degree $\le C K$ such that $Q_I/Q$ is holomorphic near the support of $\theta_I$ in the closed disk and has modulus at most one there. Take all dyadic arcs $U$ of length $l_I$ whose angular base meets $\{|\xi-\xi_I|\le128 l_I\}$. Their number is absolutely bounded. Partition the zeros as follows.

- Outside their boxes, retain all zeros with $|a-\xi_I|\le64 l_I$. These have $t_a>l_I$ (otherwise their direction would be on those bases). There are at most $C K$ of them since $D_a(x_I)\ge c>0$. The remaining exterior group has $|a-\xi_I|>64l_I$.

- In each such $U$, set aside the groups in its maximal selected strict descendant boxes $S_J$, and retain all remaining zeros. The retained count is at most $C K$. Indeed $D(x_U)\le C D(x_I)$ by center comparison, every zero in the tile of $U$ contributes at least an absolute constant there, and [Lemma 35.4.4(ii)](#part-sharp-transfer-at-a-prescribed-degree-selecting-finitely-many-arcs) applies.

- Each set-aside $J$ satisfies $D(x_J)\le C K$. If it is a child of $U$ use center comparison. Otherwise its parent is unselected, hence has potential at most $K$, and the same comparison applies.

Use all retained factors in $Q_I$. For the exterior group use the factor $\phi_{x_I}^{\lceil C_1 K\rceil}$. For each set-aside group use $\phi_{x_J}^{\lceil C_1 K\rceil}$. Only a bounded number of powers have been used. We verify the modulus claim for sufficiently large absolute $C_1$.

For the exterior group and $|z-\xi_I|\le16 l_I$, one has $|\phi_a(z)|\ge c$ and

$$
D_a(z)\le C D_{x_I}(z) D_a(x_I).
$$

 Indeed $|1-\bar a z|\ge |a-z|\ge(3/4)|a-\xi_I|$, while $|1-\bar a x_I|\le C|a-\xi_I|$ and $|1-\bar x_I z|\le C l_I$. Also $|1-\bar a z|\le |a-z|+2t_a$ gives the first bound. In each set-aside group $|a-\xi_J|\le(1+\pi)l_J$, and on the support in question $|z-\xi_J|\ge8 l_J$. Now $|1-\bar a z|\ge c|z-\xi_J|$, $|1-\bar a x_J|\le C l_J,\ |1-\bar x_J z|\le C|z-\xi_J|$. These give the same two estimates with $J$ in place of $I$. Thus for either group, using its index $B=I$ or $J$,

$$
\sum_{\rm group}-\log|\phi_a(z)|
           \le C K D_{x_B}(z)
           \le -2 C K\log|\phi_{x_B}(z)|.
$$

 This proves the claim, including cancellation of every retained zero with its full multiplicity. The omitted zeros are separated from the support. The quotient times the smooth cutoff extends by zero wherever that quotient has a remaining pole.

By [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) with target one and slack $\epsilon/2$, solve $1=F G_I+Q_I H_I$ at bounds

$$
\|G_I\|\le C_{\epsilon,\gamma} [1+\log(1+K)]^\gamma,
        \qquad\|H_I\|\le s+\epsilon/2 .
$$

 If $Q_I$ is constant use its inverse in the last block. The local equation for $(F,Q)$ thus has solution $(G_I,(Q_I/Q)H_I)$ with the same bounds on the support. In particular derivatives of the possibly large quotient off this support will never be estimated.

<a id="part-sharp-transfer-at-a-prescribed-degree-a-small-carleson-bound-for-arbitrary-selected-families"></a>

#### (iv) A small Carleson bound for arbitrary selected families

This step uses only finiteness of $\mathcal J$. For a positive integer $L$ put

$$
P=\prod_{I\in\mathcal J}\phi_{x_I}^L,\qquad
   g(z)=\sum_{I\in\mathcal J}\frac{{\bf1}_{\{|z-\xi_I|\le16l_I\}}}{l_I}.
$$

 The measure $|P|g\,dA$ has Carleson norm at most $\eta_L\to0$, uniformly over the family. One may use

<a id="equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary"></a>

$$
\eta_L=C\log(e+L)/L .
\tag{35.4.20}
$$

 Here $dA$ is normalized area and the norm is the supremum of mass on $S_A$ divided by $|A|$ over all arcs $A$. It suffices to use dyadic testing boxes, since any arc is covered by at most two dyadic arcs of a single length at most twice its own and at least its own.

For a tile indexed by $T$, set

$$
b_T=\frac1{l_T}\sum_{\substack{J\in\mathcal J\\J\subseteq T}}l_J .
$$

 On that tile $\sum_{I\in\mathcal J}D_{x_I}(z)\ge c b_T$, by the lower bound $D_{x_J}(z)\ge c l_J/l_T$ for $J\subseteq T$. Index a term contributing to $g$ by $l_I=2^j l_T$. Only $j\ge-5$ can occur. For fixed $j$ at most an absolute number of $I$'s occur, and $D_{x_I}(z)\ge c 2^{-j}$ on the corresponding intersection. These follow directly from the angular distance $O(l_I)$ and $t_z\asymp l_T$, enlarging constants for the five negative indices. Thus this part of the integral on that tile is at most

<a id="equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary-2"></a>

$$
C 2^{-j} l_T e^{-c L 2^{-j}} e^{-c L b_T}.
\tag{35.4.21}
$$

 Use $|P|\le\exp[-(L/2)\sum_I D_{x_I}]$. We sum only over tiles meeting a contributing neighborhood at that index $j$.

In a fixed dyadic testing box $S_A$, for $u\ge0$, the sum of $l_T$ for these tiles with $b_T\le u$ is at most

<a id="equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary-3"></a>

$$
C(1+j_+ +u)|A|.
\tag{35.4.22}
$$

 To see this take maximal arcs $T_0\subseteq A$ with $b_{T_0}\le u$. Each tested tile is below one of them, including possible equality. The first $j_++1$ levels under $T_0$ cost at most $(1+j_+)l_{T_0}$. On further levels $l_I<l_{T_0}$. Each $I\subseteq T_0$ contributes tiles at just one length $l_T=2^{-j}l_I$ with total base length at most $C l_I$, using $j\ge-5$. Summed over such $I$ this costs $C u l_{T_0}$. The remaining $I$'s are disjoint from $T_0$, and only tiles within $C l_I$ of an endpoint of $T_0$ contribute, costing at most $C l_I$ **in total at each length**. Sum the geometric series, then sum over the disjoint maximal arcs.

Integration of [(35.4.22)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary-3) against $cL e^{-c L u}\,du$ controls the weighted sum in [(35.4.21)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary-2). Finally

$$
\sum_{j\ge-5}2^{-j}(1+j_+) e^{-c L 2^{-j}}
                               \le C\log(e+L)/L
$$

 by splitting at $2^j=L$. This proves [(35.4.20)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary). In particular it is not assumed that the original selected boxes themselves have bounded packing.

<a id="part-sharp-transfer-at-a-prescribed-degree-patching-the-two-coefficients-at-separate-costs"></a>

#### (v) Patching the two coefficients at separate costs

Let $D_*=(F,Q)$, and let $Y$ be $P$ times the $\theta_I$-average of the local columns of [Lemma 35.4.4(iii)](#part-sharp-transfer-at-a-prescribed-degree-local-equations). Then $D_*Y=P$ and the bounds for its first and last blocks are $C_{\epsilon,\gamma} B_K$ and $s+\epsilon/2$, where $B_K=[1+\log(1+K)]^\gamma$. In the open disk in $z$ its $\bar\partial$ derivative is bounded blockwise by

$$
C_{\epsilon,\gamma} B_K |P|g,\qquad
                         C(s+\epsilon/2)|P|g .
$$

 Use [Lemma 35.4.4(ii)](#part-sharp-transfer-at-a-prescribed-degree-selecting-finitely-many-arcs) on the partition derivatives. For the extra derivatives of $V$, use $t_z>l_I/2$ where those terms occur. No derivatives in $w$ are needed.

Use $W=(V,0)^{\mathsf T}$ in the sense of stacking a column and a last zero. The skew matrix

$$
\Omega=(\bar\partial Y)W^{\mathsf T}
                       - W(\bar\partial Y)^{\mathsf T}
$$

 satisfies $\Omega D_*^{\mathsf T}=\bar\partial Y$. Its first square block is bounded by $C_{\epsilon,\gamma}B_K |P|g$, and the last row and column by $C_{m,\delta}(s+\epsilon/2)|P|g$. Here the zero in $W$ prevents the large first bound from entering the last row.

Use the same linear solution kernel for all entries as in [(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3) with the measure $|P|g\,dA/\eta_L$ of bounded Carleson norm. By scaling the data there is a skew solution $\bar\partial U=\Omega$ with boundary bounds $C_{\epsilon,\gamma} B_K\eta_L$ on the first block and $C_{m,\delta}(s+\epsilon/2)\eta_L$ on the last row and column. For clarity, the proof in [Proposition 36.2.5](normal-actions-at-the-slice-threshold.md#proposition-exact-division-from-a-carleson-integral) bounds the exponential from the positive part at $\xi$ by a constant and integrates the boundary Poisson kernel against the negative radial-tail exponential. These estimates apply to the normalized measure above. The present data need not vanish near the circle. For each individual finite family the majorant density is bounded. The kernel factor $(1-|\xi|^2)/(1-\bar\xi z)$ is bounded by two, and the positive exponential is uniformly bounded. For each fixed $\xi$ the integrals in the analytic factor are continuous up to the circle, by cutting out a small neighborhood of a boundary singularity of $1/(1-\bar u z)$, whose area integral there tends uniformly to zero for bounded density. Likewise the Cauchy singularity in $\xi$ has uniformly small integral on small disks about $z$. This gives continuity in the disk algebra norm in $w$ up to the $z$-boundary, and the same distributional equation by the diagonal value of the analytic factor. Skew symmetry is preserved by linearity.

Now $Y-U D_*^{\mathsf T}$ belongs to $A^{m+1}$, still solves the equation and has first block bounded by $C_{\epsilon,\gamma} B_K$ and last block bounded by $s+\epsilon/2+C_{m,\delta}(s+\epsilon/2)\eta_L$, by the maximum principle. Choose the integer $L$ once so that the last bound is at most $s+\epsilon$.

For $n\ge K$, [(35.4.19)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-selecting-finitely-many-arcs) gives $\deg P\le C_* L n/K$ with absolute $C_*$. For $n<K$ one can instead take $P=1$ using [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) on $Q$. Choose

$$
K=\left\lceil 2 C_* L n/(d+1)\right\rceil
$$

 with $C_*\ge1$. For $d\ge1$ the degree in the first case is at most $(d+1)/2\le d$, and at $d=0$ the second case applies. This proves [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement).

<a id="part-sharp-transfer-at-a-prescribed-degree-tests-and-limits"></a>

#### (vi) Tests and limits

For $Q=z^n$, [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) has the power ratio of [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts), with an unspecified smaller-degree target. For $n$ simple zeros all very near a single boundary point, counting every ancestor of their box can cost arbitrarily more than $n$. The branch rule only selects a unary ancestor for an independent reason. The marked count uses $D_a(x_I)$, which decays when the tile is far above the zero. For full trees of selected arcs the sum of their base lengths need not be bounded. This is the reason for keeping $b_T$ in [(35.4.21)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary-2). Without suppressing derivatives of the partition at the joins, the separate bound on the last row would still produce a fixed enlargement of $s$.

The degree saving is achieved by selecting $P$. In particular there is no uniform estimate here with a prescribed pair of products or with $Q$ required to contain $P$. A related application is to an invariant subspace of scalar shift multiplicity one where the freedom to choose the smaller product is available.

<a id="lemma-sharp-threshold-for-finite-shift-multiplicity"></a>

### Lemma 35.4.5. Sharp threshold for finite shift multiplicity (conditional)

[(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) gives the relative count of [(35.4.13)](#equation-relative-singular-counts-under-one-shift-result) with every enlargement $L>s$ and a multiplicity factor. At $s>1$ this boundary is optimal, even for scalar shifts. A separate sharpness test of [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) works with **every** denominator and with the lower-degree target allowed to depend on the row.

<a id="part-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison"></a>

#### (i) A finite rank comparison

Fix $m,\delta,F$ as in [Lemma 35.4.4](#lemma-sharp-transfer-at-a-prescribed-degree-ratio), $s=S_z(m,\delta)\ge1,\ \gamma>1-(2/\pi)\arcsin(1/s)$. Use any commuting contractions $S_1,S_2$ on a separable Hilbert space $X$, $N=S_1^*, R=F(S_1,S_2)$. Suppose a bounded $H:\mathcal D\to X$ satisfies

$$
N H=H U,\qquad U^*U=I,\qquad
               p=\max(1,\dim\ker U^*)<\infty .
$$

 No action of the other axis on $\mathcal D$ is required. As in [Proposition 35.4.3](#proposition-relative-singular-counts-under-one-shift) let $n_T(t)$ count the spectral subspace of $|T|$ at and above $t>0$. Put $Z=R^*H$. For every $L>s$, all $t,\lambda>0$, with constants independent of $p$,

<a id="equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison"></a>

$$
\boxed{\quad n_H(t)\le n_Z(\lambda)+
          C p\,\exp[-c(t/\lambda)^{1/\gamma}]\, n_H(t/L).\quad}
\tag{35.4.23}
$$

 More precisely take $a>0$ with $b=n_H(a)<\infty$ and $d=n_H(t)-n_Z(\lambda)>0$ finite, $0<a<t$. Then for every $\epsilon>0$

<a id="equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison-2"></a>

$$
t\le(s+\epsilon)a+
       C_\epsilon\lambda [1+\log(1+p b/d)]^\gamma .
\tag{35.4.24}
$$

 Constants here and below can also depend on the fixed row parameters and exponent.

First apply [Proposition 35.4.3(ii)](#part-relative-singular-counts-under-one-shift-two-finite-index-tools) invariant selection to $Z$ at $\lambda$, using $Z U=N^{\oplus m} Z$. Restrict to the invariant input $\mathcal D_0$ where $\|Z\|\le2\lambda$; its codimension is at most $n_Z(\lambda)$. There remains a subspace of dimension $d$ where $\|Hf\|\ge t\|f\|$. The isometry restricted to $\mathcal D_0$, still denoted $U$, has the same defect dimension, by computing the codimension of $U\mathcal D_0$ in the original domain in two ways.

Now select for the restricted $H$ an invariant subspace $\mathcal M\subseteq\mathcal D_0$ of codimension $\le b$ on which $\|H\|\le(1+\eta)a$, with a fixed small $\eta>0$. This uses $NH=HU$ and the stated variant in [Proposition 35.4.3(ii)](#part-relative-singular-counts-under-one-shift-two-finite-index-tools). The compression of $U$ to $\mathcal D_0\ominus\mathcal M$ is a finite contraction. All its unimodular eigenvectors are eigenvectors of $U$ by equality of norms in compression and reduce $U$ by isometry. On their span $\mathcal E$,

$$
\|H|_{\mathcal E}\|\le C_{m,\delta}\lambda.
$$

 Indeed $H$ sends eigenvectors into the corresponding eigenspaces of $N$, and $R^*$ is bounded below there by the uniform disk estimate of [Proposition 35.4.2(ii)](#part-schatten-comparison-under-one-shift-shift-reduction). Distinct such spaces and their images are orthogonal. No bound for $H$ on a general infinite unitary input is needed.

Write $\widetilde Q(z)=\overline{Q(\bar z)}$. Choose $\widetilde Q$ as the finite Blaschke product of all interior eigenvalues of the remaining compression, using their algebraic multiplicities. Its degree $n$ is at most $b$; the empty product is one. By the characteristic polynomial and invariance of $\mathcal M$,

<a id="equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison-3"></a>

$$
\widetilde Q(U)\mathcal D_0\subseteq\mathcal M\oplus\mathcal E,\qquad
     \|H\widetilde Q(U)\|\le (1+\eta)a+C_{m,\delta}\lambda .
\tag{35.4.25}
$$

 The compression represents the quotient calculus since $\mathcal M$ is invariant. The denominators are invertible.

Put $d_0=\lfloor(d-1)/p\rfloor$. If $d_0<n$ take $P=F G+Q B$ from [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) at degree $d_0$ and slack $\eta$. If $d_0\ge n$ take $P=Q,\ G=0,\ B=1$. In either case $\widetilde P(U)$ is an isometry of range codimension at most $p d_0<d$. Indeed $\phi_c(U)$ is an isometry by expanding the squares. Its range codimension is $\dim\ker U^*$ by the shift decomposition, since on a unilateral shift the kernel of the adjoint of $U-c$ consists of geometric sequences determined by their first entry and the unitary summand contributes none. Codimensions add under products of isometries.

There is therefore a unit $f$ with $\|H\widetilde P(U)f\|\ge t$. As $\widetilde P(U)$ acts on the input, the two-contraction calculus gives

$$
\begin{aligned}
 t&\le \|P(S_1)^*H f\|\\
  &\le 2\lambda\|G\|_\infty
          +(s+\eta)\big((1+\eta)a+C_{m,\delta}\lambda\big).
 \end{aligned}
$$

 In the first term we used the small norm on the selected invariant input, and in the second we commuted $Q(S_1)^*$ past the last coefficient before [(35.4.25)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison-3). Since $d_0+1\ge d/p$, choosing $(s+\eta)(1+\eta)\le s+\epsilon$ proves [(35.4.24)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison-2). Use $a=t/L,\ s+\epsilon<L$ and rearrange to get [(35.4.23)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison), enlarging $C$ for bounded $t/\lambda$. If either count on the right is infinite the claim is automatic. For large $p$ one can independently use [Proposition 35.4.3](#proposition-relative-singular-counts-under-one-shift) with its original enlargement.

<a id="part-sharp-threshold-for-finite-shift-multiplicity-a-lower-test-for-every-denominator"></a>

#### (ii) A lower test for every denominator

Use any finite Blaschke product $Q$ of degree $n\ge1$ and $P$ of degree $d<n$. In the disk Hardy space write $K_Q=H^2\ominus Q H^2$. It has dimension $n$ by the elementary one-factor calculation and $K_{AB}=K_A\oplus A K_B$. There is a unit $f\in K_Q$ with $g=P f\in K_Q$. Indeed $P K_Q\subset K_{PQ}=K_Q\oplus Q K_P$, and the last summand has dimension $d<n$. All these functions are regular on the closed disk.

For $J\in A$ define on $|\tau|=1$

$$
\mathcal L J(\tau,w)
       =\sum_{Q(z)=\tau,\ |z|=1}
            f(z) J(z,w)\overline{g(z)}/|Q'(z)|.
$$

 This operator is contractive on scalar and Euclidean vector functions. For every $u\in K_Q$, the weighted sum of $|u(z)|^2$ over this fiber equals $\|u\|_2^2$ identically. Indeed the change of variables on the boundary gives all nonconstant Fourier coefficients zero by $u\perp Q^j u$ for $j\ge1$. The sums are continuous by the absence of critical points on the circle. Use Cauchy–Schwarz with $f,g$. Also $\mathcal L J\in A$, since all negative frequencies in $\tau$ vanish by $Q^j f J(\cdot,w)\perp g$ for $j\ge1$, and analyticity in $w$ is preserved. Product Fejér approximation suffices. Finally $\mathcal L P=1$, and functions of $(Q,w)$ come out of the sum evaluated at $(\tau,w)$.

Consequently for every original parent $F_*$ of the class,

<a id="equation-sharp-threshold-for-finite-shift-multiplicity-a-lower-test-for-every-denominator"></a>

$$
P=F_*(Q,w)G+Q B
       \quad\Longrightarrow\quad
     1=F_*(\tau,w)\mathcal L G+\tau\mathcal L B.
\tag{35.4.26}
$$

 All bounds are preserved and $F_*(Q,w)$ retains the gap on the whole closed bidisk. Both the product and the target may vary with the data. Taking worst parents at any given budget shows that the slice residual at that budget is a lower bound in [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement), even if arbitrary targets of degree strictly below $n$ are allowed. For families with bounded $n/(d+1)$, this and [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) give sharp limiting residual $s$.

<a id="part-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict-barrier-to-improving"></a>

#### (iii) The exact law and a strict barrier to improving [(35.4.23)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison)

Use [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost) with $I=zA$, penalty $u>0$ and $C(u)>1$. Write $\alpha=C(u)^{-1/2}$, use $\sigma,W,v$ from [(3.1.9)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column)–[(3.1.11)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3) there, and let $X=X_\sigma$ be the analytic closure. Use $S_1,S_2$ multiplication by $z,w$, $R=M_F$. Let $X_z$ be the closure of polynomials in $z$ only and take

$$
H:\overline{X_z}\longrightarrow X,\qquad
                    H\bar f=P_X\bar f .
$$

 Here the bar on a space denotes conjugate functions. This input carries the isometry of multiplication by $\bar z$, of defect at most one by cyclicity. It intertwines into $N=S_1^*$. In fact the marginal is bounded above and below by positive multiples of Haar for the individual law by [(3.1.18)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes), so it is a unilateral shift of multiplicity one. We have $\|H\|=1$, attained on constants. For all $f\in X_z$ and for $f\in zX_z$ respectively,

$$
\begin{aligned}
    R^* H\bar f &= \alpha\sqrt u\, P_{X^m}(v\bar f),\\
        H\bar f &= \alpha P_X(W\bar f)\qquad(f\in zX_z).
 \end{aligned}
$$

 Test [(3.1.9)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) and [(3.1.10)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2) first on polynomial products and extend by density, using boundedness of the symbols. Since $|W|^2+|v|^2=1$,

<a id="equation-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict"></a>

$$
\begin{aligned}
  \|H\bar f\|^2+u^{-1}\|R^*H\bar f\|^2
     =\alpha^2\big(\|f\|^2
       -\|(I-P_X)W\bar f\|^2-\|(I-P_{X^m})v\bar f\|^2\big),
                        \qquad f\in zX_z .
 \end{aligned}
\tag{35.4.27}
$$

 In particular $n_H(b)=1$ for every $\alpha<b\le1$, while $\|R^*H\|\le\alpha\sqrt u$.

Under $s>1$, [(3.1.5)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2) and its penalty limit allow $u\downarrow0$ and changing parents with $\alpha\to1/s$. Thus for any fixed $1<L<s$, eventually

$$
n_H(1)=n_H(1/L)=1,\qquad n_Z(2\sqrt u)=0 .
$$

 Even a factor tending to zero at this enlargement is impossible in [(35.4.23)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison). The role of $\alpha$ is exact. This observation concerns the one-coordinate input, without an assertion about upper counts for all tests in the other coordinate.

<a id="part-sharp-threshold-for-finite-shift-multiplicity-arbitrarily-many-directions-with-the-same-obstruction"></a>

#### (iv) Arbitrarily many directions with the same obstruction

The last example has a version with $n_H(1)$ arbitrarily large, still of shift multiplicity one. For any finite Blaschke $Q$ of degree $q\ge1$ lift $\sigma$ in the first coordinate to the positive measure $\sigma'$ given by

$$
\int J\,d\sigma'=\int\sum_{Q(z)=\tau} J(z,w)/|Q'(z)|\,
                                                       d\sigma(\tau,w).
$$

 Its mass need not equal one. Its first marginal is comparable to Haar by change of variables and the old marginal condition. The spaces may equivalently be formed after dividing by total mass since this scales both norms together. Use the new parent $F'=F(Q,w)$.

Let $e_j$ be an orthonormal basis of $K_Q$, $1\le j\le q$. The old analytic space in each copy maps onto an orthogonal summand of the new space by $a\mapsto e_j(z)a(Q(z),w)$, and this holds also for the spaces of the first variable alone. These maps preserve norms by the fiber identity of [Lemma 35.4.5(ii)](#part-sharp-threshold-for-finite-shift-multiplicity-a-lower-test-for-every-denominator) and polarization. For surjectivity, each power $z^n$ has fiber coefficients

$$
h_j(\tau)=\sum_{Q(z)=\tau} z^n\overline{e_j(z)}/|Q'(z)|.
$$

 They are continuous and analytic as in [Lemma 35.4.5(ii)](#part-sharp-threshold-for-finite-shift-multiplicity-a-lower-test-for-every-denominator) using $Q^l z^n\perp e_j$ for $l\ge1$. At each fiber the $q$ vectors form a basis by the polarized identity. Thus $z^n=\sum e_j h_j(Q)$ there, which also gives surjectivity for polynomials involving $w$. The same argument works with the orthonormal basis $e_j^\#=Q\bar z\,\overline{e_j}$ on the circle. Conjugation of this form preserves $K_Q$ since $\bar Q e_j$ has only negative frequencies and $\bar Q e_j^\#$ does also. It is an isometric involution.

On the lifted spaces use

$$
H'\bar f=P_{X_{\sigma'}}\big(Q(z)\bar z\,\bar f\big).
$$

 Multiplication by $\bar z$ on its input still intertwines into $M_z^*$, by invariance of the analytic space under $z$. In the input basis given by the conjugates of the $e_j$ and the output basis $e_j^\#$, this operator is exactly the direct sum of $q$ copies of $H$, by the fiber calculation. In the output decomposition $R'=M_{F'}$ likewise acts componentwise. Hence for every $\alpha<b\le1$

<a id="equation-sharp-threshold-for-finite-shift-multiplicity-arbitrarily-many-directions-with-the-same"></a>

$$
n_{H'}(1)=n_{H'}(b)=q,\qquad
                   \|(R')^*H'\|\le\alpha\sqrt u.
\tag{35.4.28}
$$

 One can take $q$ as large as desired at each step of the sequence in [Lemma 35.4.5(iii)](#part-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict-barrier-to-improving). In particular, merely requiring the high dimension to tend to infinity does not allow $L<s$ in this class. For $Q=z^q$ the formula reduces to multiplication by $z^{q-1}$ before projection and reversal of the $q$ residues. The changed symbol is explicit. The conclusion does not assert $q$ large singular values of the unmodified constant-symbol projection, nor of the conductor test without a separate comparison.

The first outstanding quantitative issue for this method is the multiplicity in [(35.4.23)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison). For a general input isometry a scalar product of degree one can discard its whole wandering subspace. An extension would need to save dimensions across channels or exploit extra relations of the actual input. Even an improvement there would still face [(35.4.27)](#equation-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict)–[(35.4.28)](#equation-sharp-threshold-for-finite-shift-multiplicity-arbitrarily-many-directions-with-the-same). The law construction is conditional on $s>1$, so it gives no example of failure in the original problem.

<a id="section-matrix-divisors-and-sharp-counts"></a>

## 35.5. Matrix divisors and sharp counts

For a matrix inner divisor, total model-space dimension and degree per orthogonal direction give different controls. The count in [Theorem 35.5.3](#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor) allows arbitrary multiplicity and requires no invariance under the second shift. Its upper comparison also has the stated version at $s=1$. The common matrix target in [Proposition 35.5.4](#proposition-exact-division-on-a-common-subspace-for-a-matrix-inner) can lose the scalar target on passage to a module map, as [Proposition 35.5.5](#proposition-a-limit-on-passing-from-common-matrix-targets-to-scalar) shows.

<a id="proposition-a-trace-estimate-for-a-matrix-inner-divisor-on-many"></a>

### Proposition 35.5.1. A trace estimate for a matrix inner divisor on many columns

The objective is to remove the shift multiplicity from [(35.4.23)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison). This first step controls the part of a vector stack with small matrix entries in a smooth frequency frame. The degree here is the **total** dimension of the model space. There is no factor for the matrix size.

<a id="part-a-trace-estimate-for-a-matrix-a-projection-bound"></a>

#### (i) A projection bound

Let $E=\mathbb C^d$, $W$ a Hilbert space, and $\Phi$ a square rational inner function on $E$, with no poles on the closed disk. Write

$$
\mathcal K_\Phi=H^2(E)\ominus\Phi H^2(E),\qquad
   n=\dim\mathcal K_\Phi,\quad P_\Phi=P_{\mathcal K_\Phi}\otimes I_W .
$$

 Identify $E\otimes W$ with the Hilbert–Schmidt operators from $\overline W$ to $E$. The norm without subscript on values of an operator function denotes operator norm, while a Hardy norm of a tensor uses the Hilbert norm. For $X\in H^2(E\otimes W)$,

<a id="equation-a-trace-estimate-for-a-matrix-inner-a-projection-bound"></a>

$$
\boxed{\displaystyle
   \|P_\Phi X\|_{H^2}\le C\sqrt n\,
         \sup_{a\in\mathbb D}\sqrt{1-|a|^2}\|X(a)\| .}
\tag{35.5.1}
$$

 We also prove this with the supremum replaced by $\sup_h\|X_h\|$ for any synthesis $X=\sum_h f_h X_h$ in the Parseval frame below, with $\sum_h\|X_h\|_{S_2}^2<\infty$. Constants are absolute for a fixed choice of smooth cutoffs.

On boundary values $\|P_\Phi X\|_{H^2}=\|P_-(\Phi^*X)\|_{L^2}$, where $P_-$ keeps strictly negative frequencies. This follows by taking distance to $\Phi H^2(E\otimes W)$ and using pointwise unitarity. In the unamplified case the operator $P_-\Phi^*|_{H^2(E)}$ therefore has exactly $n$ positive singular values, all one. Its adjoint in coefficient coordinates is the Hankel matrix

$$
\mathcal H_{ij}=\Phi_{i+j+1},
   \qquad \Phi(t)=\sum_{l\ge0}\Phi_l t^l,\qquad i,j\ge0 .
$$

 Thus $\|\mathcal H\|_{S_1}=n$.

<a id="part-a-trace-estimate-for-a-matrix-the-sum-over-frequency-bands"></a>

#### (ii) The sum over frequency bands

Use a real smooth $\chi$ supported in $(1/2,2)$ with $\sum_J\chi(l/J)^2=1$ at every positive integer $l$, for $J=1,2,4,\ldots$. A smooth positive bump on $[2^{-1/2},2^{1/2}]$ with that support, normalized by the square root of its full dyadic sum of squares, works. Put

$$
M_J(t)=\sum_l \chi(l/J)^2\Phi_l t^l.
$$

 Then

<a id="equation-a-trace-estimate-for-a-matrix-inner-the-sum-over-frequency-bands"></a>

$$
\sup_{J,\ t\in\mathbb T}\|M_J(t)\|\le C,\qquad
        \sum_J J\int\|M_J(t)\|_{S_1}\,dm(t)\le C n .
\tag{35.5.2}
$$

 Here and below the supremum over $J$ means dyadic indices. The convolution kernels for these smooth cutoffs have bounded first norm by summing the bounds $C J(1+J|\theta|)^{-2}$ on $[-\pi,\pi]$, obtained by two finite differences.

For $J\ge16$ take the rectangular block of $\mathcal H$ on

$$
I=[J/8,J/4),\qquad B=[J/8,2J]
$$

 with integer indices. On forming $\sum_{i\in I,j\in B}t^{i+j+1}\mathcal H_{ij}$, every coefficient with $J/2\le l\le 2J$ occurs $|I|$ times, since $l-1-i\in B$ throughout. The integral of the trace norm of the sum is at most the trace norm of the block. Indeed decompose the block into rank-one matrices with the sum of the singular values as cost. For a unit rank-one term the two vector polynomials arising on the two sides have second norm one, so Cauchy–Schwarz gives the bound. Apply the smooth cutoff and divide by $|I|$. The blocks have disjoint row intervals and disjoint column intervals after coloring the dyadic exponents modulo six. For any one color their trace norms sum to at most $n$, by compression and averaging simultaneous signs on the two sides, first for a finite list. The small $J$'s cost at most $C n$ by taking individual entries. This proves [(35.5.2)](#equation-a-trace-estimate-for-a-matrix-inner-the-sum-over-frequency-bands).

<a id="part-a-trace-estimate-for-a-matrix-the-small-coefficients"></a>

#### (iii) The small coefficients

For a dyadic $J$ write $L_J$ for a smooth low pass equal to one for $0\le l\le 2J$, zero above $4J$, from a fixed rescaled smooth function on the line with compact support. Let $D_X=\sup_a\sqrt{1-|a|^2}\|X(a)\|$. Then

<a id="equation-a-trace-estimate-for-a-matrix-inner-the-small-coefficients"></a>

$$
\sup_{\mathbb T}\|L_J X\|\le C\sqrt J D_X .
\tag{35.5.3}
$$

 Indeed on the radius $e^{-1/J}$ the required correction of the cutoff multiplies the smooth function by $e^{l/J}$ on its support, preserving the kernel bound.

Alternatively use the frame of [Proposition 37.2.2(iii)](matrix-quotients-and-derivative-tests.md#part-matrix-blaschke-products-with-a-single-smooth-frequency-bands)

$$
f_0=1,\quad f_{L,j}(t)=(8L)^{-1/2}
       \sum_l\chi(l/L)e^{-il\theta_j}t^l,\qquad
 \theta_j=2\pi j/(8L),\quad 0\le j<8L .
$$

 Here $L$ runs over positive dyadic scales. Finite Fourier orthogonality and the partition of squares give Parseval and hence synthesis norm one. In [(35.5.3)](#equation-a-trace-estimate-for-a-matrix-inner-the-small-coefficients) we can take $D_X=\sup_h\|X_h\|$ for any square-summable synthesis. Indeed only $L\le8J$ contribute. For each $L$ the sum over $j$ of the absolute values of $L_J f_{L,j}$ at each point is bounded by $C\sqrt L$, by the same finite differences on scale $L$, since $L/J\le8$. Sum the geometric series and include the constant.

Test $P_-\Phi^*X$ on $Y\in L^2_-(E\otimes W)$ of norm one. The constant of $\Phi$ makes zero contribution. In the pairing with $M_JY$, we may replace $X$ by $L_J X$ since $Y$ has only negative frequencies. With singular values $s_i$ in decreasing order, trace duality gives the pointwise bound

$$
|\langle L_JX,M_JY\rangle|
       \le C D_X\sqrt J\sum_{i=1}^d s_i(M_J)s_i(Y).
$$

 For the product trace norm inequality used here, take an operator-norm contraction in the dual pairing and use a singular value decomposition of one factor. The sum of the first $k$ absolute diagonal pairings of the other factor against orthonormal systems is at most the sum of its first $k$ singular values, by choosing diagonal phases and the variational principle. Summation by parts proves the assertion, since a contraction does not increase individual singular values.

For fixed $i,t$, set $A_i=\sum_J J s_i(M_J(t))$. Since $s_i(M_J(t))\le C$,

$$
\sum_J\sqrt J s_i(M_J(t))\le C'\sqrt{A_i}.
$$

 For $J\le A_i$ use the geometric sum, and for $J>A_i$ bound $1/\sqrt J$ by $1/\sqrt{A_i}$, with zero handled directly. Cauchy–Schwarz first over $i$, then on the circle, bounds the whole pairing by

$$
C D_X\left(\sum_J J\int\|M_J\|_{S_1}\,dm\right)^{1/2}
                       \|Y\|_{L^2}.
$$

 This proves [(35.5.1)](#equation-a-trace-estimate-for-a-matrix-inner-a-projection-bound) and the synthesis version. The series for $\Phi$ is absolutely convergent for each rational inner here. All bounds are uniform. The unchanged $Y$ in this argument is important. Using separately truncated values of $Y$ would require a new estimate for their singular values.

<a id="part-a-trace-estimate-for-a-matrix-orthogonal-columns"></a>

#### (iv) Orthogonal columns

Suppose $X=\sum_{i=1}^d e_i\otimes x_i/\sqrt d$ with $x_i\in H^2(W)$ a family having synthesis operator of norm at most one. Use its Parseval coefficients $X_h$, now regarded as maps $\overline W\to E$. Thus

$$
\sum_h X_h X_h^*\le I_E/d,\qquad \|X\|_{H^2}\le1 .
$$

 The matrix on the left is the coordinate covariance, or the transpose of the corresponding Gram matrix depending on inner product convention. Take an upper degree $b\ge\max(n,d)$ and a number $0<\tau<1$. At each $h$ retain the part $V_h$ of the singular value decomposition with singular values at least $\tau/\sqrt b$. Write $P_h$ for its left range projection, and $V=\sum f_h V_h$. Then

<a id="equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns"></a>

$$
\begin{aligned}
   &\|P_\Phi(X-V)\|\le C\tau,\qquad
        \|V\|^2\le\Re\langle X,V\rangle
                   =\sum_h\|V_h\|_{S_2}^2\le1,\\
   &\sum_h P_h\le R^2 I_E,\qquad R=\tau^{-1}\sqrt{b/d}.
 \end{aligned}
\tag{35.5.4}
$$

 The first assertion is the synthesis version of [(35.5.1)](#equation-a-trace-estimate-for-a-matrix-inner-a-projection-bound). The next uses contractive synthesis and the identity $\langle X_h,V_h\rangle=\|V_h\|_{S_2}^2$. The last follows by summing $P_h\le b\tau^{-2} X_h X_h^*$. Only a finite number of $P_h$ are nonzero, by the energy bound.

For a scalar monomial of degree $n$, testing [(35.5.1)](#equation-a-trace-estimate-for-a-matrix-inner-a-projection-bound) on $t^{n-1}$ with $n\ge2$ forces a factor of order $\sqrt n$. The factor $1/\sqrt d$ in the columns of [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns) is where a later **ratio** of dimensions can enter. Neither [(35.5.1)](#equation-a-trace-estimate-for-a-matrix-inner-a-projection-bound) nor [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns) assumes any corona constraint. The application of [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns) requires separation of the retained labels with polynomial dependence on $R$ in the size of each group. See [Proposition 35.5.2](#proposition-a-matrix-divisor-bound-at-degree-per-orthogonal-column) and the relative count in [Theorem 35.5.3](#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor).

<a id="proposition-a-matrix-divisor-bound-at-degree-per-orthogonal-column"></a>

### Proposition 35.5.2. A matrix divisor bound at degree per orthogonal column (conditional)

We use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements), [Proposition 37.2.1(ii)](matrix-quotients-and-derivative-tests.md#part-one-projection-bound-for-many-changing-grouping-disk-points)–[Proposition 37.2.1(iv)](matrix-quotients-and-derivative-tests.md#part-one-projection-bound-for-many-changing-taking-the-projection), [Proposition 37.2.2(iii)](matrix-quotients-and-derivative-tests.md#part-matrix-blaschke-products-with-a-single-smooth-frequency-bands) and [Proposition 35.5.1](#proposition-a-trace-estimate-for-a-matrix-inner-divisor-on-many). We keep the whole-bidisk gap and treat $s=S_z(m,\delta)>1$. No assumption about the existence of a counterexample is made. The conclusion also has the formal $s=1$ version if [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) at that value is used, but the spectral obstruction in [Proposition 35.4.1](#proposition-a-large-sharp-block-in-the-weighted-wandering-test) requires $s>1$.

<a id="part-a-matrix-divisor-bound-at-degree-target"></a>

#### (i) Target

Fix $m,0<\delta<1,\gamma>1-(2/\pi)\arcsin(1/s)$. Let $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Let $S_1,S_2$ be commuting contractions on a separable Hilbert space, $C=F(S_1,S_2)$. Given $d\ge1$ orthonormal vectors $x_1,\ldots,x_d$, use $E=\mathbb C^d$ and

$$
X=d^{-1/2}\sum_i e_i\otimes x_i,\qquad
 h=\|(I_E\otimes C^*)X\|,\qquad
 \Lambda_b=[1+\log(1+b/d)]^\gamma .
$$

 Take any $d$-by-$d$ rational inner $\Phi$ regular on the closed disk with $\dim\mathcal K_\Phi\le b,\ b\ge d$. For each $\epsilon>0$,

<a id="equation-a-matrix-divisor-bound-at-degree-per-target"></a>

$$
\boxed{\displaystyle
      \|\Phi(S_1)^*X\|
              \ge s^{-1}-\epsilon-C_{\epsilon,m,\delta,\gamma}
                                 \Lambda_b h.}
\tag{35.5.5}
$$

 Here $\Phi(S_1)$ is the block matrix on the auxiliary coordinates with entries evaluated at $S_1$. The estimate is for a stack, not an inverse for every matrix-valued analytic input.

We first work on $H^2(W)$ with $S_1=M_z$ the forward shift and $S_2$ a commuting contraction. Thus $C$ is an analytic multiplier (use its action on constants and commutation, or reproducing kernels). In this step the family $(x_i)$ may have synthesis norm at most one. Put $\Delta=(1-s^{-2})^{1/2}$. We prove

<a id="equation-a-matrix-divisor-bound-at-degree-per-target-2"></a>

$$
\|P_\Phi X\|\le \Delta+\epsilon+C_\epsilon\Lambda_b h .
\tag{35.5.6}
$$

 Constants may depend on the fixed row parameters and $\gamma$. Every occurrence of a projection onto a model space includes the identity on $W$.

<a id="part-a-matrix-divisor-bound-at-degree-separation-at-polynomial-cost"></a>

#### (ii) Separation at polynomial cost

Fix $0<\tau<1/4$, retain $V_h$ as in [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns), and put $R=\tau^{-1}\sqrt{b/d}$. In this section $h$ used as a frame label is unrelated to the row error. We construct finite auxiliary spaces $D_0,E'=\bigoplus_c E$, a contraction

$$
S=M_L^*:H^2((E\oplus D_0)\otimes W)
                 \longrightarrow H^2(E'\otimes W),
$$

 where $L$ is an analytic multiplier from $E'$ to $E\oplus D_0$ acting independently of $W$, and a vector $V'$ with each group $c$ in a span of at most $C_\tau(2+R)^{C_\tau}$ scalar kernels tensored by $E\otimes W$. They satisfy

<a id="equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost"></a>

$$
\|S(V,0)-V'\|\le C\tau,\qquad
               |\,\|V'\|-\|V\|\,|\le C\tau .
\tag{35.5.7}
$$

 The constants outside the degree bound are absolute.

For label $h=(l,j)$ with dyadic scale $L_h=2^l$ as in [Proposition 35.5.1](#proposition-a-trace-estimate-for-a-matrix-inner-divisor-on-many) (using $l\ge0$ for the exponent), assign center $\theta_j=2\pi j/(8 L_h)$, radius $r_h=e^{-1/L_h}$. Place the constant at $l=0$, angle zero, radius zero. A frame vector can be approximated in $H^2$, to error $\tau/R$, by

<a id="equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost-2"></a>

$$
\sum_\alpha c_{h\alpha}k_{a_{h\alpha}},
   \qquad k_a(t)=\frac{\sqrt{1-|a|^2}}{1-\bar a t},\qquad
                \sum_\alpha |c_{h\alpha}|\le C .
\tag{35.5.8}
$$

 Use points at its radius within angle $D/L_h$ of its center, with $D\le C_\tau(2+R)^{C}$, on a common equal mesh at that scale having at most $A=C_\tau(2+R)^C$ points per arc of length $1/L_h$. Indeed the constant is already a kernel. For other labels integrate

$$
f_h(\zeta/r_h) k_{r_h\zeta}(t)\,dm(\zeta)/\sqrt{1-r_h^2}.
$$

 The integral is $f_h(t)$ by coefficients. The density in absolute value is at most $C L_h(1+L_h\,\mathrm{dist}(\zeta,e^{i\theta_j}))^{-3}$ by three finite differences. Cut off the tail and round each point to a mesh of step at most $c\tau/(R L_h)$, using the normalized kernel derivative bound $C L_h$ in the angular parameter. Enlarging the stated bounds absorbs rounding.

Choose $0<\eta=c\tau/R$ with $c$ a sufficiently small absolute constant. We will group kernels so that after merging equal points, and using $l_i$ for the scale exponent of a point, we have

<a id="equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost-3"></a>

$$
\sup_j\sum_{\substack{i:\ l_i\le l_j\\c(i)\ne c(j)}}
          |\langle k_{a_i},k_{a_j}\rangle|^2\le\eta^4 .
\tag{35.5.9}
$$

 For this we delete **frame labels before kernel expansion**. Delete $g$ consecutive levels in each period of $H$ levels, with uniformly random offset. For each remaining run starting at $l_0$, partition the circle into equal arcs of length comparable to $B2^{-l_0}$ with random rotation, or take the full circle if that quantity is at least one. Use no endpoints for the full circle. Delete any center in the run within $(D+M+2)2^{-l_0}$ of an endpoint. Group by run and arc. The expected deleted sum of $\|V_h\|_{S_2}^2$ is bounded by

$$
g/H+C(D+M+2)/B .
$$

 Here the first run can be truncated at level zero. Normalize angular units consistently, absorbing constants in $D,M$.

For $l_i\le l_j$ the squared kernel pairing is at most

$$
C\,2^{l_i-l_j}(1+2^{l_i}\operatorname{dist}(\arg a_i,\arg a_j))^{-2},
$$

 including the constant by the chosen convention. For distinct runs the sum in [(35.5.9)](#equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost-3) is $O(A2^{-g})$ by summing over mesh arcs and then levels. Within the same run but across groups the kernel angles are separated by at least $M2^{-l_0}$ by the deletion margin, so the sum costs $O(A/M)$. Choose $g\le C_\tau\log(2+R)$ and $M\le C_\tau(2+R)^C$ large enough to meet [(35.5.9)](#equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost-3). Take $H=\lceil Cg/\tau^2\rceil,\ B=C(D+M+2)/\tau^2$ with large constants. Use a realization with deleted sum at most $\tau^2$. Each group then has at most $C A(1+B)2^H\le C_\tau(2+R)^{C_\tau}$ different points. Contractive frame synthesis bounds the deletion error by $\tau$. A deletion estimate with a loss of $R$ here would require a much longer period and would spoil the logarithm in [(35.5.5)](#equation-a-matrix-divisor-bound-at-degree-per-target).

The synthesis norm of the row of inclusions $P_h E\hookrightarrow E$ is at most $R$ by [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns). Applied on separate input slots carrying $f_h\otimes V_h$, it shows that the replacement [(35.5.8)](#equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost-2) costs at most $\tau$. Split $c_{h\alpha}$ as two square roots of its modulus and a phase. Use one root in the input vector and one with its phase on the corresponding inclusion, now with one slot per $(h,\alpha)$. After grouping slots at equal points and a constant rescaling this gives a vector $V_0$ within $2\tau$ of $V$ of the form

$$
V_0=\sum_i k_{a_i}\otimes U_i v_i,\qquad
      \sum_i U_i U_i^*\le I_E,\qquad
      \sum_i\|v_i\|^2\le C R^2 .
$$

 Here $v_i\in E_i\otimes W,\ U_i:E_i\to E$, with identities on $W$ suppressed. The rescaling uses $\sum_\alpha |c_{h\alpha}|\le C$ on each original slot.

Use [(37.2.6)](matrix-quotients-and-derivative-tests.md#equation-one-projection-bound-for-many-changing-bases-contractive-analytic-separation-of-the-clusters) with $D_0=\bigoplus_i E_i$, slot embeddings $J_i$, and the group embeddings $I_c:E\to E'$. The required contraction sends

$$
k_{a_i}\otimes(U_i u\oplus 2\eta J_i u)
                      \ \longmapsto\ k_{a_i}\otimes I_{c(i)}U_i u .
$$

 In fact the absolute off-group Gram contribution for arguments $u_i$ is bounded by $2\eta^2\sum_i\|u_i\|^2$, by Cauchy–Schwarz with [(35.5.9)](#equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost-3) and $\sum_{i,j}\|U_j^*U_i u_i\|^2\le\sum_i\|u_i\|^2$, orienting one way at a tie. This proves contractivity on these vectors. The finite matrix interpolation proof in [Proposition 37.2.1(iii)](matrix-quotients-and-derivative-tests.md#part-one-projection-bound-for-many-changing-contractive-analytic-separation-of-the-clusters) supplies $S=M_L^*$. Explicitly, after removing the kernel normalizations from the positive Gram difference for coefficient maps $A_i,B_i$ on the two sides, one has

$$
A_i^*A_j-B_i^*B_j=(1-a_i\bar a_j)D_i^*D_j
$$

 for some maps $D_i$. Extend the isometry from $(A_i u,\bar a_i D_i u)$ to $(B_i u,D_i u)$ by zero on the orthogonal complement. Solving the lower component of this contractive block map on $(v,\bar t y)$ for lower output $y$ defines the upper output $L(t)^*v$. The inverse in the lower equation exists by $|t|<1$, and comparison of squares gives a contraction. The entries are anti-analytic as required and give the displayed values. Tensor by $I_W$.

Take $V'$ to be the prescribed sum in the output groups. The extra input slots have norm at most $C\eta R$ by orthogonality. The difference of the squares of the norms of $V_0$ and $V'$ is at most $C\eta^2 R^2$ by the off-group estimate. These facts prove [(35.5.7)](#equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost), also using the replacement error. Empty lists are allowed.

<a id="part-a-matrix-divisor-bound-at-degree-the-row-constraint"></a>

#### (iii) The row constraint

Put $X'=S(X,0)$, so $\|X'\|\le1,\ \|(I_{E'}\otimes C^*)X'\|\le h$. Indeed $L$ and the row act on separate tensor factors in the coefficient space, as analytic multipliers of the same disk variable, so the adjoints intertwine. For each group form the scalar Blaschke product $Q_c$ of its different points. The group component of $V'$ is in $\ker M_{Q_c}^*$. At any fixed $\rho>0$, apply [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) at target one separately on each group. With $Q=\bigoplus_c Q_c I_E$,

$$
\|X'\|\le (s+\rho)\|M_Q^* X'\|
                                     +C_{\rho,\tau}\Lambda_b h .
$$

 Indeed the algebra columns cost at most $C_\rho[1+\log(1+\deg Q_c)]^\gamma$ by [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with all preceding multiplicities zero. The polynomial degree bound of [Proposition 35.5.2(ii)](#part-a-matrix-divisor-bound-at-degree-separation-at-polynomial-cost) and $R=\tau^{-1}\sqrt{b/d}$ give the stated common budget. In the adjoint identity commute the last coefficient past the corresponding scalar $Q_c$, then take the direct sum. Matrix norm estimates use the commuting-contraction calculus of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) and [Proposition 35.3.4(i)](#part-weighted-singular-counts-and-one-hankel-two-weighted-comparisons).

Since $M_Q$ is isometric, writing $\Delta_\rho=(1-(s+\rho)^{-2})^{1/2}>0$ gives

$$
\|P_{\ker M_Q^*}X'\|
        \le\Delta_\rho+C'_{\rho,\tau}\Lambda_b h .
$$

 Indeed for $a,e\ge0$ use $(a-e)_+^2\ge a^2-2ae$ with $a=\|X'\|$, then the tangent bound for the square root at $\Delta_\rho^2$. By [(35.5.7)](#equation-a-matrix-divisor-bound-at-degree-per-separation-at-polynomial-cost), $\|(I-S^*S)^{1/2}(V,0)\|\le C\sqrt\tau$. Thus [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns) yields

$$
\begin{aligned}
    \|V\|^2&\le \Re\langle X,V\rangle
      \le |\langle X',V'\rangle|+C\sqrt\tau\\
      &\le (\Delta_\rho+C'_{\rho,\tau}\Lambda_b h)\|V\|
                                    +C'\sqrt\tau .
 \end{aligned}
$$

 In the last step the $O(\tau)$ norm difference costs at most $O(\tau)$ using the actual projection norm of $X'$, which is at most one. The quadratic inequality, followed by $\|P_\Phi(X-V)\|\le C\tau$, proves [(35.5.6)](#equation-a-matrix-divisor-bound-at-degree-per-target-2) by choosing $\rho$ and then $\tau$ small enough. The constant multiplying $\Lambda_b h$ can depend on these choices.

<a id="part-a-matrix-divisor-bound-at-degree-compression-and-the-lower-bound"></a>

#### (iv) Compression and the lower bound

For the general pair replace $S_1$ first by $r S_1,\ 0<r<1$, and take the commuting isometric coextension $(A_1,A_2)$ of [Proposition 35.1.5(iii)](#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) with the spare summand of [Proposition 35.3.4(i)](#part-weighted-singular-counts-and-one-hankel-two-weighted-comparisons) if necessary. The original space, invariant under the adjoints, lies entirely in the pure part of $A_1$, since $\|(A_1^*)^k x\|\le r^k\|x\|$ there. The unitary part $\bigcap_k A_1^k\mathcal H$ is invariant under $A_2$ by commutation. Thus compressing to the pure part gives a forward shift and a commuting contraction, and preserves the action of all the adjoint polynomials on original inputs. The same holds by norm limits for the row and for the regular rational matrix. The $x_i$ remain orthonormal on this part.

Consequently $\|\Phi(rS_1)^*X\|^2=1-\|P_\Phi X\|^2$ on the indicated realization, with [(35.5.6)](#equation-a-matrix-divisor-bound-at-degree-per-target-2) at $h_r=\|(I_E\otimes F(rS_1,S_2)^*)X\|$. Since the projection norm is at most one and $\sqrt{1-\Delta^2}=s^{-1}>0$, the loss from $s^{-1}$ is at most $2s(\|P_\Phi X\|-\Delta)_+$ by subtraction of squares. Choose the slack in [(35.5.6)](#equation-a-matrix-divisor-bound-at-degree-per-target-2) accordingly. Let $r\uparrow1$ for each individual datum by polynomial approximation and the matrix calculus. This proves [(35.5.5)](#equation-a-matrix-divisor-bound-at-degree-per-target).

The auxiliary operation $S$ commutes past the adjoint of the analytic row. The projection $P_\Phi$ need not do so and is only used to bound norms by [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns). The argument needs no analytic equation with a prescribed matrix denominator and matrix-valued unknowns. For $d=1$ the statement is an immediate consequence of [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays). The new dependence in [(35.5.5)](#equation-a-matrix-divisor-bound-at-degree-per-target) is on $b/d$ with no restriction on the individual locations or ordering of elementary factors.

<a id="theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor"></a>

### Theorem 35.5.3. The sharp relative singular count without a multiplicity factor (conditional)

Use [Proposition 35.4.3(ii)](#part-relative-singular-counts-under-one-shift-two-finite-index-tools), [Lemma 35.4.5(i)](#part-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison), [Lemma 35.4.5(iii)](#part-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict-barrier-to-improving)–[Lemma 35.4.5(iv)](#part-sharp-threshold-for-finite-shift-multiplicity-arbitrarily-many-directions-with-the-same-obstruction), and [Proposition 35.5.1](#proposition-a-trace-estimate-for-a-matrix-inner-divisor-on-many)–[Proposition 35.5.2](#proposition-a-matrix-divisor-bound-at-degree-per-orthogonal-column). We resolve the multiplicity question in [Lemma 35.4.5(iv)](#part-sharp-threshold-for-finite-shift-multiplicity-arbitrarily-many-directions-with-the-same-obstruction). All statements about the sharp obstruction below are conditional on $s>1$.

<a id="part-the-sharp-relative-singular-count-without-comparison"></a>

#### (i) Comparison

Take the fixed row length $m$, $0<\delta<1$, full closed-bidisk gap $\delta\le|F|\le1$, $s=S_z>1$, and any fixed $\gamma>1-(2/\pi)\arcsin(1/s)$. Let $S_1,S_2$ be commuting contractions on a separable Hilbert space, $N=S_1^*,\ R=F(S_1,S_2)$. Take any bounded operator $H:\mathcal D\to\mathcal X$ into their space such that

$$
N HH^*N^*\le HH^* .
$$

 As in [Proposition 35.4.3](#proposition-relative-singular-counts-under-one-shift) put $Z=R^*H$, and write $n_T(a)$ for the spectral count of $|T|$ on $[a,\infty)$. For every **$L>s$** there are $c,C>0$ depending only on $m,\delta,\gamma,L$ such that

<a id="equation-the-sharp-relative-singular-count-without-a-comparison"></a>

$$
\boxed{\displaystyle
     n_H(t)\le n_Z(\lambda)
             + C e^{-c(t/\lambda)^{1/\gamma}}\, n_H(t/L)
                     \qquad(t,\lambda>0).}
\tag{35.5.10}
$$

 More precisely for $0<a<t,\ b=n_H(a)<\infty,\ d=n_H(t)-n_Z(\lambda)>0$, for each $\epsilon>0$,

<a id="equation-the-sharp-relative-singular-count-without-a-comparison-2"></a>

$$
t\le (s+\epsilon)a+
                C_\epsilon\lambda [1+\log(1+b/d)]^\gamma .
\tag{35.5.11}
$$

 There is no assumption on the shift multiplicity and no invariance required under the second shift. The proof of the upper comparison works also at $s=1$ using [Proposition 35.5.2](#proposition-a-matrix-divisor-bound-at-degree-per-orthogonal-column) with its corresponding scalar input. We will only apply the extremal-law and curve obstruction here when $s>1$.

We prove a version with **selected preimages**. Take any $d\ge1$ orthonormal $x_i$ with $H f_i=x_i$ for some inputs, and put

$$
K^2=d^{-1}\sum_i\|f_i\|^2,\qquad
     h^2=d^{-1}\sum_i\|R^*x_i\|^2 .
$$

 For any $a>0$ with $b_0=n_H(a)<\infty$, each $\xi>0$ satisfies

<a id="equation-the-sharp-relative-singular-count-without-a-comparison-3"></a>

$$
\boxed{\displaystyle
         s^{-1}-\xi\le a K+
                C_\xi h [1+\log(1+b_0/d)]^\gamma.}
\tag{35.5.12}
$$

 There is no smallness assumption on $Z$ outside the selected vectors. Their preimages need not be orthogonal. The norm in $K$ is the actual input norm of $H$.

<a id="part-the-sharp-relative-singular-count-without-one-invariant-restriction"></a>

#### (ii) One invariant restriction

Project the preimages and restrict the input to $(\ker H)^\perp$ if needed to work with separable spaces. Obtain $N H=H U$ with $U$ isometric as in [Proposition 35.4.2(ii)](#part-schatten-comparison-under-one-shift-shift-reduction). Indeed the map $H^*x\mapsto H^*N^*x$ is contractive. Extend by zero on the orthogonal complement after closing it and take adjoints to obtain $NH=HT$ with $T$ contractive. Use the isometric dilation with first coordinate $Tx$, remaining coordinates $(I-T^*T)^{1/2}x,d_0,d_1,\ldots$, and extend $H$ by zero. Both positive counts are preserved.

Use [Proposition 35.4.3(ii)](#part-relative-singular-counts-under-one-shift-two-finite-index-tools) invariant selection on $H$ at $a$ with slack $\eta>0$, obtaining $\mathcal M\subset\mathcal D$ invariant of codimension at most $b_0$ with $\|H|_\mathcal M\|\le(1+\eta)a$. Indeed $U^*H^*H U\le H^*H$. As in [Lemma 35.4.5(i)](#part-sharp-threshold-for-finite-shift-multiplicity-a-finite-rank-comparison), separate the unit-circle eigenspaces of the compression of $U$ to $\mathcal D\ominus\mathcal M$. Their span $\mathcal U$ reduces $U$ by equality of norms in compression. If $P_*$ projects onto the closed span of unit-circle eigenspaces of $N$, we have

$$
H\mathcal U\subseteq P_*\mathcal X,\qquad
                   \|P_*x\|\le C_{m,\delta}\|R^*x\| .
$$

 For the second claim each unit-circle eigenprojection of $N$ commutes with $S_2^*$, since it is the strong limit of the Cesàro means of the powers of $N$ multiplied by the reciprocal eigenvalue before taking powers. Indeed the eigenspace reduces $N$, and on its orthogonal complement the range of the identity minus this rescaled contraction is dense, where convergence follows by telescoping. The density uses equality of the fixed spaces of a contraction and its adjoint. On that eigenspace the adjoint of the row is the adjoint of the frozen disk calculus at the adjoint of the restricted second adjoint, so the disk inverse gives the uniform lower bound. Sum over orthogonal eigenspaces. Also $P_*$ reduces $S_1$.

Set $\mathcal M_1=\mathcal M\oplus\mathcal U$. It is invariant and

$$
\|(I-P_*)H|_{\mathcal M_1}\|\le(1+\eta)a .
$$

 Write $\pi$ for projection to its orthogonal complement, regarded as the quotient map, and $A$ for the compressed contraction there. Then $\pi U=A\pi$, $\dim A\le b_0$ and its spectral radius is strictly below one, with the zero space allowed.

<a id="part-the-sharp-relative-singular-count-without-encoding-all-selected-vectors"></a>

#### (iii) Encoding all selected vectors

Define $B:H^2(\mathbb C^d)\to\mathcal D\ominus\mathcal M_1$ by

$$
B p=\sum_{i=1}^d\sum_{k\ge0}p_{ki} A^k\pi f_i,\qquad
                   p_i(z)=\sum_k p_{ki} z^k .
$$

 It is bounded by finite dimension and the spectral radius bound, with no uniform norm needed. We have $B M_z=A B$. There is a square rational inner matrix $\Theta$, regular on the closed disk, with

<a id="equation-the-sharp-relative-singular-count-without-a-encoding-all-selected-vectors"></a>

$$
\ker B=\Theta H^2(\mathbb C^d),\qquad
          \dim\mathcal K_\Theta=\operatorname{rank}B\le b_0 .
\tag{35.5.13}
$$

Here is an elementary proof. If the rank is positive, the range of $B^*$ is a nonzero finite backward-shift invariant space. Choose an eigenvector in it. By the coefficient recursion it has form $k_a v$ for $|a|<1$ and a unit vector $v$ after normalization. Thus $\ker B$ is contained in the range of multiplication by

$$
D(z)=I-vv^*+\beta_a(z)vv^* .
$$

 This range is exactly $(k_a v)^\perp$ by the one-dimensional disk calculation on the $v$ component. The rank of $B M_D$ drops by one since $M_D$ maps isometrically onto that codimension-one range containing $\ker B$. The new map still intertwines $M_z$ into $A$. Iterate, multiplying the factors in their selection order. This proves [(35.5.13)](#equation-the-sharp-relative-singular-count-without-a-encoding-all-selected-vectors) including rank zero.

For $1\le j\le d$ put $g_j=\sum_i\Theta_{ij}(U) f_i$. Each $g_j$ belongs to $\mathcal M_1$ by applying [(35.5.13)](#equation-the-sharp-relative-singular-count-without-a-encoding-all-selected-vectors) to column $j$ and using the quotient identity for the rational calculus. Moreover

<a id="equation-the-sharp-relative-singular-count-without-a-encoding-all-selected-vectors-2"></a>

$$
\sum_j\|g_j\|^2=\sum_i\|f_i\|^2=dK^2 .
\tag{35.5.14}
$$

 Here we measure $K$ with the current preimages, which can only have decreased at the initial projection. The matrix acting on this stack is the **transpose** $\Theta^{\mathsf T}$ evaluated at the isometry $U$. Its values are unitary on the circle. Use the shift and unitary decomposition, or an extending unitary and the spectral theorem.

Set $\Phi(z)=\overline{\Theta(\bar z)}$ entrywise, without transpose. Its model space has the same dimension by coefficient conjugation. For $X=d^{-1/2}\sum_i e_i\otimes x_i$,

$$
(\Phi(S_1)^*X)_j
             =\frac{1}{\sqrt d}\sum_i \Phi_{ij}(S_1)^*H f_i
             =\frac{1}{\sqrt d} H g_j .
$$

 Here the adjoint gives the transpose and $NH=HU$ gives the entrywise conjugated coefficients. By [(35.5.14)](#equation-the-sharp-relative-singular-count-without-a-encoding-all-selected-vectors-2), after projection off $P_*$ the stack has norm at most $(1+\eta)a K$. Its remaining component has norm at most $\|(I_E\otimes P_*)X\|\le C_{m,\delta}h$ by commutation and contractivity, where $E=\mathbb C^d$. Apply [(35.5.5)](#equation-a-matrix-divisor-bound-at-degree-per-target) at $b=\max(d,b_0)$, absorb the constant factor in the logarithm and let $\eta\downarrow0$. This proves [(35.5.12)](#equation-the-sharp-relative-singular-count-without-a-comparison-3).

To obtain [(35.5.11)](#equation-the-sharp-relative-singular-count-without-a-comparison-2), choose $d$ orthonormal inputs in the high subspace of $H$ at $t$ perpendicular to the high input subspace of $Z$ at $\lambda$. On their span $H$ is bounded below by $t$ while $Z$ has norm at most $\lambda$. Diagonalize the compressed square of $H$ there and divide the resulting vectors by their individual image norms. This gives preimages with $K\le1/t,\ h\le\lambda/t$. Choose $\xi>0$ with $(s^{-1}-\xi)^{-1}\le s+\epsilon$. Then [(35.5.12)](#equation-the-sharp-relative-singular-count-without-a-comparison-3) gives [(35.5.11)](#equation-the-sharp-relative-singular-count-without-a-comparison-2). For $a=t/L,\ s+\epsilon<L$, rearrange to get [(35.5.10)](#equation-the-sharp-relative-singular-count-without-a-comparison) for large $t/\lambda$, then increase $C$ for bounded ratios. Infinite counts on the right and $d\le0$ are immediate.

<a id="part-the-sharp-relative-singular-count-without-spectral-consequences-and-tests"></a>

#### (iv) Spectral consequences and tests

**The row square.** Let $D(h)$ be the closed lower spectral count of $A=RR^*$ at $h^2$ for an arbitrary finite commuting pair. Then for every $L>s$,

<a id="equation-the-sharp-relative-singular-count-without-a-spectral-consequences-and-tests"></a>

$$
D(h)\le C e^{-c h^{-1/\gamma}}D(Lh).
\tag{35.5.15}
$$

 Take $H=A^{-1/2}$, which exists by individual algebra inversion. We have $N^*A N\le A$ by commutation with the row adjoints, hence $N A^{-1}N^*\le A^{-1}$ by conjugating to a contraction. Also $R^*H$ is an isometry. Use [(35.5.10)](#equation-the-sharp-relative-singular-count-without-a-comparison) with $t=1/h,\ \lambda=2$. This improves the allowed enlargement in [(35.3.19)](#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results-2). There is no claim here that the threshold $s$ is optimal for this particular square.

**Actual weighted curve.** Use [Proposition 35.4.1](#proposition-a-large-sharp-block-in-the-weighted-wandering-test) at $r=1/s$, with its $q=q(N)\to\infty,\ q=o(N^{1/4})$, the chosen base data at budget $h^{-2}$, and its $D=D(h)$ with $h[1+\log(2+D)]^\gamma=o(1)$. Let $H$ be its actual weighted map with $M=I+Y^*Y+h^{-2}\sum_i Q_i^*Q_i$, and let $H_z$ be its restriction to the delayed inputs with the augmented weight $M'$ of [(35.4.3)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-3). For any fixed $0<\beta<r,\ 0<\beta'<r^2$, in the order of limits in [Proposition 35.4.1](#proposition-a-large-sharp-block-in-the-weighted-wandering-test) we obtain

<a id="equation-the-sharp-relative-singular-count-without-a-spectral-consequences-and-tests-2"></a>

$$
\boxed{\begin{aligned}
   h^{1/\gamma}\log(1+n_H(\beta)/q)&\ \longrightarrow+\infty,\\
   h^{1/\gamma}\log(1+n_{H_z}(\beta')/(q^2D))&\ \longrightarrow+\infty .
 \end{aligned}}
\tag{35.5.16}
$$

 Indeed both inputs are invariant under multiplication by $\bar z$, an isometry intertwining into $N$ by [Proposition 35.3.4(v)](#part-weighted-singular-counts-and-one-hankel-a-single-adjoint-orbit-on-the-actual-curves). [(35.4.1)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization)–[(35.4.6)](#equation-a-large-sharp-block-in-the-weighted-many-correlated-inputs) give image spaces of dimensions at least $(1-o(1))q,\ (1-o(1))q^2 D$, respectively, with preimage norms on their unit spheres at most $1+o(1),\ r^{-1}+o(1)$. The row on these unit vectors costs $o(h)$. These statements use the polar factor of the projected wandering vectors, the smaller threshold $h^2$, and the correlated inputs of [(35.4.6)](#equation-a-large-sharp-block-in-the-weighted-many-correlated-inputs). In [(35.5.12)](#equation-the-sharp-relative-singular-count-without-a-comparison-3) the terms $\beta K,\beta' K$ are strictly below $r$ by fixed amounts. This forces [(35.5.16)](#equation-the-sharp-relative-singular-count-without-a-spectral-consequences-and-tests-2). In particular it is the row error on these selected images that gives divergence after multiplying by $h^{1/\gamma}$, in place of a fixed lower bound from the global $O(h)$ estimate.

For either map the output lies in the truncated space of dimension at most $N(N-1)$. These lower counts are compatible with the order of choice, since $N$ is taken sufficiently large **after** the base problem, $h$ and $D$. Also [(35.4.4)](#equation-a-large-sharp-block-in-the-weighted-statements-and-normalization-4) caps the delayed norm at $r+o(1)$, above the second threshold in [(35.5.16)](#equation-the-sharp-relative-singular-count-without-a-spectral-consequences-and-tests-2).

**Sharpness for the comparison.** Conditional on $s>1$, use [(35.4.27)](#equation-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict) at the exact law of [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost), with penalties $u\downarrow0$ and changing parents such that $\alpha\to1/s$. On the input of functions of the first coordinate alone, $\|Z\|\le\alpha\sqrt u$, and $n_H(t)=1$ for $\alpha<t\le1$. With $t=1,\lambda=2\sqrt u$ this contradicts [(35.5.10)](#equation-the-sharp-relative-singular-count-without-a-comparison) for $1<L<s$, even with any factor tending to zero. The lifted symbol in [(35.4.28)](#equation-sharp-threshold-for-finite-shift-multiplicity-arbitrarily-many-directions-with-the-same) permits arbitrarily large common counts. This is a conditional sharpness statement for the class of operators. It neither constructs such parents nor transfers the upper count to the unchanged curve symbol. At $L=s$ the proof of [(35.5.10)](#equation-the-sharp-relative-singular-count-without-a-comparison) loses its positive slack. The bounds do not by themselves resolve $B_z=0$ or uniform inversion. See [Proposition 35.6.1](#proposition-forward-counts-and-concentration-near-the-delayed-extremal-norm) for the forward count and concentration consequence. The common-subspace result of [Proposition 35.5.4](#proposition-exact-division-on-a-common-subspace-for-a-matrix-inner) has the transfer limitation described in [Proposition 35.5.5](#proposition-a-limit-on-passing-from-common-matrix-targets-to-scalar).

<a id="proposition-exact-division-on-a-common-subspace-for-a-matrix-inner"></a>

### Proposition 35.5.4. Exact division on a common subspace for a matrix inner denominator (conditional)

We use [Proposition 35.5.1](#proposition-a-trace-estimate-for-a-matrix-inner-divisor-on-many)–[Proposition 35.5.2](#proposition-a-matrix-divisor-bound-at-degree-per-orthogonal-column). We pass from a condition on orthogonal tests to one numerical projection chosen before the row. The key is that a constant change of coordinates carries a finite backward-shift invariant space to another such space without increasing dimension.

<a id="part-exact-division-on-a-common-subspace-statement"></a>

#### (i) Statement

Use the bidisk algebra $A$, a fixed finite $m$, $0<\delta<1$, and all algebra rows $F$ with $\delta\le |F|\le1$ on the whole closed bidisk. Suppose $s=S_z(m,\delta)>1$, take $\gamma>1-(2/\pi)\arcsin(1/s)$. The proof of this upper estimate also applies with the corresponding input of [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) at $s=1$.

Let $E=\mathbb C^p$, and let $\Phi(z)$ be a square rational inner matrix on $E$, regular up to the circle, of total degree

$$
b=\dim\mathcal K_\Phi,\qquad
                 \mathcal K_\Phi=H^2(E)\ominus\Phi H^2(E).
$$

 Fix $0\le l<p$ and $\epsilon>0$. There is an orthogonal projection $P$ on $E$ of rank at least $p-l$, **independent of the parent row**, such that for every $F$ as above there are algebra matrices

<a id="equation-exact-division-on-a-common-subspace-for-statement"></a>

$$
\boxed{\begin{aligned}
       P&=(I_E\otimes F)G+\Phi(z)B ,\\
       \|B\|_\infty&\le s+\epsilon,\qquad
       \|G\|_\infty\le C_{\epsilon,\gamma,m,\delta}
                            [1+\log(1+b/(l+1))]^\gamma .
 \end{aligned}}
\tag{35.5.17}
$$

 Use operator norms, $G:E\to E\otimes\mathbb C^m,\ B:E\to E$. A fixed left projection in the target is essential to the estimate as proved. No assertion is made that the columns can be prescribed on an arbitrary subspace. One may replace $P$ by the inclusion of its range by restricting the inputs. The same conclusion holds on the other axis by symmetry.

<a id="part-exact-division-on-a-common-subspace-a-bound-with-the-largest-covariance-eigenvalues-deleted"></a>

#### (ii) A bound with the largest covariance eigenvalues deleted

Work first on $H^2(W)$, with $S_1=M_z$, $S_2$ any commuting contraction, and $C=F(S_1,S_2)$. Allow any finite orthogonal direct sum of these tests, even for **different** parents. Such a sum still has a pure first shift. The estimate of [Proposition 35.5.2](#proposition-a-matrix-divisor-bound-at-degree-per-orthogonal-column) applies with this row operator and with the following change of input. Take $X\in E\otimes H^2(W)$ and let $D_X$ be its unnormalized covariance on $E$, so

$$
\operatorname{tr}(T D_X)=\langle (T\otimes I)X,X\rangle
         \quad(T=T^*),\qquad \operatorname{tr} D_X=\|X\|^2.
$$

 Write $h_X=\|(I_E\otimes C^*)X\|$ and $\Lambda_k=[1+\log(1+b/k)]^\gamma$ for $1\le k\le p$. Whenever $D_X\le k^{-1}\|X\|^2 I_E$,

<a id="equation-exact-division-on-a-common-subspace-for-a-bound-with-the-largest-covariance"></a>

$$
(s^{-1}-\xi)\|X\|
             \le \|\Phi(S_1)^* X\|+C_\xi\Lambda_k h_X
\tag{35.5.18}
$$

 for any fixed $\xi>0$. To see this normalize the vector, omitting the zero case. In [(35.5.4)](#equation-a-trace-estimate-for-a-matrix-inner-orthogonal-columns) take the upper degree $\max(b,k)$ and use $k$ in place of $d$ in the covariance bound. The proof uses only that bound and $\|X\|\le1$. Thus $R=\tau^{-1}\sqrt{\max(b,k)/k}$. [Proposition 35.5.2(ii)](#part-a-matrix-divisor-bound-at-degree-separation-at-polynomial-cost)–[Proposition 35.5.2(iii)](#part-a-matrix-divisor-bound-at-degree-the-row-constraint) are unchanged with this $R$, regardless of the actual number $p$ of slots. In [(35.5.6)](#equation-a-matrix-divisor-bound-at-degree-per-target-2) the only use of the individual row is the application of [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) to each separated group. Use it separately in each direct summand with the same budget. The separating multiplier in the auxiliary coordinates intertwines the adjoints for every summand. Now subtract squares as in [Proposition 35.5.2(iv)](#part-a-matrix-divisor-bound-at-degree-compression-and-the-lower-bound) on the unit vector, then rescale. The same argument with $k=1$ always applies.

For general $X$, let $\lambda_1\ge\cdots\ge\lambda_p\ge0$ be the eigenvalues of $D_X$. Then

<a id="equation-exact-division-on-a-common-subspace-for-a-bound-with-the-largest-covariance-2"></a>

$$
\boxed{\displaystyle
    (s^{-1}-\xi)
          \left(k\lambda_k+\sum_{i>k}\lambda_i\right)^{1/2}
          \le \|\Phi(S_1)^* X\|+ C_\xi\Lambda_k h_X .}
\tag{35.5.19}
$$

 If $\lambda_k=0$ this is immediate. Otherwise use the positive numerical contraction $J$ diagonal in this eigenbasis, with entries $(\lambda_k/\lambda_i)^{1/2}$ for $i\le k$ and one for $i>k$. For $Y=(J\otimes I)X$, the square of its norm is the quantity in parentheses, its covariance norm is $\lambda_k$, and $h_Y\le h_X$.

The image $J\mathcal K_\Phi$ of the model space in $H^2(E)$ is invariant for the backward shift and has dimension at most $b$. It is $\mathcal K_\Psi$ for a square rational inner matrix $\Psi$ of degree at most $b$. Indeed its orthogonal complement is a shift-invariant subspace of finite codimension. The construction in [(35.5.13)](#equation-the-sharp-relative-singular-count-without-a-encoding-all-selected-vectors) applies to the quotient map, or one can remove a kernel eigenvector of the backward shift and factor one elementary inner matrix at a time. Thus

$$
\begin{aligned}
 \|\Psi(S_1)^* Y\|
    &=\operatorname{dist}(Y,\mathcal K_\Psi\otimes W)\\
    &\le \operatorname{dist}(X,\mathcal K_\Phi\otimes W)
                  =\|\Phi(S_1)^*X\|.
 \end{aligned}
$$

 Apply [(35.5.18)](#equation-exact-division-on-a-common-subspace-for-a-bound-with-the-largest-covariance) to $Y,\Psi$. This proves [(35.5.19)](#equation-exact-division-on-a-common-subspace-for-a-bound-with-the-largest-covariance-2). A change of coordinates on the vector alone does not generally commute with $\Phi(S_1)^*$.

<a id="part-exact-division-on-a-common-subspace-one-projection"></a>

#### (iii) One projection

Choose a small fixed $\rho>0$. For $k\ge1$, dropping the $k\lambda_k$ in [(35.5.19)](#equation-exact-division-on-a-common-subspace-for-a-bound-with-the-largest-covariance-2), choosing $\xi$ small, and using the scalar inequality for the square of a sum with slack gives

<a id="equation-exact-division-on-a-common-subspace-for-one-projection"></a>

$$
\sum_{i>k}\lambda_i
        \le (s+\rho)^2\|\Phi(S_1)^*X\|^2
                          +C_\rho^2\Lambda_k^2 h_X^2 .
\tag{35.5.20}
$$

 The $k=0$ version with all the eigenvalues and $\Lambda_1$ follows directly from [(35.5.18)](#equation-exact-division-on-a-common-subspace-for-a-bound-with-the-largest-covariance). Choose $0<\theta<1$ with $(s+\rho)/\sqrt{1-\theta}<s+\epsilon$, taking $\rho<\epsilon$. Set $k=\lfloor \theta(l+1)/2\rfloor$. In either case the cost factor is bounded by $C_\theta[1+\log(1+b/(l+1))]^\gamma$, since $\max(1,k)\ge\theta(l+1)/4$.

For each vector test the left side of [(35.5.20)](#equation-exact-division-on-a-common-subspace-for-one-projection) is

$$
\min_{0\le T\le I_E,\ \operatorname{tr}T\le k}
                           \operatorname{tr}((I_E-T)D_X).
$$

 This follows by taking diagonal entries in the eigenbasis. There is one $T$ giving [(35.5.20)](#equation-exact-division-on-a-common-subspace-for-one-projection) with this trace expression simultaneously for **all** pure shift tests, parents and vectors. For any finite family of inequalities a failure separates the compact convex set of their left-minus-right values from the closed negative orthant. Thus a nonnegative combination has strictly positive minimum. The direct sum of the tests with vectors multiplied by square roots of the coefficients is permitted in [Proposition 35.5.4(ii)](#part-exact-division-on-a-common-subspace-a-bound-with-the-largest-covariance-eigenvalues-deleted) and contradicts [(35.5.20)](#equation-exact-division-on-a-common-subspace-for-one-projection). Compactness of the matrix constraint set gives the assertion for every test.

Let $P$ be the spectral projection of $T$ below $\theta$. Its codimension is at most $k/\theta\le(l+1)/2$, hence at most $l$ by integrality also when $l=0$. Since $I_E-T\ge(1-\theta)P$, there are constants

$$
B_0=(s+\rho)/\sqrt{1-\theta}<s+\epsilon,\qquad
    G_0=C_{\epsilon,\gamma,m,\delta}[1+\log(1+b/(l+1))]^\gamma
$$

 such that for every indicated parent and test

<a id="equation-exact-division-on-a-common-subspace-for-one-projection-2"></a>

$$
\|(P\otimes I)X\|^2
                    \le B_0^2\|\Phi(S_1)^*X\|^2+G_0^2 h_X^2 .
\tag{35.5.21}
$$

 This extends to every commuting pair by [Proposition 35.5.2(iv)](#part-a-matrix-divisor-bound-at-degree-compression-and-the-lower-bound), first using $r S_1$ and the pure part of the isometric coextension, then passing to the limit. The same numerical $P$ works in every step. Separability suffices, since vectors of interest below generate separable subspaces.

<a id="part-exact-division-on-a-common-subspace-return-to-the-algebra"></a>

#### (iv) Return to the algebra

For a fixed $F$ put $D=[G_0(I_E\otimes F),B_0\Phi]$. There exists an individual algebra right inverse $L$ by individual inversion of $F$. Equation [(35.5.21)](#equation-exact-division-on-a-common-subspace-for-one-projection-2) gives $D(S)D(S)^*\ge P\otimes I$ for every commuting pair. We claim

<a id="equation-exact-division-on-a-common-subspace-for-return-to-the-algebra"></a>

$$
\inf_{DY=P}\|Y\|_\infty\le1
\tag{35.5.22}
$$

 in the algebra with matrix operator norm. Here is a separation proof to keep track of the auxiliary factor in the test.

If [(35.5.22)](#equation-exact-division-on-a-common-subspace-for-return-to-the-algebra) fails, separate the convex set of continuous Hermitian majorants of $Y^*Y$ on $\mathbb T^2$, for feasible algebra matrices $Y$, from the open set of continuous Hermitian functions strictly below $c I_E$, for some $1<c<\inf\|Y\|_\infty^2$. Convexity follows by expanding squares at convex combinations. The separating functional is positive by upward closure and can be normalized at the identity. Write it as integration of $\operatorname{tr}(D_0(t)\,\cdot)$ against a probability $\mu$ with a positive semidefinite measurable $D_0(t)$ of trace one. This follows by entrywise measure representation and taking densities relative to the trace measure, with positivity tested on a countable dense list of constant vectors.

Regard $\zeta=D_0^{1/2}$ as a vector in $E\otimes L^2(\mu;\overline E)$, of norm one. Then $\|Y\zeta\|^2\ge c$ for every feasible $Y$, by comparison with scalar constants increasing to $c$. Let $\mathcal H$ be the closed span of all scalar algebra multiples of the $p$ rows of $\zeta$ in $L^2(\mu;\overline E)$. The coordinate multipliers there are commuting isometries. With these operators in [(35.5.21)](#equation-exact-division-on-a-common-subspace-for-one-projection-2) there is $g$ in the appropriate finite stack of copies of $\mathcal H$ with

$$
Dg=P\zeta,\qquad\|g\|\le1 .
$$

 Indeed $D(S)^*x\mapsto(P\otimes I)x$ is contractive on its range by [(35.5.21)](#equation-exact-division-on-a-common-subspace-for-one-projection-2). Extend by continuity and zero and take its adjoint applied to $\zeta$.

By construction there are algebra matrices $Y_j$ with $Y_j\zeta\to g$. Correct them to $Y_j+L(P-DY_j)$. They solve the exact equation and their products with $\zeta$ still converge to $g$, since $L$ is bounded for this individual row. This contradicts $c>1$. The boundary norms of algebra matrices used here agree with the closed-bidisk norms by the maximum principle on scalar pairings. Take a little slack in [(35.5.22)](#equation-exact-division-on-a-common-subspace-for-return-to-the-algebra), absorb it in $G_0$, and use the strict slack in $B_0$. This proves [(35.5.17)](#equation-exact-division-on-a-common-subspace-for-statement).

<a id="part-exact-division-on-a-common-subspace-checks"></a>

#### (v) Checks

For $b=0$ the constant unitary matrix alone solves the equation. For $l=0$ the scalar determinant denominator suffices at logarithmic cost in $1+b$, since the adjugate has operator norm one on the circle. For $\Phi=Q I_E$ with scalar degree $n\ge1$ the total degree is $np$. With $l+1$ comparable to $p$, [(35.5.17)](#equation-exact-division-on-a-common-subspace-for-statement) gives the scalar logarithm of $1+n$. For any nonzero range vector of $P$ of norm one, pairing the equation on that vector gives the scalar equation with the same individual bounds. [(35.4.26)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-lower-test-for-every-denominator) at target one on parents $F_*(Q,w)$ thus precludes a replacement of $s$ by a smaller limiting uniform constant even with the freedom of the subspace.

The two uses of direct sums have different purposes. In [Proposition 35.5.4(ii)](#part-exact-division-on-a-common-subspace-a-bound-with-the-largest-covariance-eigenvalues-deleted) the numerical contraction changes the model space, retaining a bound for its total degree. In [Proposition 35.5.4(iii)](#part-exact-division-on-a-common-subspace-one-projection) the matrix denominator is held fixed across the different rows to get a single $P$. The proof supplies neither a common choice of $G,B$ for different parents nor an inverse estimate independent of $b/(l+1)$ on the whole target. The logarithmic term and the removed subspace both matter.

<a id="proposition-a-limit-on-passing-from-common-matrix-targets-to-scalar"></a>

### Proposition 35.5.5. A limit on passing from common matrix targets to scalar quotients

The argument is independent of the corona conjecture. This tests one possible use of [Proposition 35.5.4](#proposition-exact-division-on-a-common-subspace-for-a-matrix-inner). A projection with the stated division estimates can also lose the scalar target under every uniformly bounded module map that removes the matrix denominator.

<a id="part-a-limit-on-passing-from-common-statement-and-degree-in-each-direction"></a>

#### (i) Statement and degree in each direction

Use the notation of [(35.5.17)](#equation-exact-division-on-a-common-subspace-for-statement), including $p,l,\Phi,b$. In $H^2(E)$, write $J_j x=t^j x$, $\Pi$ for orthogonal projection to $\mathcal K_\Phi$, and set

$$
D_\Phi=\sum_{j\ge0}J_j^*\Pi J_j .
$$

 This is a positive matrix of trace $b$, by summing on the power basis in each coordinate. For any disk automorphism $\beta$, $D_{\Phi\circ\beta}=D_\Phi$. Indeed the quadratic form at $x$ is the sum of $\|\Pi(e_j x)\|^2$ over any scalar Hardy orthonormal basis. For $\beta_a(t)=(a-t)/(1-\overline a t)$, weighted composition with weight $\sqrt{1-|a|^2}/(1-\overline a t)$ is unitary by boundary change of variables and involution. It carries $\mathcal K_\Phi$ to $\mathcal K_{\Phi\circ\beta_a}$. Rotations are immediate.

One can choose the same $P$ in [(35.5.17)](#equation-exact-division-on-a-common-subspace-for-statement), with at most a change of the constant in the column cost, so that

<a id="equation-a-limit-on-passing-from-common-matrix-statement-and-degree-in-each-direction"></a>

$$
d=\|P D_\Phi P\|\le 2b/(l+1).
\tag{35.5.23}
$$

 Use [(35.5.17)](#equation-exact-division-on-a-common-subspace-for-statement) at codimension $\lfloor l/2\rfloor$, then intersect with the orthogonal complement of the first $l-\lfloor l/2\rfloor$ eigenvectors in decreasing order. Restrict both solution matrices on the right to the new projection. The constant in the logarithm changes by at most a factor two and [(35.5.23)](#equation-a-limit-on-passing-from-common-matrix-statement-and-degree-in-each-direction) follows by the trace bound.

Let $A_1=A(\mathbb D)$, $A=A(\mathbb D^2)$. Suppose $Q(z)$ is a scalar finite Blaschke product, and

$$
T:A^{p\times p}\longrightarrow A/(Q A)
$$

 is linear of norm at most one for the matrix operator sup norm and scalar quotient norm, commutes with multiplication by $z$, and kills $\Phi A^{p\times p}$. No commutation with $w$ is needed. Let $g$ be any algebra lift of $T(P)$ of norm at most $M$. At $(a,w)$, with $a\in\mathbb D,\ |w|\le1$, let $q=Q\circ\beta_a=\sum_{i\ge0}q_i t^i$, $e_n=\sum_{i=0}^{n-1}(n-i)|q_i|$. We claim, for every integer $n\ge1$,

<a id="equation-a-limit-on-passing-from-common-matrix-statement-and-degree-in-each-direction-2"></a>

$$
|g(a,w)|\le (M+1)|q_0|+
                 (1+e_n)^{1/2}\big(\sqrt{d/n}+\sqrt{e_n}\big).
\tag{35.5.24}
$$

 The same bound holds if $\Phi,P$ are amplified by an arbitrary finite identity, since $D_{\Phi\otimes I}=D_\Phi\otimes I$.

In particular, along any sequence with bounded $d,M$ and $Q\to0$ locally uniformly, $g\to0$ on each $\{|z|\le r,\ |w|\le1\},\ r<1$. Indeed take $n$ large first, then the sequence index, using Cauchy estimates after the automorphisms on a fixed smaller disk. For $Q=z^n$ at $a=0$ the bound is simply $\sqrt{d/n}$. Thus even a scalar transfer to a quotient, without control of an analytic lifting of the transfer map, can be obstructed.

<a id="part-a-limit-on-passing-from-common-a-trace-pairing"></a>

#### (ii) A trace pairing

Write $\|\cdot\|_1,\|\cdot\|_2$ for the matrix trace and Hilbert–Schmidt norms. Suppose $K$ is an analytic matrix continuous on the closed disk with $\int\|K\|_1\,dm\le1$. For $E_i=(K\Phi)_i$ the power coefficients and $u=\sum_{i<n}\|E_i\|_1$, we prove

<a id="equation-a-limit-on-passing-from-common-matrix-a-trace-pairing"></a>

$$
\|K(0)P\|_1\le(1+u)^{1/2}(\sqrt{d/n}+\sqrt{u}).
\tag{35.5.25}
$$

 The factorization below uses a small positive regularization $\eta I$, sent to zero at each fixed size. Put

$$
D_*=\sum_{i<n}(E_i E_i^*)^{1/2},\qquad
      W=(KK^*)^{1/2}+D_*+\eta I .
$$

 There is a bounded analytic $A_0$ with bounded analytic inverse and boundary identity $A_0 A_0^*=W$ a.e. For completeness give $H^2(E)$ the equivalent square norm $\int f^*W^{\mathsf T} f\,dm$. Multiplication by $t$ is an isometry with pure shift part the whole space, since the intersection of the tails is zero. The orthogonal complement of $tH^2(E)$ has dimension $p$. Its orthonormal basis gives the columns of a matrix $V$ whose powers-of-$t$ translates form an orthonormal basis by iterating the orthogonal decomposition. Thus multiplication by $V$ is bounded and invertible on the ordinary Hardy space. Its inverse commutes with the shift, so is multiplication by a matrix as seen on polynomials, and both symbols are bounded by testing adjoints at point kernels. Pairing all translates shows $V^*W^{\mathsf T} V=I$ a.e. by Fourier uniqueness. Take $A_0=(V^{-1})^{\mathsf T}$.

Write $K=A_0 B$. On the circle $A_0^{-1}$ satisfies the estimate

$$
\|A_0^{-1}L\|_2^2=\operatorname{tr} L^* W^{-1} L
                \le\operatorname{tr} L^*(D+\eta I)^{-1} L
$$

 for $D=(KK^*)^{1/2}$ or $D=D_*$. In particular

$$
\int\|A_0\|_2^2\,dm\le1+u+p\eta,\quad
   \int\|B\|_2^2\,dm\le1,\quad
   \sum_{k<n}\|(B\Phi)_k\|_2^2\le u .
$$

 For the last inequality truncate $K\Phi$ before multiplying by $A_0^{-1}$, which preserves the first $n$ coefficients. Integrating with the constant matrix $(D_*+\eta I)^{-1}$ kills cross terms. Each resulting trace is at most $\|E_i\|_1$, using $D_*\ge(E_iE_i^*)^{1/2}$ and scalar diagonalization.

For $j<n$, split $P B(0)^*=P J_j^* M_B^* J_j$ by inserting $\Pi+(I-\Pi)$ after $J_j^*$ on the right, and average in $j$. The norm from $\bigoplus_{j<n} H^2(E)$ into $E$ of the block row with entries $P J_j^*\Pi$ is at most $\sqrt d$ by [(35.5.23)](#equation-a-limit-on-passing-from-common-matrix-statement-and-degree-in-each-direction) and the defining sum. The squared Hilbert–Schmidt norm of the block column with entries $M_B^*J_j$ is at most $n$ by the coefficient sum for $B$. Thus the $\Pi$ contribution has Hilbert–Schmidt norm at most $\sqrt{d/n}$. For the other contribution the row without $\Pi$ has norm at most $\sqrt n$, and

$$
\sum_{j<n}\|(I-\Pi)M_B^*J_j\|_2^2
        =\sum_{j<n}\|M_{B\Phi}^*J_j\|_2^2
        =\sum_{k<n}(n-k)\|(B\Phi)_k\|_2^2\le nu .
$$

 Here $I-\Pi=M_\Phi M_\Phi^*$. This bounds $\|B(0)P\|_2$ by $\sqrt{d/n}+\sqrt u$. Multiply by the Hilbert–Schmidt bound on $A_0(0)$ and let $\eta\downarrow0$ to obtain [(35.5.25)](#equation-a-limit-on-passing-from-common-matrix-a-trace-pairing).

In particular [(35.5.25)](#equation-a-limit-on-passing-from-common-matrix-a-trace-pairing) itself tests analytic matrix pairings $\operatorname{tr}(K P)$ with $\|K(z)\|_1\le1$ on the disk. If $K\Phi\to0$ in trace norm on compact subsets and $d$ stays bounded, then $K P\to0$ in that norm on compact subsets by precomposition and the same two limits. The estimate only needs smallness of the low coefficients at each fixed order.

<a id="part-a-limit-on-passing-from-common-transfer-without-a-multiplier-lift"></a>

#### (iii) Transfer without a multiplier lift

Restrict the inputs to the first disk, evaluate the output at the fixed $w$, and change variables by $\beta_a$ on the input and output of the resulting one-variable map. This gives a contraction

$$
T_1:A_1^{p\times p}\longrightarrow A_1/(q A_1)
$$

 commuting with the scalar disk algebra and killing $\Psi A_1^{p\times p}$, with $\Psi=\Phi\circ\beta_a$. Indeed commutation extends to the first disk algebra by density, and restriction on the output is well defined modulo the scalar ideal. The lift $g_1=g(\beta_a(\cdot),w)$ of $T_1(P)$ has norm at most $M$. We have $D_\Psi=D_\Phi$.

For $X$ in the domain, let $\ell(X)=\int t\overline q\,T_1(X)\,dm$, using any representative. This is well defined, has norm at most one, and kills both $q A_1^{p\times p}$ and $\Psi A_1^{p\times p}$. Extend it by Hahn–Banach to the continuous boundary matrices and use a matrix measure $\mu$ with

$$
\ell(X)=\int\operatorname{tr}(d\mu\,X),
                    \qquad \|\mu\|_{\mathrm{var},1}\le1 .
$$

 This follows by entrywise measure representation, taking densities relative to the sum of entry variations. Duality between the operator and trace norms gives the asserted variation bound by approximating bounded measurable maximizing matrices by continuous ones in that scalar measure, using finite simple functions and continuous approximations on disjoint compact subsets.

The measures $\kappa=\overline t q\,\mu,\ \tau=\overline t\,\mu\Psi$ have no negative Fourier coefficients, by the two annihilations, and their trace variations are at most one. They satisfy $\kappa\Psi=q\tau$. For $0<r<1$ let $K_r$ be the Poisson convolution of $\kappa$ on the boundary, extended by its analytic power series. It is continuous on the closed disk and $\int\|K_r\|_1\,dm\le1$. Each fixed coefficient of $K_r\Psi$ tends to the corresponding coefficient of $q\tau$, by finite convolution at that index since there are no negative coefficients. Thus

$$
\limsup_{r\uparrow1}\sum_{k<n}\|(K_r\Psi)_k\|_1\le e_n .
$$

 In [(35.5.25)](#equation-a-limit-on-passing-from-common-matrix-a-trace-pairing) use $K_r,\Psi$. The constant matrix $K_r(0)=\int d\kappa$ is independent of $r$.

Finally let $h=(q-q_0)/t$. From the measure representation,

$$
\ell(hP)=\operatorname{tr}(K_r(0)P)
                                   -q_0\int\overline t\,\operatorname{tr}(d\mu\,P).
$$

 By the module property the same quantity is $g_1(0)-q_0\int\overline q\,g_1\,dm$. The two error terms have absolute values at most $|q_0|$ and $M|q_0|$. This proves [(35.5.24)](#equation-a-limit-on-passing-from-common-matrix-statement-and-degree-in-each-direction-2).

<a id="part-a-limit-on-passing-from-common-scope"></a>

#### (iv) Scope

For $\Phi=z^n I$ one has $D_\Phi=n I$, consistent with the identity scalar transfer on any retained unit vector. For diagonal powers the entries of $D_\Phi$ are the separate degrees, even with degree zero summands. Thus the restriction on $d$ has content. The proof shows that [(35.5.17)](#equation-exact-division-on-a-common-subspace-for-statement) alone permits projections on which the entire indicated class of transfers loses a nonzero limiting target at bounded degree per deletion. It leaves open more specific projections, unbounded transfers compensated by selected columns, and cancellation involving the actual $B$ rather than the whole ideal. It gives no example of failure of scalar corona inversion.

<a id="section-forward-counts-and-rational-targets"></a>

## 35.6. Forward counts and rational targets

For $s>1$, forward counts give a concentration conclusion at an exact extremal law. The smaller Blaschke target in [Proposition 35.6.2](#proposition-a-smaller-blaschke-target-dividing-its-own-residual) divides its residual. This need not hold for the first column. The rational band estimate in [Proposition 35.6.3](#proposition-rational-bands-at-the-original-extremal-error-and-a-prescribed) uses the original extremal error and a prescribed budget, with the stated codimension restriction where extra poles are removed.

<a id="proposition-forward-counts-and-concentration-near-the-delayed-extremal-norm"></a>

### Proposition 35.6.1. Forward counts and concentration near the delayed extremal norm (conditional)

We draw consequences from [Theorem 35.5.3](#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor). The first result improves the enlargement in [Proposition 35.3.4](#proposition-weighted-singular-counts-and-one-hankel-orbit) in the forward direction. The second applies the comparison with selected preimages at the exact extremal law of [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost). Its lower counts are conditional on $s>1$.

<a id="part-forward-counts-and-concentration-near-the-the-forward-comparison"></a>

#### (i) The forward comparison

Use the notation and assumptions of [Theorem 35.5.3](#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor) on $m,\delta,F,s,\gamma$, including the closed bidisk gap. The upper comparison also works at $s=1$. Let $S_i$ be commuting contractions, $R=F(S_1,S_2)$, $A=RR^*$, and $H$ any bounded operator into their space with

$$
S_i D S_i^*\le D,\qquad D=HH^*,\qquad i=1,2.
$$

 Put $U=A^{-1/2}H$, well defined by individual algebra inversion. In [(35.3.32)](#equation-weighted-singular-counts-and-one-hankel-orbit-two-weighted-comparisons), **every $L>s$** is allowed in the forward case,

<a id="equation-forward-counts-and-concentration-near-the-delayed-the-forward-comparison"></a>

$$
n_U(t)\le n_H(\lambda)+
              C\exp[-c(t/\lambda)^{1/\gamma}]\,n_U(t/L) .
\tag{35.6.1}
$$

 Use closed spectral counts as in [Theorem 35.5.3](#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor) and constants depending on $m,\delta,\gamma,L$. We work on separable spaces.

Choose $L_0>s,\ b>1$ with $L_0\sqrt{1+b^{-2}}\le L$. In [Proposition 35.3.4(iii)](#part-weighted-singular-counts-and-one-hankel-comparing-two-singular-distributions) use

$$
Y=(b\lambda)^2 D((b\lambda)^2 I+D)^{-1}.
$$

 This is forward admissible by inversion at positive lower bound, then continuity using $D+\epsilon I$. Indeed $Y^{-1}=D^{-1}+(b\lambda)^{-2}I$ in the invertible case and $S_i^*Y^{-1} S_i\le Y^{-1}$ by the hypothesis and contractivity. Write $N_i=S_i^*$. The intertwining operators $N_i' Y^{1/2}x=Y^{1/2}N_i x$ are well-defined commuting contractions on the closure of the range. Put $R'=F((N_1')^*,(N_2')^*)$, $J=Y^{1/2}A^{-1/2}$. Then

$$
N_1' J=J(A^{1/2}N_1 A^{-1/2}),\quad
      J^*J\le UU^*,\quad
      (R')^*J=(Y^{1/2})^{\oplus m}R^*A^{-1/2}.
$$

 The first parenthesized operator is contractive by commutation with the row adjoints, and in the last identity $R^*A^{-1/2}$ is isometric. Thus [(35.5.10)](#equation-the-sharp-relative-singular-count-without-a-comparison) applies to $J$ with $\|(R')^*J\|\le b\lambda$.

On the high subspace of $UU^*$ at $t^2$ require $A^{-1/2}x$ perpendicular to the high subspace of $D$ at $\lambda^2$. This costs at most $n_H(\lambda)$ dimensions. There

$$
\|Jx\|^2\ge(1+b^{-2})^{-1}\|U^*x\|^2
                     \ge(1+b^{-2})^{-1}t^2\|x\|^2 .
$$

 Consequently $n_U(t)\le n_H(\lambda)+n_J(t/\sqrt{1+b^{-2}})$. Apply [(35.5.10)](#equation-the-sharp-relative-singular-count-without-a-comparison) at this last threshold with row threshold $2b\lambda$ and enlargement $L_0$. Use $n_J(a)\le n_U(a)$. This proves [(35.6.1)](#equation-forward-counts-and-concentration-near-the-delayed-the-forward-comparison) including coefficient one on the exceptional count. Infinite right sides require no argument. The necessity of $L\ge s$ in [Lemma 35.4.5](#lemma-sharp-threshold-for-finite-shift-multiplicity) for the adjoint class does not automatically pass to this forward statement.

<a id="part-forward-counts-and-concentration-near-the-exact-extremal-laws"></a>

#### (ii) Exact extremal laws

Suppose $s>1,\ r=1/s$. Take penalties $u\downarrow0$ and parents with $C_F(u)>1,\ \alpha=C_F(u)^{-1/2}\to r$ as in [Lemma 35.4.5(iii)](#part-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict-barrier-to-improving). Here $C_F(u)$ denotes the constrained penalty in [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost) for $I=zA(\mathbb D^2)$, not the original inverse cost. Such choices exist since the worst penalty tends to $s^2$. Indeed every fixed budget with residual at most $s+\epsilon$ up to slack gives the upper limit. Conversely a uniform bound for $C_F(u)$ supplies a finite uniform budget at that $u$ with residual bounded by the square root up to slack.

Use $W,v,\sigma$ from [(3.1.9)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column)–[(3.1.11)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3), $X=\overline{A(\mathbb D^2)}^{L^2(\sigma)}$, $S_i=M_z,M_w,\ R=M_F$. Set

$$
h=\|R^*1\|=\alpha\sqrt u\,\|v\|_{L^2(\sigma)},\qquad
       \beta=\|1-\alpha W\|^2=1-\alpha^2+h^2/u .
$$

 Then

<a id="equation-forward-counts-and-concentration-near-the-delayed-exact-extremal-laws"></a>

$$
c u\le h=o(\sqrt u),\qquad \beta\to1-r^2.
\tag{35.6.2}
$$

 For the upper bound compare [(3.1.13)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices-2) at $u$ and $2u$ using the same law. At $2u$ the positive penalty transform is at least $1-\alpha^2+h^2/(2u)$, whereas its worst value tends to $1-r^2$. For the lower bound, $|v|\ge\sqrt u\,|\alpha-W|$ and $|W|^2+|v|^2=1$ imply $|v|\ge c\sqrt u$ a.e. for all late indices. Split according to whether $|W|\ge(1+r)/2$.

Use $H\bar f=P_X\bar f,\ T\bar f=P_X(\bar z\bar f)$ on $\overline X$, or on the smaller domain $\overline{X_z}$ of [Lemma 35.4.5](#lemma-sharp-threshold-for-finite-shift-multiplicity). In either case $S_1^* T$ equals $T M_{\bar z}$, and likewise for $H$. For $T$, [(35.4.27)](#equation-sharp-threshold-for-finite-shift-multiplicity-the-exact-law-and-a-strict) gives

<a id="equation-forward-counts-and-concentration-near-the-delayed-exact-extremal-laws-2"></a>

$$
\|T\bar f\|^2+u^{-1}\|R^*T\bar f\|^2
       =\alpha^2\big(\|f\|^2-\|(I-P_X)\bar z W\bar f\|^2
                    -\|(I-P_{X^m})\bar z v\bar f\|^2\big).
\tag{35.6.3}
$$

 Indeed [(3.1.9)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) and [(3.1.10)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2) hold on products of algebra inputs with the extra factor $z$ in [(3.1.10)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2), then use density and boundedness of symbols. In particular

$$
\|T\|\le\alpha(1-c' u),\qquad
    \|T1\|=\alpha\sqrt{1-\|v\|^2},\qquad \|R^*T1\|\le h .
$$

 The norm bound uses $T\bar f=\alpha P_X(\bar z W\bar f)$ and the pointwise lower bound on $|v|$. For the constant, $W\in zX$ and $T1=S_1^*1$.

<a id="part-forward-counts-and-concentration-near-the-two-counts"></a>

#### (iii) Two counts

For each $0<a<r$ and $0<a'<r^2$ there are positive constants, with threshold dependence, such that at all late indices

<a id="equation-forward-counts-and-concentration-near-the-delayed-two-counts"></a>

$$
\begin{aligned}
     n_T(a)&\ge c\exp(c h^{-1/\gamma}),\\
     n_T(a')&\ge c\exp(c(u\eta)^{-1/(2\gamma)})\,
                              n_T(\alpha-\eta)
                                 \qquad (0<\eta\le\eta_0).
 \end{aligned}
\tag{35.6.4}
$$

 Here $\eta_0>0$ is sufficiently small depending on $a'$ and $r$, independent of the index. The first estimate follows by applying [(35.5.12)](#equation-the-sharp-relative-singular-count-without-a-comparison-3) to $H1=1$ at $a$, first with the one-coordinate input. Restricting to the range of multiplication by $\bar z$ there loses at most one dimension, since the closed span is generated by the constant and the range. This proves the estimate also on the larger domain.

For the second, take any finite orthonormal system in the input high subspace of $T$ at $\alpha-\eta$, diagonalize the compression of $T^*T$ on its span, then normalize the images. The resulting orthonormal outputs have preimages of norm at most $1/(\alpha-\eta)$, and [(35.6.3)](#equation-forward-counts-and-concentration-near-the-delayed-exact-extremal-laws-2) bounds each row norm by

$$
\sqrt u\,[\alpha^2/(\alpha-\eta)^2-1]^{1/2}
                             \le C\sqrt{u\eta}.
$$

 In [(35.5.12)](#equation-the-sharp-relative-singular-count-without-a-comparison-3) the gap $r-\xi-a'/(\alpha-\eta)$ stays positive by choosing $\xi,\eta_0$ sufficiently small. Solve for the count at $a'$ relative to the size of the chosen system. This proves [(35.6.4)](#equation-forward-counts-and-concentration-near-the-delayed-two-counts), including infinite counts by monotonicity.

The first count can also be used with $a=r-\epsilon$ for any fixed small $\epsilon$, and then the second on a slightly wider high interval. Neither constant is claimed uniform as $a\uparrow r$. In particular one cannot set $a=\alpha$ in the first line. By [(35.6.2)](#equation-forward-counts-and-concentration-near-the-delayed-exact-extremal-laws), $h^{1/\gamma}=o(u^{1/(2\gamma)})$, so the first lower bound already exceeds every fixed exponential at scale $u^{-1/(2\gamma)}$. There is no known uniform finite upper bound on the second count. This is a restriction on a proposed obstruction and does not rule it out.

<a id="proposition-a-smaller-blaschke-target-dividing-its-own-residual"></a>

### Proposition 35.6.2. A smaller Blaschke target dividing its own residual

We strengthen [(35.4.18)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-statement) by closing the family of arcs under the new zeros introduced by the construction itself. This yields analytic divisibility of the residual after canceling the selected target. The first column need not admit that cancellation.

<a id="part-a-smaller-blaschke-target-dividing-its-main-estimate"></a>

#### (i) Main estimate

Fix the bidisk algebra $A$, $m\ge1,\ 0<\delta<1$, and the class of rows with $\delta\le |F|\le1$ throughout the closed bidisk. Put $s=S_z\ge1,\ \gamma>1-(2/\pi)\arcsin(1/s)$. Given $\epsilon>0$ and a fixed integer $a\ge1$, take **any** finite Blaschke product $Q(z)$ of degree $n\ge1$ and $0\le d<n$. There is a finite Blaschke product $P(z)$ of degree at most $d$, possibly one, chosen before $F$, with

<a id="equation-a-smaller-blaschke-target-dividing-its-own-main-estimate"></a>

$$
\boxed{\quad P=FG+P^a Q B,\qquad
        \|B\|_\infty\le s+\epsilon,\quad
        \|G\|_\infty\le C_{\epsilon,a,\gamma,m,\delta}
                    [1+\log(1+n/(d+1))]^\gamma .\quad}
\tag{35.6.5}
$$

 Both coefficients are in $A$. One choice of $P$ works for all smaller nonnegative exponents in the residual by absorption. The assertion at $s<1$ is immediate by uniform inversion.

For example with $a=2,\ d=\lfloor n/2\rfloor$ the columns cost a fixed amount and

$$
1=F(\overline P G)+P Q B
$$

 on the torus. The possible poles of the first column are precisely restricted to the chosen denominator. There is no assertion of analyticity of $\overline P G$ across the zeros of $P$. Prescribing $P=Q$ in an estimate with residual $P^2 B$ would already have the obstruction [(36.2.20)](normal-actions-at-the-slice-threshold.md#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two)–[(36.2.21)](normal-actions-at-the-slice-threshold.md#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two-2).

<a id="part-a-smaller-blaschke-target-dividing-its-closing-the-selection"></a>

#### (ii) Closing the selection

Use the dyadic arcs, boxes, tiles and centers $x_I=(1-l_I)\xi_I$ of [Lemma 35.4.4(ii)](#part-sharp-transfer-at-a-prescribed-degree-selecting-finitely-many-arcs), with $l_I$ normalized length and $\xi_I$ midpoint. Each $x_I$ is assigned to the tile of its own arc, also at the root. For a product $D$ write

$$
V_D(y)=\sum_{c:D(c)=0}(1-|\phi_c(y)|^2),
      \qquad \phi_c(y)=(y-c)/(1-\bar c y)
$$

 with multiplicities. For a positive integer $K$, the set of marks $\mathcal M(D)=\{I:V_D(x_I)>K\}$ has size at most $C_1\deg D/K$. Indeed for $\zeta\in I$,

$$
V_D(x_I)\le C l_I\sum_c (1-|c|^2)/|1-\bar c\zeta|^2
$$

 by the triangle inequality and $|1-\bar c x_I|\ge l_I$. At each point the sum of $1/l_I$ on marked arcs through it is bounded by a constant times the displayed boundary sum divided by $K$, by geometric growth. Integration counts the marks.

Fix an integer $L\ge1$ to be chosen for the last coefficient in [Proposition 35.6.2(iii)](#part-a-smaller-blaschke-target-dividing-its-patch-and-degree-accounting). Start with the root and the selections of [Lemma 35.4.4(ii)](#part-sharp-transfer-at-a-prescribed-degree-selecting-finitely-many-arcs) for $Q,K$. In particular include $\mathcal M(Q)$, and in the bottom-up procedure select if the free count of zeros reaches $K$, or if both child trees contain selections. The free count in a box omits the selected strict descendant boxes. Counts triggering selection consume disjoint batches of $K$ zeros and a binary branch closure adds at most the number of initial nodes. This gives a finite family $\mathcal J_0$ of size at most $C_2(1+n/K)$. Every unselected box has fewer than $K$ free zeros of $Q$.

For a finite family $\mathcal J$ let $P_\mathcal J=\prod_{I\in\mathcal J}\phi_{x_I}^{L}$. Starting from $\mathcal J_0$, adjoin all marks of $Q P_\mathcal J^a$ and close under the binary branch rule. Repeat. This is an increasing sequence of families. Marks persist, since each new factor adds a nonnegative potential. The branch closure of a finite set adds at most its size, by counting nodes with two children in the compressed tree. Because closure is idempotent and monotone, the next family is contained in the branch closure of $\mathcal J_0$ together with the latest marks. In particular for $N_i=|\mathcal J_i|$,

<a id="equation-a-smaller-blaschke-target-dividing-its-own-closing-the-selection"></a>

$$
N_{i+1}\le 2 C_2(1+n/K)+2 C_1(n+a L N_i)/K .
\tag{35.6.6}
$$

 Choose $K\ge4 C_1 a L$. Then $N_i\le C_3(1+n/K)$ with an absolute $C_3$ for every $i$, so the procedure terminates.

Write $\mathcal J$ for the final family, $P=P_\mathcal J,\ D=Q P^a$. It has all the properties needed by [Lemma 35.4.4](#lemma-sharp-transfer-at-a-prescribed-degree-ratio) for the denominator $D$.

- All marks of $D$ are selected. In particular $V_D(x_I)>C_0K$ forces both children selected, for $C_0$ an absolute constant, by comparison of the potential at a parent and child.

- Every box has at most two maximal selected strict descendant boxes by the branch rule. For an unselected box the free count for $D$ is less than $K$. In fact the new zeros in that box all lie in selected strict descendant boxes, and selecting more boxes can only lower the old free count.

- For a selected box the free count is at most $2K$ plus the count in its own tile. This follows by using the children, each of which is selected or passes fewer than $K$ free zeros. If $V_D(x_I)\le C_0K$, the count on its own tile and on each of a fixed number of neighboring tiles at the same scale is $O(K)$ by the lower bound on the summands there.

Thus the new zeros do not require new free-count selections. Omitting the potential marks of the new product would leave the center comparisons for the local denominators unjustified.

<a id="part-a-smaller-blaschke-target-dividing-its-patch-and-degree-accounting"></a>

#### (iii) Patch and degree accounting

We specify how [Lemma 35.4.4(iii)](#part-sharp-transfer-at-a-prescribed-degree-local-equations)–[Lemma 35.4.4(v)](#part-sharp-transfer-at-a-prescribed-degree-patching-the-two-coefficients-at-separate-costs) apply. Use the smooth partition $\theta_I$ of [Lemma 35.4.4(ii)](#part-sharp-transfer-at-a-prescribed-degree-selecting-finitely-many-arcs) on the final family, smaller arcs first. Put

$$
g=\sum_{I\in\mathcal J}l_I^{-1}
                     {\bf1}_{\{|z-\xi_I|\le16l_I\}}.
$$

 Then $\sum_I|\bar\partial\theta_I|\le Cg$. On a high potential arc $V_D(x_I)>C_0 K$, the support is at depth $1-|z|\ge l_I/2$ because the two child cutoffs cover the shallower part. Use the smooth inverse $V$ of [Proposition 36.2.5(i)](normal-actions-at-the-slice-threshold.md#part-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-identity) for $F$, with derivative at most $C/(1-|z|)$, and zero last coefficient.

For other arcs construct $D_I$ of degree $O(K)$ as in [Lemma 35.4.4(iii)](#part-sharp-transfer-at-a-prescribed-degree-local-equations), with $D_I/D$ holomorphic near the support and of modulus at most one there. More explicitly, use the neighboring boxes of length $l_I$ with bases meeting the $128l_I$ neighborhood. Retain their free zeros, setting aside maximal selected strict descendant groups. Also retain the remaining exterior zeros within $64l_I$ of the midpoint. The retained count is $O(K)$ by [Proposition 35.6.2(ii)](#part-a-smaller-blaschke-target-dividing-its-closing-the-selection) and the center potential. For a set-aside group in $S_J$, $V_D(x_J)\le CK$ by comparison to its parent, either a neighbor at the original scale or an unselected arc. The group is separated from the support by the cutoff at $J$. Replace it by $C K$ copies, rounded up, of $\phi_{x_J}$. Use the analogous replacement at $I$ for the far exterior group. On the support [Lemma 35.4.4(iii)](#part-sharp-transfer-at-a-prescribed-degree-local-equations) bounds the total negative logarithm for each omitted group by $CK(1-|\phi_{x_J}|^2)$, with $I$ in place of $J$ for the exterior group. This follows from the lower separation of the omitted factors from zero and comparison of their Poisson denominators at the support and the center. The indicated replacements therefore give the claimed modulus. There are only a bounded number of groups. [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) at target one gives local solutions of $1=FG_I+D_I B_I$ of sizes $C_{\epsilon,\gamma}[1+\log(1+K)]^\gamma,\ s+\epsilon/2$, respectively. Use $(D_I/D)B_I$ in the last slot for $D$.

Multiply the partition average of these solutions by $P$ to obtain $Y$ for $(F,D)Y=P$. The derivative bounds have the same respective sizes up to constants times $|P|g$. The Carleson norm of $|P|g\,dA$ is at most $C\log(e+L)/L$ by [(35.4.20)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary)–[(35.4.22)](#equation-sharp-transfer-at-a-prescribed-degree-ratio-a-small-carleson-bound-for-arbitrary-3). This estimate uses only that $P$ has the prescribed $L$ zeros at **each** selected center. It applies to the final family independently of how the marks arose.

For clarity the skew correction has data

$$
(\bar\partial Y)(V,0)^{\mathsf T}
                           -(V,0)(\bar\partial Y)^{\mathsf T}
$$

 where $(V,0)$ denotes a column. In the last row and column only the derivative of the last entry of $Y$ occurs. Apply the same linear solution kernel of [(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3) with the normalized Carleson majorant in all entries, as in [Lemma 35.4.4(v)](#part-sharp-transfer-at-a-prescribed-degree-patching-the-two-coefficients-at-separate-costs). All densities here are bounded for each finite family, which gives the boundary continuity by local integration of the Cauchy singularity as there. Subtract the skew solution times $(F,D)^{\mathsf T}$ from $Y$. The analytic column retains the exact identity and costs $C_{\epsilon,\gamma}[1+\log(1+K)]^\gamma$ in the first block and at most

$$
s+\epsilon/2+C_{m,\delta}(s+\epsilon/2)\log(e+L)/L
$$

 in the last. Fix $L$ large enough that the latter is at most $s+\epsilon$, before taking $K$.

Finally take $K=\lceil C_4 a L n/(d+1)\rceil$, for an absolute $C_4$ large compared to $4 C_1,4 C_3$. Since $d+1\le n$, [(35.6.6)](#equation-a-smaller-blaschke-target-dividing-its-own-closing-the-selection) applies. If $n\ge K$ then

$$
\deg P\le 2 C_3 L n/K\le(d+1)/2,
$$

 which suffices by integrality, also at $d=0$. If $n<K$, choose $P=1$ and apply [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) directly to $Q$, at the same bound in terms of $K$. This proves [(35.6.5)](#equation-a-smaller-blaschke-target-dividing-its-own-main-estimate).

<a id="part-a-smaller-blaschke-target-dividing-its-tests-and-consequence-in-the-sequence-quotient"></a>

#### (iv) Tests and consequence in the sequence quotient

The residual constant is sharp in the limiting sense of [(35.4.26)](#equation-sharp-threshold-for-finite-shift-multiplicity-a-lower-test-for-every-denominator) when $s>1$. Since $\deg P<n$, its pairing on the $Q$ fibers turns the identity for $F_*(Q,w)$ into $1=F_* G'+z B'$ with the same bounds. The extra factor $P^a$ has norm one. This argument concerns the worst uniform bounds over parents and keeps the original gap.

For any sequence $Q$ with $n\ge1$, take $d=\lfloor n/2\rfloor,\ a=3$ and a fixed positive slack. In the quotient of bounded algebra sequences by the closed parent ideal of [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient) [Proposition 24.1.1](ordered-paths-and-singular-tests.md#proposition-uniform-division-along-chains-of-powers), write the letters also for their classes. Then $e=P^2 Q B$ satisfies

<a id="equation-a-smaller-blaschke-target-dividing-its-own-tests-and-consequence-in-the-sequence"></a>

$$
e^2=e,\quad Pe=P,\qquad e\in Q\mathcal R,\qquad
                         \|e\|\le s+\epsilon .
\tag{35.6.7}
$$

 Indeed $P=P^3 Q B$. On this summand both $P,Q$ have inverses of norm at most $s+\epsilon$. The classes $P Q B$ and $P^2 B$ are in $e\mathcal R$ since $Pe=P$, and they multiply $P$ and $Q$, respectively, to $e$. The complementary summand may be nonzero. This construction neither inverts $Q$ globally nor gives a column with a removable pole divisor $P$.

<a id="proposition-rational-bands-at-the-original-extremal-error-and-a-prescribed"></a>

### Proposition 35.6.3. Rational bands at the original extremal error and a prescribed budget (conditional)

Conditional proof under $s>1$. This develops [(38.8.3)](power-tests-and-norming-laws.md#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula), [(38.8.6)](power-tests-and-norming-laws.md#equation-a-large-subspace-version-of-the-extremal)–[(38.8.10)](power-tests-and-norming-laws.md#equation-a-large-subspace-version-of-the-extremal-consequence-for-the-number-of-almost) at the exact laws of [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost). The scale and budget use the original error. No forward-shift error is an input. The extra poles in [Proposition 35.6.2](#proposition-a-smaller-blaschke-target-dividing-its-own-residual) can be removed on a subspace of small relative codimension. For bounded targets they can be avoided altogether.

<a id="part-rational-bands-at-the-original-extremal-the-test"></a>

#### (i) The test

Use fixed $m,\delta$, closed bidisk gap, $s>1,\ r=1/s,\ \Delta=1-r^2,\ \gamma>1-(2/\pi)\arcsin r$. Take **any** extremal sequence of [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost) as in [Proposition 35.6.1(ii)](#part-forward-counts-and-concentration-near-the-exact-extremal-laws). Thus $u\downarrow0,\ \alpha\to r,\ X=\overline A^{L^2(\sigma)},\ R=M_F,\ h=\|R^*1\|,\ W\in zX,\ |W|^2+|v|^2=1$. In particular

$$
\begin{gathered}
       c u\le h=o(\sqrt u),\qquad
       e=1-\alpha W,\quad\beta=\|e\|_\sigma^2\to\Delta,\\
       d\nu=|e|^2\,d\sigma/\beta,\qquad \nu\in\mathcal P_z .
 \end{gathered}
$$

 Here $A=A(\mathbb D^2)$, and second norms are used unless otherwise indicated. By [(3.1.18)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes) the two laws are uniformly comparable. In particular $\nu_z=dm$ and $\sigma_z$ is bounded above and below relative to $dm$. The multiplier $e$ and its inverse preserve both analytic closures by [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost).

At each index take any finite Blaschke product $Q$ of degree $n\ge1$ and a budget $K$, subject to

<a id="equation-rational-bands-at-the-original-extremal-error-the-test"></a>

$$
h[1+\log(1+n)]^\gamma\to0,\qquad
                 K\to\infty,\qquad hK\to0 .
\tag{35.6.8}
$$

 The budget can diverge arbitrarily slowly, independently of $n$. Work with the rational Laurent band

$$
E_Q=\overline Q\,\mathcal K_{zQ^2}
       =\{a:\ Qa,Q\overline a\in H^2(\mathbb T)\}.
$$

 The equality follows from $f\perp zQ^2 H^2$ if and only if $Q^2\bar f\in H^2$ for $f\in H^2$. This space has dimension $N=2n+1$, and $Qa,Q\bar a$ are rational disk algebra functions there. For $Q=z^n$ it is the band from $-n$ through $n$.

There are scalars $\rho\to r,\ 0<\rho<1$ and Schur functions $H\in zQ^2 A$ such that the following statements hold. Let $p(z,\lambda)$ be polynomial in $\lambda$ with coefficients in $E_Q$, scalar or taking values in any finite Euclidean space. Define

$$
a=p(z,\rho),\qquad f=p(z,H),\qquad
    L=\frac{(1-\rho^2)a}{1-\rho H}.
$$

 For all such targets with $\sup_{\mathbb T\times\overline{\mathbb D}}|p|\le1$,

<a id="equation-rational-bands-at-the-original-extremal-error-the-test-2"></a>

$$
\boxed{\quad
  \inf_{\substack{Q G\in A^{m\times q}\\
                     \|G\|_{2,\nu;\mathrm{HS}}\le K}}
      \|f-FG\|_\nu^2
                  =\Delta\,\|p(\cdot,r)\|_{2,m}^{\,2}+o(1) .\quad}
\tag{35.6.9}
$$

 Here $q$ is the number of target coordinates, $dm$ is circle Haar, and the last second norm uses $dm$. All asymptotically minimizing residuals equal $L+o_{L^2(\nu)}(1)$. The same statements hold with the column budget in supremum Hilbert–Schmidt norm for these targets. Errors are uniform in the targets including dimension and polynomial degree. In particular for target one the infimum tends to $\Delta$, even with the permitted poles at the zeros of the moving $Q$. For the ordinary analytic problem at this target the same limit follows by the worst-budget upper bound, or the construction below.

For second-norm targets suppose additionally that

<a id="equation-rational-bands-at-the-original-extremal-error-the-test-3"></a>

$$
\frac{1+2|Q'|}{2n+1}\quad
               \text{is uniformly integrable relative to }dm .
\tag{35.6.10}
$$

 There is a linear subspace $E'_Q\subset E_Q$ of codimension $o(N)$ such that [(35.6.9)](#equation-rational-bands-at-the-original-extremal-error-the-test-2) and the statement about minimizing residuals hold for

<a id="equation-rational-bands-at-the-original-extremal-error-the-test-4"></a>

$$
\int_{\mathbb T^2}|p(z,\lambda)|^2\,dm(z)dm(\lambda)\le1,\qquad
        a_i,\ p_i(z,0)\in E'_Q\quad(1\le i\le q).
\tag{35.6.11}
$$

 Here the column budget is in second norm. Only the two indicated evaluations are restricted. For constant-in-$\lambda$ targets there is a single restriction. Condition [(35.6.10)](#equation-rational-bands-at-the-original-extremal-error-the-test-3) is automatic for powers at zero. A test at the end shows why unrestricted movement of the poles poses a real problem for the second-norm conclusion.

<a id="part-rational-bands-at-the-original-extremal-the-two-residuals"></a>

#### (ii) The two residuals

Select an integer $0\le d<2n+1$ so that $d=o(N)$ and

$$
[1+\log(1+N/(d+1))]^\gamma=o(K).
$$

 For example take $d=\lfloor N/\exp(K^{1/(2\gamma)})\rfloor$. Apply [(35.6.5)](#equation-a-smaller-blaschke-target-dividing-its-own-main-estimate) to $z Q^2$ at this $d$ with exponent two and take slack tending slowly to zero. This gives a product $P$ of degree at most $d$ and

<a id="equation-rational-bands-at-the-original-extremal-error-the-two-residuals"></a>

$$
P=F G_0+P H/\rho,\qquad
  H=z P Q^2 B,\qquad \|B\|_\infty\le1,\quad
                        \|G_0\|_\infty=o(K).
\tag{35.6.12}
$$

 Here $\rho=(s+\epsilon)^{-1}$. The column need not be divisible by $P$.

We claim

<a id="equation-rational-bands-at-the-original-extremal-error-the-two-residuals-2"></a>

$$
\|H-W\|_\sigma\to0,\qquad
                 \int(1-|H|^2)d\sigma\to0.
\tag{35.6.13}
$$

 First use [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) with denominator $z P$ to get $H_+=z P B_+=\rho(1-F G_+)$ with $B_+$ Schur and $h\|G_+\|_\infty=o(1)$, by [(35.6.8)](#equation-rational-bands-at-the-original-extremal-error-the-test). The same slack can be used in both steps by a diagonal choice, since the high estimate depends only on the degree bound. Thus $\int H_+\,d\sigma\to r$. For any Schur $J\in zA$ with that mean limit, [(3.1.10)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2) gives $\int\bar W J\,d\sigma\to1$, so $\|J-W\|_\sigma\to0$ and its squared norm tends to one. Apply this first to $H_+$.

With $P_X$ the analytic orthogonal projection, form the test

$$
y=\alpha^{-1}M_{z B_+}^*1=P_X(P W\overline{H_+}).
$$

 The identity follows from [(3.1.10)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2) tested on $zB_+$ times analytic inputs. Therefore $\|y-P\|_\sigma=o(1)$, while $\|R^* y\|\le h/\alpha$ by commutation. Pair [(35.6.12)](#equation-rational-bands-at-the-original-extremal-error-the-two-residuals) with $y$. The pairing of $FG_0$ tends to zero since $hK\to0$. Replacing $y$ by $P$ on the other two terms costs $o(1)$ since they have bounded norm. Hence $\int H\,d\sigma\to r$, proving [(35.6.13)](#equation-rational-bands-at-the-original-extremal-error-the-two-residuals-2).

This argument also gives the following useful observation independently. For every Blaschke product $D$ satisfying the degree bound of [(35.6.8)](#equation-rational-bands-at-the-original-extremal-error-the-test), the vector $D$ in $X$ is within $o(1)$ of a vector with row adjoint norm at most $h/\alpha$. Use the first construction for $zD$. This implies $\|R^* D\|=o(1)$ but by itself does not imply $\|R^* D\|=O(h)$.

<a id="part-rational-bands-at-the-original-extremal-substitution-and-certificates"></a>

#### (iii) Substitution and certificates

At $(z,w)$ under $\nu$ let $\lambda$ have Poisson law at $H(z,w)$, interpreted as a point mass at boundary values. For every $a_1,a_2\in E_Q$, every nonzero moment in $\lambda$ paired with $a_1\overline{a_2}$ integrates to zero. Indeed for positive moments $a_1\overline{a_2}H^j\in zA$ since $H\in zQ^2 A$, and use conjugation for negative moments. The zeroth moment uses $\nu_z=dm$. Hence

$$
\|p(z,H)\|_\nu\le\|p\|_{L^2(dm\otimes dm)} .
$$

 This also works for disk algebra coefficients in the $\lambda$ variable by finite dimensionality of $E_Q$ and approximation in $\lambda$. In particular for both classes of tests,

$$
D(z,\lambda)=
   \frac{p(z,\lambda)-(1-\rho^2)a(z)/(1-\rho\lambda)}{\rho-\lambda}
$$

 has coefficients in $E_Q$, is analytic across $\rho$, and has bounded second norm on the two circles. This follows from its boundary formula and the disk evaluation bound on $a$. For the supremum tests $D$ also has a uniform supremum bound. The same disk evaluation bound and its derivative on a fixed compact disk give $\|a-p(\cdot,r)\|_{2,m}=o(1)$.

We next choose a scalar Schur factor $b(z)$ to damp the column in the dual estimate. Take the density $g(z)$ relative to $dm$ of the first projection of $u|v|^2 d\sigma$, of total mass $h^2/\alpha^2$. Choose a scalar outer function $b$, positive at zero, with

$$
|b|^2=(1+K^2 g/\eta)^{-1},\qquad \eta=hK .
$$

 This is defined by the exponential of the analytic Poisson integral of $-\tfrac12\log(1+K^2g/\eta)$, which has first norm at most $K^2h^2/(2\alpha^2\eta)=o(1)$. Consequently $b(0)\to1,\ \|1-b\|_{2,m}=o(1)$ and $K^2 |b|^2 g\le\eta$. Boundary substitution makes $b$ a multiplier on $X$ since the first marginal is absolutely continuous and the radial approximants are uniformly bounded, so convergence on every fixed second-norm input follows by dominated convergence.

For a scalar $a\in E_Q$ use

<a id="equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates"></a>

$$
\begin{aligned}
     y_a&=\alpha^{-1}M_{z B (Q\bar a)b}^*1
         = P_X\big(P Q a\, W\bar H\bar b\big),\\
     K^2\|R^* y_a\|^2
        &\le K^2 u\int |a|^2|b|^2|v|^2\,d\sigma
                         \le\eta\|a\|_{2,m}^2.
 \end{aligned}
\tag{35.6.14}
$$

 For the identity use [(3.1.10)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2), $H=z P Q^2 B$ and $|Q|=|P|=1$ on the circle. For the bound use commutation and $R^*1=\alpha\sqrt u\,v$, dropping an orthogonal projection. This is a linear map in $a$. Its use of the outer function only concerns the dual test. In particular no outer factor has been inserted into the algebra column.

Consider on $E_Q$ the positive form

$$
J(a)=\int |a|^2\big(
               |W-H|^2+1-|H|^2+|1-b|^2\big)\,d\sigma .
$$

 The density of the bracket times $d\sigma$ in the first marginal is bounded by a uniform constant and tends to zero in first norm by [(35.6.13)](#equation-rational-bands-at-the-original-extremal-error-the-two-residuals-2). For supremum targets $\sum_i J(a_i)=o(1)$ directly. Under [(35.6.10)](#equation-rational-bands-at-the-original-extremal-error-the-test-3) the normalized trace of $J$ tends to zero since the sum of squared moduli over an orthonormal basis of $E_Q$ is $1+2|Q'|$. Indeed for the model space of $I=z Q^2$ the diagonal kernel is $(1-|I(z)|^2)/(1-|z|^2)$, by projection off $I H^2$. Its continuous limit is the angular derivative $1+2|Q'|$, and multiplication by $\bar Q$ preserves squared moduli. Uniform integrability and the bounded density tending to zero in measure suffice. Delete the eigenspaces above the square root of the normalized trace, deleting nothing when the trace is zero. Intersect the remaining subspace with

$$
\{a\in E_Q: Qa\in P A(\mathbb D)\}.
$$

 This costs at most $\deg P$ extra dimensions by the zero and jet conditions. It defines $E'_Q$, with codimension $o(N)$. Then $\sum_i J(a_i)=o(1)$ also for [(35.6.11)](#equation-rational-bands-at-the-original-extremal-error-the-test-4) by boundedness of the sum of the squared evaluation norms.

Write $y_a$ entrywise for an array. The previous estimates imply

<a id="equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates-2"></a>

$$
\|y_a-P Q a\|_\sigma=o(1),\qquad
    \|e P Q L-(1-\rho^2)y_a\|_\sigma=o(1).
\tag{35.6.15}
$$

 For the first use [(35.6.14)](#equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates), $P Q a$ analytic, and $|1-W\bar H\bar b|\le 1-|H|^2+|H-W|+|1-b|$. For the second, $e=1-\alpha W$ differs from $1-\rho H$ by at most $|\rho-\alpha|+|H-W|$, and the denominator is bounded away from zero. Also

<a id="equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates-3"></a>

$$
\|L\|_\nu^2=\Delta\|a\|_{2,m}^2+o(1).
\tag{35.6.16}
$$

 Indeed $(1-\rho^2|H|^2)/|1-\rho H|^2$ paired with $|a|^2$ integrates to $\|a\|_{2,m}^2$ by the same moment computation as above. Replacing $|H|^2$ by one in its numerator costs $o(1)$ by the form estimate and uniform equivalence of the laws.

<a id="part-rational-bands-at-the-original-extremal-feasibility-and-lower-bound"></a>

#### (iv) Feasibility and lower bound

For [(35.6.11)](#equation-rational-bands-at-the-original-extremal-error-the-test-4) take the outer product

$$
G_*=\rho\,\overline P\,G_0 D(z,H).
$$

 Its second norm is $o(K)$ by substitution. The identity $f-FG_*=L$ holds on the torus by [(35.6.12)](#equation-rational-bands-at-the-original-extremal-error-the-two-residuals). We have $QG_*\in A^{m\times q}$. Indeed in $D(z,H)-D(z,0)$ the factor $H$ supplies $P$, and $Q$ clears the possible denominator of every coefficient. For the constant term

$$
QD(z,0)=Q[p(z,0)-(1-\rho^2)a]/\rho
$$

 is divisible by $P$ by the two subspace conditions. These divisions can be done in the algebra, using the analytic difference quotient at zero for the nonconstant term. Thus the auxiliary poles have been removed.

For supremum targets use a different column. At the same slack take $H_0=\rho(1-FG_1)\in zA$ Schur with $\|G_1\|_\infty=o(K)$ by the definition of $s$, choosing slack slowly enough in all the preceding steps. Then $H_0\to W$ in the sense of [(35.6.13)](#equation-rational-bands-at-the-original-extremal-error-the-two-residuals-2), by its mean under $\sigma$. Take $G_*=\rho G_1 D(z,H)$, so $QG_*$ is an algebra matrix with supremum norm $o(K)$ in Hilbert–Schmidt norm. Now

$$
f-FG_* = L+(H_0-H)D(z,H)=L+o_{L^2(\nu)}(1)
$$

 by the uniform supremum bound for $D$. At target one this column is analytic without multiplication by $Q$.

For every admissible $G$ with $\|FG\|_\nu$ bounded by a fixed constant, [(35.6.14)](#equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates)–[(35.6.15)](#equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates-2) yield

$$
\begin{aligned}
       \langle FG,L\rangle_\nu
        &=\frac{1-\rho^2}{\beta}
            \langle F(P Q G e),y_a\rangle_\sigma+o(1)=o(1).
 \end{aligned}
$$

 Here $P Q G e$ belongs to the analytic closure and its norm is at most $\sqrt\beta K$. The error in [(35.6.15)](#equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates-2) multiplies the bounded norm of $FG$, which is important when $K$ grows fast. Apply the same estimate to $G_*$. Expanding gives, uniformly on the indicated bounded set,

$$
\|f-FG\|_\nu^2=
             \Delta\|a\|_{2,m}^2+\|f-L-FG\|_\nu^2+o(1).
$$

 The restriction suffices for the infimum and the near minimizers since $\|f\|_\nu\le1$ and zero is feasible. This proves [(35.6.9)](#equation-rational-bands-at-the-original-extremal-error-the-test-2)–[(35.6.11)](#equation-rational-bands-at-the-original-extremal-error-the-test-4).

<a id="part-rational-bands-at-the-original-extremal-rank-and-a-test-for"></a>

#### (v) Rank and a test for [(35.6.10)](#equation-rational-bands-at-the-original-extremal-error-the-test-3)

In the second-norm case the linear map $a\mapsto y_a$ on $E'_Q$ has norm on every unit vector $1+o(1)$. Indeed compare [(35.6.15)](#equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates-2) with [(35.6.16)](#equation-rational-bands-at-the-original-extremal-error-substitution-and-certificates-3) for the constant-in-$\lambda$ target $a$ and use $\beta\to\Delta$. Its image is within $o(1)$ on the unit sphere, in this parametrization, of $P Q E'_Q$ in $X$, and $K\|R^* y_a\|=o(1)$ there. The dimension is $(1-o(1))N$. This gives a specified family of row tests in addition to the counts of [Proposition 35.6.1](#proposition-forward-counts-and-concentration-near-the-delayed-extremal-norm).

Without [(35.6.10)](#equation-rational-bands-at-the-original-extremal-error-the-test-3), even allowing a subspace of codimension $o(N)$ for the constant-in-$\lambda$ targets cannot give the same general statement. Given the parents, take $n\to\infty$ sufficiently slowly for [(35.6.8)](#equation-rational-bands-at-the-original-extremal-error-the-test), and choose

$$
Q=\phi_c^n,\qquad c\uparrow1
$$

 individually at each index. The band includes $\mathcal K_Q$ since $f\in\mathcal K_Q$ implies $Q\bar f\in zH^2$. For any prescribed small arc about $1$ the integral of $|Q'|$ off that arc can be made arbitrarily small even before normalization, since $|Q'|=n(1-c^2)/|1-c\zeta|^2$. This bounds the off-arc squared norm of every unit vector of $\mathcal K_Q$ by the diagonal kernel. Choose the arc first, small enough that $F(z,w)$ is uniformly close to $F(1,w)$ there by individual continuity, and then $c$. An algebra inverse $V(w)$ of the frozen row costs a uniform constant by disk corona and dilation with correction. For every unit $a\in\mathcal K_Q$, $G=a V$ costs that constant in second norm, is analytic, and leaves error $o(1)$ uniformly by the Haar first marginal. Every subspace of $E_Q$ of codimension $o(N)$ meets $\mathcal K_Q$ nontrivially. The predicted squared error for such a unit vector would be $\Delta>0$.

The exception just exhibited is compatible with the bound for supremum targets. The construction concerns the extremal law and enlarged trial spaces, with $n$ still subject to [(35.6.8)](#equation-rational-bands-at-the-original-extremal-error-the-test). It does not produce the approximate columns for all laws required in the original problem.

---

[Previous · Operator ideals and matrix errors](operator-ideals-and-matrix-errors.md) | [Next · Normal actions at the slice threshold](normal-actions-at-the-slice-threshold.md)
