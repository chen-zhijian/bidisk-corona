# Chapter 13. Conditional clusters and ambient bounds

[The bidisk corona problem](../README.md) · Volume III. Approximation and weighted division

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/weighted-division.html#chapter-conditional-clusters-and-ambient-bounds) · [PDF](../books/weighted-division.pdf#page=198) · [LaTeX](../books/weighted-division.tex) · [Bibliography](../references.md)

The estimates in this chapter address two difficulties with concentrated conditional measures. A list of centers can move arbitrarily with the first coordinate, and the scale at which one center becomes visible need not be the same for the others. We compare moment bounds, local counts and estimates on the ambient column to see which dependencies can be removed.

- [§13.1 Finite-rank moment tails and reciprocal weights](#section-finite-rank-moment-tails-and-reciprocal-weights)
- [§13.2 Cluster transfer and local approximation](#section-cluster-transfer-and-local-approximation)
- [§13.3 Conditional atoms and growth of the budget](#section-conditional-atoms-and-growth-of-the-budget)
- [§13.4 Poisson widths and moving root clusters](#section-poisson-widths-and-moving-root-clusters)
- [§13.5 Dyadic covers with all smoothing widths](#section-dyadic-covers-with-all-smoothing-widths)

<a id="section-finite-rank-moment-tails-and-reciprocal-weights"></a>

## 13.1. Finite-rank moment tails and reciprocal weights

Control of the rank of a tail of the moment sequence permits a finite-dimensional treatment even when the conditional measure has infinite support. Weighted homotopies and reciprocal factors give related estimates for rational conditional laws.

<a id="proposition-uniform-division-for-laws-with-finite-rank-conditional-moment-tails"></a>

### Proposition 13.1.1. Uniform division for laws with finite-rank conditional moment tails

This uses [(11.4.70)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-weighted-consequence) and recovers the analytic polynomial relation directly from a.e. conditional data. No measurable choices of poles, analytic labels, rates of radial convergence or common bound away from the circle are assumed.

<a id="part-uniform-division-for-laws-with-finite-statement"></a>

#### (i) Statement

Let $\nu\in\mathcal P_z$ on the torus be invariant under the $d$-th root rotations of $w$, $d\ge1$ arbitrary. Thus the first marginal is Haar and, for $t=w^d$,

$$
b_j(z)=\int t^j\,d\nu_z(w),\qquad j=0,1,\ldots,
$$

 are boundary functions of analytic contractions, $b_0=1$. Fix integers $L\ge1,\ k\ge0$, and suppose

<a id="equation-uniform-division-for-laws-with-finite-rank-statement"></a>

$$
{\rm rank}\big(b_{L+i+j}(z)\big)_{i,j\ge0}\le k
                \quad\text{for a.e. }z\in\mathbb T.
\tag{13.1.1}
$$

 Rank means the supremum of finite submatrix ranks. With $F\in A(\mathbb D^2)^{1\times m}$ and $\delta\le |F|\le1$ on the closed bidisk, every cycle of $D=\iota_F$ on the analytic $L^2(\nu)$ closure has a solution

<a id="equation-uniform-division-for-laws-with-finite-rank-statement-2"></a>

$$
Dg=h,\qquad \|g\|_\nu\le C(m,\delta,L,k)\|h\|_\nu .
\tag{13.1.2}
$$

 The constant is independent of $d,\nu,F$. In particular the infimum for target 1 in the algebra is zero with any strictly larger budget. The same conclusion at target 1 holds for laws dominated by $A_0\nu$ with the budget multiplied by $\sqrt{A_0}$, using algebra approximants for the original law.

<a id="part-uniform-division-for-laws-with-finite-recovering-an-analytic-recurrence"></a>

#### (ii) Recovering an analytic recurrence

All minors of size $k+1$ vanish also in the open disk, by uniqueness of bounded analytic functions. Let $s\le k$ be the largest size of a minor not identically zero, with $s=0$ allowed. Off the discrete zero set of one such minor, the infinite matrix has rank $s$. Its columns form a sequence $v_j=(b_{L+i+j})_{i\ge0}$ of iterates of the left shift. The first $s$ columns are independent, since any earlier dependence would propagate by shifting. Choose an $s$-row minor of these first columns not identically zero. Off its zero set,

<a id="equation-uniform-division-for-laws-with-finite-rank-recovering-an-analytic-recurrence"></a>

$$
b_{L+i+s}+\sum_{j=0}^{s-1}p_j b_{L+i+j}=0\quad(i\ge0).
\tag{13.1.3}
$$

 The coefficients are meromorphic in the disk by Cramer's rule. The companion polynomial $P(z,t)=t^s+\sum_{j<s}p_j(z)t^j$ is the characteristic polynomial of the shift on the span of the columns. The shift has norm at most one for the sequence supremum norm there, since each column is bounded. Thus all roots have modulus at most one at every regular point in the disk. In particular $|p_j|\le\binom{s}{j}$. Remove the isolated singularities. Continuity of the roots as a multiset gives the same bound on their moduli everywhere. The identities [(13.1.3)](#equation-uniform-division-for-laws-with-finite-rank-recovering-an-analytic-recurrence) hold in the disk and on a common set of full boundary measure, where the root bound follows by radial limits. When $s=0$ take $P=1$, with the entire tail zero.

The use of the infinite matrix and of the interior bounds on **all** the moments avoids inferring bounded analyticity just from essentially bounded boundary quotients.

<a id="part-uniform-division-for-laws-with-finite-regularization"></a>

#### (iii) Regularization

For $0<r<1$ convolve each conditional law in $w$ with the Poisson kernel of radius $r$, writing $\nu^{(r)}$ for the resulting law. Its density with respect to Haar product is

$$
W_r=1+\sum_{j\ge1}
  \big(r^{dj}b_j\bar t^{\,j}+r^{dj}\overline{b_j} t^j\big).
$$

 It has individual positive upper and lower bounds. Use $P_r(z,t)=r^{ds}P(z,t/r^d)$, whose roots have modulus at most $r^d<1$. For the coefficient of $\bar t^{\,n}$, $n\ge L$, in $P_r W_r$, [(13.1.3)](#equation-uniform-division-for-laws-with-finite-rank-recovering-an-analytic-recurrence) gives zero. It follows that

<a id="equation-uniform-division-for-laws-with-finite-rank-regularization"></a>

$$
W_r=U_r(z,t)/|P_r(z,t)|^2,\qquad
                      \deg_t U_r\le L+s-1
\tag{13.1.4}
$$

 in trigonometric degree, by multiplying by $\overline{P_r}$ and using reality. The numerator has individual positive bounds by the root bound. It is measurable in $z$ and invariant under the required rotations. The bounded-degree numerator case of [(11.4.70)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-weighted-consequence) now gives [(13.1.2)](#equation-uniform-division-for-laws-with-finite-rank-statement-2) for $\nu^{(r)}$ uniformly in $r,d$. If $s=0$ use [(11.5.6)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-result-2) directly.

<a id="part-uniform-division-for-laws-with-finite-passage-to-singular-laws"></a>

#### (iv) Passage to singular laws

Let $h$ first be an algebra cycle. Solve for $g_r$ on $\nu^{(r)}$. Since this weight is individually comparable with one, the analytic closure is product Hardy space as a set. The map $C_r f(z,w)=f(z,rw)$ on algebra polynomials extends contractively from that analytic closure into the analytic closure for $\nu$, by Poisson averaging and Jensen. Also $C_r D=\iota_{F(z,rw)} C_r$ by polynomial approximation. Consequently

$$
\|\ C_r g_r\|_\nu\le C\|h\|_{\nu^{(r)}},\qquad
 D C_r g_r=C_r h+
       \big(\iota_F-\iota_{F(z,rw)}\big)C_r g_r .
$$

 The input norms tend to $\|h\|_\nu$ by uniform Poisson approximation on continuous functions. The last term tends to zero in norm because $F$ is continuous on the closed bidisk. Take a weak subsequential limit as $r\uparrow1$. This gives [(13.1.2)](#equation-uniform-division-for-laws-with-finite-rank-statement-2) for algebra cycles without using upper bounds on the cost at a weak limit of measures.

For an arbitrary cycle, choose one algebra inverse $G$ of $F$, available for this fixed row by the maximal ideal space of the bidisk algebra. The bounded projection $D(G\wedge\,\cdot\,)$ on cycles is the identity there, and sends algebra approximants to algebra cycles. Thus the latter are dense in the cycles. Use [(13.1.2)](#equation-uniform-division-for-laws-with-finite-rank-statement-2) for these and weak limits again. No uniform bound for this auxiliary $G$ enters [(13.1.2)](#equation-uniform-division-for-laws-with-finite-rank-statement-2).

<a id="part-uniform-division-for-laws-with-finite-examples-and-scope"></a>

#### (v) Examples and scope

For a.e. $z$ form the Carathéodory function

$$
H_z(\xi)=1+2\sum_{j\ge1} b_j(z)\xi^j .
$$

 If this is rational with numerator and denominator degrees at most $q$, [(13.1.1)](#equation-uniform-division-for-laws-with-finite-rank-statement) holds with $L=q+1,\ k=q$, by multiplying the Taylor series by the denominator, normalized at zero. The same statement applies when $(H_z-1)/(H_z+1)$ is rational of degree at most $q$. There may be atoms, absolutely continuous mass, or both. For example any analytic Schur function of $(z,\xi)$ vanishing at $\xi=0$, with rational boundary slices of that degree, gives such a law: use its Cayley transform and the probability measures represented by the positive real parts on the $\xi$-disk, with the circle coordinate conjugated to give the stated moments. The Taylor coefficients in $z$ are bounded analytic by the normalized positive-real-part condition. Measurability follows by trigonometric polynomial approximation. Distribute over the $d$ roots uniformly. Conversely the proof of [(13.1.4)](#equation-uniform-division-for-laws-with-finite-rank-regularization) recovers rationality at a bounded degree from [(13.1.1)](#equation-uniform-division-for-laws-with-finite-rank-statement).

This handles finite rank of the tail, not a uniform estimate for arbitrary growing ranks. All finite trigonometric densities pass [(13.1.1)](#equation-uniform-division-for-laws-with-finite-rank-statement) with a sufficiently late starting index depending on the density, which gives no uniform estimate in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="lemma-higher-integrability-and-arbitrary-positive-powers-in-the-base-estimate"></a>

### Lemma 13.1.2. Higher integrability and arbitrary positive powers in the base estimate

Use the operator [(11.5.8)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative) and the weighted Hilbert estimate [(11.5.12)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-weighted-estimates-3). Throughout $F$ is a row of length $m$ of bidisk algebra functions with $\delta\le |F|\le1$ on the closed bidisk, $D=\iota_F$, and circle measures have mass one.

<a id="part-higher-integrability-and-arbitrary-positive-powers-powers-of-the-base-estimate"></a>

#### (i) Powers of the base estimate

For any $1<p<\infty,\ l\ge0,\ A<\infty$, the **same** product solution [(11.5.13)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-division) has all-degree bounds

<a id="equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate"></a>

$$
\|\mathcal T h\|_{L^p(W)}\le C(m,\delta,p,l,A)
                        \|h\|_{L^p(W)},\qquad D\mathcal T h=h
                        \quad(Dh=0),
\tag{13.1.5}
$$

 for analytic product $H^p$ cycles, where

<a id="equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate-2"></a>

$$
W(z,w)=\int c_\lambda(z)
       \prod_{i=1}^{l_\lambda}|1-\alpha_{\lambda i}(z)
                         w^{e_{\lambda i}}|^{a_{\lambda i}}
                                      \,d\gamma(\lambda).
\tag{13.1.6}
$$

 The orders are arbitrary positive integers, $l_\lambda\le l$, $0\le a_{\lambda i}\le A,\ |\alpha_{\lambda i}|\le1$, $c_\lambda\ge0$, and measurable mixtures with positive measures are allowed, with the usual integrability convention. No analytic dependence of these parameters is used. In applications with individual upper and positive lower bounds the analytic closure is product $H^p$ as a set. The norm estimate also holds for almost every fixed $z$ with respect to the corresponding conditional weight. In particular the unweighted operator acts pointwise in $z$ with a uniform bound on such fibers.

<a id="part-higher-integrability-and-arbitrary-positive-powers-the-scalar-operator-on-unweighted"></a>

#### (ii) The scalar operator on unweighted $L^p$

Recall $B\in L^\infty(\mathbb T)$ and

$$
(T_B h)_j=\sum_{k\ge0}\beta((j+1)/(k+1))B_{j-k}h_k,
                        \quad j\in\mathbb Z .
$$

 The smooth cutoff is one on $(-\infty,0]$ and zero on $[1/2,\infty)$. We show

<a id="equation-higher-integrability-and-arbitrary-positive-powers-in-the-scalar-operator-on-unweighted"></a>

$$
\|T_B h\|_p\le C_p\|B\|_\infty\|h\|_p
                                  \quad(h\in H^p).
\tag{13.1.7}
$$

 The negative output equals the negative Riesz projection of $Bh$. For nonnegative output extend the cutoff smoothly to a function $\gamma_0$ supported in $(-1,1)$, unchanged on the nonnegative half-axis and zero from $1/2$ on. Use the extended matrix on all outputs, with input zeroed for $k<0$, and project back onto nonnegative outputs at the end.

The extended matrix has $L^2$ bound $C\|B\|_\infty$ by the elementary frequency estimate in [Lemma 13.1.2(ii)](#part-higher-integrability-and-arbitrary-positive-powers-the-scalar-operator-on-unweighted) of [(11.5.8)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative)–[(11.5.9)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative-2). Indeed $|j+1|\le k+1$ and $(k+1)/2\le k-j\le2(k+1)$ on the support. Here and below one can take a smooth partition of $k+1$ into dyadic annuli $k+1\asymp N,\ N=1,2,4,\ldots$, with bounded overlap.

For clarity, this operator has a Calderón-Zygmund kernel with uniform constants. In angular coordinates the $N$-piece has kernel

$$
K_N(x,y)=\int B(u)\sum_{j,k} m_N(j,k)
           e^{ij(x-u)-ik(y-u)}\,dm(u),
$$

 where $m_N$ is the cut off symbol just described. The two-index Fourier sum is bounded by

$$
C_M N^2(1+N|x-u|_{\mathbb T})^{-M}
           (1+N|y-u|_{\mathbb T})^{-M}.
$$

 The same estimates for first angular derivatives cost one additional factor $N$. These follow by finite differences in each index, since the symbol has a smooth extension with the order-$a,b$ derivatives $O_{a,b}(N^{-a-b})$ in a box of side $O(N)$. Thus the kernel and its two first derivatives are bounded by

$$
C_M\|B\|_\infty N^{1+j}(1+N|x-y|_{\mathbb T})^{-M},
                            \quad j=0,1,
$$

 respectively. Summing gives the size and first derivative bounds $C\|B\|_\infty |x-y|_{\mathbb T}^{-1-j}$ off the diagonal. The sum acts by that kernel on disjoint compact supports: partial sums converge strongly in $L^2$ by the input frequency bound for the tails and converge uniformly off the diagonal as kernels. The ordinary Calderón-Zygmund theorem on the circle and boundedness of the Riesz projection give [(13.1.7)](#equation-higher-integrability-and-arbitrary-positive-powers-in-the-scalar-operator-on-unweighted). No weighted singular integral theorem is being used.

<a id="part-higher-integrability-and-arbitrary-positive-powers-interpolation-in-the-power-and-the-exponent"></a>

#### (iii) Interpolation in the power and the exponent

Fix finitely many factors $u_i=1-\alpha_i w^{e_i}$. First suppose $|\alpha_i|<1$. The bound [(11.5.12)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-weighted-estimates-3) gives

<a id="equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the"></a>

$$
\| f T_B(f^{-1}h)\|_2
              \le C_{l,M}\|B\|_\infty\|h\|_2,\qquad
          f=\prod u_i^{b_i},\quad b_i\in\{0,1,\ldots,M\}.
\tag{13.1.8}
$$

 One may interpolate any one $b_i$ between 0 and $M$ by the three-lines theorem applied to scalar pairings. Use the right half-plane logarithm of $u_i$. The imaginary powers on both sides cost together at most $\exp(\pi M|\Im s|)$ at strip parameter $s$; a Gaussian factor $\exp(s^2)$ absorbs this, uniformly in the orders and centers. The input remains analytic in the disk. Iteration proves [(13.1.8)](#equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the) on the entire real box $0\le b_i\le M$.

For $p\ne2$ choose $1<r<\infty$ farther from two on the same side, and $0<\theta<1$ with $1/p=(1-\theta)/r+\theta/2$. Take $b_i=a_i/(p\theta)$, increasing $M$ to a fixed integer large enough. Interpolate on the strip the operators

$$
f^s T_B f^{-s} P_+,
$$

 where $P_+$ is the input Riesz projection onto $H^r$ or $H^2$. On the line $\Re s=0$ apply [(13.1.7)](#equation-higher-integrability-and-arbitrary-positive-powers-in-the-scalar-operator-on-unweighted), and on $\Re s=1$ apply [(13.1.8)](#equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the). The same Gaussian device gives uniform boundary constants. For fixed strict centers the family is analytic on simple test pairings, with admissible growth, so the usual strip interpolation theorem gives the $L^p$ estimate at $s=\theta$. Equivalently, one can use the three-lines theorem with the standard varying powers of the absolute values of simple input and dual test functions. For $p=2$ just use [(13.1.8)](#equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the) with $b_i=a_i/2$. Substitute $\prod_i u_i^{a_i/p}h$ for the input to obtain

<a id="equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the-2"></a>

$$
\|T_B h\|_{L^p(\prod |u_i|^{a_i})}\le
        C_{p,l,A}\|B\|_\infty \|h\|_{L^p(\prod |u_i|^{a_i})}.
\tag{13.1.9}
$$

 Allow unimodular parameters by radial limits and dominated convergence for each unweighted $H^p$ input.

<a id="part-higher-integrability-and-arbitrary-positive-powers-analyticity-of-the-solution"></a>

#### (iv) Analyticity of the solution

Apply this bound at each first-coordinate point to the finitely many entries of the boundary bivector $B$ of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), then integrate and take positive mixtures. For reference the operator on a cycle is

$$
H_z\wedge h+D T_B h
           =H_w\wedge h-D(B\wedge h-T_B h),
$$

 using the signs for the wedge action in $T_B$. Here $F H_z=F H_w=1,\ DB=H_w-H_z$, and $B$ has no strictly negative-negative frequency. The first expression is analytic in $z$ because the matrix uses only negative $w$-indices of $B$; the second is analytic in $w$ by the negative output identity. These Fourier assertions extend by density and [(13.1.7)](#equation-higher-integrability-and-arbitrary-positive-powers-in-the-scalar-operator-on-unweighted). Applying $D$ gives $h$, and [(13.1.9)](#equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the-2) gives [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate). All statements also hold for the version using just $P_{<0}(B\wedge h)$ in place of $T_B h$ **in the unweighted case**, by boundedness of the Riesz projection.

As in [(11.5.13)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-division), no measurable selection of new fields is required for a change of power or of weight.

<a id="lemma-grouped-homotopies-and-reciprocal-weights-for-every-finite-hardy-exponent"></a>

### Lemma 13.1.3. Grouped homotopies and reciprocal weights for every finite Hardy exponent above one

We extend [(11.4.64)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the)–[(11.4.70)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-weighted-consequence) and use the unweighted product formula in [Lemma 13.1.2](#lemma-higher-integrability-and-arbitrary-positive-powers-in-the-base-estimate). The estimates below are for fixed $1<p<\infty$. The constants can depend on $p$; there is no endpoint assertion at $p=\infty$.

<a id="part-grouped-homotopies-and-reciprocal-weights-for-a-norm-on-the-slots-of-the-grouped-variable"></a>

#### (i) A norm on the slots of the grouped variable

Keep $D(z,t),S_d(t),P(z,t),m,\delta,k$ as in [(11.4.64)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the). In particular $t=w^d$, the polynomial $P$ is monic of degree $k$ with bounded analytic coefficients in $z$ and all its roots are in a disk of individual radius $r<1$. Use the norm

$$
\|(x_j)_{0\le j<d}\|_{E_{d,p}}=
                  \Big\|\sum_{0\le j<d}x_j w^j\Big\|_{L^p_w}.
$$

 For any $|a|=1$, evaluation on the roots of $w^d=a$ is an isomorphism onto $\ell^p$ with uniform probability norm and both bounds depending only on $p$. This is the classical Marcinkiewicz-Zygmund inequality for degree $d-1$ on $d$ roots, e.g. Ortega-Cerdà and Saludes, (1), p. 1 [[34]](../references.md#ref-ortega-saludes), followed by rotation. The case $d=1$ is immediate. One can also derive the lower sampling estimate by duality: pair the polynomial with a function of norm one in $L^{p'}$, cut the latter to frequencies $0,\ldots,d-1$ by the Riesz projections, and use exact quadrature for the pairing and the upper sampling estimate at $p'$. The upper estimate follows by the submean inequality on disjoint disks of radius $c/d$ at the nodes: the radial $p$-means up to $1+c/d$ are bounded by $e^{cp}$ times the boundary mean by reversing the polynomial outside the disk.

Consequently the grouped operators $R=F(z,S_d(t))$ and $D=\iota_R$ are uniformly bounded on the corresponding finite direct sums of these spaces, first for $|t|=1$ and then in the disk by the maximum principle. Direct sum norms in the exterior indices can change by constants depending only on $m,p$. Furthermore, for any individually bounded positive weight $W(z,w)=V(z,w^d)$ with bounded reciprocal, grouping identifies the analytic product spaces with equivalence constants depending only on $p,m$:

<a id="equation-grouped-homotopies-and-reciprocal-weights-for-every-a-norm-on-the-slots-of"></a>

$$
\Big\|\sum_{j<d}w^j h_j(z,w^d)\Big\|_{L^p(W)}
          \asymp_p \|(h_j)_{j<d}\|_{L^p(V;E_{d,p})}.
\tag{13.1.10}
$$

 For the scalar assertion average over the $d$ roots at each $(z,t)$ and integrate. Polynomials give density and onto-ness in the analytic closures.

<a id="part-grouped-homotopies-and-reciprocal-weights-for-the-zero-parameter-without-hilbert-space-lifting"></a>

#### (ii) The zero parameter without Hilbert space lifting

There exists a bounded analytic homotopy $S^0(z)$ for $D_0(z)=D(z,0)$, with norm bounded by $C_{m,p,\delta}$ on these spaces independently of $d$. This construction is simultaneous for every finite list of exponents, in fact the same formulas apply to all $p$.

Use the unweighted product operator on cycles

$$
Lh=H_z\wedge h+\iota_F P_{<0}^w(B\wedge h).
$$

 It acts at each fixed first-coordinate boundary point with $L^p_w$ norm bounded by $C_{m,p,\delta}$, by the Riesz projection bound, and sends analytic cycles to analytic solutions by [Lemma 13.1.3(iv)](#part-grouped-homotopies-and-reciprocal-weights-for-weighted-transfer) of [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate). Write $\partial=\iota_F$ before grouping. Lift an analytic $D_0$-cycle $u(z)$ to the polynomial $h(z,w)$ of degree below $d$ that its entries describe. Then

<a id="equation-grouped-homotopies-and-reciprocal-weights-for-every-the-zero-parameter-without-hilbert-space"></a>

$$
v=w^{-d}\partial h,\qquad
            h'=h-w^d Lv,\qquad
            {\cal R}u=P_{[0,d)}^w Lh'
\tag{13.1.11}
$$

 are analytic. Indeed $\partial h$ is divisible by $w^d$ by the cycle assumption in the quotient, $\partial v=0$, and $\partial h'=0$. At degree zero take $v=0$. Thus $D_0{\cal R}u=u$ in the quotient, identifying the last polynomial with its list of coefficients. At top degree a closed $h'$ vanishes, forcing $u=0$. All maps are linear on the indicated inputs, with a pointwise-in-$z$ bound $\|{\cal R}u(z)\|_{E_{d,p}}\le C_{m,p,\delta} \|u(z)\|_{E_{d,p}}$ for a.e. boundary $z$. The last projection is the difference of two shifted Riesz projections. The formula also makes clear the pointwise dependence in $z$, including for nonconstant analytic inputs.

Build the homotopy successively from degree zero. If identities through degree $j-1$ have been arranged, the operator $Q_j=I-S^0_{j-1}D_{0,j}$ has range in the $j$-cycles and equals the identity there; start at $Q_0=I$. Apply [(13.1.11)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-the-zero-parameter-without-hilbert-space) to its finitely many columns, viewed as analytic functions of $z$. The resulting matrix has analytic entries and solves $D_{0,j+1}S^0_j=Q_j$. By the pointwise linear bound for every constant input vector, using a countable dense set of vectors, its a.e. operator norm is bounded by $C_{m,p,\delta}\|Q_j\|_\infty$. This gives the same analytic bound in the disk by scalar pairings. There are at most $m$ steps. In particular no estimate obtained by summing over $d$ columns is used. The boundary fields are chosen once for this row, independently of $p$ and of the inputs.

<a id="part-grouped-homotopies-and-reciprocal-weights-for-all-parameters-modulo-the-relation"></a>

#### (iii) All parameters modulo the relation

There is an analytic degree $+1$ operator $S$ with

<a id="equation-grouped-homotopies-and-reciprocal-weights-for-every-all-parameters-modulo-the-relation"></a>

$$
D S+S D=I+P E,\qquad E\in H^\infty,\qquad
        \|S\|_{\infty,E_{d,p}}\le C(m,k,\delta,p).
\tag{13.1.12}
$$

 Use the product algebra and central-element test of [Lemma 13.1.3(ii)](#part-grouped-homotopies-and-reciprocal-weights-for-the-zero-parameter-without-hilbert-space-lifting)–[Lemma 13.1.3(iv)](#part-grouped-homotopies-and-reciprocal-weights-for-weighted-transfer) of [(11.4.67)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-contractibility-tested-at-one-central-element)–[(11.4.69)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-at-a-boundary-value-only-the), with matrices normed on $E_{d,p}$. The scalar quotient division [(11.4.66)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-scalar-division-modulo-the-relation) is unchanged. The matrix ideals are closed as there, by the individual annular scalar bound. Here are the details that depend on the choice of norm.

For $0<|a|\le1$, diagonal matrices in the coefficient basis with diagonal entries $\gamma_j$ have norm at most

$$
C_p\big(|\gamma_{d-1}|+
                    \sum_{j<d-1}|\gamma_{j+1}-\gamma_j|\big)
$$

 by writing them as sums of initial projections. In particular the matrices ${\rm diag}(1,u^{-1},\ldots,u^{-(d-1)})$ and their inverses are bounded for $u=\exp(\log a/d)$ with a fixed choice of the logarithm at this nonzero $a$, with bounds depending on $p,a$ alone. Conjugation takes $S_d(a)$ to $u S_d(1)$. The sample map at 1 diagonalizes $S_d(1)$ and is uniformly invertible by [Lemma 13.1.3(i)](#part-grouped-homotopies-and-reciprocal-weights-for-a-norm-on-the-slots-of-the-grouped-variable). The disk homotopies on the $d$ scalar branches therefore have bounded direct sum in this norm. At $a=0$ use [Lemma 13.1.3(ii)](#part-grouped-homotopies-and-reciprocal-weights-for-the-zero-parameter-without-hilbert-space-lifting). For a fixed interior $a$ the difference $D(z,t)-D(z,a)$ is $(t-a)$ times a uniformly bounded operator by the Cauchy estimate. This is [(11.4.67)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-contractibility-tested-at-one-central-element) at the interior parameters.

At $|a|=1$ use samples at $a$ instead, and near $a$ choose $u=\exp(\log(t/a)/d)$ with logarithm zero at 1. The same variation estimate bounds the two conjugating operators **minus the identity** by $C_p|t-a|$. In sample coordinates the diagonal entries of the conjugated row are the scalar rows $F(z,u\lambda_j)$ with $\lambda_j^d=a$. They have length between $\delta$ and one for $t$ in the disk. Returning from the near-identity conjugation changes the row by $O_{p,m}(|t-a|)$. Extracting the diagonal in the sample coordinates is contractive with matching direct $\ell^p$ sums over the nodes. This proves the estimates of [(11.4.69)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-at-a-boundary-value-only-the) in these norms. As there, the diagonal scalar rows $h_j$ of the original row in fixed sample coordinates give gapped rows $(h_j,t-a)$ on the whole bidisk. Apply [(11.4.66)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-scalar-division-modulo-the-relation) and take the direct sum of the wedge homotopies modulo $P,t-a$. The off-diagonal quotient by $t-a$ is bounded by these estimates and the global bound away from $a$.

The central-element test now gives [(13.1.12)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-all-parameters-modulo-the-relation). For a fixed finite set of exponents one can use the maximum of the corresponding operator norms in the product algebra. Every step above works simultaneously, with the maximum of the finitely many constants at each step. The result supplies bounded representatives, with no asserted uniform bound on $E$.

<a id="part-grouped-homotopies-and-reciprocal-weights-for-weighted-transfer"></a>

#### (iv) Weighted transfer

Suppose $W$ as in [(13.1.10)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-a-norm-on-the-slots-of) has all-degree solution bound $K$ in the analytic $L^p(W)$ closure. Then

<a id="equation-grouped-homotopies-and-reciprocal-weights-for-every-weighted-transfer"></a>

$$
W|P(z,w^d)|^{p},\qquad W|P(z,w^d)|^{-p}
       \quad\text{have bound } C(m,k,\delta,p)(1+K).
\tag{13.1.13}
$$

 In grouped coordinates $S$ acts boundedly on all three spaces by [(13.1.10)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-a-norm-on-the-slots-of). For a cycle $h$ in the denominator weight solve $Da=(h-DSh)/P$ in the base and take $Sh+Pa$. For the numerator solve $Da=Ph$ in the base and take $(a-DSa)/P$. Analytic divisibility follows from [(13.1.12)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-all-parameters-modulo-the-relation) in both cases, exactly as for [(11.4.70)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-weighted-consequence). Multiplication or division by $P$ transfers the norms since the exponent is $p$.

Under the same rotation symmetry, one can start from [(13.1.6)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate-2). Allow finitely many positive or negative powers of monic polynomials as in [(11.4.64)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the), all in the **same** grouped variable and with bounded total degree and bounded absolute exponents. For a negative exponent $-a$, put $|P|^{np-a}$ into the base with integer $n\ge a/p$, and use $n$ denominator steps. Positive powers belong to the base. Factor pointwise in $z$, using $|t-\lambda|=|1-\bar\lambda t|$ on the circle. The bound is independent of the radii and collisions. In particular for

<a id="equation-grouped-homotopies-and-reciprocal-weights-for-every-weighted-transfer-2"></a>

$$
W=\frac{U(z,w^d)}{|P(z,w^d)|^2}
\tag{13.1.14}
$$

 where $U$ is a measurable family of positive trigonometric polynomials of bounded degree with individual two-sided bounds, factor $U$ in the circle variable as in [(11.4.70)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-weighted-consequence) and apply the preceding result. When there is no uniform lower bound in a family, the estimates are still uniform so long as each individual weight satisfies its own two-sided bounds. The cost depends on the fixed degrees, exponent, length and gap.

By [Proposition 13.1.1(iv)](#part-uniform-division-for-laws-with-finite-passage-to-singular-laws), using Jensen in $L^p$ and reflexivity, [(13.1.2)](#equation-uniform-division-for-laws-with-finite-rank-statement-2) holds in the analytic $L^p(\nu)$ closure for every $1<p<\infty$. This includes singular laws. There is no claim of boundedness as the exponent, rank, or starting index tends to infinity.

<a id="proposition-a-common-inverse-for-rational-conditional-laws-with-moving-widths"></a>

### Proposition 13.1.4. A common inverse for rational conditional laws with moving widths

We combine [(13.1.10)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-a-norm-on-the-slots-of)–[(13.1.13)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-weighted-transfer), [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate)–[(13.1.9)](#equation-higher-integrability-and-arbitrary-positive-powers-in-interpolation-in-the-power-and-the-2) and [(11.5.40)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to). This version allows branching centers, measurable conditional numerators, mixtures and arbitrary finite exponents $p\ge2$. The construction at target 1 is simultaneous even on the atomic parts.

<a id="part-a-common-inverse-for-rational-conditional-laws"></a>

#### (i) Laws

Fix $k\ge0,\ L\ge1,\ B\ge2,\ 2\le p<\infty$. Let $d\ge1$ be arbitrary. Use $t=w^d$ and fix a monic polynomial $Q(z,t)$ of degree $k$ with bounded analytic coefficients in $z$ and all roots in the closed unit disk. For a.e. boundary $z$ list these roots as $q_1,\ldots,q_k$ with multiplicities, in any order. No analytic labeling is needed. The root condition persists at boundary values.

At each such $z$, consider any probability on $w$ invariant under the $d$-th roots of unity. Let $b_j=\int t^j$ denote its moments and suppose that for some sublist $I\subset[1,k]$ there are $|\lambda_i|\le1$ with

<a id="equation-a-common-inverse-for-rational-conditional-laws-laws"></a>

$$
|\lambda_i-q_i|\le B(1-|\lambda_i|),\qquad
 \sum_{j=0}^{s} a_j b_{n+j}=0\quad(n\ge L),\qquad
 \sum_{j=0}^{s}a_j t^j=\prod_{i\in I}(t-\lambda_i),\quad s=|I|.
\tag{13.1.15}
$$

 The empty product means that the moment tail is zero. Use also any probability mixtures of these laws. Arbitrary measurable choices of conditional laws are allowed, with first marginal Haar. Denote the family by $\mathcal M$, for these fixed $Q,d,L,B$. Conditions [(13.1.15)](#equation-a-common-inverse-for-rational-conditional-laws-laws) refer to the individual components before mixing. In particular the moments of a mixture can have infinite rank and need not be analytic in $z$.

Let $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. There is a **single** inverse $G$ in the completion of the algebra columns for the norm $\sup_{\mu\in\mathcal M}\|\cdot\|_{L^p(\mu)}$ with

<a id="equation-a-common-inverse-for-rational-conditional-laws-laws-2"></a>

$$
FG=1,\qquad
             \sup_{\mu\in\mathcal M}\|G\|_{L^p(\mu)}
                            \le C(m,\delta,k,L,B,p).
\tag{13.1.16}
$$

 It can be represented by a function analytic across the circle in the second variable for its first summand in [(13.1.20)](#equation-a-common-inverse-for-rational-conditional-laws-returning-to-the-original-laws), followed by a correction using the original algebra. Its conditional $L^p$ norms are bounded by the same constant at a.e. $z$, simultaneously for the whole indicated family there. In particular no exceptional set is taken separately for each choice of the poles. There is no bound on its bidisk supremum norm in this assertion.

<a id="part-a-common-inverse-for-rational-conditional-the-weights-after-radial-averaging"></a>

#### (ii) The weights after radial averaging

Fix $0<r<1$. Convolve each conditional law with the Poisson kernel of radius $r$ in $w$, set $u=r^d$, and write $Q_u(z,t)=u^k Q(z,t/u)$. In the grouped variable the moments of the convolved law are $u^j b_j$. By the elementary Fourier argument of [(13.1.4)](#equation-uniform-division-for-laws-with-finite-rank-regularization), each **unmixed** density is of the form

<a id="equation-a-common-inverse-for-rational-conditional-laws-the-weights-after-radial-averaging"></a>

$$
W_r(z,w)=\frac{U_r(z,t)}{\prod_{i\in I}|t-u\lambda_i|^2},
                \qquad \deg_t U_r\le L+s-1.
\tag{13.1.17}
$$

 At fixed $z$ this is a computation on the circle, independent of any analyticity in $z$. The density is positive, with individual upper and lower bounds by Poisson convolution. The numerator is a positive trigonometric polynomial.

At a fixed boundary point $z$, the weight

<a id="equation-a-common-inverse-for-rational-conditional-laws-the-weights-after-radial-averaging-2"></a>

$$
|Q_u(z,w^d)|^p W_r(z,w)
\tag{13.1.18}
$$

 is comparable, with constants depending only on $B,k$, to a positive mixture of products in [(13.1.6)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate-2) with parameters bounded in terms of $p,k,L$. Indeed keep $|t-uq_i|^p$ for omitted indices. For each included index keep $|t-uq_i|^{p-2}$ and use [(11.5.40)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to) for the remaining quotient $|t-uq_i|^2/|t-u\lambda_i|^2$, since $|u\lambda_i-uq_i|\le B(1-u|\lambda_i|)$. Explicitly, with $\eta=1-u|\lambda_i|$, $\alpha=1-u|q_i|$, $v=q_i/|q_i|$ (or 1 for $q_i=0$) and $N=\lceil1/\eta\rceil$, that quotient is comparable to

$$
\frac{\alpha^2}{\eta^2}+
              \frac1N\sum_{n=1}^N |t^n-v^n|^2.
$$

 This follows from comparison to $(\alpha+|t-v|)^2/(\eta+|t-v|)^2$ and the finite geometric sum, as in [(11.5.40)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to). Factor the positive numerator in [(13.1.17)](#equation-a-common-inverse-for-rational-conditional-laws-the-weights-after-radial-averaging) into a constant and at most $L+s-1$ absolute squares of linear factors on the circle. These are of the form in [(13.1.6)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate-2). Products of the positive sums give [(13.1.18)](#equation-a-common-inverse-for-rational-conditional-laws-the-weights-after-radial-averaging-2). This argument needs no measurable choice of factors since the estimate used next is pointwise in the first variable for **every** such product.

<a id="part-a-common-inverse-for-rational-conditional-one-formula-for-every-density-at-fixed-radius"></a>

#### (iii) One formula for every density at fixed radius

Use one homotopy $S$ from [(13.1.12)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-all-parameters-modulo-the-relation) modulo $Q_u$. Write $D=\iota_F$ with the appropriate grouping understood. For the scalar target define

<a id="equation-a-common-inverse-for-rational-conditional-laws-one-formula-for-every-density-at"></a>

$$
h=(1-D S1)/Q_u,\qquad
             G_r=S1+Q_u\mathcal T h .
\tag{13.1.19}
$$

 The first quotient is analytic by [(13.1.12)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-all-parameters-modulo-the-relation) and individually bounded in the grouped coordinates. Ungroup the quotient before applying the product operator $\mathcal T$ of [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate). All expressions belong to product Hardy space and $FG_r=1$. When $k=0$, use $S=0,\ Q_u=1$. Neither the operator nor its input depends on the conditional moments. For a.e. first-coordinate point, and every conditional law in [(13.1.15)](#equation-a-common-inverse-for-rational-conditional-laws-laws), one has

$$
\int |G_r(z,w)|^p W_r(z,w)\,dm(w)\le C^p.
$$

 Indeed $S1$ and $1-DS1$ have bounded root $p$-means for a.e. $(z,t)$ by [(13.1.10)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-a-norm-on-the-slots-of) and [(13.1.12)](#equation-grouped-homotopies-and-reciprocal-weights-for-every-all-parameters-modulo-the-relation); integrate against the density invariant under root rotations. Apply [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate) on each fiber with [(13.1.18)](#equation-a-common-inverse-for-rational-conditional-laws-the-weights-after-radial-averaging-2) to bound the term $Q_u\mathcal T h$ by the norm of $1-DS1$ in $W_r$. The exceptional set is common, since all convolved laws have densities and the operator estimates on a fixed good fiber hold for every specified weight. The same bound follows for mixtures by integration.

<a id="part-a-common-inverse-for-rational-conditional-returning-to-the-original-laws"></a>

#### (iv) Returning to the original laws

Take the product representative of $G_r$ and put $V_r(z,w)=G_r(z,rw)$. For a.e. $z$, this expression is defined for all $|w|\le1$. By Jensen, for each conditional law the $p$-integral of $V_r$ is bounded by the integral just estimated for its convolution. Also $F(z,rw)V_r(z,w)=1$ for a.e. $z$ and every $w$ on the circle, by the analytic identity in the second variable.

The rescaled column belongs to the simultaneous completion. Indeed each coefficient in its second-variable series is $r^j$ times an $H^p_z$ function of norm at most $\|G_r\|_{H^p}$, by the integral formula and Jensen. The series tail in the simultaneous norm is at most the corresponding geometric tail times this norm, because $|w|=1$ and the first marginal is Haar. Approximate the finitely many coefficients in $H^p_z$ by polynomials.

Choose any one algebra inverse $G_0$ of this fixed $F$, with no uniform bound, and choose $r<1$ so close to one that $\|G_0\|_\infty\|F(z,w)-F(z,rw)\|_\infty\le1$. Now set

<a id="equation-a-common-inverse-for-rational-conditional-laws-returning-to-the-original-laws"></a>

$$
G=V_r+G_0(1-F V_r).
\tag{13.1.20}
$$

 The correction has pointwise norm at most $|V_r|$. Multiplication by an algebra function is bounded in the simultaneous norm. This proves [(13.1.16)](#equation-a-common-inverse-for-rational-conditional-laws-laws-2) with at most twice the preceding constant, including singular laws. The radius can depend on $F,d$; the budget does not. This step avoids any inference of convergence of traces under weak limits.

<a id="part-a-common-inverse-for-rational-conditional-consequences"></a>

#### (v) Consequences

For any $\sigma=f\mu$, $\mu\in\mathcal M$, with $\|f\|_{L^a(\mu)}\le A$ at some fixed $a>1$, choose $p=2a/(a-1)$. Then

<a id="equation-a-common-inverse-for-rational-conditional-laws-consequences"></a>

$$
\|G\|_{L^2(\sigma)}
                          \le \sqrt A\,C(m,\delta,k,L,B,p).
\tag{13.1.21}
$$

 The same inequality for differences shows that the algebra approximants converge in every such norm simultaneously. The following version addresses one law at a time, with **any** first marginal $\tau$. On its absolutely continuous part suppose that $\sigma_z=f_z\mu_z$ with $\mu_z$ allowed in [Proposition 13.1.4(i)](#part-a-common-inverse-for-rational-conditional-laws) and

$$
\int \|f_z\|_{L^a(\mu_z)}\,d\tau_{\rm ac}(z)\le A .
$$

 Impose no condition on the singular part. There is an exact solution in the analytic $L^2(\sigma)$ closure of norm at most $(A C^2+C_{m,\delta}^2\tau_s(\mathbb T))^{1/2}$. Indeed on the absolutely continuous part use conditional Hölder on [(13.1.20)](#equation-a-common-inverse-for-rational-conditional-laws-returning-to-the-original-laws). Its membership in the respective analytic closure follows because the coefficients of $G_r$ in $w$ are individually bounded analytic functions of $z$, with one common bound from the conditional estimate for Haar. Thus the coefficients of $V_r$ are absolutely summable in that norm. Dilate the $z$ variable in each of finitely many coefficients and take radial limits by dominated convergence against $\tau_{\rm ac}$, then use [(13.1.20)](#equation-a-common-inverse-for-rational-conditional-laws-returning-to-the-original-laws). This also shows that $G$ has a bounded analytic representative on the bidisk, with a bound that may depend on the particular row and radius.

For the singular part observe that for any scalar $v$ orthogonal to the algebra in $L^2(\sigma)$ the measures

$$
\left(\int w^j\bar v\,d\sigma_z\right)d\tau(z)
                        \quad(j\ge0)
$$

 are absolutely continuous by the disk F. and M. Riesz theorem. Thus $v$ annihilates the conditional disk algebra on a common set of full $\tau_s$-measure. Its absolutely continuous part separately annihilates the bidisk algebra. On the singular fibers choose disk algebra inverses at cost $C_{m,\delta}$: use the disk theorem, dilation and correction of the pairing, then extend each choice to nearby first-coordinate points by division by the new pairing, and choose a finite Borel partition subordinate to this cover. The assembled column is orthogonal to all such $v$ componentwise, giving the asserted membership and norm. No simultaneous approximation over singular first marginals is claimed.

Examples include arbitrary rational conditional laws with bounded recurrence order and starting index whose poles obey the aperture condition. In particular uniform root laws at a boundary root, products of Poisson kernels as in [(11.5.37)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-the-class-and-the-estimates), and their probability mixtures are covered (use $L=1$ for a constant numerator). Any law in [(13.1.1)](#equation-uniform-division-for-laws-with-finite-rank-statement) is covered for the analytic polynomial recovered there. The constant here still depends on $k,L,B,p$. There is no uniform conclusion for arbitrary $L^1$ ratios or unbounded numbers of centers.

<a id="section-cluster-transfer-and-local-approximation"></a>

## 13.2. Cluster transfer and local approximation

The transfer from clusters uses local approximation on the relevant angular sets and a bound on the approximant away from those sets. These two estimates serve different purposes when the law has a small exceptional part. The additional estimate in [Proposition 13.2.10](#proposition-conditional-separation-after-poisson-smoothing) assumes the non-strict slice bound at the original gap.

<a id="lemma-a-relative-cell-mass-bound-with-a-common-exact-semigroup"></a>

### Lemma 13.2.1. A relative cell mass bound with a common exact semigroup column

This result concerns [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), using [(13.1.15)](#equation-a-common-inverse-for-rational-conditional-laws-laws)–[(13.1.21)](#equation-a-common-inverse-for-rational-conditional-laws-consequences) and the finite sampling idea in [(11.4.1)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate)–[(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2). No condition on the degree of the bidisk row or regularity of the masses is used.

<a id="part-a-relative-cell-mass-bound-with-statement"></a>

#### (i) Statement

Let $F\in A(\mathbb D^2)^{1\times m}$ have $\delta\le |F|\le1$ on the closed bidisk. Fix $a>1,\ A<\infty,\ k,L,B$ as in [(13.1.15)](#equation-a-common-inverse-for-rational-conditional-laws-laws), and allow $N\ge2$ and $d\ge1$ arbitrary. For fixed $N,d$ and monic analytic $Q$ as in that argument, consider **all** probabilities $\nu$ supported on the curve $(z,w)=(x^N,x^{N+1})$, $x\in\mathbb T$, with first marginal Haar. Let $I_j$ be the $N$ equal cells in $w$, with a fixed convention for endpoints. Put $p_j(z)=\nu_z(I_j)$. Suppose there is a reference law $\mu\in\mathcal M(Q,d,L,B)$, allowed to depend on $\nu$, with $b_j(z)=\mu_z(I_j)$ satisfying

<a id="equation-a-relative-cell-mass-bound-with-a-statement"></a>

$$
\int\sum_j \frac{p_j(z)^a}{b_j(z)^{a-1}}\,dm(z)\le A.
\tag{13.2.1}
$$

 Use zero for a zero numerator and infinity for positive mass over zero reference mass. Then there is one column $g\in A_{\langle N,N+1\rangle}^m$ such that

<a id="equation-a-relative-cell-mass-bound-with-a-statement-2"></a>

$$
F(x^N,x^{N+1})g(x)=1,\qquad
                    \sup_{\nu}\|g\|_{L^2(\nu)}\le
                       C(m,\delta,a,A,k,L,B).
\tag{13.2.2}
$$

 We identify each $\nu$ with its pullback to the circle under this injective parametrization. The budget is independent of the row, $N,d,Q$, and all the variable measures. The column may depend on the row and $N,d,Q$. Haar first marginal is automatic for the laws in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). The proof only needs that marginal and the support restriction.

<a id="part-a-relative-cell-mass-bound-with-smearing-at-the-cell-size"></a>

#### (ii) Smearing at the cell size

Let $r=1-1/N$. Convolve in $w$ with the Poisson kernel of radius $r$; denote the laws by primes. Then $\mu'$ belongs to $\mathcal M(Q,d,L,B+1)$. Indeed a moment tail annihilated by the polynomial with roots $\lambda_i$ in [(13.1.15)](#equation-a-common-inverse-for-rational-conditional-laws-laws) acquires roots $r^d\lambda_i$, still within the enlarged aperture, including when $|\lambda_i|=1$. This also works for mixtures.

Let $f=p_j/b_j$ on $I_j$ at fixed $z$, zero if $b_j=0$. The law $f\mu$ has the same cell masses as $\nu$. Two Poisson kernels at this radius centered within the same cell are comparable by an absolute constant at every point: their denominator distances are at least $1/N$ and differ by at most $2\pi/N$. Consequently

<a id="equation-a-relative-cell-mass-bound-with-a-smearing-at-the-cell-size"></a>

$$
\nu'\le C(f\mu)',\qquad
       \left\|\frac{d\nu'}{d\mu'}\right\|_{L^a(\mu')}
                                      \le C A^{1/a}.
\tag{13.2.3}
$$

 For the second bound use Jensen for the averaging kernel normalized at each output by the $\mu'$-density, then use that the Poisson kernel integrates to one and [(13.2.1)](#equation-a-relative-cell-mass-bound-with-a-statement). By [(13.1.21)](#equation-a-common-inverse-for-rational-conditional-laws-consequences) there exist common algebra columns $P$ of uniformly bounded $L^2(\nu')$ norm with $\|1-FP\|_{L^2(\nu')}$ arbitrarily small, uniformly for all the resulting $\nu'$.

<a id="part-a-relative-cell-mass-bound-with-returning-to-the-curve"></a>

#### (iii) Returning to the curve

Take the smooth convolution $T$ in $w$ from [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2), with multiplier one on $[-N,N]$ and supported in $[-2N,2N]$. Its kernel satisfies

$$
|L_N(u)|\le C N(1+N|\arg u|)^{-4}
                                    \le C P_r(u)
$$

 for principal arguments. Cauchy-Schwarz with the absolute kernel followed by Fubini gives $\|Th\|_{L^2(\nu)}\le C\|h\|_{L^2(\nu')}$ for every algebra input. This avoids a derivative condition on any density.

Take $J=TP,\ h=T(1-FP)$, and $v=1-FJ-h$. The first $N+1$ Taylor coefficients in $w$ of $v$ vanish, because the Taylor exponents of $F,P$ are nonnegative. Write a tilde for restriction to the curve. Choose a disk algebra inverse $Y$ of $\widetilde F$ with norm at most $C_{m,\delta}$ by the disk theorem, dilation and correction of the pairing. Then

$$
g_1=\widetilde J+Y\widetilde v
$$

 has uniformly bounded $L^2(\nu)$ norms and $1-\widetilde Fg_1=\widetilde h$ with these residual norms arbitrarily small. The second term starts at degree at least $(N+1)^2$, beyond the conductor $N(N-1)$. Thus $g_1$ belongs to the stated semigroup algebra by polynomial approximation. Finally let $G_0$ be any one bidisk algebra inverse of the fixed row. Take $P$ accurate enough that $\sup_\nu \|\widetilde h\|_{L^2(\nu)}\le (1+\|G_0\|_\infty)^{-1}$. Then $g=g_1+\widetilde G_0\widetilde h$ proves [(13.2.2)](#equation-a-relative-cell-mass-bound-with-a-statement-2), adding at most one to the budget. Neither choice of accuracy nor the nonuniform auxiliary inverse enters the asserted constant. Only the first disk inverse uses the parent gap.

<a id="part-a-relative-cell-mass-bound-with-examples-and-limitation"></a>

#### (iv) Examples and limitation

With $Q(z,t)=t-z^{N+1}$, $d=N$, and uniform conditional weights on the $N$ roots, the hypothesis is a uniform $L^a$ bound for the density relative to the uniform grid. With other $Q,d$ the reference can have very high peaks on a moving small fraction of the cells, and the actual law can favor an unbounded range of heights relative to those peaks.

For example take $d\mid N,\ M=N/d$, and the reference uniform on $w^d=z$. These roots meet exactly $d$ cells, separated by the same number of steps. Assign to those cells masses proportional to $j^{-\beta},\ 1\le j\le d$, with $0<\beta<1/a$, ordering the roots measurably by argument, and put those masses on the unique curve points in each cell. Then $\sum p_j^a b_j^{1-a}$ is bounded in $d$ by comparison of power sums, while the maximum ratio to the reference grows as $d^\beta$. If $M\to\infty$, every occupied cell has $Np_j\gtrsim_\beta M$, so the tail assumption [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) fails. This example tests the more general Haar-marginal assertion; no analytic moments are asserted for the reassigned masses.

The estimate has no demonstrated reduction of all [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) laws to a bounded $k,L,A$ and some fixed $a>1$. In particular it is not an unrestricted uniform approximation proof.

<a id="part-a-relative-cell-mass-bound-with-positive-trigonometric-examples-in-the-actual-class-of"></a>

#### (v) Positive trigonometric examples in the actual class of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies)

Use $d=2^D,\ J\ge2,\ 0<\beta<1/a$, normalized Fejér kernels $\mathcal F_n$ of degree $n-1$, and $y=w\bar z$. Take

<a id="equation-a-relative-cell-mass-bound-with-a-positive-trigonometric-examples-in-the-actual"></a>

$$
\begin{aligned}
     v_d(y)&=c_d\sum_{j=0}^{D-1}2^{-j(1-\beta)}
                                      \mathcal F_{2^j}(y),\\
     \rho(z,w)&=J^{-1}+(1-J^{-1})v_d(y)\mathcal F_J(y^d),
 \qquad
     U(z,w)=\tfrac12\big(1+P_{1-1/J}(y^d)\big).
 \end{aligned}
\tag{13.2.4}
$$

 Choose $c_d$ for mean one, so $c_d\asymp_\beta1$. The degree of $v_d$ is below $d$; its average over each $d$-root orbit is one. Thus $\rho$ has mean one at every $z$ and its nonconstant Fourier indices have opposite signs. In particular $\rho\,dm_2$ belongs to $\mathcal P_z$. The reference $U\,dm_2$ is allowed with $Q(z,t)=t-z^d$ and $k=L=1$. Since $\mathcal F_J\le C P_{1-1/J}$,

<a id="equation-a-relative-cell-mass-bound-with-a-positive-trigonometric-examples-in-the-actual-2"></a>

$$
\int \rho^a U^{1-a}\,dm_w\le C_a\int (1+v_d^a)U\,dm_w
                                        \le C_{a,\beta}.
\tag{13.2.5}
$$

 For the last bound, the geometric sum split where $2^j|\arg y|=1$ gives $v_d\le C_\beta \min(d^\beta,|\arg y|^{-\beta})$ by $\mathcal F_n(e^{ix})\le C\min(n,1/(n x^2))$. On any $d$-point orbit at most a bounded number of nodes have distance in each angular shell of width $1/d$ about

1. Their normalized $a$-power sum is bounded by a constant times $d^{a\beta-1}\sum_{l=1}^d l^{-a\beta}$, which is bounded. At $y=1$ the ratio $\rho/U$ grows as $d^\beta$.

For fixed $d,J$, choose $N$ arbitrarily large above the degree of $\rho$. On the curve take $\nu=\rho\,d\tau_N$. The equally spaced conditional grid has exactly one point per cell and integrates $\rho$ exactly, so the first marginal is Haar. The cell masses are the sampled $\rho/N$ and, for the reference, the integrals of $U$ over the cells. By continuity, strict positivity and compactness, take $N$ so large that the sampled $\rho$ is at most twice its value anywhere in the same cell, uniformly in $z$. Jensen and [(13.2.5)](#equation-a-relative-cell-mass-bound-with-a-positive-trigonometric-examples-in-the-actual-2) give [(13.2.1)](#equation-a-relative-cell-mass-bound-with-a-statement) with an absolute factor $2^a$ in its constant. Taking $N$ still larger preserves these conclusions and meets any prescribed divergent envelope for the degree and the upper and reciprocal lower bounds.

Let $d,J\to\infty$, choosing $N$ sufficiently large at each step. For every fixed $M$, the mass on cells with $N p_j\le M$ is at most the uniform grid average of $\min(\rho,M)$. For fixed $d,J,M$ the latter tends, uniformly in the rotation, to its circle integral. To bound the integral split at $|\arg(y^d)|\le J^{-1/2}$. The contribution there is at most $M/(\pi\sqrt J)$; off this set use the orbit mean of $v_d$ and the Fejér tail estimate to obtain $J^{-1}+C/\sqrt J$. Taking $N$ to give averaging error at most $1/J$ for the integers $M\le J$ suffices for every fixed threshold in the limit. Thus these laws escape [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) with limiting tail mass one and still obey [(13.2.2)](#equation-a-relative-cell-mass-bound-with-a-statement-2).

A finite check used $\beta=0.4,\ a=2,\ J=d/2,\ N=16dJ$ on the rotation $y_j=\exp(2\pi i(j+0.33)/N)$. The entries in the moment column use sampled $U$ as in [(13.2.5)](#equation-a-relative-cell-mass-bound-with-a-positive-trigonometric-examples-in-the-actual-2), not cell averages. They illustrate the example only.

<a id="table-sampled-moments-and-density-tails-on-a-rotated-grid"></a>

**Table 13.2.1.** Sampled moments and density tails on a rotated grid

| $d$ | grid mean of $\rho$ | grid mean of $\rho^2/U$ | mass at $\rho>8$ | maximum $\rho/U$ |
| --- | --- | --- | --- | --- |
| 8 | 1 | 1.369 | 0.000 | 3.27 |
| 32 | 1 | 2.887 | 0.588 | 11.56 |
| 128 | 1 | 4.554 | 0.871 | 27.01 |
| 512 | 1 | 5.898 | 0.930 | 52.34 |

<a id="proposition-a-small-target-on-an-analytic-set-of-roots-at"></a>

### Proposition 13.2.2. A small target on an analytic set of roots at a finer angular scale

We use two inputs with proofs in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers): the tuple argument [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples)–[(11.1.7)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-all-tuple-sizes) and the simultaneous analytic splitting in [§11.1(xxvi)](semigroup-curves-and-concentrated-measures.md#subsection-reduction-to-moving-fibers-from-the-decomposition-to-a-bounded-column). The disk variables are $z,w$ and $dm_2=dm(z)dm(w)$ uses normalized Haar. Throughout, $F$ is a bidisk algebra row of fixed length $m$ with $\delta\le|F|\le1$ on the closed bidisk.

<a id="part-a-small-target-on-an-analytic-product-estimate-at-the-size-of-the-target"></a>

#### (i) Product estimate at the size of the target

For an analytic target $h\in H^\infty(\mathbb D^2)$ with $\|h\|_\infty\le 2$, write $e=\int |h|^4 dm_2$. Given any $0<\xi\le1$, one can find $P\in (H^\infty)^m$ such that

<a id="equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of"></a>

$$
\|P\|_\infty\le C_\xi,\qquad
          \|h-FP\|_\infty\le C,\qquad
          \|h-FP\|_2^2\le \xi^2 e .
\tag{13.2.6}
$$

 The constant in the middle is independent of $\xi,h,e$. In addition, if $F,h$ are polynomials in $w$ of degrees at most $D_0\ge1$, one may require $P$ to be a polynomial in $w$ of degree at most $C_\xi D_0$, with bounded analytic coefficients in $z$, **using** $\sigma=\max(e,\|h\|_2^2)$ in place of $e$ in the last estimate.

Indeed the product solution $U$ for $FU=h$ satisfies $\|U\|_4\le C\|h\|_4$ by [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate) unweighted or the Riesz projection in that proof. For $M\ge2$ use $X_M(v)=|v|/M+|Fv|$. The measurable part of $U$ on $\{|U|\le M\}$ has $X_M$-supremum at most 3. On the complementary set,

$$
\int X_M(U)^2 \le
         2 M^{-2}\int_{|U|>M}|U|^2+8m_2\{|U|>M\}
                           \le C e/M^4 ,
$$

 where the integral on the left is restricted to that set. Apply the simultaneous analytic splitting of [§11.1(xxvi)](semigroup-curves-and-concentrated-measures.md#subsection-reduction-to-moving-fibers-from-the-decomposition-to-a-bounded-column) with the same $X_M$. Its constants are independent of $M$. We get an analytic $P$ with $\|P\|_\infty\le CM$, $\|FP\|_\infty\le C$, and $\|h-FP\|_2+\|P-U\|_2/M\le C\sqrt e/M^2$. In particular $\|P\|_2\le C e^{1/4}$, which alone is insufficient for the degree assertion if $e$ is small.

Here is a way to retain the better error scale in that assertion. For polynomial data in $w$ choose $P$ as above with the $L^2$ error at most $\xi\sqrt e/(4C_0)$ for a fixed absolute smooth cutoff constant $C_0$. When $\|h\|_2\le C_1\sqrt e$, the product solution also satisfies $\|U\|_2\le C\|h\|_2$ for the **same** choice of $U$. Then $\|P\|_2\le C(1+C_1)\sqrt e$. Convolve $P$ in $w$ by a smooth multiplier $T$ equal to one up to frequency $L_0\ge D_0$, zero from $2L_0$ on, with kernel $L^1$ norm at most $C_0$ and first absolute angular moment $O(1/L_0)$. Bernstein and translations in $w$ give

$$
\|F TP-T(FP)\|_j\le C(D_0/L_0)\|P\|_j,\qquad j=2,\infty .
$$

 Take $L_0\ge C_{\xi,C_1}D_0$, using $Th=h$. This proves the degree assertion in this case. For general $h$ with small $e$, replace $e$ in the degree assertion by a supplied upper bound $\sigma$ on **both** $\int|h|^2$ and $\int|h|^4$; the same argument gives error squared $\le\xi^2\sigma$ and degree $\le C_\xi D_0$. We will only use the degree assertion with this latter convention.

<a id="part-a-small-target-on-an-analytic-reference-set-and-statement"></a>

#### (ii) Reference set and statement

Let $D,R\ge1$ be integers with $R\ge D$. Let a monic polynomial in $w$ of degree $D$, with bounded analytic coefficients in $z$, have its roots in the closed disk for interior $z$ and distinct unimodular roots $\lambda_i(z)$ for a.e. boundary $z$. Take a probability $\nu$ with first marginal Haar and conditional supports among these roots. No conditions on the weights other than the following are needed. Partition the circle into $R$ equal cells $I$, and assume

<a id="equation-a-small-target-on-an-analytic-set-reference-set-and-statement"></a>

$$
\int\sum_{I:\, D\nu_z(I)>M}\nu_z(I)\,dm(z)\le\eta(M),
                    \qquad \eta(M)\longrightarrow0.
\tag{13.2.7}
$$

 The multiplier in the threshold is the number of roots $D$, **not** the possibly much larger number of cells $R$. For a measurable nonnegative $b$ continuous in $w$ we have

<a id="equation-a-small-target-on-an-analytic-set-reference-set-and-statement-2"></a>

$$
\int b\,d\nu\le \frac{M}{D}
      \int\sum_I\sup_I b(z,\cdot)\,dm(z)+\eta(M)\|b\|_\infty ,
\tag{13.2.8}
$$

 where the supremum norm may ignore a fixed null set of $z$'s.

Suppose $h$ is analytic, polynomial in $w$ with bounded analytic coefficients in $z$, and

<a id="equation-a-small-target-on-an-analytic-set-reference-set-and-statement-3"></a>

$$
\|h\|_\infty\le2,\qquad
          \int(|h|^2+|h|^4)\,dm_2\le A D/R .
\tag{13.2.9}
$$

 Assume also $F$ is polynomial in $w$. Then for any $0<\varepsilon\le1$ there is a column $G$ polynomial in $w$, with bounded analytic coefficients, such that

<a id="equation-a-small-target-on-an-analytic-set-reference-set-and-statement-4"></a>

$$
\begin{aligned}
   &\|h-FG\|_{L^2(\nu)}\le\varepsilon,\quad
    \|G\|_\infty\le C_\varepsilon,\quad
    \deg_w G\le C_\varepsilon
                  \max(R,\deg_w F,\deg_w h).
 \end{aligned}
\tag{13.2.10}
$$

 The constants here depend only on $m,\delta,A,\eta$ and the tolerance. All boundary values are defined by coefficients, on a common set of full measure in $z$. In particular $G$ belongs to the analytic $L^2$ closure for every such law by approximation of the coefficients.

<a id="part-a-small-target-on-an-analytic-the-laurent-column"></a>

#### (iii) The Laurent column

Use the proof of [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples) on the specified monic polynomial. The only role of analytic moments in that proof before [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples) was to **produce** such a polynomial. After this the counting measure on all ordered distinct tuples over $dm(z)$ is used. Each tuple row is a tensor product of the parent values on a sheet of the analytic cover in the disk, with norm between $\delta^k$ and one for tuples of length $k$. The Green estimate summed over the sheets and the bilinear Hahn-Banach construction give columns $g_I$ of norm $\le C^k$ with the inverse identity and analytic sums of moments [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples). The discriminant is not identically zero by the boundary assumption. A law concentrated on just some roots causes no change of the counting measure in this step.

Apply the blending formula [(11.1.7)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-all-tuple-sizes) with its auxiliary scale $d$ replaced by $l=qR$, for an integer $q\ge3$, and $D$ roots. For precision set

$$
u_i=l(1-\lambda_i v),\quad
  b_i(s)=1-\frac1{u_i+1/(1-s)},\quad l_i=b_i(s)-b_i(0).
$$

 For each ordered tuple the polynomial $U_I(w)$ defined by expanding $1-(\bigotimes_{i\in I}[F(z,\lambda_i)-F(z,w)])g_I$ and factoring one copy of $F(z,w)$ has norm $\le C_0^{|I|}$ and degree at most $(|I|-1)\deg_w F$ in the free variable. Use

$$
{\cal Q}=\sum_{k=1}^D \frac1{k!}
                 \sum_{|I|=k} U_I(w)
                         \prod_{i\in I}l_i\prod_{j\notin I} b_j(0)
$$

 with the last product over the complementary indices. As in the cited proof the norm is at most one for $|s|\le c_0,\ |v|\le1+1/(4l)$, with $c_0>0$ independent of $l,D$, and the coefficients in $v,s$ are analytic in $z$. Indeed the complementary symmetric sums are polynomials in the full symmetric functions and the selected roots. At $w=\lambda_i,\ v=1/w$, the product $F{\cal Q}$ agrees with $\prod_j b_j(s)$ as a Taylor series in $s$.

Retain coefficients up to order $J(q)$ and substitute $s=1-1/q$, with $q(1-1/q)^{J(q)+1}\le1/q$. The pairing tail at the specified points is at most $1/q$ since the product is bounded by one in the unit $s$-disk. Each $l_i$ vanishes at $s=0$, so **only tuples of length at most $J(q)$** remain, even for very large $D$. Convolve in $v$ with a squared Fejér kernel of degree $L\le C_q R$ to make a uniform error $\le1/q$, using the Cauchy estimate from the enlarged disk. Substitution $v=1/w$ gives $Q_*$ of norm at most $C_q$, powers of $w$ between $-L$ and $J(q)\deg_w F$, and at the roots

<a id="equation-a-small-target-on-an-analytic-set-the-laurent-column"></a>

$$
|1-FQ_*|\le b+2/q,\qquad
 b=\left|1-\prod_{j=1}^D
       \left(1-\frac1{q+l(1-\lambda_j/w)}\right)\right|.
\tag{13.2.11}
$$

 The product is contractive as a function of $1/w$ in the disk, and has constant term $(1-1/(q+l))^D$. Thus $\int b^2\,dm_w\le2D/(q+l)$. Each factor has integral of the absolute angular derivative at most $1/(2q)$ by the Poisson integral of its squared denominator. Consequently

<a id="equation-a-small-target-on-an-analytic-set-the-laurent-column-2"></a>

$$
\frac1D\sum_I\sup_I b^2
            \le \frac RD\int b^2\,dm_w+
                      \frac{2\pi}D\int|\partial_\theta b^2|\,dm_w
            \le C/q .
\tag{13.2.12}
$$

 Here and below harmless constants reflect the use of normalized Haar measure. Keep the additive constant $2/q$ **outside** this sampling estimate, since $R/D$ need not be bounded.

<a id="part-a-small-target-on-an-analytic-correction-and-choice-of-parameters"></a>

#### (iv) Correction and choice of parameters

Take $P$ from [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) with the degree convention using $\sigma=A D/R$. Write $H=h-FP$. With a smooth cutoff $T_L$ equal to one on $[-L,L]$ and supported in $[-2L,2L]$, form

$$
J_*=T_L(H Q_*),\qquad G=P+H Q_*-J_* .
$$

 All negative powers cancel. Thus $G$ is a polynomial of the stated type and degree, and $h-FG=H(1-FQ_*)+FJ_*$. One has $\|J_*\|_\infty\le C_q$ and, by integrating the derivative of $|J_*|^2$ and using Bernstein in $L^2$,

$$
\frac1D\int\sum_I\sup_I |J_*|^2\,dm(z)
      \le C\frac{R+L}{D}\|J_*\|_2^2
      \le C_q\frac RD\|H\|_2^2\le C_q A\xi^2.
$$

 Combining [(13.2.8)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement-2), [(13.2.11)](#equation-a-small-target-on-an-analytic-set-the-laurent-column), [(13.2.12)](#equation-a-small-target-on-an-analytic-set-the-laurent-column-2) gives

<a id="equation-a-small-target-on-an-analytic-set-correction-and-choice-of-parameters"></a>

$$
\|h-FG\|_{L^2(\nu)}^2
     \le C(M/q+\eta(M)+q^{-2})+
                 C_q(M'A\xi^2+\eta(M')).
\tag{13.2.13}
$$

 Choose $M$, then $q$, then $M'$, then $\xi$. All constants are independent of $R,D$ and of the placement of the roots. This proves [(13.2.10)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement-4). The two occurrences of $R/D$ have been paid for by the target size and the use of $qR$ in the product. The hypotheses in [(13.2.9)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement-3) cannot be discarded by just using the displayed proof.

<a id="proposition-passing-from-a-narrow-neighborhood-to-a-smaller-target"></a>

### Proposition 13.2.3. Passing from a narrow neighborhood to a smaller target

References are [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of)–[(13.2.13)](#equation-a-small-target-on-an-analytic-set-correction-and-choice-of-parameters) and [§11.1(xxvi)](semigroup-curves-and-concentrated-measures.md#subsection-reduction-to-moving-fibers-from-the-decomposition-to-a-bounded-column). All laws here have first marginal Haar. They need not be in $\mathcal P_z$ unless this is specified separately.

<a id="part-passing-from-a-narrow-neighborhood-to-a-statement-that-can-be-iterated"></a>

#### (i) A statement that can be iterated

Let a family consist of pairs $(\nu,\alpha)$, with $0<\alpha\le1$. Say the family satisfies the following estimate for all fixed $m,\delta,A$ and $\varepsilon>0$. For every bidisk algebra row $F$ with $\delta\le|F|\le1$ on the closed bidisk, and every target $h$ polynomial in $w$ with bounded analytic coefficients in $z$, assume

$$
\|h\|_\infty\le2,\qquad e(h):=
            \int(|h|^2+|h|^4)\,dm_2\le A\alpha.
$$

 There is an analytic $L^2(\nu)$ column $G$ with

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated"></a>

$$
\|G\|_{L^2(\nu)}\le C_\varepsilon,\qquad
                     \|h-FG\|_{L^2(\nu)}\le\varepsilon .
\tag{13.2.14}
$$

 Here analytic means in the closure of the bidisk algebra. The constants in [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) are uniform over the family, rows and targets, with the fixed parameters above. There is no limit on the target degree. In particular $\alpha=1,\ A=2$ allows $h=1$. In the proof each target used as a multiplier has boundary values in $w$ defined by its polynomial on a common full set of $z$'s. Such bounded multipliers preserve the analytic closure: first apply them to algebra functions and approximate each coefficient, then use boundedness.

For each member $(\nu,\alpha)$ suppose there are integers $1\le D\le R\le T$ with

$$
\alpha\le C_0 D/R
$$

 and an auxiliary conditional atom law $\lambda$ on the $D$ roots of a monic analytic polynomial as in [Proposition 13.2.3(ii)](#part-passing-from-a-narrow-neighborhood-to-a-bounded-degree-approximation-before-the-transfer) of [(13.2.7)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement). Its masses need only satisfy [(13.2.7)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement) with $R$ cells and a common function $\eta$. Suppose one can couple $(z,w)$ of law $\nu$ with $(z,v)$ of law $\lambda$ using the same $z$, so that

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-2"></a>

$$
\Pr\{T\,{\rm dist}_{\mathbb T}(w,v)>B\}
                   \le \tau(B),\qquad \tau(B)\longrightarrow0 .
\tag{13.2.15}
$$

 Distance is shortest angular distance in radians. Then

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-3"></a>

$$
\boxed{\quad
      \text{(13.2.14) for the family }(\nu,D/T)
        \ \Longrightarrow\ \text{(13.2.14) for }(\nu,\alpha).
            \quad}
\tag{13.2.16}
$$

 Uniformity may depend on $\eta,\tau,C_0$. No uniformity in the number of uses of [(13.2.16)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-3) is asserted.

<a id="part-passing-from-a-narrow-neighborhood-to-a-bounded-degree-approximation-before-the-transfer"></a>

#### (ii) A bounded degree approximation before the transfer

For $n\ge1$, let $T_n$ denote a fixed smooth cutoff in $w$, equal to one at indices from 0 to $n$, zero at and above $2n$, of bounded convolution norm as in [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of). Put $F_n=T_nF,\ h_n=T_nh$. The differences are divisible by $w^n$, with uniformly bounded quotients on the boundary and hence inside. In particular

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the"></a>

$$
\mathcal F_n=(F_n,w^n)
   \quad\text{has a closed-bidisk lower bound }c_\delta>0
              \text{ and upper bound }C .
\tag{13.2.17}
$$

 For $|w|^n$ small use the estimate $|F-F_n|\le C|w|^n$ and the parent gap, elsewhere use the last component. Also $e(h_n)\le C e(h)$, by the ordinary $L^2,L^4$ convolution bounds.

Assume $n\ge R$. Apply [(13.2.10)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement-4) after fixed rescalings of the row and target, with tolerance small enough in terms of the prescribed $\varepsilon$. Its hypothesis follows from $e(h_n)\le C A C_0D/R$. We obtain $U,V$ polynomial in $w$ with bounded analytic coefficients in $z$ and

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2"></a>

$$
\begin{aligned}
    E &= h_n-F_n U-w^n V,\qquad \|E\|_{L^2(\lambda)}
                                                   \le\varepsilon/4,\\
    \|U\|_\infty+\|V\|_\infty+\|E\|_\infty&\le K,\qquad
                        \deg_w E\le K n.
 \end{aligned}
\tag{13.2.18}
$$

 The number $K\ge1$ is independent of $n,T,R,D$. Write

$$
h-FU=E+w^n b,\qquad
            b=V+(h-h_n)/w^n+(F_n-F)U/w^n .
$$

 The bounded multiplier $b$ on the analytic closure has norm at most $K_1=C(1+K)$ by the same divisibilities. For the term involving $F_n-F$ use the algebra quotient times the bounded polynomial $U$. Thus it remains to divide a single power, up to accuracy depending on $K_1,\varepsilon$.

<a id="part-passing-from-a-narrow-neighborhood-to-a-polynomial-small-in-product-measure"></a>

#### (iii) A polynomial small in product measure

Write the $D$ roots of the auxiliary polynomial at a good $z$ as $\lambda_i$. For any $J\ge1$ use the function of the independent disk variable $x$

$$
B_J(z,x)=\prod_{i=1}^D
           \frac{J(1-\lambda_i x)}{1+J(1-\lambda_i x)} .
$$

 It is bounded by one in the disk and its Taylor coefficients in $x$ are bounded analytic in $z$, by symmetry and the interior root bound. On $|w|=1$,

$$
|B_J(z,\bar w)|\le J\,{\rm dist}_{\mathbb T}(w,\lambda_i)
                       \quad\text{for every }i,\qquad
   \int |1-B_J(z,\bar w)|^2\,dm_w
       \le 2\big(1-(J/(J+1))^D\big)\le 2D/J .
$$

 Convolve $1-B_J(z,\bar w)$ with a nonnegative normalized squared Fejér kernel of degree at most $n$ and first absolute angular moment at most $C/n$. Call the result $A_n$. This can be done also for small $n$ by increasing the absolute constant. Now

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-polynomial-small-in-product-measure"></a>

$$
H=w^n A_n,\qquad \deg_w H\le n,\quad
    \|H\|_\infty\le2,\quad e(H)\le10D/J,\quad
   |w^n-H|\le J\big({\rm dist}_{\mathbb T}(w,v)+C/n\big)
\tag{13.2.19}
$$

 whenever $v$ is one of the roots at $z$. Indeed $A_n$ has frequencies from $-n$ to zero, and the last bound uses the positive kernel and just the factor for $v$. Thus $H$ is an allowed analytic target. No lower bound on the separation of the roots is required.

<a id="part-passing-from-a-narrow-neighborhood-to-order-of-choices"></a>

#### (iv) Order of choices

Take $\varepsilon\le1$. First determine $K,K_1$ in [(13.2.18)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2) and set $\gamma=\varepsilon/(8K_1)$. Choose $B\ge1$ so large that $2K\sqrt{\tau(B)}\le \varepsilon/8$ and $3\sqrt{\tau(B)}\le\gamma$. Choose $0<c\le1/2$ small enough that $K^2 c B\le\varepsilon/8$. Set $n=\lfloor cT\rfloor$. If $n\ge R$, Bernstein, [(13.2.15)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-2) and [(13.2.18)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2) yield

$$
\|E\|_{L^2(\nu)}
                  \le\varepsilon/4+K^2 nB/T+2K\sqrt{\tau(B)}
                  \le\varepsilon/2.
$$

 Choose $0<c'\le1$ so that $c'(cB+C)\le\gamma$, using the constant in [(13.2.19)](#equation-passing-from-a-narrow-neighborhood-to-a-a-polynomial-small-in-product-measure), and put $J=c'n$ if this is at least one. Then [(13.2.19)](#equation-passing-from-a-narrow-neighborhood-to-a-a-polynomial-small-in-product-measure) gives $\|w^n-H\|_{L^2(\nu)}\le 2\gamma$, since on the exceptional set the difference is at most 3. Also $e(H)\le20D/(c'cT)$, since $n\ge cT/2$. Use [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) at $\alpha'=D/T$ for this fixed larger energy coefficient and tolerance $\gamma$ to find $Y$ with $\|w^n-FY\|_{L^2(\nu)}\le3\gamma$. Then $U+bY$ has bounded norm in the analytic closure and error at most $\varepsilon/2+3K_1\gamma<\varepsilon$.

If $n<R$ or $c'n<1$, then $T/R$ is bounded by a constant depending only on the choices $c,c'$. Hence $\alpha\le C_0(T/R)D/T$, and [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) for the smaller parameter applies directly to the original target with a fixed larger energy coefficient. This completes [(13.2.16)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-3). In particular the choices of $n/T$ and $J/n$ never have to be made before the constants in the low-degree estimate are known.

<a id="part-passing-from-a-narrow-neighborhood-to-two-ways-to-finish-the-iteration"></a>

#### (v) Two ways to finish the iteration

<a id="part-passing-from-a-narrow-neighborhood-to-a-density-with-a-uniform-tail-at-its-own-scale"></a>

#### (vi) A density with a uniform tail at its own scale

If $\nu=\rho\,dm_2$ and

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail"></a>

$$
\sup\int_{\{\alpha\rho>M\}} \rho\,dm_2
                          \longrightarrow 0\quad(M\to\infty),
\tag{13.2.20}
$$

 then [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) holds. Apply [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) with $e\le A\alpha$. The integral of the squared error against $\nu$ is at most $M A\xi^2$ on the good set and at most a fixed constant times the displayed tail on the bad set. First choose $M$, then $\xi$. The bounded analytic column is in the analytic closure by radial convergence and dominated convergence under this absolutely continuous law.

<a id="part-passing-from-a-narrow-neighborhood-to-a-law-on-the-semigroup-curve"></a>

#### (vii) A law on the semigroup curve

For $(z,w)=(x^N,x^{N+1})$, $N\ge2$, put $p_I(z)=\nu_z(I)$ on the $N$ equal cells, and assume

<a id="equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve"></a>

$$
\sup \int\sum_{I:\,\alpha N p_I>M}p_I\,dm(z)
                         \longrightarrow0\quad(M\to\infty).
\tag{13.2.21}
$$

 Use a fixed-frequency correction. Take $P$ from [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) for the **original** $F,h$, with no degree bound, and a smooth cutoff $T_N$ as above. Let $E=T_N(h-FP)$, $U=T_N P$. Then exactly

$$
h-FU=E+w^N b,\qquad \|b\|_\infty\le C_\xi .
$$

 Both $E,U$ are polynomials in $w$ of degree at most $2N$ with bounded analytic coefficients of $z$. The quotient $b$ is a bounded multiplier on the analytic closure. To see this, split $h,F$ at $2N$, taking their finite Taylor polynomials, which for fixed $N$ have bounded coefficients. The remaining tails divided by $w^N$ are products of powers of $w$ with a polynomial in $w$ for $h$, and with an algebra function for $F$; the polynomial part of the numerator has zero Taylor terms below $N$. The stated bound follows directly from the boundary identity. Bernstein gives

$$
N^{-1}\int\sum_I\sup_I |E|^2\,dm(z)
                         \le C\|E\|_2^2\le C A\xi^2\alpha ,
                     \qquad \|E\|_\infty\le C.
$$

 Use [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) as in [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail), bounding the small part by $CM A\xi^2$. On the curve $w^N=x^{N(N+1)}$, above the conductor $N(N-1)$. A disk algebra inverse of $F(x^N,x^{N+1})$ of cost $C_{m,\delta}$, multiplied by $w^N$, belongs to the semigroup algebra and divides this power. Add its product with $b$ to $U$. This proves [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) by correcting the high part exactly, with no use of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible).

<a id="part-passing-from-a-narrow-neighborhood-to-scope"></a>

#### (viii) Scope

Take any fixed finite number of links with parameters $\alpha_0=1,\ \alpha_{j+1}=D_j/T_j,\ \alpha_j\le C_0D_j/R_j$ satisfying [(13.2.7)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement), [(13.2.15)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-2). The reference laws at all levels are coupled to the original $\nu$; they need not be nested or have compatible analytic labels. If [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail) or [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) holds at the last parameter, iteration gives [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) at target 1 with a single budget depending on the fixed parameters and tail moduli, independent of all the degrees, locations, row, individual weights and semigroup order. Algebra approximation with one unit of norm slack gives the assertion for $b_K$. For [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) restrict this final approximation to the curve. The row gap was always imposed on the original bidisk, with [(13.2.17)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the) supplying its own lower bound.

No estimate here is uniform in the number of levels. Existence of such a family of links with bounded length and fixed tail moduli for every [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) law remains unproved.

<a id="proposition-terminal-estimates-and-curved-laws-with-a-fixed-number-of"></a>

### Proposition 13.2.4. Terminal estimates and curved laws with a fixed number of clustering steps

We use the preceding [Proposition 13.2.3](#proposition-passing-from-a-narrow-neighborhood-to-a-smaller-target) and its notation. The scales are integers. The following bounds make the final hypothesis checkable without knowing the density of the entire law explicitly.

<a id="part-terminal-estimates-and-curved-laws-with-removing-exceptional-mass"></a>

#### (i) Removing exceptional mass

At the last link let $D\le R\le T$ be as in [(13.2.15)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-2). In the coupling discard the pairs for which $T\,{\rm dist}(w,v)>B$ and those for which the $R$-cell of $v$ has reference mass greater than $M/D$. The removed mass is at most $b=\tau(B)+\eta(M)$. On a semigroup curve with $N$ cells, each $w$-cell is now reached from at most $C(1+R/N+BR/T)$ reference cells. Thus the retained conditional mass $p_I^g$ on the cell satisfies

<a id="equation-terminal-estimates-and-curved-laws-with-a-removing-exceptional-mass"></a>

$$
(D/T) N p_I^g\le C M(1+B)(1+N/T).
\tag{13.2.22}
$$

 If $N/T$ is bounded, [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) follows. Indeed on every cell where the original scaled mass exceeds twice the right side, at least half the mass was discarded. The integral of the original masses over those cells is at most $2b$. First choose $B,M$ for any prescribed small loss. No absolute continuity condition on the coupling is needed in this case.

For [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail), suppose instead the transition to $w$, given $z,v$, has density $k(z,v,w)$ relative to Haar, with

<a id="equation-terminal-estimates-and-curved-laws-with-a-removing-exceptional-mass-2"></a>

$$
\sup\Pr\{k/T>Q\}\longrightarrow0.
\tag{13.2.23}
$$

 Here the probability uses the coupling. Remove this exceptional part too. For any $w$, at most $C(1+BR/T)$ reference cells can contribute. The retained density is at most $C(1+B) M Q T/D$. Apply the same doubling argument pointwise. This proves [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail) for $\alpha=D/T$. The argument also proves [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) for arbitrary $N\ge T$ with [(13.2.23)](#equation-terminal-estimates-and-curved-laws-with-a-removing-exceptional-mass-2) relative to the uniform $N$-point fiber, since there is one point per half-open $N$-cell. In all these assertions one may remove an additional part of mass tending uniformly to zero as the thresholds increase.

<a id="part-terminal-estimates-and-curved-laws-with-a-family-of-examples-for"></a>

#### (ii) A family of examples for [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies)

For construction only, use angular distance in turns. Fix the number $s+1\ge1$ of links, integers $D_0\ge2,\ b_1,\ldots,b_s\ge2$, and define

<a id="equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for"></a>

$$
R_0=D_0,\qquad T_j\ge8R_j,\quad
       D_{j+1}=b_{j+1}D_j,\quad R_{j+1}=b_{j+1}T_j .
\tag{13.2.24}
$$

 The last two assignments apply when $j<s$. Start at the $D_0$ equally spaced directions on the circle. Replace each direction at level $j$ by the $b_{j+1}$ midpoints of equal subintervals of the arc of length $1/T_j$ centered there. Each level has spacing at least $1/R_j$. Indeed within a cluster this holds by construction, and distinct clusters have gap at least $1/R_j-1/T_j$ when passing from level $j$ to $j+1$. Any descendant lies at distance at most $1/T_j$ from its ancestor by the geometric sum.

Use any initial masses $p_i$ of sum one with a common uniform tail for $D_0p_i$ in the law $p_i$, and split each mass equally among its children at each step. At each level $j$, take the reference roots to be $z$ times the directions there, with the specified descendant masses. These are roots of a monic polynomial with analytic coefficients and have the required disk bound. The scaled atom masses $D_j p_{j,i}$ have exactly the original distribution in the reference law. The spacing gives [(13.2.7)](#equation-a-small-target-on-an-analytic-set-reference-set-and-statement) for all levels, and $\alpha_j=D_j/R_j$ agrees with the input of [(13.2.16)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-3).

Put $T=T_s$, let $\omega_i$ denote the final directions, and write $K_T(t)=T^{-1}|1+t+\cdots+t^{T-1}|^2$ on the circle. Set

<a id="equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for-2"></a>

$$
\rho(z,w)=T^{-1}+(1-T^{-1})\sum_{i=1}^{D_s}
          p_{s,i}\,K_T(\overline{\omega_i}\bar z w).
\tag{13.2.25}
$$

 Both $\rho\,dm_2$ and $\rho\,d\tau_N$ for every $N\ge T$ are probability laws in $\mathcal P_z$. This follows by the frequencies of the ratio and [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). Given $z$, choose a final direction by its mass and draw $w$ from the corresponding shifted Fejér kernel with the same uniform admixture. This is a normalized kernel also on the rotated $N$-point grid since $T-1<N$. Its density relative to Haar or uniform grid is at most $T+1$, and the fraction farther than $B/T$ from the chosen root is at most $C/B$, for $B\ge1$. Indeed a band of width $1/T$ contains at most $1+N/T$ points and $K_T(e^{2\pi i x})\le C T/(1+T^2{\rm dist}(x,\mathbb Z)^2)$. The uniform component costs at most $1/T$ if $B<T/2$ and nothing otherwise. Couple to each ancestor by the same choice of final direction. This proves [(13.2.15)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-2) at every level, and [(13.2.23)](#equation-terminal-estimates-and-curved-laws-with-a-removing-exceptional-mass-2) at the last. The transfer lemma gives **one budget** for [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) for every fixed tolerance, row length, bidisk gap, initial tail modulus and $s$, independent of all the integer parameters, the admissible masses and the parent row.

For $T_s/D_s\to\infty$, the normalized mass in [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) over the cells with $N p_I>M$ tends to one for every fixed $M$. In fact the union of the $B/T_s$ neighborhoods of the final directions has uniform grid proportion at most $C(1+B)D_s/T_s$ after rotation, and carries mass at least $1-C/B$. Its points with density at most $M$ carry at most $CM(1+B)D_s/T_s$. First let $T_s/D_s\to\infty$, then $B\to\infty$. By choosing $N$ sufficiently large at each stage, [(13.2.25)](#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for-2) also fits any prescribed divergent envelope $L(N)$ of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice), since $1/T\le\rho\le T+1$.

<a id="part-terminal-estimates-and-curved-laws-with-an-initial-mass-distribution-without-a-power-bound"></a>

#### (iii) An initial mass distribution without a power bound

Take $D=D_0\to\infty$ and $p_i$ proportional to $1/(i\log^2(eD/i))$ for $1\le i\le D$. The normalizing sums are bounded above and below by positive absolute constants. To see this, separate indices with $2^{-k-1}<i/D\le2^{-k}$. Their total unnormalized mass is at most $C/(1+k)^2$ per block, and the first block gives a uniform lower bound. On the first $K$ blocks $Dp_i\le C2^K$, so the required tail is uniform. On the other hand $\sum_i p_i(Dp_i)^{a-1}\to\infty$ for every $a>1$, already from $i=1$. This concerns the specified reference with equal counting weights. It does not exclude a different representation.

The proof keeps the number of links fixed. The step constants from [(13.2.18)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2) recur before the next tolerance is determined, so no assertion about arbitrarily long sequences of links follows.

<a id="part-terminal-estimates-and-curved-laws-with-a-numerical-normalization-check"></a>

#### (iv) A numerical normalization check

For $D_0=4,\ b_1=b_2=2$, the weights in [Proposition 13.2.4(iii)](#part-terminal-estimates-and-curved-laws-with-an-initial-mass-distribution-without-a-power-bound), initial directions $i/4$, $T_j=rR_j$, and the grid of turns $(i+0.317)/(2T+1)$, direct summation gives the following checks. Here the tail is at ordinary density 10 and the maximum uses density multiplied by $16/T$.

<a id="table-mass-and-peak-size-for-clustered-weights"></a>

**Table 13.2.2.** Mass and peak size for clustered weights

| $r$ | $N$ | mass | tail | scaled maximum |
| --- | --- | --- | --- | --- |
| 8 | 16385 | 1.0000000 | 0.9492907 | 1.1538147 |
| 12 | 55297 | 1.0000000 | 0.9747809 | 1.1519610 |
| 16 | 131073 | 1.0000000 | 0.9849295 | 1.1510617 |
| 24 | 442369 | 1.0000000 | 0.9924272 | 1.1501869 |
| 32 | 1048577 | 1.0000000 | 0.9951488 | 1.1497602 |

The checks concern the weights. The approximation estimates come from the proofs above.

<a id="proposition-a-high-power-approximated-at-its-local-mass-scale-by"></a>

### Proposition 13.2.5. A high power approximated at its local mass scale by analytic polynomials

Write $\mathcal P_z$ for the probabilities on the distinguished boundary annihilating $z\mathcal A$, with $\mathcal A=A(\mathbb D^2)$. They have first marginal $m$, normalized Haar, and analytic conditional moments $a_j(z)=\int w^j\,d\nu_z(w)$, $j\ge0$. Let $p_n(z,w)$ be the conditional mass of the half-open cell containing $w$ in a grid of $n$ equal arcs. The origin of the grid can vary measurably with $z$.

<a id="part-a-high-power-approximated-at-its-the-cutoff"></a>

#### (i) The cutoff

For every $n\ge1,\ M>0$, there is a polynomial $h$ in $w$, degree $\le n$, with bounded analytic coefficients of $z$, such that

<a id="equation-a-high-power-approximated-at-its-local-the-cutoff"></a>

$$
\begin{aligned}
 \|h\|_\infty&\le1,\qquad
    \int |h(z,w)|^2dm(w)\le(1+M)^{-1}\quad\text{a.e. }z,\\
 |w^n-h(z,w)|^2&\le
             \frac{CM}{M+n p_n(z,w)}\quad\text{for all }w
                   \text{ on each good fiber}.
 \end{aligned}
\tag{13.2.26}
$$

 This conclusion needs neither an upper tail bound nor any choice of roots. In the last inequality one can use instead the mass of the whole arc of radius $2\pi/n$ around $w$.

In an independent disk variable $v$, use

$$
H(z,v)=1+2\sum_{k\ge1}a_k(z)v^k,\qquad
        B=H/(H+M),\qquad C_0=M/(H+M).
$$

 On boundary $z$ the real part of $H$ is the Poisson integral of the reflected fiber measure. Inside use Poisson integration in $z$. In particular $B,C_0$ are bounded analytic, $|B|^2\le\Re B$, $|C_0|^2\le\Re C_0$. At $v=0$, $B=1/(1+M)$. Take $A$ to be the Fejér mean of order $n$ (degree $n-1$) of $B(z,\bar w)$ in $w$ and put $h=w^n A$. This proves the degree, analyticity and the first two bounds of [(13.2.26)](#equation-a-high-power-approximated-at-its-local-the-cutoff). The Fejér kernel is at most an absolute constant times $P_{1-1/n}$, by its two elementary bounds $n$ and $C/(n t^2)$ at angle $t\in[-\pi,\pi]$. Hence

$$
|1-A(z,w)|^2\le C\,\Re C_0(z,(1-1/n)\bar w)
      \le \frac{CM}{M+\Re H(z,(1-1/n)\bar w)}.
$$

 The Poisson kernel on the displayed arc is at least $cn$. The proof uses ordinary Haar boundary values of $B,C_0$ only inside the convolution. It does not substitute those boundary values on a possibly singular fiber.

<a id="part-a-high-power-approximated-at-its-an-implication-for-a-weight-family"></a>

#### (ii) An implication for a weight family

Use the estimate [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated). Let $(\nu,\alpha)$ have it, with $\nu\in\mathcal P_z$, and let $n$ be a positive integer attached to each pair. Suppose

<a id="equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family"></a>

$$
\lim_{c\downarrow0}\sup
          \Pr_\nu\{\alpha n p_n<c\}=0 .
\tag{13.2.27}
$$

 Then for every $\varepsilon>0$ and the rows of [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated), there is a common budget for

<a id="equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family-2"></a>

$$
\|w^n-FY\|_{L^2(\nu)}\le\varepsilon .
\tag{13.2.28}
$$

 Indeed use [(13.2.26)](#equation-a-high-power-approximated-at-its-local-the-cutoff) with $M=\beta/\alpha$. Its error squared in the given law is at most $C(\Pr\{\alpha n p_n<c\}+ \beta/c)$, while the total second plus fourth product moment is at most $2\alpha/\beta$. Choose $c$, then $\beta$, then invoke [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated). The same proof works on a sequence with a limit superior in [(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family), ignoring finitely many terms at each tolerance. For the discarded pairs [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) applies directly to the powers, by increasing the energy coefficient using the minimum of their finitely many positive parameters.

In particular under [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail) or [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) with parameter $\alpha$, [(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family) suffices for [(13.2.28)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family-2) with no prescribed root sets. The latter holds e.g. when all but a uniformly small part of each law (in integrated mass) fits in $C_\eta\alpha n$ cells per fiber. Indeed within those cells the mass with $\alpha n p_n<c$ is at most $C_\eta c$ after integration, and one lets $\eta$ decrease. An integrated bound on the number of cells suffices as well. The same applies to centers with uniformly tight angular errors at scale $n$.

For a semigroup test [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), this uses the analytic moments of the curve measure itself. On that curve one obtains a column in the semigroup algebra by approximation with slack. The high-power statement concerns $w^n$, not the constant one. Removing that power for free would incorrectly drop the low degrees of the problem.

<a id="part-a-high-power-approximated-at-its-pointwise-obstruction-from-a-singular-test"></a>

#### (iii) Pointwise obstruction from a singular test

Here is a useful quantitative version when the tail at the last scale is given. For $\nu$ and $F$ obeying [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail) or [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) uniformly with parameter $\alpha$, let $x$ be a unit vector of its analytic $L^2$ space, and $\|M_F^*x\|\to0$ over a sequence. For arbitrary analytic multipliers $b$ of norm at most one,

<a id="equation-a-high-power-approximated-at-its-local-pointwise-obstruction-from-a-singular-test"></a>

$$
\limsup\left|\langle w^n b,x\rangle_\nu\right|
  \le C\lim_{c\downarrow0}\limsup
       \Pr_\nu\{\alpha n p_n<c\}^{1/2}.
\tag{13.2.29}
$$

 To see this, approximate the cutoff with fixed $\beta,c>0$ as above, multiply the approximating column by $b$, and take the limit along the sequence before removing the error, $\beta$, and finally $c$. One may take the supremum over $b$ before the upper limit. In particular, a fixed positive pairing with this power and a bounded multiplier forces a positive fraction of the law to have arbitrarily low scaled cell mass along subsequences. The conditional law hypothesis is on the actual measuring probability, not on a different law with the same support.

<a id="proposition-recovering-separated-clusters-from-analytic-moments"></a>

### Proposition 13.2.6. Recovering separated clusters from analytic moments

Let $\nu\in\mathcal P_z$ as in [Proposition 13.2.5](#proposition-a-high-power-approximated-at-its-local-mass-scale-by). For integers $1\le D\le R\le T$, put $x=T/R$. Assume that on almost every fiber there is a decomposition

<a id="equation-recovering-separated-clusters-from-analytic-moments"></a>

$$
\nu_z=D^{-1}\sum_{i=1}^D \mu_{z,i},\qquad
 \omega_i=\frac{\int w\,d\mu_{z,i}}{|\int w\,d\mu_{z,i}|},
 \quad {\rm dist}(\omega_i,\omega_j)\ge c/R\quad(i\ne j),
 \quad
 \int {\rm dist}(w,\omega_i)^{1+\beta}d\mu_{z,i}
                 \le C_0 T^{-1-\beta}.
\tag{13.2.30}
$$

 Each $\mu_{z,i}$ is a probability, $0<\beta\le1$, $c>0$, and distance means angle in radians. The decomposition can be measurable with no analytic labels. One may start with other centers if $x$ is large, since moving them to the normalized means costs $O(1/T)$ by [(13.2.30)](#equation-recovering-separated-clusters-from-analytic-moments) and Hölder. No lower bound on how much of the whole circle is occupied is needed.

<a id="part-recovering-separated-clusters-from-analytic-moments-conclusion"></a>

#### (i) Conclusion

Uniformly for all sufficiently large $x$ there is a monic polynomial of degree $L$ in $w$ with bounded analytic coefficients of $z$. It has nonzero discriminant as an analytic function, and all its roots are in the closed disk, including for interior $z$. Almost everywhere on the boundary, label the roots so that

<a id="equation-recovering-separated-clusters-from-analytic-moments-conclusion"></a>

$$
\begin{aligned}
  L&=\left\lceil 64 R\log x/\log\log x\right\rceil,\qquad
        s=(\beta/256)\log\log x,\\
  |\lambda_i-\omega_i|&\le C/(R x^{1+\beta/3})\quad(1\le i\le D),
         \qquad |\lambda_i|\le e^{-s/R}\quad(D<i\le L),\\
  \sup_{|v|=1}\sum_{i=1}^L
     \frac{1-\rho^2|\lambda_i|^2}{|1-\rho\lambda_i v|^2}
           &\le L+C R,\qquad \rho=e^{-2/R}.
 \end{aligned}
\tag{13.2.31}
$$

 Constants and the threshold for $x$ may depend on $c,C_0,\beta$ only. This precision is $o(1/T)$. The extra roots need not correspond to any cluster. A later step uses their radial bound and the last inequality together. The construction and the proof are given below.

<a id="part-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor"></a>

#### (ii) A localized entire factor

Take a fixed smooth function $\chi$ equal to one on $[0,1]$ and zero on $[2,\infty)$. Define

<a id="equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor"></a>

$$
b_R(t)=(1-t)\exp\Big(\sum_{k\ge1}\chi(k/R)t^k/k\Big),\quad
 B(v)=\prod_i b_R(\omega_i v),\qquad
 A(v)=\exp\left(D\int\log b_R(wv)d\nu_z(w)\right) .
\tag{13.2.32}
$$

 In $A$ take the analytic logarithm zero at 0 for $|v|<1$. The coefficients of $A$ are bounded analytic functions of $z$, since each uses finitely many analytic moments. The function $B$, used only for estimates, is entire in $v$ on each boundary fiber. Its only zeros are $\bar\omega_i$, all simple. For $r=e^{-1/R}$ and $|t|\le\pi$, the logarithm $u(t)=\log b_R(r e^{it})$ satisfies for $j=0,1,2$,

<a id="equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-2"></a>

$$
|u^{(j)}(t)|\le C_a R^j (1+R|t|)^{-a}
\tag{13.2.33}
$$

 for every fixed positive integer $a$. In fact $u=-\sum_{k\ge1}(1-\chi(k/R))r^k e^{ikt}/k$. After differentiating, the coefficients are $R^{j-1}$ times a fixed smooth function of $k/R$, zero near zero and rapidly decreasing. Their absolute sum is $O(R^j)$ and the absolute sum of their $a$-th differences is $O_a(R^{j-a})$, by integrating derivatives over unit steps. Multiplication by $(1-e^{it})^a$ proves [(13.2.33)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-2). Separation now gives

<a id="equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-3"></a>

$$
C^{-1}\le |B(v)|\le C\qquad(|v|\le r)
\tag{13.2.34}
$$

 using the maximum principle also on $1/B$.

On $|v|=r$ the logarithms in [(13.2.32)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor), summed using their specified branches, differ by at most $C x^{-1-\beta}$. Here are details. For one center put $t=\arg(\omega_i v)$ in $[-\pi,\pi]$, $d_i=1+R|t|$, and $y=\arg(w/\omega_i)$ in the same range. Its mean obeys $|\int y|\le C\int |y|^{1+\beta}$, since $\int\sin y=0$ by normalization of the mean. On $|y|\le d_i/(4R)$, Taylor's formula and [(13.2.33)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-2) bound

$$
|u(t+y)-u(t)-yu'(t)|
       \le C_a R^2 y^2 d_i^{-a}
       \le C_a (R|y|)^{1+\beta} d_i^{1-\beta-a}.
$$

 The estimates are circular if an angle crosses the cut. On the complement use boundedness of $u$, Markov's inequality and [(13.2.33)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-2) for the linear term. Its integrated remainder is bounded by $C x^{-1-\beta}d_i^{-1-\beta}$ if $a\ge3$. The same bound holds for the other part and for the integrated linear term. Since $\sum_i d_i^{-1-\beta}\le C_{c,\beta}$, we have

<a id="equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-4"></a>

$$
\sup_{|v|=r}|A(v)-B(v)|\le C x^{-1-\beta}.
\tag{13.2.35}
$$

<a id="part-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles"></a>

#### (iii) Bounds on larger circles

Uniformly for $u_0\ge1$, we claim

<a id="equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles"></a>

$$
\exp(-C e^{3u_0})\le |B(v)|\le \exp(C e^{3u_0})
                              \qquad (|v|=e^{u_0/R}).
\tag{13.2.36}
$$

 In fact, writing $\chi_k=\chi(k/R)$, one has

$$
\frac{t b'_R(t)}{b_R(t)}=
                  \frac{\sum_{k\ge1}(\chi_k-\chi_{k-1})t^k}{1-t}.
$$

 For $|t|\le e^{u_0/R}$ the numerator is at most $C e^{2u_0}$. For a fixed integer $a\ge1$, an additional bound is $C_a e^{2u_0} (R|1-t|)^{-a}$ when $|t|\le1$. For $1\le|t|\le e^{u_0/R}$ use the same bound with $|1-t^{-1}|$ instead of $|1-t|$, by taking differences in the opposite direction. Indeed the sum of absolute $a$-th differences of the coefficients is $O_a(R^{-a})$, and in the latter case the largest exponent is at most $2R$. For centers whose angular difference $\psi=\arg(\omega_i v)$ has $|\psi|\ge1/R$, both applicable denominators are bounded below by $c_1|\psi|$ along the radius from $r$ to $e^{u_0/R}$. Integrating the logarithmic derivative over an interval of logarithmic length $(1+u_0)/R$ bounds the change in log modulus by $C(1+u_0)e^{2u_0}(R|\psi|)^{-3}$ taking $a=2$. These estimates are summable by separation. For the bounded number of remaining centers compare the two factors in $b_R$ directly. At the two ends of the radius the ratio of the moduli of $1-t$ lies between $c_2$ and $C(1+u_0)e^{u_0}$, since $u_0\ge1$. The exponent changes by at most $C(1+u_0)e^{2u_0}$ by summing the differences termwise. This proves [(13.2.36)](#equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles).

The same computation for $-1\le u_0\le1$ gives

<a id="equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles-2"></a>

$$
c_3\min(1,R\min_i|1-\omega_i v|)
          \le |B(v)|\le C,\qquad r\le |v|\le e^{1/R}.
\tag{13.2.37}
$$

 Here only the factor closest to zero can have small modulus compared with its value on $|v|=r$. Among the boundedly many centers with $|\psi|<1/R$, every other distance is at least a fixed positive multiple of $1/R$, by separation. The comparison for their exponential factors is bounded in both directions as above.

<a id="part-recovering-separated-clusters-from-analytic-moments-polynomial-approximation-with-a-controlled-exterior-radius"></a>

#### (iv) Polynomial approximation with a controlled exterior radius

Let $T_L$ be a smooth Taylor cutoff equal to one through $L/2$, zero from $L$ onward, of uniformly bounded convolution norm on each circle centered at zero. Use a fixed smooth two-sided cutoff on the integer lattice scaled by $L$. Set $P(v)=T_L A(v)+e_0 v^L$ with $|e_0|\le x^{-3}$, to be chosen. For $s'=(\log\log x)/6$ we can take $x$ so large that $1\le s<s'$. Then for $|v|\le e^{s/R}$, [(13.2.35)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-4) and polynomial growth outside $|v|=r$ give

$$
|T_L(A-B)(v)|\le C x^{-1-\beta}
                                  \exp((s+1)L/R).
$$

 For $B-T_L B$ use [(13.2.36)](#equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles) at $s'$, the convolution bound and the zero of order at least $L/2$ at zero. Thus on the same disk

$$
|B-T_L B|\le C\exp\left(C e^{3s'}-(s'-s)L/(2R)\right).
$$

 Uniformly in $R\ge1$, the first exponential factor $\exp((s+1)L/R)$ is $x^{\beta/4+o(1)}$ as $x\to\infty$. The second bound is $O(x^{-4})$, since $e^{3s'}=\sqrt{\log x}$ and $32(1/6-\beta/256)>4$. The extra term $e_0 v^L$ is at most $x^{-3+\beta/4+o(1)}$. In particular

<a id="equation-recovering-separated-clusters-from-analytic-moments-polynomial-approximation-with-a-controlled-exterior"></a>

$$
\sup_{|v|\le e^{s/R}}|P(v)-B(v)|
                                \le x^{-1-\beta/2}.
\tag{13.2.38}
$$

 No factor $R$ from summing a tail coefficient by coefficient occurs here. This matters if $R$ is very large compared with $x$.

Use [(13.2.36)](#equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles) with $u_0=s$. Its lower bound is $x^{-o(1)}$. Rouché's theorem gives exactly $D$ zeros of $P$ in $|v|<e^{s/R}$. By [(13.2.37)](#equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles-2)–[(13.2.38)](#equation-recovering-separated-clusters-from-analytic-moments-polynomial-approximation-with-a-controlled-exterior) each of the disjoint disks of radius $1/(R x^{1+\beta/3})$ about $\bar\omega_i$ has one of these zeros. These arguments apply on a common set of full measure in the first coordinate.

The polynomial $w^L P(1/w)$ is monic with bounded analytic coefficients in $z$. Choose $e_0$ in the given range avoiding multiple roots at $z=0$, which excludes at most finitely many choices by the derivative of that polynomial in $w$. In particular the discriminant is nonzero almost everywhere on the boundary. Let $\sigma_0=(1+3/(R x^{1+\beta/3}))^{-1}$. Replace $P(v)$ by $P_*(v)=P(\sigma_0 v)$. Then $w^L P_*(1/w)$ has the first two lines of [(13.2.31)](#equation-recovering-separated-clusters-from-analytic-moments-conclusion) and the disk bound on the boundary by the reciprocal zero locations. It has the interior disk bound too. Each positive power sum of the roots is analytic with essential boundary bound $L$, hence bounded by $L$ inside. For each fixed interior $z$, these sums give a power series on the unit disk with rational expression $\sum_i(1-\lambda_i v)^{-1}$, including the constant $L$. A pole strictly inside cannot be canceled, even by repeated roots. This proves the bound.

Finally $C^{-1}\le |P_*|\le C$ on $|v|\le r$ by [(13.2.34)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor-3) and [(13.2.38)](#equation-recovering-separated-clusters-from-analytic-moments-polynomial-approximation-with-a-controlled-exterior). Thus $|P_*'/P_*|\le C R$ at radius $\rho$, by Cauchy's estimate and $r-\rho\ge c_4/R$. For $|v|=1$ the last sum in [(13.2.31)](#equation-recovering-separated-clusters-from-analytic-moments-conclusion) equals

$$
L-2\Re\frac{\rho v P_*'(\rho v)}{P_*(\rho v)} .
$$

 This completes the proof. The equal masses enter [(13.2.32)](#equation-recovering-separated-clusters-from-analytic-moments-a-localized-entire-factor) through the exact integer exponent of each factor in $B$. An arbitrary fractional exponent would in general destroy the entire extension used in [(13.2.36)](#equation-recovering-separated-clusters-from-analytic-moments-bounds-on-larger-circles) and the truncation step.

<a id="part-recovering-separated-clusters-from-analytic-moments-a-diagnostic-of-the-cutoff-including-a-failed-fixed-cutoff"></a>

#### (v) A diagnostic of the cutoff, including a failed fixed cutoff

As a numerical check only, take $D=8,\ R=16$, centers of turns $0.03+0.44 j/7+0.08\sin(1.3j)/R$, $0\le j<8$, and give each center two equal subatoms displaced by $\pm 1/T$ radians. Use the smooth transition $\chi(1+t)=e^{-1/(1-t)}/(e^{-1/t}+e^{-1/(1-t)})$, $0<t<1$, and cutoff $\chi(2k/L)$. Compute the Taylor coefficients from $a_0=1$, $k a_k=-\sum_{j=1}^k (1-\chi(j/R))D(\int w^j d\nu_z)a_{k-j}$. Then use the roots of the reversed cutoff polynomial, before the perturbation and final contraction.

<a id="table-root-errors-at-two-truncation-lengths"></a>

**Table 13.2.3.** Root errors at two truncation lengths

| $x$ | $T$ times maximum nearest-root error for $L=6R$ | same for $L=18R$ | largest extra root modulus to power $R$ for $18R$ |
| --- | --- | --- | --- |
| 8 | 0.4702 | 1.2621 | 0.8979 |
| 64 | 2.1029 | 0.0953 | 0.5167 |
| 256 | 8.3161 | 0.0237 | 0.4219 |

The shorter fixed cutoff leaves visible bias as the clusters narrow. The second cutoff also has no uniform guarantee when held fixed. These are checks of the coefficient formula and a warning on scales. Neither fixed ratio is the choice used in [(13.2.31)](#equation-recovering-separated-clusters-from-analytic-moments-conclusion).

<a id="proposition-a-transfer-from-separated-clusters-with-no-analytic-labeling-assumption"></a>

### Proposition 13.2.7. A transfer from separated clusters with no analytic labeling assumption

Use [Proposition 13.2.6](#proposition-recovering-separated-clusters-from-analytic-moments), [Proposition 13.2.5](#proposition-a-high-power-approximated-at-its-local-mass-scale-by), [Proposition 13.2.3](#proposition-passing-from-a-narrow-neighborhood-to-a-smaller-target) and [Proposition 13.2.2](#proposition-a-small-target-on-an-analytic-set-of-roots-at). The upper and lower bounds on a row mean the Euclidean norms on the **whole closed bidisk** throughout.

<a id="part-a-transfer-from-separated-clusters-with-main-implication"></a>

#### (i) Main implication

For a family satisfying [(13.2.30)](#equation-recovering-separated-clusters-from-analytic-moments), let $0<\alpha\le1$, $\alpha\le A_0 D/R$. Then

<a id="equation-a-transfer-from-separated-clusters-with-no-main-implication"></a>

$$
\boxed{\quad
    \text{(13.2.14) for }(\nu,D/T)\quad\Longrightarrow\quad
    \text{(13.2.14) for }(\nu,\alpha).
       \quad}
\tag{13.2.39}
$$

 In [(13.2.30)](#equation-recovering-separated-clusters-from-analytic-moments) one needs the analytic conditional moments of $\nu$ itself, with exactly $D$ equally weighted concentrated pieces per fiber. Individual cluster centers, component laws and membership assignments are not required to vary analytically. The separation required is $c/R$, and the component moments are at scale $T$. The constants may depend on $c,C_0,\beta,A_0$ and the fixed parameters of [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated). They do not depend on the angular distribution of the centers or on their number. In particular start with $R=D,\ \alpha=1$. Under either terminal bound [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail) or [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) at $\alpha'=D/T$, this gives a common budget for approximation at 1, including [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) in the latter case. One can also use any fixed number of links of types [(13.2.39)](#equation-a-transfer-from-separated-clusters-with-no-main-implication) and [(13.2.16)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated-3) before the terminal bound.

<a id="part-a-transfer-from-separated-clusters-with-a-laurent-inverse-accurate-at-the-centers"></a>

#### (ii) A Laurent inverse accurate at the centers

For this step let $f$ be a polynomial in $w$ of degree at most $C_1 T$ with coefficients in the disk algebra in $z$, with $\delta_1\le |f|\le1$. Given any $\epsilon>0$, let $x=T/R$ be sufficiently large in terms of the fixed parameters and the tolerance. We claim there is a column $Q$ with bounded analytic coefficients of $z$, having only the powers $-L_0,\ldots,0$ of $w$, such that

<a id="equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the"></a>

$$
L_0\le C_\epsilon R,\qquad
 \|Q\|_\infty\le C,\qquad
       |1-f(z,\omega_j) Q(z,\omega_j)|\le\epsilon
                      \quad(1\le j\le D)\quad\text{a.e. }z.
\tag{13.2.40}
$$

 Here $C$ can depend on the fixed parameters including $\delta_1$ and row length, and is independent of $x$. Take the polynomial of [(13.2.31)](#equation-recovering-separated-clusters-from-analytic-moments-conclusion). Apply the argument for [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples) at tuple length **one**. This yields

<a id="equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the-2"></a>

$$
f(z,\lambda_i)g_i=1,\quad |g_i|\le C,\quad
                  \sum_i g_i\lambda_i^l\in H^\infty_z\quad(l\ge0).
\tag{13.2.41}
$$

 The same argument applies to interior roots. To check this, over regular values of $z$ take the holomorphic roots on local sheets. The disk bound on every sheet gives the row gap and boundedness of all test monomials used in the exterior product estimate [(11.1.6)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-controlling-the-constants-on-every-sheet) there. Summed traces extend across branch points by the same local parameter argument, and bounded radial convergence applies because the roots converge as an unordered set almost everywhere, with a nonzero boundary discriminant. Thus [(11.1.6)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-controlling-the-constants-on-every-sheet) holds with counting measure on all $L$ roots over Haar, irrespective of their moduli. The dual extension gives [(13.2.41)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the-2). No norm factor depending on $L$ occurs.

Fix an integer $k\ge512/\beta$. For integers $q\ge2$ write

$$
\phi(t)=\frac{t^{kR}}{(1+qR(1-t))^2},\qquad
       {\cal Q}(z,v)=\sum_{i=1}^L g_i\,\phi(\lambda_i v).
$$

 The Taylor coefficients in $v$ are analytic in $z$ by [(13.2.41)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the-2). We show that on $|v|\le1+1/(4qR)$

<a id="equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the-3"></a>

$$
\sum_{i>D}|\phi(\lambda_i v)|\le C_k/q^2,\qquad
       \sum_{i=1}^D|\phi(\lambda_i v)|\le C_{c,k}.
\tag{13.2.42}
$$

 On the outer circle write $\widehat v=v/|v|$. The numerator for $i>D$ is bounded by $e^{k/(4q)}e^{-ks}$. The denominator before squaring has modulus at least $c_1 qR|1-\rho\lambda_i\widehat v|$ for these indices. Indeed, writing $\xi=\lambda_i\widehat v$, the expression is $3/4+(qR+1/4)(1-\xi)$, whose summands have nonnegative real scalar product. Also $1-|\xi|\ge 1-e^{-1/R}\ge c_2/R$, so $|1-\rho\xi|\le C |1-\xi|$. By [(13.2.31)](#equation-recovering-separated-clusters-from-analytic-moments-conclusion) and $1-\rho^2|\lambda_i|^2\ge c_3/R$, the first sum of [(13.2.42)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the-3) is bounded by

$$
C_k e^{-ks}(L/R+C)/q^2\le C'_k/q^2 ,
$$

 since $e^{-ks}\le(\log x)^{-2}$. For $i\le D$ the arguments are separated by at least $c/(2R)$ when $x$ is large, their moduli are at least $1/2$, and the boundary summands are at most $C_k(1+qR|\arg(\lambda_i\widehat v)|)^{-2}$. Summation proves the second bound. Subharmonicity gives the bounds inside the circle.

At $v=\bar\omega_j$, the sum for $i\le D,\ i\ne j$ is at most $C_{c,k}/q^2$, by the same separation estimate at that radius. For the $j$-th term

$$
|\phi(\lambda_j\bar\omega_j)-1|
     \le C(k+q)R|\lambda_j-\omega_j|=o(1),\qquad
 |f(z,\omega_j)-f(z,\lambda_j)|\le C_1 T|\lambda_j-\omega_j|=o(1).
$$

 Use the derivative bound for the rational function on the closed disk and Bernstein's inequality for $f$. Choose $q$ first, then a threshold for $x$, obtaining pairing error at most $\epsilon/2$. By [(13.2.42)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the-3), Cauchy's estimate on the unit circle bounds the derivative in $v$ by $C_{c,k} qR$. Positive convolution in $v$ with a squared Fejér kernel of degree $L_0\le C_\epsilon R$ costs at most $\epsilon/2$ uniformly. Substitute $v=1/w$, proving [(13.2.40)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the). The degree of the polynomial used to produce the roots can be arbitrarily large compared with this Laurent order.

<a id="part-a-transfer-from-separated-clusters-with-completing"></a>

#### (iii) Completing [(13.2.39)](#equation-a-transfer-from-separated-clusters-with-no-main-implication)

Write $\lambda$ for the equal mass law of the centers $\omega_j$ over the first Haar coordinate, separate from the auxiliary roots $\lambda_i$. For nonnegative $b$ continuous in $w$, separation gives

<a id="equation-a-transfer-from-separated-clusters-with-no-completing"></a>

$$
\int b\,d\lambda \le \frac{C_c}{D}
        \int\sum_{I\text{ in the }R\text{-grid}}\sup_I b(z,w)\,dm(z).
\tag{13.2.43}
$$

 Let $h$ satisfy the hypotheses of [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated), and use the cutoffs $h_n,\mathcal F_n=(F_n,w^n)$ of [(13.2.17)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the), with $R\le n\le T$. Normalize this row and target by fixed constants, so that we may use $f$ of [Proposition 13.2.7(ii)](#part-a-transfer-from-separated-clusters-with-a-laurent-inverse-accurate-at-the-centers) with $C_1=2$, and a target $g$ of supremum norm at most 2 and product energy at most $C A A_0 D/R$.

As in [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of), obtain a column $P$ of degree at most $C_\xi n$, residual $H=g-fP$ with supremum at most a fixed $C$, and $\|H\|_2^2\le C A A_0 \xi^2 D/R$ in product measure. Take $Q$ of [(13.2.40)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the), and set $J=T_{L_0}(H Q)$, using the two-sided smooth cutoff equal to one on $[-L_0,L_0]$, zero outside $[-2L_0,2L_0]$. Then $P+H Q-J$ is analytic, of degree $O_{\epsilon,\xi}(n)$ in $w$. The residual is $H(1-fQ)+fJ$. Its squared norm on $\lambda$ is bounded by

<a id="equation-a-transfer-from-separated-clusters-with-no-completing-2"></a>

$$
C\epsilon^2+
         C_c\frac{R+L_0}{D}\|J\|_{L^2(dm_2)}^2
             \le C\epsilon^2+C_{\epsilon,c} A A_0 \xi^2.
\tag{13.2.44}
$$

 For the first inequality use [(13.2.43)](#equation-a-transfer-from-separated-clusters-with-no-completing), integration of the derivative of $|J|^2$ in $w$ and Bernstein in product $L^2$. The $L^2$ bound for the cutoff and [(13.2.40)](#equation-a-transfer-from-separated-clusters-with-no-a-laurent-inverse-accurate-at-the) give the second inequality. Choose $\epsilon$ and then $\xi$. Undoing the fixed normalizations gives [(13.2.18)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2) for all $R\le n\le T$ once $x$ is large enough, with constants independent of the particular $n$.

Couple the centers to the components in [(13.2.30)](#equation-recovering-separated-clusters-from-analytic-moments). The tail at scale $T$ is bounded by $C_0 B^{-1-\beta}$. Use the choices preceding [(13.2.19)](#equation-passing-from-a-narrow-neighborhood-to-a-a-polynomial-small-in-product-measure) and in [Proposition 13.2.3(iv)](#part-passing-from-a-narrow-neighborhood-to-order-of-choices) of the transfer lemma, taking $n=\lfloor c' T\rfloor$ for a sufficiently small fixed $c'>0$ after [(13.2.18)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2). With $x$ sufficiently large this gives

<a id="equation-a-transfer-from-separated-clusters-with-no-completing-3"></a>

$$
h-FU=E+w^n b,\quad \|E\|_{L^2(\nu)}\le\varepsilon/2,\quad
               \|U\|_\infty+\|b\|_\infty\le K_1 .
\tag{13.2.45}
$$

 In fact the transported $L^2$ error is at most $\varepsilon/4+K^2 nB/T+2K\sqrt{C_0 B^{-1-\beta}}$ with $K$ the fixed bound in [(13.2.18)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the-2), by Bernstein. The multiplier $b$ is analytic on the closure by the divisibility argument there.

To divide $w^n$ use **[(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family)–[(13.2.28)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family-2)** for the family $(\nu,D/T)$. Indeed the union of radius $B/T$ arcs about the centers contains mass at least $1-C_0 B^{-1-\beta}$ and meets at most $C D (1+B n/T)$ cells on the $n$-grid. As $n/T\ge c'/2$, this verifies [(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family), first taking $B$ large. With a column of error $\varepsilon/(2K_1)$ for this high power, multiply by $b$ and add to $U$. This proves [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) in [(13.2.39)](#equation-a-transfer-from-separated-clusters-with-no-main-implication) at the original target. If $x$ is below any of the fixed thresholds used, simply invoke [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) at $D/T$ with a larger fixed energy coefficient since $\alpha\le A_0 x D/T$.

The assumption of a fixed power moment in [(13.2.30)](#equation-recovering-separated-clusters-from-analytic-moments) concerns the displacement of each individual component and is stronger than tightness alone. Arbitrary counts, component masses or absence of separation are not covered by the argument. The number of transfers must still be bounded independently of the data. Neither endpoint assertion follows in general.

<a id="proposition-a-uniform-ambient-bound-for-approximation-on-angular-patches"></a>

### Proposition 13.2.8. A uniform ambient bound for approximation on angular patches

We use [(11.6.21)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-result) in the arbitrary-marginal form of [Proposition 11.6.5(i)](semigroup-curves-and-concentrated-measures.md#part-homogeneous-moment-estimates-and-exact-restricted-conclusions)–[Proposition 11.6.5(iii)](semigroup-curves-and-concentrated-measures.md#part-homogeneous-moment-estimates-and-exact-restricted-homogeneous-approximation-at-rank-changes), with its proof in [Proposition 11.6.4](semigroup-curves-and-concentrated-measures.md#proposition-approximation-when-the-row-has-few-conditional-values). Throughout $A=A(\mathbb D^2)$ and $F\in A^{1\times m}$ has $\delta\le |F|\le1$ throughout the closed bidisk. There are no analytic moment assumptions on the laws here.

<a id="part-a-uniform-ambient-bound-for-approximation-an-ambient-bound"></a>

#### (i) An ambient bound

Given any fixed $d\ge1$ and tolerance $\epsilon>0$, there are $a>0$ and $K<\infty$, depending only on $m,\delta,d,\epsilon$, with the following property. For every torus probability $\sigma$, write

$$
e_d(F,\sigma)=\inf_{v_1,\ldots,v_d}
         \int \min_{i\le d}|F(z,w)-v_i(z)|\,d\sigma(z,w)
$$

 using measurable centers of norm at most one. This is the integrated conditional infimum in [(11.6.21)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-result), by selection from a countable dense subset within arbitrary slack. Then

<a id="equation-a-uniform-ambient-bound-for-approximation-on-an-ambient-bound"></a>

$$
e_d(F,\sigma)\le a\quad\Longrightarrow\quad
    \exists\,G\in A^m:\quad
      \|G\|_{\infty,\overline{\mathbb D}^2}\le K,\qquad
      \|1-FG\|_{L^2(\sigma)}\le\epsilon .
\tag{13.2.46}
$$

 The bound on the column concerns the whole bidisk.

To prove this, let $b>0,K_0$ be the threshold and quadratic budget of [(11.6.21)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-result) in its arbitrary-marginal form, at tolerance $\epsilon/8$. Set $a=b/3$ and choose $0<t<1/2$ with $2t\le b/3$. For **every** other probability $\lambda$ on the torus, the law $\kappa=(1-t)\sigma+t\lambda$ satisfies $e_d(F,\kappa)\le(1-t)a+2t<b$, using the same centers as for $\sigma$ with arbitrary slack. Hence there is an algebra column satisfying

$$
\int |1-FG|^2d\sigma\le\epsilon^2/8,\qquad
        \int |G|^2d\lambda\le(K_0+1)^2/t .
$$

 Here we allowed slack by asking for error $\epsilon/4$ on $\kappa$. Put $\lambda_0=t\epsilon^2/(8(K_0+1)^2)$. The sum of these two left sides with weight $\lambda_0$ on the second is at most $\epsilon^2/4$. Convex minimax gives a single $G$ for which it is at most $\epsilon^2/2$ for every $\lambda$. Explicitly, use a finite subcover from continuity with strict slack below $\epsilon^2/2$. The compact convex set of vectors of the finite cost list over $\lambda$ is disjoint from the closed orthant where all costs are $\ge\epsilon^2/2$. A separating nonnegative normal, normalized to sum one, gives weights. Take the weighted sum of the columns, using convexity of both squares. Dirac measures and the maximum principle prove [(13.2.46)](#equation-a-uniform-ambient-bound-for-approximation-on-an-ambient-bound). The proof also works for the supremum over probabilities supported on a fixed compact set with a common covering property, by using the pair of probabilities as the compact convex variable.

<a id="part-a-uniform-ambient-bound-for-approximation-localizing-in-the-second-angle"></a>

#### (ii) Localizing in the second angle

Let $R\ge1$ and let $I_j$ be the $R$ equal half-open arcs of the second circle. For a probability $\nu$, set

<a id="equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle"></a>

$$
e_{d,R}(F,\nu)=\inf_{v_{ji}}
          \int\sum_j{\bf1}_{I_j}(w)\min_{i\le d}
                          |F(z,w)-v_{ji}(z)|\,d\nu .
\tag{13.2.47}
$$

 For each fixed $d,\epsilon>0$ (integer $d\ge1$) there are $a>0$, $C<\infty$ depending on $m,\delta,d,\epsilon$ such that $e_{d,R}(F,\nu)\le a$ implies the existence of a Laurent column

<a id="equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2"></a>

$$
Q\in w^{-L} A^m,\quad L\le C R,\qquad
    \|Q\|_{\infty,\mathbb T^2}\le C,\qquad
             \|1-FQ\|_{L^2(\nu)}\le\epsilon .
\tag{13.2.48}
$$

 The number of cells is unrestricted. No degree or separation condition on $F$ is used.

For the proof, take $0<\epsilon\le1$. Enlarge each $I_j$ to the union $E_j$ with its two neighbors, with no repetitions if $R\le2$. Apply [(13.2.46)](#equation-a-uniform-ambient-bound-for-approximation-on-an-ambient-bound) at $3d,\epsilon/8$, obtaining $a_0,K$. The sum of the unnormalized covering errors over these patches is at most $3 e_{d,R}(F,\nu)$, using the original centers in their respective cells. Therefore patches of positive mass for which the normalized restricted law has error $e_{3d}>a_0$ have sum of masses at most $3a/a_0$. On these patches and on null patches take $G_j=0$. On the others take the column from [(13.2.46)](#equation-a-uniform-ambient-bound-for-approximation-on-an-ambient-bound). With a nonnegative normalized Fejér kernel $\Phi_L$ of degree $\le L$ let

$$
\psi_j={\bf1}_{I_j}*\Phi_L,\qquad Q=\sum_j\psi_j G_j .
$$

 The weights sum to one, so $\|Q\|_\infty\le K$ on the torus. For every $w$, $\sum_{j:w\notin E_j}\psi_j(w)\le C_1 R/L$, because the unenlarged arcs then have distance at least $2\pi/R$ and the kernel has tail $O(1/(L t))$ outside radius $t$. When $R\le 3$ the outside sum is zero. Squared convexity and $\psi_j\le1$ thus give

$$
\int |1-FQ|^2d\nu\le
           3(\epsilon/8)^2+3a/a_0+C_1(1+K)^2 R/L .
$$

 Choose $a$ sufficiently small and $L=\lceil C_2 R\rceil$ with $C_2$ sufficiently large, after $K$ is fixed. This proves [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2). The partition and the zero choices avoid needing a bound on the conditional density of the bad patches.

<a id="part-a-uniform-ambient-bound-for-approximation-consequence-for-high-powers"></a>

#### (iii) Consequence for high powers

At the same threshold one can divide $w^R$ approximately with a globally bounded analytic column, with constants adjusted for the desired tolerance:

<a id="equation-a-uniform-ambient-bound-for-approximation-on-consequence-for-high-powers"></a>

$$
e_{d,R}(F,\nu)\le a'\ \Longrightarrow\
   \exists\,Y\in A^m:\quad\|Y\|_\infty\le C',\qquad
                 \|w^R-FY\|_{L^2(\nu)}\le\epsilon .
\tag{13.2.49}
$$

 Indeed use the exchanged version of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with fixed slack. It gives a fixed bound $C_0$ on $H$ when $w^R=FX+w^L H$ for $L>R$, and a bound on $X$ depending only on the fixed ratio bound for $L/R$. Apply [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2) at tolerance $\epsilon/(1+C_0)$ first, increasing $L$ above $R$ if necessary, and take $Y=X+w^L H Q$. The power here is needed to compensate for the negative frequencies. It cannot be suppressed in [(13.2.49)](#equation-a-uniform-ambient-bound-for-approximation-on-consequence-for-high-powers) by formal cancellation.

<a id="proposition-weighted-approximation-from-local-counts-and-conditional-mass-tails"></a>

### Proposition 13.2.9. Weighted approximation from local counts and conditional mass tails

Use [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated), [(13.2.17)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the), [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail), [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve), [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of), [(13.2.46)](#equation-a-uniform-ambient-bound-for-approximation-on-an-ambient-bound)–[(13.2.49)](#equation-a-uniform-ambient-bound-for-approximation-on-consequence-for-high-powers) and [(13.2.26)](#equation-a-high-power-approximated-at-its-local-the-cutoff)–[(13.2.28)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family-2).

<a id="part-weighted-approximation-from-local-counts-and-a-one-scale-result"></a>

#### (i) A one-scale result

All the laws $\nu$ here have first marginal Haar. With $0<\alpha\le1$, use the $R$ equal angular cells in $w$ and the uniform condition

<a id="equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result"></a>

$$
\sup \int\sum_{I:\,\alpha R \nu_z(I)>M}
                  \nu_z(I)\,dm(z)\longrightarrow0\quad(M\to\infty).
\tag{13.2.50}
$$

 Let $F$ have length $m$ with $\delta\le|F|\le1$ on the closed bidisk. Take $h$ as in [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated), in particular $\|h\|_\infty\le2,\ e(h)\le A\alpha$, with bounded analytic coefficients of $z$ and finite degree in $w$. For any fixed $d$, tolerance $\epsilon>0$, $m,\delta,A$ and tail modulus in [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result), there are $a>0,\ K<\infty$ independent of $R,\alpha,F,h,\nu$ such that

<a id="equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result-2"></a>

$$
e_{d,R}(F,\nu)\le a\quad\Longrightarrow\quad
     \exists\,U:\quad \|U\|_\infty\le K,\qquad
                     \|h-FU\|_{L^2(\nu)}\le\epsilon .
\tag{13.2.51}
$$

 One can take $U$ to be a bounded analytic multiplier of the closure, with boundary values obtained from the algebra and bounded analytic $z$-coefficients. The angular partition in [(13.2.47)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle) is the one in [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result).

For the proof take $P$ of [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) with $\|H\|_\infty\le C,\ \|H\|_{L^2(dm_2)}^2\le A\xi^2\alpha$ for $H=h-FP$, using slack. Here we can require finite degree in $w$ for $P$ with no uniform degree estimate. Indeed convolve $P$ with a Fejér kernel in $w$. The residual is the convolution of the old residual plus the error from smoothing $h$ and a commutator with $F$. The first error tends uniformly to zero by the finite polynomial form of $h$. The second does so by uniform continuity of $F$ and the individual supremum bound on $P$. The new residual is continuous in $w$ for almost all $z$, using the algebra factors and the polynomials with analytic coefficients. All bounds therefore hold on the needed boundary fibers.

Use $Q$ from [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2) with error $\theta>0$, $\|Q\|_\infty\le C_\theta,\ L\le C_\theta R$. Set

$$
J=T_L(HQ),\qquad U=P+H Q-J,
$$

 with the smooth two-sided cutoff equal to one on $[-L,L]$ and zero outside $[-2L,2L]$. All negative powers cancel, and $U$ is a bounded multiplier as stated. More explicitly $w^L H Q$ is a finite sum of bounded analytic $z$-coefficients times algebra functions. Removing the first $L$ powers and shifting them down on the remaining part preserves this property by Taylor subtraction and division on the algebra factors. The other changes are finite. The identity

$$
h-FU=H(1-FQ)+FJ
$$

 costs at most $C\theta$ in norm for the first term. For the second, $\|J\|_\infty\le C'_\theta$. The mean of the sum of the cell suprema of $|J|^2$ is at most $C(R+L)\|J\|_2^2$, in product measure, by integration of its derivative and Bernstein. Hence with $\eta$ the tail in [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result),

<a id="equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result-3"></a>

$$
\|J\|_{L^2(\nu)}^2\le C''_\theta
                   (M A\xi^2+\eta(M)).
\tag{13.2.52}
$$

 First choose $\theta$, which determines the admissible $a$ in [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2), and then $M,\xi$. This proves [(13.2.51)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result-2). In particular the error multiplying $1-FQ$ is bounded independently of $\xi$.

<a id="part-weighted-approximation-from-local-counts-and-the-scale-transition"></a>

#### (ii) The scale transition

Let $T\ge R$ be an integer, and suppose in each $R$-cell $I$ we can specify at most a fixed $d$ centers $\omega_{I,l}(z)$, measurable in $z$, such that

<a id="equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition"></a>

$$
\sup \Pr_\nu\left\{ T\min_{l\le d}
          {\rm dist}(w,\omega_{I(w),l}(z))>B\right\}
                       \longrightarrow0\quad(B\to\infty).
\tag{13.2.53}
$$

 The lists can be padded. Centers need not be inside the cells. This is tightness only. There is no moment exponent or analytic labeling assumption. The center weights are arbitrary subject to [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result).

Under [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result), [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition), if approximation with a common budget is available for the single power $w^T$ on this family at every positive tolerance, then [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) holds at $\alpha$. Precisely the high-power hypothesis is that for every $m,\delta,\gamma>0$ as appropriate there is $K_\gamma$ such that for every parent row and law one can find $Y$ in the analytic closure with

<a id="equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2"></a>

$$
\|w^T-FY\|_{L^2(\nu)}\le\gamma,\qquad
               \|Y\|_{L^2(\nu)}\le K_\gamma .
\tag{13.2.54}
$$

 To prove the implication, first pass from $T$ to any $n$ with $1\le n\le T$ and $T/n$ bounded by a fixed constant. This uses [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in the form $w^n=FX+w^T H_0$ at bounded cost, multiplying $Y$ by $H_0$ and adding $X$. The tolerance is adjusted by this fixed bound. The case $n=T$ is immediate.

For $n=\lfloor cT\rfloor\ge1$ use the augmented row $(F_n,w^n)$ of [(13.2.17)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the) with its fixed normalization to upper bound one. The lower bound follows from $|F-F_n|\le C|w|^n$ and the parent gap. Its derivative in the second angle is bounded by $C_1 n$ by Bernstein. Use its values at the centers in [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition) as the $d$ row values of [(13.2.47)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle). The covering error is at most

$$
C_1 c B+2\tau(B),
$$

 where $\tau$ is the tail in [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition). For a given tolerance in [(13.2.51)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result-2) with this normalized row, fix the threshold $a$ there, take $B$ large, and then take $0<c<1/2$ small. If $\lfloor cT\rfloor=0$, use the direct small-$T$ argument in the next paragraph.

For $n\ge1$, equation [(13.2.51)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result-2) gives bounded $U,V$ with $\|h-F_n U-w^n V\|_{L^2(\nu)}\le\epsilon/2$, after fixed rescaling. Thus

<a id="equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-3"></a>

$$
h-FU=E+w^n b,\qquad
               b=V+(F_n-F)U/w^n,\quad
        \|E\|_{L^2(\nu)}\le\epsilon/2,\quad \|b\|_\infty\le K_1.
\tag{13.2.55}
$$

 The quotient factor is in the algebra and $b$ preserves the analytic closure. Since $T/n\le2/c$, [(13.2.54)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2) at $n$ finishes the proof, adding the product by $b$ at error $\epsilon/(2(1+K_1))$. For $T<1/c$, use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) directly at $0,T$, multiply by $h$, then use [(13.2.54)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2). This deals with small $T$ without any adjustment to [(13.2.51)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result-2).

<a id="part-weighted-approximation-from-local-counts-and-iteration-and-the-role-of-the-analytic-moments"></a>

#### (iii) Iteration and the role of the analytic moments

Now let $\nu\in\mathcal P_z$ and $0<\alpha'\le1$. Assume in addition to [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result), [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition) that

<a id="equation-weighted-approximation-from-local-counts-and-conditional-iteration-and-the-role-of-the"></a>

$$
\lim_{b\downarrow0}\sup
            \Pr_\nu\{\alpha' T p_T(z,w)<b\}=0
\tag{13.2.56}
$$

 in the notation of [(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family). Then

<a id="equation-weighted-approximation-from-local-counts-and-conditional-iteration-and-the-role-of-the-2"></a>

$$
\boxed{\quad
            \text{(13.2.14) at }\alpha'\quad\Longrightarrow\quad
            \text{(13.2.14) at }\alpha .
                 \quad}
\tag{13.2.57}
$$

 This follows because [(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family)–[(13.2.28)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family-2) give [(13.2.54)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2). The proof of the one-scale step and the use of [(13.2.54)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2) required only the Haar first marginal. The analytic moments enter in passing from [(13.2.14)](#equation-passing-from-a-narrow-neighborhood-to-a-a-statement-that-can-be-iterated) at $\alpha'$ to [(13.2.54)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2).

For example one may take $\alpha'=D/T$ if, for each $\eta>0$, all but $\eta$ of the law can be covered in each fiber by an integrated count of at most $C_\eta D$ arcs of radius $C_\eta/T$. This uses the elementary counting bound in [(13.2.27)](#equation-a-high-power-approximated-at-its-local-an-implication-for-a-weight-family). The assumption could also be formulated directly as [(13.2.56)](#equation-weighted-approximation-from-local-counts-and-conditional-iteration-and-the-role-of-the). For any fixed number of steps with $\alpha_0=1$, conditions [(13.2.50)](#equation-weighted-approximation-from-local-counts-and-conditional-a-one-scale-result), [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition), [(13.2.56)](#equation-weighted-approximation-from-local-counts-and-conditional-iteration-and-the-role-of-the) at each transition, and either [(13.2.20)](#equation-passing-from-a-narrow-neighborhood-to-a-a-density-with-a-uniform-tail) or [(13.2.21)](#equation-passing-from-a-narrow-neighborhood-to-a-a-law-on-the-semigroup-curve) at the last parameter, give a single budget in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) at every fixed positive tolerance. Approximation by algebra columns with slack and restriction to the semigroup curve give the required spectrum and budget.

The proof also gives a direct one-scale result at $h=1$ on arbitrary laws with first marginal Haar satisfying the original tail bound at $R$ and at most $d$ conditional atoms per $R$-cell, with arbitrary measurable locations. There is no monic polynomial hypothesis in this result. This argument subsumes the equal-mass application of [(13.2.30)](#equation-recovering-separated-clusters-from-analytic-moments)–[(13.2.39)](#equation-a-transfer-from-separated-clusters-with-no-main-implication), using the count in [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition) and its displacement tail. The recovery of individual approximate analytic roots in [(13.2.31)](#equation-recovering-separated-clusters-from-analytic-moments-conclusion) is a separate result.

Nothing here yields estimates independent of the count $d$, the number of transitions, or the specified tail moduli. A general law can have many descendants of each coarse cell long before any single tight width applies.

<a id="proposition-conditional-separation-after-poisson-smoothing"></a>

### Proposition 13.2.10. Conditional separation after Poisson smoothing (conditional)

This is conditional on $S_z(m,\delta)\le1$, at the **original** gap. It uses the fractional projection bounds [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections)–[(38.8.15)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections-4) and the correction [(39.1.9)](localization-and-domination.md#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional). Write $A=A(\mathbb D^2)$, and

$$
D_U(\lambda)=\sup_{\|G\|_\infty\le1,\ G\in A^m}
                            \left|\int UG\,d\lambda\right|.
$$

 Variable rows $F$ have $\delta\le |F|\le1$ throughout the closed bidisk. Let $0<r<1$ vary arbitrarily, $U(z,w)=F(z,rw)$. Allow arbitrary torus probabilities $\lambda=d\lambda_1(z)d\lambda_z(w)$.

<a id="part-conditional-separation-after-poisson-smoothing-conditional-conclusion"></a>

#### (i) Conditional conclusion

Let $\kappa_z$ be **any** Borel probability kernel on the second circle such that all moments $\int w^j d\kappa_z,\ j\ge0$, are boundary functions of $H^\infty$ in $z$ relative to Haar. Equivalently, $dm(z)d\kappa_z(w)\in\mathcal P_z$. No condition is imposed on the choice of version on Haar-null sets. Write

$$
d_r(\lambda_z,\kappa_z)=
    \sup_{\|f\|_\infty\le1,\ f\in A(\mathbb D)}
       \Re\int f(rw)\,d(\lambda_z-\kappa_z).
$$

 This is measurable by a countable dense set. Then

<a id="equation-conditional-separation-after-poisson-smoothing-conditional-conclusion"></a>

$$
\boxed{\quad D_U(\lambda)\to0\quad\Longrightarrow\quad
        \inf_{\kappa}\int d_r(\lambda_z,\kappa_z)\,d\lambda_1(z)
                                                  \to 2 .\quad}
\tag{13.2.58}
$$

 The first marginal in both terms of this distance is the actual first marginal of $\lambda$, with no density constants. The testing function in the disk norm may depend measurably on the terminal $z$. The assertion is uniform over the rows, the radii and the kernels.

As a consequence, [(13.2.58)](#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion) gives, writing $\alpha^r=P_r*\alpha$ for Poisson smoothing in $w$,

<a id="equation-conditional-separation-after-poisson-smoothing-conditional-conclusion-2"></a>

$$
\sup_\kappa\int
        \|(\lambda_z)^r\wedge(\kappa_z)^r\|\,d\lambda_1(z)=o(1),
\tag{13.2.59}
$$

 since analytic testing is bounded by the variation of the smoothed difference. Only the implication from [(13.2.58)](#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion) is used. In particular at $r=e^{-1/N}$ for any grid of $N$ equal cells $I_j$, and $I_j^L$ enlarged by $L$ neighbors on each side for any fixed integer $L\ge0$,

<a id="equation-conditional-separation-after-poisson-smoothing-conditional-conclusion-3"></a>

$$
\sup_{\kappa}\int\sum_j\min\{\lambda_z(I_j),
                   \kappa_z(I_j^L)\}\,d\lambda_1(z)=o(1).
\tag{13.2.60}
$$

 Indeed at every point of $I_j$ the two smoothed densities are at least $c_L N$ times the respective masses, by the Poisson kernel formula. Integrate the minimum over that cell. The grid may even be chosen measurably for each $z$.

One may assume $D_F(\lambda)\to0$ and $c_F(w^N)\le B$ instead, by [(8.6.48)](delayed-division-and-powers.md#equation-changing-a-disk-map-at-the-scale). Thus $N$ can be the degree bound in the second coordinate when positive. With no degree assumption one still has the conclusion of [(13.2.58)](#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion) at $r=1$ for $D_F(\lambda)\to0$. For each row separately choose $r<1$ sufficiently near one that $\|F-U\|_\infty=o(1)$, and use $d_1\ge d_r$.

<a id="part-conditional-separation-after-poisson-smoothing-proof-for-regular-tests"></a>

#### (ii) Proof for regular tests

First let $\lambda=|x|^2\sigma$ with $\sigma$ regular (bounded positive density and bounded reciprocal, allowed to vary), $\|x\|=1$ in its analytic closure, and $\|M_U^*x\|\to0$. Use the first shift. With the notation of [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections) take the columns and near-interval functions for $F$, denoting the latter by $Q_b^0$. Substitute $rw$ for $w$ in both. The resulting $Q_b=Q_b^0(z,rw)$ and columns satisfy [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections) for $U$ with the same costs. Write $X$ for the Wold function of $x$, $d_b=\|X(b)\|^2$, $m_\zeta=\|X(\zeta)\|^2=d\lambda_1/dm$, and $V_b$ for the corresponding constant wandering function of norm $\sqrt{d_b}$ on a.e. fiber. Then $d_0=o(1)$ by [(38.8.13)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections-2) and the estimate for $L_Q(0)$ in its proof, since $L_Q(0)=0$. Choose $\eta\downarrow0$ slowly enough for [(38.8.13)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections-2)–[(38.8.15)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections-4) and put $p\in(1/2,1)$.

For a fixed $0<t<1$ and each dyadic $a=2^k,\ k\in\mathbb Z$, take Brownian motion from $0$ up to exit $\zeta$. If $ta>d_0$, let $H_a$ denote an interior hit of $d_b=ta$ and use the first hit $b_a$. With expectations over paths,

<a id="equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests"></a>

$$
\sum_a a\,\mathbb P(H_a)\le C_p/t,\qquad
 \sum_a a^{1-p}\mathbb E\big[\mathbf1_{H_a}
                 \|Q_{b_a}x-V_{b_a}\|_\zeta^{2p}\big]=o_t(1).
\tag{13.2.61}
$$

 Sums omit $ta\le d_0$. These are the bounds [(38.8.20)](power-tests-and-norming-laws.md#equation-nonconcentration-at-all-projection-levels-passage-through-all-heights): the first follows from the geometric sum up to $M^2/t$ where $M$ is the path maximum in [(38.8.15)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections-4). For the second, condition at the hit before imposing any terminal restriction, apply [(38.8.13)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections-2) and the triangle inequality, and bound $\sum_{a\le M^2/t} a^{1-p} M^{2p}\le C_{p,t} M^2$. The expectation of $M^2$ is uniformly bounded.

On $A_a=\{a\le m_\zeta<2a\}$ with $ta>d_0$ the hit occurs almost surely by continuity and convergence at exit. On this set $\|Q_{b_a}x-V_{b_a}\|_\zeta\le C\sqrt a$, so [(13.2.61)](#equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests) implies

<a id="equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests-2"></a>

$$
\sum_a\mathbb E\big[\mathbf1_{A_a}
                    \|Q_{b_a}x\|_\zeta^2\big]\le 2t+o_t(1).
\tag{13.2.62}
$$

 Indeed the error squared is bounded by $Ca^{1-p}$ times its power $2p$, and $\sum_a a\mathbb P(A_a)\le1$. The omitted layers have total terminal mass at most $2d_0/t$.

For the comparison kernel the function $z\mapsto\int Q_b(z,w)d\kappa_z(w)$ is analytic in the boundary sense, with value 1 at $b$. In fact $Q_b-1\in(z-b)A$; use the moment condition and uniform polynomial approximation on the other factor. Hence

$$
\mathbb E_b\int |1-Q_b(\zeta,w)|^2\,d\kappa_\zeta(w)
            \le C\eta
$$

 by the near-interval bound $|1-Q_b|^2\le1-\Re Q_b+C\eta$. At the hit, condition on the past and bound $m_\zeta$ on $A_a$ by $2a$ before dropping that restriction. This gives, by [(13.2.61)](#equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests),

<a id="equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests-3"></a>

$$
\sum_a\mathbb E\left[\mathbf1_{A_a} m_\zeta
       \int|1-Q_{b_a}(\zeta,w)|^2\,d\kappa_\zeta(w)\right]
                                                 \le C_p\eta/t .
\tag{13.2.63}
$$

 Borel center choices as in [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections) justify these conditionings.

At exit use $f(w)=(1-2Q_{b_a}^0(\zeta,w))/(1+2\eta)$ in the definition of $d_r$. The choice can depend on the path since the upper bound $d_r$ depends only on the exit. Equations [(13.2.62)](#equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests-2) and [(13.2.63)](#equation-conditional-separation-after-poisson-smoothing-proof-for-regular-tests-3) and Cauchy–Schwarz give the lower limit $2-C\sqrt t$ for the integral, uniformly in $\kappa$. Send $t\downarrow0$. There is no summation of a constant error per dyadic scale.

<a id="part-conditional-separation-after-poisson-smoothing-removing-regularity"></a>

#### (iii) Removing regularity

We give the details because a supremum of disk tests could increase on passing to smooth measures. Put $d=D_U(\lambda)$. Hahn–Banach gives a row measure $\xi$ of variation $d$ representing integration against $U\,d\lambda$ on algebra columns. The singular part of $\lambda_1$ has mass $\le C_{m,\delta}d$. To see this, push $w^j(U\,d\lambda-d\xi)$ to the first coordinate for each $j\ge0$. These measures annihilate analytic polynomials, hence have no singular part by the one-variable F. and M. Riesz theorem. On a Haar-null support of the singular marginal disintegrate against the sum of $\lambda_1$ and the marginal of $|\xi|$. Almost everywhere the fiber functionals agree on every analytic polynomial in $w$ and then on the disk algebra. Use a bounded disk inverse of $U(z,\cdot)$ there, of uniform cost by the disk theorem, and integrate the resulting inequality. No measurable choice of disk inverses is needed. Remove the singular part and renormalize, at variation cost $O(d)$, retaining $D_U=o(1)$.

For a fixed kernel the integral on the left of [(13.2.58)](#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion) is Lipschitz with constant two for the variation norm in $\lambda$. Indeed take a supremum over measurable choices of disk functions from a countable dense list and integrate the two linear terms against $\lambda$ and $\lambda_1$, respectively. Thus this removal and subsequent variation changes cost $o(1)$.

Now $\lambda_1\ll m$. Use [(39.1.9)](localization-and-domination.md#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional) to change $\lambda$ to a probability $\lambda'$ at variation cost $o(1)$ satisfying

$$
\left|\int UG\,d\lambda'\right|\le o(1)\|G\|_{L^2(\lambda')}.
$$

 Convolve both by the same strictly positive polynomial approximate identity in both coordinates. For the convolution of $\lambda'$ the last inequality persists with an arbitrarily small extra error, by applying it to rotations of $G$, using Cauchy–Schwarz, and bounding the root mean square change in the fixed row $U$ by continuity. This gives a regular test with $x=1$. Its variation distance to the convolution of $\lambda$ is still $o(1)$.

Finally for each individual $\lambda,r<1$ the integrated distance for its convolution converges to the original one uniformly in $\kappa$. Truncate $f(rw)$ uniformly after $J$ terms at cost at most $r^{J+1}/(1-r)$. For each $0\le j\le J$, the measure on the first circle obtained by pushing $w^j\lambda$ forward has an $L^1$ density. The corresponding smoothed densities converge in first norm by convolution and the scalar Fourier factors tending to one. This controls even arbitrary measurable choices of the coefficients of $f$, since they are bounded by one. The term with $\kappa$ only requires convergence of the first marginal in variation. Choose $J$ and then the smoothing separately in each test. This proves [(13.2.58)](#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion) without a common bandwidth.

These results are necessary conditions on failure tests. They do not give the non-strict endpoint or exclude failure.

<a id="section-conditional-atoms-and-growth-of-the-budget"></a>

## 13.3. Conditional atoms and growth of the budget

A bound polynomial in the size of a conditional point list gives a useful quantitative result even with uncovered mass. For laws at many dyadic scales, the combination of initial moment cancellation and local counting replaces a bound on the length of the list. A product probability also permits a column with simultaneous control at every first coordinate.

<a id="proposition-a-dyadic-polynomial-transfer-for-concentrated-weights"></a>

### Proposition 13.3.1. A dyadic polynomial transfer for concentrated weights

New unconditional conclusions include exact weighted Hilbert division for the real parts in [Proposition 13.3.1(iii)](#part-a-dyadic-polynomial-transfer-for-concentrated-real-parts-with-a-relative-degree-bound) with one budget for a fixed relative degree, including arbitrarily concentrated densities. This is the analytic real-part factor of [(25.1.7)](stopped-histories-and-physical-laws.md#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget), with an extra restriction on its Schur parameter. [Proposition 13.3.1(iv)](#part-a-dyadic-polynomial-transfer-for-concentrated-scope) specifies the limitation for [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

Use $A=A(\mathbb D^2)$ with the boundary supremum norm. For a finite positive measure $\sigma$ on the distinguished boundary let $H_\sigma$ denote the analytic closure in $L^2(\sigma)$. Use a row $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the full closed bidisk.

<a id="part-a-dyadic-polynomial-transfer-for-concentrated-a-positive-resolution-of-the-identity"></a>

#### (i) A positive resolution of the identity

For $0<x\le1,\ \theta=\arcsin\sqrt x$ and $k=1,2,4,\ldots$ put

$$
p_k(x)=\frac{\sin^2(k\theta)}{k\sin^2\theta},\qquad
 a_k(x)=x p_k(x)^2 .
$$

 Then $p_k$ is a real polynomial of degree at most $k-1$. Indeed $p_1=1$, and $p_{2k}=2p_k(1-kxp_k)$. One has

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-positive-resolution-of-the-identity"></a>

$$
\sum_{k}a_k(x)=1,\qquad
  \sum_k k a_k(x)\le 4/\sqrt x .
\tag{13.3.1}
$$

 For the first relation, telescope $a_k=p_k/k-p_{2k}/(2k)$. For the second use $0\le p_k\le\min(k,1/(kx))$. Up to $x^{-1/2}$, sum $x k^3$ with ratio eight. Beyond that threshold sum $1/(kx)$ with ratio one half. Both series in [(13.3.1)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-positive-resolution-of-the-identity) converge uniformly away from zero.

<a id="part-a-dyadic-polynomial-transfer-for-concentrated-a-transfer-with-one-analytic-product-condition"></a>

#### (ii) A transfer with one analytic product condition

Suppose $D$ is continuous, $0<D\le1$, and

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product"></a>

$$
g,1/g\in A,\quad v\in A,\quad |v|\le1,\quad vD\in A,
 \qquad |1-v|\le M|g|,\quad Q=D/|g|^2 .
\tag{13.3.2}
$$

 All boundary conditions are on the distinguished boundary. Here and below membership in $A$ for a boundary function means it is the restriction of an algebra element. There are countable lists $b_j,f_j\in A$ satisfying

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-2"></a>

$$
\sum_j b_j f_j=1,\qquad
 Q\sum_j|b_j|^2\le 1+8M,\qquad
 \sum_j|f_j|^2\le Q+8M.
\tag{13.3.3}
$$

 The sums converge uniformly for each fixed input. The constants are independent of the minimum of $D$, the norms of $g,1/g$ and any degree.

Take the dyadic terms

$$
b_k=g v^{k-1}p_k(D),\qquad
    f_k=v^k D p_k(D)/g .
$$

 These are analytic because $v^l D^i=v^{l-i}(vD)^i$ for $0\le i\le l$. The sums in the two inequalities over these terms are at most $1$ and $Q$ respectively. By [(13.3.1)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-positive-resolution-of-the-identity) the analytic remainder

$$
R=1-\sum_k b_k f_k=\sum_k a_k(D)(1-v^{2k-1})
$$

 has

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-3"></a>

$$
|R|\le 8\,|1-v|/\sqrt D,\qquad
                 \sqrt Q\,|R|\le 8M.
\tag{13.3.4}
$$

 For $M>0$ add $b_*=R/\sqrt{8M}, f_*=\sqrt{8M}$. For $M=0$ no extra term is needed. This proves [(13.3.3)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-2). The approximation by an analytic sum is useful here because the error itself has the required multiplier estimate.

For any probability $\sigma$ and $\int Q\,d\sigma=1$ the analogue of [(15.3.6)](fourier-support-and-analytic-square-functions.md#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test) with base $\sigma$ satisfies

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-4"></a>

$$
\mathcal L_\sigma(Q)\ge(1+8M)^{-2}.
\tag{13.3.5}
$$

 Indeed integrate the first identity of [(13.3.3)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-2) and pair the analytic projections of $Q\bar b_j$ with $f_j$. Cauchy–Schwarz gives the claim after dividing the $b$ list by $\sqrt{1+8M}$ and passing from finite sublists to the limit.

Suppose the base space permits division of **every** $h\in H_\sigma$ as $FY=h$, $Y\in H_\sigma^m$, $\|Y\|_\sigma\le K\|h\|_\sigma$. Then for every $h\in H_\sigma$ there exists $G\in H_{Q\sigma}^m$ with

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-5"></a>

$$
FG=h,\qquad
 \|G\|_{Q\sigma}^2\le
   K^2(1+8M)\int (Q+8M)|h|^2\,d\sigma .
\tag{13.3.6}
$$

 In fact divide all $f_j h$ in the base, obtaining $Y_j$, and sum $b_jY_j$. Pointwise Cauchy–Schwarz gives convergence in the target norm using the square summability of $Y_j$. Multiplication by $F$ is bounded, and the first relation in [(13.3.3)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-2) identifies the target. The two analytic closures coincide as sets for each positive continuous $Q$, without assuming uniform equivalence of their norms. If $Q\ge1$, the new division constant on the entire weighted space is at most $K(1+8M)$. This last assertion iterates for products, with cost the product of the factors. If $\sigma$ is a probability and $\int Q\,d\sigma=1$, the same constant works for $h=1$ with no lower bound on $Q$. For the corresponding algebra approximation errors take a slightly larger budget, or use approximation with rescaling.

<a id="part-a-dyadic-polynomial-transfer-for-concentrated-real-parts-with-a-relative-degree-bound"></a>

#### (iii) Real parts with a relative degree bound

Let $u\in A,\ \|u\|_\infty<1,\ u(0)=0$, and put

$$
q=\Re\frac{1+u}{1-u}=\frac{1-|u|^2}{|1-u|^2}.
$$

 For the target 1, if some integer $a\ge1$ satisfies $u^a|u|^2\in A$, use $D=1-|u|^2,\ g=1-u,\ v=u^a$. This gives $Q=q,\ M=a$ in [(13.3.2)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product). For division of arbitrary inputs with the Haar norm also controlled, assume $u^a\bar u\in A$. Use instead

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-real-parts-with-a-relative-degree"></a>

$$
D=\Re(1-u)/2,\quad g=(1-u)/2,\quad
      v=u^a,\qquad Q=1+q,\quad M=2a .
\tag{13.3.7}
$$

 Both sets of conditions hold, for example, if

<a id="equation-a-dyadic-polynomial-transfer-for-concentrated-weights-real-parts-with-a-relative-degree-2"></a>

$$
u=z^r w^s U(z,w),\quad r,s\ge1,\qquad
          \deg_z u\le ar,\quad\deg_w u\le as
\tag{13.3.8}
$$

 with $U$ a polynomial. Indeed $u^a$ cancels all the negative powers of $\bar u$. The first, weaker condition alone only requires the bounds $(a+1)r,(a+1)s$. In one active variable the corresponding single degree condition suffices. There are also nonpolynomial examples by inner substitution. For instance one may replace each coordinate in [(13.3.8)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-real-parts-with-a-relative-degree-2) by a finite Blaschke product of that coordinate preserving zero.

Take $\sigma=m_2$. The unweighted bidisk $H^2$ theorem of [Theorem 22.1.2](fourier-projections-and-rectangles.md#theorem-logarithmic-dependence-on-the-number-of-distinct-rows-or-columns) with $k=1$ (see [§22.1(xviii)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-projections-that-fail-to-commute)) supplies $K=K_0(\delta,m)$, with a smaller fixed gap if needed. In [(13.3.8)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-real-parts-with-a-relative-degree-2) the denominator may approach zero without restriction. We get exact Hilbert division for 1 in $q\,dm_2$ with budget $K_0(1+8a)$, and division for every input of $H_{(1+q)m_2}$ with constant $K_0(1+16a)$. The latter statement gives a common solution controlling both Haar and $q$. Neither budget depends on $r,s$, absolute degrees, peak sizes or the data of the parent.

These bounds remain true with any base probability representing evaluation at zero which admits the assumed all-input estimate. Such a probability integrates $q$ to one by analyticity. More generally [(13.3.6)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-5) applies to any base, with the displayed integral. For limits of strict parameters no assertion about division on a singular weak limit follows by simply interchanging the varying solution and the measure.

<a id="part-a-dyadic-polynomial-transfer-for-concentrated-scope"></a>

#### (iv) Scope

The sign of the frequencies matters. A mixed expression $u(z,\bar w)$ from the moment factor in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) need not be analytic. In general $1-u$ is unavailable as the invertible $g$ in [(13.3.2)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product). The example $P_t(z\bar w)$ in [(15.3.6)](fourier-support-and-analytic-square-functions.md#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test) rules out a uniform [(13.3.2)](#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product) for all those densities over Haar. For the products of [(25.1.7)](stopped-histories-and-physical-laws.md#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget), exact all-input division on an arbitrary moment base is unavailable, and arbitrary real parts need not satisfy the product condition on $u$. Thus these results give neither unrestricted [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) nor strictness under failure.

Numerical checks independent of the proof used 10007 samples with $\sqrt D$ between $e^{-14}$ and one and 48 dyadic indices starting at one. The largest mass error was below $1.1\cdot10^{-15}$, with observed $\sqrt D\sum k a_k\le1.296$. For $u=(1-2^{-9})[(z^b w^r+z^r w^b)/4+(zw)^r/2]$ and $(r,b)=(1,3),(2,4),(3,7)$, on a square grid of side 192 the largest Fourier coefficient outside the predicted nonnegative degree ranges of $b_k,g f_k$, $k=1,2,4$, was less than $4\cdot10^{-16}$. The same grid overestimates the mean of $q$ by as much as 0.324 at peak height 1023. The mean used in the theorem is obtained analytically.

<a id="proposition-a-positive-factor-and-a-moving-polynomial-remainder"></a>

### Proposition 13.3.2. A positive factor and a moving polynomial remainder

Two unconditional lemmas for a conditional Schur polynomial with support in a band $[s,D]$, at cost depending on $A_0\ge D/s$. There is no sparsity or rotation condition inside the band.

<a id="part-a-positive-factor-and-a-moving-weighted-base-estimate"></a>

#### (i) Weighted base estimate

Use the operator $T_B$ of [(11.5.8)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative), at a fixed first coordinate. In particular

$$
(T_B h)_j=\sum_{k\ge0}\beta((j+1)/(k+1)) B_{j-k}h_k.
$$

 Here $B$ is bounded, $\beta$ is smooth, one on the negative half-line and zero from $1/2$ onwards. If $Q$ is an analytic polynomial of degree at most $D\ge1$, then

<a id="equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate"></a>

$$
\|T_B(Qh)-Q T_B h\|_2
  \le C\|B\|_\infty \|Q\|_\infty
       \left(\sum_{k\ge0}|h_k|^2
                      \frac{D^2}{(k+1+D)^2}\right)^{1/2}.
\tag{13.3.9}
$$

 The cost does not involve an absolute coefficient sum of $Q$.

For $k+1<D$ use the ordinary bound on $T_B$ twice. On the remaining inputs, for the monomial $w^l$, remove the output shift $w^l$. The difference symbol left after dividing out $D/(k+1)$ is

$$
a(x;j,k)=\frac{k+1}{D}
    \left[\beta\left(\frac{j+1+Dx}{k+1+Dx}\right)
                     -\beta\left(\frac{j+1}{k+1}\right)\right],
                       \quad x=l/D .
$$

 Cut it off smoothly on $-1/4<x<5/4$, unchanged on $[0,1]$, and expand in a Fourier series of period four in $x$. The coefficient $a_n(j,k)$ obeys the elementary frequency estimate in the proof of [(11.5.9)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative-2) with bounds $C(1+|n|)^{-2}$. To see this, on each piece $k+1\asymp N$ write the difference by integration of the derivative along $0\le t\le1$ at displacement $tDx$. The integrand after the prefactor is

$$
x\,\frac{(k+1)(k-j)}{(k+1+tDx)^2}
                \beta'\left(\frac{j+1+tDx}{k+1+tDx}\right).
$$

 On its support $k+1+tDx\asymp N,\ k-j\asymp N,\ |j+1|\lesssim N$. The derivatives in the two rescaled frequencies up to order ten and two additional $x$-derivatives are uniformly bounded. For the extension across $k+1=D$, insert a smooth cutoff which is one for $(k+1)/D\ge1$ and zero for $(k+1)/D\le 1/2$, before enforcing the hard input cutoff. Integration by parts twice in $x$ proves the claimed bounds. Consequently the operator with entries $a_n(j,k)B_{j-k}$ costs $C(1+|n|)^{-2}\|B\|_\infty$. Reinstating the shifts and summing first over $l$ multiplies this output by $Q(e^{2\pi i n/(4D)} w)$. Sum over $n$ and use $D/(k+1)\le2D/(k+1+D)$ on the retained inputs. This proves [(13.3.9)](#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate), first on polynomials and then by density.

For any analytic Schur function $a$ divisible by $w^s$, $s\ge1$, one has

<a id="equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-2"></a>

$$
\left(\sum_{k\ge0}\frac{|h_k|^2}{(1+\lfloor k/s\rfloor)^2}
               \right)^{1/2}\le 4\|(1-a)h\|_2 .
\tag{13.3.10}
$$

 Indeed let $J$ be the positive diagonal with entries $j_n=1/(1+n)$ on successive blocks of length $s$ starting at block zero. The squared norm of $ah$ in blocks zero through $n$ is bounded by that of $h$ through $n-1$, with the empty input zero. Sum with weights $j_n-j_{n+1}$ to get

$$
\tfrac12\|Jh\|^2\le
 \langle Jh,h\rangle-\langle J(ah),ah\rangle
                  \le 2\|Jh\|\|(1-a)h\| .
$$

 Here $j_n-j_{n+1}\ge j_n^2/2$, and the upper bound expands the quadratic at $h$, dropping a nonpositive term.

Now let $\Theta(w)=\sum_{s\le j\le D}a_j w^{-j}$ with modulus at most one, $1\le s\le D\le A_0s$. Use

$$
W=2(1-\Re\Theta),\qquad W\ge |1-\Theta|^2 .
$$

 There is an analytic polynomial $Q$ of degree at most $D$ with $|Q|^2=W$, $\|Q\|_\infty\le2$. For instance factor the nonnegative trigonometric polynomial by pairing reciprocal conjugate roots and taking half the multiplicity at circle zeros, then adjust a positive scalar. Apply [(13.3.10)](#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-2) with $a=\bar\Theta$. Since $D/(k+1+D)\le C A_0/(1+\lfloor k/s\rfloor)$, [(13.3.9)](#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate) and the ordinary bound on $T_B(Qh)$ give

<a id="equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-3"></a>

$$
\|T_B h\|_{L^2(W)}
               \le C A_0\|B\|_\infty\|h\|_{L^2(W)} .
\tag{13.3.11}
$$

 No analytic dependence of $Q$ on the first coordinate is required. Thus the **same** bidisk division operator $\mathcal T$ of [(11.5.13)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-division), for fixed parent length $m$ and closed bidisk gap $\delta$, divides analytic cycles with bound $C_{m,\delta}A_0$ in the integrated $W$ norm. Indeed its two other fields have the pointwise bounds of [(11.5.13)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-division), and [(13.3.11)](#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-3) applies entrywise at almost every first coordinate. This also works for positive mixtures of such weights. Only ordinary product Hardy inputs are needed here.

<a id="part-a-positive-factor-and-a-moving-boundary-norm-of-the-polynomial-part"></a>

#### (ii) Boundary norm of the polynomial part

Assume now $\|\Theta\|_\infty<1$. Put

<a id="equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part"></a>

$$
P(w)=w^D(1-\Theta(w)),\quad
   p=\Re\frac{1+\Theta}{1-\Theta},\qquad
                  |P|^2(1+p)=W .
\tag{13.3.12}
$$

 All roots of $P$ are inside the disk by the strict inequality on the circle. Its degree is $D$, including when the coefficient at $w^{-D}$ vanishes. Let $R_P h$ be the remainder polynomial of degree $<D$ which agrees with an analytic $h$ at the roots to their multiplicities. For $h\in H^2$ this is well-defined. With $E$ the orthogonal projection to indices $0,\ldots,D-1$,

<a id="equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2"></a>

$$
R_P h= E\big[(1-\Theta)E(h/(1-\Theta))\big].
\tag{13.3.13}
$$

 Indeed $h/P$ decomposes into its analytic part and its strictly negative Fourier part. Multiplication by $P$ of the negative part is analytic of degree $<D$, being $h$ minus $P$ times the analytic part. In its nonnegative coefficients only the first $D$ negative terms can occur. This proves [(13.3.13)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2).

The first $s-1$ positive coefficients of $p$ vanish and it has mean one. On each block of $s$ consecutive powers the $p$-norm is the Haar norm. Hence

<a id="equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-3"></a>

$$
\|b\|_{1+p}\le \sqrt{1+\lceil A_0\rceil}\|b\|_2
                   \qquad(\deg b<D).
\tag{13.3.14}
$$

 Also

<a id="equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-4"></a>

$$
\|R_P h\|_2\le C(A_0)\|h\|_{1+p}.
\tag{13.3.15}
$$

 Indeed $E(ph)$ has norm at most $\sqrt{\lceil A_0\rceil}\|h\|_p$ by duality with the polynomials in [(13.3.14)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-3). The difference from $E(h/(1-\Theta))$ is $E(h\sum_{j\ge1}\bar\Theta^j)$, of norm at most $\lceil A_0\rceil\|h\|_2$ by the starting frequency. Use [(13.3.13)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2). Here the subscripts $p,1+p$ refer to weights.

<a id="part-a-positive-factor-and-a-moving-only-the-roots-near-the-outer-circle-cost-extra"></a>

#### (iii) Only the roots near the outer circle cost extra

There are $c_0>0,C<\infty$ depending only on $A_0$ such that for $0<c\le c_0$ the roots with

$$
e^{-2c/D}\le |b|<1
$$

 are simple and number at most $C$ in each of the $D$ equal angular cells. Moreover

<a id="equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer"></a>

$$
\|R_P h\|_2\le C(c,A_0)\|h\|_2+
       C(A_0)\left(\frac1D\sum_{e^{-2c/D}\le |b|<1}
                                  |h(b)|^2\right)^{1/2}.
\tag{13.3.16}
$$

 In particular the second constant is independent of $c$. All statements are for a single boundary fiber and permit arbitrarily many or multiple roots farther inside.

Here are details. In the chart $w=\exp(i\alpha-\lambda/D)$ the polynomial in $w^{-1}$ becomes the entire function $T(\lambda)=\Theta(\exp(i\alpha-\lambda/D))$, with

$$
|T(\lambda)|\le
 \begin{cases}e^{\Re\lambda/A_0},&\Re\lambda\le0,\\
               e^{\Re\lambda},&\Re\lambda\ge0 .
 \end{cases}
$$

 Use the zero of order $s$ at zero in the reciprocal variable and the usual polynomial growth outside the disk. This family, including all rotations $\alpha$, has compact closure for locally uniform convergence by Cauchy's estimates. At a point on the imaginary axis with $T=1$, differentiation from the left gives $\Re T'\ge1/A_0$, also for every limit. Thus every zero of $1-T$ in a sufficiently thin closed strip $0\le\Re\lambda\le 3c_0$ has $|T'|\ge1/(2A_0)$. Otherwise translate vertically and pass to a limit as the strip shrinks. Uniform bounds for second derivatives give uniform separation of these zeros. This proves the root assertions and

$$
|(1-\Theta)'(b)|\ge D/(2A_0|b|).
$$

 After decreasing $c_0$ if necessary, the integral of $|1-T|^{-1}$ over $0\le\Re\lambda\le2c_0$ and any imaginary interval of length $2\pi$ is uniformly bounded. Indeed a contrary sequence after translation has a limit with only finitely many simple zeros on this rectangle. On small disks about them the approximating functions factor as distance to a nearby simple zero times a factor bounded below in modulus, by uniform convergence on the disk boundaries and the zero count. Off the disks there is a positive lower bound. The reciprocal distance is area integrable.

Pair the inner projection $E(h/(1-\Theta))$ in [(13.3.13)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2) with a polynomial $b_0$ of degree $<D$, $\|b_0\|_2=1$. The pairing is the circle integral, with factor $1/(2\pi i)$, of

$$
\frac{h(w)b_0^\sharp(w)}{1-\Theta(w)}\,\frac{dw}{w},
         \qquad b_0^\sharp(w)=\overline{b_0(1/\bar w)} .
$$

 Use polynomial $h$ first. Move the circle to $|w|=e^{-x/D}$, and average over $c\le x\le 2c$. Radii through poles are omitted, a null set. The residues have total absolute value at most

$$
\frac{2A_0}{D}\sum_{b}|h(b)b_0^\sharp(b)|.
$$

 The sum is over the stated outer roots. The mean of the squared cell suprema of $b_0^\sharp$ on the entire annulus $e^{-2c_0/D}\le |w|\le1$ is bounded by $C(A_0)$. For clarity, in the reciprocal conjugate plane, use disks of radius a fixed small multiple of $1/D$ around maximizing points, one per cell. They have bounded overlap, and the integral of $|b_0|^2$ on their union is at most $C/D$ by radial integration and the degree. The submean bound proves the assertion. Similarly on the smaller annulus $c\le x\le2c$ the mean squared cell suprema of $h$ are bounded by $C(c,A_0)\|h\|_2^2$, using disks of radius a sufficiently small multiple of $c/D$ inside the disk. The averaged inner circle integral on each cell is bounded by $C(c,A_0)/D$ times the product of these two suprema, by the reciprocal integral in the chart. Cauchy–Schwarz for cells and for residues now proves [(13.3.16)](#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer) via [(13.3.13)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2). Pass to $H^2$ by polynomial approximation for each fixed strict parameter.

For numerical checks with $(s,D)=(1,3),(9,24),(32,68),(51,103)$, take coefficients $0.42,0.31,0.25$ at the low, middle and high indices and random normalized complex polynomials of length $3D$. A grid of 262144 nodes gave coefficient discrepancy below $3.1\cdot10^{-15}$ between [(13.3.13)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2) and ordinary polynomial division, and errors below $2.3\cdot10^{-15}$ in [(13.3.12)](#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part). Coarser grids at sharper peaks exhibited substantial aliasing. No sampled assertion is used for [(13.3.16)](#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer).

<a id="proposition-summing-separated-conditional-corrections"></a>

### Proposition 13.3.3. Summing separated conditional corrections

A proof for an unbounded number of conditional laws with widely separated first moments. Neither the number of laws nor the total number of atoms enters the budget. The scale separation below is a hypothesis.

<a id="part-summing-separated-conditional-corrections-statement"></a>

#### (i) Statement

Let $A=A(\mathbb D^2)$. The row $F\in A^{1\times m}$ has $\delta\le |F|\le1$ on the closed bidisk. Fix $m,\delta$, an integer $b\ge1$ and $0<\epsilon<1$. There exist constants $L,K<\infty,\ a>0,\ 0<\eta<1/4$ with the following property. Let $a_i>0,\ \sum_{i=1}^l a_i=1$, and let $d_i$ be positive integers with

<a id="equation-summing-separated-conditional-corrections-statement"></a>

$$
d_{i+1}\ge L d_i/a_i\qquad (i<l).
\tag{13.3.17}
$$

 Let $\nu_i\in\mathcal P_z$ have conditional measures $\nu_{i,z}$ with moments of orders $1,\ldots,d_i-1$ zero. Only the positive conditional moments of higher orders are required to be analytic in $z$, as is automatic in $\mathcal P_z$. Use $m_2$ for product Haar. If each $\nu_{i,z}$ has at most $b$ atoms per equal angular $d_i$-cell and is supported on these atoms, then

<a id="equation-summing-separated-conditional-corrections-statement-2"></a>

$$
\exists G\in A^m:\quad \|G\|_\infty\le K,\qquad
       \|1-FG\|_{L^2(m_2+\sum_i a_i\nu_i)}\le\epsilon .
\tag{13.3.18}
$$

 For example the equal laws on $w^{d_i}=q_i(z)$, with arbitrary scalar inner functions $q_i$, qualify. No common refinement, nesting, or bound on the first-variable frequencies is needed.

More generally let $\rho=\eta^2/(2b)$ and $c=\eta^2\rho/8$. In place of the atomic assumption one can require both

<a id="equation-summing-separated-conditional-corrections-statement-3"></a>

$$
\begin{aligned}
 e_{b,d_i}(F,\nu_i)&\le a,\\
 \nu_i\{(z,w): \nu_{i,z}(I(w,c a_i/d_i))<\rho/d_i\}
                  &\le\eta^2,
 \end{aligned}
\tag{13.3.19}
$$

 where $I(w,u)$ is the arc of angular radius $u$. The first line uses [(13.2.47)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle). Thus only $b$ representative row values per cell at each $z$ are needed, up to an integrated first-power error. In the atomic case the first line holds with zero error, and the total mass on atoms smaller than $\rho/d_i$ is at most $b\rho$. The parameters $\eta$ and $a$ can be chosen before $L$, independent of the laws.

<a id="part-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation"></a>

#### (ii) Analytic polynomials in the opposite orientation

Write

$$
H_i(z,v)=1+2\sum_{j\ge1}\nu_{i,z}(w^j)v^j,\qquad
             C_i=\frac{H_i}{H_i+(\eta a_i)^{-1}}.
$$

 Here the coefficients denote their bounded analytic extensions. At almost every first boundary point, $\Re H_i$ is the Poisson average of $\nu_{i,z}$ at the conjugate of $v$. Positivity extends to the interior by the Poisson formula in $z$. Consequently

$$
|C_i|^2+|1-C_i|^2\le1,\qquad
       C_i(z,0)=(1+(\eta a_i)^{-1})^{-1}\le\eta a_i.
$$

 At $v=(1-u_i)\bar w,\ u_i=c a_i/d_i$, outside the exceptional set in [(13.3.19)](#equation-summing-separated-conditional-corrections-statement-3), the Poisson lower bound gives $\Re H_i\ge \rho/(2d_i u_i)$ and $|1-C_i|\le\eta/4$.

Smooth $C_i(z,(1-u_i)v)$ in the circle variable $v$ with a nonnegative polynomial kernel of integral one. One can reach uniform error $\le\eta/4$ at degree $N_i\le C_{\eta,b} d_i/a_i$. Indeed the angular derivative is at most $2/u_i$ by Cauchy. The square of the Fejér kernel of degree $J-1$, normalized to integral one, has first absolute angular moment $O(1/J)$ by its central lower bound and the estimate $C J/(1+J|t|)^4$ after normalization. The disk $|2C_i-1|\le1$ is convex. Evaluating the resulting polynomial at $v=\bar w$ gives $A_i$, with bounded analytic coefficients in $z$. Write $b_i=1-A_i$. We have

<a id="equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation"></a>

$$
|A_i|^2+|b_i|^2\le1,\quad (A_i)_0\le\eta a_i,\quad
               \|b_i\|_{\nu_i}\le2\eta ,
\tag{13.3.20}
$$

 where the subscript $0$ means constant in the second variable, a nonnegative number here. Norms on measures without an exponent are second-power norms.

Put

$$
B_i=\prod_{k<i} b_k,\qquad S_i=B_i A_i^2 .
$$

 By $|A_i|^2\le2(1-|b_i|)$,

<a id="equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2"></a>

$$
\sum_{k=p}^q |S_k|\le 2(|B_p|-|B_{q+1}|)\le2|B_p|.
\tag{13.3.21}
$$

 Take $L$ large compared with $C_{\eta,b}$. Then $\sum_{k<i}N_k<d_i$, by geometric summation using [(13.3.17)](#equation-summing-separated-conditional-corrections-statement), and $\int B_i\,d\nu_i=\prod_{k<i}(b_k)_0\ge1-\eta$ by the first moment gap. Hence $\|1-B_i\|_{\nu_i}\le\sqrt{2\eta}$. For $k<i$, [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2) bounds the sum by $2(1-|B_i|)$. For $k>i$ it bounds the sum by $2|b_i|$. Thus

<a id="equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-3"></a>

$$
\|1-S_i\|_{\nu_i}
       +\Big\|\sum_{k\ne i}|S_k|\Big\|_{\nu_i}\le C\sqrt\eta .
\tag{13.3.22}
$$

<a id="part-summing-separated-conditional-corrections-one-simultaneous-analytic-column"></a>

#### (iii) One simultaneous analytic column

Fix a small $\tau>0$. By [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2), for small enough $a$ the first line of [(13.3.19)](#equation-summing-separated-conditional-corrections-statement-3) gives Laurent columns

$$
Q_i\in w^{-r_i}A^m,\quad r_i\le C_\tau d_i,\quad
         \|Q_i\|_\infty\le C_\tau,\quad
         \|1-FQ_i\|_{\nu_i}\le\tau.
$$

 Use [(15.3.17)](fourier-support-and-analytic-square-functions.md#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs) to choose $U\in A^m$ with

$$
\|U\|_\infty\le C_\xi,\quad H=1-FU,\quad
          \|H\|_\infty\le C_0,\quad\|H\|_{m_2}\le\xi .
$$

 Crucially $C_0$ is independent of $\xi$. Let $T_i$ be the smooth multiplier in $w$ equal to one up to absolute frequency $M_i=\lceil C_{\eta,b,\tau}' d_i/a_i\rceil$ and zero from $2M_i$, with uniformly bounded kernel first norm. Choose the constant so $M_i\ge \sum_{k<i}N_k+2N_i+r_i$. Increase $L$ to guarantee $2M_i<d_{i+1}$ for $i<l$.

Consider

<a id="equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column"></a>

$$
G=U+\sum_i S_i Q_i (H-T_iH).
\tag{13.3.23}
$$

 All terms are analytic in $w$ since the last factor has no powers through $M_i$. The norm is bounded by $C_\xi+C C_\tau C_0$ by [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2). Each summand is a finite sum of bounded analytic $z$-coefficients times algebra functions, by dividing the last factor by the needed power of $w$. Such a column can be radially smoothed in $z$ with this same uniform bound. It then belongs to the bidisk algebra, with convergence for all $w$ at almost every $z$ by the finite description and uniform continuity of the algebra factors. Every law used here has first marginal Haar, so it suffices to prove the estimates with slack before this last approximation.

For each $i$, by [(13.3.22)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-3) and $1-S_i FQ_i=(1-FQ_i)+(1-S_i)FQ_i$,

<a id="equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column-2"></a>

$$
\|1-FG\|_{\nu_i}
          \le C_0\tau+C C_\tau(C_0\sqrt\eta+\|T_iH\|_{\nu_i}).
\tag{13.3.24}
$$

 Powers in any block of length $d_i$ are orthonormal conditionally. The first such block of $T_iH$ therefore has squared norm at most $\xi^2$. For the remaining blocks first take their norms and then use Cauchy–Schwarz. With $H_j(z)$ the coefficients this gives

<a id="equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column-3"></a>

$$
\sum_i a_i\|T_iH\|_{\nu_i}^2
  \le 2\xi^2+C_{\eta,b,\tau}
              \sum_i \sum_{d_i\le j<2M_i}\|H_j\|_2^2
  \le C'_{\eta,b,\tau}\xi^2 .
\tag{13.3.25}
$$

 Here the number of remaining blocks is $O_{\eta,b,\tau}(1/a_i)$, and the frequency intervals are disjoint. For Haar use [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2), boundedness of $H,T_iH$, and $\int\sum |S_i|\,dm_2\le\sum\int |A_i|^2dm_2 \le\sum (A_i)_0\le\eta$. Thus $\|1-FG\|_{m_2}\le\xi+C C_\tau C_0\sqrt\eta$. Choose $\tau$ first, then $a,\eta$, next $L$ and finally $\xi$, proving [(13.3.18)](#equation-summing-separated-conditional-corrections-statement-2). All of these choices are uniform in the number and the masses of the laws.

This argument leaves open dense sequences of interacting scales and arbitrary conditional measures.

<a id="proposition-fixed-ratios-for-many-conditional-laws"></a>

### Proposition 13.3.4. Fixed ratios for many conditional laws

The factor $1/a_i$ in [(13.3.17)](#equation-summing-separated-conditional-corrections-statement) can be removed in the atomic case. This uses two changes, a variation estimate for the product and a summation by frequency shells. The required ratio can still depend on the tolerance.

<a id="part-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-reference-measures"></a>

#### (i) A form allowing different test and reference measures

Use the parent rows and normalization of [(13.3.18)](#equation-summing-separated-conditional-corrections-statement-2). Let $a_i>0,\ \sum a_i\le1,\ d_{i+1}\ge Ld_i$. For each $i$ let $\sigma_i\in\mathcal P_z$ have at most $b d_i$ conditional atoms and be supported on them, and let $\nu_i$ have first marginal Haar and its first $d_i-1$ conditional moments zero. The reference law $\sigma_i$ need not have that gap. Set

<a id="equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and"></a>

$$
t_i=\sum_k 2^{-|i-k|}a_k,\qquad
       t_i\ge a_i,\quad\sum t_i\le3,\quad
                    1/2\le t_{i+1}/t_i\le2.
\tag{13.3.26}
$$

 These numbers may be computed before passing to a subcollection, for which one uses the original indices and ratios. More generally it suffices that the sequence $d_i/t_i$ increase by factors of at least 4, that $t_i\ge a_i$, and $\sum t_i\le 3$.

Suppose, at fixed $\tau>0$, that there are Laurent columns $Q_i\in w^{-r_i} A^m,\ r_i\le C_\tau d_i,\ \|Q_i\|_\infty \le C_\tau,\ \|1-FQ_i\|_{\nu_i}\le\tau$. If $\eta\in(0,1/4)$ and for some fixed $\rho>0$

<a id="equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-2"></a>

$$
\nu_i\{(z,w):\sigma_{i,z}(I(w,c t_i/d_i))<\rho/d_i\}
          \le\eta^2,\qquad c=\min(1/10,\eta^2\rho/8),
\tag{13.3.27}
$$

 then for every $\xi>0$ there is an analytic column $G$ with the estimates

<a id="equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3"></a>

$$
\begin{aligned}
  \|G\|_\infty&\le C_\xi+C C_\tau C_0,\\
  \|1-FG\|_\infty&\le R_\tau=C_0(1+C C_\tau),\\
  \|1-FG\|_{m_2}&\le \xi+C C_\tau C_0\sqrt\eta,\\
  \left(\sum_i a_i\|1-FG\|_{\nu_i}^2\right)^{1/2}
      &\le C_0\tau+C C_\tau C_0\sqrt{\eta+b/L}
                 +C_{\eta,\rho,\tau}\xi .
 \end{aligned}
\tag{13.3.28}
$$

 Here $L\ge8$, constants $C$ are absolute after fixing the smooth cutoff, and any desired slack allows $G\in A^m$. In particular the bound $R_\tau$ is independent of $\eta,\rho,\xi,L$ and the number of laws.

For $\sigma_i=\nu_i$ with at most $b$ atoms per $d_i$-cell the $Q_i$ follow from [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2) as in [(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column). In [(13.3.27)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-2) take $\rho=\eta^2/(2b)$. Choosing $\tau,\eta$ small, then $L$ large **independently of all $a_i$**, and finally $\xi$ small gives [(13.3.18)](#equation-summing-separated-conditional-corrections-statement-2) for these fixed ratios.

<a id="part-fixed-ratios-for-many-conditional-laws-products-of-the-masks"></a>

#### (ii) Products of the masks

Use $H_i$ from [Proposition 13.3.4(ii)](#part-fixed-ratios-for-many-conditional-laws-products-of-the-masks) of [(13.3.20)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation) with reference $\sigma_i$ and $C_i=H_i/(H_i+(\eta t_i)^{-1})$. Take the same positive polynomial averages at radii $1-c t_i/d_i$, obtaining $A_i$ of degrees $N_i\le C_{\eta,\rho}d_i/t_i$. By [(13.3.27)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-2) the estimates [(13.3.20)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation) hold on $\nu_i$, with $t_i$ in place of $a_i$ in the constant term. Retain $b_i=1-A_i,\ B_i=\prod_{k<i}b_k,\ S_i=B_i A_i^2$.

On each fiber $b_k$ is a convex average of rational functions in $v=\bar w$ of degree $\le b d_k$, bounded by one on the closed disk and holomorphic across it. Indeed $H_k$ is a sum of at most that many simple fractions with common denominator of that degree. The fraction defining $1-C_k$, radial evaluation and rotation preserve the bound on the degree. Consequently $B_i$ is a convex average of such functions $R$ of degree $D_i\le b\sum_{k<i}d_k$, using independent rotations. Each has $R(0)=\prod_{k<i}(b_k)_0\ge1-3\eta$.

For a conditional law $\nu_{i,z}$, an arc $I$ has mass at most $C(m(I)+1/d_i)$, by integrating a centered Fejér kernel of degree $d_i-1$ and covering the arc by arcs of length $1/d_i$. For $f=1-\Re R\in[0,2]$ each upper level set is either empty, the whole circle, or a union of at most $2D_i$ arcs, by clearing the strictly positive squared denominator. Thus by integration over levels, for $i>1$ (with a constant $R$ handled directly),

$$
\int f\,d\nu_{i,z}
             \le C\int f\,dm+C D_i/d_i\le C(\eta+b/L).
$$

 It follows that $\|1-B_i\|_{\nu_i}^2\le 2\int(1-\Re B_i)d\nu_i \le C(\eta+b/L)$, also true for $B_1=1$. Now [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2)–[(13.3.22)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-3) hold with error $C\sqrt{\eta+b/L}$. Using only the degree after polynomial smoothing would have lost the factor $1/t_k$.

<a id="part-fixed-ratios-for-many-conditional-laws-the-overlapping-frequencies"></a>

#### (iii) The overlapping frequencies

Use [(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column) with smooth cutoffs of size $M_i=\lceil C_{\eta,\rho,\tau}' d_i/t_i\rceil$. The constant can be chosen so that $M_i$ has successive ratios at least two and $M_i\ge r_i+2N_i+\sum_{k<i}N_k$. Only the $L^2$ summation [(13.3.25)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column-3) remains to check.

Write $H^{[j]}$ for the part of $H=1-FU$ at powers $2^j\le k<2^{j+1}$ of $w,\ j\ge0$, and $u_j=\|H^{[j]}\|_{m_2}$. Separate $k<d_i$ at cost $\xi$ for each $i$. In each shell meeting $[d_i,2M_i)$, partition its remaining powers into blocks of length $\le d_i$, apply conditional orthonormality on each and Cauchy–Schwarz over blocks. The cost in norm, including $\sqrt{a_i}$, is at most

$$
C\sqrt{a_i\,2^j/d_i}\,u_j
                    \le C_{\eta,\rho,\tau}\sqrt{2^j/M_i}\,u_j .
$$

 As $2^j<2M_i$, these last coefficients have bounded row sums. They have bounded column sums by the geometric increase of the $M_i$. Two applications of Cauchy–Schwarz, or the matrix Schur test, give

<a id="equation-fixed-ratios-for-many-conditional-laws-the-overlapping-frequencies"></a>

$$
\sum_i a_i\|T_i H\|_{\nu_i}^2
                                \le C_{\eta,\rho,\tau}\xi^2.
\tag{13.3.29}
$$

 This avoids a logarithm in the smallest weight. All other estimates are as in [(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column)–[(13.3.25)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column-3), with the Haar bound using $\sum_i(A_i)_0\le3\eta$. For the supremum of the residual, bound $H$ by $C_0$, $H-T_iH$ by $C C_0$ and use [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2). This proves [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3).

The error $b/L$ here comes from overlaps with previous rational masks on the new conditional support. Neither the proof nor the statement gives [(13.3.18)](#equation-summing-separated-conditional-corrections-statement-2) for an arbitrary prescribed small ratio such as two.

<a id="proposition-multiple-widths-in-the-separated-sampling-estimate"></a>

### Proposition 13.3.5. Multiple widths in the separated sampling estimate

This gives a direct uniform estimate in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) for a number of independently broadened conditional laws that need not be bounded. The argument uses the residual bound in [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3) twice. The separation required is independent of the widths and mixture weights.

<a id="part-multiple-widths-in-the-separated-sampling-result"></a>

#### (i) Result

Fix $b,m,\delta,C_1$ and $0<\epsilon<1$. Let $\sigma_i\in\mathcal P_z$ be supported conditionally on at most $b$ points per equal angular $d_i$-cell with the first $d_i-1$ conditional moments zero. Take $a_i>0,\ \sum_i a_i\le1$. Put $J_T(x)=T/(1+T\,{\rm dist}(x,1))^2$. There exist finite constants $L,K$, depending only on the fixed parameters, such that if

<a id="equation-multiple-widths-in-the-separated-sampling-estimate-result"></a>

$$
d_{i+1}\ge Ld_i,\quad 1\le T_i\le N,\qquad
    J_N*\lambda_z \le C_1\big(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\big)
\tag{13.3.30}
$$

 then for every parent row $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le|F|\le1$ throughout the closed bidisk,

<a id="equation-multiple-widths-in-the-separated-sampling-estimate-result-2"></a>

$$
g\in A_{\Gamma_N}^m,\qquad
      \|g\|_{L^2(\lambda)}\le K,\quad
      \|1-\widetilde Fg\|_{L^2(\lambda)}\le\epsilon
\tag{13.3.31}
$$

 is attainable. Here $N\ge2,\ T_i$ are integers, $\lambda$ has first marginal Haar and is carried on $w^N=z^{N+1}$, and use the usual curve parametrization. As in [(15.3.25)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in), one can use the conditional grid probabilities

<a id="equation-multiple-widths-in-the-separated-sampling-estimate-result-3"></a>

$$
N^{-1}\left(1-\sum_i a_i+
             \sum_i a_i(\Phi_{T_i-1}*\sigma_{i,z})(\omega)\right)
              \quad(\omega^N=z^{N+1}).
\tag{13.3.32}
$$

 Indeed convolution with $J_N$ and the discrete kernel bound of [(15.3.25)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in) prove [(13.3.30)](#equation-multiple-widths-in-the-separated-sampling-estimate-result) with an absolute constant.

For the proof define the nonnegative normalized polynomial

$$
V_T(e^{it})=\frac{|\sum_{j=0}^{T-1}e^{-j/T} e^{ijt}|^2}
                     {\sum_{j=0}^{T-1}e^{-2j/T}}\asymp J_T(e^{it}).
$$

 Use the geometric sum and $1-e^{-1}\le|1-e^{-1+iTt}|\le2$. Write $p_i=V_{T_i}*\sigma_{i,z},\ d\nu_i=p_i\,dm_2$. We prove a common ambient bound and any prescribed residual norm in $m_2+\sum_i a_i\nu_i$. The sampling proof of [(15.3.24)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling-2), [Proposition 13.3.5(ii)](#part-multiple-widths-in-the-separated-sampling-one-broadened-conditional-law-with-an-ambient-bound), applies verbatim with that measure in the estimate of the smooth cutoff, giving [(13.3.31)](#equation-multiple-widths-in-the-separated-sampling-estimate-result-2) at the adjusted tolerance.

<a id="part-multiple-widths-in-the-separated-sampling-one-broadened-conditional-law-with-an-ambient-bound"></a>

#### (ii) One broadened conditional law with an ambient bound

Omit $i$ temporarily. The first moment gap gives $\sigma_z(I)\le C(m(I)+1/d)$ on every arc, as in [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3). Consequently $p\le C(1+T/d)$ by integration in concentric dyadic shells. Also $\nu\in\mathcal P_z$ and has the same gap by convolution. If $T\le d$, then $p=1$. Suppose $T>d$. We show that for every $\tau>0$ one can choose

<a id="equation-multiple-widths-in-the-separated-sampling-estimate-one-broadened-conditional-law-with-an"></a>

$$
Q\in A^m,\qquad\|Q\|_\infty\le C_\tau,\qquad
                    \|1-FQ\|_{\nu}\le\tau,
\tag{13.3.33}
$$

 where $C_\tau$ may depend on $b,m,\delta$ but is independent of $T,d$.

First divide $w^T$ approximately. At most $C_b(1+B)d$ cells of the $T$-grid meet the arcs of radius $B/T$ around the atoms of $\sigma_z$. Their union misses $\nu_z$-mass at most $C/B$. Thus with $p_T(z,w)$ the conditional cell mass for $\nu_z$, $\nu\{d p_T<u\}\le C/B+C_b(1+B)u$. Use [(13.2.26)](#equation-a-high-power-approximated-at-its-local-the-cutoff) with $n=T,\ M=\beta T/d$. The bounded analytic polynomial $h$ there, with analytic bounded first-variable coefficients, satisfies

$$
\|w^T-h\|_{\nu}^2\le C/B+C_b(1+B)u+C\beta/u,\qquad
     \int|h|^4dm_2\le d/(\beta T).
$$

 Apply [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of). By the density bound the squared error of $FP$ from $h$ in $\nu$ is at most $C\xi^2/\beta$, with $\|P\|_\infty\le C_\xi$. Choose $B,u,\beta,\xi$ in this order. Radial approximation with slack is legitimate since $\nu$ is absolutely continuous. This gives [(13.2.54)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-2) at any tolerance with a uniform ambient bound.

Now use [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition)–[(13.2.55)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-3) with $R=d,\ \alpha=1$. The conditional $d$-cell masses are at most $C/d$ by the gap. For [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition), in each $d$-cell use all atoms of that cell and its two neighbors for $\sigma_z$, and in addition the nearest atom in each direction outside the cell if such atoms exist. This gives at most $3b+2$ centers. Indeed the closest atom outside is among the two extreme choices as seen from the endpoints of the cell in the two directions. Thus the displacement has tail $C/B$ in units $1/T$. In [(13.2.55)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition-3) take $h=1$. All columns and the factor $b$ of that equation are uniformly bounded in the ambient norm for fixed tolerance. The descent from $T$ to $\lfloor cT\rfloor$ there uses [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with bounded ratio. The approximate division of $w^T$ just established has the same ambient property, so the product in that proof and radial approximation give [(13.3.33)](#equation-multiple-widths-in-the-separated-sampling-estimate-one-broadened-conditional-law-with-an). Only the augmented low part of the row is evaluated at the centers in [(13.2.53)](#equation-weighted-approximation-from-local-counts-and-conditional-the-scale-transition). No regularity bound on $F$ at this scale was used.

<a id="part-multiple-widths-in-the-separated-sampling-dilute-and-concentrated-summands"></a>

#### (iii) Dilute and concentrated summands

Use $t_i$ of [(13.3.26)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and) and write $x_i=t_i T_i/d_i$. Two estimates will be needed.

- If $\mathcal D$ consists of indices with $x_i\le R,\ R\ge1$, then

  <a id="equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands"></a>

  $$
  \left\|\sum_{i\in\mathcal D} a_i p_i\right\|_{L^2(m_2)}
                                        \le C\sqrt R .
  \tag{13.3.34}
  $$

   In fact a test function $f$ can be replaced in its integral against each $p_i$ by the truncation to $|k|\le M_i=\lceil R d_i/t_i\rceil$ in $w$. By Cauchy–Schwarz over the laws, [(13.3.29)](#equation-fixed-ratios-for-many-conditional-laws-the-overlapping-frequencies) for these truncations gives [(13.3.34)](#equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands). For clarity, use $M_i=\lceil 4 R d_i/t_i\rceil$ if needed for successive ratios at least two. The proof of [(13.3.29)](#equation-fixed-ratios-for-many-conditional-laws-the-overlapping-frequencies) works on both frequency signs separately, with the two blocks $[0,d_i)$ and $(-d_i,0)$ at cost $2\|f\|_2$; on a shell the coefficient is at most $C\sqrt R (2^j/M_i)^{1/2}$. It uses only the bounds of the multipliers on coefficients. This proves the stated dependence by duality.

- For each $\eta\in(0,1/4)$ there are $\rho>0$ and $X_\eta<\infty$, depending only on $b,\eta$, such that $x_i\ge X_\eta$ implies [(13.3.27)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-2). Couple each point of $\sigma_i$ to its $V_{T_i}$ displacement. Parent atoms of mass below $\rho/d_i$ cost at most $b\rho$; displacements over $c t_i/d_i$ cost at most $C/(c x_i)$. Choose $\rho$ small first, then $X_\eta$ large with the $c$ of [(13.3.27)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-2).

Fix an overall norm tolerance $e>0$. Take [(13.3.33)](#equation-multiple-widths-in-the-separated-sampling-estimate-one-broadened-conditional-law-with-an) at $\tau$ so small that $C_0\tau<e/10$ in [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3), and fix $C_\tau,R_\tau$ there, allowing slack. Choose a finite integer $J$ so large that $R_\tau/\sqrt J< e/10$. Starting from $R_0=1$, inductively choose $\eta_j$ small and $R_{j+1}>\max(R_j,X_{\eta_j})$ for $0\le j<J$. Choose $\eta_j$ to make the corresponding terms of the last two lines of [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3) less than $e/20$, and in addition so that

<a id="equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands-2"></a>

$$
C R_\tau\sqrt{R_j}\,
              (C C_\tau C_0\sqrt{\eta_j})<e^2/100
\tag{13.3.35}
$$

 with the constants of [(13.3.34)](#equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands) and [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3). All choices are made before seeing the laws. Make $L\ge8$ large enough to control the $b/L$ contribution at cost $e/20$; then make $\xi$ small to give the same required bounds for the remaining terms at all these finitely many choices.

There is an interval $(R_j,R_{j+1}]$ carrying total $a_i$-mass at most $1/J$. Apply [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3) only to $x_i>R_{j+1}$ with $\eta_j$, $\rho$ as above, and the original $t_i$. It gives the required small error there and on Haar. The omitted interval costs at most $R_\tau/\sqrt J$ in norm. For $x_i\le R_j$, the squared error by [(13.3.34)](#equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands) is at most

$$
C\sqrt{R_j}\|1-FG\|_4^2
       \le C\sqrt{R_j}\, R_\tau \|1-FG\|_2 ,
$$

 using Haar norms. This is small by [(13.3.35)](#equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands-2) and the choice of $\xi$. The empty concentrated family uses [(15.3.17)](fourier-support-and-analytic-square-functions.md#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs) alone. This proves the assertion. In particular no inequality between two successive widths $T_i$ has been assumed.

The argument still uses a lower bound on $d_{i+1}/d_i$ chosen for the tolerance. Even at arbitrarily large spacing the individual $\sigma_i$ require a bounded local count and a moment gap.

<a id="proposition-vanishing-overlap-with-boundedly-many-bands"></a>

### Proposition 13.3.6. Vanishing overlap with boundedly many bands

This family is covered by [(13.3.30)](#equation-multiple-widths-in-the-separated-sampling-estimate-result)–[(13.3.32)](#equation-multiple-widths-in-the-separated-sampling-estimate-result-3). It escapes [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) and does not even have a positive uniform overlap after sampling with any fixed number of the majorants in [(15.3.23)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling). The latter statement concerns that sufficiency criterion only.

For $n\ge4,\ 1\le i\le n$, set

$$
d_i=2^{ni},\quad M=n^{10}d_n,\quad
        \sigma_{i,z}=\text{uniform law on }w^{d_i}=z^{d_i+1}.
$$

 Choose $N$ divisible by $d_n$, with $N\ge n^3 M$ and $L(N)\ge 2M$ for the divergent envelope of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). Use the curve measure with density

<a id="equation-vanishing-overlap-with-boundedly-many-bands"></a>

$$
\rho(z,w)=\frac1n+
     \left(1-\frac1n\right)\frac1n\sum_{i=1}^n
                (\Phi_{M-1}*\sigma_{i,z})(w).
\tag{13.3.36}
$$

 It is between $1/n$ and $M$; the $w$-degree is below $M$, the $z$-degree below $2M$. Its conditional moments are analytic because the nonzero positive ones before smoothing are powers of $z^{d_i+1}$. On the sampled grid the total mass is one by the degree bound. Hence it is a test in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). For each fixed tolerance [(13.3.31)](#equation-multiple-widths-in-the-separated-sampling-estimate-result-2) gives one budget on the entire tail of this sequence, since the ratios tend to infinity. Finitely many initial $n$ can use the product Haar approximation [(15.3.17)](fourier-support-and-analytic-square-functions.md#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs) with the fixed density upper bound and the sampling argument [(15.3.24)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling-2), using $J_N*\lambda_z\le C M$. These bounds are uniform in all the allowed choices of $N$ and parent rows.

Fix a conditional fiber. Let $\lambda_i$ be the probability given by the $i$-th smoothed summand sampled at the grid points, with masses divided by $N$, and let $f_i=J_N*\lambda_i/\int J_N\,dm$. The normalizing integral is bounded above and below absolutely. Let $E_i$ be the union of arcs of radius $n/M$ about the $d_i$ centers. Then

<a id="equation-vanishing-overlap-with-boundedly-many-bands-2"></a>

$$
\lambda_i(E_i^c)+\int_{E_i^c} f_i\,dm\le C/n,\qquad
       m(E_i)\le C n d_i/M.
\tag{13.3.37}
$$

 In fact outside arcs of half this radius the sampled Fejér tail is $O(1/n)$ by summing $C/(Mt^2)$ on successive angular shells on a grid of spacing $2\pi/N$. Convolving with the normalized $J_N$ adds $O(M/(nN))$. The union of the $E_i$ has grid fraction at most $C(n/M+1/N)\sum_i d_i=o(1)$ and carries $1-O(1/n)$ of the sampled law $\lambda_z$. For every fixed threshold $A$, grid nodes in this union with $N\lambda_z\le A$ carry at most $A$ times that fraction. Thus the mass above each fixed threshold tends to one in [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2).

For any fixed $A_0,C_1$, and any strict band density $p=\Re((1+\Theta)/(1-\Theta))$ of relative degree $D/s\le A_0$ on this fiber, we claim

<a id="equation-vanishing-overlap-with-boundedly-many-bands-3"></a>

$$
\int \min\{J_N*\lambda_z,\ C_1 p\}\,dm
                        \le C(A_0,C_1)/n .
\tag{13.3.38}
$$

 The bound includes $p=1$. By subadditivity of the minimum in either nonnegative argument it suffices to bound and sum the overlaps for $C f_i/n$, with the background already costing $O(1/n)$.

- If $s\ge n^2 d_i$, [(13.3.37)](#equation-vanishing-overlap-with-boundedly-many-bands-2) costs $O(1/n^2)$ outside $E_i$. Inside, the first $s-1$ moments of $p$ vanish, so its integral is at most $C d_i(n/M+1/s)=O(1/n^2)$ by the arc estimate of [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3).

- If $s\le d_i/n^2$, let $E=\{p>n\}$. This has length at most $1/n$ in normalized units and at most $2D$ components by clearing the squared denominator. The density $f_i$ is invariant under multiplication by a $d_i$-th root of unity, since $d_i$ divides $N$. The mass of each arc is therefore at most its normalized length plus $2/d_i$, by counting full periods. Hence $\int_E f_i\,dm\le 1/n+4D/d_i$. With its factor $C/n$ this costs $O_{A_0}(1/n^2)$. Off $E$, pay $C_1 n\,m(E_i)$ and the $O(1/n^2)$ tail. This has the required size.

- The remaining case $d_i/n^2<s<n^2 d_i$ occurs at most once for all sufficiently large $n$, by the ratios. Use $C/n$ there.

This proves [(13.3.38)](#equation-vanishing-overlap-with-boundedly-many-bands-3) uniformly in the fiber, the band and its height. Since $J_T*\nu_z$ in [(15.3.23)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling) is comparable to a strict band density by the Poisson comparison, the same vanishing overlap holds for any fixed finite sum with bounded coefficients, including the Haar background. In particular no such majorant dominates the left side of [(13.3.30)](#equation-multiple-widths-in-the-separated-sampling-estimate-result) for this sequence. No necessity claim for [(15.3.23)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling), or negative conclusion concerning unrestricted [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), is involved.

<a id="proposition-a-polynomial-budget-for-conditional-points"></a>

### Proposition 13.3.7. A polynomial budget for conditional points

We give a quantitative proof using a finite list of frozen disk inverses. This treats conditional **points in the second variable**. The earlier qualitative result for a bounded number of row values is a different assertion. The estimates below have no degree dependence in either variable. The norm bound is on the entire closed bidisk.

<a id="part-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality"></a>

#### (i) Statement and a measure inequality

Write $A=A(\mathbb D^2)$ and fix $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the closed bidisk. Constants denoted by $C_\delta$ can depend on $m,\delta$. Let $\nu$ be any torus probability, with arbitrary first marginal. Assume a measurable list of at most $d\ge1$ points on the second circle for each first coordinate captures all but total mass $r$ of $\nu$. For $0<\epsilon<1$ put

$$
K=C_\delta\left(\frac{d}{\epsilon}
                       \log\frac{e d}{\epsilon}\right)^2 .
$$

 With the constant sufficiently large, one has

<a id="equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality"></a>

$$
r\le K^{-2}\quad\Longrightarrow\quad
     \exists G\in A^m,\qquad \|G\|_\infty\le K,\qquad
              \|1-FG\|_{L^2(\nu)}\le\epsilon .
\tag{13.3.39}
$$

 If $E$ is a compact set with at most $d$ points on each fiber, one may instead require the residual uniformly $\le\epsilon$ on $E$, with the same budget.

We prove the following inequality. Let $Y$ be a scalar complex measure of variation at most one on the torus, whose variation off such a list is at most $u$. Let $D$ be a row measure of variation $v$, with

$$
\int (dY F-dD)G=0\qquad(G\in A^m).
$$

 Take $0<s\le1/(2d)$, $\xi=(s/100)^2$. Then

<a id="equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality-2"></a>

$$
\left|\int dY\right|\le
    C_\delta\left[v+s d\log(e d/s)
                        \left(2+\frac{v+u}{\xi}\right)\right].
\tag{13.3.40}
$$

 The $s$ in this proof is only a small scalar.

For the implication, separate $1$ from $F$ times the ambient ball of radius $K$, in $L^2(\nu)$ if the infimum exceeds $\epsilon/2$. There is a unit dual functional $Y=\bar y\nu$ with $\Re\int dY>\epsilon/2$ and the norm of $G\mapsto\int dY FG$ on $A^m$ at most $1/K$. Extend this functional to continuous torus columns to obtain $D$ with $v\le1/K$. We have $u\le\sqrt r$. For the compact variant use separation in $C(E)$ and a measure $Y$ supported there, with $u=0$. Such finite fibers admit measurable lists, for instance by ordering the finitely many points by argument, using compact projection on closed subarcs and countable exhaustion of open subarcs. Take $s=c_\delta\epsilon/(d\log(e d/\epsilon))$ in [(13.3.40)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality-2), first choosing $c_\delta$ small, then the constant in $K$ large enough that $1/K\le\xi$ and $v$ is small compared to $\epsilon$. The right hand side is strictly below $\epsilon/2$. Approximation of the infimum with slack gives [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality).

<a id="part-a-polynomial-budget-for-conditional-points-bounded-analytic-entries"></a>

#### (ii) Bounded analytic entries

As in [Proposition 11.6.5(ii)](semigroup-curves-and-concentrated-measures.md#part-homogeneous-moment-estimates-and-exact-restricted-normalizing-the-analytic-observations), for every algebra column $G$ the projection of $(dY F-dD)G$ to the first circle is an $H^1$ density vanishing at zero, by annihilation and the one-variable F. and M. Riesz theorem. Disintegrate the two measures over the absolutely continuous and singular parts of the sum of their first projected variations. Write $Y_\zeta,D_\zeta$ for the conditional measures of the absolutely continuous part including its density relative to Haar $dm(\zeta)$. Do the same for the singular part relative to a common singular base. The projection vanishes on that part simultaneously for a countable dense set of disk algebra columns in $w$, hence for all such columns. A disk algebra inverse of $F(\zeta,\cdot)$ of norm $\le M$ gives a contribution $\le Mv$ to $|\int dY|$ there. Here and below $M\ge1$ depends only on the length and gap, by the one-variable corona theorem and radial approximation with scalar correction.

On the absolutely continuous part let $u_\zeta$ be the variation of $Y_\zeta$ off the list. Use a zero-free outer function $O$ of boundary modulus

$$
1+\|Y_\zeta\|+(\|D_\zeta\|+u_\zeta)/\xi,\qquad
         \|O\|_{H^1}\le2+(v+u)/\xi .
$$

 Here the norms are variations. Divide each analytic density by $O$, writing $L(G)$ for the resulting analytic scalar function. Then $L(G)(0)=0$, $\|L(G)\|_\infty\le\|G\|_\infty$, and $\|L(G)\|_\infty\le\xi\|G\|_\infty$ when $FG=0$. The first bound follows also from the boundary integral

<a id="equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries"></a>

$$
L(G)(\zeta)=O(\zeta)^{-1}
             \int (dY_\zeta F(\zeta,\cdot)-dD_\zeta)G(\zeta,\cdot).
\tag{13.3.41}
$$

 Since $L$ commutes with multiplication by $z$, at $t\in\mathbb D$ one may freeze $G$ to $G(t,\cdot)$, by factoring $z-t$ in the difference.

Choose a finite list $U_1,\ldots,U_n$ of unit-ball disk algebra columns in $w$ so that at **every** $t\in\overline{\mathbb D}$, some $r=r(t)$ satisfies

$$
\|1-M F(t,\cdot)U_r\|_\infty\le\xi .
$$

 Use the normalized frozen inverses and a finite subcover by continuity of $F$. There is no restriction on $n$. Consider the bounded analytic entries

$$
v_i=L(U_i),\qquad H_{ij}=L(U_i(FU_j)).
$$

 Boldface is suppressed for the column $v_i$; the earlier $v$ denoting variation is used only in scalar estimates. All entries vanish at zero. Since $F$ kills $U_i(FU_j)-U_j(FU_i)$, we have

<a id="equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-2"></a>

$$
|H_{ij}-H_{ji}|\le2\xi,\quad
 |v_i-M H_{ir}|\le\xi,\quad |v_i-M H_{ri}|\le(1+2M)\xi.
\tag{13.3.42}
$$

 Use freezing for the second bound. These statements hold also on almost every boundary fiber by [(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries). There

<a id="equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-3"></a>

$$
\left|M v_r-\frac{\int dY_\zeta}{O(\zeta)}\right|
                                               \le(1+M)\xi.
\tag{13.3.43}
$$

 At a given point the same $r$ works for every $i$.

<a id="part-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice-of-a-minor"></a>

#### (iii) A determinant bound and the choice of a minor

For $k=2d$ every $k$-minor satisfies

<a id="equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice"></a>

$$
|\det H_{I,J}|\le (s/2)^k .
\tag{13.3.44}
$$

 If $n<2d$ there are no such minors. On the boundary, write the matrix as the integral of a column times a row, each entry of the factors of modulus at most one, against $\mu=(|Y_\zeta|+|D_\zeta|)/|O(\zeta)|$. For the column use the normalized integrand of [(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries) acting on the $U_i$; the row consists of $FU_j$. The mass is at most one and the mass outside the list is at most $\xi$. In the determinant integral, antisymmetrizing the $k$ variables gives the product of the two determinants divided by $k!$, by multilinearity. The integrand is zero if any two variables coincide. Thus at least $k-d$ variables must be outside the list. By Hadamard's inequality and the union bound the determinant is at most

$$
\frac{k^k}{k!}\,2^k\xi^{k-d}
             \le(2e\sqrt{\xi})^k\le (s/2)^k .
$$

 The analytic maximum principle gives [(13.3.44)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice) throughout.

Include the empty minor with determinant one. At each point put

$$
q_{I,J}=s^{-k}|\det H_{I,J}|,\quad
 Q=\max_{0\le k\le 2d,I,J}q_{I,J},\quad
 B=1+2d\log(2d/s).
$$

 Thus $1\le Q\le e^B$ by the entry bounds. Call a minor eligible when $q_{I,J}\ge Q/e$. By [(13.3.44)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice) every eligible minor has $k<2d$ (for $d=1$, $2^{-2}<e^{-1}$). On an eligible minor $A_*=H_{I,J}$ define

$$
g_{I,J}=v_J^{\mathsf T}A_*^{-1}v_I ,
$$

 with zero for the empty minor. The transpose is bilinear. At every interior point, and a.e. on the boundary,

<a id="equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice-2"></a>

$$
|g_{I,J}-M v_r|\le C_\delta s
\tag{13.3.45}
$$

 simultaneously on all eligible minors.

Here are the estimates. By Cramer's rule the entries of $A_*^{-1}H_{I,r}$ and of $H_{r,J}A_*^{-1}$ are at most $e$ in modulus by replacement of a column or row. Every entry of $A_*^{-1}$ has modulus at most $e/s$ by the cofactors. By adjoining row and column $r$,

$$
|H_{rr}-H_{r,J}A_*^{-1} H_{I,r}|\le e s .
$$

 A repeated row or column gives zero in the numerator here. For the empty minor this simply bounds $H_{rr}$. Replace $v_J^{\mathsf T}$ by $M H_{r,J}$ and $v_I$ by $M H_{I,r}$. By [(13.3.42)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-2), the two linear errors and the mixed error together are bounded by $C_\delta(k\xi+k^2\xi^2/s)\le C_\delta s$. Finally $M^2 H_{rr}$ differs from $M v_r$ by at most $M\xi$. This proves [(13.3.45)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice-2).

<a id="part-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum"></a>

#### (iv) A single subharmonic maximum

Let $|\lambda|=1$. On the disk form the maximum over eligible minors of

<a id="equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum"></a>

$$
\Re(\lambda O\,g_{I,J})+
                  A_0 s B\, |O|\, q_{I,J}^{1/B} .
\tag{13.3.46}
$$

 The constant $A_0$ is fixed sufficiently large in terms of the comparison in [(13.3.45)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice-2). Near an eligible minor's point of use, that term is subharmonic since its first term is harmonic and the second is a positive multiple of the modulus of a holomorphic function times an absolute power of a nonvanishing holomorphic function. At the switching surface $q_{I,J}=Q/e$, a maximizing determinant has bonus larger by

$$
A_0 s B |O| Q^{1/B}(1-e^{-1/B})
                                          \ge (A_0/2)s |O|.
$$

 This dominates the possible real-part difference from [(13.3.45)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice-2), with strict slack. The finite maximum is thus locally a maximum of subharmonic functions with no downward jump, including at changes of rank. Denote it by $U$. It has $U(0)=A_0 s B |O(0)|\ge0$. We used the scale of all minors together, without inductively degrading the tolerance at every rank.

Since $|U(t)|\le C_\delta (1+sB)|O(t)|$, radial means pass to the boundary by $H^1$ uniform integrability of $O$ and the boundary version of the same strict comparisons. In particular there is no choice of a limiting pivot to be made at a tie. From [(13.3.43)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-3)–[(13.3.46)](#equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum) we obtain

$$
0\le\Re\left(\lambda\int\int dY_\zeta\,dm(\zeta)\right)
                         + C_\delta s B\,\|O\|_{H^1}.
$$

 Choose the phase and add the singular contribution. This proves [(13.3.40)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality-2), hence [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality).

No general covering of arbitrary weights by a polynomial budget is proved. For example the sufficient tail in [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality) is of order $d^{-4}$ up to logarithms at fixed tolerance, which does not cover arbitrary decay.

<a id="proposition-all-dyadic-scales-of-conditional-atoms"></a>

### Proposition 13.3.8. All dyadic scales of conditional atoms

A proof of the ambient approximation estimate on a mixture over all dyadic scales. The spacing of the scales is now fixed before the tolerance. This uses the polynomial dependence in [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality), to treat overlapping supports.

<a id="part-all-dyadic-scales-of-conditional-atoms-statement"></a>

#### (i) Statement

Let $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le|F|\le1$ throughout the closed bidisk. Fix $b\ge1$. For a positive integer $d_i$ let $\nu_i\in\mathcal P_z$ have its first $d_i-1$ positive conditional moments zero and be supported conditionally on at most $b$ points per equal angular $d_i$-cell. Let $a_i>0,\ \sum_i a_i\le1$. If

$$
d_{i+1}\ge2d_i ,
$$

 then for each $\epsilon>0$ there is $K=K(\epsilon,b,m,\delta)$ with

<a id="equation-all-dyadic-scales-of-conditional-atoms-statement"></a>

$$
G\in A(\mathbb D^2)^m,\qquad\|G\|_\infty\le K,\qquad
      \|1-FG\|_{L^2(m_2+\sum_i a_i\nu_i)}\le\epsilon .
\tag{13.3.47}
$$

 There is no restriction on the number of laws. A fixed bound on the number per dyadic band also suffices, by combining each band first, taking its gap $2^j$ and enlarging $b$ by a fixed factor. In particular any prescribed ratio greater than one suffices. A countable sum follows by using slack on a finite initial sum and the uniform ambient bound on the remaining mass.

The two inputs are [Proposition 13.3.3](#proposition-summing-separated-conditional-corrections) and [Proposition 13.3.4](#proposition-fixed-ratios-for-many-conditional-laws). We give details for a finite sequence. Take $0<\epsilon<1$. Set

$$
t_j=\sum_i 2^{-|i-j|/2}a_i .
$$

 Thus $a_j\le t_j\le1,\ \sum_j t_j\le6$ and $d_j/t_j$ increases by factors at least $\sqrt2$.

<a id="part-all-dyadic-scales-of-conditional-atoms-local-columns-for-overlapping-points"></a>

#### (ii) Local columns for overlapping points

Take a large integer $p$, put $P=p+1,\ h=2^{-p-4}$ and write

$$
J_i=\{j\le i:d_i\le 2^p d_j\},\qquad
    E_j=\{(z,w):{\rm dist}(w,\operatorname{supp}\nu_{j,z})
                                                      \le h/d_j\}.
$$

 The supports are finite and the sets are measurable. Each $J_i$ has at most $P$ indices. For each $j$ let $\mu_j=\sum_{i:j\in J_i} a_i{\bf1}_{E_j}\nu_i$. In a $d_j$-cell the conditional support of $\mu_j$ has at most $6 b^2 P$ points. Indeed only atoms of $\nu_{j,z}$ in this cell and its two neighbors can contribute neighborhoods. For each such atom each relevant $d_i$-grid has at most two cells meeting that neighborhood of radius $h/d_j$. This uses the angular count assumption on the actual conditional laws.

For $0<\tau<1$, apply [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality) to normalized restrictions of $\mu_j$ to each three-cell patch, taking zero on null patches. Use the smoothed partition of [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2). We get Laurent columns with

<a id="equation-all-dyadic-scales-of-conditional-atoms-local-columns-for-overlapping-points"></a>

$$
\begin{aligned}
   &Q_j\in w^{-r_j}A^m,\qquad r_j\le C_{p,\tau} d_j,\qquad
        \|Q_j\|_\infty\le K_p,\\
   &\int |1-FQ_j|^2d\mu_j\le\tau^2\mu_j(\mathbb T^2),\qquad
     K_p\le C_{b,\delta}\left(\frac P\tau
                                 \log\frac{e P}{\tau}\right)^2 .
 \end{aligned}
\tag{13.3.48}
$$

 The row length is suppressed in constants. Indeed use the individual tolerance $\tau/4$, then choose the Fejér degree large enough compared to $d_j(1+K_p)^2/\tau^2$, to absorb the contribution from outside each enlarged patch. The partition is positive and sums to one. Summing the masses on the right of [(13.3.48)](#equation-all-dyadic-scales-of-conditional-atoms-local-columns-for-overlapping-points) over $j$ costs at most $P$.

<a id="part-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-values"></a>

#### (iii) A common choice of nearly idempotent values

Take small parameters $0<\gamma<1/4,\ 0<\eta<1/4$ and $A>1$. For $0\le x\le A$ put $\beta=\eta e^{-x}$. With $H_j(z,v)$ the conditional Herglotz function of $\nu_j$ as in [(13.3.20)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation), form

$$
C_j(z,v)=\frac{\beta t_j H_j(z,v)}
                              {1+\beta t_j H_j(z,v)} .
$$

 First fix $\rho=\gamma^2/(2b)$. Use radii $r'_j=1-c t_j/d_j$ with $0<c<\min(1/10,\gamma\rho\eta e^{-A}/4)$. Crucially the argument $r'_j\bar w$ does not vary with $x$. By the lower Poisson estimate at atoms of mass at least $\rho/d_j$, the norm of $1-C_j(z,r'_j\bar w)$ in $\nu_j$ is at most $2\gamma$. Take positive polynomial averages as in [(13.3.20)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation) within uniform error $\gamma$, of degree $N_j\le C_{\gamma,\eta,A,b}d_j/t_j$, to obtain $A_j$ at $v=\bar w$. The kernel can be fixed over $x$. As before $b_j=1-A_j,\ B_j=\prod_{k<j}b_k,\ S_j=B_j A_j^2$. In particular $\sum |S_j|\le2$ and $\int\sum |S_j|\,dm_2\le6\eta$.

Three estimates control the interactions.

(i) If $j_0=\min J_i$, then

<a id="equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent"></a>

$$
\|1-B_{j_0}\|_{\nu_i}\le C\sqrt{\eta+b\,2^{-p}},\qquad
                    \|b_i\|_{\nu_i}\le3\gamma.
\tag{13.3.49}
$$

 Indeed apply the rational product estimate of [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3) with the previous degrees $b\sum_{k<j_0}d_k\le 2b\,2^{-p}d_i$, and $\sum_k (A_k)_0\le6\eta$. It only uses the moment gap on the testing law. Thus by [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2) the sum of $|S_j|$ outside $J_i$ has norm at most $C(\sqrt{\eta+b\,2^{-p}}+\gamma)$.

(ii) Off $E_j$ we have

<a id="equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-2"></a>

$$
|A_j|\le C\eta/h^2+\gamma .
\tag{13.3.50}
$$

 In fact at $r_0=1-1/d_j$ the Herglotz function is bounded by an absolute constant. To see this, apply Schwarz's lemma of order $d_j$ to $(H_j-1)/(H_j+1)$ using the moment gap. At $r'_j$, subtract the integrand at $r_0$. At angular distance $t$ from an atom its absolute difference is at most $C/[d_j\, t (t+1/d_j)]$ for $t>0$, by the denominators of the two fractions. On $h/d_j\le t\le 1/d_j$ use the mass $O(1/d_j)$, and on $2^k/d_j\le t<2^{k+1}/d_j,\ k\ge0$, the mass $O(2^k/d_j)$, both from the gap. This bounds the absolute value of $H_j$ by $C/h^2$ (in fact $C/h$ suffices). Since $\Re H_j\ge0$, the rational fraction and the chosen smoothing error give [(13.3.50)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-2).

(iii) There is a single $x$ such that

<a id="equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-3"></a>

$$
\sum_i a_i\int\left(\sum_{j\in J_i}
                               |A_j b_j|\right)^2d\nu_i
                               \le C P^2(A^{-1}+\gamma).
\tag{13.3.51}
$$

 Before smoothing, $|C_j(1-C_j)|$ at the indicated argument is at most $\min(y,1/y)$ for $y=\eta t_j|H_j(z,r'_j\bar w)|e^{-x}$, with value zero at $y=0$. The integral over $x\in[0,A]$ is at most two. Smoothing changes the product by at most $2\gamma$. Average the left hand side of [(13.3.51)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-3) and use the number of terms, each bounded by one. This proves the claim. Fix that value of $x$. Since $\sum_{j\in J_i} B_j A_j=B_{j_0}-B_{i+1}$, the norm of $1-\sum_{j\in J_i} S_j$ in the direct sum with masses $a_i\nu_i$ is at most

<a id="equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-4"></a>

$$
C\left(\sqrt{\eta+b\,2^{-p}}+\gamma+
                                  P\sqrt{A^{-1}+\gamma}\right).
\tag{13.3.52}
$$

 This handles near coincidences at which a previous factor can be large. A pointwise assertion that the $S_j$ sum to one would be false.

<a id="part-all-dyadic-scales-of-conditional-atoms-analytic-correction-and-parameters"></a>

#### (iv) Analytic correction and parameters

Take $H=1-FU$ as in [(15.3.17)](fourier-support-and-analytic-square-functions.md#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs) with $\|H\|_{m_2}\le\xi,\ \|H\|_\infty\le C_0,\ \|U\|_\infty\le C_\xi$, where $C_0$ is fixed. Use [(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column),

$$
G=U+\sum_j S_j Q_j(H-T_jH),
$$

 where $T_j$ is the smooth cutoff at $M_j=\lceil C_* d_j/t_j\rceil$. The constant may depend on the parameters of the construction, but is independent of the number and weights of the laws and of $\xi$. Choose it to give ratios at least $6/5$ and $M_j\ge r_j+2N_j+\sum_{k<j}N_k$, possible by the geometric increase. Analyticity and radial approximation in $z$ are as in [(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column); the ambient bound is $C_\xi+C C_0 K_p$, and $\|1-FG\|_\infty\le C_0(1+C K_p)$.

For each offset $0\le l\le p$, the proof of [(13.3.29)](#equation-fixed-ratios-for-many-conditional-laws-the-overlapping-frequencies) gives

<a id="equation-all-dyadic-scales-of-conditional-atoms-analytic-correction-and-parameters"></a>

$$
\sum_{j:\,j\in J_{j+l}}a_{j+l}
                 \|T_jH\|_{\nu_{j+l}}^2\le C_{*,p}\xi^2,
\tag{13.3.53}
$$

 summing only existing indices. Indeed the conditional gap is at least $d_j$, $a_{j+l}\le 2^{p/2}t_j$, and the row and column sums of the shell coefficients $(2^k/M_j)^{1/2}{\bf1}_{2^k<2M_j}$ are bounded. This also follows by splitting into a fixed number of subsequences with cutoff ratios at least two.

On $\nu_i$ write the residual using the near indices as

$$
\begin{aligned}
   H(1-\sum_{j\in J_i}S_j)
   &+H\sum_{j\in J_i} S_j(1-FQ_j)
    +\sum_{j\in J_i}S_j FQ_j T_jH\\
   &-\sum_{j\notin J_i}S_j FQ_j(H-T_jH).
 \end{aligned}
$$

 The first term is controlled by [(13.3.52)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-4), the last by [(13.3.49)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent) and [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2). In the second term, on $E_j$ use [(13.3.48)](#equation-all-dyadic-scales-of-conditional-atoms-local-columns-for-overlapping-points) and Cauchy–Schwarz with $\sum|S_j|\le2$. Off $E_j$ use [(13.3.50)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-2). Use [(13.3.53)](#equation-all-dyadic-scales-of-conditional-atoms-analytic-correction-and-parameters) for the third term. Thus the norm over the mixture is bounded by

<a id="equation-all-dyadic-scales-of-conditional-atoms-analytic-correction-and-parameters-2"></a>

$$
C C_0\left[(1+K_p)(\sqrt{\eta+b2^{-p}}+\gamma)
    +P\sqrt{A^{-1}+\gamma}+\sqrt P\,\tau
    +P(1+K_p)(C\eta/h^2+\gamma)^2\right]+C_{*,p,K_p}\xi .
\tag{13.3.54}
$$

 The Haar norm is at most $\xi+C C_0 K_p\sqrt\eta$ by [(13.3.21)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation-2) and the integrated bound on the masks.

Take $\tau=c_1\epsilon/(C_0 P)$ with $c_1$ a small absolute constant. By [(13.3.48)](#equation-all-dyadic-scales-of-conditional-atoms-local-columns-for-overlapping-points), $K_p$ grows at most polynomially in $P$ for fixed $\epsilon$, so we may choose $p$ large to make $(1+K_p)\sqrt{b\,2^{-p}}$ as small as needed. Now take $\eta,\gamma$ small and $A$ large. The radius constant, smoothing degrees and $C_*$ can be fixed next. Finally take $\xi$ small. This proves [(13.3.47)](#equation-all-dyadic-scales-of-conditional-atoms-statement).

This theorem still requires a bounded number of points per cell for the separate moment laws. It does not say that every test in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) decomposes into such a mixture.

<a id="proposition-ambient-approximation-for-product-probabilities"></a>

### Proposition 13.3.9. Ambient approximation for product probabilities

An outer function decomposition in each variable transfers the bounded product Haar approximation to **arbitrary product probabilities**. In particular a single bounded column gives small error against a fixed second-coordinate law at every first coordinate. The residual has an ambient bound independent of the requested accuracy.

<a id="part-ambient-approximation-for-product-probabilities-result"></a>

#### (i) Result

Write $A=A(\mathbb D^2)$. Let $F\in A^{1\times m}$ satisfy $\delta\le |F|\le1$ on the closed bidisk. Fix $4\le p<\infty$. For each $M\ge2$ and each circle probability $\nu$ there is $G\in A^m$ with

<a id="equation-ambient-approximation-for-product-probabilities-result"></a>

$$
\|G\|_\infty\le C M,\quad \|1-FG\|_\infty\le C,\quad
     \sup_{\zeta\in\mathbb T}
       \|1-F(\zeta,\cdot)G(\zeta,\cdot)\|_{L^2(\nu)}
                              \le C_p M^{-p/2}.
\tag{13.3.55}
$$

 Here $C,C_p$ can depend on the parent gap and length. There is no dependence on $\nu$. The exchanged assertion can be required at the same time for another fixed law, by multiplying the residuals. The columns combine as $G_1+(1-FG_1)G_2$, so the budget is still $O(M)$.

For example for any $k$ fixed vertical or horizontal slices, all in one orientation, use the equal law on their coordinates to obtain uniform error $C_p\sqrt k M^{-p/2}$ on the union. Both orientations can again be combined. The whole-torus residual bound does not change with the number of slices.

We use [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) in the following form. For every analytic $h$ bounded by four there is an analytic $P$ with

<a id="equation-ambient-approximation-for-product-probabilities-result-2"></a>

$$
\|P\|_\infty\le C M,\quad \|h-FP\|_\infty\le C,\quad
      \|h-FP\|_{L^2(m_2)}
                    \le C_p M^{-p/2}\|h\|_{L^p(m_2)}^{p/2}.
\tag{13.3.56}
$$

 Indeed the proof there using the simultaneous splitting of [§11.1(xxvi)](semigroup-curves-and-concentrated-measures.md#subsection-reduction-to-moving-fibers-from-the-decomposition-to-a-bounded-column) works with the unweighted product solution of [(13.1.5)](#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate). The squared measurable error on $|U|>M$ is at most $C M^{-p}\int |U|^p dm_2$, since $|U|^2/M^2+|FU|^2\le17 |U|^p/M^p$ there. This gives [(13.3.56)](#equation-ambient-approximation-for-product-probabilities-result-2), including constants independent of $p$ in the first two estimates. Only $p=4$ is needed for the existence result.

<a id="part-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-square-estimates"></a>

#### (ii) A one-variable partition with two square estimates

Let $f\ge1$ be integrable on the circle. For $j\in\mathbb Z$ use the outer functions $A_j$ positive at zero of modulus $\min(1,2^j/f)$. Define

<a id="equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two"></a>

$$
d_j=|1-A_j|+|1-A_{j-1}|,\qquad
              \sum_j 2^j\int d_j^2\,dm\le C\int f\,dm .
\tag{13.3.57}
$$

 In fact $\int |1-A_j|^2\le2(1-A_j(0)) \le2\int\log^+(f/2^j)$. Sum the geometric series with the logarithmic factor pointwise, then integrate.

Use also $u\in[0,1]$, put $X_j=(1-u)A_{j-1}+u A_j$, and write

$$
h_j=1-X_j,\qquad
         b_j=30(A_j-A_{j-1}) X_j^2(1-X_j).
$$

 Integrate over $u$ with Lebesgue measure. If $P_0'=30x^2(1-x)^2,\ P_0(0)=0$, then $P_0(1)=1$ and

<a id="equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-2"></a>

$$
\int_0^1 b_j h_j\,du=P_0(A_j)-P_0(A_{j-1}),\qquad
                        \sum_j\int_0^1 b_j h_j\,du=1.
\tag{13.3.58}
$$

 The sum is understood by consecutive partial sums. At the upper endpoint $A_j\to1$ a.e. by [(13.3.57)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two), and at the lower endpoint $A_j\to0$ uniformly. The partial sums are bounded by an absolute constant.

With suprema over $u$, put $B_j=\sup|b_j|$, $\mathcal B=\sum B_j$. We have

<a id="equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-3"></a>

$$
\sum_j 2^{-j} B_j^2 \le C/f,\qquad
        \int f\mathcal B^2\,dm\le C\int f\,dm .
\tag{13.3.59}
$$

 Indeed $B_j\le C d_j^2\min(1,2^j/f)^2,\ d_j\le4$. Sum the geometric series below and above $2^j=f$ for the first inequality. For the second use

$$
\mathcal B^2
      \le\left(\sum 2^j d_j^2\right)
          \left(C\sum 2^{-j}d_j^2\min(1,2^j/f)^4\right)
      \le(C/f)\sum 2^j d_j^2 .
$$

 Then [(13.3.57)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two) gives [(13.3.59)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-3). Neither a uniform pointwise bound on $\mathcal B$ nor a choice of outer phase for which the $A_j$ are monotone is used.

<a id="part-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets"></a>

#### (iii) Product measures and three budgets

First take an absolutely continuous product probability $\lambda\otimes\nu$, with density $a(z)c(w)$ against $m_2$. Let $Y=y a c\,dm_2$, $\|y\|_{L^2(\lambda\otimes\nu)}\le1$, and let $E,D$ be respectively scalar and row measures of variation at most one. Suppose

<a id="equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets"></a>

$$
F(Y+\alpha E)-(\alpha/M)D\ \text{annihilates }A^m,
                 \qquad \alpha=C_p'M^{-p/2},
\tag{13.3.60}
$$

 where $C_p'\ge1$ dominates the last constant of [(13.3.56)](#equation-ambient-approximation-for-product-probabilities-result-2). We prove

<a id="equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2"></a>

$$
\left|\int(dY+\alpha\,dE)\right|\le C\alpha .
\tag{13.3.61}
$$

 The variant with any of the measures smaller is included. For now let all three have densities and also denote the densities by $Y,E,D$.

Apply [(13.3.57)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two)–[(13.3.59)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-3) in $z$ to

$$
f=1+a+\int(|E|+|D|)\,dm(w)
$$

 and in $w$ to $g=1+c+\int(|E|+|D|)\,dm(z)$. The integrals of both are at most four. Use primes for the second set of functions and a separate parameter $u'$. For each $j,k,u,u'$, take $P$ of [(13.3.56)](#equation-ambient-approximation-for-product-probabilities-result-2) for $h=h_j h'_k$. Multiplying the annihilator in [(13.3.60)](#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets) by $b_j b'_k P$ is allowed by radial approximation and absolute continuity. Thus

$$
\begin{aligned}
 \left|\int b_j b'_k h_j h'_k (Y+\alpha E)\,dm_2\right|
 &\le C_p M^{-p/2}\,\|b_j b'_k Y\|_2
                   \|h_j\|_p^{p/2}\|h'_k\|_p^{p/2}\\
 &\quad +C\alpha \int |b_j b'_k|(|E|+|D|)\,dm_2 .
 \end{aligned}
$$

 The last term sums to at most $C\alpha$ by [(13.3.59)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-3) and $2\mathcal B\mathcal B'\le \mathcal B^2+(\mathcal B')^2$, using the two marginal bounds. For the first term we have

$$
\begin{aligned}
   \sum_{j,k} 2^{-j-k}\|B_j B'_k Y\|_2^2
     &\le C\int \frac{|Y|^2}{f g}\,dm_2
             \le C\int |y|^2 a c\,dm_2\le C,\\
   \sum_{j,k}2^{j+k}\|h_j\|_p^p\|h'_k\|_p^p
     &\le C_p'' .
 \end{aligned}
$$

 The second estimate follows from $|h_j|\le d_j\le4$ and [(13.3.57)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two), and likewise in $w$. Thus Cauchy–Schwarz sums the first term to $\le C\alpha$ by increasing $C_p'$ to include $\sqrt{C_p''}$. Integrate the resulting scalar inequalities over the two auxiliary parameters. There is no measurability requirement for a choice of $P$. Use [(13.3.58)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-2) on finite rectangles and dominated convergence on the left. This proves [(13.3.61)](#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2).

For singular $E,D$ or singular product factors, convolve all measures on the torus by a product Poisson approximate identity $L_r$. The convolution of the product probability is again a product probability, and the conditional Cauchy–Schwarz inequality gives

$$
\int\frac{|L_r*Y|^2}{L_r*(\lambda\otimes\nu)}\,dm_2\le1 .
$$

 The convolved annihilator still annihilates $A^m$. The difference between convolving before and after multiplication by $F$ has variation $o(1)$ for fixed data by uniform continuity. Absorb it into the convolved $D$ at cost $o(1)$ in variation for fixed $M,p$. The argument works unchanged with a variation bound of two for $D$, adjusting absolute constants. Since convolution preserves the integrals, [(13.3.61)](#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2) follows.

For clarity the separation here is in

$$
L^2(\lambda\otimes\nu)\ \oplus\ C(\mathbb T^2)\
                          \oplus\ C(\mathbb T^2)^m .
$$

 Take the distance from $(1,1,0)$ to the linear subspace of $(FG,FG,G)$, with the three norms divided respectively by $\alpha,1,M$, and the maximum over components. Every unit functional annihilating the subspace, multiplied by $\alpha$, has the components $Y,\alpha E,-(\alpha/M)D$ of [(13.3.60)](#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets). Thus [(13.3.61)](#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2) gives distance $\le C$. Approximate the infimum with slack. This supplies one column with the two ambient bounds of [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) and error $\le C\alpha$ in $\lambda\otimes\nu$.

<a id="part-ambient-approximation-for-product-probabilities-one-column-for-all-first-coordinates"></a>

#### (iv) One column for all first coordinates

With $\nu$ fixed, vary $\lambda$ over the compact convex set of all first circle probabilities. The ambient constraints on $G$ are convex and common to all $\lambda$. The squared error is convex in $G$, continuous affine in $\lambda$. With slack, an open cover of the probabilities gives a finite list of candidate columns. The compact convex set of their integrated squared-error vectors is disjoint from the closed orthant on which every component exceeds or equals the slack threshold. Separating gives nonnegative coefficients of sum one, with the corresponding average of squared errors uniformly below that threshold. Take the same convex combination of columns and test Dirac masses. This proves [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result).

The law $\nu$ in [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) is fixed before the column is chosen. Interchanging those quantifiers would give the full uniform corona estimate. The result here does not permit arbitrary dependence of that law on the first coordinate.

<a id="proposition-uniform-local-errors-for-a-delayed-target"></a>

### Proposition 13.3.10. Uniform local errors for a delayed target

The result here is a consequence of [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result). There is one column simultaneously for all centers, including those varying with the first coordinate.

Let $F$ be a bidisk algebra row of length $m$ with $\delta\le|F|\le1$ throughout the closed bidisk. For $n\ge0,\ M\ge2,\ 4\le p<\infty$, there is a bidisk algebra column $Y$ with

<a id="equation-uniform-local-errors-for-a-delayed-target"></a>

$$
\|Y\|_\infty\le CM,\quad R=w^n-FY,\quad\|R\|_\infty\le C,
 \qquad \sup_{z,u\in\mathbb T}
 \left(\int |R(z,w)|^2 J_{n+1}(w/u)\,dm(w)\right)^{1/2}
                          \le C_p M^{-p/2},
\tag{13.3.62}
$$

 where $J_L(e^{it})=L/(1+L|t|)^2,\ |t|\le\pi$. The constants allow dependence on $m,\delta$.

Use $L=n+1$, and the polynomials of [(11.6.2)](semigroup-curves-and-concentrated-measures.md#equation-local-product-measures-and-exact-weighted-division-analytic-analysis-and-synthesis-factors) in $w$. In particular for the $L$-th roots $u_j$ there are nonnegative trigonometric polynomials $\psi_j$ of degree $\le n$ such that

$$
\sum\psi_j=1,\qquad
       \psi_j(w)\le C(1+L\,{\rm dist}(w,u_j))^{-6}.
$$

 Indeed take the normalized sixth powers of absolute geometric sums of length $\lfloor n/3\rfloor+1$ at these rotations. The sum is constant by the degree and is at least one with each geometric sum divided by its length. For each $j$ apply [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) with the normalized probability $J_L(w/u_j)dm(w)/\int J_L dm$, obtaining $G_j$. Put $Y=w^n\sum_j\psi_j G_j$. This is analytic and the two ambient bounds follow by convexity. By the triangle inequality for angular distance,

$$
J_L(w/u)\psi_j(w)
      \le C(1+L\,{\rm dist}(u,u_j))^{-2}J_L(w/u_j).
$$

 Use convexity of the square, apply [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) and sum the uniformly bounded series over the grid. This proves [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target). In particular the error for a Poisson probability of radius $1-1/T$, centered anywhere, is bounded by

<a id="equation-uniform-local-errors-for-a-delayed-target-2"></a>

$$
C_p \max(1,\sqrt{T/(n+1)})M^{-p/2}
\tag{13.3.63}
$$

 when $T\ge n+1$. For $1\le T<n+1$, convolve the Poisson kernel at radius $1-1/(n+1)$ with a suitable Poisson kernel to get the bound with factor one. For $T\ge n+1$ use the comparison with $J_T$ and $J_T\le (T/(n+1))J_{n+1}$.

For any algebra residual $r=1-FU$, use a smooth coefficient cutoff $P_n$ in $w$, equal to one through degree $n$, zero from $2n$, with uniform kernel first norm. At $n=0$ use just the constant term. Write

<a id="equation-uniform-local-errors-for-a-delayed-target-3"></a>

$$
U'=U+Y(r-P_n r)/w^n,\qquad
  1-FU'=P_n r+ R\,w^{-n}(r-P_n r).
\tag{13.3.64}
$$

 The quotient belongs to the algebra. On each first boundary or interior fiber the new residual supremum is at most an absolute constant times the old one (with the fixed parent parameters). At every point of the first disk where the old fiber residual vanishes identically, the new one does too. The column bound can grow with $M$, while the residual bound does not. Formula [(13.3.64)](#equation-uniform-local-errors-for-a-delayed-target-3) is used in the last conditional-width calculation. The power in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) cannot be canceled inside the analytic algebra.

<a id="section-poisson-widths-and-moving-root-clusters"></a>

## 13.4. Poisson widths and moving root clusters

Poisson smoothing involves both the positions of the centers and the distribution of the widths. A fixed list of widths may have arbitrary ratios. Repeated sampling then allows varying widths under a bound on the component count. Separate estimates use dyadic mass and moment information in place of that bound.

<a id="theorem-a-fixed-list-of-conditional-poisson-widths"></a>

### Theorem 13.4.1. A fixed list of conditional Poisson widths

We combine the finite matrix selection of [(13.3.40)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality-2) with a correction preserving each frozen inverse fiber. It requires a fixed bound on the number of different widths and on the conditional list length, with no ratio condition on those widths.

<a id="part-a-fixed-list-of-conditional-poisson-statement"></a>

#### (i) Statement

Write $A=A(\mathbb D^2)$. Let $\mu$ be a probability on the two circles with arbitrary first marginal. Conditionally at each first coordinate use a mixture of at most $d$ probabilities, each either a point mass or a Poisson probability centered at a circle point, with radius $1-1/T$, where $T$ belongs to one fixed list of at most $q$ numbers in $[1,\infty)$. All centers, weights, and selections from the list can be measurable functions of the first coordinate. For $F\in A^{1\times m}$ with $\delta\le|F|\le1$ throughout the closed bidisk and $0<\epsilon<1$ there is a column with

<a id="equation-a-fixed-list-of-conditional-poisson-widths-statement"></a>

$$
G\in A^m,\qquad \|G\|_\infty\le K,\qquad
                  \|1-FG\|_{L^2(\mu)}\le\epsilon,
\tag{13.4.1}
$$

 where $K=K(m,\delta,d,q,\epsilon)$, independent of the numbers in the list. We do not give a polynomial dependence on $q$. The same assertion follows for dominated measures, adjusting for the dominating constant.

<a id="part-a-fixed-list-of-conditional-poisson-a-finite-dictionary-and-its-images-under-the-row"></a>

#### (ii) A finite dictionary and its images under the row

For every small $\theta>0$ there are constants $B=B(m,\delta,q)$, $L=L(m,\delta,q,\theta)$ such that for any $\beta>0$ there is a finite list of columns $V_i\in A^m$ with the properties below.

<a id="equation-a-fixed-list-of-conditional-poisson-widths-a-finite-dictionary-and-its-images"></a>

$$
\begin{gathered}
 \|F V_i\|_\infty\le1,\quad\|V_i\|_\infty\le L,\qquad
 \forall t\in\overline{\mathbb D}\quad\exists r:\quad
       \|1-B F(t,\cdot)V_r(t,\cdot)\|_\infty\le\beta .
 \end{gathered}
\tag{13.4.2}
$$

 At almost every first boundary point $\zeta$ there is a subspace of dimension $\le D_0=d(q+2)$ in which every $F V_i$ has an approximant within $\theta$ in conditional second norm. For this statement keep the mixture label, so the space is a weighted direct sum of the spaces on the individual components. Actual functions of $w$ have the original norm when repeated on those labels. Neither the rank nor the bound $B$ depends on the accuracy $\theta$.

Begin with the finite normalized-cover argument of [Proposition 13.3.7(ii)](#part-a-polynomial-budget-for-conditional-points-bounded-analytic-entries), using unnormalized frozen inverses $U_i$ of norm $\le M_0=M_0(m,\delta)$ constant in $z$. Make the initial errors at the respective fibers as small as desired. The number of columns is unrestricted.

In decreasing order of $T$, update every $U_i$ by [(13.3.64)](#equation-uniform-local-errors-for-a-delayed-target-3), using the **same** $Y$ in a given step. Here $n=\lfloor cT\rfloor$ for a small fixed $c>0$. The fiber supremum of each residual increases by a factor at most $C_*\ge1$ per step. Hence their global supremum is at most $B_0=C_*^q(1+M_0)$, independent of all accuracies. The final columns have norm bounded by a constant depending on $M_0,B_0,q$ and the budget $M$ in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target). Use $B=1+B_0$ and divide the final columns by $B$ to get $V_i$. The initial cover can enforce errors $\beta/C_*^q$ at the selected fibers. This proves [(13.4.2)](#equation-a-fixed-list-of-conditional-poisson-widths-a-finite-dictionary-and-its-images).

Here are the dimension and error checks, prior to division by $B$. At a component of parameter $T'\ge T$, the low term $P_n r_i$ of [(13.3.64)](#equation-uniform-local-errors-for-a-delayed-target-3) differs from its value at the center by at most $C B_0\min(1,n|t|)$ at angular distance $|t|$, by Bernstein, with zero variation if $n=0$. In conditional second norm this costs $\le C B_0\sqrt{n/T'}\le C B_0\sqrt c$. Indeed integrate $\min(1,n^2 t^2)J_{T'}(e^{it})$ below and above $1/n$. At the step $T'=T$, [(13.3.63)](#equation-uniform-local-errors-for-a-delayed-target-2) bounds the remaining term by $C B_0 c^{-1/2}M^{-2}$, using $p=4$ and $n+1>cT$. All the updated residuals therefore lie within $C B_0(\sqrt c+c^{-1/2}M^{-2})$ of the constants on that component.

At any later step on an already treated component, put $b_*=R w^{-n}$ from [(13.3.64)](#equation-uniform-local-errors-for-a-delayed-target-3). If the previous residuals were within $e$ of a common subspace $W$, then the new ones are within

$$
C e+C B_0\sqrt c
        \quad\text{of}\quad b_* W+\operatorname{span}\{1-b_*\}.
$$

 This follows from $r'_i=b_* r_i+(1-b_*)P_n r_i$ and the low-term bound just proved. It adds at most one dimension. A point mass requires just one dimension at the end. Include the constant to pass from the residual to $F V_i$, and sum the dimensions over the $d$ components. Since $q$ is fixed, choose $c$ small and then $M$ large to obtain the required $\theta$. The subspaces may use different approximants on different labels. No holomorphic dependence of the approximants is needed.

<a id="part-a-fixed-list-of-conditional-poisson-using-the-dictionary-in-the-determinant-argument"></a>

#### (iii) Using the dictionary in the determinant argument

For completeness the change of normalization needed because $L$ can be large is specified here. If [(13.4.1)](#equation-a-fixed-list-of-conditional-poisson-widths-statement) fails for arbitrarily large budgets, take a sequence of such failures and separate as in [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality). There are $Y_0=y\mu,\ \|y\|_{L^2(\mu)}\le1$, and a row measure $D$ of variation tending to zero with $\Re\int dY_0\ge\epsilon/2$ and $F Y_0-D$ annihilating all algebra columns. The singular part of the first projection contributes $o(1)$ to the mean by [Theorem 13.4.1(ii)](#part-a-fixed-list-of-conditional-poisson-a-finite-dictionary-and-its-images-under-the-row) of [(13.3.40)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality-2). Denote the first absolutely continuous marginal of $\mu$ by $\rho\,dm$, and the conditional row measure including density of the absolutely continuous part of $D$ by $D_\zeta$. Use the outer function of boundary modulus

$$
1+\rho(\zeta)\|y\|_{L^2(\mu_\zeta)}
                   +(L/\xi)\|D_\zeta\| ,
$$

 taking $L\ge1$. Its first norm is at most $2+o(1)$ for each fixed choice of parameters. Form the analytic functions $\mathcal L(G)$ using [(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries), and set

$$
v_i=\mathcal L(V_i),\qquad H_{ij}=\mathcal L(V_i(FV_j)).
$$

 All entries vanish at zero and have modulus $\le1$ by the chosen outer majorant when $\xi\le1$. The defect of symmetry is at most $2\xi$. Moreover $\|\mathcal L(G)\|_\infty\le(1+\xi/L)\|G\|_\infty$ for general columns. Freeze all factors at $t$. Taking $\beta\le\xi/(2L)$ gives $|v_i-B H_{ir}|\le\xi$. Thus [(13.3.42)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-2)–[(13.3.43)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-3) hold with $B$ in place of $M$ there, and boundary target $\rho\int y\,d\mu_\zeta/O$. These constants are independent of $L$.

In [(13.3.44)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice) take $k=2D_0$. At the boundary replace the factor $F V_j$ in the $Y_0$ part of each entry by the approximant of [Theorem 13.4.1(ii)](#part-a-fixed-list-of-conditional-poisson-a-finite-dictionary-and-its-images-under-the-row), and omit the $D$ part. The resulting matrix has rank at most $D_0$, since the $i$-th row consists of the same linear functional of those approximants. Its entrywise error is at most $\theta+\xi$ by conditional Cauchy–Schwarz and the outer majorant. Each determinant of size $k$ is at most

$$
2^k k! 2^k (\theta+\xi)^{D_0}
$$

 when $\theta+\xi\le1$, by column expansion, since a nonzero term requires at least $D_0$ error columns. The maximum principle transfers the bound to the disk.

Choose first $s\le1/(2D_0)$ small enough that $3 C_B s D_0\log(eD_0/s)<\epsilon/4$ in the last estimate of [(13.3.46)](#equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum), using only $B$ and the fixed rank. Then choose $\theta,\xi$ small enough that the last determinant bound is at most $(s/2)^k$ and $\xi\le(s/100)^2$. Only now fix $L,\beta$, and let the original budgets tend to infinity. The comparisons [(13.3.45)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice-2)–[(13.3.46)](#equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum) give $\Re\int dY_0\le 3 C_B s D_0\log(e D_0/s)+o(1)$, a contradiction. This proves [(13.4.1)](#equation-a-fixed-list-of-conditional-poisson-widths-statement).

The determinant proof does not provide control as the number of widths grows. The bound on the residual during the updates can grow geometrically with that number. This is a separate limitation from the local count in [(13.3.47)](#equation-all-dyadic-scales-of-conditional-atoms-statement). The unrestricted weighted problem and the strict endpoint are not settled here.

<a id="lemma-polynomial-cost-for-a-list-of-poisson-widths"></a>

### Lemma 13.4.2. Polynomial cost for a list of Poisson widths

This replaces the sequential use of [(13.3.64)](#equation-uniform-local-errors-for-a-delayed-target-3) in [Theorem 13.4.1](#theorem-a-fixed-list-of-conditional-poisson-widths) by a sum applied to the original residual. The determinant selection is from [Proposition 13.3.7](#proposition-a-polynomial-budget-for-conditional-points). The resulting budget is polynomial in all three varying parameters below, up to a logarithm.

<a id="part-polynomial-cost-for-a-list-of-statement"></a>

#### (i) Statement

Let $A=A(\mathbb D^2)$, use Euclidean norms and normalized Haar measures and assume $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk. All $C$'s can depend on $m,\delta$. Let $\mu$ be a probability on the torus with arbitrary first marginal. At almost every first coordinate let the conditional law be a mixture of at most $d\ge1$ points or Poisson laws with centers $u\in\mathbb T$ and radii $1-1/T$, the latter from a common list of $q$ parameters in $[1,\infty)$. The selections, centers and weights need only be measurable. Put $Q=q+1,\ D=dQ$. For $0<e<1$ there is $G\in A^m$ with

<a id="equation-polynomial-cost-for-a-list-of-poisson-statement"></a>

$$
\|1-FG\|_{L^2(\mu)}\le e,\qquad
 \|G\|_\infty\le C Q^8 D^8 e^{-4}\log^4(\mathrm e QD/e).
\tag{13.4.3}
$$

 Here $\mathrm e$ is Euler's number. No ratios enter the bound. When $q=0$ use the stronger [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality) directly.

<a id="part-polynomial-cost-for-a-list-of-inputs-and-checks"></a>

#### (ii) Inputs and checks

Use [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) with $p=4$ and [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target)–[(13.3.63)](#equation-uniform-local-errors-for-a-delayed-target-2). Only the unweighted product solution of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses) and the splitting in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) are needed for [(13.3.56)](#equation-ambient-approximation-for-product-probabilities-result-2) here. Indeed $U=h(H_z+\iota_F P^w_{<0}B)$ is analytic by the two boundary formulas, $FU=h$, and one can instead use $U=hH_z+\iota_F P^w_{<0}(hB)$ to get $\|U\|_4\le C\|h\|_4$ by the circle Riesz projection. For $\|h\|_\infty\le4$, the measurable squared graph error on $|U|>M$ is at most $C M^{-4}\int |U|^4$, so the simultaneous splitting gives [(13.3.56)](#equation-ambient-approximation-for-product-probabilities-result-2). [Proposition 13.3.9](#proposition-ambient-approximation-for-product-probabilities) sums the two outer partitions with weights $2^{j+k}$ and $2^{-j-k}$ in [(13.3.59)](#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-3)–[(13.3.61)](#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2), then separates over the first marginals with the second probability fixed. This allows distinct columns for the finitely many grid probabilities used in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target). The partition in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) is nonnegative of degree $\le n$, including $n=0$ when it is just 1. For $T<n+1$ the smaller-radius Poisson law is a positive average of rotations of the larger-radius law. For $T\ge n+1$, compare the two Poisson densities pointwise at cost $C T/(n+1)$.

Write $P_n$ for [Proposition 13.3.10](#proposition-uniform-local-errors-for-a-delayed-target)'s smooth cutoff, obtained for $n\ge1$ from a fixed even smooth multiplier equal to 1 on $[-1,1]$ and zero outside $(-2,2)$, sampled at $k/n$. Its kernel has bounded first norm by two finite differences. Use the constant coefficient when $n=0$. For $r=1-FU$, $(r-P_nr)/w^n\in A$ by the missing Taylor coefficients, with supremum at most $C\|r\|_\infty$, also on each individual $z$-fiber. Thus the single update [(13.3.64)](#equation-uniform-local-errors-for-a-delayed-target-3) is analytic, preserves every zero fiber of $r$, and can cost a fixed factor in residual norm per repetition. In the proof below the quotients are taken on separate differences.

<a id="part-polynomial-cost-for-a-list-of-sum-over-frequency-bands"></a>

#### (iii) Sum over frequency bands

Sort $T_1<\cdots<T_q$ after removing repetitions. Put $n_j=\lfloor cT_j\rfloor$, $0<c<1$, and

$$
\Delta_j=P_{n_{j+1}}-P_{n_j}\quad(j<q),\qquad
 \Delta_q=I-P_{n_q}.
$$

 Choose one $Y_j$ from [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) at $n_j,M$ for each $j$, common to every frozen column. On the circle set $b_j=w^{-n_j}(w^{n_j}-FY_j)$. They have norm $\le C$. For any $U$ use

<a id="equation-polynomial-cost-for-a-list-of-poisson-sum-over-frequency-bands"></a>

$$
\widehat U=U+\sum_{j=1}^q Y_j(\Delta_j r)/w^{n_j},
 \qquad 1-F\widehat U=P_{n_1}r+\sum_{j=1}^q b_j\Delta_j r .
\tag{13.4.4}
$$

 The quotients are analytic, even when cutoffs coincide or start at zero. The second identity is a boundary identity by telescoping. It makes no claim that $b_j$ is analytic. On each fiber the new residual supremum is $\le C Q\|r\|_\infty$ using the old fiber supremum on the right. Also $\|\widehat U\|_\infty\le\|U\|_\infty+CqM\|r\|_\infty$.

Start with any finite set of norm-$\le M_0$ frozen disk inverses $U_i(w)$ as in [(13.3.42)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries-2), where $M_0\ge1$ depends only on length and gap. Set $B=C_0Q$ large enough that $V_i=\widehat U_i/B$ satisfy

<a id="equation-polynomial-cost-for-a-list-of-poisson-sum-over-frequency-bands-2"></a>

$$
\|FV_i\|_\infty\le1,\qquad\|V_i\|_\infty\le L=C M,\qquad
 \forall t\in\overline{\mathbb D}\ \exists r_0:
 \quad\|1-BF(t,\cdot)V_{r_0}(t,\cdot)\|_\infty\le\beta .
\tag{13.4.5}
$$

 The last assertion uses a finite cover chosen with original errors $\le\beta/(CQ)$. No bound on the cover size is used.

On a component of width parameter $T_i$, all terms $j\ge i$ in [(13.4.4)](#equation-polynomial-cost-for-a-list-of-poisson-sum-over-frequency-bands) cost together at most $Cq c^{-1/2}M^{-2}$ in conditional second norm since $n_j+1>cT_j$. For $j<i$, replace $\Delta_j r$ by its center value. Its degree is at most $2n_{j+1}$, its supremum bounded independently of the width, and its center variation in that norm is at most $C\sqrt{n_{j+1}/T_i}\le C\sqrt c$ by Bernstein and integration of $\min(1,n_{j+1}^2 t^2)$ against the Poisson density. This includes zero variation for degree zero. Apply the same replacement to $P_{n_1}r$. After division by $B$, each $FV_l$ lies within

$$
C(\sqrt c+c^{-1/2}M^{-2})
$$

 of the common span of $1,b_1,\ldots,b_{i-1}$ on this component. Use constants on point masses. Keeping separate mixture labels as in [(13.4.2)](#equation-a-fixed-list-of-conditional-poisson-widths-a-finite-dictionary-and-its-images), the weighted direct sum has dimension at most $D$, with the same error. For $0<\theta\le1$ take $c=(\theta/C_1)^2,\ M=C_2/\theta$ with successively large constants. Thus that error is at most $\theta$ and $L\le C/\theta$.

<a id="part-polynomial-cost-for-a-list-of-quantitative-selection"></a>

#### (iv) Quantitative selection

Suppose the infimum at ambient budget $K$ exceeds $e/2$. As in [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality)–[(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries), there are $Y=y\mu,\ \|y\|_{L^2(\mu)}\le1$, and a row measure $E$ with $\|E\|\le1/K$, $YF-E$ annihilating algebra columns and $\Re\int dY>e/2$. The singular part over the first coordinate contributes at most $M_0/K$ by the disk inverses and F. and M. Riesz as in [(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries). Let $\rho\,dm$ be the absolutely continuous part of the first marginal and $E_\zeta$ include the density of the corresponding disintegration of $E$ over Haar. For $0<\xi\le1$ use the outer function of modulus

$$
1+\rho\|y\|_{L^2(\mu_\zeta)}+(L/\xi)\|E_\zeta\|,
  \qquad \|O\|_1\le2+L/(K\xi).
$$

 Divide analytic densities by $O$ to form $\mathcal L$ as in [(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries), $v_i=\mathcal L(V_i)$, $H_{ij}=\mathcal L(V_i(FV_j))$. The entries vanish at zero and are bounded by 1. The symmetry defect is at most $2\xi$. Freezing at interior $t$ uses the $z-t$ factor and $\|\mathcal L(G)\|_\infty\le2\|G\|_\infty$. With $\beta\le\xi/(2L)$, [(13.4.5)](#equation-polynomial-cost-for-a-list-of-poisson-sum-over-frequency-bands-2) gives $|v_i-BH_{ir_0}|\le\xi$. On the boundary this follows directly with the same bound, and $|Bv_{r_0}-\rho\int y\,d\mu_\zeta/O|\le(1+B)\xi$.

Put $k=2D,\ 0<s\le1/(2D)$, and $\theta=\xi=(s/(100k))^2$. Replacing the second factor $FV_j$ in the $Y$ part of each entry by the preceding approximants and omitting $E$ gives rank $\le D$ and entry error $\le\theta+\xi$ by conditional Cauchy–Schwarz. Each $k$-minor is bounded by $4^k k!(\theta+\xi)^{k/2}\le(s/2)^k$ by column expansion, hence also in the disk. No measurable choice of the approximants is needed for this pointwise bound.

In [(13.3.44)](#equation-a-polynomial-budget-for-conditional-points-a-determinant-bound-and-the-choice)–[(13.3.46)](#equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum) maximize $s^{-l}|\det H_{I,J}|$ over $0\le l\le k$ including the empty minor. A minor within a factor $\mathrm e$ of that maximum has $l<k$. Replacing a row or column costs at most $\mathrm e$, a cofactor ratio costs $\mathrm e/s$, and the bordered ratio costs $\mathrm e s$. Thus the error in approximating $Bv_{r_0}$ by $v_J^{\mathsf T}H_{I,J}^{-1}v_I$ is at most $C B^2(s+k\xi+k^2\xi^2/s)\le C' B^2s$, including the empty minor. The bonus in [(13.3.46)](#equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum) with coefficient $C''B^2$ and exponent $1/(1+k\log(k/s))$ therefore has strict slack at the eligibility boundary. The same subharmonic maximum and radial $H^1$ argument give

<a id="equation-polynomial-cost-for-a-list-of-poisson-quantitative-selection"></a>

$$
\left|\int dY\right|
 \le M_0/K+C B^2s D\log(\mathrm e D/s)(2+L/(K\xi)).
\tag{13.4.6}
$$

 Choose $s=a e/[B^2D\log(\mathrm e BD/e)]$ with small fixed $a>0$, then $\theta,\xi,c,M,L,\beta$ as above. It suffices to take $K\ge L/\xi+8M_0/e$. This contradicts separation and permits an algebra approximant with slack. Since $L/\xi\le C(k/s)^4$, [(13.4.3)](#equation-polynomial-cost-for-a-list-of-poisson-statement) follows.

<a id="part-polynomial-cost-for-a-list-of-scope-of-the-gain"></a>

#### (v) Scope of the gain

For disjoint first-coordinate sets of equal mass $1/q$ with $T_j=2^j$, a fixed sublist of $k$ widths captures at most $k/q$ of the labels. Even allowing replacement by one of $k$ Poisson laws up to a fixed density factor $A_0$, a dominating single kernel must have comparable width. Indeed integration on the arc of radius $1/T$ at the original center forces $T'\gtrsim T/A_0$, and on the complement of the arc of radius $c/T$ at the new center, a small absolute $c$ leaves at least half of the old mass, forcing $T'\lesssim A_0 T$. Thus one replacement covers only $O(1+\log A_0)$ dyadic indices. This rules out that simple reduction. The estimate [(13.4.3)](#equation-polynomial-cost-for-a-list-of-poisson-statement) still grows with $q$. It gives no lower bound on the optimal budget. Schur graphs in [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely) supply analytic factors absent for arbitrary measurable centers.

<a id="proposition-moving-poisson-laws-without-a-common-width-list"></a>

### Proposition 13.4.3. Moving Poisson laws without a common width list

We use repeated evaluations of one conditional functional. No analytic selection of centers or widths is required.

<a id="part-moving-poisson-laws-without-a-common-result"></a>

#### (i) Result

Take $A=A(\mathbb D^2)$, $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, normalized Haar and Euclidean norms. For an arbitrary torus probability $\mu$, assume at almost every first coordinate $\zeta$ that the conditional law is a mixture of at most $d\ge1$ probabilities, each a circle point mass or the Poisson law at $(1-1/T)u$, $u\in\mathbb T,\ 1\le T<\infty$. Centers, weights and widths may vary measurably with **no bound on the size of the range of $T$**. For $0<e<1$ there is an algebra column such that

<a id="equation-moving-poisson-laws-without-a-common-width-result"></a>

$$
\|G\|_\infty\le K(m,\delta,d,e),\qquad
            \|1-FG\|_{L^2(\mu)}\le e.
\tag{13.4.7}
$$

 In particular the budget works on $q$ disjoint sets of first marginal mass $1/q$ with $T=2^j,\ 1\le j\le q$, for every $q$ and all centers. No rounding or passage to a limit is needed. For measures dominated by a fixed multiple, divide the tolerance by the square root of that multiple. The dependence on $d$ below is worse than in [Lemma 13.4.2](#lemma-polynomial-cost-for-a-list-of-poisson-widths) when a short global list is known.

<a id="part-moving-poisson-laws-without-a-common-an-analytic-column-in-three-variables"></a>

#### (ii) An analytic column in three variables

Let $U(t)$ be any disk algebra column of norm at most $M_0$, the uniform disk inverse bound for our fixed class, $M_0\ge1$. Write $f(z,t)=F(z,t)U(t)$. For each $0<\theta<1$ there is a column $V(z,w,t)$ in the tridisk algebra with

<a id="equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables"></a>

$$
\begin{aligned}
 E(z,w,t)&= f(z,t)-F(z,w)V(z,w,t),\\
 \|V\|_\infty&\le L_\theta,\qquad \|E\|_\infty\le C,\\
 \sup_{\zeta\in\mathbb T,\ \pi}
 \|E(\zeta,\cdot,\cdot)\|_{L^2(\pi\otimes\pi)}&\le\theta ,
 \end{aligned}
\tag{13.4.8}
$$

 where $\pi$ runs over every **single** component from [Proposition 13.4.3(i)](#part-moving-poisson-laws-without-a-common-result). The constant $C$ is independent of $\theta$. All unindexed constants in this section may depend on $m,\delta$.

Approximate $f$ uniformly to error $\le\theta/8$ by its Fejér mean $h$ in $w$. Apply the unconditional [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay)–[(9.6.22)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2) with the trace variable $t$ left free. The resulting finite identity is

<a id="equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables-2"></a>

$$
\begin{gathered}
h(z,w)-h(z,t)=D_0+\sum_{n=2,4,\ldots}D_n,\quad D_n\in w^n A(\mathbb D^3), \\
|D_0|\le C a,\quad |D_n|\le C\min(na,1/(na)), \qquad a=|w-t|.
\end{gathered}
\tag{13.4.9}
$$

 At $a=0$ take zero. The blocks $P_n$ in [(9.6.22)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2) start above $8n$, the tails above $16n$, and the angular masks have exponents below $4n$, starting at $n$ for $n\ge2$. Both divisions by powers of $t,w$ cancel in the polynomial ring. The masks telescope coefficientwise. For $na\le1/8$ the averages are $1+O(na)$ and the two block values differ by $O(na)$ by Bernstein. For $na>1$ use the geometric sum at $w/t,t/w$ on the circle. In between use the uniform bound. This proves the estimates on the torus needed here. In particular $\sum|D_n|\le C$ there. The graph and endpoint hypotheses in the later parts of [Proposition 9.6.5](curves-graphs-and-singular-inner-functions.md#proposition-summing-all-scales-on-an-arbitrary-analytic-graph) are unused.

For $n=0,2,4,\ldots$ take $Y_n$ in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) at $p=4$ and a single $M\ge2$, and write $b_n=w^{-n}(w^n-FY_n)$ on the circle. Put

$$
V=U(w)-\sum_n Y_n(D_n/w^n).
$$

 All powers cancel analytically in the indicated quotients. Then $L_\theta\le C(1+M)$, and $E$ differs from $-\sum b_nD_n$ by at most $\theta/4$. This proves the ambient bounds by the pointwise sum and [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target).

For two independent samples $w,t$ from $\pi=P_{(1-1/T)u}$, the ratio $w/t$ has Poisson density of radius $(1-1/T)^2$ by its Fourier coefficients. It is bounded by $C T/(1+T|\varphi|)^2$ in angular coordinates $-\pi\le\varphi\le\pi$, and $a\asymp|\varphi|$. Thus

$$
\|D_0\|_2\le C/\sqrt T,\qquad
 \|D_n\|_2\le C\min\{\sqrt{n/T},\sqrt{T/n}\}.
$$

 For $n\le T$ integrate $\min(1,n^2\varphi^2)$ below and above $1/n$. For $n\ge T$ use the density bound $CT$ and split at the same place. Assign scale 1 to $D_0$. For $A_0>2$ all scales outside $[T/A_0,A_0T]$ together cost $C/\sqrt{A_0}$ by geometric summation and the ambient bound on $b_n$. Inside this interval use [(13.3.63)](#equation-uniform-local-errors-for-a-delayed-target-2) for the first sample and $\|D_n\|_\infty\le C$, paying $C(1+\log A_0)\sqrt{A_0} M^{-2}$. Choose $A_0$, then $M$, to make the total including $\theta/4$ at most $\theta$. For a point mass every $D_n$ vanishes. This proves [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables), with $L_\theta\le C\theta^{-2}$ sufficient.

<a id="part-moving-poisson-laws-without-a-common-normalization-and-tensor-evaluations"></a>

#### (iii) Normalization and tensor evaluations

Suppose the infimum of the error at ambient budget $K$ is greater than $e/2$. Use [(13.3.39)](#equation-a-polynomial-budget-for-conditional-points-statement-and-a-measure-inequality)–[(13.3.41)](#equation-a-polynomial-budget-for-conditional-points-bounded-analytic-entries). There exist $Y=y\mu$, $\|y\|_{L^2(\mu)}\le1,\ \Re\int dY>e/2$, and a row measure $D$ of variation $\le1/K$ such that $FY-D$ annihilates all algebra columns. On the singular part of the first projection the contribution to $\int dY$ has modulus at most $M_0/K$. The projection after any algebra test is analytic with no constant coefficient by F. and M. Riesz, so all disk tests vanish on that singular part simultaneously by separability. Use the frozen disk inverses there.

Write $\rho\,dm$ for the absolutely continuous part of the first marginal, and $D_\zeta$ for disintegration of the absolutely continuous part over Haar, with its density included. For $0<\xi<1$ take outer $O$ with

$$
|O|=1+\rho\|y\|_{L^2(\mu_\zeta)}+\|D_\zeta\|/\xi,\qquad
             \|O\|_1\le2+1/(K\xi).
$$

 For every disk column $P(t)$, division of the projected density by $O$ gives $\ell_z(P)$ analytic in $z$, zero at 0. On almost every first boundary coordinate,

<a id="equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations"></a>

$$
\ell_\zeta(P)=\frac{\rho\int y F P\,d\mu_\zeta-\int dD_\zeta P}{O},
 \qquad g_\partial=\frac{\rho\int y\,d\mu_\zeta}{O}.
\tag{13.4.10}
$$

 Thus $\|\ell_z\|\le1$ throughout by the maximum principle for $H^1$ functions with bounded boundary values, since $1/O$ is bounded. For a bidisk algebra input one evaluates its frozen column at $z$ by the module property, or just by polynomial approximation. A syzygy $FP=0$ throughout the bidisk gives $|\ell_z(P)|\le\xi\|P\|_\infty$.

The functional $\ell_z^{\otimes k}$ acts on a tensor of disk columns, one in each of $k$ variables, multiplied by any scalar polynomial in these variables. Represent $\ell_z$ for fixed $z$ by a row measure of variation $\le1$, and take its product in all the variables. This bounds the operation by the supremum of the Euclidean tensor norm. Polynomial density shows independence of extensions and analyticity of the output for analytic tensors continuous on the closed polydisk, including $z$. Its boundary formula uses [(13.4.10)](#equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations) separately in every variable. Uniform approximation first by polynomials and a countable intersection of full-measure sets justify this assertion. There is no integration of arbitrary boundary values of $H^\infty$ against the singular part of the first marginal.

Take a finite list $U_i(t)$, of norm at most $M_0$, such that for every first coordinate $z$ of the closed disk there is an $r$ with

$$
\|1-f_r(z,\cdot)\|_\infty\le\beta,\qquad f_i=FU_i .
$$

 Use the gap on the parent, the disk theorem with radial approximation and correction, and compactness. For this $r$, put $v_r=\ell_z(U_r)$. On the boundary $|v_r-g_\partial|\le\beta+M_0\xi$. At any such point, for any disk column $P$,

<a id="equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations-2"></a>

$$
|\ell_z(P)-\ell_z(U_r F(z,\cdot)P)|
       \le (\beta+2M_0\xi)\|P\|_\infty.
\tag{13.4.11}
$$

 Indeed $P(FU_r)-U_r(FP)$ is a global syzygy for fixed $P$. The remaining error uses the fiber estimate on $f_r$. This argument works on the boundary directly. The same bound can be used in one variable of a tensor contraction by contracting the other variables first at the point in question.

<a id="part-moving-poisson-laws-without-a-common-products-over-pairs-of-samples"></a>

#### (iv) Products over pairs of samples

For each index $i$ form $V_i,E_i$ by [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables). For $0\le k\le d+1$, choose arbitrary vertex indices $i_a,j_a$ for $1\le a\le k$ and an independent label $l_{ab}$ for each $1\le a<b\le k$, all from the same finite list. Suppress $z$. Write

<a id="equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples"></a>

$$
C_k(\mathbf t)=\prod_{a<b} E_{l_{ab}}(t_b,t_a),\quad
 P_k=C_k\bigotimes_{a=1}^k U_{i_a}(t_a),\qquad
 h_k=\ell^{\otimes k}\left(P_k\prod_{a=1}^k f_{j_a}(t_a)\right).
\tag{13.4.12}
$$

 Use $h_0=1$. The notation includes all label choices. The analytic functions have modulus $\le C_d$, where $C_d$ may depend on $m,\delta,d$ but is independent of $\theta,\xi,\beta$ and the list size. At size $d+1$,

<a id="equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples-2"></a>

$$
|h_{d+1}|\le C_d(\theta+\xi).
\tag{13.4.13}
$$

 On the boundary, any term of the tensor expansion using $D$ costs at most $C_d\xi$. For the remaining term apply Cauchy–Schwarz against the product of the $d+1$ copies of $y$, each normalized by $\rho/O$. Under the product probability, first select the mixture labels independently. Two are identical. For the corresponding pair use [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables) and for all other factors use their supremum bounds. This gives [(13.4.13)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples-2) on the boundary and then throughout by analyticity. It uses no lower bound on any label weight.

For $k\le d$ introduce the last variable $w$ and the algebra column

$$
W_k=\sum_{a=1}^k
  \left(\prod_{b<a}E_{j_b}(w,t_b)\right)V_{j_a}(w,t_a)
  \left(\prod_{b>a}f_{j_b}(t_b)\right),\quad
 N_k=\ell^{\otimes(k+1)}(P_k\otimes W_k).
$$

 Take $W_0=N_0=0$. The norm of $P_k\otimes W_k$ is bounded by $C_d L_\theta$. Telescoping gives

$$
F(w)W_k=\prod_a f_{j_a}(t_a)-\prod_a E_{j_a}(w,t_a).
$$

 Apply [(13.4.11)](#equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations-2) in $w$ to $N_k$. The first product gives $h_k v_r$. The second gives an evaluation at size $k+1$, with the old pair labels retained, new pair labels $j_a$, last vertex $U_r(w)$, and the extra factors $f$ absent. Put $f_r$ on **every** vertex as those extra factors. This changes the result by at most $C_d\beta$ for $\beta\le1$, since $\|1-f_r\|\le\beta$ on the whole fiber. In particular, pointwise in the disk and almost everywhere on the boundary,

<a id="equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples-3"></a>

$$
|h_k v_r-N_k|\le \max_{\rm labels}|h_{k+1}|
                       +C_d(1+L_\theta)(\beta+\xi).
\tag{13.4.14}
$$

 For $k=0$ this just uses $h_1=\ell(U_r f_r)$ among the choices. The only occurrence of $r$ is in the comparison at one point.

<a id="part-moving-poisson-laws-without-a-common-choosing-the-size"></a>

#### (v) Choosing the size

For $0<s<1/4$ set $q_k=s^{-k}|h_k|$, taking every label choice, and $\mathcal Q=\max_{0\le k\le d+1}q_k$, so $1\le\mathcal Q\le\exp B$ for $B=1+\log C_d+(d+1)\log(1/s)$, enlarging $C_d\ge1$ once for all. Take $\theta$ small, then $L_\theta$ from [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables), and then $\beta,\xi$ small, so that

$$
C_d(\theta+\xi)\le s^{d+1}/4,\qquad
 C_d(1+L_\theta)(\beta+\xi)\le s^{d+1},\qquad
                   \beta+M_0\xi\le s .
$$

 A choice with $q_k\ge\mathcal Q/\mathrm e$ is eligible. It has $k\le d$, and [(13.4.14)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples-3) gives

$$
|N_k/h_k-v_r|\le 2\mathrm e\,s.
$$

 This includes the empty choice when eligible. Use the maximum in [(13.3.46)](#equation-a-polynomial-budget-for-conditional-points-a-single-subharmonic-maximum), now over these choices, of

$$
\Re(\lambda O N_k/h_k)+A_1 s B|O|q_k^{1/B},
                    \qquad |\lambda|=1 .
$$

 At a threshold of eligibility the bonus for a maximal $q$ exceeds the threshold bonus by at least $A_1 s|O|/2$, so for an absolute $A_1>8\mathrm e+2$ the dropped term cannot win. Locally this is a finite maximum of subharmonic functions with nonvanishing denominators. Its value at zero is $A_1 s B|O(0)|$ because every positive-size evaluation vanishes. Its modulus is bounded by $(M_0+2\mathrm e s+\mathrm e A_1sB)|O|$. Radial limits of the finite maximum agree with the corresponding boundary maximum by the strict comparison at the switching threshold. The radial means therefore pass by $H^1$ uniform integrability. The submean inequality, [(13.4.10)](#equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations) and the boundary comparison for $v_r$, with free phase $\lambda$, give

<a id="equation-moving-poisson-laws-without-a-common-width-choosing-the-size"></a>

$$
\left|\int dY\right|\le M_0/K+
                        C sB(2+1/(K\xi)).
\tag{13.4.15}
$$

 Choose $s$ first so $3CsB<e/4$, then the parameters in the preceding order, and finally $K\ge \xi^{-1}+8M_0/e$. This contradicts separation. Approximating the infimum with slack proves [(13.4.7)](#equation-moving-poisson-laws-without-a-common-width-result).

<a id="part-moving-poisson-laws-without-a-common-open-step"></a>

#### (vi) Open step

For $d=1$, only one pair estimate is needed. The proof for larger $d$ pays for the complete set of pairs in [(13.4.12)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples) and for the accuracy $s^{d+1}$. It does not cover an unbounded number of conditional atoms. In particular [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables) is a statement about two samples from the **same** law of a specified form. For a general conditional law the distance between samples has no given relationship to the local thickness at either sample. Small delayed errors in Haar averages alone do not justify [(13.4.13)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples-2) for such laws. One possibility is to replace the repeated-label argument by a bound on [(13.4.12)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples) for the actual analytic functionals. The unrestricted estimate in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) and the strict endpoint remain open.

<a id="proposition-broadened-conditional-laws-at-every-dyadic-scale"></a>

### Proposition 13.4.4. Broadened conditional laws at every dyadic scale

In [(13.3.30)](#equation-multiple-widths-in-the-separated-sampling-estimate-result)–[(13.3.32)](#equation-multiple-widths-in-the-separated-sampling-estimate-result-3) the ratio of consecutive moment scales can be taken to be two. The number and ratios of the broadening widths are unrestricted. This uses the polynomial bound in [Lemma 13.4.2](#lemma-polynomial-cost-for-a-list-of-poisson-widths), not a passage to an unbounded list in that estimate.

<a id="part-broadened-conditional-laws-at-every-dyadic-statement"></a>

#### (i) Statement

Use normalized Haar, Euclidean norms, $A=A(\mathbb D^2)$, $F\in A^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk. Take a finite family of probabilities $\sigma_i\in\mathcal P_z$ with conditional moments $1,\ldots,d_i-1$ zero, conditionally supported on at most $b$ points per equal half-open angular $d_i$-cell. Let

$$
d_{i+1}\ge 2d_i,\qquad a_i>0,\qquad\sum a_i\le1,\qquad
       1\le T_i\le\infty .
$$

 Let $\nu_i$ be the convolution in the second angle of $\sigma_i$ with the Poisson probability of radius $1-1/T_i$, using no convolution for $T_i=\infty$. For every $0<e<1$ there is $K=K(b,m,\delta,e)$ such that

<a id="equation-broadened-conditional-laws-at-every-dyadic-scale-statement"></a>

$$
\exists G\in A^m,\quad \|G\|_\infty\le K,\quad
        \|1-FG\|_{L^2(m_2+\sum a_i\nu_i)}\le e.
\tag{13.4.16}
$$

 In particular point laws and broadened ones may be combined. In the sampling assertion use $1\le T_i\le N$, $J_T(e^{it})=T/(1+T|t|)^2$ for $|t|\le\pi$, and a law $\lambda$ on $w^N=z^{N+1}$ with first marginal Haar. Then

<a id="equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2"></a>

$$
\begin{aligned}
 J_N*\lambda_z\le C_1\left(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\right)
 \quad\Longrightarrow\quad
 &\exists g\in A_{\Gamma_N}^m,\quad \|g\|_\infty\le K',\\
 &\|1-(F\circ\gamma_N)g\|_{L^2(\lambda)}\le e,
 \end{aligned}
\tag{13.4.17}
$$

 where $K'=K'(C_1,b,m,\delta,e)$ and the norm on the curve uses its usual parametrization.

For [(13.4.16)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement) it suffices to prove the estimate with a smaller absolute multiple of $e$ using the polynomial densities $V_T$ of [(13.3.30)](#equation-multiple-widths-in-the-separated-sampling-estimate-result)–[(13.3.33)](#equation-multiple-widths-in-the-separated-sampling-estimate-one-broadened-conditional-law-with-an) with $T=\lceil T_i\rceil$ for each finite parameter. Indeed the squared modulus of $\sum_{l=0}^{T-1}\exp(-l/T)w^l$ divided by $\sum_{l=0}^{T-1}\exp(-2l/T)$ is comparable to $J_T$ by the geometric sum and $T\asymp\lceil T_i\rceil$ with $T_i\le\lceil T_i\rceil\le2T_i$. Both kernels are comparable to the original Poisson density. Below use rounded $T_i$ and keep the notation $\nu_i$ for these polynomial convolutions or the original atomic laws. All still have the moment gap. Couple a sample $w$ with its original center $u$ from $\sigma_{i,z}$. For $s>0$ the probability of angular displacement $>s$ is $\le C/(T_i s)$, also at infinite $T_i$ by convention.

<a id="part-broadened-conditional-laws-at-every-dyadic-concentrated-indices-and-local-estimates"></a>

#### (ii) Concentrated indices and local estimates

Use the weights of [Proposition 13.3.8](#proposition-all-dyadic-scales-of-conditional-atoms)

$$
t_j=\sum_i2^{-|i-j|/2}a_i,\qquad x_i=t_iT_i/d_i .
$$

 Then $a_j\le t_j\le1,\ \sum t_j\le6$, and $d_j/t_j$ increases by factors at least $\sqrt2$. Fix a threshold $R'>1$. Call the indices with $x_i>R'$ active. Keep the original $t_j$ and indices when taking this subset. Fix $p\ge1,\ P=p+1,\ h=2^{-p-4}$. Use only active indices in

$$
J_i=\{j\le i:d_i\le 2^p d_j\},\qquad
 E_j=\{(z,w):{\rm dist}(w,\operatorname{supp}\sigma_{j,z})\le h/d_j\}.
$$

 There are at most $P$ choices in each direction of the relation $j\in J_i$.

Here are the patch details for $j$ fixed. For each $d_j$-cell $I$ take $I^*$, its union with both neighbors, without repetitions. For every $i$ with $j\in J_i$, retain the centers $u$ of $\sigma_{i,z}$ within $h/d_j$ of $I^*$ and within $2h/d_j$ of the support of $\sigma_{j,z}$. There are at most $C b$ possible reference centers of $\sigma_{j,z}$ in the $3h/d_j$ enlargement of $I^*$. Each of their $2h/d_j$ neighborhoods has length at most $4h\,2^p/d_i<2\pi/d_i$ and hence meets at most two $d_i$-cells. Thus across the nearby levels there are at most $C b^2 P$ retained centers and at most $P$ finite widths. These finite selections are measurable, for instance by ordering atoms by argument.

Form a measure on the patch by integrating in $z$ and keeping the **whole** Poisson probabilities at the retained centers (or point masses), with their original atomic weights times $a_i$. For $w\in E_j\cap I^*$ and ${\rm dist}(u,w)\le h/d_j$, the coupled contribution is dominated by an absolute multiple of this measure. Its mass summed over $I$ is $\le C\sum_{i:j\in J_i}a_i$ by bounded multiplicity. Apply [(13.4.3)](#equation-polynomial-cost-for-a-list-of-poisson-statement) to each normalized positive measure at tolerance $c_0\tau$ with $0<\tau<1$, using zero on null measures. The first marginal after selection may change. The ambient bound $K_p\ge1$ is polynomial in $P,1/\tau$ up to a logarithm for fixed $b,m,\delta$.

Blend the patch columns using $\mathbf1_I*\Phi_L$ as in [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2), with Fejér degree $L=\lceil C d_j(1+K_p)^2/\tau^2\rceil$. Their sum is one and the total weight from $w\notin I^*$ is at most $C d_j/L$. Squared convexity, the mass bound and the displacement tail give Laurent columns $Q_j\in w^{-r_j}A^m$, $r_j\le C_{p,\tau}d_j,\ \|Q_j\|_\infty\le K_p$ on the torus, with

<a id="equation-broadened-conditional-laws-at-every-dyadic-scale-concentrated-indices-and-local-estimates"></a>

$$
\sum_i a_i\sum_{j\in J_i}
      \int_{E_j}|1-FQ_j|^2d\nu_i
   \le C P\left(\tau^2+\frac{(1+K_p)^2}{h R'}\right).
\tag{13.4.18}
$$

 Indeed the bad displacements for each pair have probability $\le C d_j/(hT_i)\le C/(hR')$. Charge these once per pair with the global bound before using the patches. Applying [(13.4.3)](#equation-polynomial-cost-for-a-list-of-poisson-statement) directly to kernels truncated to an event would require a justification of the changed measure.

<a id="part-broadened-conditional-laws-at-every-dyadic-the-analytic-corrections"></a>

#### (iii) The analytic corrections

We give the details that permit use of [(13.3.49)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent)–[(13.3.54)](#equation-all-dyadic-scales-of-conditional-atoms-analytic-correction-and-parameters-2) after broadening. References for the mask estimates are [(13.3.20)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation)–[(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column) and [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3)–[(13.3.29)](#equation-fixed-ratios-for-many-conditional-laws-the-overlapping-frequencies).

Choose $0<\gamma,\eta<1/4,\ A_0>1,\ \rho_0=\gamma^2/(2b)$, and $0<c<\min(1/10,\gamma\rho_0\eta\exp(-A_0)/4)$. For active $j$ use

$$
H_j(z,v)=1+2\sum_{l\ge1}\sigma_{j,z}(w^l)v^l,\qquad
 C_j=\frac{\beta t_j H_j}{1+\beta t_j H_j},
 \qquad\beta=\eta\exp(-x),\quad 0\le x\le A_0.
$$

 Analyticity in $z$ follows by testing $z^k w^l$ for $k\ge1$, and $\Re H_j\ge0$ by the Poisson formula. Evaluate at $v=(1-c t_j/d_j)\bar w$ and smooth in $v$ by the same positive polynomial averages as in [(13.3.20)](#equation-summing-separated-conditional-corrections-analytic-polynomials-in-the-opposite-orientation), independent of $x$, to error $\le\gamma$ and degree $N_j\le C_{\gamma,c} d_j/t_j$. Cauchy's derivative estimate and a normalized squared Fejér kernel suffice. With the resulting $A_j$, write $b_j=1-A_j,\ B_j=\prod_{k<j}b_k,\ S_j=B_j A_j^2$ over active indices. The convex disk $|A_j|^2+|1-A_j|^2\le1$ gives

$$
\sum_{j=l}^r |S_j|\le 2(|B_l|-|B_{r+}|),\qquad
    \int\sum |S_j|\,dm_2\le\sum_j(A_j)_0\le6\eta .
$$

 Here $B_{r+}$ includes the factor $b_r$, and the zero subscript denotes the constant in $v$.

- At a center of mass at least $\rho_0/d_i$, if the displacement is at most $ct_i/d_i$ then $\Re H_i\ge\rho_0/(2ct_i)$ by the Poisson lower bound. Hence $|1-C_i|\le\gamma/2$. The exception has mass at most $b\rho_0+C/(cR')\le\gamma^2$ once $R'\ge 2C/(c\gamma^2)$. Thus $\|b_i\|_{\nu_i}\le3\gamma$ uniformly in $x$.

- For $l=\min J_i$, $B_l$ is a convex average of contractive rational functions in $v$ of degree at most $b\sum_{j<l}d_j\le2b\,2^{-p}d_i$ and constant term $\ge1-6\eta$. This uses independent rotations in the smoothing of the rational functions for the original atomic laws. By the moment gap, $\nu_{i,z}(I)\le C(m(I)+1/d_i)$ on every arc, by a centered Fejér kernel and covering. The level sets of $1-\Re R$ for a rational function of degree $D$ in this average have at most $2D$ arcs unless trivial, by clearing the nonzero denominator. Integration over levels as in [(13.3.28)](#equation-fixed-ratios-for-many-conditional-laws-a-form-allowing-different-test-and-3) gives $\|1-B_l\|_{\nu_i}\le C\sqrt{\eta+b\,2^{-p}}$. The sum of $|S_j|$ outside $J_i$ therefore costs $C(\sqrt{\eta+b\,2^{-p}}+\gamma)$ in that norm.

- Off $E_j$, $|A_j|\le C\eta/h^2+\gamma$ by [(13.3.50)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-2) applied to the **reference** $\sigma_j$. Specifically $H_j$ is bounded at radius $1-1/d_j$ by Schwarz's lemma of order $d_j$ on its Cayley transform. The integrand difference to the working radius at angular distance $t>0$ is bounded by $C/[d_j t(t+1/d_j)]$. Use the arc mass bound for $\sigma_j$ from $h/d_j$ to $1/d_j$ and on dyadic shells beyond.

- Before smoothing, $|C_j(1-C_j)|\le\min(y,1/y)$ with $y=\eta t_j|H_j|\exp(-x)$ (zero for $y=0$). Its $x$-integral is at most two. The radius is fixed during this averaging. Smoothing changes the product by at most $2\gamma$, so for one common $x$ the sum $\sum_{j\in J_i}|A_j b_j|$ in the direct sum of $a_i\nu_i$ costs at most $C P\sqrt{1/A_0+\gamma}$ by Cauchy–Schwarz. Subtracting these errors from the telescoping sum $\sum_{j\in J_i} B_j A_j=B_l-B_{i+}$ proves [(13.3.52)](#equation-all-dyadic-scales-of-conditional-atoms-a-common-choice-of-nearly-idempotent-4) with the same parameters.

Choose $U$ by [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) with $H=1-FU,\ \|H\|_{m_2}\le\xi,\ \|H\|_\infty\le C_0,\ \|U\|_\infty\le C_\xi$, where $C_0$ is independent of $\xi$. Put

$$
G=U+\sum_j S_jQ_j(H-\mathcal T_j H)
$$

 using the smooth cutoffs at $M_j=\lceil C_*d_j/t_j\rceil$ in $w$, equal to one through $M_j$ and zero from $2M_j$. Choose $C_*$ so successive ratios are at least $6/5$ and $M_j\ge r_j+2N_j+\sum_{k<j}N_k$, possible by geometric growth. The missing low powers make this analytic. The bound on the column is $C_\xi+C C_0 K_p$, and the residual is bounded by $R_*=C_0(1+C K_p)$. By [(13.3.23)](#equation-summing-separated-conditional-corrections-one-simultaneous-analytic-column) the finite sum can be dilated in $z$ into the algebra without increasing the column bound, with convergence for every $w$ at a.e. $z$ by the finite coefficient representation. All measures have first marginal Haar. Apply this at the end with slack.

For completeness the shell estimate for each original offset $0\le l\le p$ is

$$
\sum_{j:\ j\in J_{j+l}}a_{j+l}
           \|\mathcal T_jH\|_{\nu_{j+l}}^2\le C_{*,p}\xi^2 .
$$

 Frequencies below $d_j$ cost at most $C\xi^2$ after summing by the gap. Partition the remaining part of each dyadic shell $[2^k,2^{k+1})$ into blocks of length at most $d_j$, orthogonal within each block conditionally. The shell norm coefficient including $\sqrt{a_{j+l}}$ is bounded by $C_{*,p}(2^k/M_j)^{1/2}\mathbf1_{2^k<2M_j}$ since $a_{j+l}\le2^{p/2}t_j$. Its row and column sums are bounded by geometric growth. This proves the assertion by the matrix Schur test.

On $\nu_i$ the residual is the sum

$$
H(1-\sum_{J_i}S_j)+H\sum_{J_i}S_j(1-FQ_j)
 +\sum_{J_i}S_j FQ_j\mathcal T_jH
 -\sum_{j\notin J_i}S_jFQ_j(H-\mathcal T_jH).
$$

 Bound the first and fourth terms by the mask estimates. In the second use [(13.4.18)](#equation-broadened-conditional-laws-at-every-dyadic-scale-concentrated-indices-and-local-estimates) with $\sum|S_j|\le2$ on $E_j$, and the off-set bound outside. Apply the shell estimate to the third. With $\mathcal E$ the error norm on the active mixture, this gives

<a id="equation-broadened-conditional-laws-at-every-dyadic-scale-the-analytic-corrections"></a>

$$
\begin{aligned}
 \mathcal E\le C C_0\big[&
 (1+K_p)(\sqrt{\eta+b2^{-p}}+\gamma)
 +P\sqrt{1/A_0+\gamma}+\sqrt P\,\tau\\
 &+(1+K_p)\sqrt{P/(hR')}
 +P(1+K_p)(C\eta/h^2+\gamma)^2\big]+C_{*,p,K_p}\xi .
 \end{aligned}
\tag{13.4.19}
$$

 The Haar error is at most $\xi+C C_0 K_p\sqrt\eta$, by integration of the sum of masks.

<a id="part-broadened-conditional-laws-at-every-dyadic-all-choices-before-the-laws"></a>

#### (iv) All choices before the laws

For the dilute part $x_i\le R,\ R\ge1$, its density $p_R$ including the weights satisfies $\|p_R\|_2\le C\sqrt R$ as in [(13.3.34)](#equation-multiple-widths-in-the-separated-sampling-estimate-dilute-and-concentrated-summands). Indeed truncate a test $u\in L^2(m_2)$ at $M_i=\lceil 8R d_i/t_i\rceil$ without changing its integral against the polynomial density. Apply Cauchy–Schwarz over the indices and the preceding shell proof to this truncation on both frequency signs, using $a_i\le t_i$ and the two initial blocks of length $\le d_i$. The shell coefficient is at most $C\sqrt R\,(2^k/M_i)^{1/2}$ on the retained shells, and $M_i$ increases by factors at least $8\sqrt2/9$. Duality gives the claim.

Allowing the initial kernel comparison and final dilation, let $e_0$ be a sufficiently small absolute multiple of $e$. Take $\tau=c_1 e_0/(C_0P)$. The bound in [(13.4.3)](#equation-polynomial-cost-for-a-list-of-poisson-statement) for the patches is polynomial in $P$ up to logarithms for fixed $e_0,b,m,\delta$. Choose $c_1$ small, then $p$ large to make the contribution of $(1+K_p)\sqrt{b2^{-p}}$ below $e_0/20$. This fixes $R_*$ before the next choices.

Take $J$ so large that $R_*/\sqrt J<e_0/10$. Starting at $R_0=1$, given $R_s$ choose $\eta,\gamma$ sufficiently small and $A_0$ sufficiently large to make their terms in [(13.4.19)](#equation-broadened-conditional-laws-at-every-dyadic-scale-the-analytic-corrections) and the Haar bound below $e_0/10$ in total, and

$$
C\sqrt{R_s}\, R_* C C_0K_p\sqrt\eta < e_0^2/200.
$$

 Fix $\rho_0,c$, then choose $R'=R_{s+1}>R_s$ sufficiently large for both the concentration estimate and the leakage term in [(13.4.19)](#equation-broadened-conditional-laws-at-every-dyadic-scale-the-analytic-corrections) at cost $e_0/20$. Fix the smoothing and cutoff constants for this choice. After $J$ steps take $\xi$ small enough for all finitely many estimates, including $C\sqrt{R_s}R_*\xi<e_0^2/200$.

Some $(R_s,R_{s+1}]$ has total weight $\le1/J$. Use the construction for $x_i>R_{s+1}$. The omitted interval costs $R_*/\sqrt J$. On the dilute part the squared error costs at most

$$
\|p_{R_s}\|_2\|1-FG\|_{L^4(m_2)}^2
             \le C\sqrt{R_s} R_* \|1-FG\|_{L^2(m_2)} .
$$

 These estimates prove [(13.4.16)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement), also with an empty active family. Countable families follow by finite truncation with slack using the common ambient bound on the remaining mass.

<a id="part-broadened-conditional-laws-at-every-dyadic-sampling-and-scope"></a>

#### (v) Sampling and scope

Use [(15.3.24)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling-2) and [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2). A smooth cutoff $\mathcal T$ in $w$ equal to one through $N$ and zero from $2N$ has kernel dominated by $C J_N$ by finite differences. Cauchy–Schwarz and [(13.4.17)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2)'s hypothesis bound $\|\mathcal T u\|_\lambda$ by $C\sqrt{C_1}\|u\|_{m_2+\sum a_i\nu_i}$ using the original Poisson laws. Use [(13.4.16)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement) with adjusted tolerance, and set $U=\mathcal T G,\ H=\mathcal T(1-FG),\ k=1-FU-H\in w^{N+1}A$. Take a disk algebra inverse $Y$ of the restricted row with common disk bound. With tildes denoting restriction, $g=\widetilde U+Y\widetilde k$ is in the semigroup algebra because the second term starts at $(N+1)^2\ge N(N-1)$. All its factors are bounded in the supremum norm, and the residual is $\widetilde H$. This proves [(13.4.17)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2).

For example the sampled Fejér mixture [(13.3.32)](#equation-multiple-widths-in-the-separated-sampling-estimate-result-3) obeys the hypothesis by the grid kernel calculation in [(15.3.25)](fourier-support-and-analytic-square-functions.md#equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in). In particular [(13.3.36)](#equation-vanishing-overlap-with-boundedly-many-bands) is included without using its eventual large separation. The argument uses the count per cell and the moment gaps on **separate** reference laws. It does not supply a decomposition for arbitrary admissible densities.

<a id="proposition-two-scales-of-concentrated-fiber-mass"></a>

### Proposition 13.4.5. Two scales of concentrated fiber mass

A limitation of the majorants in [Proposition 13.4.4](#proposition-broadened-conditional-laws-at-every-dyadic-scale), even with an arbitrary number of levels. The example is admissible in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). One version is uniformly solvable for all parent rows by [Proposition 13.3.9](#proposition-ambient-approximation-for-product-probabilities).

<a id="part-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities"></a>

#### (i) Admissible clustered probabilities

Fix $a=0$ or $1$. Take $n\ge4,\ M=n^8$ and integer $N$ with $N^{1/4}\ge2M$. At each first coordinate $z\in\mathbb T$ use the uniform probability $\omega_z$ on the $n^2$ points

$$
u_{jr}=z^a \exp(2\pi i j/n+i r/n^3),\qquad
                              0\le j,r<n .
$$

 Set

<a id="equation-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities"></a>

$$
\rho(z,w)=n^{-1}+(1-n^{-1})(\Phi_{M-1}*\omega_z)(w),
\tag{13.4.20}
$$

 where $\Phi_{M-1}$ is the normalized Fejér kernel. Both degrees are below $M$, the density is between $1/n$ and $M$, and every positive conditional moment of order $l$ is a constant times $z^{al}$. This gives the required annihilation of $zA$ and the envelope. On $w^N=z^{N+1}$, denote by $\lambda_z$ the law giving each grid point weight $\rho(z,w)/N$. These sum to one by the degree condition. Put $f_z=J_N*\lambda_z$, with the kernels of [(13.4.17)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2).

Let $E_{jr}$ be the arc of angular radius $n/M$ at $u_{jr}$, $E$ their union, and $D_j$ the arc of radius $2/n^2$ at $u_{j0}$. Then

<a id="equation-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities-2"></a>

$$
m(E)\le C n^3/M,\quad
 \int_{\mathbb T\setminus E} f_z\,dm\le C/n,\qquad
 \int_{\cup_{(j,r)\in I} E_{jr}} f_z\,dm
                   \le C(|I|/n^2+1/n) .
\tag{13.4.21}
$$

 Indeed the sampled kernel for each point before weighting has mass one. Its mass beyond distance $n/(2M)$ is $O(1/n)$ by the bound $C/(M t^2)$ at distance $t$ and grid counting in successive doubled shells. Convolution with $J_N$, of mass comparable to one, adds tail $O(M/(nN))$. The arcs are disjoint. Charge the entire constant summand and all tails only once in each inequality. As in [(13.3.37)](#equation-vanishing-overlap-with-boundedly-many-bands-2), the grid fraction in $E$ is $O(n^3/M+n^2/N)$, so the mass above any fixed cell density tends to one.

<a id="part-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales"></a>

#### (ii) Allow arbitrarily many comparison scales

Uniformly in $z$ and in all finite or countable families from [(13.4.17)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2), for fixed $b,C_1$,

<a id="equation-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales"></a>

$$
\int \min\left\{ f_z,\ C_1\left(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\right)\right\}dm
                     \le C(b,C_1)n^{-1/2}.
\tag{13.4.22}
$$

 Here $a_i\ge0,\ \sum a_i\le1,\ d_{i+1}\ge2d_i$, each $\sigma_{i,z}$ has moments zero in orders $1,\ldots,d_i-1$ and at most $b$ points per equal $d_i$-cell. Only these fiberwise hypotheses are needed. The estimate allows a different $1\le T\le N$ at every comparison point, and even a probability mixture of these parameters there, integrating the corresponding kernels instead of using a common $T_i$.

Discard the complement of $E$ by [(13.4.21)](#equation-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities-2). All contributions with $T\le n^4$, including the constant, cost $O(C_1 n^4 m(E))=O(C_1/n)$ on $E$. For $T>n^4$ the total contribution from displacements exceeding $1/(4n^3)$ is $O(C_1/n)$ by the kernel tail and the sum of weights. A remaining contribution on $E_{jr}$ needs a comparison point in $D_j$ and within $1/(3n^3)$ of $u_{jr}$, so any point can serve only one pair.

For $d_i\le n^{5/2}$, the number of comparison points available inside each $D_j$, **summed over all these levels**, is

$$
\le C b\sum_{d_i\le n^{5/2}}(1+d_i/n^2)
          \le C b(\log n+\sqrt n).
$$

 The integral of $f_z$ on the served arcs is $O_b(n^{-1/2})$ by [(13.4.21)](#equation-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities-2). For $d_i>n^{5/2}$, the moment condition implies $\sigma_{i,z}(I)\le C(m(I)+1/d_i)$ on any arc $I$, by the Fejér kernel of order $d_i-1$ and covering. Thus the comparison mass inside $\cup_j D_j$ is at most $C n(n^{-2}+n^{-5/2})$ at each such level. Sum with the weights and use the bounded integral of each kernel. This proves [(13.4.22)](#equation-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales). The same counting proof allows any bounded number of additional moving centers with arbitrary mixtures of widths and bounded total weight.

For $a=1$ the integrated overlap still tends to zero if one adds a fixed finite measure in the second variable, independent of $z$, of bounded total mass. In fact the Haar average in $z$ of that measure on the rotated $E$ is its mass times $m(E)$. This last statement uses a bounded constant multiplier independent of $z$.

<a id="part-two-scales-of-concentrated-fiber-mass-scope"></a>

#### (iii) Scope

For $a=0$, solve the sampled problem uniformly for **all** closed-bidisk parents of fixed length and gap. The conditional function $f_z$ is bounded by $C(1+J_M*\omega)$ with $\omega=\omega_z$ fixed. To see this for one center $u$, at distance $t={\rm dist}(w,u)\le1/M$ use the bound $M$ for the Fejér kernel and the bounded grid mean of translates of $J_N$. Otherwise split nodes at distance $t/2$ from $u$. The near part costs $C/(Nt^2)$ using sampled mass one and the far part $C/(Mt^2)$ by the grid mean. Apply [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) to the normalization of $1+J_M*\omega$, then the last cutoff and conductor correction of [Proposition 13.4.4(v)](#part-broadened-conditional-laws-at-every-dyadic-sampling-and-scope). This gives a uniform ambient budget on the curve at every fixed tolerance. No inversion claim follows from the failure of domination.

For $a=1$, the same product argument would choose a different column at each first coordinate and is insufficient. The estimate [(13.4.22)](#equation-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales) only rules out the stated majorants. In particular it does not test arbitrary sums of laws with no separation of the moment scales, nor a construction with a further level of localization inside each group.

<a id="proposition-small-delayed-errors-and-a-nonzero-tensor-test"></a>

### Proposition 13.4.6. Small delayed errors and a nonzero tensor test

At any fixed size $k\ge2$ there are normalized analytic functionals [(13.4.10)](#equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations) with $D=0$ and choices satisfying [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) with arbitrarily small local errors, but

<a id="equation-small-delayed-errors-and-a-nonzero-tensor"></a>

$$
|h_k|\ge 2^{-k-1}\quad\text{on }\mathbb T.
\tag{13.4.23}
$$

 This tests an extension of [(13.4.13)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples-2) based just on those estimates and annihilation. The examples have exact uniform inverses.

<a id="part-small-delayed-errors-and-a-nonzero-parent-law-and-tests"></a>

#### (i) Parent, law and tests

Use $F=(1,z)/\sqrt2,\ m=2,\ \delta=1/\sqrt2$, and integers $d>2k,\ L\ge2$. Put

$$
\psi(w)=L^{-1}\sum_{j=0}^{L-1}w^{dj},\qquad
 Y_0=(\sqrt2(1-\psi),0)^t,\qquad Y_n=(\sqrt2 w^n,0)^t\quad(n>0).
$$

 The delayed residual at zero is $\psi$, of supremum norm one and Haar norm $L^{-1/2}$. Since $J_1\le1$, [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) holds at $p=4$ for any prescribed $M$ by taking $L\ge M^4$. All other delayed errors are zero.

Let $\nu_d$ be uniform on the $d$-th roots of one, and take

$$
\rho(z,w)=\alpha+(1-\alpha)(\Phi_{H-1}*\nu_d)(w),
       \qquad 0<\alpha<1/2,\quad H>2kdL .
$$

 Take integer $N$ with $N^{1/4}\ge 2H+1/\alpha$. This is an admissible density in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with the required degree, envelope and moments. Use either the torus probability $\rho\,dm_2$ or its sampled probability on $w^N=z^{N+1}$. For the latter, the conditional probability has weights $\rho(z,w)/N$ on that grid. Both first marginals are Haar.

In [(13.4.10)](#equation-moving-poisson-laws-without-a-common-width-normalization-and-tensor-evaluations) use $y=z w^{-(k-1)}$, of norm one, and $D=0,\ O=2$. The measure $Fy\,d\mu$ annihilates every algebra column. For the product law this follows from the first coordinate factor. On the sampled grid, for each monomial input the exponent in $w$ after multiplication by $\rho w^{-(k-1)}$ is strictly above $-N$. Only multiples of $N$ survive, giving nonnegative powers of $z^{N+1}$ before the factor $z$. This also proves directly the analyticity and vanishing at zero for these observations.

<a id="part-small-delayed-errors-and-a-nonzero-a-vandermonde-calculation"></a>

#### (ii) A Vandermonde calculation

Include $U_*=(\sqrt2,0)^t$ and $U_l=(\sqrt2,\sqrt2 w^l)^t,\ 1\le l\le k-1$ in the list of frozen inverses, taking $M_0\ge2$. All are exact at $z=0$, and $U_*$ works everywhere. Use $U_1$ on every pair. The scalar $f_1=1+zw$ has only its low difference block $D_0=z(w-t)$, so the construction in [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables) gives

$$
E_1(w,t)=z(t-w)\psi(w).
$$

 We used the polynomial itself for $h$ in [(13.4.9)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables-2). Using a finite Fejér mean instead replaces $\psi$ here by $(1-\lambda)+\lambda\psi$ for $0\le\lambda\le1$ arbitrarily close to one, with the same estimates below.

Take $U_*$ at vertex one, $U_{a-1}$ at vertex $a>1$, and use $f_*=1$ for the extra factors everywhere in [(13.4.12)](#equation-moving-poisson-laws-without-a-common-width-products-over-pairs-of-samples). The boundary evaluation is

$$
2^{-k} z^{k+\binom{k}{2}}
 \int \prod_a t_a^{-(k-1)}\psi(t_a)^{a-1}
      \prod_{a>1}(1+z t_a^{a-1})
      \prod_{a<b}(t_a-t_b)\ \prod_a d\mu_z(t_a).
$$

 For these products the grid integral and the unsampled integral coincide, since the absolute degrees including the density are below $N$ in each variable. Expanding the Vandermonde gives permutations of $0,\ldots,k-1$. Apart from the powers in $\psi$ the exponent at vertex $a$ is between $-(k-1)$ and $k-1$ and must vanish, since all other factors in that variable have frequencies divisible by $d$. Vertex one needs exponent $k-1$ from the permutation. All others must therefore take the term $zt_a^{a-1}$, with permutation exponent $k-a$. There is exactly one surviving permutation, giving

$$
|h_k|=2^{-k}\prod_{a=1}^k
                     \int \psi^{a-1}\rho\,dm .
$$

 The coefficients of each power are nonnegative and sum to one, on multiples of $d$ at most $kdL$. Each integral is at least $(1-\alpha)(1-kdL/H)$. Taking $\alpha\le1/(8k)$ and $H\ge8k^2dL$ proves [(13.4.23)](#equation-small-delayed-errors-and-a-nonzero-tensor).

The scalar integral of $y$ here is zero. Moreover the choice $Y_0=U_*$ gives zero transfer error with the exact polynomial. Thus this does not rule out a method using a specially adapted delayed column or a genuine separating functional.

For comparison, the matrix of [Theorem 11.4.7](semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test) satisfies $RR^*\ge I/2$ on $X_a$ from its first entry alone. The low projection is identically zero for $h<1/\sqrt2$. In general the sampling conclusion of [Proposition 13.4.4](#proposition-broadened-conditional-laws-at-every-dyadic-scale) gives $\|\mathbf1_{[0,h]}((RR^*)^{1/2})u\|\le e+hK'(e)$ by quotient contraction in [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget)–[(11.4.50)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget-3). Neither diagnostic can infer failure from the value of [(13.4.23)](#equation-small-delayed-errors-and-a-nonzero-tensor).

<a id="proposition-arbitrary-widths-on-a-moving-set-of-roots-and-inside"></a>

### Proposition 13.4.7. Arbitrary widths on a moving set of roots and inside its clusters

We combine the weak inverses of [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples)–[(11.1.6)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-controlling-the-constants-on-every-sheet), the angular differences of [Proposition 13.4.3](#proposition-moving-poisson-laws-without-a-common-width-list), and the small targets of [Proposition 13.2.3](#proposition-passing-from-a-narrow-neighborhood-to-a-smaller-target). The measured law need not have analytic moments. The reference roots have them.

<a id="part-arbitrary-widths-on-a-moving-set-two-statements"></a>

#### (i) Two statements

Write $\pi_{u,L}$ for the Poisson probability at $(1-1/L)u$ when $u\in\mathbb T,\ 1\le L<\infty$, and for the point mass at $u$ when $L=\infty$. All torus laws below have first marginal Haar. Fix $m,\delta$, assume $\delta\le |F|\le1$ on the closed bidisk for the algebra row of length $m$. Use Euclidean norms and normalized Haar. Fix constants $b,B,C\ge1$.

Let $d\ge1$ be an integer. Take the $D$ roots $u_i(z)$ of a monic polynomial in the second variable with bounded analytic coefficients in $z$, whose roots are in the closed disk inside, and distinct and unimodular at almost every first boundary coordinate. Assume at most $b$ roots per equal half-open $d$-cell there. In particular $D\le bd$. No individual analytic labeling is assumed. On each fiber distribute a probability over the labels $i$, giving each mass at most $B/d$. All selections of laws and labels are measurable.

- **Single level.** At label $i$, allow any probability mixture of the $\pi_{u_i,L}$, including dependence on $z,i$. For every $\epsilon>0$ one has

  <a id="equation-arbitrary-widths-on-a-moving-set-of-two-statements"></a>

  $$
  \exists G\in A(\mathbb D^2)^m,\quad
         \|G\|_\infty\le K,\qquad \|1-FG\|_{L^2(\mu)}\le\epsilon.
  \tag{13.4.24}
  $$

   The constant depends only on $m,\delta,b,B,C,\epsilon$, independent of the number of roots, scales, and distribution of widths.

- **Two levels.** For integers $d\le T\le R$, allow each label $i$ to split into children $v$ with ${\rm dist}(v,u_i)\le C/T$. Each child carries one $\pi_{v,L}$, with arbitrary individual $L$ and weight at most $BT/(dR)$ in the whole conditional probability. Assume at most $b$ children in total in each equal $R$-cell, counting labels. No analytic dependence of the children is required. Then [(13.4.24)](#equation-arbitrary-widths-on-a-moving-set-of-two-statements) holds with the same allowed dependencies. If the children themselves form a set of reference roots as above, one may use **arbitrary mixtures of widths at each child**.

A root can carry zero mass. The budget is chosen before $d,T,R,D$, the law and the parent. In particular the hypotheses permit $R/T$ children per group up to fixed factors, with $R/T$ unbounded.

<a id="part-arbitrary-widths-on-a-moving-set-weak-tuple-inverses-with-angular-corrections"></a>

#### (ii) Weak tuple inverses with angular corrections

Use a generic algebra row $P$ with fixed gap and upper bound one. We construct a Laurent column $Q$ with norm at most $K_\tau$ and negative degree at most $K_\tau d$, and such that

<a id="equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections"></a>

$$
\|1-PQ\|_{L^2(\pi_{u_i,L})}\le\tau\qquad
                          (L\ge A_\tau d) .
\tag{13.4.25}
$$

 This is at every root on each good fiber. In the two-level application $P$ is polynomial of degree at most $2k$ in $w$, $1\le k\le c_\tau T$. There [(13.4.25)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections) holds with $\pi_{v,L}$ in place of $\pi_{u_i,L}$ for *every* $v$ within $C/T$ of $u_i$, provided $T\ge A_\tau d$. The constants can be chosen before the scales.

Apply [(13.4.8)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables) to the coordinate columns of $P$. In matrix notation

<a id="equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections-2"></a>

$$
E(w,t)=P(t)-P(w)V(w,t),\quad \|V\|_\infty\le L_\theta,
       \quad\|E\|_\infty\le C_0,\quad
       \|E(\cdot,u)\|_{L^2(\pi_{u,L})}\le\theta
\tag{13.4.26}
$$

 where $C_0$ is independent of $\theta$. The last assertion follows by the same proof with $t=u$ fixed, since the ratio now has radius $1-1/L$ and obeys the identical density bound. For polynomial $P$ take the polynomial itself in [(13.4.9)](#equation-moving-poisson-laws-without-a-common-width-an-analytic-column-in-three-variables-2), so only scales up to $2k$ occur and

$$
|E(w,u)|\le C_1\min(1,k\,{\rm dist}(w,u)).
$$

 Here and below constants with subscripts may depend on the fixed gap, length, $b,B,C$. If $L\le T$, the kernel at $v$ is bounded by a fixed multiple of that at $u_i$. For $L>T$, the last display costs at most $C_2(k/T+\sqrt{k/T})$ in norm at $v$, by integrating the squared truncated distance, including $L=\infty$. Thus [(13.4.26)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections-2) holds at the children with an arbitrarily small prescribed error by choosing $\theta,c_\tau$ small. Neither parameter changes $C_0$.

For each ordered distinct tuple $I$ use the bounded tensor column $g_I$ in [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples) for $P$, with $(\bigotimes_{i\in I}P(u_i))g_I=1$ and $\|g_I\|\le C_3^{|I|}$. The proof in [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples)–[(11.1.6)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-controlling-the-constants-on-every-sheet) applies to this monic covering, independent of the measuring law. Form $U_I$ by telescoping

$$
P(w)U_I=1-\left(\bigotimes_{i\in I} E(w,u_i)\right)g_I.
$$

 Replace the factors $P(u_i)$ by $E(w,u_i)$ one at a time, extracting $P(w)V(w,u_i)$ in each difference. This gives $\|U_I\|\le L_\theta C_4^{|I|}$ after increasing $L_\theta\ge1$.

Use the polynomials

$$
\chi_i=\left(d^{-1}\sum_{r=0}^{d-1}(u_i/w)^r\right)^2,\qquad
 \sum_i|\chi_i|\le C_b,\qquad
 |1-\chi_i|\le C_5\min(1,d\,{\rm dist}(w,u_i)).
$$

 The middle bound follows from the cell count and the squared geometric sum. Start with the finite expression

<a id="equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections-3"></a>

$$
\sum_{I\ne\varnothing}\frac{U_I}{|I|!}
              \prod_{i\in I}\chi_i\prod_{j\notin I}(1-\chi_j),
\tag{13.4.27}
$$

 over ordered tuples. Expand the last product and retain only total degrees at most $J$ in the $\chi$'s to define $Q$. Its norm is bounded by $L_\theta\exp((1+C_4)C_b)$. Its negative degree is at most $2Jd$. The error in the **pairing** from truncation is bounded by $\sum_{l>J}(C_6 C_b)^l/l!$ independently of $L_\theta$, since $|PU_I|\le 1+(C_0 C_3)^{|I|}$. The factorial estimate comes by summing over the union of the selected and additional labels, then over its subsets.

In the full expression the weights including the empty choice sum to one. Fix $i$. The sum in absolute value of the residual terms for tuples omitting $i$, including the empty tuple, is at most $C_7|1-\chi_i|$. For tuples containing $i$ it is at most $C_7 |E(w,u_i)|$. Both estimates follow by the same product expansion using the sum bound for $|\chi_j|$. On the indicated kernels the first factor has norm at most $C_8(A_\tau^{-1/2}+A_\tau^{-1})$, by the displacement tail and, for children, $d/T\le1/A_\tau$. These estimates prove [(13.4.25)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections) by choosing $J,A_\tau$ large and $\theta,c_\tau$ small.

For analyticity, symmetric polynomials of labels outside $I$ are polynomials in the full elementary symmetric functions and selected labels by division of generating polynomials at zero. Every other free algebra factor in [(13.4.27)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections-3) can be uniformly approximated by polynomials before summation. The sums against $g_I$ are bounded analytic in $z$ by [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples). Thus $w^{2Jd}Q$ is a uniform boundary limit, with essential supremum in $z$ and supremum in $w$, of polynomials in $w$ with bounded analytic coefficients in $z$. Approximation here is for each fixed covering and finite data. The uniform norm of the result comes from [(13.4.27)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections-3), without a bound on the individual coefficient expansions.

<a id="part-arbitrary-widths-on-a-moving-set-correcting-a-target-of-small-product-energy"></a>

#### (iii) Correcting a target of small product energy

Use a generic number of cells $r\ge1$, parameter $0<\alpha\le1$ and at most $b$ centers per cell with mass at most $B/(\alpha r)$ each. First take the single-level setting with $r$ in place of $d$ and this enlarged mass bound. Allow also the shifted version of [(13.4.25)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections) with center displacements $\le C/T,\ T\ge A_\tau r$ and the indicated polynomial row restriction. Let the target $h$ have $\|h\|_\infty\le2$ and $\int |h|^4dm_2\le A\alpha$, polynomial in $w$ with bounded analytic coefficients in $z$. For every $\epsilon>0$ we obtain

<a id="equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product"></a>

$$
\|G\|_\infty\le K_\epsilon,\qquad
                 \|h-PG\|_{L^2(\mu)}\le\epsilon
\tag{13.4.28}
$$

 with additional dependence on $A$. The shifted restrictions are chosen in terms of this tolerance. The unshifted result also holds for arbitrary measurable centers without a covering, provided there is only one width per center.

Here are the measure estimates. Call widths $L\ge A_\tau r$ narrow. Their combined conditional mass per $r$-cell is at most $C_9/(\alpha r)$. For nearby centers use their mass bound and for centers $j$ cells away, outside a fixed neighborhood, the kernel mass on the cell is $O(j^{-2})$, including the shift. The broad part has density $p$ with

$$
\|p\|_{L^2(m_2)}\le C_\tau/\sqrt\alpha .
$$

 Spread each center mass uniformly on its $r$-cell, obtaining a function $q$ of integral at most one and supremum $\le C_{10}/\alpha$. For $g\ge0$, the kernel mean of $g$ at a broad label is at most $C_\tau {\cal M}_w g$ at every point of its reference cell. This follows by summing the kernel over doubled arcs, because distances from the kernel center to that cell are $O_\tau(1/L)$. Thus $\int g p\le C_\tau\int q {\cal M}_w g$, and the circle maximal theorem gives the assertion.

In the unshifted case of arbitrary measurable centers take the patches of [(13.2.48)](#equation-a-uniform-ambient-bound-for-approximation-on-localizing-in-the-second-angle-2). For each cell use [(13.4.7)](#equation-moving-poisson-laws-without-a-common-width-result) on the **whole** narrow probabilities whose centers lie in that cell or its two neighbors, with their original weights and normalization. There are at most $3b$ per fiber and the sum of the patch masses is at most three. Use zero on empty patches. Blend by the convolutions of cell indicators with a Fejér kernel of degree $D_0=\lceil C_\tau r\rceil$. For a sample within distance $1/r$ of its center the total weight of irrelevant patches is $\le C r/D_0$, by the kernel tail. The remaining samples have narrow mass at most $C/A_\tau$. By convexity of the squared error, first fixing the patch tolerance, then $D_0/r$ and $A_\tau$ large in terms of the resulting patch bound, we get

$$
\|1-PQ\|_{L^2(\mu_{\rm narrow})}\le \tau,\qquad
                 \|Q\|_\infty\le K_\tau,\quad Q\in w^{-D_0}A^m .
$$

 This substitutes for [(13.4.25)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections) in that case. For the other cases take $D_0=2Jr$ in [(13.4.25)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections).

Use [(13.2.6)](#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) to get $X$ with $\|X\|_\infty\le C_\xi,\ H=h-PX,\ \|H\|_\infty\le C_{11},\ \|H\|_2\le \xi\sqrt\alpha$, adjusting the input tolerance for $A$. We can take $X$ polynomial in $w$ by Fejér smoothing with slack, since $h$ has finite degree and the commutator with $P$ goes to zero uniformly for fixed data. Put

$$
G=X+Q(H-{\cal T}H),\qquad h-PG=H(1-PQ)+PQ\,{\cal T}H
$$

 using a smooth cutoff preserving through $D_0$, zero from $2D_0$, of bounded convolution norm. All negative powers cancel. In the narrow law the first term costs $C_{11}\tau$. The second costs $C_\tau\xi$, since for a polynomial $p_0$ of degree at most $2D_0$ the sum of the $r$ cell suprema of $|p_0|^2$ is at most $C(r+D_0)\int |p_0|^2dm$ by variation and Bernstein. Apply the narrow cell mass bound to ${\cal T}H$. On the broad law the **squared** error costs at most

$$
\|p\|_2\|h-PG\|_\infty\|h-PG\|_2\le C_\tau\xi .
$$

 Choose $\tau$ then $\xi$. The ambient bound is $C_\xi+C K_\tau$. Approximate by polynomials in $w$ with bounded analytic $z$-coefficients as in [Proposition 13.4.7(ii)](#part-arbitrary-widths-on-a-moving-set-weak-tuple-inverses-with-angular-corrections) and dilate the coefficients in $z$ for algebra columns, with slack. Convergence on a common full set of first coordinates is uniform in the second coordinate for each finite polynomial. This proves [(13.4.28)](#equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product), and with $\alpha=1,h=1$ gives the single-level assertion.

<a id="part-arbitrary-widths-on-a-moving-set-a-transition-that-keeps-the-broad-samples"></a>

#### (iv) A transition that keeps the broad samples

Take the two-level data. With $k=\lfloor c T\rfloor$, form the smooth truncation $F_k$ and row $(F_k,w^k)$ of [(13.2.17)](#equation-passing-from-a-narrow-neighborhood-to-a-a-bounded-degree-approximation-before-the). The normalized gap is fixed, since $|F-F_k|\le C_{12}|w|^k$ in the closed bidisk. Apply the shifted version of [(13.4.28)](#equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product) with $r=d,\alpha=1,h=1$ to this normalized row, using slack. The constants $c>0$ sufficiently small and $A_\tau$ sufficiently large are now fixed. Assume $T/d\ge \max(A_\tau,8/c)$. Undoing the normalization gives algebra columns $U,V_0$ bounded by a fixed $K_0$, with

<a id="equation-arbitrary-widths-on-a-moving-set-of-a-transition-that-keeps-the-broad"></a>

$$
1-FU=E_0+w^k b_0,\qquad
   \|E_0\|_{L^2(\mu)}\le\epsilon/3,\qquad
   b_0=V_0+(F_k-F)U/w^k,\quad \|b_0\|_\infty\le C_{13}K_0 .
\tag{13.4.29}
$$

 All quotients are analytic. For smaller $T/d$ apply the unshifted [(13.4.28)](#equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product) to the children with $r=R,\alpha=d/T$ directly on $h=1$, increasing $A$ by the fixed threshold.

It remains to approximate $w^k$ to any fixed tolerance $\gamma>0$ before multiplication by $b_0$. Set $a=\lfloor k/2\rfloor,\ l=k-a$, so $a,l\asymp_c T$. Take $Y_a$ in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) with residual $Z=w^a-FY_a$ uniformly bounded. For each $L\le T$ the norm of $Z$ against $\pi_{v,L}$ can be made arbitrarily small uniformly by increasing the budget in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target). Indeed for $L\ge a+1$ compare the kernels at cost $O_c(1)$, and for smaller $L$ use Poisson convolution from radius $1-1/(a+1)$.

For the other widths use the construction of [(13.2.26)](#equation-a-high-power-approximated-at-its-local-the-cutoff) with the **reference measure** $d^{-1}\sum_i\delta_{u_i}$ of mass $D/d\le b$. Its positive moments are bounded analytic by the monic polynomial. Explicitly set

$$
H_0(z,x)=d^{-1}\sum_i(1+u_i x)/(1-u_i x),\quad
 M=\beta T/d,\qquad
 h=w^l\,\Phi_{l-1}*_{w}
        \left[\frac{H_0(z,\bar w)}{H_0(z,\bar w)+M}\right],
$$

 where convolution acts only on the bracket, with boundary values taken in the independent disk variable $x$. The positive real part follows on each good fiber and inside by Poisson integration. Thus $h$ is a polynomial in $w$ with analytic coefficients, $\|h\|_\infty\le1$, and $\int |h|^4dm_2\le (D/d)/(M+D/d)\le b(d/T)/\beta$. For ${\rm dist}(w,u_i)\le C'/T$, [(13.2.26)](#equation-a-high-power-approximated-at-its-local-the-cutoff)'s Fejér comparison gives

<a id="equation-arbitrary-widths-on-a-moving-set-of-a-transition-that-keeps-the-broad-2"></a>

$$
|w^l-h|^2 \le
 \frac{C_{14}M}{M+\Re H_0(z,(1-1/l)\bar w)}
                   \le C_{c,C'}\beta .
\tag{13.4.30}
$$

 The single reference atom contributes $\gtrsim_{c,C'} T/d$ to the real part. Under every child law with $L>T$, including a point, the complementary probability is $\le C_{15}/(C'-C)$ for $C'>C$. First take $C'$ large and then $\beta$ small. Together with the broad estimate for $Z$, this makes $\|Z(w^l-h)\|_{L^2(\mu)}\le\gamma/2$.

Apply the unshifted [(13.4.28)](#equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product) to the children with $r=R,\alpha=d/T,\ A=b/\beta$ to get an algebra column $G_1$ solving for $h$ within $\gamma/[2(1+\|Z\|_\infty)]$, using the fixed upper bound on $\|Z\|_\infty$. Then

$$
w^k-F(w^l Y_a+ZG_1)=Z(w^l-h)+Z(h-FG_1).
$$

 The right side costs $\le\gamma$. Take $\gamma=\epsilon/[3(1+C_{13}K_0)]$ and add the column times $b_0$ in [(13.4.29)](#equation-arbitrary-widths-on-a-moving-set-of-a-transition-that-keeps-the-broad). All constants are fixed in the stated order. This proves [(13.4.24)](#equation-arbitrary-widths-on-a-moving-set-of-two-statements).

<a id="part-arbitrary-widths-on-a-moving-set-sampling-and-limitations"></a>

#### (v) Sampling and limitations

Apply this to [Proposition 13.4.5](#proposition-two-scales-of-concentrated-fiber-mass) with either $a=0$ or $a=1$. Use $d=n,\ T=n^2,\ R=n^3$, parents given by the roots of $w^n=z^{an}$, and the $n^2$ indicated children. The separation gives an absolute cell count at the child scale. Take $L=M$ at each child, and include a Haar part of any weight by splitting each child into two labels with widths $M,1$ and doubling the cell count. The sampled kernel estimate of [Proposition 13.4.5(iii)](#part-two-scales-of-concentrated-fiber-mass-scope) holds fiberwise also when the centers rotate. The right side is dominated by an absolute constant times the conditional density of the mixture with equal Haar and broadened parts. Apply [(13.4.24)](#equation-arbitrary-widths-on-a-moving-set-of-two-statements) at the adjusted tolerance and the last sampling and conductor correction of [Proposition 13.4.4(v)](#part-broadened-conditional-laws-at-every-dyadic-sampling-and-scope). This solves the sampled approximation uniformly on both examples in spite of [(13.4.22)](#equation-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales).

The weak tuple step used a genuine monic covering and bounded local counts. Arbitrary measurable centers without a covering in [(13.4.28)](#equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product) use only one Poisson probability per center, or a fixed finite number by increasing the count. The transition proof chooses its finer tolerance after fixing $K_0$. It gives no budget independent of arbitrarily many transitions, and the root hypotheses have not been obtained for arbitrary densities in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="section-dyadic-covers-with-all-smoothing-widths"></a>

## 13.5. Dyadic covers with all smoothing widths

In [Theorem 13.5.2](#theorem-all-width-mixtures-on-arbitrarily-many-dyadic-covers) successive degrees at least double. At degree $d$ the number of roots per $1/d$-cell and the mass per root times $d$ stay bounded. Under these two conditions a single budget works for any finite number of levels, even with a different mixture of widths at each root. No initial moment gap is needed for that assertion.

<a id="theorem-ordered-angular-corrections-on-several-moving-covers"></a>

### Theorem 13.5.1. Ordered angular corrections on several moving covers

The constant controlling the residual in [(13.5.1)](#equation-ordered-angular-corrections-on-several-moving-covers-local-statement) below is independent of the accuracy. Only the column and the two scale cutoffs are allowed a worse dependence. This distinction permits the passage to arbitrarily many dyadic layers.

<a id="part-ordered-angular-corrections-on-several-moving-local-statement"></a>

#### (i) Local statement

Use normalized Haar, Euclidean norms and the bidisk algebra. Fix $m,\delta$, $\delta\le |F|\le 1$ throughout the closed bidisk. Write $\pi_{u,T}$ for the circle Poisson probability at $(1-1/T)u,\ |u|=1,\ 1\le T<\infty$, using the point mass for $T=\infty$. Distances below are angular.

Take $p,D\ge1$ integers. On level $j$, $1\le j\le p$, take the boundary roots of a monic polynomial in $w$ with bounded analytic coefficients in $z$, roots in the closed disk inside, distinct and unimodular at a.e. first boundary point. Require at most $b$ roots of that level in each equal half-open $D$-cell. There is no separation between levels. For every $0<\tau<1$ there is a Laurent column $Q$ such that, for constants $C=C(m,\delta,b)$ and $K=K(m,\delta,b,p,\tau)\ge1$,

<a id="equation-ordered-angular-corrections-on-several-moving-covers-local-statement"></a>

$$
\begin{aligned}
 &\|Q\|_\infty\le K,\qquad w^{\lceil KD\rceil}Q
     \text{ belongs to the closure specified below},\\
 &\|1-FQ\|_\infty\le C\exp(C\sqrt p),\\
 &\|1-FQ\|_{L^2(\pi_{u,T})}\le\tau
       \qquad (u\text{ any of these roots},\ KD\le T\le\infty).
 \end{aligned}
\tag{13.5.1}
$$

 Use essential supremum in $z$ and supremum in $w$. The last assertion holds at almost every $z$ with a common full set. The closure is uniform in this norm of polynomials in $w$ with $H^\infty_z$ coefficients. All factors are finite in the scale and level indices for each fixed input.

The one-cover result is [(13.4.25)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections). Direct multiplication over levels can cost $C^p$ in the residual. Below, after a correction is made at distance of order $1/n$, its residual carries enough powers to localize all subsequent corrections to a much smaller neighborhood. The order of the levels is averaged **after** forming the columns.

<a id="part-ordered-angular-corrections-on-several-moving-delayed-pieces-with-a-local-estimate"></a>

#### (ii) Delayed pieces with a local estimate

Suppress $z$. For any preassigned large integer $L$ we have a matrix $V(w,t)$ with

<a id="equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate"></a>

$$
E(w,t)=F(t)-F(w)V(w,t)=\sum_{n=0,2,4,8,\ldots}e_n(w,t),
 \qquad e_n\in w^{Ln}A(\mathbb D^3)^{1\times m}.
\tag{13.5.2}
$$

 For $r={\rm dist}(w,t)$ on the torus and arbitrary small $\kappa>0$,

<a id="equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2"></a>

$$
|e_0|\le C r+C\kappa,\quad |e_n|\le C\min(nr,1/(nr))\ (n>0),
 \qquad \sum_n |e_n|\le C.
\tag{13.5.3}
$$

 At $r=0$ use zero in the minimum. Given any finite $B\ge1$ and $0<\xi<1$, we can also require

<a id="equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-3"></a>

$$
\sup_{u,t,T}\left\|\sum_{n>0:\ T\le B n}|e_n(\cdot,t)|
                     \right\|_{L^2(\pi_{u,T})}\le\xi .
\tag{13.5.4}
$$

 The sum is empty at infinity. The constants in [(13.5.3)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2) are independent of $L,B,\xi,\kappa$. The bound on $V$ can depend on these parameters.

Indeed apply [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay)–[(9.6.22)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2) with $t$ independent to a polynomial Fejér approximation $P$ of $F$ in the second variable with error $\le\kappa$. Thus $P(w)-P(t)=\sum D_n,\ D_n=w^n d_n$, with the bounds in [(13.5.3)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2) without $\kappa$. Leave $D_0$ uncorrected. For $n>0,\ q=n/2$, use

$$
Z_q=w^q-FY_q,\qquad w^q=FG_q+w^{Ln}H_q,\qquad
 W_n=w^qY_q+ Z_qG_q .
$$

 Use [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target) and the unconditional [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) in the second coordinate. In particular $\|Z_q\|_\infty+\|H_q\|_\infty\le C$ independently of $L$, and $\|G_q\|_\infty\le C_L$ independently of $n$. Then

$$
V=I-\sum_{n>0} W_n d_n,\qquad e_n=-Z_q w^{Ln}H_q d_n\ (n>0),
 \qquad e_0=-D_0+(F-P)(t)-(F-P)(w).
$$

 These give [(13.5.2)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate)–[(13.5.3)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2) with a bound for $V$ by absolute summation on the torus. In [(13.5.4)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-3) the terms $n>R T$ cost $C/\sqrt R$ by the density bound $CT$ and integration of the squared minimum in [(13.5.3)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2). For $T/B\le n\le RT$ there are $O(1+\log(R B))$ terms and the norm of $Z_q$ is arbitrarily small uniformly by [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target)–[(13.3.63)](#equation-uniform-local-errors-for-a-delayed-target-2), since $T\le 2Bq$. First choose $R$, then the common budget in [(13.3.62)](#equation-uniform-local-errors-for-a-delayed-target). No upper estimate for that budget is needed.

<a id="part-ordered-angular-corrections-on-several-moving-masks-at-a-working-scale"></a>

#### (iii) Masks at a working scale

Fix $0<\epsilon<1/10$, to be made small depending only on $p,\tau$ and the fixed data. At every working scale $s\ge D$, for each level use masks $\chi_i=\chi_s(u_i/w)$ on its roots. They can be chosen as polynomials of degree $\le C_\epsilon s$ so that

<a id="equation-ordered-angular-corrections-on-several-moving-covers-masks-at-a-working-scale"></a>

$$
\sum_i|\chi_i|\le C_b,\qquad
 \prod_i|1-\chi_i|\le 1+\epsilon,\qquad
 |1-\chi_i|\le\epsilon\quad(r_i\le a/s),\qquad
 \sum_{r_i>h/s}|\chi_i|\le\epsilon,
\tag{13.5.5}
$$

 where $r_i={\rm dist}(w,u_i)$, $0<a<h$, and $h<1$ is allowed arbitrarily small before choosing $a$. Constants in the degree may also depend on $h,b$.

To see this, take $A_l(y)=(1+l(1-y))^{-1}$ and start with $A_l A_{l/J}$ at $l=M s$. Each factor has a geometric Taylor series with nonnegative coefficients summing to one. On the circle $|1-A_l|\le1$ and $|A_l(1-A_{l/J})|\le1/J$. Truncating each geometric probability to a sufficiently large constant times its mean plus one and renormalizing changes the value by an arbitrarily small relative error, by the exact geometric sum. The product has modulus at most one and is bounded by $C J/(1+lr_i)^2$ using $l/J\ge1$. There are $O(b)$ roots within $1/D$; in successive shells of length $1/D$ there are $O(b)$ per shell. Thus the sum outside $h/s$ is at most $C b J/(M h)^2$. Take $J$ large and the truncation errors small for the $O(b)$ nearby factors, then $M$ large enough for the rest, with slack for the product estimate. Bernstein and value one at the center give $a$. This keeps $C_b$ independent of all these choices.

<a id="part-ordered-angular-corrections-on-several-moving-one-step-and-the-analytic-recursion"></a>

#### (iv) One step and the analytic recursion

For each level independently, take the weak inverses $g_I$ of [(11.1.5)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-bounded-auxiliary-inverse-on-tuples)–[(11.1.6)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-controlling-the-constants-on-every-sheet) on ordered distinct tuples $I=(i_1,\ldots,i_l)$ of that cover. Thus

$$
(\bigotimes_{i\in I}F(u_i))g_I=1,\quad |g_I|\le C^l,\qquad
 \sum_I g_I\prod_{a=1}^l u_{i_a}^{k_a}\in H^\infty_z\quad(k_a\ge0).
$$

 The last sum is for fixed length. No compatibility between inverses of different sizes is assumed. As in [(13.4.27)](#equation-arbitrary-widths-on-a-moving-set-of-weak-tuple-inverses-with-angular-corrections-3) telescope the difference of the two tensor products to get a column $U_I$ with

$$
FU_I=1-(\bigotimes_{i\in I}E(w,u_i))g_I,\qquad
 \|U_I\|\le (1+\|V\|_\infty)C^l .
$$

 Write

$$
c_I=\frac{1}{l!}\prod_{i\in I}\chi_i\prod_{k\notin I}(1-\chi_k),
 \qquad c_\varnothing=\prod_i(1-\chi_i).
$$

 Use $[c_I]$ for the expansion through total degree $J_0$ in the masks, including the empty case. Their sum is still one identically. By [(13.5.5)](#equation-ordered-angular-corrections-on-several-moving-covers-masks-at-a-working-scale)

<a id="equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion"></a>

$$
\sum_I C_1^{|I|}|c_I|\le C_2,\qquad
 \sum_I C_1^{|I|}|[c_I]-c_I|
       \le\sum_{l>J_0}\frac{((1+C_1)C_b)^l}{l!}\le\epsilon
\tag{13.5.6}
$$

 for any fixed sufficiently large $C_1=C_1(m,\delta)$, choosing $J_0$ after it. This follows by summing over underlying subsets, then the subsets coming from the selected tuple. Choose $C_1$ to absorb the tensor bounds and all absolute sums of pieces below.

At a visit to this level at scale $s$, define

$$
U=\sum_{I\ne\varnothing}[c_I]U_I,\quad b_0=[c_\varnothing],
 \qquad P_n=\sum_{I\ne\varnothing}[c_I]\,
 (e_n(w,u_{i_1})\otimes\bigotimes_{a=2}^{|I|} E(w,u_{i_a}))g_I .
$$

 Only the first vertex is marked. Then

<a id="equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2"></a>

$$
1-FU=b_0+\sum_{n\ge0}P_n,\qquad
 |b_0|\le1+2\epsilon,\quad \sum_n|P_n|\le C,\qquad
 \|U\|_\infty\le C(1+\|V\|_\infty).
\tag{13.5.7}
$$

 There is an integer $M$ depending only on the mask and truncation choices such that $w^{Ms}U$, $w^{Ms}b_0$ and $w^{Ms-Ln}P_n$ belong to the closure in [Theorem 13.5.1(i)](#part-ordered-angular-corrections-on-several-moving-local-statement). Indeed each term has at most $J_0$ mask factors. Symmetric sums in unselected roots are polynomials in the full elementary symmetric functions and the selected roots, by division of generating functions at zero. Approximate the other analytic factors, after taking out the indicated powers, by polynomials and use the moment property of $g_I$. In particular this works for each $P_n$ separately since the mark is a fixed tuple position. **Now** take $L\ge p M$ in [(13.5.2)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate). There is no dependence of $M$ on $L$.

Fix a permutation of the $p$ levels. Start at scale $D$ with residual one and column zero. For a current residual summand $R$ at scale $s$ add $R U$ to the column. Replace $R$ by summands

<a id="equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-3"></a>

$$
R b_0\quad\text{at scale }s,\qquad
 R P_n\quad\text{at scale }n\text{ if } n>s,\qquad
 R P_n\quad\text{terminal if }0\le n\le s .
\tag{13.5.8}
$$

 Terminal terms are left in the residual and never used again. Process the next level on each continuing term. The final sum is exactly one minus $F$ times the resulting column. Initially allow $p M D$ negative powers. With $l$ visits remaining, each continuing $R$, after multiplication by $w^{p M D}$, has at least $l M s$ powers available. The empty step spends at most $M s$; a marked step gives back $L n$. This proves the invariant and the degree bound including the contributions to the column. By [(13.5.7)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2) the sum of absolute values of all residual terms after any number of visits is at most $C^p$, hence the column bound is uniform for fixed parameters. The average of the columns over permutations has the same properties.

<a id="part-ordered-angular-corrections-on-several-moving-bounding-the-averaged-residual"></a>

#### (v) Bounding the averaged residual

The following eliminations are only for estimating absolute sums at a fixed pair of boundary points. They are **not** selections used in the column. In the nonempty terms replace truncated by full mask coefficients, and retain just the terms with

<a id="equation-ordered-angular-corrections-on-several-moving-covers-bounding-the-averaged-residual"></a>

$$
0<r_{i_1}\le h/s,\qquad n>0,\qquad 1/S\le n r_{i_1}\le S.
\tag{13.5.9}
$$

 The discarded absolute sum at one visit is $\le C\epsilon$ by taking $S$ sufficiently large in terms of $\epsilon$, then $h<1/(2S)$ sufficiently small and $\kappa\le\epsilon$. Indeed [(13.5.6)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion) controls truncation, [(13.5.5)](#equation-ordered-angular-corrections-on-several-moving-covers-masks-at-a-working-scale) and the subset expansion control a marked root outside $h/s$, and [(13.5.3)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2) with the dyadic sum gives $C/S$ for the positive scales outside the indicated interval. The zero piece costs $C(h+\kappa)$. A root at distance zero has no positive pieces. Hence the total contribution of the discarded terms with their possible continuations is at most $p C^{p+1}\epsilon$, by [(13.5.7)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2) or its full-mask bound, expanding at the first discard. Take $\epsilon$ sufficiently small that this is at most $\tau/10$ and $(1+2\epsilon)^p\le2$.

For a retained visit, $n>s$ and the next retained marked root has distance at most $h/n\le h S r_{i_1}<r_{i_1}/2$. There are at most $C b$ possible marked roots per level, since $s\ge D$. For any choice of $k$ marked levels and one such root on each, their strictly decreasing distances specify at most one relative order. Its probability under a uniform permutation is $1/k!$. For each compatible order the absolute sum over all pieces with these marks costs at most $2 C^k$, using [(13.5.7)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2) for nonempty steps with the full coefficients, and $(1+2\epsilon)^p\le2$ for all empty ones together. Thus the averaged absolute sum of the retained terms is bounded by

<a id="equation-ordered-angular-corrections-on-several-moving-covers-bounding-the-averaged-residual-2"></a>

$$
2\sum_{k=0}^p \binom{p}{k}\frac{(C b)^k}{k!}
       \le 2\sum_{k\ge0}\frac{(C b p)^k}{(k!)^2}
       \le 2\exp(2\sqrt{C b p}).
\tag{13.5.10}
$$

 This proves the middle estimate of [(13.5.1)](#equation-ordered-angular-corrections-on-several-moving-covers-local-statement) without any assumption on collisions even between entire covers. It does not bound the sum of the column norms by the same expression.

<a id="part-ordered-angular-corrections-on-several-moving-small-error-on-every-prescribed-law"></a>

#### (vi) Small error on every prescribed law

Fix a permutation, a root $u$ on level $j$ and $T\ge B D$, allowing infinity. We can use bounds $C^p$ in this part of the proof. Choose $R_0$ so large that the set ${\rm dist}(w,u)>R_0/T$ costs at most $\tau/10$ in residual norm by [(13.5.7)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2) and the Poisson tail. For infinity use $w=u$. Take $B>R_0$ sufficiently large below and use [(13.5.4)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-3) at that $B$. On the remaining set ${\rm dist}(w,u)\le1/D$.

First pay for paths crossing to a scale $n$ with $T\le B n$ **before** visiting $j$. Use [(13.5.9)](#equation-ordered-angular-corrections-on-several-moving-covers-bounding-the-averaged-residual) up to the first crossing and [(13.5.7)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2) thereafter; all discards even with continuations were already bounded by $\tau/10$. At the crossing visit the sum, before multiplication by incoming coefficients, is bounded by

$$
C\sum_{t:\ {\rm dist}(t,u)\le2/D}
          \ \sum_{n>0:\ T\le B n}|e_n(w,t)|.
$$

 Indeed a retained mark must have ${\rm dist}(w,t)\le h/D$; after that mark is fixed the remaining subset sum is bounded by [(13.5.6)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion). The sum is over roots on that visiting level, hence at most $C b$ possible $t$, **fixed before integration in $w$**. This bound is common to every incoming $s$; their incoming absolute coefficients sum to at most $C^p$ pointwise. By [(13.5.4)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-3) the total crossing contribution is $\le p C^{2p+2} b\,\xi$ in norm. At infinity it is empty.

In the remaining paths the visit to $j$ occurs at $s\le T/B$. There was no retained terminal step. For this visit use all terms of [(13.5.7)](#equation-ordered-angular-corrections-on-several-moving-covers-one-step-and-the-analytic-recursion-2). In the full-mask expression, all terms missing $u$, including the empty term, contain $1-\chi_u$ and together have absolute sum $\le C\epsilon$ if $B\ge R_0/a$. The terms containing $u$ have absolute sum at most $C\sum_n|e_n(w,u)|$ whether or not $u$ was marked. The truncation adds $\le C\epsilon$. By [(13.5.3)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-2) on this set the zero and positive terms with $n<T/B$ cost at most $C(\kappa+R_0/B)$, using a geometric sum. For $T=\infty$ all the positive terms at $u$ vanish. The remaining terms cost $\xi$ in norm by [(13.5.4)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-3). Again these are common bounds over incoming scales. Multiplying by the total incoming and continuation bounds gives a cost at most $C^{2p+2}(\epsilon+\kappa+R_0/B+\xi)$. Decrease $\epsilon$ in the initial choices to handle this as well. Thus one first fixes the small discard tolerance, the angular, mask, truncation and delay parameters, then $R_0,B$, then $\xi,\kappa$ and the budgets in [Theorem 13.5.1(ii)](#part-ordered-angular-corrections-on-several-moving-delayed-pieces-with-a-local-estimate). These estimates sum to less than $\tau$. The assertion survives averaging by convexity. Enlarge $K$ to cover $B,pM$ and the column bound. This proves [(13.5.1)](#equation-ordered-angular-corrections-on-several-moving-covers-local-statement).

<a id="part-ordered-angular-corrections-on-several-moving-checks-and-remaining-use"></a>

#### (vii) Checks and remaining use

With identical roots on many levels, a retained chain cannot mark the same position twice. With arbitrarily close but distinct roots the order count still applies. The proof never takes absolute values of the *analytic* moment sums before establishing their power divisibility. Paying for the negative masks with the mark $n$ itself at the same visit would be invalid; they are paid for at the preceding visit or from the initial allowance. The upper bound in [(13.5.10)](#equation-ordered-angular-corrections-on-several-moving-covers-bounding-the-averaged-residual-2) is needed only for the pairing. For example a bound involving the budget of [(13.5.4)](#equation-ordered-angular-corrections-on-several-moving-covers-delayed-pieces-with-a-local-estimate-3) in [(13.5.10)](#equation-ordered-angular-corrections-on-several-moving-covers-bounding-the-averaged-residual-2) would leave a circular choice of the window in [Proposition 13.4.4](#proposition-broadened-conditional-laws-at-every-dyadic-scale).

One possibility is to insert [(13.5.1)](#equation-ordered-angular-corrections-on-several-moving-covers-local-statement) over fixed windows of dyadic layers in [Proposition 13.4.4](#proposition-broadened-conditional-laws-at-every-dyadic-scale), using the count measure of each analytic cover in the positive masks and retaining the actual conditional masses for the estimates. This argument does not construct analytic covers of arbitrary conditional measures.

<a id="theorem-all-width-mixtures-on-arbitrarily-many-dyadic-covers"></a>

### Theorem 13.5.2. All width mixtures on arbitrarily many dyadic covers

We use [(13.5.1)](#equation-ordered-angular-corrections-on-several-moving-covers-local-statement). This extends [(13.4.16)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement)–[(13.4.17)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2). Both the measured conditional law and the reference counting measures may lack the initial moment gaps of that result. Widths can have arbitrary distributions at individual roots. There is still a packing assumption.

<a id="part-all-width-mixtures-on-arbitrarily-many-statement-and-quantifiers"></a>

#### (i) Statement and quantifiers

Use the data class, norms, closure and $\pi_{u,T}$ of [Theorem 13.5.1](#theorem-ordered-angular-corrections-on-several-moving-covers). Take integers $d_i\ge1,\ d_{i+1}\ge2d_i$ and numbers $a_i>0,\ \sum_i a_i\le1$. At level $i$ take any monic cover as in [Theorem 13.5.1](#theorem-ordered-angular-corrections-on-several-moving-covers) with at most $b$ roots per equal half-open $d_i$-cell. For each first boundary point $z$ allow a conditional subprobability $\nu_{i,z}$ obtained by assigning each root mass $\le B/d_i$, with any probability mixture of all $\pi_{u,T}$ at that root, including $T=\infty$. Take $b,B\ge1$ fixed.

For each $0<e<1$ there is $K=K(m,\delta,b,B,e)$ for all such data, all rows $F$ with $\delta\le|F|\le1$ on the closed bidisk, and all finite numbers of levels. There exists a column $G$ in the closure of [Theorem 13.5.1](#theorem-ordered-angular-corrections-on-several-moving-covers), $\|G\|_\infty\le K$, such that for a.e. $z$, **simultaneously** for all assignments at that point,

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers"></a>

$$
\int |1-FG|^2(z,w)\,d\left(m+\sum_i a_i\nu_{i,z}\right)(w)
             \le e^2.
\tag{13.5.11}
$$

 The column can depend on the covers and the $a_i$, independently of the assignments. In particular for a given measurable law with absolutely continuous first marginal one gets a bidisk algebra column with the same integrated estimate, starting with slack and dilating in $z$. Countably many levels are also allowed, by truncating a tail of the $a_i$ after fixing the uniform budget at smaller tolerance. A component with center displaced by $\le C/T$ for finite $T$ is allowed at the cost of a fixed factor depending on $C$, by kernel comparison.

There is also the following version of [(13.4.17)](#equation-broadened-conditional-laws-at-every-dyadic-scale-statement-2). Suppose a law $\lambda$ on $w^N=z^{N+1}$ has first marginal Haar and

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers-2"></a>

$$
J_N*\lambda_z\le C_1\left(1+\sum_i a_i
                       \int J_T(w/u)\,d\omega_{i,z}(u,T)\right),
 \qquad J_T(e^{it})=T/(1+T|t|)^2,\quad |t|\le\pi .
\tag{13.5.12}
$$

 Here $\omega_{i,z}$ are the assignments above with $1\le T\le N$. For every $e$ there exists $g\in A_{\Gamma_N}^m$ of supremum norm $\le K'(m,\delta,b,B,C_1,e)$ and error $\le e$ in $L^2(\lambda)$ for the same parent on the curve. No moment relaxation or division by a negative power of the curve parameter is used.

<a id="part-all-width-mixtures-on-arbitrarily-many-estimates-for-each-fixed-first-coordinate"></a>

#### (ii) Estimates for each fixed first coordinate

Put

$$
t_j=\sum_i2^{-|i-j|/2}a_i,\quad L_j=d_j/t_j,\qquad
 t_j\le1,\quad\sum_j t_j\le6,\quad L_{j+1}\ge\sqrt2 L_j .
$$

 Write $x=T/L_i$ at a sample label of level $i$. A restriction of the label measure means retaining full conditional kernels with their assigned masses. On labels $T\ge d_i$, with any restriction, the resulting measure $\lambda_i$ satisfies

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate"></a>

$$
\lambda_i(I)\le C(|I|+1/d_i),\qquad
  \|P\|_{\lambda_i}\le C\|P\|_{m}
\tag{13.5.13}
$$

 for arcs $I$ and for polynomials supported on any interval of at most $d_i$ consecutive integer frequencies. Unsubscripted measure norms in this argument are second norms. Indeed a fixed $d_i$-cell receives $O(1/d_i)$ mass by summing $O((1+k)^{-2})$ kernel masses from centers $k$ cells away, using the cell count and mass bound. For the polynomial estimate remove the first frequency by modulation. Bound the sum of cell suprema of $|P|^2$ by $d_i\|P\|_m^2+\operatorname{Var}(|P|^2)$ and use Cauchy–Schwarz and Bernstein.

For $R\ge1$ the part $x\le R$ of the mixture including the $a_i$ has a density $p_R$ satisfying

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-2"></a>

$$
\|p_R\|_m\le C\sqrt R.
\tag{13.5.14}
$$

 For $T<d_i$, the mean of a nonnegative test against its kernel is at most $C\mathcal M g$ at every point of the center cell, by doubled arcs; here $g$ is the test and $\mathcal M$ is the circle maximal operator. Smear each such mass uniformly on its center cell. The resulting density is bounded by $bB$, so this part follows by the circle $L^2$ maximal estimate. For $d_i\le T\le R L_i$ dominate each kernel by a fixed multiple of the nonnegative probability polynomial

$$
\frac{|\sum_{k=0}^{l-1} e^{-k/l}(w/u)^k|^2}
      {\sum_{k=0}^{l-1}e^{-2k/l}},\qquad l=\lceil T\rceil .
$$

 The geometric sum gives comparison in both directions with the original Poisson kernel, so [(13.5.13)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate) still holds with a fixed constant. The new mixture on each level has degree $\le R L_i$. Test it by truncating a trigonometric polynomial at $M_i=\lceil 8R L_i\rceil$. The shell bound below with zero offset, on both signs, and Cauchy–Schwarz in the weighted sum prove [(13.5.14)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-2) by duality and domination.

Here is the shell bound in the other needed form. Let $M_j=\lceil C_* L_j\rceil,\ C_*\ge8$. Take any uniformly bounded Fourier multipliers $\mathcal T_j$ in $w$ supported in $|n|\le2M_j$. For $0\le l\le p$, using any measures from [(13.5.13)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate),

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-3"></a>

$$
\sum_j a_{j+l}\|\mathcal T_j H\|_{\lambda_{j+l}}^2
                          \le C_p C_* \|H\|_m^2 .
\tag{13.5.15}
$$

 Omit out-of-range indices. The part $|n|<d_j$ needs at most two blocks in [(13.5.13)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate), giving the estimate after summation. For each sign and dyadic shell $2^k\le |n|<2^{k+1}$ in the rest, use at most $C2^k/d_j$ blocks of length $\le d_j$, with Cauchy–Schwarz over the blocks. Including $\sqrt{a_{j+l}}$, the coefficient on the Haar shell norm is at most

$$
C_p\sqrt{C_*}\,(2^k/M_j)^{1/2}{\bf1}_{2^k\le2M_j}
$$

 since $a_{j+l}\le2^{p/2}t_j$. Row and column sums after the common factor are bounded by geometric series, since $M_{j+1}/M_j\ge6/5$. This proves [(13.5.15)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-3) by the matrix Schur test. For [(13.5.14)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-2) take $C_*=8R,\ l=0$ with sharp truncations. These estimates are pointwise in $z$.

<a id="part-all-width-mixtures-on-arbitrarily-many-windows-and-masks"></a>

#### (iii) Windows and masks

For an integer $p\ge1$ use

$$
J_i=\{j\le i:d_i\le2^p d_j\},\quad P=p+1,\quad
                 |J_i|\le P .
$$

 At level $j$ use [(13.5.1)](#equation-ordered-angular-corrections-on-several-moving-covers-local-statement) on the **entire covers** with indices $i$ satisfying $j\in J_i$, at tolerance $\tau>0$. There are at most $P$ such covers, each with at most $2b$ roots per equal $D=2^p d_j$ cell. This gives $Q_j$ and constants $K_p=K(p,\tau),\ E_p=C\exp(C\sqrt P)$ satisfying

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks"></a>

$$
\|Q_j\|_\infty\le K_p,\quad w^{\lceil K_p d_j\rceil}Q_j
      \text{ in the closure},\qquad
 \|FQ_j\|_\infty+\|1-FQ_j\|_\infty\le E_p,
 \quad \|1-FQ_j\|_{\pi_{u,T}}\le\tau
\tag{13.5.16}
$$

 for every level $i$ root $u$ with $j\in J_i,\ T\ge K_p d_j$. Absorb $2^p$ in $K_p$. The exceptional-mass estimates will use $E_p$ alone.

Fix $0<\eta,\gamma<1/4,\ A_0>1$ and a small $0<c<1/10$. With $0\le x_0\le A_0,\ \beta=\eta e^{-x_0}$ set

$$
H_j(z,v)=d_j^{-1}\sum_{u\ {\rm on}\ j}\frac{1+uv}{1-uv},
 \qquad C_j(z,v)=\frac{\beta t_j H_j}{1+\beta t_j H_j}.
$$

 Use every level for the masks. Power sums of the roots are analytic and bounded in $z$, and $\Re H_j\ge0$ by the root condition. Evaluate at $v=(1-c/L_j)\bar w$ and smooth by a positive polynomial average to uniform error $\le\gamma$ with degree $N_j\le C_{\gamma,c} L_j$ in $\bar w$, obtaining $A_j$. Take a normalized squared Fejér kernel, since Cauchy's estimate at that radius is $O(L_j/c)$ and the absolute first moment is $O(1/N_j)$. Use the same smoothing for every $x_0$. Put

$$
b_j=1-A_j,\qquad B_j=\prod_{k<j} b_k,\qquad S_j=B_j A_j^2 .
$$

 The closed disk $|A|^2+|1-A|^2\le1$ is preserved by averaging. Consequently

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks-2"></a>

$$
\sum_{j=l}^r |S_j|\le2(|B_l|-|B_{r+1}|),\qquad
 \int\sum_j|S_j|\,dm\le \sum_j\Re(A_j)_0\le6 b\eta .
\tag{13.5.17}
$$

 For the first inequality use $|A_j|^2\le1-|b_j|^2$. For the second use $|A_j|^2\le\Re A_j$ and $H_j(z,0)\le b$.

Call labels with $x=T/L_i>R'$ concentrated, where $R'\ge K_p$ will be large. Write $\lambda_i$ for this part of $\nu_{i,z}$. At distance $\le c/L_i$ from any level $i$ root its own term gives $\Re H_i\ge c_1/(c t_i)$ for an absolute $c_1>0$. Take $c$ sufficiently small depending on $\eta,\gamma,A_0$. Then $|1-C_i|\le\gamma$ there. The complementary mass of each concentrated kernel is $\le C/(cR')$, so $\|b_i\|_{\lambda_i}\le C\gamma$ for $R'$ sufficiently large.

If $l=\min J_i$, the function $B_l$ is a convex average of contractive rational functions of $\bar w$, of degree $\le b\sum_{j<l}d_j\le 2b\,2^{-p}d_i$, with real constant term $\ge1-6b\eta$. This follows by using independent rotations for the separate smoothings. For each such function $U$, the level sets of $1-\Re U$ have $O(\deg U)$ arcs unless constant or the whole circle, by clearing denominators. Integrating [(13.5.13)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate) over levels gives

$$
\|1-B_l\|_{\lambda_i}\le C\sqrt{\eta+2^{-p}} .
$$

 Here $|1-U|^2\le2(1-\Re U)$. The zero-degree case follows directly. By [(13.5.17)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks-2) the sum of $|S_j|$ off $J_i$ costs at most $C(\sqrt{\eta+2^{-p}}+\gamma)$ in this norm.

Use expectation over uniform $x_0$. For the unsmoothed function $|C_j(1-C_j)|\le\min(y,1/y)$, $y=\eta t_j |H_j|e^{-x_0}$, interpreted as zero for $y=0$. Its $x_0$-integral is at most two and smoothing changes the product by at most $2\gamma$. By the telescoping identity $\sum_{j\in J_i}B_j A_j=B_l-B_{i+1}$ we obtain

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks-3"></a>

$$
\mathbb E\left\|1-\sum_{j\in J_i} S_j\right\|_{\lambda_i}
 \le C\left(\sqrt{\eta+2^{-p}}+\gamma+
                         P\sqrt{1/A_0+\gamma}\right).
\tag{13.5.18}
$$

 The same bound holds for the expected norm in the direct sum with weights $a_i$, by applying Cauchy–Schwarz in expectation and summing the squared bounds, or Minkowski in the joint space. These estimates have no terms for the number of widths.

<a id="part-all-width-mixtures-on-arbitrarily-many-the-column-and-its-estimates"></a>

#### (iv) The column and its estimates

By [(13.3.55)](#equation-ambient-approximation-for-product-probabilities-result) with the second law Haar, choose $U$ of norm at most $C_\xi$, with $H=1-FU,\ \|H\|_\infty\le C_0,\ \|H(z,\cdot)\|_m\le\xi$ at every first boundary point. Use smooth cutoffs $\mathcal T_j$ preserving through $M_j=\lceil C_* L_j\rceil$, zero from $2M_j$, of uniformly bounded convolution norm. Increase $C_*$ after the previous choices so

$$
M_j\ge\lceil K_p d_j\rceil+2N_j+\sum_{k<j}N_k .
$$

 This is possible by geometric growth. Form

$$
G_{x_0}=U+\sum_j S_jQ_j(H-\mathcal T_j H).
$$

 All negative powers are canceled by actual missing coefficients. Thus $G_{x_0}$ belongs to the claimed closure, with norm $\le C_\xi+C C_0 K_p$ by [(13.5.17)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks-2). Its residual has supremum $\le R_*=C C_0(1+E_p)$, and on each good fiber its Haar norm is $\le\xi+C C_0 E_p\sqrt\eta$ by [(13.5.17)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks-2). These last two bounds involve $E_p$, not $K_p$. Take the average $G'$ over $x_0$, which remains in the closure by norm approximation by Riemann sums for the fixed finite family. Indeed the scalar Cayley cuts are uniformly Lipschitz in $x_0$ by the product bound above.

On $\lambda_i$ expand the residual of $G_{x_0}$ as

$$
H(1-\sum_{J_i}S_j)+H\sum_{J_i}S_j(1-FQ_j)
 +\sum_{J_i}S_jFQ_j\mathcal T_j H
 -\sum_{j\notin J_i}S_jFQ_j(H-\mathcal T_j H).
$$

 Use [(13.5.18)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks-3) for the first term. For the second, each of the at most $P$ full-law errors is $\le\tau$ by [(13.5.16)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-windows-and-masks), since $T>R'L_i\ge K_p d_j$ for $j\in J_i$. For the third use [(13.5.15)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-3) for each offset and the multiplier bounds. The last uses the off-window bound from [Theorem 13.5.2(iii)](#part-all-width-mixtures-on-arbitrarily-many-windows-and-masks). In the norm for $\sum_i a_i\lambda_i$, the error of $G'$ therefore costs at most

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-the-column-and-its-estimates"></a>

$$
C C_0\big[(1+E_p)(\sqrt{\eta+2^{-p}}+\gamma)
              +P\sqrt{1/A_0+\gamma}+P\tau\big]
       +C_{p,C_*,E_p}\xi .
\tag{13.5.19}
$$

 On the part $x\le R$, the **squared** error costs at most

<a id="equation-all-width-mixtures-on-arbitrarily-many-dyadic-the-column-and-its-estimates-2"></a>

$$
C\sqrt R\, R_* (\xi+C C_0 E_p\sqrt\eta)
\tag{13.5.20}
$$

 by [(13.5.14)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-estimates-for-each-fixed-first-coordinate-2), Cauchy–Schwarz and the two residual bounds.

<a id="part-all-width-mixtures-on-arbitrarily-many-uniformity-and-sampling"></a>

#### (v) Uniformity and sampling

Fix $p$ so the $2^{-p/2}$ contribution in [(13.5.19)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-the-column-and-its-estimates) is below $e/20$, using [(13.5.10)](#equation-ordered-angular-corrections-on-several-moving-covers-bounding-the-averaged-residual-2). Take $\tau$ sufficiently small for the $P\tau$ term. These choices fix $K_p,E_p,R_*$. Choose an integer $J$ with $R_*/\sqrt J<e/10$. Starting with $R_0=1$, given $R=R_s$, choose $\eta,\gamma$ small and $A_0$ large to make the remaining bracket contributions below $e/10$, the Haar contribution from $\eta$ below $e/10$, and the $\eta$ part of [(13.5.20)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-the-column-and-its-estimates-2) below $e^2/100$. Then choose $c,R'=R_{s+1}>R_s$ and $C_*$ as above. After these $J$ choices take one $\xi$ small enough to make all remaining terms below $e/10$ in norm. Average the resulting $J$ columns $G'$ with equal weights. At each fiber the omitted label regions $R_s<x\le R_{s+1}$ are disjoint, so the mean of their squared-error contributions is at most $R_*^2/J$. Convexity for the squared error proves [(13.5.11)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers) with slack. This order of choices permits arbitrarily many levels. In particular $J$ counts fixed threshold comparisons and does not depend on the conditional distributions.

For any one measured law as in [Theorem 13.5.2(i)](#part-all-width-mixtures-on-arbitrarily-many-statement-and-quantifiers) first take a sufficiently accurate polynomial approximation in $w$ in the stated closure and then dilate its finitely many coefficients in $z$. Convergence on a full set of first coordinates is uniform in $w$ for this polynomial. The bound and dominated convergence give the algebra conclusion with slack. For [(13.5.12)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers-2) use this conclusion at adjusted tolerance for the full-law majorant including Haar, since $J_T$ is comparable with the Poisson density there. As in [Proposition 13.4.4(v)](#part-broadened-conditional-laws-at-every-dyadic-sampling-and-scope), a smooth cutoff $\mathcal T$ in $w$, preserving through $N$ and zero from $2N$, has kernel bounded by $C J_N$. Cauchy–Schwarz and [(13.5.12)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers-2) bound the error $\mathcal T(1-FG)$ in the sampled norm by the adjusted error times a fixed constant. Write

$$
U_0=\mathcal T G,\quad H_0=\mathcal T(1-FG),\qquad
 k=1-FU_0-H_0\in w^{N+1}A .
$$

 Use a disk algebra inverse $Y$ of the restricted row with uniform disk bound. For restriction denoted by a tilde put $g=\widetilde U_0+Y\widetilde k$. The second term starts at $(N+1)^2\ge N(N-1)$, so it belongs to $A_{\Gamma_N}^m$ by the conductor and polynomial approximation. All suprema are bounded uniformly at this tolerance and the sampled error is $\widetilde H_0$.

<a id="part-all-width-mixtures-on-arbitrarily-many-stress-tests-and-scope"></a>

#### (vi) Stress tests and scope

- [(13.3.36)](#equation-vanishing-overlap-with-boundedly-many-bands) has the required covers. The Fejér-smoothed sampled law obeys [(13.5.12)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers-2) by the near/far grid estimate in [Proposition 13.4.5(iii)](#part-two-scales-of-concentrated-fiber-mass-scope), separately at each center. The constants are unchanged under arbitrary mixtures of such smoothing widths from $1$ to $N$ at every center, with the cell mass budget. To see what the moment-gap removal permits on the torus, perturb the distinct regular $d_i$-th roots of $z^{d_i}$ by distinct small constant rotations of size $<1/(10d_i)$ and use unequal weights bounded by $2/d_i$. The labeled roots are Schur functions; already a perturbation of just one regular root breaks the first moment cancellation when $d_i>1$. The result also permits nonconstant measured weights where exact law moments need not hold.

- [(13.4.23)](#equation-small-delayed-errors-and-a-nonzero-tensor) fits one cover after the same grid estimate. No smallness of its original complete tensor test was used. The new calculation estimates actual errors with specified columns and a sum over strictly ordered distances.

- The two-scale family [(13.4.20)](#equation-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities) still escapes [(13.5.12)](#equation-all-width-mixtures-on-arbitrarily-many-dyadic-statement-and-quantifiers-2) uniformly. Indeed the count in [(13.4.22)](#equation-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales) uses only $b$ per cell at $d_i\le n^{5/2}$. At larger $d_i$ the same arc-mass conclusion for centers follows by counting and the mass bound $B/d_i$. The rest of [(13.4.22)](#equation-two-scales-of-concentrated-fiber-mass-allow-arbitrarily-many-comparison-scales) already allows arbitrary width assignments. Thus the overlap still tends to zero. [Proposition 13.4.7(v)](#part-arbitrary-widths-on-a-moving-set-sampling-and-limitations) treats these particular examples using a different, two-level argument.

For unrestricted approximation the missing requirement is a replacement for the packing and analytic-cover hypotheses, or a way of controlling a hierarchy of nested concentrations for which the per-cell bound deteriorates at each transition. One question is which estimates for the smaller analytic targets of [(13.4.28)](#equation-arbitrary-widths-on-a-moving-set-of-correcting-a-target-of-small-product) persist when many children occupy the windows of [(13.4.20)](#equation-two-scales-of-concentrated-fiber-mass-admissible-clustered-probabilities) at successively finer scales. No uniform claim for arbitrary admissible densities follows here.

---

[Previous · Porous direction sets](porous-direction-sets.md) | [Next · Angular interpolation](angular-interpolation.md)
