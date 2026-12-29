# Chapter 31. Cyclic jets and extremal polynomials

[The bidisk corona problem](../README.md) · Volume VI. Finite models, jets and coverings

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/finite-models.html#chapter-cyclic-jets-and-extremal-polynomials) · [PDF](../books/finite-models.pdf#page=255) · [LaTeX](../books/finite-models.tex) · [Bibliography](../references.md)

In the cyclic jet model one can use a scalar vector of Taylor coefficients on each of a finite set of rays. There is an exact limiting formula for each fixed row. For polynomial rows one can also quantify the number of rays and the jet length needed to approximate the cost. The extremal polynomials carry information beyond their common modulus.

- [§31.1 Rotating graphs and the cyclic jet norm](#section-rotating-graphs-and-the-cyclic-jet-norm)
- [§31.2 Interpolation, ray jets and graph moment laws](#section-interpolation-ray-jets-and-graph-moment-laws)
- [§31.3 Interval partitions and rectangular jets](#section-interval-partitions-and-rectangular-jets)
- [§31.4 Quadratic resolution and fixed-row lifting](#section-quadratic-resolution-and-fixed-row-lifting)
- [§31.5 Transport of extremal coefficients](#section-transport-of-extremal-coefficients)

<a id="section-rotating-graphs-and-the-cyclic-jet-norm"></a>

## 31.1. Rotating graphs and the cyclic jet norm

The truncated coordinate shift and a grid of roots of unity define the test in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). The two halves of the cyclic construction are related by reversal. The equivalent matrix and extremal polynomial descriptions specify the generating vector and the allowed ray weights.

<a id="lemma-finite-rotating-graphs-with-one-common-pole"></a>

### Lemma 31.1.1. Finite rotating graphs with one common pole

In the setting of [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation) there is a reduction to finite observations of a specific form. For pairs the distance formula is exact. For all lengths the loss is at most one frozen disk inverse bound. The order of the pole need not be bounded.

<a id="part-finite-rotating-graphs-with-one-common-observations"></a>

#### (i) Observations

Use $F,G,J,R=G\wedge J,d=\iota_F,K$ from [Proposition 21.2.3(i)](local-cells-and-extension-metrics.md#part-scalar-disk-distances-for-a-single-a-scalar-test-including-the-condition-at-higher-lengths), with $K\ge1$. Fix in advance any function $P:\mathbb N\to\mathbb N$. Let $n\ge1,\ p>\max(n,P(n))$ and $\lambda_i$, $1\le i\le p$, be all the $p$-th roots of unity. Use disk algebra covectors $h_i(z)$ on the second exterior power, of pointwise absolute sum at most one. Require

<a id="equation-finite-rotating-graphs-with-one-common-pole-observations"></a>

$$
\begin{aligned}
 h_i(z)\iota_{F(z,\lambda_i z)}&=0
                   \quad\text{on the third exterior power},\\
 \sum_i\lambda_i^k h_i(z)&\in z^{n-k}A(\mathbb D_z)
                         \qquad(0\le k<n) .
 \end{aligned}
\tag{31.1.1}
$$

 The vector ideal in the second line is interpreted componentwise. Let $\mathcal R$ be the supremum of

<a id="equation-finite-rotating-graphs-with-one-common-pole-observations-2"></a>

$$
\operatorname{dist}_{C(\mathbb T_z)}\left(
          z^{-n}\sum_i h_i(z)R(z,\lambda_i z), A(\mathbb D_z)\right).
\tag{31.1.2}
$$

 Then with $K_2=1$ and $K_m=K$ for $m>2$,

<a id="equation-finite-rotating-graphs-with-one-common-pole-observations-3"></a>

$$
\mathcal R\le\mathcal D(F,G)\le K_m\mathcal R.
\tag{31.1.3}
$$

 Indeed the conditions give a contraction $T_z v=z^{-n}\sum_i h_i(z)v(\lambda_i z)$ of the type in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation). Apply first to monomials of $w$, then use the boundary bound and uniform limits. The condition on contraction by the row holds also at zero by continuity. This proves the first inequality.

<a id="part-finite-rotating-graphs-with-one-common-a-finite-laurent-density-with-exact-analytic-moments"></a>

#### (ii) A finite Laurent density with exact analytic moments

Fix a test $T$ in [(21.2.7)](local-cells-and-extension-metrics.md#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition) continuous in dual norm. Write $m_0$ for circle probability. For any $z$ on the first circle extend $T_z$ by Hahn–Banach to a measure of variation at most one on the second circle with values in the dual exterior power. Compose this measure pointwise on its input with

$$
v\longmapsto G(z,w)\wedge d_{z,w}v .
$$

 The resulting measure represents the same functional on $B_2$, since $v-G\wedge dv=d(G\wedge v)$ and $G_z$ is analytic in $w$. Its variation is at most $K_m$, since the map is the identity in length two. It kills the degree-three image of $d_{z,w}$ pointwise.

We construct a continuous covector function

<a id="equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact"></a>

$$
A_D(z,w)=\sum_{j=-D}^{D} a_j(z)w^j,\qquad
 a_{-k}(z)(v)=\big(1-k/(D+1)\big) T_z(w^k v)\quad(0\le k\le D)
\tag{31.1.4}
$$

 on the torus, where $a_j,\ j>0$, are Laurent polynomials of $z$. Uniformly on the first circle,

<a id="equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact-2"></a>

$$
\int |A_D(z,w)|\,dm_0(w)\le K_m+o(1),\qquad
 \int |A_D(z,w)d_{z,w}|\,dm_0(w)=o(1) .
\tag{31.1.5}
$$

 In the second integral $d$ acts on degree three. At a fixed $z$ convolve the preceding measure in $w$ by the degree $D$ Fejér kernel. Its moments give exactly [(31.1.4)](#equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact), and its first bound is $K_m$. The integrated norm after composing with $d_{z,w}$ is bounded by

$$
K_m\sup_{z,u}\int k_D(w\bar u)|F(z,w)-F(z,u)|\,dm_0(w)=o(1).
$$

 Here $z,u$ range over the circles. No continuity of the extensions is needed. Use only finitely many centers in $z$, blending by a continuous partition of unity after convolution. For this fixed $D$, take the neighborhoods so small that the variation in $F_z$ is at most $1/D$ and in $T_z$ at most $1/(D+1)^2$. The composition error increases by at most $K_m/D$. Replace the nonpositive coefficients by the displayed prescribed ones at cost at most $1/(D+1)$ in uniform norm. Approximate the finitely many positive coefficients by Laurent polynomials at total uniform cost at most $1/D$. This proves [(31.1.4)](#equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact)–[(31.1.5)](#equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact-2).

<a id="part-finite-rotating-graphs-with-one-common-sampling-and-correcting-at-every-graph"></a>

#### (iii) Sampling and correcting at every graph

Fix $D$. Choose $n\ge1$ large enough to offset all negative powers of $z$ in $A_D(z,\lambda z)$ for every unit $\lambda$. It may be increased arbitrarily. For large $p>\max(D,n,P(n))$ put

$$
b_i(z)=p^{-1} A_D(z,\lambda_i z).
$$

 Then $\sum_i b_i(z)(v(\lambda_i z))$ is analytic in $z$ for every $v\in B_2$. Indeed for $w^k,\ k\ge0$, a term survives only if $k+j$ is a multiple of $p$. A negative multiple is impossible, the zero multiple has the analytic coefficient $a_{-k}$, and a positive multiple offsets all negative powers in $a_j$ (for $j>0$ these powers have order at most $n+j$, and one can and does take $p>n+D$). Use uniform approximation for arbitrary $v$. This also proves analyticity on every analytic section.

The sums of $|b_i|$ and $|b_i d_{z,\lambda_i z}|$ obey [(31.1.5)](#equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact-2) with errors tending uniformly to zero as $p\to\infty$ then $D\to\infty$, by uniform Riemann sums with arbitrary initial angle. Their uncorrected observation on $R$ converges uniformly to $T_z(R_z)$. Indeed the integral of $A_D R_z$ is $T_z$ applied to the Fejér mean of $R_z$ in $w$, by [(31.1.4)](#equation-finite-rotating-graphs-with-one-common-pole-a-finite-laurent-density-with-exact). Now put

$$
h_i(z)v=z^n b_i(z)\big(J(z,\lambda_i z)\wedge
                                           d_{z,\lambda_i z}v\big) .
$$

 These are analytic, and satisfy [(31.1.1)](#equation-finite-rotating-graphs-with-one-common-pole-observations). For the moments use the just-proved analyticity applied to the analytic section $J\wedge d(w^k v)$, with $v$ constant. The pointwise absolute sum increases from that of the $b_i$ on the boundary by at most $\|J\|\sum_i|b_i d_{z,\lambda_i z}|=o(1)$. The individual inverse is fixed before both limits. The observation on $R$ is unchanged because $J\wedge dR=R$.

Normalization by $K_m+o(1)$ and [Proposition 21.2.3(ii)](local-cells-and-extension-metrics.md#part-scalar-disk-distances-for-a-single-keeping-through-dual-smoothing) prove [(31.1.3)](#equation-finite-rotating-graphs-with-one-common-pole-observations-3). The construction gives [(31.1.3)](#equation-finite-rotating-graphs-with-one-common-pole-observations-3) even with any fixed lower bound on $n$. It uses no extension of $T_z$ varying analytically as a measure.

<a id="part-finite-rotating-graphs-with-one-common-principal-part-test"></a>

#### (iv) Principal part test

On each rotated graph choose an analytic inverse $U_i$ of the row there with norm at most $K$. Write $J_i=J(z,\lambda_i z)$. By the exterior calculation in [Proposition 21.2.3(iii)](local-cells-and-extension-metrics.md#part-scalar-disk-distances-for-a-single-a-subclass-and-a-larger-necessary-test-for-pairs) the distance in [(31.1.2)](#equation-finite-rotating-graphs-with-one-common-pole-observations-2) differs by at most $2K^2$ from

<a id="equation-finite-rotating-graphs-with-one-common-pole-principal-part-test"></a>

$$
\inf_{V\in A(\mathbb D_z)}
              \left\|\sum_i h_i(U_i\wedge J_i)-z^n V\right\|_\infty .
\tag{31.1.6}
$$

 This follows by multiplying the scalar distance by $z^n$, which has modulus one on the circle. The bound is independent of $p,n$ and the choices of the graph inverses. Thus bounding only the scalar congruence [(31.1.6)](#equation-finite-rotating-graphs-with-one-common-pole-principal-part-test) uniformly at a fixed gap and length suffices for full inversion there. It is trivial for fixed $n$ with a constant depending on $n$ by solving the finite jet in the first coordinate. The issue is the unbounded order under the cancellations in [(31.1.1)](#equation-finite-rotating-graphs-with-one-common-pole-observations).

<a id="theorem-an-exact-jet-cost-on-one-cyclic-half-of-a"></a>

### Theorem 31.1.2. An exact jet cost on one cyclic half of a square grid

The grid consists of a truncated first-coordinate shift and equally spaced angular phases. This test uses the full parent gap for every length. It is independent of the scalar distance argument in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), [Proposition 21.2.4](local-cells-and-extension-metrics.md#proposition-graphs-divided-differences-and-a-logarithmic-test) and [Lemma 31.1.1](#lemma-finite-rotating-graphs-with-one-common-pole). There is a lossless minimax reduction to one scalar vector on each ray, allowing **arbitrary jets** in those vectors. The complementary half is also cyclic after reversal. Compare [Proposition 14.1.3](angular-interpolation.md#proposition-finite-angular-duality-and-a-scalar-recurrence), where the angular weights were independent of the shift variable.

<a id="part-an-exact-jet-cost-on-one-the-finite-target-and-the-limit"></a>

#### (i) The finite target and the limit

Let $F\in A^{1\times m}$ with $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk. Write $M=M(F)$ for the least upper cost (infimum) of algebra columns solving $FG=1$. For $p\ge2$ let $n=p-1$, let $\lambda_i$ run over all $p$-th roots of unity, and put

$$
D=\operatorname{diag}(\lambda_i),\quad
   \mathcal H=\mathcal P_{<n}(\mathbb C^p),\quad
   Z=S\otimes I,\qquad W=S\otimes D .
$$

 Here $\mathcal P_{<n}$ is Hardy space truncated to $1,t,\ldots,t^{n-1}$ and $S$ is multiplication by $t$ truncated there. Thus $f(Z,W)$ acts diagonally in the ray index by truncated multiplication by $f_i(t)=f(t,\lambda_i t)$. Use the norm of a column from $\mathcal H$ to $\mathcal H^m$. Define

<a id="equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit"></a>

$$
L_p=\min\{\|G(Z,W)\|:\deg G<n,\quad
                     FG=1\bmod (z,w)^n\}.
\tag{31.1.7}
$$

 The degree is total. The congruence means exactly $F(Z,W)G(Z,W)=I$. Indeed each homogeneous piece of degree $l<n$ is determined by $p$ evaluations of a polynomial of degree at most $l$ at the $\lambda_i$. The minimum exists by injectivity in finite dimension and individual solvability. Then

<a id="equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit-2"></a>

$$
\lim_{p\to\infty} L_p=M.
\tag{31.1.8}
$$

 An individual inverse gives $L_p\le M$. To prove the reverse limit inequality take minimizers on a subsequence attaining the lower limit. For $l<n$ all sampled values of the homogeneous coefficient $G_l(1,\lambda_i)$ have norm at most $L_p$, by using the constant input. Discrete Fourier inversion bounds each vector coefficient by $L_p$. Pass diagonally to limits in all fixed degrees. This gives a holomorphic column $G$ on the open bidisk by absolute convergence on compact subdisks, with $FG=1$. For any unit $\lambda$ choose nodes tending to it. Every fixed truncation of multiplication by $G(t,\lambda t)$ has norm at most $\liminf L_p$, by passing that truncation to the limit. Applying to polynomial inputs and taking increasing truncations bounds its full Hardy multiplier norm. Testing the adjoint on reproducing kernels bounds its pointwise norm by the same number. The maximum principle on all equal-radius tori proves this bound throughout the bidisk. To get algebra solutions, use $G(rz,rw)$ divided by its pairing with $F(z,w)$. That pairing tends to one uniformly by continuity of $F$. This proves [(31.1.8)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit-2) at the unchanged gap without a monotonicity assertion.

<a id="part-an-exact-jet-cost-on-one-one-generating-vector-suffices"></a>

#### (ii) One generating vector suffices

For $a=(a_i)\in\mathcal H$ with $a_i(0)\ne0$ for every $i$, let

$$
Y_a=\{g(Z,W)a:g\in A\},\qquad R_a=F(Z|Y_a,W|Y_a).
$$

 The restrictions commute and preserve the polynomial calculus. The map from jets of degree $<n$ onto $Y_a$ is injective since each $a_i$ is invertible modulo $t^n$. Then

<a id="equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices"></a>

$$
\boxed{\quad
 L_p=\sup_a\frac{\min\{\|u\|:u\in Y_a^m,\ R_a u=a\}}{\|a\|}
     =\sup_a\frac{1}{\min_{\|x\|=1,\ x\in Y_a}\|R_a^*x\|}.
 \quad}
\tag{31.1.9}
$$

 Each supremum is unchanged if the $a_i$ are jets of individually invertible disk algebra functions. Indeed any scalar jet with nonzero constant has such a lift by exponentiating the jet of a local logarithm.

For the easier inequalities, $G(Z,W)|Y_a$ for an admissible column gives a right inverse of norm at most $L_p$ when $G$ minimizes [(31.1.7)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit). The least right inverse norm of a surjective matrix is the reciprocal least singular value of its adjoint, by orthogonal restriction off the kernel. This dominates the cost for the single target.

For the reverse bound, minimize $\max_{\|v\|=1}\|G(Z,W)v\|^2$ on the affine space of admissible jets. At a minimizer $G_0$ there exist finitely many maximizing unit vectors and convex weights such that $G_0$ minimizes the corresponding weighted sum of squares. To see this, restrict the real differentials of the active quadratics to the translation space. If their compact convex hull omits zero, a direction is strictly negative on a neighborhood of the active set. A sufficiently small step decreases the maximum since the complement has a strictly smaller maximum initially and the quadratic remainders are uniform. This contradiction gives the finite convex combination with zero differential, sufficient by convexity.

Absorb the square roots of the weights into vectors $v_j=(v_{ij})_i$. For every admissible $G$,

<a id="equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices-2"></a>

$$
L_p^2\le\sum_{j,i}\|P_{<n}(G_i v_{ij})\|_2^2,\qquad
                       \sum_{j,i}\|v_{ij}\|_2^2=1 .
\tag{31.1.10}
$$

 For each $i$ take a zero-free outer factor $b_i$ of the strictly positive trigonometric polynomial $\epsilon/p+\sum_j|v_{ij}|^2$, so its squared boundary modulus equals this polynomial. Equivalently exponentiate the analytic lift of half its logarithm, real at zero. Then $(v_{ij}/b_i)_j$ is a disk column contraction. Set $a_i=P_{<n} b_i$. Since all multiplications are analytic,

<a id="equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices-3"></a>

$$
\sum_j\|P_{<n}(G_i v_{ij})\|_2^2
                       \le\|P_{<n}(G_i a_i)\|_2^2,\qquad
       \|a\|^2\le1+\epsilon .
\tag{31.1.11}
$$

 The first inequality uses that the truncated output of $G_i b_i$ suffices before multiplying by the column, even when $G_i$ is a column itself. The direction matters. Every solution of $R_a u=a$ is $G(Z,W)a$ for some admissible jet by injectivity, so [(31.1.10)](#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices-2)–[(31.1.11)](#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices-3) give the lower bound $L_p/\sqrt{1+\epsilon}$ in the first supremum. Let $\epsilon$ decrease to zero.

<a id="part-an-exact-jet-cost-on-one-reversal"></a>

#### (iii) Reversal

Write $b_i=1/a_i\bmod t^n$ and let $\mathcal J$ be the antiunitary on $\mathcal H$ given on the circle by

$$
(\mathcal J v)_i=\bar\lambda_i t^{n-1}\overline{v_i}.
$$

 Then

<a id="equation-an-exact-jet-cost-on-one-cyclic-reversal"></a>

$$
\mathcal H\ominus Y_a=\mathcal J Y_b,\qquad
             f(Z,W)\mathcal J=\mathcal J f(Z,W)^* .
\tag{31.1.12}
$$

 Indeed the inner product of $g(Z,W)a$ against $\mathcal J h(Z,W)b$, linear in the first variable, equals

$$
[t^{n-1}]\sum_i\lambda_i g_i(t)h_i(t).
$$

 The coefficient before the extra phase is a polynomial of degree at most $n-1=p-2$ in $\lambda_i$, so the sum vanishes. Each subspace has dimension $n(n+1)/2=np/2$. The intertwining follows from reversal of the scalar truncated shift and conjugation of each scalar phase. Thus upon projecting back to the complementary half, multiplication by the column $F^{\mathsf T}$ there is antiunitarily equivalent to $R_b^*$. Equations [(31.1.8)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit-2)–[(31.1.9)](#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices) test exactly the lower bound on these projected columns, with no change in constant.

This does not give a uniform bound on either half. The analytic variation of the $a_i$ permits very different subspace angles than constant angular weights. One possibility is to keep the hidden inner matrix implementing the invariant half, and examine the analytic continuation of the powers of the second coordinate through zero.

<a id="theorem-polynomial-inner-matrices-with-a-prescribed-power"></a>

### Theorem 31.1.3. Polynomial inner matrices with a prescribed power

We identify the disk matrix realizations of [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a) and a boundary constraint on their derivatives. Only ordinary shifts and matrices are needed. At fixed length and gap this is a lossless limit test.

<a id="part-polynomial-inner-matrices-with-a-prescribed-the-class"></a>

#### (i) The class

Let $p\ge2,\ n=p-1,\ D=\operatorname{diag}(\lambda_i)$ be as in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). Consider square $p$-by-$p$ disk algebra functions $B$ such that

<a id="equation-polynomial-inner-matrices-with-a-prescribed-power-the-class"></a>

$$
B(t)\ \text{is unitary for } |t|=1,\qquad B(t)^p=t^p I,\qquad
                    B(0)\ \text{is cyclic}.
\tag{31.1.13}
$$

 Cyclic means that a vector and its first $p-1$ images form a basis. Here $B(0)$ is necessarily nilpotent. On the circle $B^*=t^{-p}B^{p-1}$, so $B$ is a polynomial of degree at most $p$. At small nonzero $t$, cyclicity persists by a nonzero determinant and all eigenvalues $\lambda_i t$ must occur since the annihilating polynomial has simple roots. Therefore the characteristic polynomial is $x^p-t^p$ everywhere.

Write $\mathcal H_+=H^2(\mathbb C^p)$, and identify the truncated space of [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a) with the orthogonal complement of $t^n\mathcal H_+$ there. For a generating vector $a$ as in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a) set

$$
\mathcal L_a=Y_a\oplus t^n\mathcal H_+ .
$$

 It is invariant under both $tI,tD$. There is a matrix inner polynomial $\Theta$ of degree at most $n$ with

<a id="equation-polynomial-inner-matrices-with-a-prescribed-power-the-class-2"></a>

$$
\mathcal L_a=\Theta\mathcal H_+,\qquad tD\Theta=\Theta B
\tag{31.1.14}
$$

 for a matrix $B$ satisfying [(31.1.13)](#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class). Conversely every [(31.1.13)](#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) has this form.

For the forward assertion take an orthonormal basis of $\mathcal L_a\ominus t\mathcal L_a$ as columns of $\Theta$. There are $p$ such vectors by the finite codimensions, and their degrees are at most $n$ by orthogonality to $t^{n+1}\mathcal H_+$. The successive shifts are orthonormal and span the invariant subspace by successive orthogonal splitting (the intersection of the tails is zero). The boundary Gram matrix is identity by Fourier coefficients. Thus $\Theta$ is square inner and $t^n\Theta^*$ has analytic polynomial extension. Since each column of $tD\Theta$ belongs to the subspace, $\Theta^* tD\Theta$ on the circle defines an analytic $B$. It has the desired power and inner property.

To see cyclicity, $a$ generates $\mathcal L_a$ under $tI,tD$ **locally at zero**. More precisely the columns $a,(tD)a,\ldots,(tD)^{p-1}a$ span the module of analytic germs with the required first $n$ coefficients. Up to these coefficients this is the definition of $Y_a$. All germs divisible by $t^n$ are in their span over the local ring, since the column matrix is

$$
\operatorname{diag}(a_i(t))\,(\lambda_i^j)_{i,0\le j<p}
                                     \operatorname{diag}(t^j) .
$$

 All $a_i(0)\ne0$. In particular the columns generate those of $\Theta$. Conversely they are in $\Theta\mathcal H_+$. Writing $a=\Theta v$ and canceling $\Theta$ off zero shows that $v,Bv,\ldots,B^{p-1}v$ span the constant basis over germs. This proves cyclicity at zero.

<a id="part-polynomial-inner-matrices-with-a-prescribed-converse"></a>

#### (ii) Converse

For a matrix in [(31.1.13)](#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) choose for each $i$ a polynomial left eigenrow for eigenvalue $\lambda_i t$, removing every common polynomial factor of its entries. Existence follows by elimination over the rational function field and clearing denominators. The row then has no common zero. Normalize its boundary Euclidean norm to one by a scalar zero-free outer factor, invertible in the disk algebra. Putting these rows together gives $\Theta$ satisfying the intertwining, unitary on the boundary by distinctness of the eigenvalues there, and invertible everywhere off zero in the closed disk.

Choose a constant cyclic vector $v$ at zero. Then $a=\Theta v$ has every $a_i(0)\ne0$, since a nonzero left null row of $B(0)$ annihilating $v$ would annihilate the whole cyclic basis. Now

<a id="equation-polynomial-inner-matrices-with-a-prescribed-power-converse"></a>

$$
\Theta [v,Bv,\ldots,B^{p-1}v]
   =\operatorname{diag}(a_i(t))\,(\lambda_i^j)_{i,j}
                                           \operatorname{diag}(t^j).
\tag{31.1.15}
$$

 The square matrix in brackets is invertible near zero. Hence $t^n\Theta^{-1}$ extends analytically across zero. On the boundary it is $t^n\Theta^*$, so $\Theta$ is a polynomial of degree at most $n$. Its range contains $t^n\mathcal H_+$, and [(31.1.15)](#equation-polynomial-inner-matrices-with-a-prescribed-power-converse) identifies the first $n$ coefficients with $Y_{P_{<n}a}$. This proves the converse. In both directions $\det\Theta$ has order $np/2$ at zero and is a unit constant times this power of $t$, by [(31.1.15)](#equation-polynomial-inner-matrices-with-a-prescribed-power-converse) or the forward local basis and invertibility off zero.

<a id="part-polynomial-inner-matrices-with-a-prescribed-exact-limit"></a>

#### (iii) Exact limit

Let $F,M,L_p$ be as in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a), and write $\mathcal A_B(t)=F(t,B(t))$ for the operator row evaluated by the disk calculus in the second variable. This is well-defined by polynomial approximation and the boundary unitary property. Put

$$
K(B)=\left(\inf_{\|x\|_2=1}\|M_{\mathcal A_B}^*x\|_2
                 \right)^{-1}
          \qquad (x\in\mathcal H_+).
$$

 Then

<a id="equation-polynomial-inner-matrices-with-a-prescribed-power-exact-limit"></a>

$$
L_p\le\sup_{B\text{ in (31.1.13)}} K(B)\le M,\qquad
       M=\lim_{p\to\infty}\sup_{B\text{ in (31.1.13)}}K(B).
\tag{31.1.16}
$$

 Indeed an individual bidisk inverse induces a multiplier right inverse with at most its original norm, by the boundary spectral theorem. In the other direction multiplication by $\Theta$ identifies the multipliers with the two restrictions on $\mathcal L_a$. Inside this space $Y_a$ is invariant for both adjoints because the tail is invariant for both forward multipliers. The compressed forward operators are precisely those in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). Thus [(31.1.9)](#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices) gives the first bound and [(31.1.8)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit-2) gives the limit. The pointwise operator row gap throughout the disk also has a uniform lower bound, by choosing a disk inverse to $F(t,\cdot)$ and evaluating at the contraction $B(t)$. This last assertion alone gives no uniform lower bound on the Hardy adjoint.

<a id="part-polynomial-inner-matrices-with-a-prescribed-boundary-derivative-constraint"></a>

#### (iv) Boundary derivative constraint

At each $|t|=1$ put

$$
A=t\Theta'\Theta^*,\qquad
       H=\Theta (tB' B^*)\Theta^* .
$$

 Both are positive semidefinite by differentiating in angle and radially in the unitary boundary and contractive interior conditions. More explicitly the angular derivative makes $tB'B^*$ self-adjoint and the outward radial derivative of $BB^*$ is positive. The same applies to $\Theta$. Differentiating the intertwining in [(31.1.14)](#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class-2) gives

<a id="equation-polynomial-inner-matrices-with-a-prescribed-power-boundary-derivative-constraint"></a>

$$
H=I+D A D^*-A,\qquad H_{ii}=1,\qquad
        |A_{ij}|\le |1-\lambda_i\bar\lambda_j|^{-1}
                                      \quad(i\ne j).
\tag{31.1.17}
$$

 The last bound follows from $|H_{ij}|\le1$. Also $0\le A\le nI$ by the inner polynomial $t^n\Theta^*$, and $\operatorname{tr} A=np/2$. For $1\le j\le p$, applying [(31.1.17)](#equation-polynomial-inner-matrices-with-a-prescribed-power-boundary-derivative-constraint) to $B^j$ gives $jI+D^j A D^{*j}-A\ge0$ by telescoping. The trace constraints do not control the largest derivative independently of dimension. For equal constant generating entries the Fourier basis gives $\Theta=U\operatorname{diag}(1,t,\ldots,t^{p-1})$, $U_{ij}=\lambda_i^j/\sqrt p$. Then $B$ is a cyclic shift with one weight $t^p$ and all others one. Its derivative norm on the circle is $p$.

The remaining estimate in [(31.1.16)](#equation-polynomial-inner-matrices-with-a-prescribed-power-exact-limit) must be independent of $p$ and the generating jets. A further test is to relate the angular off-diagonal matrix in [(31.1.17)](#equation-polynomial-inner-matrices-with-a-prescribed-power-boundary-derivative-constraint) to the motion of the individual spectral projections in the disk.

<a id="proposition-extremal-polynomials-and-the-number-of-active-rays"></a>

### Proposition 31.1.4. Extremal polynomials and the number of active rays

Use $p,n=p-1,\lambda_i,Z,W,F,L_p$ as in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). We give exact conditions at an extremum, allowing rays of zero weight, and a tail estimate on every active ray. The hypothesis on $F$ is on the full closed bidisk. The last bound also applies to measures of arbitrary density on finitely many distinct rays.

<a id="part-extremal-polynomials-and-the-number-of-a-norming-law-with-polynomial-factors"></a>

#### (i) A norming law with polynomial factors

Set $h=1/L_p$, and let $g=hG_0$ for a minimizer in [(31.1.7)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit). Thus $Fg=h\bmod (z,w)^n$, and $g(Z,W)$ is a column contraction. There are polynomials $a_i$ of degree $<n$, each zero or with no zero in the open disk, with

<a id="equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors"></a>

$$
\begin{aligned}
 &\sum_i\|a_i\|_2^2=1,\qquad
 b_i=P_{<n}(g_i a_i),\qquad |b_i(t)|=|a_i(t)|\quad(t\in\mathbb T),\\
 &F_i b_i=h a_i\bmod t^n,\qquad
     \theta_i=b_i/a_i\quad(a_i\ne0).
 \end{aligned}
\tag{31.1.18}
$$

 The $\theta_i$ are rational disk algebra columns of boundary norm one, agreeing with $g_i$ modulo $t^n$. Use the probability $\sigma$ placing $|a_i(t)|^2dm(t)$ at $(t,\lambda_i t)$ on each active ray. Then for **every** algebra column $V$

<a id="equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2"></a>

$$
\int F V\,d\sigma=h\int\theta^* V\,d\sigma,\qquad
        d(\sigma):=\sup_{\int |V|d\sigma\le1}
                                  \left|\int F V\,d\sigma\right|=h .
\tag{31.1.19}
$$

 Also $\sigma$ annihilates the whole ideal $(z,w)^n$.

Use [(31.1.10)](#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices-2) with the maximizing vectors and [(31.1.11)](#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices-3) as $\epsilon\downarrow0$. Passing to a subsequence, the jets $a_i$ there converge to polynomials as claimed. For the zero-free property, the scalar factors of the positive trigonometric polynomials of degree $<n$ can be taken of degree $<n$: pair reciprocal conjugate roots of the polynomial after clearing the negative powers, choosing the outside ones, and scale by a positive constant. The limit has no interior zero unless identically zero, by local uniform convergence. The sum of squared norms tends to one. We obtain

<a id="equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-3"></a>

$$
L_p^2\le\|G(Z,W)a\|^2\quad\text{for every admissible }G,
                    \qquad \|g(Z,W)a\|^2=1.
\tag{31.1.20}
$$

 Every active input is thus norm-preserved. Since $g_i(S)^*g_i(S)a_i=a_i$, pairing with $S^j a_i$ and using commutation gives equality of the autocorrelations of $a_i,b_i$ in all lags. This proves the boundary equality in [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors). Any boundary zero of $a_i$ divides every component of $b_i$ with its full multiplicity by that equality, so the quotient extends. No single-ray extension theorem is needed here.

Use inner products linear in the first slot. For a column jet $V$, $V-G_0(FV)$ is an admissible variation modulo total degree $n$. Its product with $a$ is orthogonal to $b=g(Z,W)a$ by [(31.1.20)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-3). Norm preservation on $a$ then gives

$$
\langle V(Z,W)a,b\rangle
                         =h^{-1}\langle (FV)(Z,W)a,a\rangle.
$$

 This is the integral identity. For equality in [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) use an algebra lift of the $\theta_i$ on the active rays. Indeed on all rays the common jet can be retained, and corrections $t^n H_i(t)$ can be made independently. Interpolate their coefficients by $\sum_{j=0}^{p-1}\lambda_i^j H^{(j)}(t)=H_i(t)$, then lift using $\sum_j z^{n-j} w^j H^{(j)}(z)$. Put zero corrections on inactive rays. No norm control on the lift outside these rays is asserted. The last moment claim follows directly from the degrees of $a_i$.

<a id="part-extremal-polynomials-and-the-number-of-the-reversed-identity-and-an-exact-support-estimate"></a>

#### (ii) The reversed identity and an exact support estimate

Use $\widetilde u(t)=t^{n-1}\overline{u(t)}$ componentwise for polynomials of degree below $n$. The row

<a id="equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact"></a>

$$
E_i(t)=\lambda_i^{-1}a_i(t)
                \left(\widetilde a_i(t)F_i(t)-h\widetilde b_i(t)^{\mathsf T}
                \right)
\tag{31.1.21}
$$

 is the restriction of a single algebra row. To check the low coefficients, [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) gives

$$
[t^{n-1}]\sum_i\lambda_i E_i(t)V_i(t)=0 .
$$

 For $0\le l<n$ take degree $n-1-l$ homogeneous tests. The vector $([t^l]E_i)_i$ is orthogonal in the bilinear pairing to $(\lambda_i^k)_i,\ 1\le k\le n-l$. Thus it consists of values of a polynomial in $\lambda_i$ of degree at most $l$, by Fourier inversion. Lift the tail as in [Proposition 31.1.4(i)](#part-extremal-polynomials-and-the-number-of-a-norming-law-with-polynomial-factors). On the boundary,

$$
(\delta-h)|a_i|^2\le |E_i|\le(1+h)|a_i|^2,\qquad
          E_i g_i=0\bmod t^n
$$

 where the final congruence follows from [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors) and $\widetilde b_i^{\mathsf T} b_i=\widetilde a_i a_i$.

Let $q$ be the number of active rays. The first $p-q$ degrees of every $E_i$ vanish, since a polynomial of degree below $p-q$ vanishing on all inactive nodes is zero. Divide [(31.1.21)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact) by $a_i$ at zero on each active ray, and apply a disk inverse of $F_i$ of norm at most $K=K(m,\delta)$. Thus for **each** ray,

<a id="equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact-2"></a>

$$
\|P_{\ge q-1}a_i\|_2
                        \le K h \|P_{\ge q-1}b_i\|_2.
\tag{31.1.22}
$$

 Indeed the estimate holds on the coefficients of the reversed polynomials below $p-q$ by truncated multiplication. More generally for any $r\le p-q$ the same bound holds starting at $n-r$. This is a statement for exact zeros of the other weights. Tiny positive weights cannot simply be declared inactive.

<a id="part-extremal-polynomials-and-the-number-of-a-bound-independent-of-separation"></a>

#### (iii) A bound independent of separation

Suppose $z^u=FJ+z^v B$ with the uniform bounds [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results), exponent $\gamma>0$. Every torus probability $\mu$ supported on $q\ge1$ distinct rays $w=\lambda_i z$ with unit $\lambda_i$ satisfies

<a id="equation-extremal-polynomials-and-the-number-of-active-a-bound-independent-of-separation"></a>

$$
1/d(\mu)\le M_1(1+\log(1+q))^\gamma+K M_0 ,
\tag{31.1.23}
$$

 where $M_1$ is the coefficient bound in [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) and $M_0\ge1$ its residual bound. This applies in particular to $L_p$ via [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2). For $q\ge2$ use the transfer with $u=0,\ v=q-1$. On each ray add $t^{q-1} B_i(t) U_i(t)$ to $J_i$ with $F_i U_i=1,\ \|U_i\|\le K$. Interpolate these corrections as in [Proposition 31.1.4(i)](#part-extremal-polynomials-and-the-number-of-a-norming-law-with-polynomial-factors) with the invertible Vandermonde matrix of the actual nodes. Although its condition number is unrestricted, the column on the support has the asserted bound and solves there. Integrate. At $q=1$ just use a disk inverse. The separation issue returns for any positive mass off these rays, because the construction does not bound the lifted column there.

The exponential lower bound on $q$ as $h$ decreases still permits large costs on many rays. One possibility is to replace the exact vanishing in [(31.1.22)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact-2) by a stable estimate using the distribution of angular mass and the shared polynomial moments in [(31.1.21)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact).

<a id="section-interpolation-ray-jets-and-graph-moment-laws"></a>

## 31.2. Interpolation, ray jets and graph moment laws

Shorter jets and angular interpolation give sufficient conditions for radial estimates. General symbols can have small restrictions to many graphs while remaining far from the bidisk algebra. The moment inequalities for symbols of inverse columns use further information about their origin.

<a id="proposition-stable-radial-estimates-from-angular-interpolation"></a>

### Proposition 31.2.1. Stable radial estimates from angular interpolation

The target here is to retain useful information from [(31.1.22)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact-2) when unselected rays have positive mass. We obtain an estimate for the radial **measures**, valid even for singular probabilities and arbitrary angular sets. There is also a high-coefficient estimate for a specified enlarged weight. The cost of angular interpolation is included.

<a id="part-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation"></a>

#### (i) A single-circle calculation

Use normalized angular measure $dm$. For finite positive measures on the circle write

$$
d_H(\nu,\xi)=\|\sqrt{d\nu/d\omega}-\sqrt{d\xi/d\omega}\|_{2,\omega}
$$

 with any common dominating measure. This definition is independent of the choice by the chain rule and has the triangle inequality. Let

$$
B_d(\nu)=\sup_{H\in A(\mathbb D),\ \int |H|^2d\nu\le1}
                  \left|\int t^d H\,d\nu\right| .
$$

 For any integer $d\ge0$,

<a id="equation-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation"></a>

$$
\min_{\deg P<d}d_H(\nu,|P|^2dm)\le B_d(\nu).
\tag{31.2.1}
$$

 Use just the zero polynomial when $d=0$. If $\nu=|c|^2dm$ with $c$ a polynomial without zeros in the open disk, then

<a id="equation-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation-2"></a>

$$
B_d(\nu)=\|P_{\ge d}c\|_2 .
\tag{31.2.2}
$$

 Indeed $cH$ is dense in Hardy space as $H$ varies. For example $c(t)/c(rt)\to1$ in $L^2$ as $r\uparrow1$, by the root factorization and the uniform bound $2$ for each factor $(1-u)/(1-ru)$, $|u|\le1$. Pair with $c$ after the shift $t^d$. Taking the first $d$ coefficients and using the modulus inequality proves [(31.2.1)](#equation-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation) here.

Averages of rotations of $\nu$ have $B_d$ no larger, by the rotation identity and Cauchy–Schwarz. Convolve with positive approximate identities of trigonometric polynomial type, adding a vanishing positive constant if needed (for $d>0$ this does not increase $B_d$). Factor by pairing the reciprocal conjugate roots as in [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays). The approximating polynomials of degree below $d$ have bounded coefficient norm, hence a convergent subsequence. For weak convergence of finite measures the squared distance is lower semicontinuous. Indeed it equals the supremum over positive continuous $u$ of

$$
\int (1-u)d\nu+\int(1-1/u)d\xi.
$$

 Pointwise optimization gives equality with positive measurable functions, first clipped to $[1/L,L]$ and then with $L\to\infty$. Approximation in $L^1(\nu+\xi)$ by continuous functions with the same clipping gives the formula. This proves [(31.2.1)](#equation-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation) including the singular case. The minimum exists by finite-dimensional compactness of bounded sublevels.

<a id="part-stable-radial-estimates-from-angular-interpolation-stability-for-a-bounded-relative-law"></a>

#### (ii) Stability for a bounded relative law

Let $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Assume the torus probability $\mu$ satisfies

$$
|\int FV\,d\mu|\le h\int|V|\,d\mu
                \quad(V\in A(\mathbb D^2)^m),\qquad 0\le h\le1 .
$$

 Use coordinates $t=z,\eta=w/z$. For distinct selected angles $\lambda_i$, let $\mu_i$ be the measure in $t$ at exactly $\eta=\lambda_i$, with its actual mass, and $\mu_*$ the rest. For each $i$ let $\ell_i$ be an analytic polynomial of degree at most $d$ taking the value 1 at $\lambda_i$ and 0 at the other selected angles. Set

$$
R_i(E)=\int_{t\in E}|\ell_i(\eta)|d\mu_*,\qquad
 \nu_i=\mu_i+R_i,\quad
 L=\sup_{|\eta|=1}\sum_i|\ell_i(\eta)| .
$$

 With $K\ge1$ a disk inverse bound at this length and gap, we have

<a id="equation-stable-radial-estimates-from-angular-interpolation-stability-for-a-bounded-relative-law"></a>

$$
\begin{aligned}
 B_d(\nu_i)^2&\le K^2 h^2\mu_i(\mathbb T)
                     +(1+K+Kh)^2R_i(\mathbb T),
\end{aligned}
\tag{31.2.3}
$$

<a id="equation-stable-radial-estimates-from-angular-interpolation-stability-for-a-bounded-relative-law-2"></a>

$$
\begin{aligned}
 \left(\sum_i\min_{\deg P_i<d}d_H(\mu_i,|P_i|^2dm)^2\right)^{1/2}
       &\le Kh+(2+K+Kh)\sqrt{L\mu_*(\mathbb T^2)} .
 \end{aligned}
\tag{31.2.4}
$$

 To prove this let $U_i$ solve $F(t,\lambda_i t)U_i(t)=1$ in the disk algebra at bound $K$. Use the bidisk column

$$
z^d\ell_i(w/z)H(z)U_i(z).
$$

 Its pairing on the selected rays integrates to $\int t^d H\,d\mu_i$. Subtract the other rays, then add $\int t^d H\,dR_i$. The resulting absolute bound is $Kh\int|H|d\mu_i+(1+K+Kh)\int|H|dR_i$. Apply Cauchy–Schwarz on the disjoint sum. For [(31.2.4)](#equation-stable-radial-estimates-from-angular-interpolation-stability-for-a-bounded-relative-law-2) use [(31.2.1)](#equation-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation), the triangle inequality and $d_H(\mu_i,\nu_i)^2\le R_i(\mathbb T)$. Also $\sum_i R_i(\mathbb T)\le L\mu_*(\mathbb T^2)$. If the original law is from [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays), each $\nu_i$ has a trigonometric polynomial density, so [(31.2.3)](#equation-stable-radial-estimates-from-angular-interpolation-stability-for-a-bounded-relative-law) bounds the high coefficients of its outer factor by [(31.2.2)](#equation-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation-2).

For $q\ge1$ angles with mutual circular distances at least $\kappa/q$, one can take $d\le C_\kappa q,\ L\le C_\kappa$. Use the polynomials

$$
H_i(\eta)=\left(N^{-1}\sum_{j=0}^{N-1}(\bar\lambda_i\eta)^j\right)^2
$$

 with $N=\lceil C(1+1/\kappa)q\rceil$. In circular distance $x$ to $\lambda_i$, their moduli are at most $\min(1,\pi^2/(Nx)^2)$. Summing by distance gives a uniform bound for the sum and an off-diagonal row sum below $1/2$ at every node for $C$ large. Multiply the row $(H_i)$ on the right by the inverse evaluation matrix, of maximum absolute row sum at most two. This proves the assertion. Without separation the exact Lagrange polynomials always give $d=q-1$, with $L$ retained.

<a id="part-stable-radial-estimates-from-angular-interpolation-test-of-a-stronger-interpretation"></a>

#### (iii) Test of a stronger interpretation

Small added mass alone does not give continuity of polynomial outer factors in $H^2$. For example take a nonnegative continuous bump $g_j$ on an arc of length tending to zero, with $\int g_j dm=1$, and approximate $e^{-2g_j}$ by a positive trigonometric polynomial $u_j\le1$ with relative error at most $1/j$ (use positive approximate identities). Then $u_j dm\to dm$ in total variation, but the outer polynomial with value positive at zero has constant coefficient $\exp(\tfrac12\int\log u_j dm)\to e^{-1}$ by the root formula. Its squared tail beyond the constant tends to $1-e^{-2}$. The added density $1-u_j$ has vanishing mass. This tests the proposed continuity step only. It does not furnish a small-$h$ parent.

The bounds still allow low-degree radial concentrations depending on the selected count, and $L$ can be large. One possibility is to quantify simultaneous angular averaging with the actual oscillation of the parent and use the exact degrees of delayed moment extremizers.

<a id="proposition-polynomial-extremizers-and-shorter-ray-jets"></a>

### Proposition 31.2.2. Polynomial extremizers and shorter ray jets

Fix $p=n+1$ and a probability $\sigma$ as in [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays), with $q$ active rays and the same notation $a_i,b_i,\theta_i,h,g$. Indices here run over active rays. The first part needs only the polynomial density with zero-free factors. For both a power of one coordinate and a total-degree ideal we obtain an attained version of [(5.5.29)](dual-tests-and-two-coordinate-trace-costs.md#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2) with explicit degree information. For the actual [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) we also obtain a simultaneous norm estimate on the shorter jets.

<a id="part-polynomial-extremizers-and-shorter-ray-jets-attainment-with-a-degree-bound"></a>

#### (i) Attainment with a degree bound

Take $0\le k<n$, put $l=n-k$, and choose $\mathcal I=z^k A$ or $\mathcal I=(z,w)^k$ (closed ideal of functions with vanishing coefficients below total degree $k$). Define

$$
\alpha=\sup\{|\int H\,d\sigma|:\ H\in\mathcal I,\
                       \int |H|\,d\sigma\le1\},\qquad
 D=\begin{cases}
       \max(l,q-1)&\text{for }z^k A,\\
       l&\text{for }(z,w)^k .
   \end{cases}
$$

 Assume $\alpha>0$. There are polynomials $u_i,v_i$ of degrees below $D$, each $v_i$ either zero or zero-free in the open disk, with

<a id="equation-polynomial-extremizers-and-shorter-ray-jets-attainment-with-a-degree-bound"></a>

$$
|u_i|=|v_i|\text{ on }\mathbb T,\qquad
       \sum_i\|v_i\|_2^2=1,\qquad
       H_i=t^k u_i v_i/a_i^2 .
\tag{31.2.5}
$$

 The $H_i$ define an extremizer in the $L^1(\sigma)$ closure of $\mathcal I$, normalized by $\int H\,d\sigma=\alpha$. The probability $\tau=|H|\sigma$ has densities $|v_i|^2dm$. In particular

<a id="equation-polynomial-extremizers-and-shorter-ray-jets-attainment-with-a-degree-bound-2"></a>

$$
\int H X\,d\sigma=\alpha\int X\,d\tau\quad(X\in A),\qquad
 \tau\perp(z,w)^l,\qquad d(\tau)\le h/\alpha .
\tag{31.2.6}
$$

 The last inequality assumes [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2), and $d$ is as there. The total moment assertion holds even if an individual density has degree $\ge l$.

For the proof use the isometry $H\mapsto y_i=t^{-k}H_i a_i^2$ into the sum of disk $H^1$ spaces with sum norm. Its closed range from the ideal closure is described just by the first $D$ jets belonging to the corresponding finite-dimensional image. Indeed any such jets have a polynomial lift. At order $D$ and above, independent tails $t^D a_i^2 A(\mathbb D)$ occur on the rays. For $z^k A$ use interpolation in the $q$ angles at degrees up to $q-1$, paid from $D$. For total order pay from $k+D=n\ge q-1$. The resulting polynomials multiplied by independent disk functions give algebra lifts as in [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays). Each $a_i^2 A(\mathbb D)$ is dense in $H^1$ by the bounded root ratios in [Proposition 31.2.1(i)](#part-stable-radial-estimates-from-angular-interpolation-a-single-circle-calculation) and polynomial density. This proves the range assertion.

Set

$$
U_i=t^{n-1}\bar a_i/a_i
$$

 on the circle. It extends to a rational disk algebra inner function, cancelling boundary zeros. Integration on the range is the functional

<a id="equation-polynomial-extremizers-and-shorter-ray-jets-attainment-with-a-degree-bound-3"></a>

$$
\sum_i[t^{l-1}] U_i y_i .
\tag{31.2.7}
$$

 Choose a normalized maximizing sequence from polynomials with positive integrals tending to $\alpha$, using polynomial approximation in the ideal. Factor each nonzero polynomial $y_i=u_i v_i$ into Hardy factors of equal boundary modulus, $v_i$ outer, by taking the analytic square root of the outer part and putting the inner factor in $u_i$. Here one can reflect the roots inside the disk and take the zero-free square root in the open disk. These factors need not yet be polynomials. Use two zeros for the zero input. Each vector of factors has Hardy norm one. Pass to limits of the coefficients below $D$ of both vectors, keeping only these coefficients to form polynomials $u_i,v_i$. Their product has the required jets and gives the value $\alpha$, since $l\le D$. Consequently

$$
1\le\sum_i\|u_i v_i\|_1
                \le\|u\|_2\|v\|_2\le1 .
$$

 Equality gives the moduli in [(31.2.5)](#equation-polynomial-extremizers-and-shorter-ray-jets-attainment-with-a-degree-bound) and forces convergence in Hardy norm of the original factors, since the retained coefficients already exhaust the norms. Local uniform convergence gives the zero-free assertion. This proves attainment and the degree bound. No minimality of $D$ is asserted.

For [(31.2.6)](#equation-polynomial-extremizers-and-shorter-ray-jets-attainment-with-a-degree-bound-2) differentiate the first-mean extremum on $H(1+\epsilon X)$ for real $\epsilon$ and use also $iX$, or apply the norming density in [(5.5.29)](dual-tests-and-two-coordinate-trace-costs.md#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2). Every product $HX$ for $X\in(z,w)^l$ has zero integral by approximation, because its total order is at least $n$. Finally apply [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) to $HJ$ by approximation.

<a id="part-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on-shorter-jets"></a>

#### (ii) Tests with the same parent on shorter jets

Assume now all of [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays). On each ray put

$$
V_i=t^{n-1}\overline{b_i}/a_i .
$$

 These are analytic columns of boundary norm one. By [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors), $V_i^{\mathsf T}\theta_i=U_i$ as analytic functions. For an algebra column $J$, [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) gives

<a id="equation-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on"></a>

$$
\alpha\int FJ\,d\tau
          =h\sum_i[t^{l-1}]V_i^{\mathsf T}u_i v_i J_i.
\tag{31.2.8}
$$

 If $FJ=1\bmod(z,w)^l$, then

<a id="equation-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on-2"></a>

$$
\boxed{\quad
         \alpha/h\le
         \left(\sum_i\|P_{<l}(J_i v_i)\|_2^2\right)^{1/2}.
            \quad}
\tag{31.2.9}
$$

 This follows by pairing the shortened output with the coefficient reversals of $P_{<l}(V_i u_i)$, whose summed squared norm is at most one. The roles of $u,v$ can be interchanged. In particular $\alpha\le h L_{p,l}$, where $L_{p,l}$ is [(31.1.7)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit) on the original $p$ nodes truncated below $l$ with congruence at $l$. The estimate uses only the truncated multiplier norm. An extension on all rays at that cost is unnecessary.

Taking $J=g/h$ and using $g_i=\theta_i\bmod t^n$ gives

<a id="equation-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on-3"></a>

$$
\sum_i \|P_{\ge l}v_i\|_2^2
   \le \sum_i\|P_{\ge l}(\theta_i v_i)\|_2^2
   \le 1-\alpha^2 .
\tag{31.2.10}
$$

 Indeed the full multipliers are isometries and truncation is contractive on truncated inputs. In particular as $\alpha\to1$ the new polynomial densities are close to shorter ones even with the one-coordinate ideal. This estimate controls the column output as well. The estimates are not based on continuity of outer factors in the law, which fails as in [Proposition 31.2.1](#proposition-stable-radial-estimates-from-angular-interpolation).

For $k=0$ one can use $u=v=a$ with positive constant normalization of the factors. Then [(31.2.9)](#equation-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on-2) gives the original norming inequality and [(31.2.10)](#equation-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on-3) its vanishing tail. At $k=n$ the integration functional is zero and normalization at a positive extremum no longer applies.

The shortening loses a factor $\alpha$ in testing a lower bound on the new cost. A near-unit value can occur on an arbitrarily short relative advance in $k$. One can ask whether the **shared angular jets** of $u_i v_i/a_i^2$ and the simultaneous small tails in [(31.2.10)](#equation-polynomial-extremizers-and-shorter-ray-jets-tests-with-the-same-parent-on-3) force a non-negligible advance on some near-norming probability.

<a id="proposition-common-divisor-tests-do-not-control-general-one-sided-distance"></a>

### Proposition 31.2.3. Common divisor tests do not control general one-sided distance

This answers the general-symbol question after [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), even using the extra tests in [Proposition 21.2.4](local-cells-and-extension-metrics.md#proposition-graphs-divided-differences-and-a-logarithmic-test) with arbitrary finite lists. The input is the construction of [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull), used here only for its derivative estimates and its discrepancy against origin measures. The obstruction concerns the extension of a proposed estimate to **all** one-sided symbols. It gives no lower bound for the inverse problem on gapped rows.

<a id="part-common-divisor-tests-do-not-control-statement"></a>

#### (i) Statement

Write $A=A(\mathbb D^2),\ A_1=A(\mathbb D)$, $X=C(\mathbb T_z,A_1(w))$. There are Laurent polynomials $R\in X$ with

<a id="equation-common-divisor-tests-do-not-control-general-statement"></a>

$$
\operatorname{dist}_X(R,A)\to\infty
\tag{31.2.11}
$$

 satisfying all of the following tests with a single finite constant $C$. Let $B$ be any finite Blaschke product, including constants. Take any finite list of disk algebra maps $\Gamma_i=(\phi_i,\psi_i)$ into the closed bidisk, with $|\phi_i|=1$ on the circle, satisfying $\Gamma_i-\Gamma_1\in B A_1^2$. Take $h_i\in A_1$ with $\sum_i|h_i|\le1,\ \sum_i h_i\in B A_1$. Then

<a id="equation-common-divisor-tests-do-not-control-general-statement-2"></a>

$$
\boxed{\quad
       \operatorname{dist}_{C(\mathbb T)}
       \left(\bar B\sum_i h_i R(\Gamma_i), A_1\right)\le C .
       \quad}
\tag{31.2.12}
$$

 This includes single disks, all jointly congruent graphs, and the corresponding differences with common divisor, up to normalization. Even the first coordinates can vary. Actual $R=G\wedge J$ for pairs satisfy [(31.2.12)](#equation-common-divisor-tests-do-not-control-general-statement-2) at any fixed gap and bounded frozen inverse cost by the proof of [Proposition 21.2.4(iii)](local-cells-and-extension-metrics.md#part-graphs-divided-differences-and-a-logarithmic-permitting-a-common-divisor): choose one disk inverse $U_1$, and on every other disk use $U_1+U_i(1-F_i U_1)$. Their wedges with the restricted $J$'s agree modulo $B$, and the remainders are bounded separately.

<a id="part-common-divisor-tests-do-not-control-input-and-checks"></a>

#### (ii) Input and checks

From [(4.3.15)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-result-and-scope), [(4.3.21)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-3)–[(4.3.26)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) take a polynomial column $A_0$ of variable finite length, $g=|A_0|^2$ and a smooth plurisubharmonic $\Psi$, with

<a id="equation-common-divisor-tests-do-not-control-general-input-and-checks"></a>

$$
\begin{aligned}
 &0\le\Psi\le1,\qquad \mathcal L g\le\mathcal L\Psi,\qquad
                       |\partial g|^2\le\mathcal L\Psi,\\
 &\int g\,dm_2\le1,\qquad \int g\,\rho\,dm_2\to\infty,
 \end{aligned}
\tag{31.2.13}
$$

 where $m_2$ is product Haar and $\rho\,dm_2$ represents zero. The inequalities on forms are in every complex direction. In particular the difference of the two probabilities annihilates $A$.

Here are the specific parts of that construction used in [(31.2.13)](#equation-common-divisor-tests-do-not-control-general-input-and-checks). Fix $0<p<q<1$. [Theorem 4.3.1(ii)](extremal-probabilities.md#part-fractional-means-separate-process-laws-from-one-measure-failing-every-subunit-power) gives $a-1\in zw A$ polynomial and a smooth polynomial origin law with $\int|a|^q<1$. In the one-variable calculation the cubic coefficient in [(4.3.5)](extremal-probabilities.md#equation-fractional-means-separate-process-laws-from-origin-one-measure-failing-every-subunit-power) is $(q^3-q)/6$, and on $(t^3,t^4)$ the powers $z^2w,zw^3$ are $t^{10},t^{15}$ while 5 is missing. Positive smoothing preserves the strict inequality with a sufficiently small positive floor. No interpolation or signed-hull conclusion of [Theorem 4.3.1](extremal-probabilities.md#theorem-fractional-means-separate-process-laws-from-origin-measures) is needed. In [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) use $n=\lfloor\eta^{-(p+q)/2}\rfloor$. The stopping calculation [(4.3.18)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables-3) costs $O(n\eta^q)=o(1)$, whereas the mean in [(4.3.21)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-3) is at least $3n\eta^p/4\to\infty$. The separation of powers used to clear the cutoffs is valid since both exponents in every nonconstant term of $a$ are positive. The strictly mixed frequencies in each density preserve the origin law after the same separation. In [(4.3.23)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-2) both coordinates are within $1/N_i$ of the circle on the complement of $E_i$, giving the lower derivative bound from the two diagonal powers. On $E_i$ the carrier and its analytic product are close in first derivatives, as the next powers can be increased after fixing $N_i$. These are exactly the two regions for [(4.3.25)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-4) and [(4.3.26)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5). The rescaling is by fixed constants only. The Haar bound follows by submeans for $\Psi-g$ since $g(0)=0$.

<a id="part-common-divisor-tests-do-not-control-two-uniform-disk-estimates"></a>

#### (iii) Two uniform disk estimates

For **any** disk algebra map $\Gamma$ to the closed bidisk put $Y=A_0\circ\Gamma,\ G=|Y|^2,\ U=\Psi\circ\Gamma$. Thus

$$
|Y'|^2=G_{t\bar t}\le U_{t\bar t},\qquad
                        |G_t|^2\le U_{t\bar t}.
$$

 There is $L\in A_1$ with $\|G-L\|_{\mathbb T}\le C_0$, and

<a id="equation-common-divisor-tests-do-not-control-general-two-uniform-disk-estimates"></a>

$$
\|P_+(Yq)\|_2\le C_0\|q\|_2
                   \qquad(q\in L^2\ominus H^2).
\tag{31.2.14}
$$

 Here $P_+$ keeps nonnegative frequencies. These bounds are independent of the length of the column, the power degrees and the disk.

For details, work first with radial dilations of the map. Use the Green measure $d\omega=(2/\pi)\log(1/|t|)\,dx\,dy$ for the complex second derivative and normalized circle means. For any analytic polynomial scalar or vector $v$,

$$
\int |v|^2 U_{t\bar t}d\omega\le e\|v\|_2^2,\qquad
       \int |v'|^2d\omega\le\|v\|_2^2
$$

 by differentiating $e^U|v|^2$ and $|v|^2$, then also for Hardy vectors by approximation and Fatou. For analytic scalar $b$ with zero constant coefficient, Green applied to $bG$ integrates $bG_{t\bar t}+b'G_{\bar t}$. For polynomial $b$, factor $b=rs$ in Hardy space with $s(0)=0$, $\|r\|_2\|s\|_2=\|b\|_1$ by splitting the outer factor. Cauchy–Schwarz in the last display bounds the integral by $C\|b\|_1$, as in [(4.3.10)](extremal-probabilities.md#equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step). This gives the distance assertion by Hahn–Banach: convolving any unit annihilating measure for $A_1$ with Fejér kernels gives just such zero-constant analytic polynomials in the bilinear pairing. Allow unit slack in choosing $L$.

For the second bound write $q=\bar s,\ s\in H^2,\ s(0)=0$, and pair $Y$ with $s v$ for an analytic vector $v$. Green now integrates the pairing of $Y'$ with $s'v+sv'$. The two estimates above and $|Y'|^2\le U_{t\bar t}$ give $C\|s\|_2\|v\|_2$ by Cauchy–Schwarz. Use polynomial tests first and pass to the limit. Both conclusions follow on the original disk by uniform convergence of its dilations (take the distance before choosing $L$).

<a id="part-common-divisor-tests-do-not-control-a-common-compressed-operator"></a>

#### (iv) A common compressed operator

Write $K_B=H^2\ominus BH^2$, and $T(a)=P_{K_B}M_a|_{K_B}$ for analytic symbols, also componentwise. These compressions multiply by invariance of $BH^2$, and are contractive on matrix functions. If $C_i=T(Y_i)$, where subscripts denote composition with $\Gamma_i$, then all $C_i$ are identical since $A_0$ is polynomial. Moreover

<a id="equation-common-divisor-tests-do-not-control-general-a-common-compressed-operator"></a>

$$
\|T(L_i)-C_i^* C_i\|\le C_0+C_0^2 .
\tag{31.2.15}
$$

 Indeed the compression of the Toeplitz form of $G_i$ is the Gram form of multiplication by $Y_i$ on $K_B$. Its difference from $C_i^*C_i$ is the Gram form of the tail in $BH^2$. For $x\in K_B$ this tail has norm $\|P_+(Y_i\bar B x)\|_2\le C_0\|x\|_2$ by [(31.2.14)](#equation-common-divisor-tests-do-not-control-general-two-uniform-disk-estimates), since $\bar B x$ has only strictly negative frequencies. The scalar distance accounts for the remaining $C_0$. In particular all $T(L_i)-T(L_1)$ have norm bounded by twice the right side, regardless of the size of $T(L_1)$.

One has

<a id="equation-common-divisor-tests-do-not-control-general-a-common-compressed-operator-2"></a>

$$
\left\|T\left(\sum_i h_i L_i\right)\right\|\le
                                      2(C_0+C_0^2).
\tag{31.2.16}
$$

 Discard zero weights. Write $h_i=r_i s_i$ with bounded analytic factors of equal boundary modulus, using disk inner-outer factorization, or first take disk algebra factors with $|r_i|^2$ a positive polynomial majorant of $|h_i|$ within $\epsilon$ and $s_i=h_i/r_i$. For the latter use an invertible outer polynomial and take $\epsilon\downarrow0$ for the fixed finite list. The row of the $r_i$ and column of the $s_i$ have limiting norm at most one. Put the block diagonal matrix of differences $T(L_i)-T(L_1)$ between the compressed row and column. The omitted term vanishes by $\sum_i h_i\in BA_1$. This verifies [(31.2.16)](#equation-common-divisor-tests-do-not-control-general-a-common-compressed-operator-2) without a factor for the number of maps.

For analytic $a\in A_1$ the distance of $\bar B a$ to $A_1$ is at most $\|T(a)\|$. In the polynomial annihilator test above use $b=rs,\ s(0)=0$, and pair $a r$ against $B\bar s$. The latter is orthogonal to $BH^2$, so only $T(a)P_{K_B}r$ contributes. Thus [(31.2.16)](#equation-common-divisor-tests-do-not-control-general-a-common-compressed-operator-2) and $\|L_i-G_i\|\le C_0$ prove [(31.2.12)](#equation-common-divisor-tests-do-not-control-general-statement-2) for $g$ itself.

<a id="part-common-divisor-tests-do-not-control-returning-to-the-one-sided-question"></a>

#### (v) Returning to the one-sided question

For each fixed $|z|=1$, use the first bound of [Proposition 31.2.3(iii)](#part-common-divisor-tests-do-not-control-two-uniform-disk-estimates) on $\Gamma(t)=(z,t)$. These approximations to $g(z,\cdot)$ persist with unit extra slack on neighborhoods in the first circle. Take a finite partition of unity there to get a uniformly close member of $X$, and approximate by a Laurent polynomial $R$ in $X$ within one by product Fejér means. Thus $\|R-g\|\le C_0+2$ on the full first circle times closed second disk. This preserves [(31.2.12)](#equation-common-divisor-tests-do-not-control-general-statement-2) by the absolute sum bound. It preserves divergence in [(31.2.11)](#equation-common-divisor-tests-do-not-control-general-statement) by [(31.2.13)](#equation-common-divisor-tests-do-not-control-general-input-and-checks) and the annihilator of variation at most two. This proves the claim.

Consequently common agreement of all the restricted analytic multipliers is a serious restriction on a test. The general cancellation in [Lemma 31.1.1](#lemma-finite-rotating-graphs-with-one-common-pole) need only hold after **summing** the weighted restrictions of each monomial. Under that weaker condition the compressed Gram forms in [(31.2.15)](#equation-common-divisor-tests-do-not-control-general-a-common-compressed-operator) need not agree. One possibility is to characterize the off-diagonal operator between the generated invariant subspace and its orthogonal complement in that case, keeping the further constraint supplied by actual gapped rows.

<a id="proposition-distance-tests-dominated-by-positive-graph-moment-laws"></a>

### Proposition 31.2.4. Distance tests dominated by positive graph moment laws (conditional)

Here there is an extra constraint for the actual symbols of [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation) at any row length. We give quantitative bounds, compare the examples in [Proposition 31.2.3](#proposition-common-divisor-tests-do-not-control-general-one-sided-distance), and allow the graph count to increase with the inverse cost.

<a id="part-distance-tests-dominated-by-positive-graph-a-weighted-distance-test"></a>

#### (i) A weighted distance test

Use $F,G,J,R=G\wedge J,d=\iota_F,K,X_j,A_j$ from [Proposition 21.2.3(i)](local-cells-and-extension-metrics.md#part-scalar-disk-distances-for-a-single-a-scalar-test-including-the-condition-at-higher-lengths) with $\delta\le|F|\le1$ on the whole closed bidisk. Put

$$
\mathcal V=A_2+d X_3,\qquad
       D=\operatorname{dist}_{X_2}(R,\mathcal V).
$$

 Let $\sigma$ be a covector measure on the distinguished torus annihilating $\mathcal V$ with variation at most one. Use the bilinear pairing. For any algebra column $Y$, scalar $1-FY=E$, we have

<a id="equation-distance-tests-dominated-by-positive-graph-moment-a-weighted-distance-test"></a>

$$
|\langle\sigma,R\rangle|
                 \le K\int |Y|d|\sigma|+D\int|E|d|\sigma| .
\tag{31.2.17}
$$

 Indeed $FY R=d(Y\wedge R)+Y\wedge(J-G)$, and only the term $-Y\wedge G$ contributes. In $E R$ subtract an arbitrarily close distance approximant to $R$, using $E\mathcal V\subset\mathcal V$. This argument also works for any chosen algebra inverse $J$, irrespective of its cost.

If $|\sigma|$ is dominated by a probability $\pi$ representing any point $x$ of the closed bidisk, take $Y=F(x)^*$. Then

<a id="equation-distance-tests-dominated-by-positive-graph-moment-a-weighted-distance-test-2"></a>

$$
\int|E|^2d\pi\le1-|F(x)|^2,\qquad
 |\langle\sigma,R\rangle|\le K+\sqrt{1-\delta^2}\,D .
\tag{31.2.18}
$$

 This uses $\int FYd\pi=|F(x)|^2$ and $|FY|\le|F(x)|$. It also applies to half the difference of two probabilities representing the same point in the scalar case, taking their average for $\pi$. General agreement of two sets of analytic moments need not give the moments of a point.

<a id="part-distance-tests-dominated-by-positive-graph-graph-moments"></a>

#### (ii) Graph moments

Write $s=S_z(m,\delta)$, and suppose $s\ge1$, the only case with possible unbounded costs. Fix

$$
S>s,\quad \gamma>1-\tfrac2\pi\arcsin(1/s),\quad
                           1\le p<\infty .
$$

 Let $\mathcal I$ be the ideal generated by $\prod_{i=1}^b(w-\psi_i(z))$ for disk algebra contractions, or its transpose. Allow repetitions. Take $\pi$ positive of mass one annihilating $\mathcal I$, and $|\sigma|\ll\pi$ with density of $L^{p'}(\pi)$ norm at most $L$, where $1/p+1/p'=1$. Then

<a id="equation-distance-tests-dominated-by-positive-graph-moment-graph-moments"></a>

$$
\boxed{\quad
 |\langle\sigma,R\rangle|\le
   C_{S,\gamma,p} [\log(2b)]^\gamma
          +L (1-S^{-2})^{1/p}D .
       \quad}
\tag{31.2.19}
$$

 Constants may include the length, gap and $K$. Indeed [(9.7.9)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers) gives $Q=(1-FY_0)/S\in\mathcal I$, with norm at most $(S+s)/(2S)<1$ and $\|Y_0\|\le C[\log(2b)]^\gamma$. Set $a=1/S$ and

$$
H(y)=\left(\frac{1-a^2}{1-ay}\right)^{2/p}.
$$

 Then $H(a)=1$, so $H(Q)=1-FY$ with $Y=Y_0(1-H(Q))/(1-SQ)$, using a removable quotient of uniformly bounded norm at the fixed parameters. The image $Q_*\pi$ represents zero for the disk algebra, by its analytic moments. The harmonic extension of $|H|^p$ from the unit circle majorizes the interior values and has mean at zero $1-a^2$, by the Poisson integral. Hence $\int |H(Q)|^p d\pi\le1-a^2$, proving [(31.2.19)](#equation-distance-tests-dominated-by-positive-graph-moment-graph-moments) by [(31.2.17)](#equation-distance-tests-dominated-by-positive-graph-moment-a-weighted-distance-test). The power $1/p$ is optimal for this scalar step: if an analytic disk algebra function $V$ has $V(a)=1$, apply the mean inequality to $V/H$ at $a$ with Poisson weight $(1-a^2)/|1-ay|^2$. It gives $\int|V|^pdm\ge1-a^2$.

In particular at $s=1$ and $D\to\infty$, even if $\log(2b)=O(D^P)$ for an arbitrary fixed finite $P>0$, the ratio $|\langle\sigma,R\rangle|/D$ tends to zero under any fixed density bound $L$ at any fixed exponent $p'>1$, including infinity. Take $\gamma<1/P$ first, then $S\downarrow1$ after passing to the upper limit. There is no such assertion here merely from a first norm bound. The small exceptional weight in [(5.1.3)](dual-tests-and-two-coordinate-trace-costs.md#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-3) is precisely an issue for this use of heavier norm tests.

<a id="part-distance-tests-dominated-by-positive-graph-the-obstruction-in-saturates-a-test-that-actual-rows-cannot"></a>

#### (iii) The obstruction in [Proposition 31.2.3](#proposition-common-divisor-tests-do-not-control-general-one-sided-distance) saturates a test that actual rows cannot saturate

There is a choice in [Proposition 31.2.3](#proposition-common-divisor-tests-do-not-control-general-one-sided-distance) with positive numbers $T\to\infty$ such that $0\le g\le T$,

$$
\int g\,dm_2\le1,\qquad
          \int g\rho\,dm_2=(1-o(1))T,\qquad
          \|R-g\|_{\mathbb T^2}=O(1).
$$

 In [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) take the cutoff approximations sufficiently accurate that the expectation of each squared initial cutoff is at least $1-O(n\eta^q)-o(1)$, uniformly over the finite list, by [(4.3.18)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables-3). The frequency selection retains these expectations, and the cutoffs stay in $[0,1]$. Thus one may take $T=n\eta^p$ divided by the fixed rescaling of [(4.3.26)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) and [Proposition 4.3.3(v)](extremal-probabilities.md#part-small-analytic-components-separate-the-signed-applying-the-signed-estimate) (here $p,q$ denote the exponents of [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull)). Test with $\sigma=(\rho-1)m_2/2$. Then

<a id="equation-distance-tests-dominated-by-positive-graph-moment-the-obstruction-in-saturates-a-test"></a>

$$
|\langle\sigma,R\rangle|=(1-o(1))T/2,\qquad
            \operatorname{dist}(R,A)=(1+o(1))T/2.
\tag{31.2.20}
$$

 For the upper bound subtract the constant $T/2$. Both laws represent zero. Thus [(31.2.18)](#equation-distance-tests-dominated-by-positive-graph-moment-a-weighted-distance-test-2) excludes these symbols from the actual pair class at any fixed gap, even up to adding algebra functions and errors of order $o(T)$. This is a distinct exclusion from the disk restriction that detects [Proposition 21.2.4](local-cells-and-extension-metrics.md#proposition-graphs-divided-differences-and-a-logarithmic-test).

For general $R$ and $D>0$ a norming covector measure exists by Hahn–Banach. The bounds above put restrictions on its variation. They do not decompose general annihilators into the dominated ones with the constants that would be needed. One possibility is to quantify how much common mass with a graph law remains possible, without a density bound on the entire variation.

<a id="proposition-label-dependent-graph-tests-and-overlap-of-laws"></a>

### Proposition 31.2.5. Label-dependent graph tests and overlap of laws

Fix any finite row length. We prove necessary restrictions for small mixed correlation. They allow different lists of graphs for different outcomes of a measurement on the two disk columns, without paying for the number of outcomes. We also give the scalar overlap curve and the cost of its use on growing families. We do not get the strict lower bound at the square-root scale.

<a id="part-label-dependent-graph-tests-and-overlap-simultaneous-testing"></a>

#### (i) Simultaneous testing

Use $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ throughout the closed bidisk, fixed length $m$, and any probability $\nu$ there. Denote [(5.4.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) by $\mathcal T$, with the same formula allowed on the boundary. Fix

$$
s=S_z(m,\delta)\ge1,\quad S>s,\quad
  a=1/S,\quad q=(S+s)/(2S),\quad
  \gamma>\gamma_0=1-(2/\pi)\arcsin(1/s).
$$

 The case $s<1$ already has uniform inversion. Set $L_B=[\log(2B)]^\gamma$, $B\ge1$. Constants can depend on $m,\delta,S,\gamma$. Take a finite list of labels $\ell$. At each one choose at most $B$ disk algebra graphs $w=\psi(z)$ with $\|\psi\|\le1$, including repetitions, or a list with the coordinates interchanged. Write $\mathcal I_\ell$ for the ideal of multiples of the corresponding full product of $w-\psi(z)$ or its transpose. We use nonempty lists.

By [(9.7.9)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers) there are $Q_\ell=(1-FG_\ell)/S\in\mathcal I_\ell$ with $\|G_\ell\|\le C L_B,\ \|Q_\ell\|\le q<1$. Take any contraction $x=U(b(z)\otimes c(w))$ where the columns are disk algebra contractions and $U$ is a constant contraction into a finite orthogonal sum $\bigoplus_\ell E_\ell$. Allow $y$ to be **any** bidisk algebra column contraction in that sum. For analytic $f_\ell$ on the disk with $\max_{|v|\le q}|f_\ell'(v)|\le1$,

<a id="equation-label-dependent-graph-tests-and-overlap-of-simultaneous-testing"></a>

$$
\left|\int\sum_\ell x_\ell^* y_\ell
             [f_\ell(Q_\ell)-f_\ell(a)]\,d\nu\right|
                       \le C L_B\mathcal T.
\tag{31.2.21}
$$

 In fact write the bracket as $F G_\ell r_\ell$ by a removable divided difference, $\|r_\ell\|\le 1/S$. The test matrix acts on $v$ by

$$
\sum_\ell G_\ell r_\ell y_\ell^{\mathsf T}
                                        (\overline U v)_\ell .
$$

 Its operator norm is at most $C L_B$ by Cauchy–Schwarz over the labels, since $\sum |y_\ell|^2\le1$. This uses the actual bilinear transpose and constant conjugate of $U$. With $c$ constant one can replace $\mathcal T$ by $T_z$ of [Proposition 5.2.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-the-exact-one-coordinate-test-on-a-family-of-templates). With $x$ constant use simply $\sup_{\|J\|\le1}|\int FJ\,d\nu|$. The same reasoning works for a single allowed conjugate word in [Proposition 5.4.5](dual-tests-and-two-coordinate-trace-costs.md#proposition-one-family-of-interior-laws-for-ordered-words-of-every) and the corresponding supremum, since the constant contraction can be included in the test matrix.

<a id="part-label-dependent-graph-tests-and-overlap-positive-consequences"></a>

#### (ii) Positive consequences

Put $d_\ell=|x_\ell|^2,\ m_\ell=\int d_\ell\,d\nu$, so $\sum m_\ell\le1$. This allows $d_\ell=(b\otimes c)^*P_\ell(b\otimes c)$ for arbitrary positive matrices with $\sum P_\ell\le I$, by stacking their square roots. Write $P_v(\xi)=(1-|v|^2)/|\xi-v|^2$ on the unit circle with normalized Haar. Then

<a id="equation-label-dependent-graph-tests-and-overlap-of-positive-consequences"></a>

$$
\sum_\ell\sup_{\xi\in\mathbb T}
  \left|\int P_{Q_\ell}(\xi)d_\ell\,d\nu-m_\ell P_a(\xi)\right|
                                      \le C L_B\mathcal T .
\tag{31.2.22}
$$

 Indeed use $y=x$ and the real parts of $\pm(\xi+v)/(\xi-v)$ in [(31.2.21)](#equation-label-dependent-graph-tests-and-overlap-of-simultaneous-testing), choosing maximizing points and signs separately and rescaling by $2/(1-q)^2$. The bound holds even inside each integral with an additional analytic contraction weight in the following sense. For each scalar analytic $h_\ell\in A,\ \|h_\ell\|\le1$, use $y_\ell=x_\ell h_\ell$ in [(31.2.21)](#equation-label-dependent-graph-tests-and-overlap-of-simultaneous-testing) and keep the **analytic** kernels before taking real parts. This latter form does not allow a freely chosen nonanalytic weight.

A hit of a graph is the event $|(w-\psi(z))/(1-\overline{\psi(z)}w)|\le r<1$ for an interior value of the center, or equality $w=\psi(z)$ if the center has modulus one, with the transposed convention when appropriate. Let $A_\ell$ mean at least one hit on its list. Repeat each graph $N$ times, $N\ge1$, in making the transfers. On $A_\ell$, $|Q_\ell|\le q r^N$ by division by a disk Blaschke factor $N$ times with the other coordinate fixed, or by vanishing at a boundary center. Apply [(31.2.22)](#equation-label-dependent-graph-tests-and-overlap-of-positive-consequences) at $\xi=-1$ and retain only the positive contribution on the events. This gives

<a id="equation-label-dependent-graph-tests-and-overlap-of-positive-consequences-2"></a>

$$
\boxed{\ \frac{1-q r^N}{1+q r^N}\sum_\ell\int_{A_\ell}d_\ell\,d\nu
    \le\frac{S-1}{S+1}\sum_\ell m_\ell+C L_{NB}\mathcal T .\ }
\tag{31.2.23}
$$

 Along a sequence with $L_B\mathcal T\to0$, for any fixed $r<1$ the upper limit of the excess of the weighted hit mass over $(s-1)/(s+1)$ times total label mass is nonpositive. First take the upper limit with $S,N$ fixed, then $N\to\infty$, then $S\downarrow s$. At $s=1$ the assertion holds for any $\log(2B)=O(\mathcal T^{-P})$, fixed $0<P<\infty$, by taking $\gamma<1/P$.

<a id="part-label-dependent-graph-tests-and-overlap-the-overlap-curve"></a>

#### (iii) The overlap curve

For each $\ell$ let $\pi_\ell$ be a probability annihilating $\mathcal I_\ell$. For positive measures use $\wedge$ for the measure with the smaller density against a common dominating measure. For arbitrary numbers $t_\ell\ge0$,

<a id="equation-label-dependent-graph-tests-and-overlap-of-the-overlap-curve"></a>

$$
\sum_\ell\|(d_\ell\nu)\wedge(t_\ell\pi_\ell)\|
    \le\sum_\ell\int_{\mathbb T}\min(m_\ell P_a,t_\ell)\,dm
                                      + C L_B\mathcal T .
\tag{31.2.24}
$$

 Indeed the Markov kernel sending a point to $P_{Q_\ell}\,dm$ sends $\pi_\ell$ to Haar since all the positive powers of $Q_\ell$ integrate to zero. It sends the common part to a measure of the same mass dominated by the two images. Now use [(31.2.22)](#equation-label-dependent-graph-tests-and-overlap-of-positive-consequences). The scalar choice $t_\ell=m_\ell$ uses

$$
\int \min(P_a,1)\,dm=\tfrac2\pi\arccos a.
$$

 To check this, $P_a>1$ on the arc $|\arg\xi|<\arccos a$, of Haar measure $\arccos(a)/\pi$, and its Poisson measure from $a$ is $1-\arccos(a)/\pi$ by the tangent half-angle substitution. In the limit $S\downarrow s$ the overlap coefficient is exactly $\gamma_0$. In particular for a scalar label, these restrictions hold on an original torus norming probability with $\mathcal T$ replaced by $1/C_F$, by [Proposition 31.2.5(i)](#part-label-dependent-graph-tests-and-overlap-simultaneous-testing). They hold also with $K/D$ for the variation of a norming annihilator in [Proposition 31.2.4](#proposition-distance-tests-dominated-by-positive-graph-moment-laws) when $D>0$. Indeed [(31.2.17)](#equation-distance-tests-dominated-by-positive-graph-moment-a-weighted-distance-test) with $Y=\epsilon e^{i\theta}J$, differentiation at $\epsilon=0+$ and choice of phase give

$$
\left|\int FJ\,d|\sigma|\right|
                        \le(K/D)\int|J|\,d|\sigma| .
$$

<a id="part-label-dependent-graph-tests-and-overlap-limitation"></a>

#### (iv) Limitation

A column splitting its squared norm equally over $k$ disjoint groups contributes at most $1/k$ from the group matching an observed radius. Thus even perfect predictions by those groups in [(31.2.23)](#equation-label-dependent-graph-tests-and-overlap-of-positive-consequences-2) may give less than the square-root scale. The off-diagonal estimate [(31.2.21)](#equation-label-dependent-graph-tests-and-overlap-of-simultaneous-testing) permits a joint analytic $y$ to put its full length on a single group at a time. One can ask whether that extra freedom yields strict improvement on [Proposition 5.2.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-the-exact-one-coordinate-test-on-a-family-of-templates) or [Proposition 5.2.3](dual-tests-and-two-coordinate-trace-costs.md#proposition-four-columns-for-the-two-coordinate-mixed-test) scores when the angular marginals are Haar. Positivity of the Poisson kernel alone does not make this step.

<a id="section-interval-partitions-and-rectangular-jets"></a>

## 31.3. Interval partitions and rectangular jets

A long interval with a large cost can be split into subintervals while retaining lower tests for the same row. For rectangles one can choose the coordinate of the split. A common mixed Fourier field expresses the rectangular costs as distances to bands of allowed frequencies.

<a id="theorem-splitting-a-hard-interval-into-two-on-the-same-parent"></a>

### Theorem 31.3.1. Splitting a hard interval into two on the same parent

We obtain simultaneous lower bounds on **both** children of a selected split and can repeat the selection on each child. The same torus law controls all descendants by absolute continuity. The argument combines the minimization in [Proposition 4.5.1(ii)](extremal-probabilities.md#part-positive-tilts-with-relative-cost-and-a-positive-law-with-an-analytic-representative) with the shifted positive tests in [Proposition 5.5.8](dual-tests-and-two-coordinate-trace-costs.md#proposition-norming-a-moving-inner-target-and-recovering-its-cost)–[Proposition 5.5.10](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-positive-dual-and-the-maximum-law-for-delayed-division). It gives a consequence for free jets despite the example in [Proposition 5.5.11](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-hidden-high-power-breaks-the-free-jet-maximum-under).

<a id="part-splitting-a-hard-interval-into-two-a-relative-inequality-on-intervals"></a>

#### (i) A relative inequality on intervals

Use the bidisk algebra $A$ with the usual whole closed bidisk bounds $\delta\le |F|\le1$ for a row of fixed length $m$. Write $M=C_F,\ s=S_z(m,\delta)$. Let $0\le a<b\le\infty$ be integer endpoints with the infinity convention of [Proposition 5.5.10](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-positive-dual-and-the-maximum-law-for-delayed-division), and write

$$
N_{a,b}=\inf_{z^a=FJ+z^b U}\|J\|_\infty .
$$

 For finite $b$ there is no bound on $U$. Omit the second term entirely when $b=\infty$.

Say a probability $\mu$ on the torus passes the following test with $h>0,\ \kappa\ge1$:

<a id="equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals"></a>

$$
\left|\int Y\,d\mu\right|\le h\int (|J|+\kappa |U|)\,d\mu
         \qquad(z^a Y=FJ+z^b U),
\tag{31.3.1}
$$

 for all algebra inputs. In particular $d(\mu)\le h$ in [Proposition 5.5.8](dual-tests-and-two-coordinate-trace-costs.md#proposition-norming-a-moving-inner-target-and-recovering-its-cost) by $J=z^a V,\ U=0$. The right endpoint gives $\alpha_1^\mu(b-a)\le\kappa h$ for $b<\infty$, where

$$
\alpha_p^\mu(l)=\sup_{H\in z^l A,\ \|H\|_{p,\mu}\le1}
                                   \left|\int H\,d\mu\right|.
$$

 Every exact norming law of [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) passes [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) at $[0,\infty]$ with $h=M^{-1}$, for any $\kappa$. Conversely

<a id="equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals-2"></a>

$$
N_{a,b}\ \ge\ \frac{h^{-1}-\kappa}{1+\kappa}.
\tag{31.3.2}
$$

 Use $Y=1$ and $|U|\le1+|J|$ on the torus.

**Split.** There are $L>1,\ \kappa\ge1,\ h_*>0$, depending only on $m,\delta$, such that whenever [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) holds with $h\le h_*$, there is a **single** $a<c<b$ and probabilities $\mu_-,\mu_+\ll\mu$ passing [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) at $[a,c]$, $[c,b]$, respectively, with $Lh,\kappa$. If $s\le1$ we can prescribe **any** $L>1$, allowing the other constants to depend on it.

<a id="part-splitting-a-hard-interval-into-two-a-change-of-probability-with-a-prescribed-ideal"></a>

#### (ii) A change of probability with a prescribed ideal

For $Z\in A,\ l\ge0,\ 0<\beta<1$, assume some $T_0\in z^l A$ satisfies

<a id="equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a"></a>

$$
\Re\int ZT_0\,d\mu>\beta\int |T_0|\,d\mu .
\tag{31.3.3}
$$

 Minimize on $X_l=\overline{z^l A}^{L^2(\mu)}$ the real functional

$$
\tfrac12\int|T|^2\,d\mu+\beta\int |T|\,d\mu
                                     -\Re\int ZT\,d\mu .
$$

 It is continuous and coercive, and the midpoint inequality makes every minimizing sequence Cauchy. The unique minimizer $T$ is nonzero by testing small positive multiples of $T_0$. For any $V\in A$, vary along $(1+tV)T$, with real $t$, then replace $V$ by $iV$. The absolute value term differentiates even on $T=0$ along these variations. We obtain

<a id="equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a-2"></a>

$$
W=|T|^2+\beta|T|,\quad \int VW\,d\mu=\int VZT\,d\mu,\quad
                 d\tau=\frac{W\,d\mu}{\int W\,d\mu} .
\tag{31.3.4}
$$

 In particular $\beta|T|\le W$. We will use the moment formula for the numerator and this inequality for all absolute values in the denominator. The prescribed ideal is essential to the right child.

<a id="part-splitting-a-hard-interval-into-two-the-two-children"></a>

#### (iii) The two children

Write $n=c-a$. Use a cut

<a id="equation-splitting-a-hard-interval-into-two-on-the-two-children"></a>

$$
e\in z^n A,\quad z^n(1-e)=FG,\quad
                 \|e\|\le B,\quad \|G\|\le K,\quad B,K\ge1 .
\tag{31.3.5}
$$

 Uniform choices for every $n\ge1$ are given by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at a bounded ratio, or by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at $n,2n$. At $s\le1$ use [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) to impose in addition $\operatorname{dist}(e,[0,1])\le\eta$ for any fixed $\eta>0$, with bounds depending on $\eta$.

For the left child take $l=0,\ Z=1-e$ in [(31.3.4)](#equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a-2). If $z^aY=FJ+z^c U$, then

$$
z^a(1-e)Y=F\big((1-e)J+z^a G U\big).
$$

 Multiply by $T$ and use the parent test with zero second input. This is legitimate by approximating $T$ in second norm by algebra functions, with the other inputs fixed. It gives

<a id="equation-splitting-a-hard-interval-into-two-on-the-two-children-2"></a>

$$
\left|\int Y\,d\tau\right|\le
          (h/\beta)\int (|1-e|\,|J|+K|U|)\,d\tau.
\tag{31.3.6}
$$

 For the right child take $l=n,\ Z=1$. Multiply $z^cY=FJ+z^b U$ by $T/z^n$ using approximants from $z^n A$ before division. Thus

<a id="equation-splitting-a-hard-interval-into-two-on-the-two-children-3"></a>

$$
\left|\int Y\,d\tau\right|\le
                  (h/\beta)\int (|J|+\kappa|U|)\,d\tau.
\tag{31.3.7}
$$

 Indeed the left output in the old test is $TY$ and the multiplying factor has modulus $|T|$ on the torus. Take $\kappa\ge K$ and $L\ge\max(1,\|1-e\|)/\beta$. It remains to ensure [(31.3.3)](#equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a) in both uses.

<a id="part-splitting-a-hard-interval-into-two-locating-an-interior-split"></a>

#### (iv) Locating an interior split

For $p=1,2$, if $z^j=FX+z^{j+1}D$, then

<a id="equation-splitting-a-hard-interval-into-two-on-locating-an-interior-split"></a>

$$
\alpha_p^\mu(j)\le h\|X\|+\|D\|\alpha_p^\mu(j+1).
\tag{31.3.8}
$$

 Use $d(\mu)\le h$ on multiplying by $H/z^j$ for the test at $j$. The bounds $\|X\|\le K_1,\ \|D\|\le B_1$, with $B_1\ge1$, can be uniform for all $j\ge0$, and $B_1$ can be $1+\eta$ at $s\le1$, by [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts) (or direct inversion for $s<1$). At the infinite right endpoint, for sufficiently large finite $j$ depending on $F$, $\alpha_1^\mu(j)\le h K_2$ with $K_2$ uniform. Indeed $z^j$ has a lift at cost $K_2$ by [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). At a finite right endpoint we have the previous bound $\kappa h$ at $b-a$.

Unconditionally, take $r=1/(2B)$, $n$ the first integer with $\alpha_1^\mu(n)\le r$. It is positive and finite when $h_*$ is small. By [(31.3.8)](#equation-splitting-a-hard-interval-into-two-on-locating-an-interior-split), $\alpha_1^\mu(n)>r/(2B_1)$ after decreasing $h_*$, and thus $n<b-a$ also for finite $b$. Take $\beta=r/(4B_1)$. For the right child [(31.3.3)](#equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a) holds by definition, with a phase change if necessary. For the left take $T_0=1$ since $|\int e\,d\mu|\le Br=1/2$. We can take $L=(1+B)/\beta,\ \kappa=K$.

At $s\le1$, fix $L>1$ and choose $\beta<1$ sufficiently close to 1, then $0<\eta<1/100$ sufficiently small that $1+\eta\le L\beta$ and $2\eta<(1-\beta)/10$. Take the near-interval cuts, $B=B_1=1+\eta,\ \kappa=K$. Use the first $n$ with $\alpha_2^\mu(n)\le1/2$. As before, $2/5<\alpha_2^\mu(n)\le1/2,\ 0<n<b-a$ for small enough $h_*$. Now

$$
\left|\int e\,d\mu\right|\le (1+\eta)/2,\qquad
            \|e\|_{2,\mu}\ge\alpha_2^\mu(n)-hK .
$$

 For the second bound use $|\int (1-e)H\,d\mu|\le hK\int |H|\,d\mu$ for $H\in z^n A$, by [(31.3.5)](#equation-splitting-a-hard-interval-into-two-on-the-two-children), then Cauchy–Schwarz. Thus $\int|1-e|\,d\mu>1/10,\ \int|e|\,d\mu>1/10$, using $|e|\le1+\eta$ and $h_*K<1/100$. For both functions $f$ we have $\Re f\ge |f|-2\eta$. This proves [(31.3.3)](#equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a) with $T_0=1$ for the left child and $T_0=e$ for the right child. All choices of constants precede the row, probability and endpoints.

<a id="part-splitting-a-hard-interval-into-two-growing-lists-on-one-row"></a>

#### (v) Growing lists on one row

Start at any norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects). For every integer $d\ge1$ with $L^{d-1}\le h_* M$ the preceding construction gives a partition

<a id="equation-splitting-a-hard-interval-into-two-on-growing-lists-on-one-row"></a>

$$
0=a_0<a_1<\cdots<a_q=\infty,\qquad q=2^d,
\tag{31.3.9}
$$

 and $q$ probabilities absolutely continuous with respect to the original law. On each interval they satisfy [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) with $h=L^d/M$ and one fixed $\kappa$. In particular unconditionally we can take a positive power of $M$ many intervals, each with $N_{a_i,a_{i+1}}\gtrsim\sqrt M$, by taking $d=\lfloor\frac12\log_L M\rfloor$ for large $M$.

If $s\le1$, for **every** $P>0,\ 0<\epsilon<1$ and sufficiently large $M$ we can take $q\ge M^P$ with

<a id="equation-splitting-a-hard-interval-into-two-on-growing-lists-on-one-row-2"></a>

$$
h\le M^{-1+\epsilon/2},\qquad
              \min_{0\le i<q} N_{a_i,a_{i+1}}\ge M^{1-\epsilon}.
\tag{31.3.10}
$$

 Choose $L>1$ with $P\log_2 L<\epsilon/2$, take $d=\lceil P\log_2 M\rceil$, then use [(31.3.2)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals-2). The fixed $\kappa$ depends on $P,\epsilon,m,\delta$, never on the depth. By [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts) at $s=1$, on **every** finite interval in this partition the quantity $\log(1+a_{i+1}/(1+a_i))$ exceeds $M^A$ for all sufficiently large $M$, for each fixed $A>0$. Choose $0<\gamma<(1-\epsilon)/A$ in [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results).

As a check, any fixed $F$ has $z^N$ cheaply liftable for all large $N$, so the depth restriction really matters. Also [Proposition 5.5.11](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-hidden-high-power-breaks-the-free-jet-maximum-under) allows a preassigned split to have bounded right cost and a large drop for the free left cost. Our split is selected using the parent test, with the residual coefficient $\kappa h$ retained at every step. No asymptotic maximum rule at arbitrary free splits was used.

The new laws need not be supported on disjoint sets, nor need their weighted sum recover the original law. An open question is whether many disjoint intervals at these costs can coexist on a single parent with a fixed pointwise gap. A related question concerns joint analytic separation of the interval laws by products of ancestor cuts, keeping the accumulated error at their actual value of $h$.

<a id="proposition-simultaneous-analytic-interpolation-on-growing-interval-partitions"></a>

### Proposition 31.3.2. Simultaneous analytic interpolation on growing interval partitions (conditional)

We bound two of the aggregate errors left in [(5.5.48)](dual-tests-and-two-coordinate-trace-costs.md#equation-a-maximum-formula-for-cuts-on-the-positive-tests-for-cells-and-the-2). The losses depend on tree depth and the absolute sums at **one** cut. We use [Theorem 31.3.1](#theorem-splitting-a-hard-interval-into-two-on-the-same-parent) to realize all the coordinates with large lifting cost on one parent and give a relative moment estimate on every coordinate. These results apply also to matrices of arbitrary size.

<a id="part-simultaneous-analytic-interpolation-on-growing-interval-an-ordered-partition"></a>

#### (i) An ordered partition

Use the bidisk algebra, row and norms of [Theorem 31.3.1](#theorem-splitting-a-hard-interval-into-two-on-the-same-parent). For an algebra matrix $Y$ with $r$ rows, let $L(Y)$ be the infimum norm of a lift through $F$ acting on the first factor of $\mathbb C^m\otimes\mathbb C^r$, with operator norms for the lift and the output. In particular $L(1)=M,\ L(Y)\le M\|Y\|$. For conformable products

$$
L(XY)\le\min(L(X)\|Y\|,\|X\|L(Y)).
$$

 The second inequality acts by $I_m\otimes X$ after the lift. Use slack in all infima.

Let $0=a_0<a_1<\cdots<a_q=\infty,\ q=2^d,\ d\ge1$. At every interior boundary use

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-an-ordered-partition"></a>

$$
e_j\in z^{a_j}A,\qquad z^{a_j}(1-e_j)=FG_j,\qquad
 \|G_j\|\le K,\quad |e_j|+|1-e_j|\le D,\qquad K,D\ge1.
\tag{31.3.11}
$$

 Uniform fixed constants are available by [Theorem 31.3.1(iii)](#part-splitting-a-hard-interval-into-two-the-two-children). At $s=S_z\le1$ take any fixed $D>1$, with the corresponding $K$, by [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from). The cuts here are at the **absolute** boundary exponents. They need not be the cuts used in selecting the partition.

On the half-open index range $[i,b)$ split at the midpoint $j$ and combine the left and right values by

$$
(1-e_j)\Phi_l+e_j\Phi_r .
$$

 Use $U_i$ at leaf $i$. The root map has the form

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-an-ordered-partition-2"></a>

$$
\Phi(U)=\sum_{i<q}p_iU_i,\qquad
          \sum_i p_i=1,\qquad\sum_i|p_i|\le D^d.
\tag{31.3.12}
$$

 The last two assertions follow by induction. The product $p_i$ of the branch factors contains $e_i$ for $i>0$ and $1-e_{i+1}$ for $i+1<q$. Indeed the left boundary changes only on entering a right child, and the right boundary only on entering a left child. In particular $p_i\in z^{a_i}A$. Removing any branch factor leaves a product of norm at most $D^{d-1}$.

<a id="part-simultaneous-analytic-interpolation-on-growing-interval-lifting-errors-for-the-entire-list"></a>

#### (ii) Lifting errors for the entire list

For matrix lists with entries of norm at most one,

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list"></a>

$$
\begin{aligned}
 L(\Phi(U)\Phi(V)-\Phi(UV))&\le 4 K d D^{2d},\\
 L\left(\Phi(U)-\sum_i p_i^2 U_i\right)&\le 2 K d D^{2d},\\
 L\big(p_i(\Phi(U)-U_i)\big)&\le 4 K d D^{2d} \quad(i<q).
 \end{aligned}
\tag{31.3.13}
$$

 Here $UV$ is pointwise multiplication of the lists. At a cut $e=e_j$, $L(e(1-e))\le KD$ by [(31.3.11)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-an-ordered-partition). For the first claim the two child errors are combined as in [(31.3.12)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-an-ordered-partition-2), with additional term

$$
-e(1-e)(\Phi_l(U)-\Phi_r(U))(\Phi_l(V)-\Phi_r(V)).
$$

 At height $t$ the lifting bound therefore satisfies the recursion with coefficient $D$ and additive term $4KD^{2t-1}$. For the second claim the two child errors now have coefficients $(1-e)^2,e^2$ with absolute sum at most $D^2$. The additional term is $e(1-e)(\Phi_l(U)+\Phi_r(U))$ of cost at most $2KD^t$. These two recursions starting at zero imply the displayed bounds. Combining child lifts pointwise before estimating their norm is valid for either pair of coefficients. The last line follows from the first with one list the coordinate indicator.

It follows that

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list-2"></a>

$$
\begin{aligned}
 L(\Phi(U))&\le D^d \max_i L(p_i U_i)+2 KdD^{2d},\\
 \max_i L(p_i U_i)&\le D^d L(\Phi(U))+4 KdD^{2d}.
 \end{aligned}
\tag{31.3.14}
$$

 Lift the products $p_i U_i$, multiply again by $p_i$, and add for the first bound. The other direction follows by the last line of [(31.3.13)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list). In contrast with summing the individual costs in [(5.5.48)](dual-tests-and-two-coordinate-trace-costs.md#equation-a-maximum-formula-for-cuts-on-the-positive-tests-for-cells-and-the-2), these estimates need no separate factor $q$.

For each leaf use $N_i=N_{a_i,a_{i+1}}$ of [Theorem 31.3.1](#theorem-splitting-a-hard-interval-into-two-on-the-same-parent). The following inequalities compare the unrestricted interval costs with the actual targets $p_i$:

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list-3"></a>

$$
N_i\le L(p_i)+KdD^{d-1},\qquad
        L(p_i)\le D^d N_i+K D^{d-1}(1+N_i).
\tag{31.3.15}
$$

 For the first, telescope $1-p_i$ along the path, with multipliers given by the preceding factors. After multiplication by $z^{a_i}$, each right-branch discrepancy $1-e_j$ has lift $z^{a_i-a_j}G_j$, and every left-branch discrepancy $e_j$ is in $z^{a_{i+1}}A$. At the last leaf all branches go right. Add a lift of $z^{a_i}p_i$. For the second, start with $z^{a_i}=FJ+z^{a_{i+1}}U$. The first term after multiplication by $p_i/z^{a_i}$ has cost at most $D^d\|J\|$. At a finite upper boundary the remaining term has lift

$$
\frac{p_i}{z^{a_i}(1-e_{i+1})}G_{i+1}U.
$$

 The notation means to remove the actual branch factor and then divide by $z^{a_i}$, permitted by the lower-boundary factor if $i>0$. Its norm is at most $D^{d-1}K(1+\|J\|)$ on the torus. This also covers a cut identically zero. At the last leaf this term is absent. Infimize to finish. In particular no division by a power is applied to an arbitrary column.

<a id="part-simultaneous-analytic-interpolation-on-growing-interval-relative-interpolation-and-exact-moments"></a>

#### (iii) Relative interpolation and exact moments

Suppose probabilities $\mu_i$ satisfy [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) on their individual intervals with common $h,\kappa$. Put $C_0=\max(K,\kappa D)$. For every scalar $Y\in A$,

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments"></a>

$$
\left|\int(e_j-{\bf1}_{j\le i})Y\,d\mu_i\right|
                       \le C_0 h\int |Y|\,d\mu_i.
\tag{31.3.16}
$$

 For $j\le i$, use the right-branch lift in [(31.3.15)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list-3). For $j>i$, use the second input $z^{a_i-a_{i+1}}e_jY$, analytic with modulus at most $D|Y|$. On tracing the path to leaf $i$, subtract the value on the correct child from the value at each node. The difference is the wrong branch coefficient times the signed difference of the two child maps. The sum telescopes **without** preceding factors. Thus for all input lists bounded by one,

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments-2"></a>

$$
\left\|\int(\Phi(U)-U_i)Y\,d\mu_i\right\|
   \le \rho\int |Y|\,d\mu_i,\qquad
           \rho=2C_0 h d D^{d-1}.
\tag{31.3.17}
$$

 For matrices use scalar pairings against constant unit vectors on both sides at each step.

On numerical lists take $\mathcal T U=(\int\Phi(U)\,d\mu_i)_i$. In the maximum norm $\|\mathcal T-I\|\le\rho$. If $\rho<1$, $\Psi=\Phi\mathcal T^{-1}$ on these lists has

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments-3"></a>

$$
\int\Psi(U)\,d\mu_i=U_i,\qquad
 \|\Psi(U)\|\le\frac{D^d}{1-\rho}\max_i\|U_i\|.
\tag{31.3.18}
$$

 The inverse matrix of scalar moments does not depend on the numerical input or output dimensions. As a check, any complex scalars $c_i$ satisfy

$$
\left\|\sum_i c_i\mu_i\right\|_{A^*}
                     \ge (1-\rho)D^{-d}\sum_i|c_i|.
$$

 This follows by interpolating the conjugate phases. A different check on actual mass uses $\int|p_i|\,d\mu_i\ge1-\rho$. The sets $\{|p_i|\ge1/2\}$ have overlap at most $2D^d$ and individual $\mu_i$-mass at least $(1/2-\rho)D^{-d}$. No assertion of pairwise disjoint supports is needed.

<a id="part-simultaneous-analytic-interpolation-on-growing-interval-polynomially-many-labels-at-arbitrary-fixed-exponents"></a>

#### (iv) Polynomially many labels at arbitrary fixed exponents

Assume $s\le1$. For every fixed $P>0,\ 0<\epsilon<1$, on **each** row of sufficiently large cost $M$, we can take $d=\lceil P\log_2 M\rceil$ in all these conclusions with

<a id="equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-polynomially-many-labels-at-arbitrary-fixed"></a>

$$
\begin{gathered}
    \min_i\{N_i,L(p_i)\}\ge M^{1-\epsilon},\quad
    D^d/(1-\rho)\le M^\epsilon,\quad \rho\le M^{-1+\epsilon},\\
                           4KdD^{2d}\le M^\epsilon.
 \end{gathered}
\tag{31.3.19}
$$

 Use [(31.3.10)](#equation-splitting-a-hard-interval-into-two-on-growing-lists-on-one-row-2) at tolerance $\epsilon/4$, so $h\le M^{-1+\epsilon/8}$, and choose $D>1$ with $P\log_2D<\epsilon/8$. All other constants are then fixed. The first bound follows also from [(31.3.15)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list-3). All $\mu_i$ are absolutely continuous with respect to the original norming law. Thus the aggregate in [(31.3.13)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list) can be cheap even when each coordinate target costs at least $M^{1-\epsilon}$. The lifting estimates in [(31.3.13)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-lifting-errors-for-the-entire-list) concern the original $\Phi$, not its exact moment correction $\Psi$.

This gives no upper bound on how many such coordinates a fixed-gap parent can admit at cost $M$. Nor does the bound $D^d$ stay fixed with $M$ at a fixed tolerance. One possibility is to detect the intervals by actual changes of the row between the boundary scales and use one simultaneous estimate on these changes.

<a id="lemma-free-jet-costs-as-distances-of-frequency-bands-of-one"></a>

### Lemma 31.3.3. Free jet costs as distances of frequency bands of one function

Use [Proposition 21.2.3(i)](local-cells-and-extension-metrics.md#part-scalar-disk-distances-for-a-single-a-scalar-test-including-the-condition-at-higher-lengths) and [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals)–[(31.3.2)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals-2). For pairs, the costs at **all** intervals are equivalent, up to fixed constants and a bounded term, to distances of frequency bands of one scalar function. The lower estimates hold in first norm on the individual laws of [Theorem 31.3.1](#theorem-splitting-a-hard-interval-into-two-on-the-same-parent). There is no dependence on degree, the inverse cost, or the ratio of endpoints in the comparison. We also give the unfiltered quotient identity for every length.

<a id="part-free-jet-costs-as-distances-of-a-quotient-identity-for-any-number-of-entries"></a>

#### (i) A quotient identity for any number of entries

Fix $m\ge2,\ \delta\le |F|\le1$ on the whole closed bidisk. Use continuous algebra functions, exterior spaces and contraction $d=\iota_F$ as in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation). Thus $A_j$ consists of algebra functions with values in $\bigwedge^j\mathbb C^m$, $X_j$ has the same values and is continuous in the first circle with entries in the second disk algebra. Fix

$$
J\in A_1,\quad G\in X_1,\qquad FJ=FG=1,\quad\|G\|\le K,
   \qquad R=G\wedge J,\quad dR=J-G .
$$

 Here $K=K(m,\delta)$ is the frozen disk bound of [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), chosen with slack. For $0\le a<b\le\infty$ use the free cost $N_{a,b}$ of [Theorem 31.3.1](#theorem-splitting-a-hard-interval-into-two-on-the-same-parent). With terms at the infinite right endpoint dropped, we have

<a id="equation-free-jet-costs-as-distances-of-frequency-a-quotient-identity-for-any-number"></a>

$$
\boxed{\quad
 N_{a,b}=\operatorname{dist}_{X_1}
              (J,\ d(z^{-a}A_2)+z^{b-a}A_1).
 \quad}
\tag{31.3.20}
$$

 Consequently replacing $J$ by $dR$ in this distance changes it by at most $K$.

Indeed $Y=z^a(J-dV-z^{b-a}H)$ for $V\in z^{-a} A_2,\ H\in A_1$ satisfies $FY=z^a-z^b FH$. Conversely for $z^a=FY+z^b U$, use $H=JU$. The column $B=z^a J-Y-z^bH$ is killed by $F$, so $B=d(J\wedge B)$. Take $V=z^{-a}J\wedge B$. These correspondences preserve the norm of $Y$ on the torus. If $\mu$ satisfies [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) on the given interval, all compared columns before taking the distance have first norm at least $(h^{-1}-\kappa)/(1+\kappa)$, using $|U|\le1+|Y|$. Thus the lower bound also holds in first norm, with subtraction of $K$ for $dR$. The second space on the right in [(31.3.20)](#equation-free-jet-costs-as-distances-of-frequency-a-quotient-identity-for-any-number) consists of analytic columns with the indicated delay.

<a id="part-free-jet-costs-as-distances-of-one-scalar-and-smooth-bands-for-pairs"></a>

#### (ii) One scalar and smooth bands for pairs

Now $m=2$, and $R$ is identified with the scalar determinant. For each fixed $w\in\overline{\mathbb D}$ take a disk algebra inverse $K_w$ in $z$ with norm at most $K$. There is no selection condition in $w$. Write $H_w=K_w\wedge J(\cdot,w)$, analytic in the first disk. On the first circle,

<a id="equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for"></a>

$$
\|R(\cdot,w)-H_w\|_\infty\le2K^2,\qquad
               d H_w=J(\cdot,w)-K_w .
\tag{31.3.21}
$$

 In fact $(G-K_w)\wedge(J-K_w)=0$ since the pointwise kernel is a line, so $R-H_w=(G-K_w)\wedge K_w$. This is the constant-graph case of [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), retaining the actual analytic approximant and the identity after contraction.

Fix one even smooth cutoff $\chi$ supported in $[-2,2]$, equal to one on $[-1,1]$. Write $S_t$ for the multiplier $\chi(k/t)$ on all integer frequencies in $z$ when $t>0$, with $S_0$ the first-circle mean and $S_\infty=I$. Put

$$
Q_b=S_{4b}R,\qquad R_{a,b}=Q_b-S_{a/2}R,\qquad
 \mathcal E_{a,b}=\operatorname{dist}_{X_2}(R_{a,b},z^{-a}A_2).
$$

 The distance is unchanged using $Q_b$ since $S_{a/2}R\in z^{-a}A_2$. The same holds in any first norm on the torus. For finite $b$, the band is supported where $a/2<|k|\le8b$, including the exclusion of zero at $a=0$. Every fixed smooth compactly supported multiplier of $k/t$ has operator norm on continuous sections bounded by a constant independent of $t>0$, by Fourier inversion and integration of rotations against its integrable transform.

With constants depending only on $\delta$ and the fixed cutoffs,

<a id="equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-2"></a>

$$
\boxed{\quad N_{a,b}\le C+\mathcal E_{a,b},\qquad
                  \mathcal E_{a,b}\le C(1+N_{a,b}) .\quad}
\tag{31.3.22}
$$

 In addition any law passing [(31.3.1)](#equation-splitting-a-hard-interval-into-two-on-a-relative-inequality-on-intervals) at this interval satisfies

<a id="equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-3"></a>

$$
\boxed{\quad
 \operatorname{dist}_{L^1(\mu)}(R_{a,b},z^{-a}A_2)
            \ \ge\ \frac{h^{-1}-\kappa}{1+\kappa}-C .
 \quad}
\tag{31.3.23}
$$

<a id="part-free-jet-costs-as-distances-of-constructing-the-jet-without-a-large-commutator"></a>

#### (iii) Constructing the jet without a large commutator

We claim that there is $X_b\in X_1$ of uniformly bounded norm such that

<a id="equation-free-jet-costs-as-distances-of-frequency-constructing-the-jet-without-a-large"></a>

$$
J-dQ_b-X_b\in z^b A_1 .
\tag{31.3.24}
$$

 At infinity take $X_\infty=G$. For finite $b$, write $W=J-dQ_b$. Its spectrum in $z$ starts at or above $-8b$. Use a fixed smooth compactly supported cutoff $\psi$ equal to one on $[-8,1]$ and zero on $[2,\infty)$. Let $X_b$ be its multiplier at $k/b$ applied to $W$. This gives [(31.3.24)](#equation-free-jet-costs-as-distances-of-frequency-constructing-the-jet-without-a-large) by the lower support and preservation of the second disk algebra. For instance, approximate in the first circle by Fejér means after shifting by $z^{-b}$ to check membership in $A_1$.

For the uniform bound freeze $w$ **after** defining this common $X_b$. Write

$$
W(\cdot,w)=K_w+d(I-S_{4b})H_w
                          -d S_{4b}(R(\cdot,w)-H_w).
$$

 The first and third terms are bounded by [(31.3.21)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for). The middle term is analytic with frequencies strictly above $4b$, since $d$ multiplies by analytic functions **after** filtering. It is killed by $\psi(k/b)$. This proves the desired bound without trying to estimate the full commutator of $S_{4b}$ with $d$.

For any $V\in z^{-a}A_2$, [(31.3.24)](#equation-free-jet-costs-as-distances-of-frequency-constructing-the-jet-without-a-large) gives a jet column

$$
Y=z^a(X_b+d(Q_b-V)).
$$

 Indeed $Y=z^a J-d(z^aV)-z^{a+b}H$ with $H\in A_1$ when $b$ is finite, and the last term is omitted at infinity. Its norm on the torus is at most $C+|Q_b-V|$ pointwise. Taking infima and using the relative lower bound in [Lemma 31.3.3(i)](#part-free-jet-costs-as-distances-of-a-quotient-identity-for-any-number-of-entries) proves the first inequality in [(31.3.22)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-2) and [(31.3.23)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-3).

<a id="part-free-jet-costs-as-distances-of-recovering-the-band-distance-from-any-jet"></a>

#### (iv) Recovering the band distance from any jet

Let $z^a=FY+z^b U$. Wedging the decomposition from [Lemma 31.3.3(i)](#part-free-jet-costs-as-distances-of-a-quotient-identity-for-any-number-of-entries) with $G$ gives

<a id="equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any"></a>

$$
R=z^{-a}G\wedge Y + V + z^{b-a}U R,\qquad
                        V\in z^{-a}A_2 .
\tag{31.3.25}
$$

 Here $G\wedge dV=V$ since $d(G\wedge V)=0$ in dimension two and $FG=1$. At infinity this already proves the second inequality in [(31.3.22)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-2).

For finite $b$ apply $S_{4b}$. The first term costs at most $C\|Y\|$ and the second remains in the comparison space. For the last, use a smooth function $\sigma$ equal to one on $(-\infty,0]$ and zero on $[1,\infty)$. The multiplier

<a id="equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any-2"></a>

$$
\chi(k/(4b))\sigma((k+a)/b)
\tag{31.3.26}
$$

 has uniformly bounded norm, since the symbols in the variable $k/b$ have uniformly bounded support and first two derivatives for $a/b\in[0,1]$. The difference from $S_{4b}$ has outputs in $z^{-a}A_2$ on $X_2$. At each fixed $w$, [(31.3.26)](#equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any-2) kills $z^{b-a}U H_w$ by its lower frequency. Thus its application to the last term of [(31.3.25)](#equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any) costs at most $C\|U\|$ by [(31.3.21)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for). No projected $H_w$ is used as an analytic function of $w$. Now $\|U\|\le1+\|Y\|$, so taking the infimum proves [(31.3.22)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-2). The gap in [(31.3.26)](#equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any-2) has width $b$ even for consecutive endpoints.

<a id="part-free-jet-costs-as-distances-of-consequences-and-checks"></a>

#### (v) Consequences and checks

For a pair sequence with $M\to\infty$ choose $J$ with norm at most $2M$, so the **one** function $R$ has norm at most $2KM$. If $S_z\le1$, for every fixed $P>0,\ 0<\epsilon<1$, for all sufficiently large $M$ there are at least $M^P$ disjoint first-coordinate frequency bands of this function such that

<a id="equation-free-jet-costs-as-distances-of-frequency-consequences-and-checks"></a>

$$
\operatorname{dist}_{L^1(\mu_i)}(R_{a_i,a_{i+1}},z^{-a_i}A_2)
                                      \ \ge\ M^{1-\epsilon}.
\tag{31.3.27}
$$

 Take [(31.3.10)](#equation-splitting-a-hard-interval-into-two-on-growing-lists-on-one-row-2) at exponent $P+1$ and tolerance $\epsilon/2$, apply [(31.3.23)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-3), and use every other interval. Indeed $a_{i+2}>16a_{i+1}$ on every such successive pair of selected intervals for large $M$, by [Theorem 31.3.1(v)](#part-splitting-a-hard-interval-into-two-growing-lists-on-one-row). The laws have common absolute continuity with respect to the original norming law. [(31.3.18)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments-3)–[(31.3.19)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-polynomially-many-labels-at-arbitrary-fixed) can be imposed on the very same family, by keeping the other intervals in the construction and extending unused labels by zero. Unconditionally [Theorem 31.3.1(v)](#part-splitting-a-hard-interval-into-two-growing-lists-on-one-row) and [(31.3.23)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for-3) give at least a fixed positive power of $M$ many disjoint bands with first-norm distances $\gtrsim\sqrt M$, since fixed bounded endpoint ratios have bounded cost.

A direct check is the product Haar bound. For each fixed $w$, [(31.3.21)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for) bounds the entire negative-frequency part of $R(\cdot,w)$ in second norm by $2K^2$. Thus the sum of squared **Haar** distances of the disjoint bands to their comparison spaces is bounded uniformly, by subtracting the frequencies at or above $-a_i$ in second norm and applying Parseval. The same holds with Haar in $z$ and any probability on $w$. This leaves a large discrepancy between these products and the changing laws in [(31.3.27)](#equation-free-jet-costs-as-distances-of-frequency-consequences-and-checks).

We have not controlled that discrepancy for actual norming laws. For $m>2$ the unfiltered [(31.3.20)](#equation-free-jet-costs-as-distances-of-frequency-a-quotient-identity-for-any-number) persists, but the vanishing wedge in [(31.3.21)](#equation-free-jet-costs-as-distances-of-frequency-one-scalar-and-smooth-bands-for) can have size of order $M$. A related test for pairs is to use the bounded first-variable analytic approximation at every fixed $w$, simultaneously with the relative tests on the disjoint bands. In particular one can ask what restrictions on the conditional first-circle laws could force the Haar estimate to persist.

<a id="proposition-rectangular-jet-costs-and-a-two-coordinate-band"></a>

### Proposition 31.3.4. Rectangular jet costs and a two-coordinate band

We extend [Lemma 31.3.3](#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one) to simultaneous cuts in the two coordinates. A commutator with **one** of the cutoffs resolves a support problem in the doubly high term. A short transfer controls the two residuals without invoking bounded splitting of arbitrary mixed spectra. For a pair, the function defining all the bands again comes from any one inverse.

<a id="part-rectangular-jet-costs-and-a-two-rectangular-data-and-a-correction-of-the-residual"></a>

#### (i) Rectangular data and a correction of the residual

Use the bidisk algebra $A$, fixed $m,\delta$, and rows satisfying $\delta\le |F|\le1$ on the closed bidisk. Take integers $0\le a<b\le\infty,\ 0\le c<e\le\infty$, and write

$$
N=\inf\{\|Y\|_\infty:z^a w^c=FY+z^b U+w^e V\}.
$$

 Omit infinite-endpoint terms everywhere. All inputs are analytic algebra functions. Use the following test on a torus probability $\mu$, with $h>0,\ \kappa\ge1$:

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of"></a>

$$
\left|\int T\,d\mu\right|\le h\int(|Y|+\kappa|U|+\kappa|V|)\,d\mu
 \quad\text{if }z^a w^c T=FY+z^b U+w^e V.
\tag{31.3.28}
$$

 No bound of $|U|+|V|$ by $1+|Y|$ is available on such representations of $T=1$.

We use instead the following linear construction for fixed $F,b,e$:

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2"></a>

$$
E\in z^b A+w^e A
   \quad\Longrightarrow\quad
 E=FL+z^b U+w^e V,\qquad
          \|L\|+\|U\|+\|V\|\le C\|E\| .
\tag{31.3.29}
$$

 The constant is uniform. For two finite endpoints, let $S_t^z,S_t^w$ be the smooth multipliers of [Lemma 31.3.3(ii)](#part-free-jet-costs-as-distances-of-one-scalar-and-smooth-bands-for-pairs). Then $S^z_{b/2} E\in w^e A$ since the multiplier vanishes on indices $\ge b$. The difference belongs to $z^r A$ with $r=\lceil b/2\rceil$. Both are bounded by $C\|E\|$. For $r<b$ use $z^r=FL_0+z^b U_0$ with bounded costs, by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) or [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at bounded ratio. If $s<1$ one can use uniform inversion. At $r=b$ no transfer is needed. Multiply by the actual quotient of the difference by $z^r$. For an infinite endpoint the remaining residual already has a single factor, or is zero. This proves [(31.3.29)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2). The allowance of the column $L$ matters in view of the mixed splitting problem in [Proposition 15.4.3](fourier-support-and-analytic-square-functions.md#proposition-logarithmic-splitting-on-two-strictly-mixed-cones).

Thus in computing $N$ we can find a representation with all three norms bounded by $C(1+N)$, by applying [(31.3.29)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2) to $z^a w^c-FY$ at unit slack and adding the correction to $Y$. In particular [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) implies $1\le Ch\kappa(1+N)$.

<a id="part-rectangular-jet-costs-and-a-two-pair-symbols-and-the-claim"></a>

#### (ii) Pair symbols and the claim

Use $m=2,\ d=\iota_F$ and $J,G,R=G\wedge J$ as in [Lemma 31.3.3](#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one). Use also a second inverse $G'$ with the coordinates transposed, continuous in $w$ with first disk algebra entries, $\|G'\|\le K$. Write $R'=G'\wedge J$. On the torus,

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim"></a>

$$
dR=J-G,\qquad dR'=J-G',\qquad R-R'=G\wedge G',\qquad
                          \|R-R'\|\le K^2 .
\tag{31.3.30}
$$

 For the third identity expand $(G-J)\wedge(G'-J)=0$. In particular $R$ has nonnegative $w$ frequencies and $R'$ nonnegative $z$ frequencies. Set

$$
\begin{gathered}
 S=S^z_{4b},\qquad T=S^w_{4e},\qquad
 Q=(S-S^z_{a/2})(T-S^w_{c/2})R,\qquad
 \mathcal A_0=z^{-a}w^{-c}A,\\
 D=\operatorname{dist}_{C(\mathbb T^2)}(Q,\mathcal A_0).
 \end{gathered}
$$

 The conventions at zero and infinity in [Lemma 31.3.3](#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one) apply. For finite ends $Q$ only uses $a/2<|k|\le8b,\ c/2<l\le8e$ in indices $(k,l)$. We claim

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim-2"></a>

$$
\boxed{\quad N\le C+D,\qquad D\le C(1+N),\qquad
       \operatorname{dist}_{L^1(\mu)}(Q,\mathcal A_0)
               \ge h^{-1}-C(1+\kappa)\ \text{under (31.3.28)} .\quad}
\tag{31.3.31}
$$

 The constants depend only on the gap, the disk bounds and the fixed smooth cutoffs. In fact a jet arbitrarily close to the first upper bound has **both residuals bounded by a fixed constant**, as shown below.

<a id="part-rectangular-jet-costs-and-a-two-high-frequencies-in-both-directions"></a>

#### (iii) High frequencies in both directions

We first prove

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-high-frequencies-in-both-directions"></a>

$$
J-d ST R=X+z^b H+w^e I,\quad
          \|X\|\le C,\quad H,I\in A^2 .
\tag{31.3.32}
$$

 Here $X$ is a continuous torus column. There is no bound required on $H,I$. The one-coordinate statements of [(31.3.24)](#equation-free-jet-costs-as-distances-of-frequency-constructing-the-jet-without-a-large), together with [(31.3.30)](#equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim), already give

$$
d(1-S)R\in z^b A^2+\mathcal B_C,\qquad
  d(1-T)R\in w^e A^2+\mathcal B_C ,
$$

 where $\mathcal B_C$ means a continuous column of norm at most $C$. For the second statement apply [(31.3.24)](#equation-free-jet-costs-as-distances-of-frequency-constructing-the-jet-without-a-large) to $R'$ and use $\|R-R'\|\le K^2$ in passing to $R$. For infinite ends the corresponding high terms vanish.

For finite $b,e$ we need the doubly high term. Write

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-high-frequencies-in-both-directions-2"></a>

$$
d(1-T)(1-S)R=(1-T)d(1-S)R+C_R,\qquad
            C_P=[d,1-T](1-S)P .
\tag{31.3.33}
$$

 The first term on the right belongs to $z^b w^e A^2+\mathcal B_C$. In fact $1-T$ maps $z^b A^2$ into $z^b w^e A^2$ and is bounded on continuous functions. The following three support facts apply to the commutator.

- $C_R$ has $w$ frequencies strictly above $4e$. Both terms in [(31.3.33)](#equation-rectangular-jet-costs-and-a-two-coordinate-high-frequencies-in-both-directions-2) defining it have this property because $R$ has nonnegative $w$ frequencies and $F$ is analytic.

- $C_{R'}$ has $z$ frequencies strictly above $4b$, by the analogous support of $(1-S)R'$ in $z$. Its $w$ frequencies are at least $-8e$, since $[d,1-T]=Td-dT$, and $T$ is supported within $[-8e,8e]$.

- $\|C_R-C_{R'}\|\le C$, by [(31.3.30)](#equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim) and uniform boundedness of all operators in this difference.

Apply the smooth multiplier $\psi(l/e)$ from [Lemma 31.3.3(iii)](#part-free-jet-costs-as-distances-of-constructing-the-jet-without-a-large-commutator) in $w$, equal to one on $[-8,1]$ and zero on $[2,\infty)$. It kills $C_R$, hence its application to $C_{R'}$ is bounded by $C$. Subtracting this application from $C_{R'}$ leaves an element of $z^b w^e A^2$. Therefore $C_R\in z^b w^e A^2+\mathcal B_C$. The support assertions for continuous functions follow by product Fejér approximation. Expanding $1-ST=(1-S)+(1-T)-(1-S)(1-T)$ now proves [(31.3.32)](#equation-rectangular-jet-costs-and-a-two-coordinate-high-frequencies-in-both-directions), using $J-dR=G$.

The commutator is used because the raw doubly high expression with $R'$ can have arbitrarily negative $w$ frequencies. A one-sided projection on all those frequencies has no uniform bound here.

<a id="part-rectangular-jet-costs-and-a-two-from-the-symbol-to-the-actual-columns"></a>

#### (iv) From the symbol to the actual columns

Replacing $ST R$ in [(31.3.32)](#equation-rectangular-jet-costs-and-a-two-coordinate-high-frequencies-in-both-directions) by $Q$ introduces an element of $\mathcal A_0$ and a bounded function before applying $d$. Indeed $S^z_{a/2}T R$ and $S^z_{a/2}S^w_{c/2}R$ belong to $\mathcal A_0$, since $R$ is analytic in $w$. In $S S^w_{c/2}R$ replace $R$ by $R'$ with bounded error, obtaining a member of $\mathcal A_0$. Thus

$$
J=d(Q+V_0)+X_0+z^b H+w^e I,
              \quad V_0\in\mathcal A_0,\quad\|X_0\|\le C.
$$

 For any $V_1\in\mathcal A_0$ the column

$$
Y=z^a w^c(X_0+d(Q-V_1))
$$

 belongs to $A^2$, by subtracting $d(V_0+V_1)$ and the two analytic high terms from $J$ before multiplying by $z^a w^c$. Its residual satisfies

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-from-the-symbol-to-the-actual"></a>

$$
z^a w^c-FY=z^a w^c(1-FX_0)\in z^b A+w^e A,\qquad
                         \|z^a w^c-FY\|\le C.
\tag{31.3.34}
$$

 Here $Fd=0$ on exterior degree two, so the norm bound is **independent of the comparison function**. Apply [(31.3.29)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2) to this residual. The corrected jet has both residual coefficients bounded by $C$ and its column has pointwise norm at most $C+|Q-V_1|$. This gives the first claim and the relative claim in [(31.3.31)](#equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim-2) by taking the infimum, with [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) used before infimizing.

<a id="part-rectangular-jet-costs-and-a-two-reverse-bound-and-tests"></a>

#### (v) Reverse bound and tests

Use the three inputs from [Proposition 31.3.4(i)](#part-rectangular-jet-costs-and-a-two-rectangular-data-and-a-correction-of-the-residual) of norm at most $C(1+N)$. As in [(31.3.25)](#equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any),

<a id="equation-rectangular-jet-costs-and-a-two-coordinate-reverse-bound-and-tests"></a>

$$
R=z^{-a} w^{-c} G\wedge Y+V_0+
                  z^{b-a} w^{-c}U R+z^{-a} w^{e-c}V R ,
                       \qquad V_0\in\mathcal A_0 .
\tag{31.3.35}
$$

 Indeed the kernel column $z^a w^c J-Y-J(z^b U+w^e V)$ equals $d$ of its wedge on the left with $J$. Wedge the resulting identity on the left with $G$.

Apply $ST$. The first term costs at most $C(1+N)$ and the second stays in $\mathcal A_0$. In the third term first apply $S$, using the smooth split [(31.3.26)](#equation-free-jet-costs-as-distances-of-frequency-recovering-the-band-distance-from-any-2). The multiplier $\chi(k/(4b))\sigma((k+a)/b)$ kills the replacement with $R'$ since $R'$ has nonnegative $z$ frequencies. The error costs at most $C\|U\|$ by [(31.3.30)](#equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim). For the complementary multiplier keep $R$ to retain $w$ frequencies at least $-c$. Its output belongs to $\mathcal A_0$ since it also has first frequencies above $-a$. Applying $T$ preserves these estimates. For the fourth term replace $R$ by $R'$ throughout at cost $C\|V\|$, then exchange the two coordinates and roles of $R,R'$ in the preceding argument. Infinite-endpoint terms are absent as usual. This bounds the distance of $ST R$ and hence of $Q$, by the comparison in [Proposition 31.3.4(iv)](#part-rectangular-jet-costs-and-a-two-from-the-symbol-to-the-actual-columns).

As checks, with $c=0,\ e=\infty$ the rectangular result recovers the one-coordinate estimates with at most a bounded error from deleting the mean in $w$. At $a=c=0,\ b=e=\infty$ it recovers the unshifted distance in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation) since the remaining mean terms are analytic or bounded modulo the algebra. If $b\le2(a+1)$ the first short transfer alone gives bounded $N$ independent of the second side, so the corresponding band distances must be bounded too. These implications use neither a bound on a singular one-sided Fourier projection nor equality of the two residual costs.

The open question is whether many such rectangles can carry large distances on one row. One possibility is to split [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) adaptively in the two directions while retaining all earlier constraints, and to compare the resulting lower bounds with energy estimates on the same scalar $R-R'$.

<a id="proposition-a-common-mixed-fourier-field-for-all-finite-rectangles-and"></a>

### Proposition 31.3.5. A common mixed Fourier field for all finite rectangles and all lengths

The **lower** distance test from [Proposition 31.3.4](#proposition-rectangular-jet-costs-and-a-two-coordinate-band) extends to every row length. We use the boundary fields of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses) [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), instead of a determinant of an algebra inverse. The symbol for a finite rectangle is now a polynomial supported only in the strictly mixed quadrant. The test holds on arbitrary positive laws, even singular ones, and allows every analytic scalar multiplier.

<a id="part-a-common-mixed-fourier-field-for-statement"></a>

#### (i) Statement

Fix $m\ge2,\ 0<\delta<1,\ F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the closed bidisk, and $d=\iota_F$. For exterior degree $j$ write $A_j$ for algebra functions with values in $\bigwedge^j\mathbb C^m$ and $H^2_j$ for their product Haar second-norm closure. Use the integer endpoints $0\le a<b<\infty,\ 0\le c<e<\infty$, free cost $N$, relative test [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) and smooth cutoff operators of [Proposition 31.3.4](#proposition-rectangular-jet-costs-and-a-two-coordinate-band). All fixed constants below depend only on $m,\delta$ and the smooth cutoffs.

There is a single bounded torus bivector $B$, $\|B\|\le C$, with no strictly negative-negative coefficients, such that with

<a id="equation-a-common-mixed-fourier-field-for-all-statement"></a>

$$
\begin{gathered}
  S=S^z_{4b},\quad T=S^w_{4e},\qquad
  \mathcal A_j=z^{-a}w^{-c}A_j,\qquad
  R=-P_{k<0}^z B,\quad R'=P_{k\ge0}^z B,\\
  Q=(S-S^z_{a/2})(T-S^w_{c/2})R,\qquad
  Q'=(S-S^z_{a/2})(T-S^w_{c/2})R',
 \end{gathered}
\tag{31.3.36}
$$

 one has $\|Q-Q'\|\le C$ and

<a id="equation-a-common-mixed-fourier-field-for-all-statement-2"></a>

$$
\begin{aligned}
  N&\le C+\inf_{W\in\mathcal A_2}\|d(Q-W)\|_\infty,\\
 h^{-1}\left|\int v\,d\mu\right|&
 \le\int |d(vQ-W)|\,d\mu+C(1+\kappa)\int |v|\,d\mu
                \quad(v\in A,\ W\in\mathcal A_2) .
 \end{aligned}
\tag{31.3.37}
$$

 The second estimate requires [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) at this rectangle with parameters $h,\kappa$. It holds also with $Q'$ in place of $Q$ at the cost of increasing $C$, as does the first. The projections before smoothing are in $L^2(dm_2)$. Only the polynomials $Q,Q'$ are used on $\mu$. In particular

<a id="equation-a-common-mixed-fourier-field-for-all-statement-3"></a>

$$
\operatorname{spec} Q\ \subset\
             \{(k,l):a/2<-k\le8b,\ c/2<l\le8e\}.
\tag{31.3.38}
$$

 The polynomial $Q'$ is analytic in $z$. Its part with positive $w$ frequencies need not vanish.

There is also a covector field $\beta$ of degree two, $|\beta|\le1$ on $\mu$, for which

<a id="equation-a-common-mixed-fourier-field-for-all-statement-4"></a>

$$
\int\beta W\,d\mu=0\quad(W\in\mathcal A_2),\qquad
 \left|\int(\beta Q-h^{-1})v\,d\mu\right|
              \le C(1+\kappa)\int|v|\,d\mu\quad(v\in A).
\tag{31.3.39}
$$

 One can require $\beta=\ell d$ with a measurable covector $\ell$ of norm at most one. In particular $\beta d=0$ on degree three.

<a id="part-a-common-mixed-fourier-field-for-boundary-construction"></a>

#### (ii) Boundary construction

Use [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), with the moment and area arguments there, also checked in [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis) and [Example 26.4.2(i)](ordered-weights-and-exponents.md#part-linear-division-cost-in-the-sector-improved-exponent-and-an-analytic-multiplier). It gives bounded $H_z,H_w,B$, where the columns have nonnegative frequencies in the named variable,

$$
FH_z=FH_w=1,\qquad dB=H_w-H_z,\qquad
                \widehat B(k,l)=0\quad(k<0,\ l<0).
$$

 The missing quadrant uses the degree-three correction in the proof of that lemma. No bounded algebra inverse has been used for these uniform estimates. Since $R'-R=B$,

$$
J=H_w+dR=H_z+dR'\in H^2_1,\qquad FJ=1 .
$$

 The first expression has no negative $w$ frequencies, the second no negative $z$ frequencies. Multiplication by $F$ preserves one-sided support by uniform polynomial approximation. Neither $R$ nor $J$ has been assumed bounded. The claims about the support and bounded difference in [(31.3.36)](#equation-a-common-mixed-fourier-field-for-all-statement)–[(31.3.38)](#equation-a-common-mixed-fourier-field-for-all-statement-3) follow directly.

We need a uniform decomposition

<a id="equation-a-common-mixed-fourier-field-for-all-boundary-construction"></a>

$$
J-d ST R=X+z^b H+w^e I,\qquad
       \|X\|_{L^\infty(dm_2)}\le C,\qquad H,I\in H^2_1.
\tag{31.3.40}
$$

 Here is a check of the supports for this version of the argument. The expression $J-dSR$ has no $z$ frequencies below $-8b$ and no negative $w$ frequencies. It is also

$$
H_z+d(1-S)R'+dS(R'-R).
$$

 The outer two terms are uniformly bounded and the middle term has only $z$ frequencies above $4b$. Apply a smooth multiplier $\psi(k/b)$ with $\psi$ compactly supported, one on $[-8,1]$, zero on $[2,\infty)$. The output is bounded and subtracting it leaves an element of $z^b H^2_1$. The transposed calculation with $R'$ and $T$ works by exchanging $H_z,H_w$ and $R,R'$. Thus $d(1-S)R$ and $d(1-T)R$ are bounded modulo $z^b H^2_1,w^e H^2_1$, respectively, using $R-R'$ bounded for the second.

For $C_P=[d,1-T](1-S)P$, $C_R$ has $w$ frequencies above $4e$, while $C_{R'}$ has $z$ frequencies above $4b$ and $w$ frequencies at least $-8e$. The difference is uniformly bounded. Therefore $\psi(l/e)$ applied to $C_{R'}$ is bounded, as it kills $C_R$. Subtract this output and use [(31.3.33)](#equation-rectangular-jet-costs-and-a-two-coordinate-high-frequencies-in-both-directions-2) exactly as in [Proposition 31.3.4](#proposition-rectangular-jet-costs-and-a-two-coordinate-band) to see that $d(1-T)(1-S)R$ is bounded modulo $z^b w^e H^2_1$. Expanding $1-ST$ proves [(31.3.40)](#equation-a-common-mixed-fourier-field-for-all-boundary-construction). The only boundedness needed for these steps is that of the original three fields and of the smooth multipliers.

As in [Proposition 31.3.4(iv)](#part-rectangular-jet-costs-and-a-two-from-the-symbol-to-the-actual-columns),

$$
ST R=Q+V_0+E_0,\qquad
        V_0\in\mathcal A_2,\qquad \|E_0\|_\infty\le C.
$$

 The low-$z$ terms are already shifted analytic. In the remaining low-$w$ term replace $R$ by $R'$ at bounded cost. Both upper cutoffs are finite, so every term in this last identity is a polynomial on the torus.

<a id="part-a-common-mixed-fourier-field-for-passing-to-genuine-algebra-jets"></a>

#### (iii) Passing to genuine algebra jets

Put $p=z^a w^c$. From [(31.3.40)](#equation-a-common-mixed-fourier-field-for-all-boundary-construction),

$$
Y_0=p(X+d E_0+dQ)=p(J-dV_0-z^b H-w^e I)\in H^2_1 .
$$

 The first formula shows $\|Y_0-p dQ\|_{L^\infty(dm_2)}\le C$, so $Y_0$ is bounded for this individual rectangle. The second gives $p-FY_0\in z^b H^2_0+w^e H^2_0$. We require an algebra jet with a continuous error bound. Radially dilate $Y_0$ by a common radius $r\uparrow1$. Product Poisson integration and uniform convergence on the continuous term $p dQ$ give

$$
\|Y_{0,r}-p dQ\|_\infty\le C+o(1).
$$

 The finitely many coefficients of $p-FY_{0,r}$ at $0\le k<b,\ 0\le l<e$ tend to zero. Denote their polynomial by $E_r$. Add $J_* E_r$ to $Y_{0,r}$ with a fixed **individual** algebra inverse $J_*$ of $F$. This costs $o(1)$ for the fixed rectangle and row. The resulting column $Y\in A_1$ has

$$
\|Y-p dQ\|_\infty\le C,\qquad
               E=p-FY\in z^b A+w^e A,\qquad \|E\|\le C .
$$

 For membership use the finite Taylor truncation in $z$ below $b$, whose entries are divisible by $w^e$. The last bound follows from $Fd=0$ and the uniform difference estimate. Apply [(31.3.29)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2) to $E$, adding its bounded column to $Y$. We obtain an exact identity

<a id="equation-a-common-mixed-fourier-field-for-all-passing-to-genuine-algebra-jets"></a>

$$
p=F(p dQ+X_1)+z^b U+w^e V,\qquad
             \|X_1\|+\|U\|+\|V\|\le C,
\tag{31.3.41}
$$

 where $p dQ+X_1$ is analytic and $X_1$ is continuous. The limit was completed before testing any $\mu$. This avoids evaluating a boundary equivalence class on a singular law.

Multiply [(31.3.41)](#equation-a-common-mixed-fourier-field-for-all-passing-to-genuine-algebra-jets) by $v$ and subtract the analytic kernel column $p dW$. The norm of the first input is bounded pointwise by $|d(vQ-W)|+C|v|$. At $v=1$ this gives the first part of [(31.3.37)](#equation-a-common-mixed-fourier-field-for-all-statement-2), and [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) gives the second. For [(31.3.39)](#equation-a-common-mixed-fourier-field-for-all-statement-4) put the functional $h^{-1}\int v\,d\mu$ on the pairs $(d(vQ-W),v)$ with norm $\int (|x|+C(1+\kappa)|y|)\,d\mu$. It is well defined and contractive by [(31.3.37)](#equation-a-common-mixed-fourier-field-for-all-statement-2). Extend by Hahn–Banach and write it using two densities bounded by $1$ and $C(1+\kappa)$. Taking $v=0$ gives precisely the first vanishing in [(31.3.39)](#equation-a-common-mixed-fourier-field-for-all-statement-4) for the first density composed with $d$. Taking $W=0$ gives the second bound.

<a id="part-a-common-mixed-fourier-field-for-checks-and-scope"></a>

#### (iv) Checks and scope

For pair data the new $R$ has only negative first indices. The previous determinant in [Lemma 31.3.3](#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one) need not have this support. With the same frozen fields, an analytic summand can be present in the previous choice. For any length, for any finite set of disjoint frequency rectangles as in [(31.3.38)](#equation-a-common-mixed-fourier-field-for-all-statement-3),

<a id="equation-a-common-mixed-fourier-field-for-all-checks-and-scope"></a>

$$
\sum_i\|Q_i\|_{2,dm_2}^2\le C
\tag{31.3.42}
$$

 by Parseval on the one bounded $B$. Also $\operatorname{dist}(dQ,A_1)\le C$: at the upper cutoffs this follows from [(31.3.40)](#equation-a-common-mixed-fourier-field-for-all-boundary-construction) by radial dilation of its analytic part and uniform approximation on $dST R$. Each positive lower cutoff gives the same argument with rescaled real parameters. More explicitly the argument only uses support beyond a positive cutoff and at least its negative double, followed by a smooth truncation through zero, so does not require integer shifts for this distance claim. At zero a first mean kills $R$, and a second mean can be replaced by that of $R'$ with bounded error, giving analytic output. Take the four-term difference.

Consequently a large [(31.3.37)](#equation-a-common-mixed-fourier-field-for-all-statement-2) is compatible only with large distance to **analytic kernel corrections** in that estimate. Merely estimating the distance of $dQ$ to analytic columns does not suffice. We have not asserted the reverse bound of [(31.3.31)](#equation-rectangular-jet-costs-and-a-two-coordinate-pair-symbols-and-the-claim-2) in the new higher-degree comparison. A related question concerns the simultaneous occurrence of disjoint rectangles and the strength of possible comparisons of their laws with products of their marginals.

<a id="proposition-separated-rectangles-with-common-lower-tests-in-both-directions"></a>

### Proposition 31.3.6. Separated rectangles with common lower tests in both directions (conditional)

We split the rectangular law of [Proposition 31.3.4](#proposition-rectangular-jet-costs-and-a-two-coordinate-band), retain disjoint frequency intervals in **both** variables, and apply [Proposition 31.3.5](#proposition-a-common-mixed-fourier-field-for-all-finite-rectangles-and) to one bounded field. A second conclusion gives a family of trigonometric polynomial dual fields with the same separation and no negative-negative spectrum. The assertions are necessary conditions at large actual inverse cost.

<a id="part-separated-rectangles-with-common-lower-tests-splitting-in-any-prescribed-order"></a>

#### (i) Splitting in any prescribed order

Use the setup of [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of), including infinite endpoints. There exist $L>1,\ \kappa\ge1,\ h_*>0$ with the same dependencies as in [Theorem 31.3.1](#theorem-splitting-a-hard-interval-into-two-on-the-same-parent) such that from [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) at $h\le h_*$ one can split in **either** coordinate. Each of the two resulting rectangles has a law absolutely continuous with respect to the old law satisfying [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) with $Lh,\kappa$. At $s=S_z(m,\delta)\le1$ one may prescribe any $L>1$ before the other constants. The coordinate-swapped threshold is the same by symmetry of the class.

For example split the first interval at $a+n$. The old law has $d(\mu)\le h$ by taking the first input $z^a w^c Y$ and zero residuals. It has $\alpha_1^\mu(b-a)\le\kappa h$ at a finite end by taking $U=w^c H$ for the output $z^{b-a}H$. Thus [Theorem 31.3.1(iv)](#part-splitting-a-hard-interval-into-two-locating-an-interior-split), using precisely these two bounds and the eventual bounded cost of a high power for each fixed row, locates $n$. With its cut $p\in z^n A,\ z^n(1-p)=FG$ use the minimization [(31.3.3)](#equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a)–[(31.3.4)](#equation-splitting-a-hard-interval-into-two-on-a-change-of-probability-with-a-2) there. For the left child the equation

$$
z^a w^c T=FY+z^{a+n} U+w^e V
$$

 multiplied by $1-p$ has first input $(1-p)Y+z^a G U$, no $z^b$ term, and last input $(1-p)V$. The minimizer with weight $1-p$ costs the common factor $1/\beta$ of [(31.3.6)](#equation-splitting-a-hard-interval-into-two-on-the-two-children-2). With $\kappa\ge\|G\|$, both the first and last old inputs have the required bounds with $L\ge\max(1,\|1-p\|)/\beta$. For the right child multiply the three inputs by the minimizer in $\overline{z^n A}^{L^2(\mu)}$ divided by $z^n$, via approximants as in [(31.3.7)](#equation-splitting-a-hard-interval-into-two-on-the-two-children-3). All three use the same factor $1/\beta$. This verifies propagation even when both upper ends are finite. No summation over rectangles is involved.

<a id="part-separated-rectangles-with-common-lower-tests-size-and-separation"></a>

#### (ii) Size and separation

Start at $[0,\infty]\times[0,\infty]$ with any norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) of the given row and $h=M^{-1},\ M=C_F$. For a depth $d_0$ with $L^{2d_0+2}\le h_* M$, take $q=2^{d_0}$ leaves in the first coordinate. Below each take $8q$ leaves in the second. The final parameter is $h=L^{2d_0+3}/M$. We use choices with $h\to0$.

On every final rectangle, $N\ge (C\kappa h)^{-1}-1$ by [(31.3.29)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2). A one-axis transfer between its endpoints, multiplied by the other lower-end monomial, is a rectangular solution. Therefore both ratios $b/(1+a), e/(1+c)$ tend uniformly to infinity, using just bounded-ratio transfers. More quantitatively at $s=1$ and $h\le M^{-\theta}$ for fixed $\theta>0$, the logarithms of both ratios exceed $M^A$ eventually for every fixed $A>0$ on finite rectangles. Apply [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) with $0<\gamma<\theta/A$ and fixed slack. This also applies to the individual one-axis intervals left unused below.

Discard edges with zero lower or infinite upper endpoint. Keep every other first interval, retaining at least $q/4$ first intervals for large $q$. Their closures enlarged to $[a/2,8b]$ are pairwise disjoint by the intervening ratio. In each corresponding second-coordinate list proceed similarly, giving at least $3q$ candidates per first interval with enlarged closures $[c/2,8e]$ disjoint within the list.

We can choose one candidate per list with the enlarged closures disjoint even between lists. Pick a shortest remaining enlarged closed interval globally, retain it and retire its list. In each other list delete all candidates meeting this choice. At most two are deleted per list since they have length at least the chosen length and are pairwise disjoint. Indeed each meeting interval must contain at least one endpoint of the chosen interval. There are at most $q$ lists. Continue until all are represented. The argument also works with further fixed enlargements when the intervening ratios justify them.

Order by first interval. One can now retain at least $\sqrt{q/4}$ positions whose second intervals run either increasingly or decreasingly. For each position record the longest increasing and decreasing subsequence lengths ending there. The pairs are all distinct by comparing any two positions, proving the assertion. The direction is not prescribed.

We have obtained finite rectangles with laws $\mu_i$ satisfying [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) at common $h,\kappa$, all absolutely continuous with respect to the original law. In particular:

- Unconditionally one can retain at least $M^\alpha$ rectangles for some $\alpha>0$, with $h\le M^{-1/2}$, for all sufficiently large $M$. Take $d_0=\lfloor(\log_L M)/5\rfloor$.

- For $s\le1$, for every $P>0,\ 0<\epsilon<1$, one can retain at least $M^P$ rectangles with $h\le M^{-1+\epsilon/2}$ for all sufficiently large $M$. Take $d_0=\lceil(2P+1)\log_2 M\rceil$ and choose $L>1$ with $2(2P+1)\log_2 L<\epsilon/2$. The constants can depend on $P,\epsilon$.

For $s\le1$ [(31.3.16)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments)–[(31.3.18)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments-3) continue to hold on the final laws for interpolation using the first-axis partition. Indeed for an earlier cut $j$, multiply its lift by $w^c$ in [(31.3.28)](#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of), and for a later cut multiply the second input of [(31.3.16)](#equation-simultaneous-analytic-interpolation-on-growing-interval-partitions-relative-interpolation-and-exact-moments) by $w^c$. Use any one second-coordinate leaf in each unused first interval. With $D>1$ sufficiently near one the interpolation norm is at most $M^\epsilon$, by the same depth estimate.

<a id="part-separated-rectangles-with-common-lower-tests-a-bounded-field-and-polynomial-dual-tests"></a>

#### (iii) A bounded field and polynomial dual tests

Use the one $B$ of [Proposition 31.3.5](#proposition-a-common-mixed-fourier-field-for-all-finite-rectangles-and). Let $L_i$ denote the product of the two differences of smooth multipliers in [(31.3.36)](#equation-a-common-mixed-fourier-field-for-all-statement) on the selected rectangle $i$. Thus $Q_i=-L_i P^z_{<0} B,\ Q_i'=L_i P^z_{\ge0}B$. For a covector $\beta_i=\ell_i\iota_F$ from [(31.3.39)](#equation-a-common-mixed-fourier-field-for-all-statement-4), take

$$
D_i=L_i(\beta_i\,\mu_i)
$$

 as a trigonometric polynomial density for normalized Haar. The even symbols give the same multiplier in transposition for the bilinear pairing. We have

<a id="equation-separated-rectangles-with-common-lower-tests-in-a-bounded-field-and-polynomial-dual"></a>

$$
\begin{gathered}
 \|D_i\|_{L^1(dm_2)}\le C,\qquad
 \operatorname{spec}D_i\subset
       \{a_i/2<|k|\le8b_i,\ c_i/2<|l|\le8e_i\},\\
 \widehat D_i(k,l)=0\qquad(k\le a_i,\ l\le c_i),\\
 \left|\int D_i R\,dm_2-h^{-1}\right|\le C(1+\kappa),\qquad
 \left|\int D_i R'\,dm_2-h^{-1}\right|\le C(1+\kappa).
 \end{gathered}
\tag{31.3.43}
$$

 The norm follows by the uniform convolution kernel bounds and $\|\beta_i\mu_i\|\le1$. The vanishing uses [(31.3.39)](#equation-a-common-mixed-fourier-field-for-all-statement-4) on monomials, with both inequalities in the displayed direction. The last line uses [(31.3.39)](#equation-a-common-mixed-fourier-field-for-all-statement-4) at one and the bounded difference $Q_i-Q'_i$. In particular the pieces have disjoint absolute projections of their frequency supports on both axes. For $j\ne i$ one has $\int D_i Q_j\,dm_2=\int D_i Q_j'\,dm_2=0$, by separation. The unsmoothed tests also have $\int\beta_i Q_j v\,d\mu_i=0$ for every $v\in A$ when $8b_j<a_i$, since $Q_j\in z^{-a_i} A_2$ there.

A quantitative consequence of [(31.3.43)](#equation-separated-rectangles-with-common-lower-tests-in-a-bounded-field-and-polynomial-dual) is

<a id="equation-separated-rectangles-with-common-lower-tests-in-a-bounded-field-and-polynomial-dual-2"></a>

$$
\min\big(\|P^z_{>0}D_i\|_1,\|P^z_{<0}D_i\|_1\big)
                       \ \ge\ c h^{-1}-C(1+\kappa).
\tag{31.3.44}
$$

 Indeed $R=-P^z_{<0}B$ and $R'=P^z_{\ge0}B$, with $B$ bounded. Move each projection across the bilinear pairing and use the absence of zero first frequencies of $D_i$. The same lower bounds hold with the second axis by applying the entire argument with the roles of the variables reversed, possibly with new covectors and polynomial densities. No one-sided projection bound on $L^1$ is available from the size estimate alone.

As a check, [(31.3.37)](#equation-a-common-mixed-fourier-field-for-all-statement-2) at $v=1,\ W=0$ gives $\int|Q_i|d\mu_i\ge h^{-1}-C(1+\kappa)$, whereas $\sum_i\|Q_i\|_{2,dm_2}^2\le C$ for these very polynomials. If a probability $\lambda$ dominates all the $\mu_i$ it can still put substantial mass on sets of tiny Haar measure. Neither the absolute continuity obtained here nor [(31.3.44)](#equation-separated-rectangles-with-common-lower-tests-in-a-bounded-field-and-polynomial-dual-2) contradicts [(31.3.42)](#equation-a-common-mixed-fourier-field-for-all-checks-and-scope). A related question concerns the amount of dependence between the two coordinates that is necessary **inside** these bands, using their analytic approximations one coordinate at a time.

<a id="section-quadratic-resolution-and-fixed-row-lifting"></a>

## 31.4. Quadratic resolution and fixed-row lifting

For degree at most $d$ in each variable, a grid of size proportional to $d$ suffices for constant-factor comparison. In [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost) the relative error decays quadratically with the reciprocal oversampling ratio. The lifting argument in [Proposition 31.4.2](#proposition-matrix-lifts-of-dilations-and-a-degree-bound-on-the) controls changes of the row without inserting its inverse cost into the bound. Approximation in each coordinate supplies the corresponding finite resolution for algebra rows.

<a id="theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost"></a>

### Theorem 31.4.1. A sharp quadratic rate for the cyclic jet cost

[Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a) gives a limit for every fixed parent. For polynomial parents a fixed grid size proportional to the degree already suffices for constant-factor comparison. The relative error decays quadratically as the oversampling ratio grows. The proof uses two separate analytic corrections and the variance left by the averaging of the column.

<a id="part-a-sharp-quadratic-rate-for-the-statement"></a>

#### (i) Statement

Let $F$ be a polynomial row of length $m$, of degree at most $d\ge1$ in **each** coordinate, with $0<\delta\le|F|\le1$ on the whole closed bidisk. Write $C_F$ for the infimum of the uniform norms of algebra columns $G$ with $FG=1$. For $p\ge2,\ n=p-1$ use $L_p$ of [(31.1.7)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit), the minimum over total-degree jets $g$ below $n$ with $Fg=1\bmod (z,w)^n$ of the largest norm, over $\lambda^p=1$, of multiplication by $g(t,\lambda t)$ from scalar to vector Hardy space truncated below $n$. Then for $p\ge 40d$,

<a id="equation-a-sharp-quadratic-rate-for-the-cyclic-statement"></a>

$$
\boxed{\qquad L_p\le C_F\le
           \left(1+C(m,\delta)\frac{d^2}{p^2}\right)L_p .\qquad}
\tag{31.4.1}
$$

 There is no endpoint hypothesis. The lower inequality follows by truncating an algebra inverse. For the upper inequality we build an exact algebra column. [Theorem 31.4.1(vi)](#part-a-sharp-quadratic-rate-for-the-sharpness-and-the-unresolved-estimate) tests the exponent on a scalar row.

<a id="part-a-sharp-quadratic-rate-for-the-exact-division-of-a-high-power"></a>

#### (ii) Exact division of a high power

There are columns $B_z,B_w$ in the algebra with

<a id="equation-a-sharp-quadratic-rate-for-the-cyclic-exact-division-of-a-high-power"></a>

$$
FB_z=z^d,\qquad FB_w=w^d,\qquad
                      \|B_z\|+\|B_w\|\le C(m,\delta).
\tag{31.4.2}
$$

 Only the degree bound on the indicated axis is needed for each conclusion. We include details because dividing a Laurent polynomial approximation by its nearly constant pairing need not preserve the pole order.

For the first coordinate take $R=1+b/d$, with $b>0$ small depending only on $\delta$. On the enlarged first disk $|F|\le R^d\le e^b$, by the maximum principle applied to $z^d F(1/z,w)$. Likewise the bound is $e^2$ up to radius $1+2/d$, so the first derivative on radius $R$ and inside is bounded by $C d$ for $b\le1/2$ by Cauchy's formula. Comparing radially to the first circle gives a lower bound $\delta/2$ on the enlarged bidisk. Thus $f(z,w)=e^{-b}F(Rz,w)$ has fixed gap on the closed bidisk.

Use the interior construction of [Proposition 35.2.1(ii)](singular-counts-and-inverse-moments.md#part-an-unconditional-inverse-moment-for-finite-the-only-power-estimate-used) for $f$, with exponent $d$ and integration radius $r=(1+1/R)/2$. Here is the bound with this radius. With values in the disk algebra in $w$, choose a smooth $V$ on the open first disk with

$$
fV=1,\quad \|V(z)\|\le C,\quad
                       \|\bar\partial V(z)\|\le C/(1-|z|).
$$

 Indeed disk corona gives bounded slice solutions, in the algebra by dilation and scalar correction. A frozen solution at $u$ divided by its pairing with $f(z,\cdot)$ works on a disk of radius $c(1-|u|)$ by Cauchy's estimate, uniformly. Use a smooth partition subordinate to these disks, with bounded overlap and gradient at most $C/(1-|z|)$. One construction takes maximal disjoint disks of one tenth the indicated radii and normalizes bumps on the eightfold enlargements equal to one on the fourfold enlargements. Radii at contact are comparable, which gives covering and bounded overlap for small $c$.

Solve for a skew matrix $U$ on $|z|<r$ by integrating

$$
\xi^d(V_j\bar\partial V_k-V_k\bar\partial V_j)(\xi)
                  \frac{1-|\xi|^2}{(1-\bar\xi z)(z-\xi)}
                            \,\frac{dx\,dy}{\pi},
                   \qquad \xi=x+iy,\quad |\xi|<r .
$$

 The kernel differs from $1/(z-\xi)$ by a holomorphic term in $z$, so the displayed data before the kernel are $\bar\partial U_{jk}$. The integral of the absolute kernel over $s\le1-|\xi|<2s$ is at most $C s$. Within distance $s$ use $2/|z-\xi|$, and beyond it use $4s/|z-\xi|^2$ with area at most $C s L$ for the part of the shell in a disk of radius $L\ge s$, summing dyadic distances. The data are bounded by $C e^{-ds}/s$. Summing over $s=2^j(1-r)\le1,\ j\ge0$, is uniform since $d(1-r)=bd/(2(d+b))\ge c_b>0$.

Thus $Y_k=z^d V_k-\sum_j f_j U_{jk}$ is bounded and holomorphic on $|z|<r$ with disk algebra values. Indeed $f\bar\partial V=0$, and skew symmetry gives $fY=z^d$. The restriction $B_z=R^d e^{-b}Y(z/R,w)$ belongs to the bidisk algebra since $1/R<r$. It satisfies [(31.4.2)](#equation-a-sharp-quadratic-rate-for-the-cyclic-exact-division-of-a-high-power), with the other axis obtained by exchange. There is no truncation of the equation in this argument.

<a id="part-a-sharp-quadratic-rate-for-the-lifting-the-one-dimensional-jets-and-building-the-averaging-kernel"></a>

#### (iii) Lifting the one-dimensional jets and building the averaging kernel

Fix a minimizing jet $g$ and write $L=L_p$. On each ray take a disk algebra column $h_\lambda$ of norm at most $L$ agreeing with $g(t,\lambda t)$ below degree $n$. To verify this lifting, apply the contraction construction in [Proposition 3.5.8(ii)](finite-budgets-and-relaxed-moments.md#part-one-denominator-for-near-real-interpolation-a-disk-criterion-with-jets) to the adjoint $T$ of the truncated multiplication by $g(t,\lambda t)/L$. Its domain is the vector polynomial space below $n$ and range is the scalar polynomial space below $n$. It intertwines backward shifts because the original map intertwines truncated forward shifts. In that construction $B$ now extracts a vector first coefficient and $C$ a scalar one. The identity $\|D A_0 f\|^2+|B f|^2=\|D f\|^2+|C f|^2$ with $D=(I-T^*T)^{1/2}$ is unchanged. It gives a contractive rational transfer row $H$ with $T=M_{H(\bar t)^*}^*$ on the truncated domain by the same coefficient iteration. Take $h_\lambda=L H(\bar t)^*$. This also checks that the lifted functions are columns.

Put $s=\lfloor p/10\rfloor,\ h_0=2s$. On the circle let $J$ be the positive kernel proportional to $|\sum_{j=0}^{s-1} t^j|^4$, normalized to integral one. It has degree at most $2s-2$ and

$$
\int_{-\pi}^{\pi} \theta^2 J(e^{i\theta})
                               \frac{d\theta}{2\pi}\le C/p^2 .
$$

 This follows by bounding the sum by $\min(s,C/|\theta|)$ and the normalization integral below by $c s^3$ on $|\theta|<c/s$. For $\mathcal F_l=l^{-1}|\sum_{j=0}^{l-1} t^j|^2$, form

$$
V_l=2\mathcal F_{2l}-\mathcal F_l,\qquad
            K=J+V_d-J*V_d,\qquad E=K-J .
$$

 These are real even kernels, and $K$ has degree at most $h_0$ with Fourier coefficients 1 through $|j|\le d$. Moreover

<a id="equation-a-sharp-quadratic-rate-for-the-cyclic-lifting-the-one-dimensional-jets-and"></a>

$$
\|E\|_1\le C(d/p)^2 .
\tag{31.4.3}
$$

 Indeed $\|V_d''\|_1\le C d^2$ by differentiating the squared sums in the angle and using Cauchy–Schwarz and Parseval for the sums and their first two derivatives. Use the integral remainder for the symmetric second difference under $J$.

<a id="part-a-sharp-quadratic-rate-for-the-sampling-and-the-two-high-errors"></a>

#### (iv) Sampling and the two high errors

Let $\mu$ be the probability giving equal weights to the $p$ rays $(t,\omega)=(t,\lambda t)$ with Haar on $t$. Put $h(t,\omega)=h_\lambda(t)$ there. At any torus point $(z,w)$ write

$$
W=K(z\bar t)K(w\bar\omega),\qquad
       W_0=J(z\bar t)J(w\bar\omega).
$$

 Both integrate to 1 under $\mu$, and

<a id="equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors"></a>

$$
\int|W-W_0|\,d\mu\le C(d/p)^2 .
\tag{31.4.4}
$$

 For the two terms with just one $E$ use positivity of $J$ and its discrete average one on each rotated $p$-grid, conditioning on either coordinate. For the term with two $E$'s use $\sup_\xi p^{-1}\sum_{\lambda^p=1}|E(\lambda\xi)|\le3\|E\|_1$. Indeed $E=V_{h_0}*E$, and $|V_{h_0}|\le 2\mathcal F_{2h_0}+\mathcal F_{h_0}$ has grid average at most 3 in this majorant since $2h_0<p$. This step is needed for the absolute values on the rays.

Use the analytic polynomial column $G_0=\int W h\,d\mu$ and define

$$
\begin{aligned}
  E_z&=\int W\,[F(z,w)-F(t,w)]h\,d\mu ,\\
  E_w&=\int W\,[F(t,w)-F(t,\omega)]h\,d\mu .
 \end{aligned}
$$

 Then

<a id="equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors-2"></a>

$$
FG_0-1=E_z+E_w,\qquad E_z\in z^{d+1} A,\qquad
                                      E_w\in w^{d+1} A .
\tag{31.4.5}
$$

 For the sampling check, a frequency $(u,v)$ of the kernel has $|u|,|v|\le h_0$. Its integral sees only ray coefficients of total degree $u+v\le2h_0<n$. Thus $h$ may be replaced by its prescribed polynomial jet, also when multiplied by nonnegative powers of $t,\omega$. For a monomial $t^a\omega^b,\ a,b\ge0$, survival requires $a+b=u+v,\ b=v\bmod p$. If $b\ge v+p$ then $u=a+b-v\ge p$, impossible. If $b\le v-p$ then $v\ge p$, also impossible. Hence $u=a,\ v=b$. In particular integration maps a polynomial to the multiplier with symbol $\widehat K(a)\widehat K(b)$, producing no negative frequencies. The integral of $WF(t,\omega)h$ is 1 by the jet identity. In $E_z$ a monomial of $F$ with first exponent $i$ contributes a difference of the factors $\widehat K(a)-\widehat K(a+i)$ at output first exponent $a+i$. This vanishes when $a+i\le d$. The second formula for $E_w$ uses the common multiplier in the first variable and the same difference in the second. This proves [(31.4.5)](#equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors-2).

<a id="part-a-sharp-quadratic-rate-for-the-using-the-variance"></a>

#### (v) Using the variance

Set $\tau=d/p,\ \bar h=\int W_0h\,d\mu$. This vector depends on $(z,w)$, with $|\bar h|\le L$ and $|G_0-\bar h|\le C\tau^2 L$. In each error in [(31.4.5)](#equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors-2) the integral of the row difference against $W$ alone is zero, by the flat coefficients through $d$ and the sampling check. Thus $h$ may be replaced by $h-\bar h$. For the part $W-W_0$ both row values are bounded by one and $|h-\bar h|\le2L$, so the cost is $\le C\tau^2 L$. For the part $W_0$ use

$$
\int W_0 |h-\bar h|^2 d\mu\le L^2-|\bar h|^2 .
$$

 The weighted second moment of each row difference is $\le C\tau^2$ by the derivative bound $Cd$ on the circle, the second angular moment of $J$, and the exact grid average of the other factor. Cauchy–Schwarz gives

<a id="equation-a-sharp-quadratic-rate-for-the-cyclic-using-the-variance"></a>

$$
|E_z|+|E_w|
                  \le C\tau\sqrt{L^2-|\bar h|^2}+C\tau^2 L .
\tag{31.4.6}
$$

 By [(31.4.2)](#equation-a-sharp-quadratic-rate-for-the-cyclic-exact-division-of-a-high-power) and [(31.4.5)](#equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors-2) the column

$$
G=G_0-B_z E_z/z^d-B_w E_w/w^d
$$

 is analytic in the algebra and satisfies $FG=1$. On the torus the powers in the denominators have modulus one. Consequently

$$
\begin{aligned}
 |G|&\le|\bar h|+C\tau\sqrt{L^2-|\bar h|^2}+C\tau^2 L\\
    &\le \sqrt{1+C^2\tau^2}\,L+C\tau^2 L .
 \end{aligned}
$$

 The maximum principle proves [(31.4.1)](#equation-a-sharp-quadratic-rate-for-the-cyclic-statement). A uniform norm bound for the errors without their pointwise dependence on the averaged column would generally lose one power of $\tau$ here.

<a id="part-a-sharp-quadratic-rate-for-the-sharpness-and-the-unresolved-estimate"></a>

#### (vi) Sharpness and the unresolved estimate

For a fixed $0<a<1$ use the scalar $F=(1-a z^d)/(1+a)$, of gap $(1-a)/(1+a)$. Its cost is $(1+a)/(1-a)$. Since the scalar jet is unique, $L_p=(1+a)\|(I-aS^d)^{-1}\|$ on the $n$-dimensional truncated shift. The chains of $S^d$ have lengths $l\le\lceil n/d\rceil$. On one chain write $x_0=0$. Then

$$
\|(I-a S_l)x\|^2=(1-a)^2\|x\|^2+
        a\sum_{j=1}^l |x_j-x_{j-1}|^2+a(1-a)|x_l|^2 .
$$

 The sum of differences is at least $l^{-2}\|x\|^2$ by telescoping and Cauchy–Schwarz. Since $l\le2p/d$ in our range, $C_F/L_p\ge1+c_a(d/p)^2$. This tests the relative rate even where inversion itself is immediate.

Thus for polynomial parents a bound on the jets at just $p=40d$, uniform in $d$, would suffice for inversion. To deduce the full algebra theorem from such a claim one may use it at gap $\delta/2$ on uniformly approximating polynomials normalized to upper bound one, then divide by the pairing with the original row once its uniform error is below $1/2$. This use of margin must be accounted for. The constant-factor bound at degree-proportional size is not established uniformly in degree for the jets themselves. One can ask whether the finite problem at that aspect ratio admits more control than the unrestricted increasing-grid limit. See [Proposition 31.4.3](#proposition-finite-resolution-for-algebra-rows-and-fixed-parent-lifting) for the version using relative finite resolution for an algebra row.

<a id="proposition-matrix-lifts-of-dilations-and-a-degree-bound-on-the"></a>

### Proposition 31.4.2. Matrix lifts of dilations and a degree bound on the exact law

In the rotation estimate of [Lemma 4.6.2](extremal-probabilities.md#lemma-a-tangential-estimate-and-fourth-moments-on-every-exact-law), directly bounding the change of the parent can introduce the inverse cost. Lifting the whole change through the same row before applying the exact functional gives bounds independent of that cost.

<a id="part-matrix-lifts-of-dilations-and-a-relative-variation-of-the-original-row"></a>

#### (i) Relative variation of the original row

Let $F$ be a polynomial row with $\delta\le|F|\le1$ on the closed bidisk. Use its two degrees $d_1,d_2$, allowing zero. For $t=(t_1,t_2)$ in the closed bidisk write $F_t(x)=F(t_1 x_1,t_2 x_2)$ and $b(t)=\sum_j d_j |1-t_j|$. There exists a matrix $M(t,x)$, polynomial in $t$ with bidisk algebra coefficients, such that

<a id="equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row"></a>

$$
\boxed{\begin{aligned}
      F_t&=F(I+M(t)),\qquad
          \|M(t)\|_\infty\le C\sum_j\log(1+d_j |1-t_j|),\\
      M(t)&=\sum_j(t_j-1)M_j+O_{A^{m\times m}}(b(t)^2),\\
      F M_j&=D_j F,\qquad \|M_j\|_\infty\le C d_j,\qquad
                                  D_j=x_j\partial_{x_j}.
 \end{aligned}}
\tag{31.4.7}
$$

 Use Euclidean operator norms. Constants in this argument depend only on $m,\delta$.

For a positive coordinate degree $d=d_j$ take the enlargement $R=1+b_0/d,\ r=(1+1/R)/2$ from [Theorem 31.4.1(ii)](#part-a-sharp-quadratic-rate-for-the-exact-division-of-a-high-power), with its fixed small $b_0>0$. The construction there supplies a **linear** right inverse $\mathcal L_j$ to multiplication by $F$ on scalar targets $Q$ holomorphic on the corresponding enlarged disk with values in the other disk algebra, continuous up to the enlarged circle. In the construction for $f=e^{-b_0}F(Rz,w)$ replace $\xi^d$ by $Q(R\xi,w)$ in the integral and use $Q(Rz,w)V$ as the initial column. Pull the result back by $z\mapsto z/R$ and multiply by $e^{-b_0}$. The skew correction and the proof by shells are unchanged. Thus

<a id="equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row-2"></a>

$$
\|\mathcal L_j Q\|_\infty
   \le C\left(\|Q\|_\infty+
      \sum_{\substack{s=2^l(1-r)\le1\\ l\ge0}}
      \sup_{\substack{|x_j|\le R(1-s)\\ |x_{3-j}|\le1}} |Q(x)|\right) ,
\tag{31.4.8}
$$

 where the first norm on the right is on the original closed bidisk. Apply entrywise to rows for a matrix lift. The slice choices are fixed throughout each application of $\mathcal L_j$.

Split $F_t-F=(F_{t_1,t_2}-F_{1,t_2})+(F_{1,t_2}-F)$. Apply $\mathcal L_1,\mathcal L_2$ to the respective differences, omitting a zero difference when the degree is zero. On each shell of [(31.4.8)](#equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row-2), the relevant difference is bounded by $C\min(1,|1-t_j|/s)$. Indeed the row on the enlarged domain is bounded, and changing $x_j$ to $t_j x_j$ stays in the smaller disk along the segment, so Cauchy's estimate applies there. On the original domain use $\min(1,d_j|1-t_j|)$ up to a constant. Summing the geometric shells starting at $1-r\asymp1/d_j$ proves the logarithmic bound even at small argument.

The linear terms are the lifts of $D_j F$. For the same-coordinate second-order remainders use $C |1-t_j|^2/s^2$ on the shells. The mixed difference in the first term is bounded by $C |1-t_1||1-t_2|d_2/s$, since the second-coordinate derivative of the row on the enlarged first disk costs $C d_2$ by the polynomial bound and Cauchy's formula in [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost). For the first term of [(31.4.8)](#equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row-2) use $1/s$ replaced by $C d_j$ in these estimates. Summing gives [(31.4.7)](#equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row), with no logarithmic factor in the linear or quadratic bound. The maps used are independent of $t$, so parameter analyticity holds even though the construction uses nonanalytic auxiliary slice functions.

<a id="part-matrix-lifts-of-dilations-and-a-rotation-bounds-at-the-optimal-column"></a>

#### (ii) Rotation bounds at the optimal column

Use $\lambda=1/C_F$, any exact probability $\sigma$ and column $g$ of [(4.6.1)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims), and write $E$ for expectation on $\sigma$. Let $G$ be any bounded holomorphic column on the open bidisk with $|G|\le1,\ FG=\lambda$. Then for every $t$ in the **open** parameter bidisk,

<a id="equation-matrix-lifts-of-dilations-and-a-degree-rotation-bounds-at-the-optimal-column"></a>

$$
\boxed{\quad \|G_t-g\|_{2,\sigma}\le C\, b(t) .\quad}
\tag{31.4.9}
$$

 This allows independent radial and angular changes with any relative sizes. For an algebra column $H$ with $FH=\lambda,\ \|H\|_\infty\le1+\epsilon,\ 0\le\epsilon\le1$, the estimate is valid on the closed parameter bidisk with $C\sqrt\epsilon$ added. On the parameter torus one also has

<a id="equation-matrix-lifts-of-dilations-and-a-degree-rotation-bounds-at-the-optimal-column-2"></a>

$$
E|H_t-g|^2+ E\big((1+\epsilon)^2-|H_t|^2\big)
                                \le C(b(t)^2+\epsilon).
\tag{31.4.10}
$$

Indeed $F(I+M(t))H_t=\lambda$. By [(4.6.1)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims),

$$
E(1-g^* H_t)= E\,g^* M(t) H_t .
$$

 For $t$ on the torus average this with the identity at $\bar t$. We have $\|M(t)\|\le C b(t)$ and $\|M(t)+M(\bar t)\|\le C b(t)^2$ since $2-t_j-\bar t_j=|1-t_j|^2$ and nonzero degrees are at least one. Thus with $X=\|H_t-g\|_2^2+\|H_{\bar t}-g\|_2^2$,

$$
X+\sum_{\xi=t,\bar t}E((1+\epsilon)^2-|H_\xi|^2)
                    \le C\epsilon+C b(t)^2+C b(t)\sqrt X .
$$

 Use the identity $2\Re(1-g^*H_\xi)=|H_\xi-g|^2+1-|H_\xi|^2$ and split the right side at $g$. Absorb half of $X$. The two norm defects are nonnegative. This proves [(31.4.10)](#equation-matrix-lifts-of-dilations-and-a-degree-rotation-bounds-at-the-optimal-column-2).

For interior parameters apply product Poisson domination to the separately subharmonic function $\|H_t-g\|_{2,\sigma}^{1/2}$, using the holomorphic map into the Hilbert space. For $u\in\mathbb D$,

$$
\int |1-\xi|^{1/2}P_u(\xi)\,dm(\xi)
                                      \le C |1-u|^{1/2}.
$$

 This follows by the triangle inequality for the square root of distance and the $O((1-|u|)^{1/2})$ moment of $|\xi-u|$, obtained by integrating the Poisson kernel on arcs of radii doubling from $1-|u|$. Squaring the resulting bound proves the stated interior estimate for $H$. For the specific $G$, take $H(x)=\lambda G(sx)/(F(x)G(sx))$, where $s<1$ is scalar and tends to one. Its denominator tends uniformly to $\lambda$ by continuity of $F$, and its norm is at most $1+o(1)$ for the fixed parent. It converges to $G$ uniformly on compact sets. This proves [(31.4.9)](#equation-matrix-lifts-of-dilations-and-a-degree-rotation-bounds-at-the-optimal-column), without choosing a representative of $G$ on singular sets.

<a id="part-matrix-lifts-of-dilations-and-a-agler-moments-and-the-finite-grid-column"></a>

#### (iii) Agler moments and the finite-grid column

For $h_j$ from [Lemma 4.6.1](extremal-probabilities.md#lemma-common-boundary-vectors-and-coordinate-derivatives-on-the-exact-law), put $u_j=|h_j|^2$ on the exact law. Then

<a id="equation-matrix-lifts-of-dilations-and-a-degree-agler-moments-and-the-finite-grid"></a>

$$
\boxed{\quad \|u_j\|_{2,\sigma}\le C d_j,\qquad
          E\,a u_j=-E\, a g^* M_j g\quad(a\in A) .\quad}
\tag{31.4.11}
$$

 For the norm, take $t=(s^{p_1},s^{p_2})$ with positive integer exponents and $s\uparrow1$. By [(4.6.3)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3), $(1-g^*G_t)/(1-s)$ tends in first norm to $\sum p_j u_j$. Its second norm is bounded by $C\sum p_j d_j$ by [(31.4.9)](#equation-matrix-lifts-of-dilations-and-a-degree-rotation-bounds-at-the-optimal-column). Use Fatou after subsequence extraction, divide by $p_j$ and let that exponent grow with the other fixed at one. Alternatively use nonnegativity to bound just the indicated term before taking that last limit. For the identity apply [(4.6.3)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3) and then [(4.6.1)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) to $a M_j g$ in the analytic closure. The bounded matrix representative is only for the analytic tests. No pointwise bound $u_j\le C d_j$ follows from the moment identity alone.

There is also a consequence for every minimizing jet in [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost) and **any** of its ray lifts $h$ of norm $\le L_p$ there. Use $d=\max(1,d_1,d_2)$ and the positive kernel $W_0$ of [Theorem 31.4.1(iv)](#part-a-sharp-quadratic-rate-for-the-sampling-and-the-two-high-errors). The ray variable is $(t,\omega)$ and the center variable is $x=(z,w)$. With $\mu$ as in [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost),

<a id="equation-matrix-lifts-of-dilations-and-a-degree-agler-moments-and-the-finite-grid-2"></a>

$$
\iint W_0(x;t,\omega)
         \left(\left|h(t,\omega)/L_p-g(x)\right|^2+
                         1-|h(t,\omega)/L_p|^2\right)
                   d\mu(t,\omega)\,d\sigma(x)\le C(d/p)^2 .
\tag{31.4.12}
$$

 Indeed put $a(x)=\bar h(x)/L_p$ with the bar denoting the average in [Theorem 31.4.1(v)](#part-a-sharp-quadratic-rate-for-the-using-the-variance), and $J$ the exact inverse constructed there. Then

$$
|J/L_p-a|\le C(d/p)\sqrt{1-|a|^2}+C(d/p)^2,\qquad
        \Re E\,g^*J/L_p=C_F/L_p\ge1 .
$$

 For $y=E(1-\Re g^*a)\ge0$, use $1-|a|^2\le2(1-\Re g^*a)$ to get $y\le C(d/p)\sqrt y+C(d/p)^2$. The left side of [(31.4.12)](#equation-matrix-lifts-of-dilations-and-a-degree-agler-moments-and-the-finite-grid-2) is $2y$. In particular the same coupling works with every exact law of the original row. It is not a claim that the exact law equals a discrete extremal law of [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays).

These estimates keep the dependence on the coordinate degrees. In a potential sequence of failures those degrees can be arbitrarily large. One possibility is to obtain a scale-dependent statement when only a portion of the row has large degree, or to transfer a local bound to laws in the approximation problem.

<a id="proposition-finite-resolution-for-algebra-rows-and-fixed-parent-lifting"></a>

### Proposition 31.4.3. Finite resolution for algebra rows and fixed-parent lifting

Two consequences of high-power division. The first is a relative finite-grid estimate without a polynomial hypothesis. The second clarifies why a strict gain on a moving product at each fixed parent would have to control the original low frequencies.

<a id="part-finite-resolution-for-algebra-rows-and-a-fixed-tolerance-for-high-powers"></a>

#### (i) A fixed tolerance for high powers

Use $A=A(\mathbb D^2)$, and $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the closed bidisk. Let $a_j(d)$ be the distance in uniform row norm from $F$ to polynomials in $x_j$ of degree $\le d$ with coefficients in the other disk algebra. Set $a(d)=\max_j a_j(d)$. All constants below depend only on $m,\delta$. There are $\epsilon_0>0$, $C<\infty$ such that for $d\ge1$,

<a id="equation-finite-resolution-for-algebra-rows-and-fixed-a-fixed-tolerance-for-high-powers"></a>

$$
a_j(d)\le\epsilon_0\quad\Longrightarrow\quad
         F B_j=x_j^{2d},\qquad B_j\in A^m,\quad\|B_j\|\le C.
\tag{31.4.13}
$$

 Indeed consider the first coordinate. Use a row $P$ of first degree $\le d$ within $2\epsilon_0$, so $|P|\ge\delta/2,\ |P|\le2$ at small enough tolerance. By [(31.4.2)](#equation-a-sharp-quadratic-rate-for-the-cyclic-exact-division-of-a-high-power) applied to $P/2$ with gap $\delta/4$, take $P B=z^d,\ \|B\|\le C_1$. Write $F B=z^d+E,\ \|E\|\le2 C_1\epsilon_0$. The exact short lift of [(35.2.3)](singular-counts-and-inverse-moments.md#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used) gives

$$
z^d=F X+z^{2d}Y,\qquad \|X\|+\|Y\|\le C_2 .
$$

 This input uses just the fixed row gap. In [Proposition 35.2.1(ii)](singular-counts-and-inverse-moments.md#part-an-unconditional-inverse-moment-for-finite-the-only-power-estimate-used) the interior kernel bound of [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost) is used up to $1-1/(2d)$ on the original disk. A smooth truncation of the rescaled solution to first-coordinate jets through $2d-1$ has bounded convolution norm, since the dilation factor at $1-3/(4d)$ is bounded with two derivatives in the scaled frequency $k/d$ on the support. Two summations by parts give the integrable bound $\min(Cd,C/(d|\theta|^2))$. The resulting error is divisible by $z^{2d}$ with bounded quotient, which is [(35.2.3)](singular-counts-and-inverse-moments.md#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used).

Now $F(z^d B-XE)=z^{2d}(1+YE)$. Choose $2 C_1C_2\epsilon_0\le1/2$, and divide by $1+YE$. This proves [(31.4.13)](#equation-finite-resolution-for-algebra-rows-and-fixed-a-fixed-tolerance-for-high-powers). In particular, the tolerance is independent of $C_F$.

<a id="part-finite-resolution-for-algebra-rows-and-the-grid-at-one-approximation-scale"></a>

#### (ii) The grid at one approximation scale

For the grid of [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a),

<a id="equation-finite-resolution-for-algebra-rows-and-fixed-the-grid-at-one-approximation-scale"></a>

$$
\boxed{\quad
     a(d)\le\epsilon_0,\quad p\ge80d
     \quad\Longrightarrow\quad
     L_p\le C_F\le\big[1+C\{a(d)+(d/p)^2\}\big]L_p .
     \quad}
\tag{31.4.14}
$$

 To verify the extension of [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost), retain $s=\lfloor p/10\rfloor,\ h_0=2s$ and take $K=J+V_{2d}-J*V_{2d}$ in that proof. The signed error in [(31.4.4)](#equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors) is still $O((d/p)^2)$. For a minimizing jet and any ray lifts there use exactly $G_0,E_z,E_w,\bar h$ of [(31.4.5)](#equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors-2)–[(31.4.6)](#equation-a-sharp-quadratic-rate-for-the-cyclic-using-the-variance). The monomial sampling calculation applies to **all** nonnegative exponents, as a surviving pair must have sum at most $2h_0<n=p-1$. Thus by uniform polynomial approximation of the parent,

$$
FG_0-1=E_z+E_w,\qquad E_z\in z^{2d+1}A,\quad
                                      E_w\in w^{2d+1}A .
$$

 In particular the low-frequency cancellations giving the two divisibilities require no degree restriction on the row.

To estimate $E_z$, replace the two row values in the integral defining it by those of one first-coordinate approximant of degree $d$, of error at most $a(d)+\xi$, $\xi>0$. This replacement costs $C(a(d)+\xi)L_p$ by [(31.4.4)](#equation-a-sharp-quadratic-rate-for-the-cyclic-sampling-and-the-two-high-errors). The integral of the new row difference against $W$ is zero since its first-coordinate degrees are $\le d$, and the second variable in both terms is the center $w$. For $E_w$ use a possibly different second-coordinate approximant of degree $d$ at the same tolerance. The first input $t$ inside that difference is the same in both terms. Its unrestricted analytic powers create no alias by the sampling calculation, and the second-frequency multipliers through $d$ are 1. The mean again vanishes. Apply the variance estimate of [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost) now with these bounded approximants, using derivatives $O(d)$ in the relevant coordinate only. Letting $\xi\downarrow0$, with $\tau=d/p$,

$$
|E_z|+|E_w|\le C\tau\sqrt{L_p^2-|\bar h|^2}
                            +C(\tau^2+a(d))L_p .
$$

 Use $G_0-B_1 E_z/z^{2d}-B_2 E_w/w^{2d}$ with the exact columns [(31.4.13)](#equation-finite-resolution-for-algebra-rows-and-fixed-a-fixed-tolerance-for-high-powers). The last Cauchy–Schwarz step of [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost) proves [(31.4.14)](#equation-finite-resolution-for-algebra-rows-and-fixed-the-grid-at-one-approximation-scale).

The order of the approximation term cannot be replaced by $o(a(d))$ uniformly. For $0<b<1/2$ use $F=(1-bz^N)/(1+b)$ with $N\ge p$. Then $a(d)=b/(1+b)$ for $d<N$ by the top coefficient and the constant approximant. The jet gives $L_p=1+b$, but $C_F/L_p=1/(1-b)$. Let $b\downarrow0$ and $d/p=o(\sqrt b)$. The gap stays bounded below, and for any prescribed $\delta<1$ it suffices to take $b$ small.

For each row let $d(F)$ be the least positive $d$ with $a(d)\le\epsilon_0$. It exists by polynomial approximation. Thus uniform inversion at the given gap is equivalent to bounding $L_{80d(F)}$ for that same class. No change of gap in this last equivalence is needed.

<a id="part-finite-resolution-for-algebra-rows-and-compact-convergence-for-one-fixed-parent"></a>

#### (iii) Compact convergence for one fixed parent

For each fixed parent, every algebra target $Q$ vanishing to total order $\ge6d(F)$ has a linear lift of norm $\le C\|Q\|$, using only the columns of [(31.4.13)](#equation-finite-resolution-for-algebra-rows-and-fixed-a-fixed-tolerance-for-high-powers). Indeed with $d=d(F)$ write

$$
Q=(I-V_{2d,z})Q+V_{2d,z}Q ,
$$

 where the operator denotes convolution in the first variable by the kernel of [Theorem 31.4.1](#theorem-a-sharp-quadratic-rate-for-the-cyclic-jet-cost). The first summand is divisible by $z^{2d}$, the second by $w^{2d}$ since the retained first exponents are below $4d$. Their norms are at most $4\|Q\|,3\|Q\|$. Divide out the corresponding powers and multiply by $B_1,B_2$. Consequently for any uniformly bounded $Q_l\in A$ tending locally uniformly to zero in the open bidisk there are $Y_l\in A^m$ with

<a id="equation-finite-resolution-for-algebra-rows-and-fixed-compact-convergence-for-one-fixed-parent"></a>

$$
F Y_l=Q_l,\qquad \|Y_l\|\le C\|Q_l\|+o(1),\qquad
                    Y_l\longrightarrow0\text{ locally uniformly}.
\tag{31.4.15}
$$

 Subtract the finitely many coefficients of total degree below $6d$, which tend to zero by Cauchy's formula. Lift that part with any fixed algebra inverse, costing $o(1)$ for this fixed parent. The other part uses the linear lift just described. Fixed coefficient cutoffs, finite divisions with removable zeros and multiplication by fixed columns preserve locally uniform convergence to zero, by Cauchy's formula on slightly larger compact polydisks. This proves [(31.4.15)](#equation-finite-resolution-for-algebra-rows-and-fixed-compact-convergence-for-one-fixed-parent). It does not give a uniform rate for varying parents.

In particular let $P\in A$ be fixed and $I_l\in A$ uniformly bounded by $B$, tending locally uniformly to $I\in H^\infty$. If $FG+I H=P$ with bounded holomorphic coefficients on the open bidisk, then

<a id="equation-finite-resolution-for-algebra-rows-and-fixed-compact-convergence-for-one-fixed-parent-2"></a>

$$
\begin{aligned}
     FG_l+I_l H_l&=P\quad\text{with algebra coefficients},\\
     \|H_l\|&\le\|H\|,\qquad
     \|G_l\|\le\|G\|+C(B+\|I\|)\|H\|+o(1),\\
     (G_l,H_l)&\to(G,H)\quad\text{locally uniformly}.
 \end{aligned}
\tag{31.4.16}
$$

 Take any scalar $s_l\uparrow1$, $s_l<1$. Put $H_l=H(s_l\cdot)$ and $Q_l=P-FG(s_l\cdot)-I_l H_l$. This tends to zero locally uniformly. By the dilated equation it is the sum of $P-P(s_l\cdot)$, $(F(s_l\cdot)-F)G(s_l\cdot)$ and $(I(s_l\cdot)-I_l)H_l$. The first two vanish uniformly for this fixed parent and target. Bound the third by $(B+\|I\|)\|H\|$ and apply [(31.4.15)](#equation-finite-resolution-for-algebra-rows-and-fixed-compact-convergence-for-one-fixed-parent), taking $G_l=G(s_l\cdot)+Y_l$. Conversely any subsequential uniform bounds on both columns give a solution of the limit equation by normal families.

For $P=1,\ I_l=\beta_c(z^l),\ 0<c<1$, use $G=0,\ H=-1/c$. The bound $1/c$ for the last coefficient is therefore achieved at uniformly bounded first cost for all sufficiently large $l$ **depending on the parent**, unconditionally. More precisely, for $l\ge2d(F)$ take

$$
H_l=-1/c,\qquad
       G_l=(1/c-c)z^{l-2d(F)}B_1/(1-cz^l).
$$

 Indeed $1+I_l/c=(1/c-c)z^l/(1-cz^l)$. The first coefficients can tend to zero on compact sets even when the parent has a cheap inverse. Any improvement to a fixed last bound below $1/c$ for arbitrarily large $l$ for each parent, with a common first budget, would instead give uniform inversion by taking normal limits. The rate of vanishing of low jets in [(31.4.15)](#equation-finite-resolution-for-algebra-rows-and-fixed-compact-convergence-for-one-fixed-parent), or the actual inverse price of that finite part, remains essential. The result for all degrees in [Proposition 14.4.1](angular-interpolation.md#proposition-sharp-uniform-residual-from-angular-cell-masses) has additional hypotheses and a different order of quantifiers.

<a id="section-transport-of-extremal-coefficients"></a>

## 31.5. Transport of extremal coefficients

The two extremal polynomials have coefficient energy distributions. In [Proposition 31.5.2](#proposition-coefficient-transport-for-the-two-extremal-polynomials) their monotone coupling obeys a weak second-moment estimate in units of the polynomial degree. The extension to algebra rows in [Proposition 31.5.3](#proposition-transport-at-each-approximation-scale-of-an-algebra-row) uses the approximation scale. A strong second-moment bound for actual extremizers remains open. The example in [Proposition 31.5.4](#proposition-a-lacunary-test-for-the-strong-second-moment) lacks the norming identity.

<a id="proposition-stable-high-coefficients-on-the-original-extremal-rays"></a>

### Proposition 31.5.1. Stable high coefficients on the original extremal rays

This result concerns the actual extremizers of [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays). A shift inequality yields simultaneous estimates at individual cutoffs. A finite interpolation matrix controls the stability of [(31.1.22)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact-2) on the original factors, including nonzero weights off the selected rays. For autocorrelations the matrix needs no inverses of the factors. Compare the different estimate with enlarged weights in [Proposition 31.2.1](#proposition-stable-radial-estimates-from-angular-interpolation).

<a id="part-stable-high-coefficients-on-the-original-the-finite-shift-test"></a>

#### (i) The finite shift test

On the sum $\mathcal H$ of the $p$ copies of $H_n=\mathcal P_{<n}$ in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a), put $S=M_t\bmod t^n$ on each copy. Use the hypotheses of [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a), with $n=p-1$, $F_i(t)=F(t,\lambda_i t)$, and fix a disk inverse bound $K$ for the rows $F_i$. Write $\kappa=1/K$, and let $\mathbf F$ denote their direct sum evaluated at the truncated shift. If $C$ is any block diagonal positive matrix by rays satisfying $S C S^*\le C$, then

<a id="equation-stable-high-coefficients-on-the-original-extremal-the-finite-shift-test"></a>

$$
\kappa^2 C\le \mathbf F C^{\oplus m}\mathbf F^*
                                  \le C .
\tag{31.5.1}
$$

 Indeed on each block sum $S^l(C-SCS^*)S^{*l}$ over $0\le l<n$ to obtain $C$. Thus $C=ZZ^*$ where $Z$ maps a vector of coefficients $(g_l)$ to $\sum_l S^l(C-SCS^*)^{1/2}g_l$. This intertwines the ordinary truncated shift on the input with $S$ on the output by nilpotence. The ordinary truncated row has norm at most one and a right inverse of norm at most $K$, by disk multiplication and truncation. Apply $Z$ and its adjoint to these inequalities. Equivalently on reversal of the coefficients with conjugation one uses positive $B$ with $S^* B S\le B$, and every analytic row or column contraction on the disk acts contractively in this seminorm. For this last assertion take the Hilbert quotient by the null space. The induced $S$ is a nilpotent contraction $T$. The isometry $x\mapsto ((I-T^*T)^{1/2}T^l x)_{0\le l<n}$ intertwines $T$ with the truncated backward shift. Reversing coefficient order turns that shift into the forward one. This checks the matrix calculus including the column orientation.

For instance, if $0\le C\le I$ and $P_R C P_R\le\eta^2 I$ for $R=\mathcal H\ominus Y_a$ in [Theorem 31.1.2](#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a), then

$$
\kappa\|C^{1/2}x\|\le \|R_a^*x\|+\eta\|x\|,
                        \qquad x\in Y_a
$$

 by splitting $\mathbf F^*x$. This finite test alone can miss entire degrees. For $a_i=1$, in degree zero $Y_a$ is the constant angular line. Testing $P_R C P_R$ on coordinate differences bounds each diagonal entry in degree zero by $2\eta^2$, so this estimate cannot give a general gain there. We use the actual extremal pair next.

<a id="part-stable-high-coefficients-on-the-original-a-defect-estimate-on-every-collection-of-cutoffs"></a>

#### (ii) A defect estimate on every collection of cutoffs

For a minimizer in [(31.1.7)](#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit), take $h=1/L_p$, $a_i,b_i,\theta_i$ as in [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors)–[(31.1.21)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact), including possible zero rays. Use the reversal $\widetilde f=t^{n-1}\bar f$ on the circle, with **no** phase factor. In $H_n$ set

$$
u_i=\widetilde a_i,\qquad v_i=\widetilde b_i,\qquad
    y_i=F_i^{\mathsf T}u_i-hv_i\bmod t^n .
$$

 The products hereafter are truncated. Set $u_i,v_i,y_i,\theta_i=0$ on inactive rays. On active rays

$$
\theta_i^{\mathsf T}v_i=u_i,\qquad
   \theta_i^{\mathsf T}y_i=0,\qquad
   \|v_i\|=\|u_i\| .
$$

 Indeed the first equality holds even before truncation from $|b_i|=|a_i|$ and $\theta_i=b_i/a_i$. The second uses $F_i\theta_i=h\bmod t^n$. In particular it is the same analytic contraction sending the two columns $v_i,F_i^{\mathsf T}u_i$ to $u_i,h u_i$.

Use any diagonal-by-rays seminorm $\|\cdot\|_B$ from [Proposition 31.5.1(i)](#part-stable-high-coefficients-on-the-original-the-finite-shift-test) with $S^* B S\le B$, with component sums for columns. Put $U=\|u\|_B,\ V=\|v\|_B,\ Y=\|y\|_B$ and $D_B=(V^2-U^2)^{1/2}$. Then

<a id="equation-stable-high-coefficients-on-the-original-extremal-a-defect-estimate-on-every-collection"></a>

$$
\boxed{\quad
   \sqrt{(\kappa^2-h^2)_+}\, U-hD_B
              \ \le Y\le\
        \sqrt{1-h^2}\,U+hD_B .
              \quad}
\tag{31.5.2}
$$

 Here $0<h\le1$ by contractivity of $\mathbf F$. Use the seminorm

$$
d(q)^2=\|q\|_B^2-\|(\theta_i^{\mathsf T} q_i)_i\|_B^2 .
$$

 It is induced by a positive form by [Proposition 31.5.1(i)](#part-stable-high-coefficients-on-the-original-the-finite-shift-test). Thus $d(y)=Y,\ d(v)=D_B$. Moreover $\|(F_i^{\mathsf T}u_i)_i\|_B$ lies between $\kappa U$ and $U$ by the disk inverses and [Proposition 31.5.1(i)](#part-stable-high-coefficients-on-the-original-the-finite-shift-test). Apply the two triangle inequalities for $d$. We also have the elementary $\kappa U\le Y+h V$.

In particular, on each ray take the projection onto the first $k_i$ coefficients, $0\le k_i\le n$. These projections satisfy the required shift inequality. The squared defect is exactly

$$
\sum_i\left(
                \|P_{\ge n-k_i}b_i\|^2-
                \|P_{\ge n-k_i}a_i\|^2\right).
$$

 Every summand is nonnegative. It vanishes at full length, giving $\|y_i\|\le\sqrt{1-h^2}\|a_i\|$ separately on every ray. The defect is at most one in summed square for every list of cutoffs, since $\sum\|b_i\|^2=1$. This permits maximizing the positive violation of either of the two bounds without the defect, separately in each ray, then summing the squared violations at cost at most $h^2$.

<a id="part-stable-high-coefficients-on-the-original-stability-with-the-actual-polynomial-weights"></a>

#### (iii) Stability with the actual polynomial weights

Let $I$ be a nonempty subset of active rays, $J$ its complement among all $p$ rays, $1\le k\le |J|$. Choose a scalar matrix $L=(L_{ij})_{i\in I,j\in J}$ which recovers evaluations on $I$ of every polynomial of degree $<k$ from its evaluations on $J$. It exists by interpolation. For an analytic germ write $T_k(f)$ for multiplication modulo $t^k$. Form

$$
\mathcal M_{ij}
        =\lambda_i\lambda_j^{-1} L_{ij}
                         T_k(a_j/a_i),\qquad \tau=\|\mathcal M\| .
$$

 A zero numerator gives the zero block. The denominator has nonzero constant term. For $E=I,J$ write

$$
U_E^2=\sum_{i\in E}\|P_{\ge n-k}a_i\|^2,\qquad
        V_E^2=\sum_{i\in E}\|P_{\ge n-k}b_i\|^2,\quad
        D_E=(V_E^2-U_E^2)^{1/2}.
$$

 Then

<a id="equation-stable-high-coefficients-on-the-original-extremal-stability-with-the-actual-polynomial-weights"></a>

$$
\begin{aligned}
    \sqrt{(\kappa^2-h^2)_+}\,U_I
         &\le hD_I+\tau\big(\sqrt{1-h^2}U_J+hD_J\big),\\
    h&\ge
       \frac{(\kappa U_I-\tau U_J)_+}{\sqrt{1+\tau^2}} .
 \end{aligned}
\tag{31.5.3}
$$

 Indeed by [(31.1.21)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact) the degree $l<k$ coefficients of $\lambda_i^{-1}a_i y_i$ are values of a polynomial of degree at most $l$ in $\lambda_i$. Applying $L$ at every such degree and then dividing on the selected rays gives

$$
(P_{<k} y)_I=\mathcal M (P_{<k} y)_J
$$

 componentwise. Apply [(31.5.2)](#equation-stable-high-coefficients-on-the-original-extremal-a-defect-estimate-on-every-collection) on both sides. For the second estimate use $\kappa U_I\le Y_I+hV_I$, $Y_J\le U_J+h V_J$ and $V_I^2+V_J^2\le1$. With all active rays selected, $\tau=0$ and the first estimate yields precisely $\kappa U_I\le h V_I$, also for each selected ray separately by the zero right-hand input. This recovers [(31.1.22)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact-2) including the shorter reversals.

A useful sufficient bound for one ray is

$$
\tau^2\le\sum_{j\ne i}|L_{ij}|^2\|T_k(a_j/a_i)\|^2,\qquad
       L_{ij}=\frac1{p-k}\sum_{l=0}^{k-1}(\lambda_i/\lambda_j)^l ,
       \qquad\sum_{j\ne i}|L_{ij}|^2=\frac{k}{p-k} .
$$

 Both identities follow by discrete Fourier orthogonality after removing the self term. There is no claim that a small mass on the other rays alone makes $\tau$ small. For fixed $p,k$ with the selected constant coefficients bounded below, the finite reciprocal matrices are bounded, and $\tau\to0$ when all the unselected masses go to zero. In growing dimension the displayed block norm is the test. This avoids changing the weight under the high-coefficient norm.

<a id="part-stable-high-coefficients-on-the-original-no-reciprocal-factors-for-autocorrelations"></a>

#### (iv) No reciprocal factors for autocorrelations

Alternatively use $P_{<k}T_n(a_i)$ on each reversed input, taking a squared norm of its output. This seminorm satisfies the shift inequality since the filter intertwines $S_n$ with $S_k$. Put

$$
\begin{aligned}
     A_E^2&=\sum_{i\in E}\sum_{r=n-k}^{n-1}
                          |\widehat{|a_i|^2}(r)|^2 ,\\
     H_4^2&=\sum_i\int_{\mathbb T}|a_i|^4\,dm .
 \end{aligned}
$$

 Here the negative lags have the same modulus. In fact $A_E$ is the filtered $U_E$, since $a_i\widetilde a_i=t^{n-1}|a_i|^2$. The filtered $V$ is at most $H_4$ because $|b_i|=|a_i|$ pointwise. The filtered $y$'s are related by $L$ up to unitary phases. Therefore

<a id="equation-stable-high-coefficients-on-the-original-extremal-no-reciprocal-factors-for-autocorrelations"></a>

$$
h\ge\frac{(\kappa A_I-\|L\| A_J)_+}
                              {\sqrt{1+\|L\|^2}\ H_4}.
\tag{31.5.4}
$$

 This holds for arbitrary $I$ of size $\le p-k$, including inactive rays. For example if $\alpha$ is the norm of the $I$-rows of the normalized Fourier matrix with columns $0,\ldots,k-1$, the minimum $\|L\|$ is $\alpha/\sqrt{1-\alpha^2}$. Indeed the $J$-rows have full column rank and the squared input norm there is the coefficient norm squared minus the squared norm on $I$. Extend by zero off that input range. One always has $\alpha\le\sqrt{|I|k/p}$. These are tests on the original extremizers. At $p\ge80d(F)$ a positive lower bound in [(31.5.3)](#equation-stable-high-coefficients-on-the-original-extremal-stability-with-the-actual-polynomial-weights) or [(31.5.4)](#equation-stable-high-coefficients-on-the-original-extremal-no-reciprocal-factors-for-autocorrelations) uniform over a family of such parents bounds $C_F$ there by [(31.4.14)](#equation-finite-resolution-for-algebra-rows-and-fixed-the-grid-at-one-approximation-scale).

**Checks.** For the local defect calculation take $F_i=(r,0)$, $\theta_i=(h/r,\sqrt{1-(h/r)^2}t^q)^{\mathsf T}$, $a_i=\sum_{j<n-q}0.71^j(1+0.2\cos j)t^j,\ b_i=\theta_i a_i$. At $h=0.19,r=0.81$ the 5,198 tests over $3\le n\le25,\ 1\le q<n,\ 1\le k\le n$ gave both local inequalities with $\kappa=r$ to $10^{-14}$. The squared defect was $(1-(h/r)^2)\sum_{k\le j<k+q}|(u_i)_j|^2$ with zero padding. This tests the local algebra only. It need not satisfy the global extremal conditions. Separately the single-ray interpolation formula on the polynomial with coefficients $\sin(l+0.3)+i\cos(l+0.2)$, recovering at 1, gave errors below $10^{-12}$ for $4\le p\le33,\ 1\le k<p$.

The matrix estimates do not force the high lags to carry a fixed fraction of all mass, or to concentrate on the selected rays. One possibility is to apply the simultaneous defect bound at many orders with filters fixed by the common parent, in particular to quantify the cost of moving a fixed proportion of the extremal polynomial energy between the two ends. For the transport of the two coefficient measures see [Proposition 31.5.2](#proposition-coefficient-transport-for-the-two-extremal-polynomials) and [Proposition 31.5.3](#proposition-transport-at-each-approximation-scale-of-an-algebra-row).

<a id="proposition-coefficient-transport-for-the-two-extremal-polynomials"></a>

### Proposition 31.5.2. Coefficient transport for the two extremal polynomials

For polynomial parents, the monotone coupling of the two coefficient energy distributions in [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays) has a weak second-moment bound in units of the parent degree. There is no dependence on the number of rays, the grid size or the inverse cost. This strengthens the control of the defects in [Proposition 31.5.1](#proposition-stable-high-coefficients-on-the-original-extremal-rays).

<a id="part-coefficient-transport-for-the-two-extremal-statement"></a>

#### (i) Statement

Let $F$ be a polynomial row of length $m$ with $\delta\le|F|\le1$ on the whole closed bidisk and degree at most $d\ge1$ in each coordinate. Fix **any** grid $p\ge2,\ n=p-1$, extremal row cost $L_p$, $h=1/L_p$, factors $a_i,b_i$ and columns $\theta_i$ of [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors)–[(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2). In particular $b_i=\theta_i a_i$ as polynomials on the whole disk. On each active ray couple the masses $|a_{ij}|^2$ and $|b_{ij}|^2$ on coefficients $j=0,\ldots,n-1$ in increasing order. Use common Lebesgue length $\|a_i\|^2=\|b_i\|^2$, matching the intervals of the two consecutive partitions. Put all these measures together, retaining the ray index $i$. The result is a probability. Denote the input and output degree by $A,B$ and put $\Delta=B-A$.

Then for every integer $L\ge1$

<a id="equation-coefficient-transport-for-the-two-extremal-polynomials-statement"></a>

$$
\begin{gathered}
   \Delta\ge0,\qquad
   \mathbb E\,(\Delta-L+1)_+\le C_{m,\delta} d^2/L ,\\
   \Pr(\Delta\ge L)\le \min(1,C_{m,\delta}d^2/L^2),\qquad
   \mathbb E\,\Delta^r\le C_{r,m,\delta}d^r\quad(0<r<2).
 \end{gathered}
\tag{31.5.5}
$$

 The conclusion includes $\sum_{k=1}^{n-1}\sum_i(\|P_{\ge k}b_i\|^2-\|P_{\ge k}a_i\|^2)=\mathbb E\Delta\le C d$. The tail bound in [(31.5.5)](#equation-coefficient-transport-for-the-two-extremal-polynomials-statement) only gives $\mathbb E\Delta^2\le C d^2[1+\log(1+n/d)]$ by summation.

<a id="part-coefficient-transport-for-the-two-extremal-how-the-common-parent-enters"></a>

#### (ii) How the common parent enters

Let $\sigma$ denote [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2), and use $E_\sigma$ for its integral. For $|\tau|=1$ put $\theta_\tau(t,\lambda_i t)=\theta_i(\tau t)$ on the active rays. This is the restriction of an algebra column, since its first $n$ jets are the common jets of $g(\tau z,\tau w)$ in [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors), and the tails lift by interpolation on all the grid rays. No bound on the lifted column is being used. By [(31.4.7)](#equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row), there are algebra matrices $M_\tau$ with

$$
\begin{aligned}
    F(\tau z,\tau w)&=F(z,w)(I+M_\tau),\\
    \|M_\tau\|_\infty&\le Cd\,|1-\tau|,\qquad
    \|M_\tau+M_{\bar\tau}\|_\infty\le C d^2 |1-\tau|^2.
 \end{aligned}
$$

 The second bound uses the cancellation of the linear terms up to $2-\tau-\bar\tau=|1-\tau|^2$. The product $F(\tau z,\tau w)\theta_\tau$ equals $h\bmod t^n$ on each active ray. The integral therefore equals $h$, since $|a_i|^2$ has no frequencies of absolute order $n$ or higher. Apply [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) and cancel $h>0$ to obtain

$$
E_\sigma(1-\theta^*\theta_\tau)
                              =E_\sigma\theta^* M_\tau\theta_\tau .
$$

 On the right split $\theta_\tau=\theta+(\theta_\tau-\theta)$. Sum the real parts at $\tau,\bar\tau$. The boundary columns have norm one, so for $X=\sum_{\xi=\tau,\bar\tau}E_\sigma|\theta_\xi-\theta|^2$ one gets $X\le C d^2|1-\tau|^2+C d |1-\tau|\sqrt X$. Thus

<a id="equation-coefficient-transport-for-the-two-extremal-polynomials-how-the-common-parent-enters"></a>

$$
\sum_i\|b_i(\tau t)-\theta_i(t)a_i(\tau t)\|_2^2
               \le C d^2|1-\tau|^2 .
\tag{31.5.6}
$$

 Here one changes the integration variable separately in each term, using the estimate at $\bar\tau$. This is a rotation along the rays. Independent rotations need not preserve the interpolation nodes.

<a id="part-coefficient-transport-for-the-two-extremal-a-cutoff-inequality-for-a-causal-isometry"></a>

#### (iii) A cutoff inequality for a causal isometry

Work on one active ray. Write $a,b$ for its polynomials, $M$ for multiplication by its inner column $\theta$. It is an isometry, $b=Ma$, and an input supported on degrees $\ge j$ gives an output supported there. Consequently $\|P_{<j} b\|\le\|P_{<j}a\|$, proving $B\ge A$ in the coupling. Define

$$
c_j=P_{\ge j} b-MP_{\ge j} a,\qquad j\in\mathbb Z .
$$

 Outside $1\le j<n$ this is zero. The vectors are in the full vector Hardy space even when one term has degree $\ge n$. For integers $s\le r$ and a nondecreasing sequence $q_l$ equal to zero below $s$, one from $r$ on, and strictly between zero and one for $s\le l<r$, use the diagonal coefficient multiplier $Q$ with these values. Then

<a id="equation-coefficient-transport-for-the-two-extremal-polynomials-a-cutoff-inequality-for-a-causal"></a>

$$
\boxed{\quad
    \big(\|P_{\ge r}b\|^2-\|P_{\ge s}a\|^2\big)_+
                       \le \|Q b-MQ a\|^2 .
        \quad}
\tag{31.5.7}
$$

 To prove this put $I=[s,r)$ and $M_I=P_I M|_I$ on that degree interval, ignoring negative degrees. Set $D=\|P_{<s}a\|^2-\|P_{<r}b\|^2$, equal to the signed difference on the left. Expand $Q b-MQ a=M(I-Q)a-(I-Q)b$, use the isometry and $Ma=b$, and retain the cross term $2\Re\langle (I-Q)b,MQ a\rangle$. Causality places this pairing entirely on $I$. The exact identity is

$$
\begin{aligned}
 \|Q b-MQ a\|^2-D
   ={}&\|(I-Q)a_I\|^2+\|Q b_I\|^2\\
     &+2\Re\langle (I-Q)b_I,M_I Q a_I\rangle .
 \end{aligned}
$$

 The absolute value of the last pairing before the factor two is at most $\|Q b_I\|\|(I-Q)a_I\|$. Indeed $M_I$ contracts the norm on every initial interval of $I$ by causality and contractivity. Thus it contracts the norm weighted on coefficients by $(1-q_l)/q_l$, by writing the squared nonincreasing weights as a positive sum of initial indicators. Move the ratio from the first factor to the second to get the bound. This proves [(31.5.7)](#equation-coefficient-transport-for-the-two-extremal-polynomials-a-cutoff-inequality-for-a-causal), including the empty interval.

<a id="part-coefficient-transport-for-the-two-extremal-summing-all-positions"></a>

#### (iv) Summing all positions

Take $r=s+L-1$ and

$$
q_l=\frac1L\sum_{j=s}^{s+L-1}1_{\{l\ge j\}} .
$$

 For $L=1$ use the single sharp cut. The right side of [(31.5.7)](#equation-coefficient-transport-for-the-two-extremal-polynomials-a-cutoff-inequality-for-a-causal) is $\|L^{-1}\sum_{j=s}^{s+L-1} c_j\|^2$. On the left, monotone coupling identifies the positive difference with the mass on this ray of $A<s,\ B\ge s+L-1$, because both upper-tail events are terminal intervals. Summing over all $s\in\mathbb Z$ counts each pair with multiplicity $(B-A-L+1)_+$.

Write $c_{ij}$ for the vectors on the different rays. The geometric sum gives the vector polynomial identity

$$
(\tau-1)\sum_{j=1}^{n-1} \tau^{j-1} c_{ij}
                       = b_i(\tau t)-\theta_i(t)a_i(\tau t).
$$

 Thus [(31.5.6)](#equation-coefficient-transport-for-the-two-extremal-polynomials-how-the-common-parent-enters) bounds the squared norm of the sum in the direct sum of the Hardy spaces by $Cd^2$ on the circle, including the removable point. Parseval gives

$$
\begin{aligned}
 \mathbb E(\Delta-L+1)_+
   &\le \sum_{i,s}\left\|L^{-1}\sum_{j=s}^{s+L-1}c_{ij}\right\|^2\\
   &\le C d^2 \int_{\mathbb T}
                \left|\frac1L\sum_{j=0}^{L-1}\tau^j\right|^2dm(\tau)
      = C d^2/L .
 \end{aligned}
$$

 Taking window size $\lceil L/2\rceil$ gives the tail estimate at $L$. Sum the tail, splitting at $d$, for the remaining conclusions of [(31.5.5)](#equation-coefficient-transport-for-the-two-extremal-polynomials-statement). This uses a bound on the entire rotation circle. A derivative bound just at $\tau=1$ would not justify the Parseval estimate.

<a id="part-coefficient-transport-for-the-two-extremal-using-the-number-of-active-rays"></a>

#### (v) Using the number of active rays

Let $q$ be the active count and $K$ the disk cost bound of [Proposition 31.5.1](#proposition-stable-high-coefficients-on-the-original-extremal-rays). Suppose $K h\le1/4$. For every integer $L\ge1$,

<a id="equation-coefficient-transport-for-the-two-extremal-polynomials-using-the-number-of-active-rays"></a>

$$
\begin{aligned}
 \sum_i\|P_{\ge q-1+L}b_i\|^2 &\le C\min(1,d^2/L^2),\\
 \sum_i\|P_{\ge q-1+L}a_i\|^2 &\le C(K h)^2\min(1,d^2/L^2).
 \end{aligned}
\tag{31.5.8}
$$

 Indeed [(31.1.22)](#equation-extremal-polynomials-and-the-number-of-active-the-reversed-identity-and-an-exact-2) and the shorter reversals give $\Pr(A\ge j)\le (K h)^2\Pr(B\ge j)$ at every $j\ge q-1$, including empty tails. With $T(L)=\Pr(B\ge q-1+L)$, use [(31.5.5)](#equation-coefficient-transport-for-the-two-extremal-polynomials-statement) to get

$$
T(L)\le (K h)^2 T(\lceil L/2\rceil)+Cd^2/L^2
                           \quad (L\ge2).
$$

 Induction with coefficient $4(K h)^2\le1/4$ gives [(31.5.8)](#equation-coefficient-transport-for-the-two-extremal-polynomials-using-the-number-of-active-rays). More generally, for arbitrary integer thresholds $j_i$ chosen separately for each ray,

$$
\Pr(B\ge j_i+L)\le\Pr(A\ge j_i)+C d^2/L^2 .
$$

 The comparison holds with both events restricted to any common set of rays. There is only one error for the whole list of thresholds.

**Finite check.** For $l=1,\ldots,36$, start both inputs with coefficients $1,\sin l,\cos(0.58l),-0.31$. For $j=0,\ldots,l\bmod4$ multiply the first polynomial by $1-r t^v$ and the second by $t^v-r$, with $v=1+((l+2j)\bmod7)$, $r=0.91\sin(1.2 l+0.9j)$. This produces isometric scalar tests. Over all nonempty windows inside the cuts $1,\ldots,n-1$, 3,692 checks of [(31.5.7)](#equation-coefficient-transport-for-the-two-extremal-polynomials-a-cutoff-inequality-for-a-causal) with the linear ramps missed by at most $5\cdot10^{-14}$. The sums of the positive differences agreed with direct monotone coupling to $6\cdot10^{-14}$. The computed full norm used $\|M Q a\|=\|Q a\|$ and only the needed coefficients in the cross term. This checks the algebraic estimate, without assuming these polynomials are grid extremizers.

The transport control does not constrain the common location of the two distributions. The active count can be $p$, in which case [(31.5.8)](#equation-coefficient-transport-for-the-two-extremal-polynomials-using-the-number-of-active-rays) has empty tails. A further question is whether the scale $d$ can be replaced by approximation information on the row at many scales, or the weak second-moment bound improved by using more than the rotation estimate.

<a id="proposition-transport-at-each-approximation-scale-of-an-algebra-row"></a>

### Proposition 31.5.3. Transport at each approximation scale of an algebra row

We use [Proposition 31.4.3](#proposition-finite-resolution-for-algebra-rows-and-fixed-parent-lifting) to obtain a relative polynomial approximation and extend [Proposition 31.5.2](#proposition-coefficient-transport-for-the-two-extremal-polynomials) to arbitrary bidisk-algebra parents. Ordered matching and matching for a single distance threshold have different behavior, even on actual extremizers.

<a id="part-transport-at-each-approximation-scale-of-relative-approximation"></a>

#### (i) Relative approximation

Let $F$ have length $m$, $\delta\le |F|\le1$ on the whole closed bidisk, $F\in A^{1\times m}$. Let $e_d$ be the larger of the two distances in [Proposition 31.4.3(i)](#part-finite-resolution-for-algebra-rows-and-a-fixed-tolerance-for-high-powers), at positive integer degree $d$. All implicit constants depend only on $m,\delta$. For a sufficiently small fixed $\epsilon_0>0$,

<a id="equation-transport-at-each-approximation-scale-of-an-relative-approximation"></a>

$$
e_d\le\epsilon_0\ \Longrightarrow\
 \begin{cases}
 P=F R,\quad \deg_{x_j}P<4d,\quad \delta/2\le|P|\le2,\\
 R,R^{-1}\in A^{m\times m},\quad
 \|R-I\|+\|R^{-1}-I\|\lesssim e_d .
 \end{cases}
\tag{31.5.9}
$$

 Indeed use $V_j$ given by convolution in coordinate $j$ with $2\mathcal F_{4d}-\mathcal F_{2d}$, where the Fejér kernel $\mathcal F_N$ has coefficients $(1-|k|/N)_+$. It reproduces the exponents through $2d$ and has norm at most three. Put $P=V_1V_2 F$. Split $P-F=(V_1-I)F+V_1(V_2-I)F$. This equals $x_1^{2d}E_1+x_2^{2d}E_2$ with $\|E_1\|+\|E_2\|\le16e_d$, by subtracting the two approximants separately and dividing on the distinguished boundary. With [(31.4.13)](#equation-finite-resolution-for-algebra-rows-and-fixed-a-fixed-tolerance-for-high-powers), $F B_j=x_j^{2d}$, put $R=I+B_1 E_1+B_2 E_2$ and decrease $\epsilon_0$. This proves [(31.5.9)](#equation-transport-at-each-approximation-scale-of-an-relative-approximation). In particular both the full inverse costs and the costs on any one grid compare in both directions within a factor $1+C e_d$, by multiplying the columns by $R$ or $R^{-1}$ and truncating where appropriate.

Write $F_t(x)=F(t_1 x_1,t_2 x_2)$ for $t\in\mathbb T^2$ and $v=\sum_j|1-t_j|$. For $e_d\le\epsilon_0$ there are matrices with

<a id="equation-transport-at-each-approximation-scale-of-an-relative-approximation-2"></a>

$$
F_t=F(I+N_t),\qquad
 \|N_t\|\lesssim d v+e_d,\qquad
 \|N_t+N_{\bar t}\|\lesssim d^2v^2+e_d .
\tag{31.5.10}
$$

 Apply [(31.4.7)](#equation-matrix-lifts-of-dilations-and-a-degree-relative-variation-of-the-original-row) to $P/2$ with gap $\delta/4$, and use $I+N_t=R(I+M_t)R_t^{-1}$. When $d v\le1$ replacing $N_t$ by $M_t$ costs $O(e_d)$. Otherwise use the first bound twice.

<a id="part-transport-at-each-approximation-scale-of-the-ordered-coupling"></a>

#### (ii) The ordered coupling

Use **every** $p\ge2,\ n=p-1$ and any extremizer $a_i,b_i,\theta_i,h$ and law $\sigma$ as in [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors)–[(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2). Match coefficient masses on each ray in increasing order, with degrees $A_0,B_0$ and $\Delta=B_0-A_0\ge0$. In all the following inequalities $d,L$ can be any positive integers. Then

<a id="equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling"></a>

$$
\begin{aligned}
 \mathbb E(\Delta-L+1)_+ &\lesssim \min(d,d^2/L)+p e_d,\\
 \Pr(\Delta\ge L)&\lesssim \min(1,d^2/L^2+(p/L)e_d).
 \end{aligned}
\tag{31.5.11}
$$

 More precisely, with $D=2^{\lceil\log_2 p\rceil}$ and $u(X)=\min(1,\inf_{d\ge1}\{d^2/X^2+e_d\})$,

<a id="equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling-2"></a>

$$
\mathbb E(\Delta-L+1)_+
       \lesssim \sum_{X=1,2,4,\ldots,D}
                       X \min(1,X^2/L^2)\,u(X).
\tag{31.5.12}
$$

 Here and below $A_0$ is a random degree, distinct from the algebra $A$.

For $\tau\in\mathbb T$ use $t=(\tau,\tau)$ in [(31.5.10)](#equation-transport-at-each-approximation-scale-of-an-relative-approximation-2). By precisely the pairing in [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) in [Proposition 31.5.2(ii)](#part-coefficient-transport-for-the-two-extremal-how-the-common-parent-enters), with $X_0=\sum_{\xi=\tau,\bar\tau} E_\sigma|\theta_\xi-\theta|^2$, we have

$$
X_0\lesssim d^2 |1-\tau|^2+e_d+(d|1-\tau|+e_d)\sqrt{X_0}.
$$

 The inner columns have boundary norm one. Absorb the last term, and for $e_d>\epsilon_0$ use the trivial bound. Therefore

<a id="equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling-3"></a>

$$
\sum_i\|b_i(\tau\,\cdot)-\theta_i a_i(\tau\,\cdot)\|_2^2
 = E_\sigma|\theta_{\bar\tau}-\theta|^2
 \lesssim \min(1,d^2 |1-\tau|^2+e_d).
\tag{31.5.13}
$$

 This requires no choice of representatives on singular sets. For the exact law and columns in [(31.4.10)](#equation-matrix-lifts-of-dilations-and-a-degree-rotation-bounds-at-the-optimal-column-2) the identical argument gives that estimate with $b(t)^2$ replaced by $d^2v^2+e_d$, leaving the column tolerance in place.

Let $C(\tau)$ be the vector polynomial given by dividing the differences on the left of [(31.5.13)](#equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling-3) by $\tau-1$, as in [Proposition 31.5.2(iv)](#part-coefficient-transport-for-the-two-extremal-summing-all-positions). Then

$$
\|C(\tau)\|^2\lesssim
             \min\big\{|1-\tau|^{-2},d^2+e_d |1-\tau|^{-2}\big\}.
$$

 One may cap each singular factor by $p^2$ up to an absolute constant. Indeed a point of maximum norm has a neighboring arc of length $c/p$ with norm at least half the maximum, by the scalar polynomial Bernstein bound applied to a norming functional. One can also obtain the needed derivative bound $C p\max\|C\|$ by Cauchy's formula on circles of radius $1/p$ and the reversed-polynomial maximum principle. Some point on the arc has $|1-\tau|\gtrsim 1/p$. This proves the cap including at $\tau=1$.

Integrate $\|C(\tau)\|^2$ against $|L^{-1}\sum_{j<L}\tau^j|^2$, with the sum starting at zero. This bounds the left side of [(31.5.12)](#equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling-2) by [(31.5.7)](#equation-coefficient-transport-for-the-two-extremal-polynomials-a-cutoff-inequality-for-a-causal) and Parseval. On arcs $|1-\tau|\asymp1/X$, the polynomial estimate is $C X^2 u(X)$ and the factor is at most $C\min(1,X^2/L^2)$. The innermost arc uses the cap. When $L>n$ the left side is zero, so on that last arc one may assume $L\le n$. This proves [(31.5.12)](#equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling-2). Alternatively split the capped estimate as $C\min(d^2,|1-\tau|^{-2})+C e_d\min(p^2,|1-\tau|^{-2})$. Its integral with the factor is bounded by $C\min(d,d^2/L)+C p e_d$, using the factor's integral $1/L$. Replace $L$ by $\lceil L/2\rceil$ to obtain the probability bound.

<a id="part-transport-at-each-approximation-scale-of-a-coupling-for-one-prescribed-scale"></a>

#### (iii) A coupling for one prescribed scale

For each $L\ge1$ there exists a coupling on the same rays, with the same two marginals, such that

<a id="equation-transport-at-each-approximation-scale-of-an-a-coupling-for-one-prescribed-scale"></a>

$$
B_0\ge A_0,\qquad
       \Pr(B_0-A_0>L)\lesssim\sqrt{u(L)} .
\tag{31.5.14}
$$

 Only the bound for this $L$ is asserted for the new coupling. In particular for every set $E$ of ray and degree pairs,

$$
\Pr((i,B_0)\in E)
       \le\Pr((i,A_0)\in E-[0,L])+C\sqrt{u(L)} .
$$

 Subtraction takes place inside each ray. The error is for the entire set.

To see this, average $\theta_i(\tau t)$ in $\tau$ with the positive kernel proportional to $|\sum_{j=0}^{k-1}\tau^j|^4$, $k=1+\lfloor L/2\rfloor$. Its normalizer is comparable to $k^3$ by the triangular coefficients and Parseval. Its second moment of $|1-\tau|$ is $O(k^{-2})$ by the geometric sum estimate. The result $T_i$ is a column polynomial of degree at most $L$, bounded by one. Jensen and [(31.5.13)](#equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling-3) give $\sum_i\|b_i-T_i a_i\|^2\lesssim u(L)$. The norm of $P_E T a$ is at most that of $P_{E-[0,L]}a$ by the support constraint and contractivity. The change in squared norms on replacing $T a$ by $b$ is at most twice the norm of the difference. This proves the set inequality.

For completeness, maximize partial matched mass subject to $0\le B_0-A_0\le L$ and equal ray, with node capacities the two given probabilities. The maximum exists by finite compactness. Starting at all unsatisfied outputs, pass to all their permitted inputs and from those inputs along positive matched edges to outputs, iterating until stable. All reached inputs are saturated, since a path to a free input would augment the mass by reversing positive edges along the path. All their mass goes to reached outputs. Thus the total unmatched output is exactly the excess for the set of reached outputs in the preceding inequality, and is at most $C\sqrt{u(L)}$.

Among maxima minimize the sum of matched output degrees weighted by their matched masses. At an unsatisfied output $j$, no input $l\le j$ on that ray can have a match at a later output $k>j$. Such a match has $j-l\le k-l\le L$ and could be shifted back, contradicting minimality. Hence through each unsatisfied output the remaining cumulative input mass is at least the remaining cumulative output mass, using the original cumulative inequality from causality. The same holds between unsatisfied outputs by monotonicity of cumulative input. The remainder can be matched in increasing order with nonnegative displacement. This proves [(31.5.14)](#equation-transport-at-each-approximation-scale-of-an-a-coupling-for-one-prescribed-scale).

<a id="part-transport-at-each-approximation-scale-of-why-the-ordered-bound-must-see-the-grid"></a>

#### (iv) Why the ordered bound must see the grid

Let $0<c\le1/8,\ N\ge2,\ p=2N+1,\ n=2N$, and

$$
F=(1-c z^N)/(1+c),\quad r=(\sqrt{4+c^2}-c)/2,\quad
 f(t)=\frac{1+t+\cdots+t^{N-1}}{\sqrt{N(1+r^2)}} .
$$

 The gap is at least $7/9$ and can exceed any prescribed $\delta<1$ for small $c$. At length one all inverse jets are fixed, and $G=(1+c)(1+c z^N)$ is one such jet. The block on each pair of degrees $j,j+N$ is $1+c$ times the triangular matrix with diagonal one and lower entry $c$. It has norm $(1+c)/r$, since $(1,r)$ maps to $(r,1)/r$ before scaling, $r(r+c)=1$, and the unscaled determinant is one. On just one ray take

$$
a=(1+r t^N) f,\qquad b=(r+t^N)f,\qquad h=r/(1+c).
$$

 These give [(31.1.18)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors)–[(31.1.20)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-3), since $a$ is zero-free inside, is a maximizing vector, and the inverse jets are unique. For higher lengths one may append zero entries and take the corresponding column with zeros.

Here $e_1=c/(1+c)$ by the coefficient at $N$, and

$$
\mathbb E\Delta=N\frac{1-r^2}{1+r^2}\asymp p e_1 .
$$

 Indeed the two masses are uniform on each of the two consecutive blocks of length $N$, with proportions $1:r^2$ and $r^2:1$. For the increasing match, on common probability parameters $x\in[1/4,1/3]$ both degrees are in the first block. Their difference is at least $xN(1+r^2)(r^{-2}-1)-1\ge cN/4-1$. Thus with $c\downarrow0,\ cN\to\infty,\ L=\lfloor cN/8\rfloor$, the ordered probability stays positive, even though $u(L)\to0$. Matching identical degrees first would move only $(1-r^2)/(1+r^2)$ to different degrees. The $p e_d$ in [(31.5.11)](#equation-transport-at-each-approximation-scale-of-an-the-ordered-coupling) cannot uniformly be replaced by $o(p e_d)$ at this scale.

As a finite check, directly merge the two consecutive mass partitions for $c=2^{-j},\,N=2^{j+7},\,3\le j\le10$. The largest error against the displayed mean was below $5\cdot10^{-12}$, and the ordered tail at $L=16$ was between $0.8788$ and $0.8792$. This example has uniformly cheap inversion. It rules out the stronger transport claim, without furnishing a bad parent.

The bounds still allow arbitrarily high common degrees and many active rays. The rotational bound alone cannot imply a strong second moment at polynomial degree, as the lacunary example in [Proposition 31.5.4](#proposition-a-lacunary-test-for-the-strong-second-moment) shows.

<a id="proposition-a-lacunary-test-for-the-strong-second-moment"></a>

### Proposition 31.5.4. A lacunary test for the strong second moment

Obstruction to a proposed implication, followed by a necessary condition on actual extremizers. The logarithmic loss from [(31.5.6)](#equation-coefficient-transport-for-the-two-extremal-polynomials-how-the-common-parent-enters) to the strong second moment is sharp even with a single common analytic column, equal moduli, causal isometry and a gapped row equation. The example fails the **norming identity** of [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays). The strong estimate under all its hypotheses is unresolved.

<a id="part-a-lacunary-test-for-the-strong-a-single-pair-of-polynomials"></a>

#### (i) A single pair of polynomials

Fix integers $d,k\ge1$. Define

$$
L_j=d\,13^j3^{k-j},\qquad \alpha_j=d/L_j,\qquad r_j=1-\alpha_j^2,
                 \qquad 1\le j\le k .
$$

 For $r=r_j$, put $Z_j=1+(1+r)^2+r^2$, and

$$
a_j(x)=\frac{(1-rx)(1-x)}{\sqrt{Z_j}},\qquad
 b_j(x)=\frac{(x-r)(1-x)}{\sqrt{Z_j}},\qquad
 \phi_j(x)=\frac{x-r}{1-rx} .
$$

 Use products $a(t),b(t),\phi(t)$ of the respective factors at $x=t^{L_j}$. Thus $a$ has no interior zeros, $b=\phi a$, $\phi$ is inner and belongs to the disk algebra. Put $n=1+2\sum_j L_j,\ p=n+1$. The two polynomials have degree $n-1$. Their coefficient energies are product probabilities on digits $s_j=0,1,2$ at degree $\sum_j s_j L_j$. Indeed $2\sum_{l<j}L_l< (3/5)L_j$, so no two degrees coincide. The input digit probabilities are

$$
(1,(1+r_j)^2,r_j^2)/Z_j ,
$$

 and the output digit probabilities are in reverse order.

An extra separation property will give the rotation bound. For each $j$, among integers $|u_l|\le2,\ l\ne j$, only the zero list satisfies

$$
\sum_{l\ne j} u_l L_l\in L_j\mathbb Z .
$$

 If the last nonzero digit is at $l>j$, divide by $d\,3^{k-l}$ and reduce modulo three. The last term $u_l13^l$ is nonzero modulo three, while all earlier terms and multiples of $L_j$ give zero. If all nonzero digits precede $j$, the sum is strictly between $-L_j,L_j$ and cannot be zero, by domination of the last term. Consequently an integrable function of $t^{L_j}$ has the same integral against $\prod_{l\ne j}|a_l((\tau t)^{L_l})|^2$ as against Haar, for every $\tau\in\mathbb T$. This follows by averaging over the $L_j$-th roots of unity, since the trigonometric polynomial has constant term one.

<a id="part-a-lacunary-test-for-the-strong-full-rotation-control"></a>

#### (ii) Full rotation control

For $T=\tau^{L_j}$ and $r=r_j$, direct subtraction gives

$$
\int_{\mathbb T} |a_j(Tx)(\phi_j(Tx)-\phi_j(x))|^2\,dm(x)
   =\frac{(1-r^2)^2|T-1|^2}{Z_j}
                  \left(1+\frac{|T-r|^2}{1-r^2}\right).
$$

 Indeed the numerator after cancellation is $(1-r^2)(T-1)x(1-Tx)$ and the remaining denominator is $\sqrt{Z_j}(1-rx)$. Use the Taylor coefficients of $(1-Tx)/(1-rx)$. Telescope $\phi(\tau t)-\phi(t)$, multiply by $a(\tau t)$ and use the separation property and unimodularity of all other inner factors. Each summand has squared norm given by this formula. With $v=|1-\tau|$ and $\rho_j=\min(2,L_jv)$, the triangle inequality gives

<a id="equation-a-lacunary-test-for-the-strong-second-full-rotation-control"></a>

$$
\begin{aligned}
 \|b(\tau t)-\phi(t)a(\tau t)\|_2
    &\lesssim\sum_{j=1}^k(\alpha_j^2\rho_j+\alpha_j\rho_j^2)\\
    &\lesssim d v .
 \end{aligned}
\tag{31.5.15}
$$

 For the first sum use $\sum\alpha_j^2 L_j\lesssim d$. For the second use $d\sum_j\min(L_j v^2,4/L_j)\lesssim d v$ by geometric growth.

<a id="part-a-lacunary-test-for-the-strong-a-common-jet-and-a-row-equation"></a>

#### (iii) A common jet and a row equation

Take $h=1/2,\ F=(1,0)$ and the **single** bidisk-algebra column $g=(h,\sqrt{1-h^2}\,\phi(z))^{\mathsf T}$. The whole bidisk gap is one, $Fg=h$ exactly and $\|g\|_\infty=1$. On all $p$ rays give the input $a/\sqrt p$ and the output

$$
\frac1{\sqrt p}\,(h a,\sqrt{1-h^2}\, b)^{\mathsf T}.
$$

 They have identical pointwise lengths, and the column maps one to the other exactly. The common jet is contractive on all rays and preserves the input norm. Equation [(31.5.15)](#equation-a-lacunary-test-for-the-strong-second-full-rotation-control) gives [(31.5.6)](#equation-coefficient-transport-for-the-two-extremal-polynomials-how-the-common-parent-enters) with an absolute constant, even for $d=1$. Equivalently one may put the entire mass on a single ray. The symbol $h$ here describes the equation only.

For **every** coupling of the two degree marginals, including the increasing one,

<a id="equation-a-lacunary-test-for-the-strong-second-a-common-jet-and-a-row"></a>

$$
\mathbb E(B_0-A_0)^2\ \gtrsim\ k d^2
                       \ \asymp\ d^2\log(1+n/d).
\tag{31.5.16}
$$

 Indeed for each digit the probability of different values is at least the difference of the probabilities of the digit two, namely $(1-h^2)(1-r_j^2)/Z_j\gtrsim\alpha_j^2$. For each individual pair of distinct digit lists the largest differing position $j$ gives degree difference in absolute value at least $(2/5)L_j$. Thus the squared difference dominates a fixed positive multiple of the sum of $L_l^2$ over **all** differing positions. Take expectations. Since $n/d\asymp13^k$, this proves [(31.5.16)](#equation-a-lacunary-test-for-the-strong-second-a-common-jet-and-a-row).

For a finite check take $d=1,\ k=1,\ldots,6$. Use the integer digit weights $L_j^4,(2L_j^2-1)^2,(L_j^2-1)^2$, and their reversals. If their product lists are $U,V$, merge consecutive intervals with masses $4U$ and $U+3V$, dividing by $4\sum U$ at the end. The squared costs rounded to four decimals were $0.5015,0.6984,0.8155,0.9122,1.0039,1.0944$. Exhaustion of the other digits from $-2$ to $2$ gave no nonzero list with the divisibility in [Proposition 31.5.4(i)](#part-a-lacunary-test-for-the-strong-a-single-pair-of-polynomials). These finite computations are separate from the asymptotic proof.

<a id="part-a-lacunary-test-for-the-strong-the-actual-extremal-restriction"></a>

#### (iv) The actual extremal restriction

The example has $L_p(F)=1$. In [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) the constant first test would give $1=h^2$, impossible here. More generally, two simple gap checks apply to the actual data of [Proposition 31.1.4](#proposition-extremal-polynomials-and-the-number-of-active-rays). Write $D$ for the **total** degree of a polynomial parent.

- If the aggregated law satisfies $\int z^j w^l\,d\sigma=0$ for $1\le j+l\le D$, then

  $$
  h\ge |F(0,0)|\ge\delta.
  $$

   Use the constant column tests in [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) and the boundary norm of $\theta$. This applies in particular when every input polynomial has its distinct occupied degrees separated by more than $D$. For approximate vanishing one always has $h\ge\delta-|\int(F-F(0,0))\,d\sigma|$.

- Suppose $D<n$ and on every active ray $\theta_i$ has coefficients zero in orders $1,\ldots,D$. Then $\theta_i$ is constant on every active ray. Indeed the constant $u=g(0,0)$ is common and $F_i u=h$ exactly on each active ray by the equation through order $D$. Thus [(31.1.19)](#equation-extremal-polynomials-and-the-number-of-active-a-norming-law-with-polynomial-factors-2) with $V=u$ gives $E_\sigma\theta^*u=1$. Since $|u|\le1$, equality forces $\theta=u$ on the law, hence identically on each active ray.

In [Proposition 31.5.4(iii)](#part-a-lacunary-test-for-the-strong-a-common-jet-and-a-row-equation) both low-degree gaps occur. Neither can be freely imposed in an example of large actual cost. The question is how much of the low-degree obstruction survives on an intermediate band, where the moments below the band may already be large.

---

[Previous · Cyclic and branched covers](cyclic-and-branched-covers.md) | [Next · Cycles and matchings](cycles-and-matchings.md)
