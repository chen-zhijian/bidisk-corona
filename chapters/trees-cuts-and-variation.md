# Chapter 23. Trees, cuts and variation

[The bidisk corona problem](../README.md) · Volume V. Frequency geometry and ordered tests

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html#chapter-trees-cuts-and-variation) · [PDF](../books/fourier-geometry.pdf#page=78) · [LaTeX](../books/fourier-geometry.tex) · [Bibliography](../references.md)

On two trees of circles, the mean of the row at each pair of depths is part of the normalization. We give equivalent stopped tests and an interpolation result for incomparable rectangles. A counterexample to predictable splitting explains why a scalar packing estimate does not automatically produce the required analytic weights.

- [§23.1 Two tree tests](#section-two-tree-tests)
- [§23.2 A positive fraction of a tree](#section-a-positive-fraction-of-a-tree)
- [§23.3 Incomparable rectangles](#section-incomparable-rectangles)
- [§23.4 Directional splitting](#section-directional-splitting)
- [§23.5 Stopping rectangles](#section-stopping-rectangles)
- [§23.6 Variation and the cost of division](#section-variation-and-the-cost-of-division)
- [§23.7 Oscillation, rational ratios and chord estimates](#section-oscillation-rational-ratios-and-chord-estimates)

<a id="section-two-tree-tests"></a>

## 23.1. Two tree tests

The two tests allow the changes at each revealed variable to be small. The required bounds remain uniform over both tree lengths. This is the feature that allows comparison with an estimate on the entire bidisk.

For a fixed length $m$ consider the following assertion for every $0<\delta\le1$. Every holomorphic row $F$ on $\mathbb D^2$ with $\delta\le |F|\le1$ admits a holomorphic column $G$ with

$$
FG=1,\qquad {\left\|G\right\|_{\infty}}\le C(m,\delta).
$$

 Use Euclidean norms. We give two equivalent tests for this assertion.

**Affine changes on two trees of circles.** In each of two groups of circle variables expose one variable at a time. The data are affine in each newly exposed variable when the earlier ones are held fixed. Changes can be required to be arbitrarily small. The desired solution need only have a specified one-sided Fourier support in each group. [§23.1(i)](#subsection-two-tree-tests-the-exact-support-condition)–[§23.1(iv)](#subsection-two-tree-tests-keeping-powers-affine) prove the equivalence, including uniform lower bounds on the disks that are used to encode the trees.

**Three choices per step.** Use two finite walks in the disk, each taking one of three equally likely directions. Assign a bounded solution of the single linear equation independently at every pair of leaves. The quantity to minimize is a sum of squares of conditional averages of these assigned values. [§23.1(vii)](#subsection-two-tree-tests-only-one-moment-per-branching) gives the finite test. We identify the limit of its minimum exactly for each fixed row and prove a quantitative estimate in the necessary direction.

**Connection to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice), the assertion for all lengths is also equivalent to qualitative solvability of the augmented problems with the fixed singular generator. The tests below give reductions. A bound uniform in the depth of the two trees in [Definition 23.1.1](#definition-the-affine-tree-test), or the vanishing required in [Definition 23.1.3](#definition-the-three-point-test), is still needed.

<a id="subsection-two-tree-tests-the-exact-support-condition"></a>

### (i) The exact support condition

Use normalized product Haar measure on $\mathbb T^p\times\mathbb T^q$, with variables $\xi_1,\ldots,\xi_p$ and $\eta_1,\ldots,\eta_q$. An integer vector is allowed if it is zero or its *last* nonzero coordinate is positive. Let ${\mathcal L}$ be the bounded functions supported in Fourier series on pairs of allowed vectors. In each group this uses the lexicographic order read from the end. There is no bound on the earlier coordinates and they can be negative.

For any integrable function $f$ denote by $f_{ij}$ its mean over variables after the first $i$ in the first group and the first $j$ in the second. Thus $f_{00}$ is constant. In the test $f$ is a trigonometric polynomial row in ${\mathcal L}$. Require every nonzero vector in either group on its support to have last nonzero coordinate exactly 1. Equivalently a new difference in each group has the form

<a id="equation-two-tree-tests-the-exact-support-condition"></a>

$$
f_{ij}-f_{i-1,j}=\xi_i A_{ij},\qquad
  f_{ij}-f_{i,j-1}=\eta_j B_{ij},
\tag{23.1.1}
$$

 where the first coefficient is independent of $\xi_i$ and the second of $\eta_j$. Each identity is used when its indices exist.

<a id="definition-the-affine-tree-test"></a>

#### Definition 23.1.1. The affine tree test

 Fix any function $\lambda(\delta)$ with $0<\lambda(\delta)\le\delta/4$. For each $\delta$, require the following for all finite $p,q$. If

<a id="equation-two-tree-tests-the-exact-support-condition-2"></a>

$$
\begin{gathered}
  \delta\le |f_{ij}|\le1\quad(0\le i\le p,\ 0\le j\le q),\\
 {\left\|A_{ij}\right\|_{\infty}},\ {\left\|B_{ij}\right\|_{\infty}}\le\lambda(\delta),
 \end{gathered}
\tag{23.1.2}
$$

 then a column $g\in\mathcal L^m$ exists with

$$
fg=1\quad\text{a.e.},\qquad {\left\|g\right\|_{\infty}}\le C_\delta .
$$

 The constant can depend on $m,\delta$ and the fixed choice of $\lambda$. No affineness is required of the solution.

<a id="theorem-the-exact-support-condition"></a>

#### Theorem 23.1.2.

 The condition in [Definition 23.1.1](#definition-the-affine-tree-test) is equivalent to the assertion in [§23.1](#section-two-tree-tests), for each fixed $m$. It suffices even to use $p=q$.

<a id="subsection-two-tree-tests-checking-the-whole-bidisk-after-substitution"></a>

### (ii) Checking the whole bidisk after substitution

Fix the data of [Definition 23.1.1](#definition-the-affine-tree-test). For integers $L$ tending to infinity substitute

<a id="equation-two-tree-tests-checking-the-whole-bidisk-after-substitution"></a>

$$
\xi_i=z^{L^{i-1}},\qquad \eta_j=w^{L^{j-1}}.
\tag{23.1.3}
$$

 For every vector on the finite support the sign of the resulting exponent is eventually the sign of its last nonzero coordinate, with zero sent to zero. Thus the result is a polynomial row $F_L$ of norm at most one, by the torus bound.

We claim that for all sufficiently large $L$,

<a id="equation-two-tree-tests-checking-the-whole-bidisk-after-substitution-2"></a>

$$
|F_L|\ge\delta/3\quad\text{on }\overline{\mathbb D}^2.
\tag{23.1.4}
$$

 Consider any sequence $(z_L,w_L)$, passing to a subsequence to make all the powers in [(23.1.3)](#equation-two-tree-tests-checking-the-whole-bidisk-after-substitution) converge. In each group there is an initial string of limiting values on the circle, followed by at most one further value of modulus strictly between zero and one, and then only zeros. Indeed each next power is the $L$-th power of its predecessor.

For a monomial whose last nonzero coordinate in one group occurs where the limiting value is zero, the *whole* factor for that group tends to zero. The combined exponent is at least half the largest power of $L$ occurring there, for large $L$. This handles all the negative earlier indices even at zero. Otherwise the earlier factors have limits of modulus one and the last exponent is 1.

It follows that the limiting value is a partial mean $f_{ij}$ evaluated on histories of unit moduli with possibly a final disk value in each group. Drop a final interior value by replacing it by zero, which takes the previous mean by [(23.1.1)](#equation-two-tree-tests-the-exact-support-condition). The difference has norm at most $\lambda(\delta)$, even when the other group also has an interior final value, by the maximum principle in that variable. Dropping both changes the value by at most $2\lambda(\delta)\le\delta/2$. This proves [(23.1.4)](#equation-two-tree-tests-checking-the-whole-bidisk-after-substitution-2) by contradiction.

The bidisk assertion supplies solutions $G_L$ to the rows $F_L$ with a common norm bound. We next separate their coefficients.

<a id="subsection-two-tree-tests-recovering-both-fourier-conditions"></a>

### (iii) Recovering both Fourier conditions

Let $\pi_L$ be the map [(23.1.3)](#equation-two-tree-tests-checking-the-whole-bidisk-after-substitution) on $\mathbb T^2$. The images of Haar measure under $\pi_L$ converge weakly to product Haar measure $\sigma$. Indeed for any fixed nonconstant monomial at least one of the two resulting exponents is eventually nonzero. Trigonometric polynomial approximation proves the assertion for continuous tests.

Send the boundary functions $G_L$ times Haar measure through $\pi_L$ as vector measures. One may use the weak-star boundary limit of radial dilations, so the trace has only nonnegative frequencies and the equation holds there by polynomial multiplication. A weak-star limit along a subsequence is $g{\,d}\sigma$ with ${\left\|g\right\|_{\infty}}\le C(m,\delta/3)$. In fact the pairing of the limit with each continuous row $a$ is bounded in modulus by $C(m,\delta/3)\int |a|{\,d}\sigma$. Testing with multiples of $f$ gives $fg=1$.

At each forbidden pair of indices the pushed coefficient uses a negative index of $G_L$ in at least one coordinate for all large $L$. Consequently $g\in\mathcal L^m$, proving necessity. $\square$

**Why two groups matter.** In the converse we approximate powers of the disk coordinates by processes of the form [(23.1.1)](#equation-two-tree-tests-the-exact-support-condition). A positive power in the first group multiplied by *any* function of the second group will still give zero mean against $g$, provided that power has mean zero. This follows from the support in the first group. The corresponding condition in the other group is independent. If one interleaves the two lists and asks for the last nonzero coordinate of the combined list to be positive, that reasoning no longer works.

For instance, in the order $\xi_1,\eta_1$ the function $\bar\xi_1\eta_1$ is allowed by the combined order. Its product with $\xi_1\bar\eta_1$ has mean one. The proof below needs this mean to vanish whenever the first factor in the product is a solution component and the second is such a test.

<a id="subsection-two-tree-tests-keeping-powers-affine"></a>

### (iv) Keeping powers affine

Fix a polynomial row $F$ of degree at most $d\ge1$ in each variable satisfying the bounds in [§23.1](#section-two-tree-tests). For an integer $K\to\infty$ put $h=1/K,\ T=K^3,\ \sigma=K^{-1/2}$. Here $\sigma$ is an error tolerance. In the first group run a walk $X_0=0$ and store $P_i^0=1,\ P_0^l=0$ for $1\le l\le d$. At step $i$ set

<a id="equation-two-tree-tests-keeping-powers-affine"></a>

$$
\begin{aligned}
 e_{i-1}&=\max_{1\le l\le d}|P_{i-1}^l-X_{i-1}^l|,\\
 D_i&=h\,u(|X_{i-1}|)v(e_{i-1}),\qquad X_i=X_{i-1}+D_i\xi_i,\\
 P_i^l&=P_{i-1}^l+l X_{i-1}^{l-1}D_i\xi_i\quad(1\le l\le d).
 \end{aligned}
\tag{23.1.5}
$$

 Use continuous cutoffs in $[0,1]$. Take $u=1$ through $1-2h$ and zero from $1-h$, and $v=1$ through $\sigma/2$ and zero from $\sigma$, with linear transitions. Then $|X_i|\le1$ and

<a id="equation-two-tree-tests-keeping-powers-affine-2"></a>

$$
|P_i^l-X_i^l|\le\sigma+C_d h^2
\tag{23.1.6}
$$

 on *every* history, since each error changes by at most $C_d D_i^2$ and all increments stop once the threshold is reached.

**The walk approaches the circle.** We have ${\mathbb E}\sum_{i=1}^T D_i^2={\mathbb E}|X_T|^2\le1$ by independence and the zero mean of $\xi_i$. Each difference $P_i^l-X_i^l$ is a martingale with squared terminal norm at most $C_d{\mathbb E}\sum D_i^4\le C_d h^2$, since all positive powers of $\xi_i$ have zero mean. Its maximum exceeds or equals $\sigma/2$ with probability at most $4 C_d h^2/\sigma^2$, by stopping at the first such time and using the submartingale of squared moduli.

<a id="subsection-two-tree-tests-controlling-every-partial-mean"></a>

### (v) Controlling every partial mean

The probability that $|X_i|$ never exceeds $1-2h$ and that all errors stay below $\sigma/2$ is at most $1/(Th^2)$, by summing the squared increments on this event. So the walk hits $|X|>1-2h$ by time $T$ with probability tending to one. Stopping the submartingale $|X_i|^2$ at the first hit or time $T$ gives ${\mathbb E}|X_T|^2\to1$. Since ${\mathbb E} X_T^l=0$ for *all* positive integers $l$, the laws converge weakly to Haar measure on ${\mathbb T}$. Indeed every limit is supported on the circle and is determined there by these moments and their conjugates.

Use an independent copy $Y_j,Q_j^l$ in the second group. For $F=\sum c_{ab} z^a w^b$ form

$$
f_{ij}=\sum c_{ab} P_i^a Q_j^b .
$$

 These are precisely the partial means of $f_{TT}$ and satisfy [(23.1.1)](#equation-two-tree-tests-the-exact-support-condition). Uniformly in $i,j$, [(23.1.6)](#equation-two-tree-tests-keeping-powers-affine-2) gives

<a id="equation-two-tree-tests-controlling-every-partial-mean"></a>

$$
|f_{ij}-F(X_i,Y_j)|\le C_F(\sigma+h^2),
        \qquad |A_{ij}|,\ |B_{ij}|\le C_F h .
\tag{23.1.7}
$$

 Constants in this approximation may depend on the fixed polynomial.

**Polynomial approximation of the histories.** All the coefficients $l X_{i-1}^{l-1}D_i$ in [(23.1.5)](#equation-two-tree-tests-keeping-powers-affine) are continuous functions of finitely many past circles. Approximate these coefficients by trigonometric polynomials on those circles and use their sums of increments to replace $P_i^l$, and likewise $Q_j^l$. For fixed $K$ all lists are finite, so one can make the new partial means $\widetilde f_{ij}$ differ from $f_{ij}$ by at most $h$ throughout. Each new increment still has [(23.1.1)](#equation-two-tree-tests-the-exact-support-condition). Apply the condition in [Definition 23.1.1](#definition-the-affine-tree-test) to $\widetilde f_{TT}/2$ with lower bound $\delta/4$. All of [(23.1.2)](#equation-two-tree-tests-the-exact-support-condition-2) holds for large $K$, including the prescribed arbitrarily small positive bound on the increments.

<a id="subsection-two-tree-tests-recovering-a-bounded-analytic-column"></a>

### (vi) Recovering a bounded analytic column

After rescaling the resulting columns we have $g_K\in\mathcal L^m$ of uniformly bounded norm $B$, depending only on $m,\delta$ and the chosen $\lambda$, and

<a id="equation-two-tree-tests-recovering-a-bounded-analytic-column"></a>

$$
{\left\|F(X_T,Y_T)g_K-1\right\|_{\infty}}\longrightarrow0 .
\tag{23.1.8}
$$

 Send $g_K$ times product Haar measure through the endpoint map $(X_T,Y_T)$ into $\overline{\mathbb D}^2$. As in [§23.1(iii)](#subsection-two-tree-tests-recovering-both-fourier-conditions), a subsequential weak-star limit is $G$ times torus Haar measure, ${\left\|G\right\|_{\infty}}\le B$, because the two walk laws converge independently. From [(23.1.8)](#equation-two-tree-tests-recovering-a-bounded-analytic-column) it follows that $FG=1$ almost everywhere on the torus.

Fix $a>0$ integral. The function $X_T^a$ is the sum of its successive changes. Each change is a polynomial in the newest variable with no constant term and continuous coefficients in the past, by the binomial formula in [(23.1.5)](#equation-two-tree-tests-keeping-powers-affine). Hence its spectrum is strictly positive in the stated order. Approximation of the coefficients shows that

$$
{\mathbb E}[X_T^a H(Y_T)g_K]=0
                           \qquad(H\in C({\overline{\mathbb D}})).
$$

 Indeed a forbidden first-group frequency would be needed in $g_K$ for a constant term. This also holds with the two walks interchanged. In the limit take both powers and conjugate powers for $H$. Thus every Fourier coefficient of $G$ having a negative index in at least one variable vanishes.

Product Poisson extension gives a bounded holomorphic column of norm at most $B$ whose product with $F$ is 1 by the Fourier identity. This proves sufficiency for polynomials. $\square$

**General data.** Approximate radial dilations of any row in [§23.1](#section-two-tree-tests) uniformly by polynomials. After dividing by 2, use the polynomial result with lower bound $\delta/4$ for sufficiently good approximations. A rescaling and a locally uniform subsequential limit give the required solution. This completes [Theorem 23.1.2](#theorem-the-exact-support-condition).

<a id="subsection-two-tree-tests-only-one-moment-per-branching"></a>

### (vii) Only one moment per branching

Now use $h=1/K,\ T=K^3$ with integer $K\ge3$. Take two independent lists $\xi_i,\eta_j$ of independent uniform cube roots of unity, each of length $T$. Use

$$
X_0=0,\qquad X_i=X_{i-1}+D_i\xi_i,\quad
             D_i=h\,{\bf1}_{\{|X_{i-1}|<1-h\}},
$$

 and the identical rule for $Y$ with the $\eta$'s. Write $Z=(X_T,Y_T)$. The entire tree is finite. For a column $g$ assigned to pairs of leaves set

<a id="equation-two-tree-tests-only-one-moment-per-branching"></a>

$$
\begin{aligned}
  A_i(g)&={\mathbb E}[\xi_i g\mid \xi_1,\ldots,\xi_{i-1},\ \text{all }\eta],\\
  B_j(g)&={\mathbb E}[\eta_j g\mid \eta_1,\ldots,\eta_{j-1},\ \text{all }\xi],\\
  E_K(g)&=\sum_{i=1}^T {\mathbb E}|A_i(g)|^2+
                         \sum_{j=1}^T {\mathbb E}|B_j(g)|^2 .
 \end{aligned}
\tag{23.1.9}
$$

 For a polynomial row in [§23.1](#section-two-tree-tests) and $R>1/\delta$, define

<a id="equation-two-tree-tests-only-one-moment-per-branching-2"></a>

$$
\boxed{\quad\mathcal E_K(F,R)=
        \min\{E_K(g): F(Z)g=1,\quad |g|\le R\}.\quad}
\tag{23.1.10}
$$

 Constraints hold at every pair of leaves. The feasible set is nonempty since $F(Z)^*/|F(Z)|^2$ works. It is compact and convex.

<a id="definition-the-three-point-test"></a>

#### Definition 23.1.3. The three-point test

 For each $\delta$ require some $R=R(m,\delta)>1/\delta$ for which $\liminf_{K\to\infty}\mathcal E_K(F,R)=0$ for every such polynomial row $F$.

<a id="theorem-only-one-moment-per-branching"></a>

#### Theorem 23.1.4.

 The condition in [Definition 23.1.3](#definition-the-three-point-test) is equivalent to the assertion in [§23.1](#section-two-tree-tests). In fact the limit in [(23.1.10)](#equation-two-tree-tests-only-one-moment-per-branching-2) exists, with the exact formula in [§23.1(viii)](#subsection-two-tree-tests-two-negative-fourier-projections). One may equivalently require $\mathcal E_K(F,R)\le C_{m,\delta}(d/K)^2$ for all $K\ge3$ and all such rows of degrees at most $d\ge1$ in each variable, allowing a change of $R$.

<a id="subsection-two-tree-tests-two-negative-fourier-projections"></a>

### (viii) Two negative Fourier projections

On the torus let $P_z^-,P_w^-$ denote the orthogonal projections to strictly negative indices in the respective variable, with no restriction on the other index. We claim that

<a id="equation-two-tree-tests-two-negative-fourier-projections"></a>

$$
\lim_{K\to\infty}\mathcal E_K(F,R)=
 \min_{\substack{FG=1\ {\rm a.e.\ on}\ \mathbb T^2\\ |G|\le R}}
     \left(\left\|P_z^-G\right\|_2^2+\left\|P_w^-G\right\|_2^2\right).
\tag{23.1.11}
$$

 The minimum on the right exists by weak compactness of the bounded closed convex feasible set in $L^2$ and weak lower semicontinuity. It vanishes exactly when a bounded analytic solution of norm at most $R$ exists, by product Poisson extension and conversely by taking weak-star boundary values.

**Discrete projections.** In the space of leaf functions with the probability $L^2$ norm, put

$$
P_X^-g=\sum_i\bar\xi_i A_i(g),\qquad
                P_Y^-g=\sum_j\bar\eta_j B_j(g).
$$

 The summands in the first expression are the orthogonal projections onto the mutually orthogonal spaces of $\bar\xi_i$ times arbitrary functions of the variables in the conditioning of $A_i$. For two different indices integrate first over the later variable. The second expression has the same property. Hence [(23.1.9)](#equation-two-tree-tests-only-one-moment-per-branching) equals $\left\|P_X^-g\right\|_2^2+\left\|P_Y^-g\right\|_2^2$.

**The laws.** Again ${\mathbb E}\sum D_i^2\le1$, so the probability of not stopping by time $T$ is at most $1/(Th^2)$. On stopping the endpoint has modulus at least $1-h$. For each positive integer $l$, ${\left|{\mathbb E} X_T^l\right|}\le C_l{\mathbb E}\sum D_i^3\le C_l h$. Indeed the first two powers of the new phase have zero mean in the binomial expansion. As in [§23.1(v)](#subsection-two-tree-tests-controlling-every-partial-mean) this proves weak convergence of the laws of $Z$ to torus Haar measure.

<a id="subsection-two-tree-tests-a-monomial-and-its-conjugate"></a>

### (ix) A monomial and its conjugate

For a trigonometric polynomial $a$ on $\mathbb T^2$ denote by $a[Z]$ the result of replacing positive powers by the corresponding powers of the endpoints and negative powers by conjugate powers. Then

<a id="equation-two-tree-tests-a-monomial-and-its-conjugate"></a>

$$
\left\|P_X^-(a[Z])-(P_z^-a)[Z]\right\|_2\longrightarrow0,
\tag{23.1.12}
$$

 and likewise in the other coordinate.

**Proof.** For $l\ge1$ subtract the linear terms from the increments of $X_i^l$. Each difference has size at most $C_l D_i^2$ and conditional mean at most $C_l D_i^3$ in modulus. The centered differences have squared norm of their sum at most $C_l{\mathbb E}\sum D_i^4\le C_l h^2$, by martingale orthogonality. The sum of the conditional means has $L^1$ norm at most $C_l h$ and is bounded by $C_l T h^3=C_l$, so tends to zero in $L^2$. It follows that

$$
X_T^l=\sum_i l X_{i-1}^{l-1}D_i\xi_i+o_{L^2}(1).
$$

 The sum is killed by $P_X^-$, since ${\mathbb E}\xi_i^2=0$. Its conjugate is fixed by that projection. The constant is killed. Multiplication by any monomial in the second endpoint or its conjugate does not change these statements. Linearity proves [(23.1.12)](#equation-two-tree-tests-a-monomial-and-its-conjugate). $\square$

**Lower bound in [(23.1.11)](#equation-two-tree-tests-two-negative-fourier-projections).** Take minimizers $g_K$ along a subsequence realizing the lower limit. Push the columns $g_K$ times the probabilities to the endpoints. As before a subsequential limit is a feasible $G$ times Haar measure. Self-adjointness and [(23.1.12)](#equation-two-tree-tests-a-monomial-and-its-conjugate) give, for every trigonometric test column,

$$
{\mathbb E}\langle P_X^-g_K,a[Z]\rangle\longrightarrow
                         \int_{\mathbb T^2}\langle P_z^-G,a\rangle{\,d} m ,
$$

 using inner products linear in the first entry and product Haar measure $m$ in this formula. Use two test columns for the pair of projections. Their joint $L^2$ norm at the endpoints converges to the torus norm by convergence of the laws. Cauchy–Schwarz and density give the claimed lower bound.

<a id="subsection-two-tree-tests-continuous-feasible-columns-suffice"></a>

### (x) Continuous feasible columns suffice

On $\overline{\mathbb D}^2$ write $p=F^*/|F|^2$, with $|p|\le1/\delta<R$. Every feasible $G$ on $\mathbb T^2$ in [(23.1.11)](#equation-two-tree-tests-two-negative-fourier-projections) is an $L^2$ limit of restrictions of continuous $H$ satisfying

<a id="equation-two-tree-tests-continuous-feasible-columns-suffice"></a>

$$
FH=1,\quad |H|\le R\quad\text{on }\overline{\mathbb D}^2 .
\tag{23.1.13}
$$

 To see this, approximate $G$ in $L^2$ by trigonometric polynomials and extend each continuously by conjugate powers as in [§23.1(ix)](#subsection-two-tree-tests-a-monomial-and-its-conjugate). At each point project onto the closed convex set of columns satisfying [(23.1.13)](#equation-two-tree-tests-continuous-feasible-columns-suffice) there. This projection is continuous in the point and the input $v$. Indeed write

$$
u=(I-pF)v,\qquad H=p+
            \min\left\{1,\frac{\sqrt{R^2-|p|^2}}{|u|}\right\}u ,
$$

 taking the added vector zero when $u=0$. This follows by orthogonal projection to the affine plane followed by projection to the ball in that plane. At each fixed boundary point the projection is nonexpansive and fixes $G$ almost everywhere. This proves the approximation statement.

For any such $H$, take $g_K=H(Z)$. For a trigonometric polynomial $a$ close to the trace of $H$ in $L^2$, the squared distance between $g_K$ and $a[Z]$ converges to the same squared distance on the torus, by continuity. Using [(23.1.12)](#equation-two-tree-tests-a-monomial-and-its-conjugate), contractivity of the projections, and then arbitrarily close approximations gives

$$
E_K(H(Z))\longrightarrow
                         \left\|P_z^-H\right\|_2^2+\left\|P_w^-H\right\|_2^2 .
$$

 The $g_K$ are feasible. First take the upper limit of the minima and then approximate a minimizer in [(23.1.11)](#equation-two-tree-tests-two-negative-fourier-projections), proving equality. $\square$

**Consequence.** Equation [(23.1.11)](#equation-two-tree-tests-two-negative-fourier-projections) and polynomial approximation on smaller bidisks as in [§23.1(vi)](#subsection-two-tree-tests-recovering-a-bounded-analytic-column) already prove the qualitative equivalence in [Theorem 23.1.4](#theorem-only-one-moment-per-branching). The number of leaves is exponential in $K^3$. Equation [(23.1.10)](#equation-two-tree-tests-only-one-moment-per-branching-2) is intended as a finite inequality for proof.

<a id="subsection-two-tree-tests-time-spent-near-the-circle"></a>

### (xi) Time spent near the circle

We give the quantitative necessity in [Theorem 23.1.4](#theorem-only-one-moment-per-branching). The following estimates take account of stopping. For $0<\theta\le1$ define

$$
s(z)=1+\theta-|z|^2,\qquad
           W_b=\sum_{i=1}^T D_i^2\,s(X_{i-1})^{-b-2}.
$$

 For $b=1,2$ and $h\le c\theta$ for a sufficiently small absolute $c>0$, we claim

<a id="equation-two-tree-tests-time-spent-near-the-circle"></a>

$$
{\mathbb E} W_b\le C\theta^{-b},\qquad
                         \left\|W_b\right\|_2\le C\theta^{-b}.
\tag{23.1.14}
$$

 Take $v(z)=s(z)^{-b}$. At $z=X_{i-1}$, the conditional expectation of $v(z+D_i\xi_i)-v(z)$ equals

$$
D_i^2\big(b s^{-b-1}+b(b+1)|z|^2s^{-b-2}\big)
                                   +O(D_i^3 s^{-b-3}).
$$

 The two uniform root moments remove the linear and pure quadratic terms. The mixed term is $D_i^2\partial_z\partial_{\bar z}v$. On the segment of the step the denominator is comparable to $s(z)$, since its change is at most $3h$. This proves the remainder bound by third derivatives.

Since $s(z)+|z|^2\ge1$, the expectation is at least $c_1 D_i^2 s^{-b-2}$ for $c$ small. Telescoping and $v\le\theta^{-b}$ give the first estimate, also conditionally for the sum of all later terms at any node. If $w_i$ is the $i$-th summand of $W_b$, then $w_i$ is known before step $i$. Thus

$$
{\mathbb E} W_b^2\le2\sum_i{\mathbb E}\left(w_i\sum_{j\ge i}w_j\right)
                       \le C\theta^{-b}{\mathbb E} W_b .
$$

 This proves [(23.1.14)](#equation-two-tree-tests-time-spent-near-the-circle). $\square$

<a id="subsection-two-tree-tests-how-the-degree-enters"></a>

### (xii) How the degree enters

Suppose that $F$ has a holomorphic solution $G$ bounded by $R$ on the larger bidisk of radius $1+\theta$. Take $g=G(Z)$. In the first group hold the entire second walk fixed. The first three derivatives of $G(z,Y_T)$ are bounded by $C R s(z)^{-l}$, $1\le l\le3$, by Cauchy's estimates since $s(z)\le 2(1+\theta-|z|)$.

For $h\le c\theta$, subtract the first order term from each increment of $G(X_i,Y_T)$. The difference is bounded by $C R D_i^2 s^{-2}$ with $s=s(X_{i-1})$. Its conditional mean has norm at most $C R D_i^3 s^{-3}$, since the second phase moment vanishes. As in [(23.1.12)](#equation-two-tree-tests-a-monomial-and-its-conjugate), the linear parts and initial value are killed by $P_X^-$. The squared norm of the sum of the centered differences is bounded by $C R^2 h^2{\mathbb E} W_2$. The sum of the conditional means has $L^2$ norm at most $C R h\left\|W_1\right\|_2$. Apply [(23.1.14)](#equation-two-tree-tests-time-spent-near-the-circle) and repeat with the other walk. This gives

<a id="equation-two-tree-tests-how-the-degree-enters"></a>

$$
E_K(g)\le C R^2 (h/\theta)^2 .
\tag{23.1.15}
$$

 For $h>c\theta$ use contractivity and $E_K(g)\le2R^2$.

**Under the bidisk assertion.** For degree at most $d\ge1$ in each variable, polynomial reversal bounds $|F|$ by $(1+\theta)^{2d}$ on the larger bidisk. Bernstein's inequality on that bidisk bounds the two partial derivatives by $d(1+\theta)^{2d}$, by scalar testing. Take $\theta=\delta/(32d)$. Comparison to the radial projections coordinate by coordinate shows $\delta/2\le |F|\le 2$ there. By scaling, the asserted bidisk estimate therefore provides $G$ with norm $R=R(m,\delta)$ there, increased to exceed $1/\delta$. Equation [(23.1.15)](#equation-two-tree-tests-how-the-degree-enters) proves the rate claimed in [§23.1(vii)](#subsection-two-tree-tests-only-one-moment-per-branching). $\square$

Thus any proof of the vanishing in [Definition 23.1.3](#definition-the-three-point-test) with a uniform $R$ would automatically give this rate after a possible change of that bound. No estimate tending to zero for all rows with $R$ depending only on $m,\delta$ has been obtained here.

<a id="section-a-positive-fraction-of-a-tree"></a>

## 23.2. A positive fraction of a tree

One may stop the first tree early on many histories if a fixed positive fraction reach the end. The decision is independent of the second tree, and the equation must be solved even on the stopped histories. The second criterion permits a scalar denominator in one variable.

Fix the number $m$ of generators. We give two tests equivalent to the full bidisk corona theorem for that $m$. One of them only asks to solve on a stopped part of a product of two finite lists of circles. The other allows a scalar denominator with arbitrary zeros in one variable.

**Positive probability.** In the two-list formulation one may stop reading the first list early, provided a fixed positive fraction of its histories reach the very end. The stopping decision cannot depend on the second list. One needs a bounded analytic solution for the stopped row, including on the histories where it stops early.

The proof is quantitative. Repeat the local construction on each continuation. A scalar outer function in the first list gives small weight to each early stop. Combining a fixed number of successive local solutions at a time then gives a contraction. No estimate grows with the total number of stops.

**A scalar denominator.** It suffices that the ideal of each row satisfying the corona condition contain *some nonzero* bounded holomorphic function of the first coordinate alone. No uniform estimate for the denominator or its coefficients is required. Equivalently one can ask for a holomorphic solution with a finite logarithmic mean in that coordinate, taking a supremum in the other one first.

**Scope.** The equivalence for [Definition 23.2.1](#definition-the-positive-probability-stopping-test) is proved in [§23.2(i)](#subsection-a-positive-fraction-of-a-tree-the-two-lists-and-their-means)–[§23.2(vi)](#subsection-a-positive-fraction-of-a-tree-a-partition-and-its-error). [§23.2(vii)](#subsection-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale) gives a sufficient condition using Hilbert space variation and explains why ordinary slice estimates do not give the hypothesis. [§23.2(xi)](#subsection-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal) proves the scalar denominator criterion [Theorem 23.2.3](#theorem-a-scalar-function-in-the-ideal) by a rescaling argument of the type used for [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). [§23.2(xiv)](#subsection-a-positive-fraction-of-a-tree-allowing-sums-of-products)–[§23.2(xviii)](#subsection-a-positive-fraction-of-a-tree-a-simultaneous-extension-of-the-distance-identity) extend the scalar denominator criterion to larger classes of functions. Neither test is verified for general rows here.

<a id="subsection-a-positive-fraction-of-a-tree-the-two-lists-and-their-means"></a>

### (i) The two lists and their means

Take independent Haar circles

$$
X=(\xi_1,\ldots,\xi_n),\qquad Y=(\eta_1,\ldots,\eta_l).
$$

 Write $h_{ij}$ for the mean after retaining the first $i,j$ variables. Bounded functions are called analytic if each list separately has Fourier indices that are either zero or have positive last nonzero entry. Equivalently, when the other list is fully exposed, the means at each step are boundary values of analytic functions in the newest circle. Use the algebra ${\mathcal L}$ of these functions with the essential supremum norm. The partial means are multiplicative on ${\mathcal L}$, by successive one-variable disk means. All column and row norms are Euclidean.

Use the rows of [Definition 23.1.1](#definition-the-affine-tree-test). Specifically $f$ is a trigonometric polynomial row in $\mathcal L^m$ with

<a id="equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means"></a>

$$
\begin{gathered}
   \delta\le |f_{ij}|\le1,\qquad
   f_{ij}-f_{i-1,j}=\xi_i A_{ij},\qquad
   f_{ij}-f_{i,j-1}=\eta_j B_{ij},\\
                   |A_{ij}|,\ |B_{ij}|\le\lambda(\delta).
 \end{gathered}
\tag{23.2.1}
$$

 The coefficients are independent of the displayed new circle. Fix any $0<\lambda(\delta)\le\delta/4$. The lower and upper bounds are for every prefix, including empty lists. Use both lists of arbitrary finite lengths.

<a id="definition-the-positive-probability-stopping-test"></a>

#### Definition 23.2.1. The positive-probability stopping test

 For each $\delta>0$ there are $K\ge1,\ 0<p\le1$ such that for each row [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means) there exist an $X$-stopping time $\tau$ and a column $U\in\mathcal L^m$ with

<a id="equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means-2"></a>

$$
{\mathbb P}(\tau=n)\ge p,\qquad f_{\tau,l}U=1,\qquad
                    {\left\|U\right\|_{\infty}}\le K .
\tag{23.2.2}
$$

 Here $\{\tau=i\}$ uses only $\xi_1,\ldots,\xi_i$. We may require $U$ stopped at $\tau$ by taking the stopped mean, which is multiplicative. The assertion includes the case of an empty first list, with no steps to take.

<a id="subsection-a-positive-fraction-of-a-tree-restoring-every-continuation"></a>

### (ii) Restoring every continuation

<a id="theorem-restoring-every-continuation"></a>

#### Theorem 23.2.2.

 The condition in [Definition 23.2.1](#definition-the-positive-probability-stopping-test) is equivalent to the full uniform corona bound for [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means). The latter is equivalent to the bidisk corona theorem at the same fixed row length, by the condition in [Definition 23.1.1](#definition-the-affine-tree-test) and the equivalence of qualitative and uniform bounds in [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice). Necessity of [(23.2.2)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means-2) for [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means) is immediate by taking $\tau=n$.

**The estimate.** For sufficiency we give a bound depending only on $K,p$. Allow replacing $K$ by $K_0=2K$ to make measurable choices. Put

$$
\kappa=(1-p)/p,\qquad L=\lfloor\kappa\rfloor+3,\qquad
 B=(1+K_0)^L .
$$

 Choose $0<q\le1/2$ so small that

<a id="equation-a-positive-fraction-of-a-tree-restoring-every-continuation"></a>

$$
5B q^{\,L-1-\kappa}\le1/2 .
\tag{23.2.3}
$$

 Then there is a solution $fg=1$ with $g\in\mathcal L^m$ and

<a id="equation-a-positive-fraction-of-a-tree-restoring-every-continuation-2"></a>

$$
{\left\|g\right\|_{\infty}}\le 14 B q^{-\kappa}.
\tag{23.2.4}
$$

 The estimate applies more generally if [(23.2.2)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means-2) is available with jointly measurable choices on all first-list continuations of a particular row, with bound $K_0$. The affine increments in [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means) are used only to identify the bidisk test.

**What counts as a continuation.** Given $(\xi_1,\ldots,\xi_i)$, retain all of $Y$ and consider the row in the remaining $n-i$ first variables and $Y$. Its partial means are the original ones at first depths at least $i$. It still satisfies [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means). A column made on this continuation may have arbitrary measurable dependence on the fixed past. The proof will ensure analyticity in the original lists for the final column.

A column for an empty first list also follows from the one-list lemma in [§23.5](#section-stopping-rectangles). If empty lists are omitted in the test, increase $K$ to include this bound.

<a id="subsection-a-positive-fraction-of-a-tree-repeating-the-local-estimate"></a>

### (iii) Repeating the local estimate

If we start after a first-list stop $r$, use $\mathcal B_r$ for the bounded functions analytic in the remaining first list and the entire second list, with arbitrary measurable dependence on the history through $r$. Write $P_s h=h_{s,l}$ for a stopped mean with $s\ge r$ in this notation. For $s$ depending only on the first list, $P_s$ preserves $\mathcal B_r$ and is multiplicative on it. This follows by taking each successive martingale difference only if the step has not been stopped, a decision known before that step.

We will repeatedly use this fact for $r\le s$:

<a id="equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate"></a>

$$
\begin{gathered}
  d\in\mathcal B_r,\quad P_s d=0,\quad u\in\mathcal B_s\\
  \Longrightarrow\quad du\in\mathcal B_r,\qquad P_s(du)=0 .
 \end{gathered}
\tag{23.2.5}
$$

 On each piece $s=i$, $d$ has only strictly later last indices in the first list, and these have positive last entry. Products with arbitrary past dependence through $i$ and analytic tails preserve this property. Analyticity in $Y$ is preserved by multiplication and by assembly over the pieces. These assertions also follow by conditioning successively in the finite lists, without absolute Fourier convergence.

**Choices of stops.** Start with $r_0=0$ and apply [(23.2.2)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means-2) repeatedly, obtaining $r_{j-1}\le r_j$ and columns $U_j\in\mathcal B_{r_{j-1}}^m$ such that

<a id="equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate-2"></a>

$$
\begin{aligned}
    &P_{r_j}U_j=U_j,\qquad (P_{r_j} f)U_j=1,\quad |U_j|\le K_0,\\
    &{\mathbb P}(r_j=n\mid \xi_1,\ldots,\xi_{r_{j-1}})\ge p .
 \end{aligned}
\tag{23.2.6}
$$

 On an unfinished history the next stop advances by at least one step almost surely. At the start of a fresh list the event of stopping immediately is deterministic given the past, and [(23.2.6)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate-2) rules it out. Once at $n$ stay there. In particular $r_N=n$ for $N=n+1$.

<a id="subsection-a-positive-fraction-of-a-tree-measurability-and-finite-concatenation"></a>

### (iv) Measurability and finite concatenation

For [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means), at any fixed depth $i$, the remaining row depends continuously in uniform norm on the first $i$ variables. A stop and solution at one history work in a neighborhood after dividing the solution by the pairing with the new stopped row. The pairing differs from 1 by less than $1/2$ when the row changes in uniform norm by less than $1/(2K)$. This gives bound $2K$. Take a finite cover of the compact history torus and use the first available choice. The resulting rules and columns are measurable. Restricting them to the pieces of each previously chosen stop gives [(23.2.6)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate-2).

**Joining $L$ pieces.** For each $1\le j\le N$, put $b_j=\min(j+L-1,N)$. There is a column $V_j$ in $\mathcal B_{r_{j-1}}^m$ such that

<a id="equation-a-positive-fraction-of-a-tree-measurability-and-finite-concatenation"></a>

$$
(P_{r_{b_j}} f)V_j=1,\qquad
    P_{r_{b_j}} V_j=V_j,\qquad
      {\left\|V_j\right\|_{\infty}}\le B-1,\quad{\left\|1-f V_j\right\|_{\infty}}\le B .
\tag{23.2.7}
$$

 For the first piece take $U_j$. If $V$ solves through piece $i$, update it for piece $i+1$ by

$$
V+\big(1-(P_{r_{i+1}} f)V\big)U_{i+1}.
$$

 The multiplier in parentheses has mean zero at $r_i$ by multiplicativity. Formula [(23.2.5)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate) gives analyticity in the required algebra. The new pairing with $P_{r_{i+1}} f$ is exactly one and the column is stopped at $r_{i+1}$. The previous norm plus one grows by at most a factor $1+K_0$. This proves [(23.2.7)](#equation-a-positive-fraction-of-a-tree-measurability-and-finite-concatenation) by induction.

In particular at a full history where $r_{b_j}=n$ one has $fV_j=1$. We will need only a fixed $L$, even if the number of times we repeat [(23.2.6)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate-2) has no uniform bound.

<a id="subsection-a-positive-fraction-of-a-tree-giving-small-weight-to-begins-again"></a>

### (v) Giving small weight to begins again

At each piece $j$ there is a scalar $M_j$ depending only on $X$, analytic in the *original* first list, with

<a id="equation-a-positive-fraction-of-a-tree-giving-small-weight-to-begins-again"></a>

$$
\begin{gathered}
        P_{r_{j-1}}M_j=1,\qquad P_{r_j}M_j=M_j,\\
   |M_j|\le q\ \text{on }\{r_j<n\},\qquad |M_j|\le q^{-\kappa}
                          \ \text{everywhere},\\
     M_j=1\ \text{on }\{r_{j-1}=n\}.
 \end{gathered}
\tag{23.2.8}
$$

**Proof.** On each continuation use the real random variable

$$
v=(\log q)\mathbf1_{\{r_j<n\}}
                    -\kappa(\log q)\mathbf1_{\{r_j=n\}} .
$$

 Its conditional mean $\bar v$ given the starting history is nonnegative by [(23.2.6)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate-2). In fact a finishing probability $p'\ge p$ gives $\bar v=(1-p'-\kappa p')\log q\ge0$. For each step $i$ let $d_i$ be the real martingale difference of $v-\bar v$ in $X$. It vanishes except where $r_{j-1}< i\le r_j$.

Take $u_i=d_i+i_{{\mathbb C}}\widetilde d_i$, where $i_{{\mathbb C}}^2=-1$ and the tilde is the circle harmonic conjugate in the new circle $\xi_i$, normalized to have mean zero. Then $u_i$ has strictly positive frequencies there. The construction is measurable by the $L^2$ Fourier multiplier. Since $d_i$ is bounded, $\exp(u_i)$ is a bounded analytic factor with mean one in that circle. Indeed its analytic extension has real logarithm equal to the Poisson integral of $d_i$ and value 1 at the center after exponentiation.

Now $M_j=\prod_{i=1}^n\exp(u_i)$ has all the stated mean properties, by working back one variable at a time. Its modulus is $\exp(v-\bar v)$, which gives the bounds. If already finished then $v=\bar v$ on the continuation and all further differences vanish. $\square$

<a id="subsection-a-positive-fraction-of-a-tree-a-partition-and-its-error"></a>

### (vi) A partition and its error

Use the analytic weights

$$
W_0=\prod_{k=1}^N M_k,\qquad
    W_j=(1-M_j)\prod_{k=j+1}^N M_k\quad(1\le j\le N).
$$

 They sum to one by telescoping. The factor $1-M_j$ has mean zero at $r_{j-1}$. Thus $P_{r_{j-1}}W_j=0$, and [(23.2.5)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate) gives $W_j V_j\in\mathcal L^m$ even though $V_j$ can depend arbitrarily on its history up to $r_{j-1}$. Use $V_0=V_1$ and set

<a id="equation-a-positive-fraction-of-a-tree-a-partition-and-its-error"></a>

$$
H=\sum_{j=0}^N W_j V_j .
\tag{23.2.9}
$$

At a full history let $b$ be the first piece with $r_b=n$. For $j>b$ the weight is zero, and [(23.2.8)](#equation-a-positive-fraction-of-a-tree-giving-small-weight-to-begins-again) gives

<a id="equation-a-positive-fraction-of-a-tree-a-partition-and-its-error-2"></a>

$$
\begin{aligned}
     |W_b|&\le 1+q^{-\kappa},\qquad
     |W_0|\le q^{b-1-\kappa},\\
     |W_j|&\le (1+q)q^{b-1-j-\kappa}\qquad (1\le j<b).
 \end{aligned}
\tag{23.2.10}
$$

 Consequently $\sum |W_j|\le 7q^{-\kappa}$ and ${\left\|H\right\|_{\infty}}\le 7B q^{-\kappa}$.

The error $1-fH=\sum W_j(1-fV_j)$ receives no contribution from $1\le j\le b$ with $j+L-1\ge b$, by [(23.2.7)](#equation-a-positive-fraction-of-a-tree-measurability-and-finite-concatenation). The zeroth term also gives no error if $b\le L$. For the other positive indices $b-1-j\ge L-1$, and whenever the zeroth term can contribute $b-1\ge L$. By [(23.2.7)](#equation-a-positive-fraction-of-a-tree-measurability-and-finite-concatenation) and [(23.2.10)](#equation-a-positive-fraction-of-a-tree-a-partition-and-its-error-2),

$$
|1-fH|\le B q^{\,L-1-\kappa}
                        \left(q+\frac{1+q}{1-q}\right)\le1/2 .
$$

 The last inequality is [(23.2.3)](#equation-a-positive-fraction-of-a-tree-restoring-every-continuation). Divide $H$ by $fH$ using the convergent geometric series in ${\mathcal L}$. This proves [(23.2.4)](#equation-a-positive-fraction-of-a-tree-restoring-every-continuation-2). $\square$

<a id="subsection-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale"></a>

### (vii) Watching a Hilbert space martingale

Here is one sufficient condition in [Theorem 23.2.2](#theorem-restoring-every-continuation). Suppose $a_i$ is a martingale in $X$ taking values in a Hilbert space, $|a_i|\le1$. It need not be analytic. Assume that at every pair of first-list depths $r\le i$,

<a id="equation-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale"></a>

$$
\left\|f_{i,l}-f_{r,l}\right\|_{L^\infty(Y)}
                      \le \omega(|a_i-a_r|)
\tag{23.2.11}
$$

 for almost every $X$, with a common nondecreasing modulus $\omega(t)\to0$ at zero. The cost is then bounded in terms of $m,\delta,\omega$, independently of the Hilbert space, the list lengths and the polynomials.

**One piece.** After fixing a first-list history through $r$, solve $f_{r,l}u=1$ in $Y$ with bound $K_1=K_1(m,\delta)$ by the one-list lemma in [§23.5](#section-stopping-rectangles). Take $\epsilon>0$ so small that $\omega(\epsilon)K_1\le1/2$. Stop at the first $i>r$ with $|a_i-a_r|>\epsilon$, or at $n$ if no such step occurs. To handle the crossing step without a bound on the jumps of $a$, we temporarily assume that

$$
{\left\|f_{i,l}-f_{i-1,l}\right\|_{\infty}}\le1/(4K_1)
$$

 and take $\omega(\epsilon)K_1\le1/4$. Then ${\left|(P_\tau f)u-1\right|}\le1/2$ even at the stop. Consequently $u/((P_\tau f)u)$ solves the stopped equation in $\mathcal B_r$ with bound $2K_1$.

For arbitrary steps allowed in [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means) we explain below how to obtain a bound without this extra assumption. The single piece just constructed need not have a positive finishing probability. The role of the Hilbert norm is to bound the expected number of such pieces on every continuation.

<a id="subsection-a-positive-fraction-of-a-tree-a-positive-fraction-from-a-bounded-expectation"></a>

### (viii) A positive fraction from a bounded expectation

Repeat the preceding stopping rule. If $s_0=r,s_1,\ldots$ are the resulting stops, padded by the end, then

$$
{\mathbb E}\left(\sum_j |a_{s_{j+1}}-a_{s_j}|^2
           \ \middle|\ \xi_1,\ldots,\xi_r\right)
   ={\mathbb E}\left(|a_n|^2\mid\xi_1,\ldots,\xi_r\right)-|a_r|^2\le1 .
$$

 This is orthogonality of the stopped martingale differences, conditionally on the initial history. Every unfinished piece contributes more than $\epsilon^2$. Thus with conditional probability at least $1/2$ the end has been reached in $J=\lceil2/\epsilon^2\rceil+1$ pieces. Join the first $J$ local solutions by the formula of [§23.2(iii)](#subsection-a-positive-fraction-of-a-tree-repeating-the-local-estimate). This gives [(23.2.6)](#equation-a-positive-fraction-of-a-tree-repeating-the-local-estimate-2) with $p=1/2,\ K_0=(1+2K_1)^J$. The proof of [Theorem 23.2.2](#theorem-restoring-every-continuation) applies.

**Removing the extra step hypothesis.** Call step $i$ large when $\left\|A_{i,l}\right\|_{L^\infty(Y)}>1/(4K_1)$. This is known before step $i$, since the coefficient in [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means) uses only the earlier first-list variables. By [(23.2.11)](#equation-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale) applied to $i-1,i$, a large step forces $|a_i-a_{i-1}|>2\epsilon$ almost surely, on decreasing $\epsilon$ first so that $\omega(2\epsilon)K_1\le1/4$. If such a step occurs while $|a_{i-1}-a_r|\le\epsilon$, we necessarily stop at $i$.

We can use the preceding solution formula up to just before a large step, then extend it by one step as in [§23.2(ix)](#subsection-a-positive-fraction-of-a-tree-one-free-circle-and-a-list). The same stopping times and conditional probability estimate apply, with a larger fixed bound for each individual piece.

<a id="subsection-a-positive-fraction-of-a-tree-one-free-circle-and-a-list"></a>

### (ix) One free circle and a list

With the first past fixed write $B(x)=f_{i-1,l}+x A_{i,l}$, where $x=\xi_i$ and the values are rows in the algebra of the $Y$ list. On ${\left|x\right|}\le1$, every $Y$ prefix has norm at least $3\delta/4$ by [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means), and its steps have size at most $\delta/4$ by the maximum principle in $x$. The one-list lemma gives an inverse of bound $C=C(m,\delta)$ at each $x$.

There is an inverse $V(x)$ analytic in $x$ with a uniform bound depending only on $m,\delta$. Indeed take a fixed finite cover of ${\overline{\mathbb D}}$ by small disks with centers $x_a\in{\overline{\mathbb D}}$. The inverses at $x_a$ give analytic local inverses by dividing by the new pairing, using $\left\|A_{i,l}\right\|_\infty\le1$. Choose the radii in terms of $C$. Use a smooth partition of unity to get a column $v$ with $Bv=1$ and both $v,{\bar\partial} v$ bounded in terms of $C$, differentiating in $x$ only. Set $D=({\bar\partial} v)v^{\mathsf T}-v({\bar\partial} v)^{\mathsf T}$. Solve ${\bar\partial} T=D$ on the disk by the ordinary Cauchy transform entrywise, with values in the list algebra. The kernel $1/(\pi(x-u))$ has uniformly bounded area integral in modulus on the disk. The matrix $T$ is skew and $D B^{\mathsf T}={\bar\partial} v$, so $V=v-T B^{\mathsf T}$ is analytic and $BV=1$.

For the solution $g_-$ just before the step use

$$
g_+=g_-+V(1-Bg_-).
$$

 Its mean in $x$ is $g_-$, and $Bg_+=1$. Thus we can take this step and stop, with a uniform bound. All choices are measurable by the one-list formulas, fixed cover and integration. The same mean compatibility holds at the ordinary steps by the geometric series. This finishes the proof under [(23.2.11)](#equation-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale) for the full step range in [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means). $\square$

<a id="subsection-a-positive-fraction-of-a-tree-why-the-norm-in-the-second-list-matters"></a>

### (x) Why the norm in the second list matters

Condition [(23.2.11)](#equation-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale) does not follow just from boundedness of the row. For instance take $m=2$. Fix $0<b<\min(\lambda(1/2),1/4)$. On the circle choose $n$ points $\zeta_i$ with disjoint small neighborhoods. Let

$$
p_i(\eta)=\eta\left(\frac{1+\bar\zeta_i\eta}{2}\right)^D .
$$

 For large enough $D$ each has modulus at most $1/n$ outside its neighborhood. Hence $\sum |p_i|\le2$, while each has supremum one.

To retain the affine last-step rule in $Y$, use two variables there and put

$$
f=\left(\frac12,\ \frac b2\,\eta_2
                                  \sum_{i=1}^n \xi_i p_i(\eta_1)\right).
$$

 The row meets [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means) with $\delta=1/2$. Every first step changes it by exactly $b/2$ in the $Y$ supremum norm. A fixed modulus as in [(23.2.11)](#equation-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale) would force a fixed positive lower bound for $|a_i-a_{i-1}|$ almost surely at every step. The square variation identity would fail for large $n$. In this example the row has an immediate inverse from its constant entry.

In contrast, using $L^2(Y)$ on the left of [(23.2.11)](#equation-a-positive-fraction-of-a-tree-watching-a-hilbert-space-martingale) would always permit $a_i=f_{i,l}$ as a Hilbert space martingale. A small $L^2$ change need not allow division by the new pairing in the analytic algebra of $Y$. The proof requires uniform control of that pairing, or a substitute for it.

The stopping test [Definition 23.2.1](#definition-the-positive-probability-stopping-test) itself has no Hilbert space variation hypothesis. The unsolved part there is to find a stopped solution of uniform cost with a positive finishing probability for all [(23.2.1)](#equation-a-positive-fraction-of-a-tree-the-two-lists-and-their-means).

<a id="subsection-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal"></a>

### (xi) A scalar function in the ideal

<a id="theorem-a-scalar-function-in-the-ideal"></a>

#### Theorem 23.2.3.

 For every bounded holomorphic row $F$ of length $m$ on $\mathbb D^2$ with $\inf|F|>0$, ask for

<a id="equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal"></a>

$$
a\in H^\infty({\mathbb D}),\quad a\not\equiv0,\quad
     U\in H^\infty(\mathbb D^2)^m,\qquad F(z,w)U(z,w)=a(z).
\tag{23.2.12}
$$

 As in [§10.2(i)](cofactors-and-the-analytic-correction.md#subsection-angular-differences-and-an-obstruction-on-an-isometric-obstruction-in-the-quotient), this is equivalent to the full qualitative bidisk corona assertion at the same length. The hypothesis in the test is for all rows, and the proof changes the row before applying [(23.2.12)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal).

**An equivalent formulation.** One may instead ask for a holomorphic solution $F G=1$ satisfying

<a id="equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal-2"></a>

$$
\liminf_{r\uparrow1}\int_{\mathbb T}
          {\log^{+}}\!\left(\sup_{w\in{\mathbb D}}|G(r\zeta,w)|\right)
                            {\,d} m_{{\mathbb T}}(\zeta)<\infty.
\tag{23.2.13}
$$

 Here $m_{{\mathbb T}}$ is normalized arc length. In fact [(23.2.13)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal-2) gives [(23.2.12)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal) with a zero-free denominator. Choose radii realizing a finite bound. The measures in [(23.2.13)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal-2) have a weak-star convergent subsequence with finite positive limit $\rho$. For each fixed $w$, apply the Poisson majorant on those disks to the subharmonic function ${\log^{+}} |G(z,w)|$. The same Poisson integral $P\rho(z)$ majorizes all these functions on passing to the limit. Taking the exponential of minus a holomorphic function with real part $P\rho$ gives $a$, and $|aG|\le1$. Conversely the full assertion implies [(23.2.13)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal-2) trivially. This proves the equivalence for the all-rows tests once [Theorem 23.2.3](#theorem-a-scalar-function-in-the-ideal) has been shown.

For a single row we only used the implication from [(23.2.13)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal-2) to [(23.2.12)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal). Dividing by a denominator with zeros would not directly prove the converse by the same calculation.

<a id="subsection-a-positive-fraction-of-a-tree-putting-a-dense-set-of-rotations-in-one-row"></a>

### (xii) Putting a dense set of rotations in one row

Assume [(23.2.12)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal) for every row as stated. Fix an original row $F$. We give a direct proof using the rescaling principle in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). Put $q=(1+w)/(1-w)$. Choose $\gamma_k\in{\mathbb T}$ with every $\gamma\in{\mathbb T}$ a subsequential limit. Choose $M_k\to\infty,\ M_k\ge2$ and $L_k\to\infty$ so that the intervals $[L_k/M_k,L_k M_k]$ are disjoint and increasing. Put

$$
Y_k(q)=\frac{q}{q+L_k/M_k}-\frac{q}{q+L_kM_k},\qquad
   D_k(q)=\frac{q-L_k}{q+L_k}.
$$

 For positive real part one has $\sum |Y_k|^2\le1$. Indeed if the endpoints are $a,b$, then ${\operatorname{Re}}(1/Y_k)={\operatorname{Re}}(q+a+b+ab/q)/(b-a)\ge1$. Thus $|Y_k|^2\le{\operatorname{Re}} Y_k$, and ${\operatorname{Re}}(q/(q+t))$ decreases from 1 to 0 for $t>0$.

Use the analytic functions of $w$

$$
A(w)=\sum_k (1-1/M_k)\gamma_k Y_k(q)^2,\qquad
   D(w)=\sum_k (1-1/M_k)D_k(q)Y_k(q)^2.
$$

 Both are strictly smaller than one in modulus and the series converge normally. For the latter assertion use $|Y_k(q)|\le |q|M_k/L_k$ on compact sets and the separation of the intervals. Let $T_k$ be the automorphism of the disk that multiplies the half-plane coordinate by $L_k$. Since $Y_k(L_k q)\to1$ locally uniformly, all other terms have total modulus tending locally uniformly to zero. Thus

<a id="equation-a-positive-fraction-of-a-tree-putting-a-dense-set-of-rotations"></a>

$$
A(T_k w)-\gamma_k\longrightarrow0,\qquad
          D(T_k w)\longrightarrow w .
\tag{23.2.14}
$$

<a id="subsection-a-positive-fraction-of-a-tree-extracting-one-fourier-coefficient"></a>

### (xiii) Extracting one Fourier coefficient

Apply [(23.2.12)](#equation-a-positive-fraction-of-a-tree-a-scalar-function-in-the-ideal) to $\widetilde F(z,w)=F(A(w)z,D(w))$, which retains the original bounds. For each $\gamma\in{\mathbb T}$, pass to a subsequence in $\widetilde F(z,T_k w)U(z,T_k w)=a(z)$ with $\gamma_k\to\gamma$, and take a normal limit using [(23.2.14)](#equation-a-positive-fraction-of-a-tree-putting-a-dense-set-of-rotations). Replacing $z$ by $\bar\gamma z$ gives a column $U_\gamma$ with

$$
F U_\gamma=a(\bar\gamma z),\qquad
                  {\left\|U_\gamma\right\|_{\infty}}\le{\left\|U\right\|_{\infty}} .
$$

 Choose any nonzero Taylor coefficient $a_d$ of $a$. For integers $N>d$, average $\gamma^d U_\gamma$ over the $N$-th roots of unity. The pairings with $F$ converge locally uniformly to $a_d z^d$, by the Taylor series. Take a normal limit and divide by $a_d$, obtaining a bounded column $W$ with $F W=z^d$.

If $d=0$ this finishes the proof. Otherwise solve $F(0,w)V(w)=1$ by Carleson's disk theorem [[11]](../references.md#ref-carleson-corona). Set $b=1-F V$, regarding $V$ as independent of $z$. Then $b/z$ is bounded analytic by the disk Schwarz lemma with parameter. The column

$$
G=V\sum_{i=0}^{d-1}b^i + W (b/z)^d
$$

 is bounded holomorphic and satisfies $FG=1-b^d+b^d=1$. This proves [Theorem 23.2.3](#theorem-a-scalar-function-in-the-ideal). $\square$

**A stronger test.** We next give a different construction which treats both coordinates simultaneously. It permits denominators that are sums of products and gives a distance identity. The preceding argument is sufficient for the one-coordinate test.

<a id="subsection-a-positive-fraction-of-a-tree-allowing-sums-of-products"></a>

### (xiv) Allowing sums of products

Put $A=H^\infty(\mathbb D^2)$. Let $\mathcal T$ be the uniform closure in $A$ of functions of the form

<a id="equation-a-positive-fraction-of-a-tree-allowing-sums-of-products"></a>

$$
H(z,w)=\sum_{\nu\ge1} a_\nu(z)b_\nu(w),\qquad
   \sup_z\sum |a_\nu(z)|^2<\infty,\qquad
   \sup_w\sum |b_\nu(w)|^2<\infty,
\tag{23.2.15}
$$

 with holomorphic entries. The displayed sum is the bilinear pairing of two bounded holomorphic Hilbert space maps. In particular $\mathcal T$ contains both coordinate algebras, finite sums of separated products and the bidisk algebra.

<a id="theorem-allowing-sums-of-products"></a>

#### Theorem 23.2.4.

 There is a single holomorphic $\Phi:\mathbb D^2\to\mathbb D^2$ with the following property. For any row $F$ as before with no bounded holomorphic inverse, let

$$
I=(F\circ\Phi) A^m .
$$

 Then

<a id="equation-a-positive-fraction-of-a-tree-allowing-sums-of-products-2"></a>

$$
\boxed{\displaystyle \operatorname{dist}_A(H,I)
                          ={\left\|H\right\|_{\infty}}\qquad(H\in\mathcal T).}
\tag{23.2.16}
$$

 In particular the quotient by the norm closure of $I$ contains an isometric copy of $\mathcal T$ under the quotient map. Thus it would suffice, for each corona row, to find any nonzero $H$ in $\mathcal T$ and any element of its row ideal approximating $H$ with error strictly less than ${\left\|H\right\|_{\infty}}$. The same $\Phi$ works for all $m$.

**Why a family of curves is needed.** We will recover a copy of $F$ by nontangential zooms in both coordinates at almost every point of each of the curves $(\zeta,\alpha\bar\zeta)$ for a countable dense family of $\alpha\in{\mathbb T}$. One curve by itself would not detect, for example, the nonzero polynomial $zw-\alpha$.

<a id="subsection-a-positive-fraction-of-a-tree-many-points-on-each-of-countably-many-curves"></a>

### (xv) Many points on each of countably many curves

Take distinct $\alpha_d$, $d\ge1$, dense in ${\mathbb T}$. At step $j\ge1$ set $d(j)=1+\operatorname{ord}_2(j)$, where $\operatorname{ord}_2(j)$ counts the factors 2 in $j$. Thus $\sum_{j:d(j)=d}1/(j+1)=\infty$ for every $d$. Write $\beta_j=\alpha_{d(j)}$ and choose

$$
M_j=j+1,\qquad N_j=2^{v_j},\qquad L_j=M_j N_j .
$$

 Choose the integers $v_j$ increasing so fast that the intervals $[L_j/M_j,L_j M_j]$ are disjoint and increasing, and the blocks of binary digit positions

$$
v_j+1,\ldots,v_j+\lceil\log_2 M_j\rceil
$$

 are disjoint as well.

For almost every $\zeta\in{\mathbb T}$, for each $d$ there are infinitely many $j$ with $d(j)=d$ and an $N_j$-th root of unity $\xi_j$ such that

<a id="equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably"></a>

$$
|\zeta-\xi_j|\le 2\pi/L_j .
\tag{23.2.17}
$$

 Indeed write $\zeta=\exp(2\pi i x)$ and use the events that the indicated blocks of the binary expansion of $x$ are all zeros. They are independent, have probabilities at least $1/(2M_j)$ and imply [(23.2.17)](#equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably) by truncating at $v_j$. For each $d$ the product of the complementary probabilities on any infinite tail is zero. Take the countable intersection.

Use a holomorphic function taking values in the right half-plane,

$$
Q(t)=\sum_{d\ge1}2^{-d}
                         \frac{1+\bar\alpha_d t}{1-\bar\alpha_d t}.
$$

 The series converges uniformly on compact subsets of the disk. For $t$ tending nontangentially to $\alpha_d$,

<a id="equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably-2"></a>

$$
(1-\bar\alpha_d t)Q(t)\longrightarrow 2^{1-d}.
\tag{23.2.18}
$$

 This follows by dominated convergence, since $|1-\bar\alpha_d t|/(1-|t|)$ is bounded in a fixed cone.

<a id="subsection-a-positive-fraction-of-a-tree-one-map-for-all-the-curves"></a>

### (xvi) One map for all the curves

Use $Y_j$ of [§23.2(xii)](#subsection-a-positive-fraction-of-a-tree-putting-a-dense-set-of-rotations-in-one-row) with the new $L_j,M_j$ and put

<a id="equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves"></a>

$$
\begin{aligned}
   r_j&=1-1/L_j,\qquad
   P_j(z)=\frac{z^{N_j}-r_j^{N_j}}{1-r_j^{N_j} z^{N_j}},\\
   \Phi(z,w)&=\sum_{j\ge1}(1-1/M_j)Y_j(Q(zw))^2
                                     \big(P_j(z),P_j(\bar\beta_j w)\big).
 \end{aligned}
\tag{23.2.19}
$$

 As in [§23.2(xii)](#subsection-a-positive-fraction-of-a-tree-putting-a-dense-set-of-rotations-in-one-row) the sum defines a holomorphic map into the open bidisk. Write $D_j(u)=(r_j+u)/(1+r_j u)$ in this calculation. For every compact subdisk, uniformly there,

$$
D_j(u)=1-c(u)/L_j+O(1/L_j^2),\qquad
                 c(u)=\frac{1-u}{1+u}.
$$

 Consequently $D_j(u)^{N_j}=1-c(u)/M_j+O(M_j^{-2})$, and $r_j^{N_j}=1-1/M_j+O(M_j^{-2})$. The quotient in [(23.2.19)](#equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves) gives $P_j(D_j(u))\to u$.

Fix $d,\zeta$ and use a subsequence and roots from [(23.2.17)](#equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably). Set

$$
Z_j(u)=\xi_j D_j(u),\qquad
           W_j(v)=\alpha_d\bar\xi_j D_j(v).
$$

 Both arguments approach their respective boundary points $\zeta,\alpha_d\bar\zeta$ nontangentially, uniformly for $u,v$ in compact subdisks, by [(23.2.17)](#equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably) and ${\operatorname{Re}} c>0$. Their product approaches $\alpha_d$ nontangentially, and [(23.2.18)](#equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably-2) gives

$$
Q(Z_j(u)W_j(v))/L_j\ \longrightarrow\
                                  \frac{2^{1-d}}{c(u)+c(v)} .
$$

 The limit is in the open right half-plane. Thus the $j$-th $Y_j$ in [(23.2.19)](#equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves) tends locally uniformly to 1. The other terms tend to zero in total by the square sum bound. Since $\xi_j^{N_j}=1$, this proves

<a id="equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves-2"></a>

$$
\Phi(Z_j(u),W_j(v))\longrightarrow (u,v)
\tag{23.2.20}
$$

 locally uniformly.

<a id="subsection-a-positive-fraction-of-a-tree-reading-off-the-norm"></a>

### (xvii) Reading off the norm

Take first $H$ of the form [(23.2.15)](#equation-a-positive-fraction-of-a-tree-allowing-sums-of-products). The two Hilbert space maps have norm nontangential limits almost everywhere. For example their Taylor coefficients are square summable by Parseval on smaller circles. The maps are Poisson integrals of the resulting Hilbert space $L^2$ boundary functions. At their norm Lebesgue points the usual Poisson estimate on doubling arcs proves the nontangential convergence. Denote the two boundary maps by $a^*,b^*$, retaining the bilinear dot product.

Fix a bounded analytic column $U$ and let

$$
e={\left\|H-(F\circ\Phi)U\right\|_{\infty}}.
$$

 For each $d$, at almost every $\zeta$ use [(23.2.20)](#equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves-2) and a normal limit of $U(Z_j,W_j)$. We get a bounded analytic column $V$ such that throughout the bidisk

$$
|a^*(\zeta)\cdot b^*(\alpha_d\bar\zeta)-F V|\le e .
$$

 If the constant had modulus greater than $e$, the scalar $FV$ would be invertible and $F$ would have a bounded inverse. Thus

$$
|a^*(\zeta)\cdot b^*(\alpha_d\bar\zeta)|\le e
                              \quad\text{for almost every }\zeta .
$$

 The function of $\zeta$ inside the modulus depends continuously in $L^1$ on $\alpha_d$ as a circle parameter. Use Cauchy–Schwarz and translation continuity of the Hilbert space $L^2$ function $b^*$. By density the inequality holds for every $\alpha$ in place of $\alpha_d$, almost everywhere in $\zeta$. Integration in $\alpha$ gives $|a^*(\zeta)\cdot b^*(\eta)|\le e$ almost everywhere on $\mathbb T^2$. Taking the product Poisson integral gives ${\left\|H\right\|_{\infty}}\le e$.

The opposite distance inequality uses the zero column. Continuity of distance in the uniform norm extends the equality to all of $\mathcal T$. This proves [(23.2.16)](#equation-a-positive-fraction-of-a-tree-allowing-sums-of-products-2). $\square$

<a id="subsection-a-positive-fraction-of-a-tree-a-simultaneous-extension-of-the-distance-identity"></a>

### (xviii) A simultaneous extension of the distance identity

One may enlarge the class in [(23.2.16)](#equation-a-positive-fraction-of-a-tree-allowing-sums-of-products-2) considerably by changing $\Phi$. In this section the input maps have values in closed unit balls of separable Hilbert spaces and are holomorphic on the bidisk. Use the following three kinds, simultaneously.

1. All $U(p(z,w))$, with $U$ a bounded holomorphic Hilbert space map on the disk and $p:\mathbb D^2\to{\mathbb D}$ holomorphic on a neighborhood of the closed bidisk. This includes every monomial parameter.

2. All bounded holomorphic Hilbert space maps $H$ for which there exists a nonzero real vector $(a,b)$ such that

   <a id="equation-a-positive-fraction-of-a-tree-a-simultaneous-extension-of-the-distance"></a>

   $$
   \lim_{s\to0}
           {\left\|H(e^{ias}z,e^{ibs}w)-H(z,w)\right\|_{\infty}}=0 .
   \tag{23.2.21}
   $$

    Each input can use a different direction. In particular boundedness of $az H_z+bw H_w$ suffices.

3. Any prescribed countable family of bounded holomorphic Hilbert space maps on $\mathbb D^2$, without the other restrictions.

The norm bounds in this description can be imposed by scaling.

Let $\mathcal T_*$ be the uniform closure of all scalar bounded holomorphic functions that are bounded continuous functions of finitely many of the inputs, using norm continuity on the product of their closed unit balls. This includes all bounded multilinear combinations. The algebra contains the class of [§23.2(xiv)](#subsection-a-positive-fraction-of-a-tree-allowing-sums-of-products).

<a id="theorem-a-simultaneous-extension-of-the-distance-identity"></a>

#### Theorem 23.2.5.

 For a single $\Phi$ chosen using only the countable family in item 3, [(23.2.16)](#equation-a-positive-fraction-of-a-tree-allowing-sums-of-products-2) holds for every $H\in\mathcal T_*$ if $F$ has no inverse. Thus one may use this larger class in the strict approximation test of [§23.2(xiv)](#subsection-a-positive-fraction-of-a-tree-allowing-sums-of-products). The order of choice in item 3 is essential. The prescribed family is fixed before $\Phi$ is constructed.

<a id="subsection-a-positive-fraction-of-a-tree-choosing-different-boundary-curves"></a>

### (xix) Choosing different boundary curves

Use the singular inner function of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) in the first coordinate,

$$
S(z)=\exp\left(-\frac{1+z}{1-z}\right).
$$

 Write $m_{\mathbb T}$ for normalized arc length. On ${\mathbb T}\setminus\{1\}$ the function $S$ extends holomorphically and has modulus one. Use the curves

<a id="equation-a-positive-fraction-of-a-tree-choosing-different-boundary-curves"></a>

$$
C_\alpha(\zeta)=(\zeta,\alpha\overline{S(\zeta)})
                            \quad(\alpha\in{\mathbb T},\ \zeta\ne1).
\tag{23.2.22}
$$

 Taking product arc length in $\zeta,\alpha$ gives product arc length in the two output coordinates. When $\zeta=e^{i\theta}$, $0<\theta<2\pi$, a phase of $S$ is $-\cot(\theta/2)$, with derivative $1/(2\sin^2(\theta/2))$.

**A uniqueness property.** For a nonconstant $p$ from item 1, the real analytic function $p\circ C_\alpha$ is nonconstant for every $\alpha$. Otherwise $p-c$ would vanish on one whole curve by real analyticity. The closure of that curve contains $\{1\}\times{\mathbb T}$. Consequently $p(1,w)=c$ near the closed disk by holomorphic uniqueness. Divide $p-c$ by $z-1$ and repeat, since the quotient still vanishes on the curve off $z=1$. This gives a zero of infinite order in $z$ at 1 for each fixed $w$, which would make $p$ constant.

**Nontangential approach.** In this section take nontangential approaches in both variables, with any fixed finite aperture and with the two distances $1-|z|,1-|w|$ comparable. This suffices for the zooms. For any bounded holomorphic Hilbert space map on the bidisk, norm nontangential limits exist at product almost every point. For clarity, the map is a product Poisson integral of an $L^2$ function by Parseval. The nontangential maximal norm is bounded in $L^2$ by applying the circle Hardy–Littlewood maximal inequality twice to the boundary norm. Approximation in $L^2$ by continuous functions gives the limit assertion. The same argument applies in one variable.

<a id="subsection-a-positive-fraction-of-a-tree-limits-on-each-curve"></a>

### (xx) Limits on each curve

For any input of type 1 or 2 the norm nontangential trace on $C_\alpha$ exists for almost every $\zeta$ for *each* $\alpha$. As a function of $\alpha$ the trace is continuous with values in $L^2({\,d} m_{\mathbb T}(\zeta))$.

**Type 1.** Constant $p$ is immediate. Otherwise, if $|p\circ C_\alpha|$ is not identically one, it is less than one almost everywhere by real analyticity. The claims at such $\alpha$ follow by continuity and dominated convergence for any sequence of parameters approaching $\alpha$. For a sequence one may discard a countable union of null sets.

If the modulus is identically one, the circle-valued function is locally a diffeomorphism except at a discrete set by [§23.2(xix)](#subsection-a-positive-fraction-of-a-tree-choosing-different-boundary-curves). Its pullback preserves null sets. Also $p$ sends the given nontangential approaches to nontangential ones. Indeed by local regularity

$$
|p(z,w)-p(C_\alpha(\zeta))|\le C (1-\max(|z|,|w|))
$$

 on the approaches of [§23.2(xix)](#subsection-a-positive-fraction-of-a-tree-choosing-different-boundary-curves), using comparability of the two boundary distances. The lower bound $1-|p(z,w)|\ge c(1-\max(|z|,|w|))$ follows by the disk Schwarz–Pick inequality along a radial complex line. The one-variable limit theorem therefore applies.

For continuity at such a parameter, omit a set of arbitrarily small measure to leave finitely many compact arcs on which the phase of $p\circ C_\alpha$ has derivative bounded away from zero. These phase bounds persist on the arcs for nearby parameters, with the modulus at least $1/2$. For any Hilbert space polynomial $P$, the $L^2$ error from replacing $U$ by $P$ there is at most $C\|U-P\|_{H^2}$. Change the phase variable on each arc and use the one-variable radial maximal inequality, including boundary values. Polynomial approximation gives continuity on the retained arcs. The original traces are bounded, so the omitted set has arbitrarily small effect.

<a id="subsection-a-positive-fraction-of-a-tree-averaging-along-a-direction"></a>

### (xxi) Averaging along a direction

For type 2, first average $H$ over $-h<s<h$ after the rotation in [(23.2.21)](#equation-a-positive-fraction-of-a-tree-a-simultaneous-extension-of-the-distance). By [(23.2.21)](#equation-a-positive-fraction-of-a-tree-a-simultaneous-extension-of-the-distance) these averages converge uniformly to $H$ as $h\downarrow0$. At each fixed $\alpha$ the map

$$
(\theta,s)\longmapsto
       \big(\theta+as,\ \arg\alpha+\cot(\theta/2)+bs\big)
                              \pmod {2\pi}
$$

 has determinant $b+a/(2\sin^2(\theta/2))$. This vanishes only at finitely many $\theta$. Consequently for almost every $\theta$ and almost every $s$ the usual product boundary value of the rotated function exists. Dominated convergence gives the trace of the average by integrating those boundary values.

For its continuity as $\alpha$ varies, omit short arcs about 0 and the finitely many critical angles. On the remaining compact rectangles the displayed map has finitely many coordinate patches with an inverse Jacobian bound. Both the patches and the bounds work for all $\alpha$, since only an output translation changes. The $L^2$ change in the average is bounded there, by Cauchy–Schwarz and change of variables, by a constant times the $L^2(\mathbb T^2)$ change in the usual boundary map under translation in its second angle. This tends to zero. Boundedness handles the omitted arcs. Taking a sequence $h\downarrow0$ and using uniform convergence proves both assertions for $H$.

**Type 3.** For product almost every $(\zeta,\alpha)$ the prescribed maps have their usual boundary values at [(23.2.22)](#equation-a-positive-fraction-of-a-tree-choosing-different-boundary-curves). Restrict the parameter $\alpha$ to a set of full measure where all those traces exist almost everywhere in $\zeta$. In the product of the circle and the countably many separable $L^2$ trace spaces, take a countable dense subset of the graph of the restricted trace map. Use its distinct parameters $\alpha_d$ in the construction. They are dense in the circle. Every parameter in the full measure set can be approached along this list with all the prescribed traces converging in their $L^2$ spaces.

<a id="subsection-a-positive-fraction-of-a-tree-two-grids-of-roots-on-the-circles"></a>

### (xxii) Two grids of roots on the circles

Repeat [(23.2.19)](#equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves) with $Q(S(z)w)$ in place of $Q(zw)$, $M_j=\sqrt{j+1}$, and with $N_j$ increasing fast enough for the bands to be disjoint as in [§23.2(xv)](#subsection-a-positive-fraction-of-a-tree-many-points-on-each-of-countably-many-curves). Use independent phase shifts $\sigma_{j,1},\sigma_{j,2}\in{\mathbb T}$ in the powers, replacing $P_j(z),P_j(\bar\beta_j w)$ by

$$
\frac{\bar\sigma_{j,1} z^{N_j}-r_j^{N_j}}
         {1-r_j^{N_j}\bar\sigma_{j,1}z^{N_j}},\qquad
    \frac{\bar\sigma_{j,2} w^{N_j}-r_j^{N_j}}
         {1-r_j^{N_j}\bar\sigma_{j,2}w^{N_j}} .
$$

 Choose all shifts once so that for each $d$ and almost every $\zeta$, at infinitely many $j$ with $d(j)=d$, both coordinates of $C_{\alpha_d}(\zeta)$ are within $2\pi/L_j$ of corresponding roots of $x^{N_j}=\sigma_{j,i}$. Indeed with independent Haar shifts at fixed $\zeta,d$, each simultaneous event has probability at least $1/M_j^2=1/(j+1)$. These events are independent across $j$. Use the divergent sum as in [§23.2(xv)](#subsection-a-positive-fraction-of-a-tree-many-points-on-each-of-countably-many-curves) and then Fubini.

Use $Z_j,W_j$ as in [§23.2(xvi)](#subsection-a-positive-fraction-of-a-tree-one-map-for-all-the-curves) with these two roots as rotation factors. For fixed $\zeta\ne1$ and on every compact subbidisk, $t=S(Z_j)W_j$ satisfies

$$
c/L_j\le1-|t|\le |t-\alpha_d|\le C/L_j
$$

 by the bound for $W_j$ and local regularity of $S$. Thus [(23.2.18)](#equation-a-positive-fraction-of-a-tree-many-points-on-each-of-countably-2) puts $Q(t)/L_j$ in a compact subset of the open right half-plane. This suffices for [(23.2.20)](#equation-a-positive-fraction-of-a-tree-one-map-for-all-the-curves-2), with both boundary distances comparable as required in [§23.2(xx)](#subsection-a-positive-fraction-of-a-tree-limits-on-each-curve).

For a function of finitely many inputs, repeat the normal limit in [§23.2(xvii)](#subsection-a-positive-fraction-of-a-tree-reading-off-the-norm). Its trace on the chosen curves is bounded by $e$ almost everywhere. By the choice of the list and the continuity for types 1 and 2, all the input traces converge in $L^2$ along a common sequence to those on almost every curve. A subsequence gives almost everywhere convergence. Continuity of the scalar combination gives the same bound on these curves. Product integration and uniform closure finish the proof. $\square$

<a id="section-incomparable-rectangles"></a>

## 23.3. Incomparable rectangles

At incomparable pairs of depths prescribe values of mean zero in each new variable separately. The interpolation weights use the remaining variables. The cancellations make these weights compatible with analyticity in both groups.

In the two-list model of the bidisk corona problem, simultaneous first changes can occur at many incomparable pairs of depths. One cannot choose just one of these pairs and keep all its incomparable neighbors by the usual stopping-time rule.

**[Theorem 23.3.1](#theorem-interpolation-of-analytic-data-with-two-vanishing-means).** We give a bounded analytic interpolation for arbitrary mixed increments prescribed at such pairs. The size allowed at a pair is the square of the corresponding mixed increment of a bounded function. We allow unrestricted analytic dependence on the two newest variables. The analytic interpolant preserves the prescribed values after averaging out the later variables. Its norm is independent of the number of pairs and of their overlap.

**[Theorem 23.3.2](#theorem-a-simultaneous-correction-of-the-equation).** Start with any bounded analytic column that solves the corona equation on both axes of the grid. In one step one can correct all minimal failures of the equation simultaneously, retaining all earlier successes. The cost of the step depends only on the previous bound and the lower bound for the row. It does not depend on the number of minimal failures.

**Method.** A square estimate gives a positive majorant by a convergent operator series. At any active pair the other active pairs can be divided between the two directions. Two one-variable outer functions then produce the analytic weights. The proof uses this direct estimate in place of an entropy argument.

These theorems concern the finite test in [§23.1](#section-two-tree-tests). Quantitative solvability for all the prefixes together remains open in this approach. [§23.3(viii)](#subsection-incomparable-rectangles-comparable-pairs-can-force-a-linear-loss) gives an obstruction to using the same weights at comparable pairs.

<a id="subsection-incomparable-rectangles-which-data-can-be-interpolated"></a>

### (i) Which data can be interpolated

Take two finite lists of independent Haar circles $X=(\xi_1,\ldots,\xi_n)$ and $Y=(\eta_1,\ldots,\eta_l)$. Write $\mathcal F_{ij}$ for the information through depths $i,j$, $P_{ij}$ for conditional expectation onto it and $h_{ij}=P_{ij}h$. Write ${\mathcal L}$ for the algebra of bounded functions whose Fourier indices in each list separately are zero or have positive last nonzero entry. Equivalently each successive mean, with the other list fully exposed, is analytic in the new circle. Each $P_{ij}$ is multiplicative on ${\mathcal L}$.

Use $a=(i,j)$ with $i,j\ge1$. Order these pairs coordinatewise. Suppose $0\le\lambda_a\le K$ is known at $(i,j)$. Require that almost surely the active pairs, those with $\lambda_a>0$, are an antichain, meaning that no two are comparable. We assume the packing bound

<a id="equation-incomparable-rectangles-which-data-can-be-interpolated"></a>

$$
\sum_a\int_{E_a}\lambda_a\le K\,{\mathbb P}\left(\bigcup_a E_a\right),
              \qquad E_a\in\mathcal F_{i-1,j-1}.
\tag{23.3.1}
$$

 Here and below the underlying measure is product probability. The events testing the weights in [(23.3.1)](#equation-incomparable-rectangles-which-data-can-be-interpolated) are known one step earlier in each list.

<a id="theorem-interpolation-of-analytic-data-with-two-vanishing-means"></a>

#### Theorem 23.3.1. Interpolation of analytic data with two vanishing means

 At each pair prescribe a scalar or vector $u_a$ with $|u_a|\le\lambda_a$, known at $(i,j)$, analytic in $\xi_i,\eta_j$, with zero mean in each of these two variables separately. There are analytic weights in the remaining variables, denoted by $W_a$, such that

<a id="equation-incomparable-rectangles-which-data-can-be-interpolated-2"></a>

$$
\begin{gathered}
   U_a=u_a W_a\in{\mathcal L},\qquad P_{ij}U_a=u_a,\qquad
   P_{kl}U_a=0\quad\text{if }k<i\text{ or }l<j,\\
          \sum_a |U_a|\le C(K)\quad\text{almost everywhere}.
 \end{gathered}
\tag{23.3.2}
$$

 For vectors interpret membership componentwise. The weights depend on the $\lambda_a$ alone.

<a id="subsection-incomparable-rectangles-simultaneous-interpolation"></a>

### (ii) Simultaneous interpolation

Let $U=\sum_a U_a$ in [(23.3.2)](#equation-incomparable-rectangles-which-data-can-be-interpolated-2). The individual terms may use variables later than $(i,j)$. The sum nevertheless satisfies

<a id="equation-incomparable-rectangles-simultaneous-interpolation"></a>

$$
\mathbf1_{\{\lambda_a>0\}}P_{ij}U=u_a
                         \qquad(a=(i,j)).
\tag{23.3.3}
$$

 In fact terms at any $b\not\le a$ have zero conditional mean there, by [(23.3.2)](#equation-incomparable-rectangles-which-data-can-be-interpolated-2). For $b<a$, meaning $b\le a$ but $b\ne a$, the event $\{\lambda_b>0\}$ is already known at $a$. It is disjoint from $\{\lambda_a>0\}$, and $U_b$ is zero when $\lambda_b=0$. This proves [(23.3.3)](#equation-incomparable-rectangles-simultaneous-interpolation).

More generally $P_{kl}U$ vanishes on the event where no active pair lies at or below $(k,l)$. To obtain this statement just use [(23.3.2)](#equation-incomparable-rectangles-which-data-can-be-interpolated-2) and the fact that the activity indicators of all pairs below a given pair are known there.

**Example of [(23.3.1)](#equation-incomparable-rectangles-which-data-can-be-interpolated).** For $h\in{\mathcal L}$, ${\left\|h\right\|_{\infty}}\le1$, put

<a id="equation-incomparable-rectangles-simultaneous-interpolation-2"></a>

$$
D_{ij}=h_{ij}-h_{i-1,j}-h_{i,j-1}+h_{i-1,j-1}.
\tag{23.3.4}
$$

 Take $\lambda_{ij}=|D_{ij}|^2$, setting it to zero off any chosen events known at $(i-1,j-1)$ for which the remaining positive weights form an antichain. Here $D_{ij}$ can have arbitrarily high frequencies in both newest variables.

For any events $E_{ij}$ in [(23.3.1)](#equation-incomparable-rectangles-which-data-can-be-interpolated) intersect them with those chosen events. The functions $\mathbf1_{E_{ij}}D_{ij}$ lie in mutually orthogonal mixed difference spaces in $L^2$, by the two zero means. Write $D$ for their sum. Then

$$
\int |D|^2=\int h\bar D
          \le{\mathbb P}\left(\bigcup E_{ij}\right)^{1/2}\|D\|_2 .
$$

 This proves [(23.3.1)](#equation-incomparable-rectangles-which-data-can-be-interpolated) with packing constant one, without any count of overlaps. Since $|D_{ij}|\le4$ we can take $K=16$ for all the hypotheses. In particular [(23.3.2)](#equation-incomparable-rectangles-which-data-can-be-interpolated-2) applies to arbitrary multiples of $D_{ij}^2$ by contractions analytic in the two new circles with arbitrary dependence on the preceding history.

<a id="subsection-incomparable-rectangles-square-estimates-at-four-adjacent-pairs"></a>

### (iii) Square estimates at four adjacent pairs

Put $P_a^-=P_{i-1,j-1}$, $P_a^x=P_{i,j-1}$ and $P_a^y=P_{i-1,j}$. For $g\in L^2$, use in [(23.3.1)](#equation-incomparable-rectangles-which-data-can-be-interpolated) the events $\{P_a^-|g|>t\}$, then integrate with weight $2t\,dt$. The twice iterated martingale maximal inequality yields

<a id="equation-incomparable-rectangles-square-estimates-at-four-adjacent-pairs"></a>

$$
\sum_a\int \lambda_a |P_a^-g|^2
           \le K\left\|\max_{i,j}P_{ij}|g|\right\|_2^2
           \le 16 K \left\|g\right\|_2^2 .
\tag{23.3.5}
$$

 Indeed the maximum is bounded by taking the one-list maximal operator in $Y$ followed by that in $X$, each of norm at most 2 on $L^2$.

For $P_a^x-P_a^-$, the sum over $j$ for any fixed $i$ costs at most $K$ times the integral of the square of the maximal function in $Y$ of the $i$-th $X$ difference of $g$. This uses $\sum_j\lambda_{ij}\le K$ pointwise by incomparability. Sum in $i$ and use orthogonality to obtain $4K\left\|g\right\|_2^2$. The argument with lists reversed applies to $P_a^y-P_a^-$. For $P_{ij}-P_a^y$ use the first argument with the $Y$ maximum now through $j$ instead of $j-1$. By the triangle inequality in the weighted square sum, [(23.3.5)](#equation-incomparable-rectangles-square-estimates-at-four-adjacent-pairs) thus holds for each of $P_a^x,P_a^y,P_{ij}$ with constant $64K$.

Assume $K>0$ and set $Tg=\sum_a\lambda_a(P_a^x g+P_a^y g)$. Pair each term with $P_{ij}b$ in testing against $b\in L^2$. This is valid since the term is known at $(i,j)$. Cauchy–Schwarz and the estimates just proved give ${\left\|T\right\|}\le128K$. Also $T$ preserves nonnegativity. Hence

<a id="equation-incomparable-rectangles-square-estimates-at-four-adjacent-pairs-2"></a>

$$
H=\sum_{k\ge0}(T/(256K))^k 1\ \in L^2,\qquad
                H\ge1,\qquad T H\le256K H .
\tag{23.3.6}
$$

 The case $K=0$ is immediate.

<a id="subsection-incomparable-rectangles-separating-the-other-active-pairs"></a>

### (iv) Separating the other active pairs

Write

$$
w_a^x=P_a^x H,\qquad w_a^y=P_a^y H,\qquad
   w_a=w_a^x+w_a^y,\qquad V=\sum_c\lambda_c w_c=TH .
$$

 In particular $w_a^x,w_a^y\ge1$. For a fixed $a=(i,j)$ and $c=(k,l)$, put

$$
V_a^x=\sum_{l<j}\lambda_c w_c,\qquad
         V_a^y=\sum_{k<i}\lambda_c w_c
$$

 with the other index of $c$ unrestricted in each sum. The first function uses $Y$ only through $j-1$, but can use all of $X$. The second uses $X$ only through $i-1$. On the event $\lambda_a>0$, incomparability gives

<a id="equation-incomparable-rectangles-separating-the-other-active-pairs"></a>

$$
V\le V_a^x+V_a^y+K w_a .
\tag{23.3.7}
$$

 By [(23.3.6)](#equation-incomparable-rectangles-square-estimates-at-four-adjacent-pairs-2), on the whole space,

$$
P_a^x V_a^x\le256K w_a^x,\qquad P_a^y V_a^y\le256K w_a^y .
$$

 For $u=x,y$ set $v_a^u=\log(1+V_a^u/w_a^u)$. These are nonnegative $L^2$ functions, and conditional Jensen gives

<a id="equation-incomparable-rectangles-separating-the-other-active-pairs-2"></a>

$$
P_a^u v_a^u\le \log(1+256K).
\tag{23.3.8}
$$

There are bounded scalar factors $Q_a^x,Q_a^y$ such that

<a id="equation-incomparable-rectangles-separating-the-other-active-pairs-3"></a>

$$
P_a^u Q_a^u=1,\qquad
           |Q_a^u|=\exp(P_a^u v_a^u-v_a^u).
\tag{23.3.9}
$$

 Here $Q_a^x$ uses only $X$ and the first $j-1$ variables of $Y$. It is analytic in the remaining $X$ variables after $i$, with arbitrary dependence on the history through $(i,j-1)$. Interchange the two lists for $Q_a^y$.

<a id="subsection-incomparable-rectangles-preserving-both-newest-frequencies"></a>

### (v) Preserving both newest frequencies

To prove [(23.3.9)](#equation-incomparable-rectangles-separating-the-other-active-pairs-3) for $x$, take the successive martingale differences $d_k,\ k>i$, of $P_a^x v_a^x-v_a^x$ in the remaining $X$ list. Use the product of the circle outer factors $\exp(d_k+\mathrm i\widetilde d_k)$, with the mean-zero harmonic conjugate in the $k$-th variable. For bounded $v_a^x$ this follows by exponentiating the analytic disk functions with the specified real parts and zero constant coefficients, then taking successive means. For unbounded $v_a^x$ first use $\min(v_a^x,M)$. The resulting products are bounded by $1+256K$ by [(23.3.8)](#equation-incomparable-rectangles-separating-the-other-active-pairs-2). The differences and their circle conjugates converge in $L^2$. Use a subsequence converging almost everywhere and bounded convergence for the products. This gives [(23.3.9)](#equation-incomparable-rectangles-separating-the-other-active-pairs-3) with all the mean and analyticity conditions. The proof for $y$ is identical.

Set $W_a=Q_a^x Q_a^y$. The two remaining lists are independent given $\mathcal F_{ij}$, so $P_{ij}W_a=1$. For analyticity write

$$
U_a=u_a[1+(Q_a^x-1)][1+(Q_a^y-1)] .
$$

 The term $u_a(Q_a^x-1)$ has its last $X$ index strictly after $i$ and positive there. Its last $Y$ index is at $j$ and positive because the factor uses no $\eta_j$. The reverse holds for $u_a(Q_a^y-1)$. With both differences present the last indices are strictly later in both lists and positive. The required zero means follow as well. The argument can be made first for Fourier polynomials by bounded Fejér approximation of each factor, then in $L^2$.

By [(23.3.8)](#equation-incomparable-rectangles-separating-the-other-active-pairs-2)–[(23.3.9)](#equation-incomparable-rectangles-separating-the-other-active-pairs-3) and $w_a^u\le w_a$,

$$
|W_a|\le\frac{(1+256K)^2}{1+(V_a^x+V_a^y)/w_a}.
$$

 For active $a$, [(23.3.7)](#equation-incomparable-rectangles-separating-the-other-active-pairs) bounds this by $(1+256K)^2\max(1,K)w_a/V$. Multiply by $\lambda_a$ and sum, using zero on $\{V=0\}$. This proves [(23.3.2)](#equation-incomparable-rectangles-which-data-can-be-interpolated-2) with $C(K)=(1+256K)^2\max(1,K)$. $\square$

<a id="subsection-incomparable-rectangles-a-simultaneous-correction-of-the-equation"></a>

### (vi) A simultaneous correction of the equation

Let $f\in\mathcal L^m$ be a row with $\delta\le |f_{ij}|\le1$ and with every one-step change in either list bounded by $\delta/4$. For a column $G\in\mathcal L^m$ suppose

$$
R=1-fG,\qquad R_{i0}=R_{0j}=0 .
$$

 Call a pair $a=(i,j)$ a minimal failure at a given history when

<a id="equation-incomparable-rectangles-a-simultaneous-correction-of-the-equation"></a>

$$
R_a\ne0,\qquad R_b=0\quad(b<a).
\tag{23.3.10}
$$

 All assertions about histories are almost everywhere.

<a id="theorem-a-simultaneous-correction-of-the-equation"></a>

#### Theorem 23.3.2.

 There exists $G^+\in\mathcal L^m$ with

<a id="equation-incomparable-rectangles-a-simultaneous-correction-of-the-equation-2"></a>

$$
\begin{aligned}
    &{\left\|G^+\right\|_{\infty}}\le
       {\left\|G\right\|_{\infty}}(1+{\left\|R\right\|_{\infty}})+\frac{2C(16)}{\delta}\left\|R\right\|_{\infty}^2,\\
    &(1-fG^+)_{kl}=0
           \quad\text{if }R_b=0\text{ for all }b<(k,l).
 \end{aligned}
\tag{23.3.11}
$$

 In particular all minimal failures are corrected and no new ones are created at their predecessors. The column is one and the same for all pairs and events.

**Starting on the axes.** The one-list lemma in [§23.5](#section-stopping-rectangles) gives bounded analytic inverses on both axes $f_{n0}$ and $f_{0l}$. To set the constant term to $p=f_{00}^*/|f_{00}|^2$ on either axis, change an inverse $u$ for $b$ there to $p+u(1-bp)$. The two new columns added together minus $p$ give a starting $G$ with both axis conditions and norm bounded in terms of $m,\delta$.

The proof works with any starting column having those conditions. The bound in [(23.3.11)](#equation-incomparable-rectangles-a-simultaneous-correction-of-the-equation-2) is for one correction only.

<a id="subsection-incomparable-rectangles-why-the-activity-is-known-early-enough"></a>

### (vii) Why the activity is known early enough

Let $E_a$ be the event [(23.3.10)](#equation-incomparable-rectangles-a-simultaneous-correction-of-the-equation). It belongs modulo null sets to $\mathcal F_{i-1,j-1}$. In fact, given the variables through $(i-1,j-1)$, every $R_b$ with $b\le a$ is a bounded analytic boundary function of the two new variables, possibly independent of one or both. The zero set of each such function has measure either zero or one by the disk boundary uniqueness theorem applied successively. Each zero event thus agrees almost surely with the event that its conditional probability is one. There are only finitely many tests.

In particular on $E_a$ one has $R_a=D_a$ with $D_a$ as in [(23.3.4)](#equation-incomparable-rectangles-simultaneous-interpolation-2) for $h=R$. This is also true as an identity in the two new variables at almost every active past. The events $E_a$ form an antichain at each full history.

Put $p_a=f_{i-1,j-1}^*/|f_{i-1,j-1}|^2$. The column

$$
V_a=\frac{p_a}{f_a p_a}
$$

 is analytic in $\xi_i,\eta_j$ and bounded by $2/\delta$. Indeed $|f_a-f_{i-1,j-1}|\le\delta/2$, so the denominator is within $1/2$ of one and the geometric series applies. Take

$$
u_a=\mathbf1_{E_a} R_a^2 V_a .
$$

 It is analytic in the two new circles with mean zero in each. Apply [Theorem 23.3.1](#theorem-interpolation-of-analytic-data-with-two-vanishing-means) with the weights of [§23.3(ii)](#subsection-incomparable-rectangles-simultaneous-interpolation) for $h=R/{\left\|R\right\|_{\infty}}$ and events $E_a$, taking the factor $2\left\|R\right\|_{\infty}^2/\delta$ outside. If $R=0$ there is nothing to prove. For $U=\sum U_a$ set

$$
G^+=G(1+R)+U,\qquad 1-fG^+=R^2-fU .
$$

 On $E_a$ the partial mean at $a$ is zero by [(23.3.3)](#equation-incomparable-rectangles-simultaneous-interpolation) and $f_a V_a=1$. At earlier successes with no failure below, $U$ has zero partial mean by [§23.3(ii)](#subsection-incomparable-rectangles-simultaneous-interpolation). This proves [(23.3.11)](#equation-incomparable-rectangles-a-simultaneous-correction-of-the-equation-2). $\square$

<a id="subsection-incomparable-rectangles-comparable-pairs-can-force-a-linear-loss"></a>

### (viii) Comparable pairs can force a linear loss

One might try to handle all the layers at once in [(23.3.2)](#equation-incomparable-rectangles-which-data-can-be-interpolated-2). Even the absolute estimate on the weights can fail for comparable pairs. The example uses mixed differences of a bounded function affine in each newest variable.

Use $2N$ variables in each list. For $1\le k\le N$ set

<a id="equation-incomparable-rectangles-comparable-pairs-can-force-a-linear"></a>

$$
\begin{aligned}
   v_k&=\eta_{2k}-\eta_{2k-1}\xi_{2k-1},\\
   A_k&=\{\,|v_b|\le 1/N \text{ for every }b<k\,\},\\
   h&=\frac13\sum_{k=1}^N\mathbf1_{A_k}\xi_{2k}v_k .
 \end{aligned}
\tag{23.3.12}
$$

 Here $A_1$ is the whole space. Each term is in ${\mathcal L}$, since the indicator uses both lists only through $2k-2$. In the first list the last index is at $2k$, and in the second it is at either $2k$ or $2k-1$, always with entry 1. Thus the newest-variable condition holds. Before the first violation of $|v_k|\le1/N$ the unscaled absolute sum is at most one. The violating term has modulus at most two, and all subsequent terms vanish. This proves ${\left\|h\right\|_{\infty}}\le1$.

At $a_k=(2k,2k)$ the mixed difference of $h$ is $\mathbf1_{A_k}\xi_{2k}\eta_{2k}/3$. In particular

$$
\lambda_{a_k}=\tfrac19\mathbf1_{A_k}
$$

 with all other weights zero satisfies [(23.3.1)](#equation-incomparable-rectangles-which-data-can-be-interpolated) with $K=1$, by the orthogonality calculation in [§23.3(ii)](#subsection-incomparable-rectangles-simultaneous-interpolation). Incomparability was not used in that calculation.

We now show that any bounded factors $W_{a_k}$, analytic in both remaining lists with mean one there given the history at $a_k$, satisfy

<a id="equation-incomparable-rectangles-comparable-pairs-can-force-a-linear-2"></a>

$$
\left\|\sum_k\lambda_{a_k}|W_{a_k}|\right\|_\infty
                                              \ge N/9 .
\tag{23.3.13}
$$

<a id="subsection-incomparable-rectangles-a-change-of-probability"></a>

### (ix) A change of probability

Use a second law on the same circles. Work independently across blocks $k$. In each block take $\xi_{2k-1},\xi_{2k},\eta_{2k-1}$ independent Haar variables and put

$$
\eta_{2k}=\eta_{2k-1}\xi_{2k-1}\omega_k ,
$$

 where $\omega_k$ is independent, uniform on a small arc $\{|\omega-1|\le 1/(2N)\}$. This law $\nu$ is absolutely continuous with respect to product measure, and every $A_k$ holds $\nu$-almost surely.

The mean of any analytic function of the remaining blocks under this law equals its original mean. To verify it, take an allowed nonconstant Fourier monomial and consider the last block it uses. If its exponent on the even $X$ variable is nonzero, integration there kills it. Otherwise, if the even $Y$ exponent is nonzero, it is positive and adds to the exponent on the odd $X$ variable. The latter is zero or positive. Integration in that odd variable kills the term. With both even exponents zero, the nonconstant odd part integrates to zero directly. Bounded Fejér approximation and absolute continuity give the result for bounded functions.

By independence of the blocks, the assertion applies conditionally after $a_k$, even to the factors with arbitrary past dependence. Hence

$$
\int\sum_k\lambda_{a_k}|W_{a_k}|{\,d}\nu
                     \ge \tfrac19\sum_k\left|\int W_{a_k}{\,d}\nu\right|
                     =N/9 .
$$

 Absolute continuity proves [(23.3.13)](#equation-incomparable-rectangles-comparable-pairs-can-force-a-linear-2). $\square$

**Scope.** The example rules out one extension of the weight estimate. It provides no counterexample to the corona theorem. In [(23.3.11)](#equation-incomparable-rectangles-a-simultaneous-correction-of-the-equation-2), repeating the correction moves every minimal failure to a strictly later layer, but the resulting norm bound can grow with the number of layers. Removing that dependence requires another estimate.

<a id="section-directional-splitting"></a>

## 23.4. Directional splitting

The predictable split must distinguish the two directions using only the permitted information. The grid examples have bounded packing constant while the least cost of such a split grows with the depth. This is an obstruction to a particular decomposition.

A question in the bidisk corona problem is how to assign the cost of each mixed increment of a function to one or both of the two variables. On a sequence of rectangular grids with the first sides decreasing and the second sides increasing, one natural choice is to make each assignment constant on every rectangle of its own grid.

**A lower bound.** We exhibit a sequence of $n=2^d-1$ grids of equal-area rectangles, with indicator weights satisfying a product Carleson packing inequality with constant 32. Every such assignment incurs a cost of at least $d/4$, even when fractions of a weight can go in each direction. The weights can be realized as squared mixed increments of a uniformly bounded analytic function in the two-list model.

**An upper bound.** For arbitrary weights with packing constant one on $n$ grids, an assignment constant on grid cells can be made at cost $C(1+\log n)^2$. The optimal growth between the two bounds is left open here.

**More information at the time of assignment.** If the assignments may depend on both complete histories, a constant bound suffices. We prove this by an interval estimate and give a version for costs that are predictable in just one variable. The order in which variables can be used matters when the assignments have to preserve analyticity.

These are results about an intermediate estimate. They do not decide solvability for arbitrary corona rows, either on the bidisk or in the formulation with one fixed singular generator in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="subsection-directional-splitting-what-information-is-available"></a>

### (i) What information is available

Take two independent lists of independent random variables

$$
X_1,\ldots,X_n,\qquad Y_n,\ldots,Y_1 .
$$

 Start with finite probability spaces with positive atom masses. At index $i$, the information used for the assignment is

$$
\mathcal G_i=\sigma(X_{<i},Y_{>i}),\quad
 P_i={\mathbb E}(\,\cdot\mid\mathcal G_i),\quad
 P^x_i={\mathbb E}(\,\cdot\mid X_{<i},Y),\quad
 P^y_i={\mathbb E}(\,\cdot\mid X,Y_{>i}).
$$

 Thus $P_i=P^x_iP^y_i$. In the geometric example the variables are the successive base-eight digits of two independent uniform points of the unit interval, in the displayed orders. Then $\mathcal G_i$ is the grid with side lengths $8^{1-i}$ and $8^{i-n}$.

Let $m_i\ge0$ be $\mathcal G_i$-measurable. We require

<a id="equation-directional-splitting-what-information-is-available"></a>

$$
\sum_i\int_{E_i}m_i\le K\,{\mathbb P}\left(\bigcup_i E_i\right)
                  \quad (E_i\in\mathcal G_i).
\tag{23.4.1}
$$

 The integral is with respect to product probability throughout. The cost of a split $m_i=a_i+b_i$, $a_i,b_i\ge0$, is the least $L$ such that

<a id="equation-directional-splitting-what-information-is-available-2"></a>

$$
P^x_s\sum_{i\ge s} a_i\le L,\qquad
                 P^y_t\sum_{i\le t} b_i\le L
                                \qquad(1\le s,t\le n).
\tag{23.4.2}
$$

 A split is called predictable here if $a_i,b_i$ are $\mathcal G_i$-measurable for every $i$.

<a id="theorem-a-lower-bound-for-predictable-splitting-on-base-eight-grids"></a>

#### Theorem 23.4.1. A lower bound for predictable splitting on base-eight grids

 For every $d\ge1$, there are indicator weights on the base-eight grids above satisfying [(23.4.1)](#equation-directional-splitting-what-information-is-available) with $K=32$, for which every predictable split has cost at least $d/4$. [§23.4(ii)](#subsection-directional-splitting-the-rectangles-of-weight-one)–[§23.4(vii)](#subsection-directional-splitting-a-bounded-analytic-function) prove this and the analytic realization.

<a id="theorem-a-squared-logarithmic-bound-for-predictable-splitting"></a>

#### Theorem 23.4.2. A squared logarithmic bound for predictable splitting

 For all finite lists and all weights satisfying [(23.4.1)](#equation-directional-splitting-what-information-is-available) there is a predictable split of cost $CK(1+\log n)^2$. This is proved in [§23.4(ix)](#subsection-directional-splitting-a-dual-estimate-for-the-split).

<a id="subsection-directional-splitting-the-rectangles-of-weight-one"></a>

### (ii) The rectangles of weight one

Take the full binary tree with $d$ generations of internal vertices. Number the internal vertices from 1 to $n$ by putting the left subtree before each vertex and the right subtree after it. The root thus has index $2^{d-1}$. There is one leaf in each of the $n+1$ gaps, including the two exterior gaps. The gap $s$ is after $s-1$ vertices.

Let the variables $X_i,Y_i$ be uniform on eight symbols, with 0 one of the symbols. Write

$$
u_i=\mathbf1_{\{X_i=0\}},\qquad v_i=\mathbf1_{\{Y_i=0\}},
                         \qquad p=1/8 .
$$

 For an internal vertex $j$, start at the root with value one and take the path to $j$. At a vertex $k$ along the path, multiply by $u_k$ for a turn to the right and by $v_k$ for a turn to the left. The product is $m_j$. There is no factor from $j$ itself. In particular the root has weight one. Every right turn uses a smaller index and every left turn a larger index, as required for $\mathcal G_j$.

<a id="example-the-rectangles-of-weight-one"></a>

#### Example 23.4.3.

 For three generations the seven weights in order are

$$
v_4v_2,\quad v_4,\quad v_4 u_2,\quad 1,\quad
                  u_4v_6,\quad u_4,\quad u_4 u_6.
$$

 For the cost lower bound we will use different probabilities to test [(23.4.2)](#equation-directional-splitting-what-information-is-available-2). Those probabilities will favor histories following a chosen path, with further weights on the subtrees left behind.

<a id="claim-packing-claim"></a>

#### Claim 23.4.4. Packing claim

 If $f_j$ are any $\mathcal G_j$-measurable functions vanishing off $\{m_j=1\}$, then

<a id="equation-directional-splitting-the-rectangles-of-weight-one"></a>

$$
\left\|\sum_j f_j\right\|_2^2\le32\sum_j\left\|f_j\right\|_2^2.
\tag{23.4.3}
$$

 Taking $f_j=m_j\mathbf1_{E_j}$ and using Cauchy–Schwarz on the union gives [(23.4.1)](#equation-directional-splitting-what-information-is-available) with the stated constant. We prove [(23.4.3)](#equation-directional-splitting-the-rectangles-of-weight-one) in [§23.4(iii)](#subsection-directional-splitting-a-sum-from-one-side-of-a-vertex) and [§23.4(iv)](#subsection-directional-splitting-summing-over-the-tree).

<a id="subsection-directional-splitting-a-sum-from-one-side-of-a-vertex"></a>

### (iii) A sum from one side of a vertex

Fix an internal vertex $i$ and let $L_i$ be the sum of the $f_j$ over its left subtree. For such $j$ let $\ell(i,j)$ be the number of left turns from $i$ to $j$, including the first. Write $U_{ij}$ for the product of the $u_k$'s for the right turns on the same path. For $\theta=1/2,\ q=p/\theta=1/4$, we claim

<a id="equation-directional-splitting-a-sum-from-one-side-of"></a>

$$
\left\|P_i L_i\right\|_2^2
       \le 4D\sum_{j\text{ left of }i\text{ in its subtree}}
                  \theta^{\ell(i,j)}\left\|f_j\right\|_2^2,\qquad
                            D=(1-p-q)^{-1}.
\tag{23.4.4}
$$

Here $P_i f_j$ uses only $X_{<j},Y_{>i}$. All $\ell(i,j)$ required $Y$ successes on the path are averaged out, so conditional Cauchy–Schwarz gives

$$
\left\|P_i f_j\right\|_2^2\le p^{\ell(i,j)}\left\|f_j\right\|_2^2 .
$$

 It is still supported on $U_{ij}=1$. For a test function $g$ measurable in $\mathcal G_i$, Cauchy–Schwarz thus bounds $\left|\int L_i\bar g\right|^2$ by

<a id="equation-directional-splitting-a-sum-from-one-side-of-2"></a>

$$
\left(\sum_j\theta^{\ell(i,j)}\left\|f_j\right\|_2^2\right)
 \sum_j\int q^{\ell(i,j)} U_{ij}\left|P^x_j g\right|^2,
\tag{23.4.5}
$$

 with both sums over the left subtree.

**The one-variable bound.** For every $s$ one has

$$
P^x_s\sum_{j\ge s} q^{\ell(i,j)}U_{ij}\le D
$$

 on this subtree. To see it, sum down the tree starting with a factor one, charging $q$ on left turns and $u_k$ on right turns. At a vertex $k<s$ only the right subtree can contribute, and its factor is at most one. At $k\ge s$ the conditional bound is $1+(p+q)D=D$ by induction, since $u_k$ is independent of the subtree below it. The initial left factor only reduces the bound.

<a id="subsection-directional-splitting-summing-over-the-tree"></a>

### (iv) Summing over the tree

For each level $\lambda>0$, stop at the first $s$ with ${\left|P^x_s g\right|}>\lambda$. This decision uses only $X_{<s},Y$. The last bound in [§23.4(iii)](#subsection-directional-splitting-a-sum-from-one-side-of-a-vertex) shows that the sum of the integrals of the weights in [(23.4.5)](#equation-directional-splitting-a-sum-from-one-side-of-2) over the corresponding level sets is bounded by

$$
D\,{\mathbb P}\{\max_s{\left|P^x_s g\right|}>\lambda\}.
$$

 Integrate with $2\lambda\,d\lambda$ and use the martingale maximal inequality to bound the second sum in [(23.4.5)](#equation-directional-splitting-a-sum-from-one-side-of-2) by $4D\left\|g\right\|_2^2$. This proves [(23.4.4)](#equation-directional-splitting-a-sum-from-one-side-of).

For a fixed descendant $j$, as $i$ ranges over its ancestors where the path turns left, the positive integers $\ell(i,j)$ are distinct. Since $\sum_{r\ge1}\theta^r=1$,

$$
\sum_i\left\|P_i L_i\right\|_2^2 \le 4D\sum_j\left\|f_j\right\|_2^2 .
$$

 The same bound holds with $L_i$ replaced by $R_i$, the sum from the right subtree, by reversing the order and interchanging the lists.

**Cross terms.** Given $\mathcal G_i$, $L_i$ needs only the remaining $Y$'s and $R_i$ only the remaining $X$'s. They are conditionally independent, so $\int L_i\bar R_i=\int P_i L_i\,\overline{P_i R_i}$. The two pairings with $f_i$ also use only the projections. Every pair of distinct vertices is counted once at its lowest common ancestor. Hence

$$
\begin{aligned}
  \left\|\sum_j f_j\right\|_2^2
   &\le \sum_i\left(\left\|f_i\right\|_2^2+2\left\|f_i\right\|_2^2
                 +2\left\|P_iL_i\right\|_2^2+2\left\|P_iR_i\right\|_2^2\right)\\
   &\le (3+16D)\sum_j\left\|f_j\right\|_2^2 .
 \end{aligned}
$$

 Since $D=8/5$, this is less than 32 times the sum of squares. This proves [(23.4.3)](#equation-directional-splitting-the-rectangles-of-weight-one). $\square$

<a id="subsection-directional-splitting-probabilities-indexed-by-the-gaps"></a>

### (v) Probabilities indexed by the gaps

Put $U_i=u_i/p,\ V_i=v_i/p$, so both factors have mean one. Let $J$ be a subtree with children $J_l,J_r$ at its root $k$. Take both densities to be one at a leaf. At internal vertices use the recursion

$$
H_J=H_{J_l}\,\frac{1+U_k H_{J_r}}{2},\qquad
 K_J=K_{J_r}\,\frac{1+V_k K_{J_l}}{2}.
$$

 The first uses only $X$'s in $J$, the second only $Y$'s there. Both have integral one by independence.

For any vertex or leaf $a$, take the product $D_a$ over the path from the root to $a$, again stopping just before $a$. At $k$, with the notation above, the factors are

<a id="equation-directional-splitting-probabilities-indexed-by-the-gaps"></a>

$$
\begin{array}{c|c}
 \text{turn} & \text{factor}\\ \hline
 \text{left}& V_k K_{J_r}\\
 \text{right}& U_k H_{J_l}.
\end{array}
\tag{23.4.6}
$$

 All factors use disjoint variables. In particular $\int D_a=1$. For an internal vertex $i$ this density is $\mathcal G_i$-measurable and supported where $m_i=1$. For the leaf in gap $s$ the density uses only $X_{<s},Y_{\ge s}$.

**Averaging within a subtree.** Take a uniform leaf in $J$, and use only the portion of its product from the root of $J$ onwards. The average density after integrating out all $Y$'s is $H_J$. Indeed in the left half of $J$ the factor from its root integrates to one. In the right half this factor is $U_k H_{J_l}$. Induction gives exactly the formula for $H_J$. Integrating out all $X$'s gives $K_J$.

This construction ensures that two groups of leaves give exactly the same distribution of the information used at the vertex between them.

<a id="subsection-directional-splitting-each-generation-costs-a-fixed-amount"></a>

### (vi) Each generation costs a fixed amount

Let $i$ be the root of a subtree $J$. Average the leaf densities $D_a$ first over the leaves of $J_l$ and apply $P_i$ to the result. Doing the same for $J_r$ gives the identical density

<a id="equation-directional-splitting-each-generation-costs-a-fixed-amount"></a>

$$
D_i H_{J_l} K_{J_r}.
\tag{23.4.7}
$$

 Indeed in the left case the factor $V_i$ integrates to one and the remaining left factors give $H_{J_l}$. In the right case $U_i$ integrates to one and the right factors give $K_{J_r}$. Both leave the ancestral factors unchanged. The density in [(23.4.7)](#equation-directional-splitting-each-generation-costs-a-fixed-amount) has integral one, and $m_i=1$ on its support.

Test a predictable split of cost $L$ at every leaf in gap $s$. The information restriction for the leaf in [(23.4.6)](#equation-directional-splitting-probabilities-indexed-by-the-gaps) and the conditional inequalities [(23.4.2)](#equation-directional-splitting-what-information-is-available-2) give

$$
\int D_a\left(\sum_{i\ge s}a_i+\sum_{i<s} b_i\right)
                                                            \le 2L .
$$

 Use the second inequality at $t=s-1$ when the second sum is nonempty. The empty sums at exterior gaps are zero.

Now take the uniform average over all leaves. Retain in each sum only contributions from ancestors of its leaf. A left turn at $i$ uses $a_i$, as then $s\le i$. A right turn uses $b_i$. Given that the leaf descends from $i$, the two turns are equally probable. By [(23.4.7)](#equation-directional-splitting-each-generation-costs-a-fixed-amount) the mean contribution from this ancestor is

$$
\frac12\int (a_i+b_i)D_i H_{J_l}K_{J_r}=\frac12 .
$$

 Each leaf has $d$ ancestors. Therefore $2L\ge d/2$. This completes the proof of [Theorem 23.4.1](#theorem-a-lower-bound-for-predictable-splitting-on-base-eight-grids). $\square$

**Role of predictability.** The leaf densities need agree only after projecting onto $\mathcal G_i$. They need not agree on the variables that were integrated out. This is where the proof uses measurability of the split on its own grid.

<a id="subsection-directional-splitting-a-bounded-analytic-function"></a>

### (vii) A bounded analytic function

Take independent Haar circles $\xi_j,\eta_j$ in the orders used in [§23.4(i)](#subsection-directional-splitting-what-information-is-available). Make $X_j,Y_j$ the labels of the eight equal arcs containing the corresponding variables. In the analytic argument $\mathcal G_i$ will include the *full circles* $\xi_{<i},\eta_{>i}$, with the other expectations enlarged accordingly. The proofs of [(23.4.3)](#equation-directional-splitting-the-rectangles-of-weight-one) and the lower bound apply verbatim to this information. Use analyticity in the two-list sense. In each list the frequency is zero or its last nonzero entry in reading order is positive.

Write $Q_i$ for expectation given $\xi_{\le i},\eta_{\ge i}$ and $\Delta_i$ for the mixed difference retaining frequencies with last entry at $i$ in both lists. We will construct an analytic $h$ of uniformly bounded norm such that

<a id="equation-directional-splitting-a-bounded-analytic-function"></a>

$$
Q_i h=\Delta_i h=m_i\xi_i\eta_i .
\tag{23.4.8}
$$

 In particular the squared moduli in [(23.4.8)](#equation-directional-splitting-a-bounded-analytic-function) give precisely the weights just used.

**Positive majorant.** First work on the finite label spaces. Put $Tg=\sum_i m_i P_i g$. By [(23.4.3)](#equation-directional-splitting-the-rectangles-of-weight-one), $\left\|T\right\|_{2\to2}\le32$. Indeed [(23.4.3)](#equation-directional-splitting-the-rectangles-of-weight-one) bounds the norm squared of the summation operator on the direct sum of the indicated subspaces. Its product with its adjoint is $T$. Define

$$
H=\sum_{k\ge0}(T/64)^k1,\qquad w_i=P_i H,\qquad
                         W=\sum_i m_i w_i\le64H .
$$

 The series converges in $L^2$, all terms are nonnegative, and $w_i\ge1$. Lift these functions to the circle space. Since each input is constant on label cells, the formulas are unchanged with the enlarged expectations.

Put $W_i^x=\sum_{j>i}m_j w_j$ and $W_i^y=\sum_{j<i}m_j w_j$. The first uses only $X,Y_{>i}$ and the second only $X_{<i},Y$.

<a id="subsection-directional-splitting-two-factors-of-mean-one"></a>

### (viii) Two factors of mean one

Let $R_i^x$ be expectation given $\xi_{\le i},\eta_{>i}$ and $R_i^y$ expectation given $\xi_{<i},\eta_{\ge i}$. Since $P_i W\le64 w_i$, the eight equal probabilities give $R_i^x W_i^x\le512 w_i$ and $R_i^y W_i^y\le512 w_i$. For $u=x,y$ put $v_i^u=\log(1+W_i^u/w_i)$. By Jensen, $R_i^u v_i^u\le\log 513$.

There is a factor $A_i^x$, analytic in the remaining $\xi$'s after $i$, using only $\eta_{>i}$ in the other list, such that

$$
R_i^x A_i^x=1,\qquad
         |A_i^x|=\exp(R_i^x v_i^x-v_i^x)
                             \le \frac{513}{1+W_i^x/w_i}.
$$

 Indeed decompose $R_i^x v_i^x-v_i^x$ into successive real martingale differences in the remaining circles. To each add $\mathrm i$ times its mean-zero harmonic conjugate in the new circle and exponentiate. The product works by successive means. The real parts are bounded for each finite example, so all the scalar outer factors are bounded. Construct $A_i^y$ with lists interchanged.

Set $h=\sum_i m_i\xi_i\eta_i A_i^x A_i^y$. In a summand the last $\xi$ frequency is positive at $i$ or later. This follows by expanding $A_i^x=1+(A_i^x-1)$, since $A_i^y$ uses only earlier $\xi$'s. The same holds for $\eta$ in its own order. Thus at $Q_i$ only summand $i$ survives, with both factors of mean one. This proves [(23.4.8)](#equation-directional-splitting-a-bounded-analytic-function). Moreover,

$$
\sum_i m_i |A_i^x A_i^y|
          \le 513^2 \sum_i \frac{m_i w_i}{W}=513^2
$$

 because $W_i^x+W_i^y=W-m_iw_i$, and $W>0$.

This is a special case of the interpolation method of [§23.3](#section-incomparable-rectangles). The summands have an absolute sum bound even though the predictable split bound fails. The extra factors can depend on later variables.

<a id="subsection-directional-splitting-a-dual-estimate-for-the-split"></a>

### (ix) A dual estimate for the split

Work on the original finite spaces. Test the first inequality of [(23.4.2)](#equation-directional-splitting-what-information-is-available-2) by weights $\alpha_s\ge0$ measurable in $X_{<s},Y$, and the second by weights $\beta_t\ge0$ measurable in $X,Y_{>t}$. Put

$$
A_i=P^y_i\sum_{s\le i}\alpha_s,\qquad
  B_i=P^x_i\sum_{t\ge i}\beta_t,\qquad
       D=\sum_s\int\alpha_s+\sum_t\int\beta_t .
$$

 Both $A_i,B_i$ are $\mathcal G_i$-measurable. We claim that a predictable split of cost at most $L$ exists exactly when

<a id="equation-directional-splitting-a-dual-estimate-for-the-split"></a>

$$
\sum_i\int m_i\min(A_i,B_i)\le LD
\tag{23.4.9}
$$

 for all these tests. Indeed the left side is the minimum of the pairing with the two lists in [(23.4.2)](#equation-directional-splitting-what-information-is-available-2), over all predictable splits. Each $i$ can put its entire weight in the cheaper direction. If no feasible split exists, the compact convex set of lists given by the splits is disjoint from the closed convex set of lists bounded above by $L$. A strict separating functional is nonnegative because of the unbounded negative directions of the latter set. This gives a violating test and proves the claim.

By [(23.4.1)](#equation-directional-splitting-what-information-is-available) applied to the level sets of the minimum,

<a id="equation-directional-splitting-a-dual-estimate-for-the-split-2"></a>

$$
\sum_i\int m_i\min(A_i,B_i)
               \le K\int\max_i\min(A_i,B_i).
\tag{23.4.10}
$$

 We will bound the last integral by $C(1+\log n)^2D$.

**Subintervals.** For a consecutive interval $I$ use $A_i^I,B_i^I,D_I$ when retaining only source indices $s,t$ in $I$. For $i\in I$ the same expectation operators are used, so no information is removed from the underlying lists. Write $M_I=\max_{i\in I}\min(A_i^I,B_i^I)$.

<a id="subsection-directional-splitting-the-contribution-across-a-cut"></a>

### (x) The contribution across a cut

Divide $I$ into consecutive left and right parts $J,L$, with the last index of $J$ denoted by $k$. Then

$$
M_I\le M_J+M_L+
     \max_{i\in J}\min(A_i^J,B_i^L)
      +\max_{i\in L}\min(A_i^J,B_i^L).
$$

 This follows by splitting only the second argument of the minimum on $J$ and only the first on $L$. We show that each of the last two terms has integral at most $(1+\log(1+|I|))D_I$.

For the first term put $a=\sum_{s\in J}\alpha_s$ and $b=\sum_{t\in L}\beta_t$. With $X,Y_{>k}$ fixed, $b_*=\max_{i\in J}P^x_i b$ is fixed as well. The first maximum is bounded by $\min(\max_{i\in J}P^y_i a,b_*)$. By the weak maximal inequality on the remaining $Y$'s the conditional integral of this last expression is at most

$$
\int_0^{b_*}\min(1,a_0/u){\,d} u
            \le a_0\left(1+\log(1+b_*/a_0)\right),
                    \qquad a_0=P^y_k a .
$$

 Take zero for the bound when $a_0=0$. Use Jensen with the density $a_0/\int a$ if $\int a>0$. Since $\int b_*\le |J|\int b$, the integral is at most

$$
\int a+\left(\int a\right)
          \log\left(1+\frac{|J|\int b}{\int a}\right)
                       \le (1+\log(1+|I|))D_I .
$$

 The last inequality uses that $x\log(1+c/x)$ increases with $x>0$ for $c\ge0$. The other maximum has the same estimate by reversing the lists.

Bisect the index interval recursively, rounding lengths to the nearest two integers. At each depth the $D_I$'s sum to at most $D$. At a singleton $\int M_I\le D_I$. There are at most $\lceil\log_2 n\rceil$ divisions along any path. This proves the asserted bound in [(23.4.10)](#equation-directional-splitting-a-dual-estimate-for-the-split-2), hence [Theorem 23.4.2](#theorem-a-squared-logarithmic-bound-for-predictable-splitting). $\square$

<a id="subsection-directional-splitting-allowing-the-full-histories"></a>

### (xi) Allowing the full histories

For comparison we give the uniform estimate when a split may use both complete lists. We also treat more general costs in [§23.4(xii)](#subsection-directional-splitting-first-and-last-portions-of-the-sum)–[§23.4(xiv)](#subsection-directional-splitting-a-denominator-known-before-the-average).

<a id="theorem-allowing-the-full-histories"></a>

#### Theorem 23.4.5.

 Assume [(23.4.1)](#equation-directional-splitting-what-information-is-available) with $K=1$. There exist nonnegative $B_s^x$ measurable in $X,Y_{>s}$ and $B_t^y$ measurable in $X_{<t},Y$ such that

<a id="equation-directional-splitting-allowing-the-full-histories"></a>

$$
\begin{aligned}
         P^x_s\exp(cB_s^x),\ P^y_t\exp(cB_t^y)&\le C,\\
         \Lambda_{s,t}=\sum_{j=s}^t m_j&\le B_s^x+B_t^y
                                                 \quad(s\le t).
 \end{aligned}
\tag{23.4.11}
$$

 In particular there is a split, possibly using both full histories, with $\sum_{i\ge s}a_i\le B_s^x$ and $\sum_{i\le t}b_i\le B_t^y$, so with bounded cost in [(23.4.2)](#equation-directional-splitting-what-information-is-available-2).

**Obtaining the split.** This step works with arbitrary nonnegative $m_i$ obeying the second line of [(23.4.11)](#equation-directional-splitting-allowing-the-full-histories). Set $r=\max_s(\Lambda_{s,n}-B_s^x)_+$. Lay out the $m_i$'s as adjacent intervals and put the final length $r$ into the $b_i$'s. The first desired sum is $(\Lambda_{s,n}-r)_+$. The second is $(r-\Lambda_{t+1,n})_+\le B_t^y$, with empty sums zero.

**Proof of [(23.4.11)](#equation-directional-splitting-allowing-the-full-histories).** We include the argument from [§17.4(xiii)](analytic-disks-and-extensions.md#subsection-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint) for the present grids. By [(23.4.1)](#equation-directional-splitting-what-information-is-available) and the twice iterated martingale maximal inequality,

$$
\sum_i\int m_i |P_i g|^2\le
                    \left\|\max_i|P_i g|\right\|_2^2\le16\left\|g\right\|_2^2.
$$

 The positive self-adjoint operator $Tg=\sum_i m_i P_i g$ has norm at most 16. With $H=\sum_{j\ge0}(T/32)^j1$ and $w_i=P_i H$ we have $w_i\ge1$ and $P_i\sum_j m_jw_j\le32w_i$.

<a id="subsection-directional-splitting-first-and-last-portions-of-the-sum"></a>

### (xii) First and last portions of the sum

For a small absolute $\gamma>0$ set

$$
Z_i^x=\sum_{j\ge i}m_j\frac{w_j}{w_i}
                    \exp(\gamma\Lambda_{i,j}).
$$

 Then $P^x_i Z_i^x\le C$. Indeed $m_j\le1$ by [(23.4.1)](#equation-directional-splitting-what-information-is-available). Bound the exponential by $\mathrm e^\gamma\prod_{i\le k<j}(1+2\gamma m_k)$. For a chain of $l$ intermediate indices in the expansion, average the sum over the final $j$ given the past at the last intermediate index $k$, keeping all of $Y$. For terms from $k$ onwards this has the same effect as $P_k$, because none of them uses $Y_{\le k}$. The bound in [§23.4(xi)](#subsection-directional-splitting-allowing-the-full-histories) gives $32w_k$. Repeating the argument bounds the contribution with $l$ indices by $32\mathrm e^\gamma(64\gamma)^l$. In reverse order we have $P^y_j Z_j^y\le C$ for the corresponding sum to the left.

Use $a_{s,i}$ for the portion of $m_i$ in the first unit starting at $s$, and $b_{t,j}$ for the portion of $m_j$ in the last unit ending at $t$. Set

$$
L_s^x=\sum_{i\ge s}a_{s,i}Z_i^x,\qquad
                     L_t^y=\sum_{j\le t} b_{t,j}Z_j^y .
$$

 Since $a_{s,i}$ is known given $X_{<i},Y$, we get $P^x_s L_s^x\le C$, and similarly $P^y_t L_t^y\le C$. When $M=\Lambda_{s,t}\ge2$, both sets of portions sum to one. Each pair of positive portions satisfies $i\le j,\ \Lambda_{i,j}\ge M-2$. Thus

$$
L_s^x\ge \mathrm e^{\gamma(M-2)}\sum_{i,j} a_{s,i} b_{t,j} w_j/w_i ,
$$

 and $L_t^y$ has the same bound with the ratio reversed. The product of the sums is at least one by Cauchy–Schwarz. Use $B_s^x=1+(2\gamma)^{-1}\log(1+L_s^x)$ and the corresponding $B_t^y$. This proves [(23.4.11)](#equation-directional-splitting-allowing-the-full-histories). $\square$

<a id="subsection-directional-splitting-estimating-an-unobserved-part"></a>

### (xiii) Estimating an unobserved part

Allow $d_i\ge0$ to depend on $X_{<i},Y$, including all the $Y$'s that are absent from $\mathcal G_i$. Assume

<a id="equation-directional-splitting-estimating-an-unobserved-part"></a>

$$
P^x_s\sum_{i\ge s}d_i\le1
                                  \qquad(1\le s\le n).
\tag{23.4.12}
$$

 Thus the cost itself already has a bound in the first direction. The point is to find a first bound that *uses only $Y_{>s}$* and a second that uses only $X_{<t}$, simultaneously for all intervals.

<a id="theorem-estimating-an-unobserved-part"></a>

#### Theorem 23.4.6.

 With $m_i=P_i d_i=P^y_i d_i$, use $B_s^x,B_t^y$ as in [Theorem 23.4.5](#theorem-allowing-the-full-histories). There exist $R_t\ge0$ measurable in $X_{<t},Y$ with $P^y_t R_t\le1$ such that

<a id="equation-directional-splitting-estimating-an-unobserved-part-2"></a>

$$
\boxed{\quad\sum_{i=s}^t d_i\le
          R_t(1+\Lambda_{s,t})^2
          \le R_t(1+B_s^x+B_t^y)^2 .\quad}
\tag{23.4.13}
$$

 Consequently there are $C_s^x,C_t^y$ with the same information and exponential bounds as the $B$'s in [(23.4.11)](#equation-directional-splitting-allowing-the-full-histories) for which

<a id="equation-directional-splitting-estimating-an-unobserved-part-3"></a>

$$
\log\left(1+\sum_{i=s}^t d_i\right)
                             \le C_s^x+C_t^y .
\tag{23.4.14}
$$

**Proof.** First $m_i$ satisfies [(23.4.1)](#equation-directional-splitting-what-information-is-available) with $K=1$. For events $E_i\in\mathcal G_i$ the sum in [(23.4.1)](#equation-directional-splitting-what-information-is-available) is $\sum_i\int_{E_i}d_i$. With all $Y$'s given, stop at the first occurrence $s$ of an event. The event specifying this first occurrence is known at $X_{<s},Y$. Estimate the sum from there by [(23.4.12)](#equation-directional-splitting-estimating-an-unobserved-part) and integrate. This proves [(23.4.1)](#equation-directional-splitting-what-information-is-available) and justifies the use of [Theorem 23.4.5](#theorem-allowing-the-full-histories).

<a id="subsection-directional-splitting-a-denominator-known-before-the-average"></a>

### (xiv) A denominator known before the average

Define

$$
R_t=\sum_{i\le t}
                           \frac{d_i}{(1+\Lambda_{i,t})^2}.
$$

 Each denominator is known given $X,Y_{>i}$. The entire sum uses only $X_{<t},Y$. Since $i\le t$, averaging first over $Y_{\le i}$ gives

$$
P^y_t R_t=
                 P^y_t\sum_{i\le t}\frac{m_i}{(1+\Lambda_{i,t})^2}
                                      \le1 .
$$

 Indeed each summand inside the last expectation is bounded by the integral of $(1+u)^{-2}$ from $\Lambda_{i+1,t}$ to $\Lambda_{i,t}$. For $s\le i\le t$, replace each denominator in $R_t$ by the larger $(1+\Lambda_{s,t})^2$ and retain just these terms. This proves [(23.4.13)](#equation-directional-splitting-estimating-an-unobserved-part-2). Use

$$
C_s^x=2\log(1+B_s^x),\qquad
        C_t^y=\log(1+R_t)+2\log(1+B_t^y).
$$

 Then [(23.4.13)](#equation-directional-splitting-estimating-an-unobserved-part-2) gives [(23.4.14)](#equation-directional-splitting-estimating-an-unobserved-part-3), and the exponential bounds follow by conditional Cauchy–Schwarz with a small exponent. $\square$

<a id="example-martingale-example"></a>

#### Example 23.4.7. Martingale example

 If $p_i$ is a martingale in the first list with all $Y$'s given, bounded in modulus by one, let $d_i=P^x_i |p_i-p_{i-1}|^2$, indexing $p_i$ by the number of $X$'s read. Conditional orthogonality gives [(23.4.12)](#equation-directional-splitting-estimating-an-unobserved-part). For changes affine in the new circle, with zero mean there, $d_i=|p_i-p_{i-1}|^2$. The argument extends to finite lists of circles by the same conditional averages and $L^2$ majorant.

**Scope.** Formula [(23.4.14)](#equation-directional-splitting-estimating-an-unobserved-part-3) is a real estimate at the two ends of an interval. It supplies no analytic partition of the sum. [Theorem 23.4.1](#theorem-a-lower-bound-for-predictable-splitting-on-base-eight-grids) shows why replacing the information at the two ends by a predictable choice at each index loses uniformity even for [(23.4.8)](#equation-directional-splitting-a-bounded-analytic-function). The existence of bounded analytic corona solutions for general data remains open in this argument.

<a id="section-stopping-rectangles"></a>

## 23.5. Stopping rectangles

If uniform division fails, the two-tree model supplies a character annihilating the row. The representing probability constructed here uses partial means. A rectangle can be declared stopped using only the observations available at its two depths.

Here is a necessary condition for failure of the full estimate for a fixed length $m$. We use two finite lists of independent circles, allowing their lengths to grow. By the reduction in [§23.1](#section-two-tree-tests), a failure would give a bounded analytic row $f$ and a character $\chi$ with $\chi(f)=0$. The mean $f_{ij}$ given the first $i,j$ variables in the two lists has norm at least $\delta>0$ at *every* pair of depths. Each new step can be taken arbitrarily small.

<a id="theorem-representing-probabilities-from-partial-means"></a>

#### Theorem 23.5.1. Representing probabilities from partial means (conditional)

 There is a probability representing $\chi$ by partial means with the following properties, proved in [§23.5(iii)](#subsection-stopping-rectangles-analytic-tails-in-both-lists)–[§23.5(xi)](#subsection-stopping-rectangles-what-the-two-orders-give). A stopping rectangle reads $i,j$ variables, where the decision to stop there only uses those variables. For each such rule, all points of the support give the same answer to whether the stop has been passed in both lists. When the answer is yes they agree on *every* bounded measurable function of the history read at that stop. One can still advance a step in either list.

The same probability represents character extensions that permit arbitrary dependence on all the histories already read. After any passed stop one can advance in a single list to approximate any prescribed finite tuple of character values for functions of that list with small steps. This uses a one-variable division argument.

**What is missing.** At a stop that has not been passed, one of the two lists may have continued far beyond its stopping depth. The final sections describe the issue of controlling the two continuations together. The argument does not exclude a vanishing character. By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice), excluding these failures for all $m$ would also give the qualitative result with the fixed singular generator.

<a id="subsection-stopping-rectangles-an-algebra-of-bounded-sequences"></a>

### (i) An algebra of bounded sequences

Take a sequence of probability spaces, each the product of two lists $X=(\xi_1,\ldots,\xi_n)$, $Y=(\eta_1,\ldots,\eta_n)$ of independent Haar circles, with $n$ varying. We suppress the sequence index. Write $\mathcal F_{ij}$ for the information in the first $i,j$ variables, and $h_{ij}={\mathbb E}(h\mid\mathcal F_{ij})$. All equalities of measurable functions are modulo null sets.

Call a bounded function analytic in a list if its Fourier indices are zero or have *positive last nonzero entry* in that list. Equivalently at each step the conditional mean, with the other list fully exposed, is analytic in the newest circle. No restriction is made on earlier variables in a difference at that step. In particular partial means are multiplicative on functions analytic in both lists. These facts follow from the Fourier condition, or by discarding variables one at a time using the disk mean formula. Products can also be justified by bounded Fejér approximation.

Let ${\mathcal A}$ be the Banach algebra of all uniformly bounded sequences analytic in both lists, with supremum of essential norms. Suppose there is no uniform bidisk estimate for some fixed $m$. The condition in [Definition 23.1.1](#definition-the-affine-tree-test) gives a row $f\in\mathcal A^m$ with

<a id="equation-stopping-rectangles-an-algebra-of-bounded-sequences"></a>

$$
\begin{gathered}
 \delta\le |f_{ij}|\le 1,\qquad
 f_{ij}-f_{i-1,j}=\xi_i A_{ij},\qquad
 f_{ij}-f_{i,j-1}=\eta_j B_{ij},\\
                  |A_{ij}|,\ |B_{ij}|\le\lambda .
 \end{gathered}
\tag{23.5.1}
$$

 The coefficients are measurable in the earlier rectangle for each difference. We can use trigonometric polynomials at each sequence index. Choose the step bound as a sufficiently small positive function of $\delta,m$, as specified in [§23.5(ii)](#subsection-stopping-rectangles-uniform-inverses-with-measurable-parameters).

The sequence can be chosen to have no column in $\mathcal A^m$ solving $fg=1$, by requiring costs tending to infinity. The maximal ideal theorem now gives a character

<a id="equation-stopping-rectangles-an-algebra-of-bounded-sequences-2"></a>

$$
\chi:{\mathcal A}\longrightarrow{\mathbb C},\qquad \chi(f)=0 .
\tag{23.5.2}
$$

 We will only use [(23.5.1)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences)–[(23.5.2)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences-2) in the rest of the argument.

<a id="subsection-stopping-rectangles-uniform-inverses-with-measurable-parameters"></a>

### (ii) Uniform inverses with measurable parameters

For a row $h$ analytic in a single list, suppose all its means have norm between $d$ and $2$, where $0<d\le1$. Assume each change has essential norm at most $d/2$. Then there is an analytic inverse column of norm at most $K(d)$, uniformly in the length. Extra parameters can be held fixed, with joint measurability. This also works on a finite tree of continuations, where the starting depths depend on the histories already read.

**Proof.** At one step, given the earlier variables, the new row is a bounded analytic disk function $H$ with center value $a$. It differs from $a$ by at most $d/2$ throughout the disk. For $p_a=a^*/|a|^2$ use $p_a/(H p_a)$ as a preliminary inverse, bounded by $2/d$. The prescribed-value formula [(18.1.4)](selection-composition-and-retractions.md#equation-holomorphic-selection-a-formula-with-a-prescribed-value-2) then extends *any* column in the ball

$$
ag=1,\qquad |g-p_a|\le M|a|\sqrt{1+|a|^2}
$$

 to a holomorphic solution in the corresponding balls for $H$, with the same $M=M(d)$. In that formula use lower bound $d/2$. For an interior value use a convex combination of the two opposite endpoints on a line through the center. At the center one can choose a direction by projecting the first coordinate vector with nonzero projection onto $\ker a$ and normalizing. For a single entry use the reciprocal.

Start with $p_a$ at the root and take the boundary values of this formula at every step. All operations are measurable, and the mean of the new column is precisely the previous one. The final column is therefore analytic in the list, with norm at most $K(d)=1/d+2\sqrt5\,M(d)$. $\square$

Take $\lambda=\lambda(\delta)\le\min(\delta/4,1/(2K(\delta)))$ in [(23.5.1)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences). Write $K=K(\delta)$. We have columns $u_i,v_j$ bounded by $K$, with

<a id="equation-stopping-rectangles-uniform-inverses-with-measurable-parameters"></a>

$$
f_{i n} u_i=1,\qquad f_{n j}v_j=1 .
\tag{23.5.3}
$$

 Here $u_i$ uses $X$ only through $i$ and is analytic in $Y$. The column $v_j$ uses $Y$ only through $j$ and is analytic in $X$.

<a id="subsection-stopping-rectangles-analytic-tails-in-both-lists"></a>

### (iii) Analytic tails in both lists

A stopping rectangle $R=(r,s)$ is a sequence of pairs of random indices in $\{0,\ldots,n\}^2$ with

$$
A_{ij}=\{R=(i,j)\}\in\mathcal F_{ij}.
$$

 The sets $A_{ij}$ must partition each space. The histories at $R$ are the variables through $i,j$ on $A_{ij}$. Let $\mathcal B_R$ be the algebra of bounded sequences with arbitrary measurable dependence on these histories and analytic dependence on the two remaining lists separately, for almost every history. Thus ${\mathcal A}\subset\mathcal B_R$. Conditional means in the remaining lists are multiplicative.

Write $\mathcal M_R$ for the ideal in $\mathcal B_R$ of functions with zero mean in each remaining list with the other held fixed. In particular these functions are zero wherever one list is exhausted. In fact $\mathcal M_R\subset{\mathcal A}$. To see this, first work on a piece $A_{ij}$. Every Fourier term has its last index strictly later than $i$ in the first list and strictly later than $j$ in the second, with each last entry positive. Multiplication by the indicator of the piece preserves both conditions. Sum over the finitely many pieces at each sequence index.

On ${\mathcal A}$ the projection onto $\mathcal M_R$ is

<a id="equation-stopping-rectangles-analytic-tails-in-both-lists"></a>

$$
P_R h=\sum_{i,j}\mathbf1_{A_{ij}}
                  (h-h_{i n}-h_{n j}+h_{ij}),\qquad {\left\|P_R\right\|}\le4 .
\tag{23.5.4}
$$

 Denote by $\Delta_k^X,\Delta_l^Y$ the successive conditional differences in either list, using the mean over the entire list at index zero. Then

<a id="equation-stopping-rectangles-analytic-tails-in-both-lists-2"></a>

$$
\Delta_k^X\Delta_l^Y P_R h
          =\mathbf1_{\{r<k,\ s<l\}}\Delta_k^X\Delta_l^Y h .
\tag{23.5.5}
$$

 Indeed on expanding [(23.5.4)](#equation-stopping-rectangles-analytic-tails-in-both-lists), the coefficient of each retained difference is known before either of its two steps. For zero indices no difference is retained. In particular all these projections commute, even for unrelated stopping rules.

<a id="subsection-stopping-rectangles-a-multiplier-at-each-stop"></a>

### (iv) A multiplier at each stop

With [(23.5.3)](#equation-stopping-rectangles-uniform-inverses-with-measurable-parameters) set

$$
e_i=1-fu_i,\quad d_j=1-fv_j,\qquad
             L_R=\sum_{i,j}\mathbf1_{A_{ij}}e_i d_j .
$$

 The first factor is a tail in $X$ after $i$, analytic in $Y$, since $e_i=-(f-f_{i n})u_i$. The second has the reversed properties. Hence $L_R\in\mathcal M_R$, with norm at most $(1+K)^2$. For every $h\in\mathcal M_R$ we have

<a id="equation-stopping-rectangles-a-multiplier-at-each-stop"></a>

$$
(1-L_R)h\in f\mathcal A^m .
\tag{23.5.6}
$$

 Indeed on $A_{ij}$ the column giving this multiple of $f$ is $(u_i+v_j-u_i f v_j)h$. The columns thus assembled are uniformly bounded and in $\mathcal M_R^m$.

By taking $h=L_R$ in [(23.5.6)](#equation-stopping-rectangles-a-multiplier-at-each-stop), $\chi(L_R)$ is zero or one. Call $R$ *passed* in the second case. Equivalently $\chi$ is nonzero on $\mathcal M_R$, by [(23.5.6)](#equation-stopping-rectangles-a-multiplier-at-each-stop). This definition is independent of the chosen columns.

**Extensions.** At a passed stop

<a id="equation-stopping-rectangles-a-multiplier-at-each-stop-2"></a>

$$
\chi_R(a)=\chi(L_R a)\qquad(a\in\mathcal B_R)
\tag{23.5.7}
$$

 defines a character extending $\chi$. Indeed $L_R a\in\mathcal M_R$ and $\chi(L_R)=1$, so products are respected. As a unital character it has norm one. On the bounded measurable functions of the histories at $R$, it takes each indicator to zero or one.

If $R\le S$ coordinatewise, $\mathcal B_R\subset\mathcal B_S$ and $\mathcal M_S\subset\mathcal M_R$. These inclusions follow by conditioning on the longer histories and, for the tails, by averaging them back in either list. Thus $S$ passed implies $R$ passed, and the two extensions agree on $\mathcal B_R$ by multiplication by $L_S$. The coordinatewise maximum of any two passed stops is passed. It is a stop by the definition, and the product of the two multipliers lies in its tail ideal and has character value one.

<a id="subsection-stopping-rectangles-the-distinction-survives-a-single-step"></a>

### (v) The distinction survives a single step

The initial rectangle $(0,0)$ is passed. Indeed $u_0,v_0$ in [(23.5.3)](#equation-stopping-rectangles-uniform-inverses-with-measurable-parameters) belong to $\mathcal A^m$, so [(23.5.2)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences-2) gives $\chi(e_0 d_0)=1$. A rectangle always exhausting one list is never passed.

**Successors.** Write $R^X=(\min(r+1,n),s)$. Then

<a id="equation-stopping-rectangles-the-distinction-survives-a-single-step"></a>

$$
R\text{ is passed }\iff R^X\text{ is passed}.
\tag{23.5.8}
$$

 The analogous statement holds for $Y$.

To prove [(23.5.8)](#equation-stopping-rectangles-the-distinction-survives-a-single-step), on $A_{ij}$ with $i<n$ replace $u_i$ by

$$
u'=\frac{u_i}{1+(f_{i+1,n}-f_{i n})u_i} .
$$

 The denominator is within $1/2$ of 1 by the bound on $\lambda$. This column solves $f_{i+1,n}u'=1$, is analytic in the new variable and all of $Y$, and its mean over the new variable is $u_i$. Use $u'=u_i$ if $i=n$.

Form $L'$ from the same pieces as $L_R$ by replacing $u_i$ by $u'$. We have $L'\in\mathcal M_{R^X}$. The bounds and the proof of [(23.5.6)](#equation-stopping-rectangles-a-multiplier-at-each-stop) remain valid at $R^X$ with $L'$, since the original pieces are measurable at this new stop. In particular the new columns need only be analytic in the remaining lists.

On each piece the difference is

$$
L_R-L'=f(u'-u_i)d_j .
$$

 The assembled column belongs to $\mathcal M_R^m$ by the zero mean in the new variable and the tail in $Y$. Thus $\chi(L_R)=\chi(L')$, proving [(23.5.8)](#equation-stopping-rectangles-the-distinction-survives-a-single-step). $\square$

This argument can be iterated any fixed finite number of times, with fresh choices from [(23.5.3)](#equation-stopping-rectangles-uniform-inverses-with-measurable-parameters) at each step. It gives no iteration through a number of steps increasing with the sequence index. Such an iteration through all the steps would contradict the two endpoint statements at the start of this argument.

<a id="subsection-stopping-rectangles-where-the-character-is-represented"></a>

### (vi) Where the character is represented

Take the commutative $C^*$-algebra of bounded arrays of measurable functions of partial histories, indexed by the sequence index and by $0\le k,l\le n$, with the entry at $k,l$ measurable in $\mathcal F_{kl}$. Use the supremum of the essential norms. By its compact spectrum we view this algebra as $C(\Omega)$. Indicators give sets that are both open and closed. Spectrum points can include limits along the sequence. No assertion about a countably additive law on the bare set of finite histories is intended.

The map $\Gamma h=(h_{kl})_{kl}$ is an isometric homomorphism on ${\mathcal A}$. For a stop $R$ consider the set

<a id="equation-stopping-rectangles-where-the-character-is-represented"></a>

$$
U_R=\{r<k,\ s<l\}\subset\Omega .
\tag{23.5.9}
$$

 This notation means the set given by the indicated array of indicators, which is measurable at each prefix. When $C$ is an event known at $R$, use $U_R(C)$ for [(23.5.9)](#equation-stopping-rectangles-where-the-character-is-represented) with the extra condition $C$. For $a\in\mathcal B_R$, define $\Gamma_R a$ by taking its partial mean on $U_R$ and zero off $U_R$. These maps are multiplicative. For $h\in\mathcal M_R$, $\Gamma h$ is zero off $U_R$, by [(23.5.5)](#equation-stopping-rectangles-analytic-tails-in-both-lists-2).

Define the closed set ${\mathcal K}\subset\Omega$ by imposing *all* the following conditions.

- For a passed stop $R$, require membership in $U_R(C)$ for every event at $R$ with $\chi_R(\mathbf1_C)=1$. This includes membership in $U_R$.

- For every other stop $S$, require membership in $\Omega\setminus U_S$.

<a id="theorem-representation-by-stopped-averages"></a>

#### Theorem 23.5.2. Representation by stopped averages (conditional)

 There is a Borel probability $\nu$ on ${\mathcal K}$ such that

<a id="equation-stopping-rectangles-where-the-character-is-represented-2"></a>

$$
\chi(h)=\int\Gamma h{\,d}\nu,\qquad
              \chi_R(a)=\int\Gamma_R a{\,d}\nu
\tag{23.5.10}
$$

 for all $h\in{\mathcal A}$, every passed $R$, and all $a\in\mathcal B_R$.

<a id="subsection-stopping-rectangles-a-finite-staircase-of-rectangles"></a>

### (vii) A finite staircase of rectangles

First impose only the exclusions for $p$ stops $S_1,\ldots,S_p$ that are not passed. Write $V=\bigcap_{b=1}^p(\Omega\setminus U_{S_b})$. By [(23.5.5)](#equation-stopping-rectangles-analytic-tails-in-both-lists-2)–[(23.5.6)](#equation-stopping-rectangles-a-multiplier-at-each-stop),

<a id="equation-stopping-rectangles-a-finite-staircase-of-rectangles"></a>

$$
\chi(h)=\chi\left(\prod_{b=1}^p(I-P_{S_b})h\right),\qquad
                 |\chi(h)|\le (2p+1)\sup_V|\Gamma h|.
\tag{23.5.11}
$$

 For the bound, fix the full history in one of the spaces. The product on the right inside $\chi$ keeps the double differences with indices in a downward closed subset of the grid. An index is removed exactly when it is strictly beyond one of the realized stops in both lists. This follows from [(23.5.5)](#equation-stopping-rectangles-analytic-tails-in-both-lists-2) as an identity of bounded measurable functions, without any evaluation on null sets.

The retained set has at most $p+1$ maximal corners. Indeed the highest retained second index is nonincreasing in the first and can decrease only just after the first index of one of the $p$ stops. If the corners are $(k_b,l_b)$ for $1\le b\le t$, with $k_b$ increasing, the retained sum is

<a id="equation-stopping-rectangles-a-finite-staircase-of-rectangles-2"></a>

$$
\sum_{b=1}^t h_{k_b l_b}
                       -\sum_{b=1}^{t-1} h_{k_b l_{b+1}} .
\tag{23.5.12}
$$

 To see this, add the rectangles with these corners in order and subtract their intersection with the preceding union at each step. Every index in [(23.5.12)](#equation-stopping-rectangles-a-finite-staircase-of-rectangles-2) is retained. Its membership in the allowed set is known from the prefix at that index, so each term is bounded by $\sup_V|\Gamma h|$ almost everywhere. Taking essential suprema proves [(23.5.11)](#equation-stopping-rectangles-a-finite-staircase-of-rectangles).

In particular no growth with the lengths of the lists occurs in [(23.5.11)](#equation-stopping-rectangles-a-finite-staircase-of-rectangles). An estimate exponential in $p$ would suffice as well, since the next step takes a high power with the finite set of stops fixed.

<a id="subsection-stopping-rectangles-removing-the-finite-constants"></a>

### (viii) Removing the finite constants

Now add any finite list of passed conditions $U_T(C)$ to those used in [(23.5.11)](#equation-stopping-rectangles-a-finite-staircase-of-rectangles), and call the resulting intersection $V'$. Fix a passed $R$ and $a\in\mathcal B_R$. Include $U_R$ as well. Apply [(23.5.11)](#equation-stopping-rectangles-a-finite-staircase-of-rectangles) to

$$
h_N=L_R a^N\prod_{(T,C)}(L_T\mathbf1_C) .
$$

 Each factor in the product has character value one by [(23.5.7)](#equation-stopping-rectangles-a-multiplier-at-each-stop-2). Its partial means vanish off $U_T(C)$, by the tail property and measurability at $T$. On $U_R$ we have $\Gamma(L_R a^N)=\Gamma(L_R)(\Gamma_R a)^N$ by conditioning on the remaining variables. Thus

$$
|\chi_R(a)|^N\le C_{\rm fin}\sup_{V'}|\Gamma_R a|^N ,
$$

 where $C_{\rm fin}<\infty$ depends only on the fixed list and $K$. The same argument with the constant one shows that the finite intersections are nonempty. Taking $N$-th roots and then using compactness for the full intersection gives

<a id="equation-stopping-rectangles-removing-the-finite-constants"></a>

$$
|\chi_R(a)|\le\max_{{\mathcal K}}|\Gamma_R a|.
\tag{23.5.13}
$$

 For example, if the right side were strictly smaller, the open set where that strict inequality holds would contain a finite intersection by compactness.

On ${\mathcal K}$ the maps $\Gamma_R$ agree on their common inputs for comparable passed stops. The algebra of their restrictions is directed by taking the coordinatewise maximum of stops. By [(23.5.7)](#equation-stopping-rectangles-a-multiplier-at-each-stop-2), compatibility of the characters and [(23.5.13)](#equation-stopping-rectangles-removing-the-finite-constants), the assignments $\Gamma_R a\mapsto\chi_R(a)$ give one well-defined contractive unital linear functional there. They include the original $\Gamma h$ on ${\mathcal K}$, using $(0,0)$.

Extend to $C({\mathcal K})$ by Hahn–Banach. The norm and the value on one are both one, so the extension is positive. The Riesz representation theorem proves [(23.5.10)](#equation-stopping-rectangles-where-the-character-is-represented-2). $\square$

In particular each bounded measurable scalar of a passed history is constant on ${\mathcal K}$ with value given by [(23.5.7)](#equation-stopping-rectangles-a-multiplier-at-each-stop-2). This follows first for indicators from the definition of ${\mathcal K}$, then by uniform approximation by simple functions.

<a id="subsection-stopping-rectangles-moving-in-one-list"></a>

### (ix) Moving in one list

Let $R=(r,s)$ be passed. A rule $S=(r,\sigma)$ may continue reading $Y$, with $\sigma\ge s$ a stopping time in that list given the histories at $R$. This is again a stopping rectangle.

<a id="lemma-truncation-lemma"></a>

#### Lemma 23.5.3. Truncation lemma

 If $S$ is not passed, every $a\in\mathcal B_R$ satisfies

<a id="equation-stopping-rectangles-moving-in-one-list"></a>

$$
\chi_R(a)=\chi_R(a^{[\sigma]}) ,
\tag{23.5.14}
$$

 where $a^{[\sigma]}$ averages out $Y$ after $\sigma$, retaining all of $X$.

Indeed $a^{[\sigma]}\in\mathcal B_R$. For $Y$ this is ordinary stopping of the analytic martingale, since the decision to take a new step depends only on earlier variables. The decision is independent of future $X$, so the other analytic condition is preserved. The function

$$
L_R(a-a^{[\sigma]})
$$

 belongs to $\mathcal M_S$. The first factor supplies the tail after $r$ in $X$ and the second the tail after $\sigma$ in $Y$. Now [(23.5.6)](#equation-stopping-rectangles-a-multiplier-at-each-stop)–[(23.5.7)](#equation-stopping-rectangles-a-multiplier-at-each-stop-2) prove [(23.5.14)](#equation-stopping-rectangles-moving-in-one-list). $\square$

**Small steps.** When using [(23.5.1)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences)–[(23.5.2)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences-2) to test the bidisk assertion we may require the maximum step size to tend to zero. Indeed, if for each $\delta$ there were any positive allowable step bound with finite uniform cost, the resulting choice of function $\lambda(\delta)$ would give the condition in [Definition 23.1.1](#definition-the-affine-tree-test). Thus failure gives one $\delta$ for which arbitrarily small step bounds still have unbounded cost. Use successively smaller bounds in the sequence in [§23.5(i)](#subsection-stopping-rectangles-an-algebra-of-bounded-sequences). Choose the terms so their finite costs tend to infinity. The finite-cost assertion follows from the elementary extension in [§23.5(x)](#subsection-stopping-rectangles-a-simultaneous-hitting-rule).

Consequently $\chi$ kills all sequences supported at finitely many indices. Otherwise it would select one index, where the row has an inverse, contradicting [(23.5.2)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences-2). Changes to finitely many terms will be harmless below.

<a id="subsection-stopping-rectangles-a-simultaneous-hitting-rule"></a>

### (x) A simultaneous hitting rule

At a fixed sequence index start with $g_0=u_0$. Given a column $g_{i-1}$ solving the preceding equation, use

$$
b_i=u_{i-1}/(1+(f_{i n}-f_{i-1,n})u_{i-1}),\qquad
             g_i=b_i+(I-b_i f_{i n})g_{i-1}.
$$

 This solves the new equation, with mean $g_{i-1}$ in $\xi_i$. Indeed $b_i$ has mean $u_{i-1}$ and all factors are analytic in the new variable and in $Y$. Hence $g_n$ is an inverse of finite norm. The bound from this argument may grow with $n$.

<a id="lemma-hitting-lemma"></a>

#### Lemma 23.5.4. Hitting lemma

 Take a finite tuple $h\in\mathcal B_R$ of norm at most one that, given the histories at $R$, uses only the remaining $Y$'s. Suppose the maximum size of a new difference tends to zero along the sequence. Put $c=\chi_R(h)$ componentwise. For every $0<\epsilon<1$ there is a passed $S=(r,\sigma)$ with

<a id="equation-stopping-rectangles-a-simultaneous-hitting-rule"></a>

$$
|\chi_S(h^{[\sigma]})-c|\le\epsilon .
\tag{23.5.15}
$$

 In fact the stopped values on ${\mathcal K}$ have this property.

Use the first time the mean lies in the closed $\epsilon$-ball about $c$, starting at $s$, and take the final index if no hit occurs. Suppose the resulting $S$ is not passed. The event $E$ of an immediate hit must satisfy $\chi_R(\mathbf1_E)=0$. Otherwise $L_R\mathbf1_E$ belongs to $\mathcal M_S$ and has nonzero character value.

On the complement of $E$, every partial mean of $h^{[\sigma]}-c$ has norm at least $\epsilon/2$ for all large sequence indices, since the first entry into the ball has step size at most $\epsilon/2$. The norm is at most two and the step sizes are eventually at most $\epsilon/4$. The one-list lemma in [§23.5(ii)](#subsection-stopping-rectangles-uniform-inverses-with-measurable-parameters) supplies a bounded inverse on this complement. Extend it by zero elsewhere. This contradicts [(23.5.14)](#equation-stopping-rectangles-moving-in-one-list), which says $\chi_R(h^{[\sigma]}-c)=0$. Hence $S$ is passed. On ${\mathcal K}$ it is strictly before the final depth, so a hit occurred. The stopped tuple is a function of the passed histories and [(23.5.15)](#equation-stopping-rectangles-a-simultaneous-hitting-rule) follows. $\square$

<a id="subsection-stopping-rectangles-what-the-two-orders-give"></a>

### (xi) What the two orders give

For a passed $R=(r,s)$ write

$$
a_R=\chi_R(f_{r n}),\qquad b_R=\chi_R(f_{n s}),\qquad
                      c_R=\chi_R(f_{rs}).
$$

 These functions use the indicated means on each piece of $R$. Each is analytic in the remaining lists. In particular $f_{r n}$ has a bounded inverse in $\mathcal B_R^m$ by [(23.5.3)](#equation-stopping-rectangles-uniform-inverses-with-measurable-parameters), and likewise for $f_{n s}$. Thus $|a_R|,|b_R|\ge 1/K$. In fact

<a id="equation-stopping-rectangles-what-the-two-orders-give"></a>

$$
|a_R|,\ |b_R|,\ |c_R|\ \ge\delta .
\tag{23.5.16}
$$

 For $c_R$ use the past history and [(23.5.1)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences). For $a_R$ apply [(23.5.15)](#equation-stopping-rectangles-a-simultaneous-hitting-rule) to $h=f_{r n}$, whose partial means after $R$ are the $f_{r j}$. These all have norm at least $\delta$. Letting $\epsilon$ tend to zero gives the bound. Move in $X$ to get the other one.

**A finite array.** Starting with $R_0=(0,0)$, choose any fixed finite number of successive passed stops $R_1,\ldots,R_N$, advancing in $X$ at odd steps and $Y$ at even steps. They can be chosen to satisfy the following inequalities simultaneously, writing $R_i=(r_i,s_i)$:

<a id="equation-stopping-rectangles-what-the-two-orders-give-2"></a>

$$
\begin{aligned}
 |\chi_{R_j}(f_{r_i s_j})-a_{R_i}|&\le\epsilon
                            \quad (i<j,\ j\text{ even}),\\
 |\chi_{R_j}(f_{r_j s_i})-b_{R_i}|&\le\epsilon
                            \quad (i<j,\ j\text{ odd}).              \end{aligned}
\tag{23.5.17}
$$

 Indeed, before each even step collect the $f_{r_i n}$ for all preceding stops. Their histories in $X$ are known and the character values agree with the older ones by [(23.5.7)](#equation-stopping-rectangles-a-multiplier-at-each-stop-2). Apply [(23.5.15)](#equation-stopping-rectangles-a-simultaneous-hitting-rule) to this finite tuple, rescaling it and the tolerance. Do the same for $X$ at odd steps. One can require a strict advance before each application by [(23.5.8)](#equation-stopping-rectangles-the-distinction-survives-a-single-step). At a passed stop the coordinate being advanced has not yet been exhausted on ${\mathcal K}$.

<a id="subsection-stopping-rectangles-why-the-two-lists-still-matter"></a>

### (xii) Why the two lists still matter

For a stop $S=(r,s)$ that is not passed, define two ideals in ${\mathcal A}$ by

$$
I_X(S)=\{h:h_{r n}=0\},\qquad I_Y(S)=\{h:h_{n s}=0\}.
$$

 Here zero is required on each piece of the stop, with the other list fully exposed. These are ideals by multiplicativity of partial means. Their product lies in $\mathcal M_S$, and so

<a id="equation-stopping-rectangles-why-the-two-lists-still-matter"></a>

$$
\chi(I_X(S))=0\quad\text{or}\quad
                   \chi(I_Y(S))=0 .
\tag{23.5.18}
$$

 Indeed if there were a nonzero character value on each ideal, their product would contradict [(23.5.6)](#equation-stopping-rectangles-a-multiplier-at-each-stop).

For a general stop [(23.5.18)](#equation-stopping-rectangles-why-the-two-lists-still-matter) does not supply a truncation as in [(23.5.14)](#equation-stopping-rectangles-moving-in-one-list). The rule determining $r$ can use part of $Y$. For example take one variable in each list. Read $\eta_1$ and put $s=1$, $r=\mathbf1_{\{{\operatorname{Re}}\eta_1>0\}}$. For $h=\xi_1$ we get $h_{r n}=\xi_1\mathbf1_{\{{\operatorname{Re}}\eta_1>0\}}$, which does not belong to ${\mathcal A}$. The negative Fourier coefficient at $-1$ in the second variable is nonzero.

**The missing conclusion.** By [(23.5.2)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences-2) and [(23.5.10)](#equation-stopping-rectangles-where-the-character-is-represented-2) the vector of partial means $\Gamma f$ has average zero under $\nu$, and every positive-degree holomorphic monomial in its entries also has average zero. Every value has norm at least $\delta$. Such moment conditions alone allow, for instance, the law of $(\delta\zeta,0,\ldots,0)$ for a uniform circle variable $\zeta$.

A joint version of [(23.5.15)](#equation-stopping-rectangles-a-simultaneous-hitting-rule) for $h=f$ and $c=0$ would contradict [(23.5.1)](#equation-stopping-rectangles-an-algebra-of-bounded-sequences) as soon as the tolerance were smaller than $\delta$. Equation [(23.5.17)](#equation-stopping-rectangles-what-the-two-orders-give-2) gives control with an earlier history held fixed. It does not estimate the simultaneous value with both histories still moving. Proving that control or excluding the representing law by another argument remains necessary here.

<a id="section-variation-and-the-cost-of-division"></a>

## 23.6. Variation and the cost of division

For a pair, a variation quantity gives a linear bound on the inverse cost. The estimate measures changes of the data along specified paths, so its application to a class requires a common bound on this variation.

Let $F$ be a holomorphic row of finite length $m$, with $0<\delta\le |F|\le1$ on the bidisk. Write ${\mathfrak M}(F)$ for the least supremum norm of a holomorphic solution of $FG=1$, or infinity if there is no bounded solution. Use Euclidean norms and $dA=dx\,dy/\pi$. For a fixed real $b>1$ set

$$
{\mathfrak V}(\xi,w)=\int_{\mathbb D}
            \frac{(1-|z|)^{b-1}}{|\xi-z|^b}
                 |\partial_z F(z,w)|\,dA(z),\qquad \xi\in{\mathbb T} .
$$

<a id="theorem-variation-and-the-cost-of-division"></a>

#### Theorem 23.6.1.

 For two entries we have the linear estimate

<a id="equation-variation-and-the-cost-of-division"></a>

$$
\boxed{\quad
       {\mathfrak M}(F)\le C_{\delta,b}
        \left(1+\sup_{\xi\in{\mathbb T},\ w\in{\mathbb D}}{\mathfrak V}(\xi,w)\right).
        \quad}
\tag{23.6.1}
$$

 It suffices, for example, that the total variation of the row on every chord in the first disk be uniformly bounded. The proof uses cancellation in an alternating sum of determinants. It also gives a bound averaged against an extremal measure, even after polynomial localization of that measure.

**For any number of entries.** A third exterior power enters the calculation. [§23.6(vii)](#subsection-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision) bounds the additional terms by a sum over a binary subdivision. [§23.6(viii)](#subsection-variation-and-the-cost-of-division-intervals-of-small-directional-change) gives a different bound, $C_\delta(1+k)^{\alpha_\delta}$ with $0<\alpha_\delta<1$, if $k$ intervals of scales suffice to keep the variation of the direction small on each interval. Both estimates are independent of the row length.

The first estimate uses the full row. [§23.7(x)](#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) used the direction alone and gave an exponential bound. [§23.6(xiv)](#subsection-variation-and-the-cost-of-division-which-changes-are-being-measured) here compares the two hypotheses. No uniform bound for unrestricted corona data follows from either one.

<a id="subsection-variation-and-the-cost-of-division-a-bounded-inverse-after-multiplication-by-a-power"></a>

### (i) A bounded inverse after multiplication by a power

Suppose $B(z,w)$ is a holomorphic row with $\delta_0\le|B|\le2$, $|\partial_z B|\le Hn$, where $n\ge1$ is an integer and $H\ge1$. There is a holomorphic column $V$ with

<a id="equation-variation-and-the-cost-of-division-a-bounded-inverse-after-multiplication-by"></a>

$$
BV=z^n,\qquad {\left\|V\right\|_{\infty}}\le C_{\delta_0,H}.
\tag{23.6.2}
$$

 We give a direct proof. At each fixed $z$ take a disk inverse in $w$ with norm at most $C(\delta_0)$ independent of length, by the vector form of the disk corona theorem. The same column has pairing within $1/2$ of one at all $z'$ within $\gamma/n$ for a small $\gamma=\gamma(\delta_0,H)$.

Take a finite $\gamma/(4n)$-net in the disk with this separation, and a smooth partition of unity on the disk subordinate to the disks of radius $\gamma/n$. One obtains bounded overlap and derivatives at most $C_{\delta_0,H}n$ by normalizing translated smooth bumps equal to one on the concentric half disks. Divide each column by its new pairing and combine by the partition. This gives a column $a$ smooth in $z$, holomorphic in $w$, with $Ba=1,\ |a|\le C,\ |{\partial_{\bar z}} a|\le Cn$.

For a row $B$ write $D_B=\iota_B$ for contraction on the exterior algebra. Thus $D_B(v\wedge u)=(Bv)u-v\wedge D_B u$ for a vector $v$, and $D_B^2=0$. Solve

$$
{\partial_{\bar z}} U=z^n a\wedge{\partial_{\bar z}} a,\qquad
                            V=z^n a-D_B U .
$$

 [§23.6(ii)](#subsection-variation-and-the-cost-of-division-the-boundary-layer-in-the-disk) gives a bounded $U$ holomorphic in $w$. Since $B{\partial_{\bar z}} a=0$, we have ${\partial_{\bar z}} V=0$ and $BV=z^n$, proving [(23.6.2)](#equation-variation-and-the-cost-of-division-a-bounded-inverse-after-multiplication-by). Holomorphy follows also for distributional solutions.

**The disk input.** For the length-independent bound one may use the disk case of Treil and Wick, Theorem 0.1 [[46]](../references.md#ref-treil-wick) for a scalar target. The only exterior norm estimate used above is $|v\wedge u|\le|v|\,|u|$ for a vector $v$.

<a id="subsection-variation-and-the-cost-of-division-the-boundary-layer-in-the-disk"></a>

### (ii) The boundary layer in the disk

For a field $h$ with $|h(s,w)|\le C n |s|^n$, holomorphic in $w$, use

$$
U(z,w)=\int_{\mathbb D}
          \frac{1-|s|^2}{(z-s)(1-\bar s z)}h(s,w)\,dA(s).
$$

 The factor of $1/(z-s)$ is holomorphic in $z$ and equals one at $z=s$. This gives ${\partial_{\bar z}} U=h$ by the fundamental solution. Absolute integration with the stated common bound preserves holomorphy in $w$.

Here are details of the uniform estimate. Put $r=|s|,\ R=|z|$. The part with $\min(r,R)<1/2$ can be handled directly. On $r<3/4$ the density $n r^n$ is bounded and the kernel is at most $2/|z-s|$. When $R<1/2,\ r\ge3/4$ the kernel is bounded and the density has bounded integral.

For $r,R\ge1/2$, put $a=|r-R|$, $d=1-r$, and let $\theta$ be the angle difference in $[-\pi,\pi]$. The two denominators are bounded below by absolute multiples of $a+|\theta|$ and $d+|\theta|$, respectively. For $r\ne R$ the angular integral is at most

$$
C\int_0^\pi\frac{d\,du}{(a+u)(d+u)}
                    \le C\big(1+\log(1+d/a)\big).
$$

 Split at $d$ for the last inequality. Integrating radially, setting $t=n(1-r)$, $x=n(1-R)$, and using $r^n\le\exp(-t)$, reduces the bound to

$$
C\int_0^\infty e^{-t}
                    \big(1+\log(1+t/|t-x|)\big)\,dt .
$$

 Use $\log(1+t/|t-x|)\le\log(1+t)+ \max(0,-\log|t-x|)$. The last term has unweighted integral at most two. This proves [(23.6.2)](#equation-variation-and-the-cost-of-division-a-bounded-inverse-after-multiplication-by) with no loss as $n\to\infty$. $\square$

<a id="subsection-variation-and-the-cost-of-division-agreement-of-taylor-coefficients"></a>

### (iii) Agreement of Taylor coefficients

Put $n_j=2^j,\ j=0,1,\ldots$. Use a smooth function $\chi$ supported in $[-16,16]$ and equal to one on $[-8,8]$. For $n=n_j$, $r_n=\exp(-c/n)$ and a fixed small $c>0$, set

<a id="equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients"></a>

$$
\begin{aligned}
       k_n(\theta)&=\sum_{a\in\mathbb Z}
             \chi(a/n)(e^{ca/n}-1)e^{ia\theta},\\
       B_j(z,w)&=F(r_n z,w)+
           \int_{-\pi}^{\pi} k_n(\theta) F(r_n z e^{-i\theta},w)
                                             \frac{d\theta}{2\pi}.
 \end{aligned}
\tag{23.6.3}
$$

 For every integer $h\ge2$,

$$
|k_n(\theta)|\le C_h c n (1+n|\theta|)^{-h}
                         \qquad(|\theta|\le\pi,\ 0<c\le1/4).
$$

 Indeed the coefficients are $O(c)$ and their $h$-th differences are $O_h(c n^{-h})$. Use the direct sum bound and summation by parts. Choose $c=c_\delta$ so that the integral in [(23.6.3)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients) has norm at most $\delta/2$. Then

<a id="equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients-2"></a>

$$
\delta/2\le|B_j|\le2,\qquad
    |\partial_z B_j|\le C_\delta n_j,\qquad
           B_j-F\in z^{8n_j+1}{H^\infty}({\mathbb D^2})^m .
\tag{23.6.4}
$$

 Use Cauchy's estimate for the derivative. For the last property read the Taylor coefficients in [(23.6.3)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients). Thus $B_j\to F$ locally uniformly. If $F$ is polynomial in $z$ of degree at most $8n_J$, $B_J=F$ exactly.

By [(23.6.2)](#equation-variation-and-the-cost-of-division-a-bounded-inverse-after-multiplication-by) choose meromorphic columns $v_j=z^{-n_j}V_j$ with $B_jv_j=1$ and ${\left\|V_j\right\|_{\infty}}\le C_\delta$. All poles are allowed only at $z=0$. At $j=0$ choose a bounded holomorphic inverse instead. Indeed take a bounded disk inverse $Y(w)$ at $z=0$ and use $Y+V_0(1-B_0Y)/z$. Its norm is bounded since the quotient of a bounded analytic function by $z$, when holomorphic, preserves the supremum norm.

<a id="subsection-variation-and-the-cost-of-division-cancellation-of-all-the-poles"></a>

### (iv) Cancellation of all the poles

Write $D_j=\iota_{B_j}$. For $a<b$ set $d_{ab}=v_a\wedge v_b$ and put

<a id="equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles"></a>

$$
C_0=0,\qquad C_j=\sum_{i=1}^j d_{i-1,i},\qquad
                         g_j=v_j-D_j C_j .
\tag{23.6.5}
$$

 Although all terms may have poles, $g_j$ is bounded holomorphic on the bidisk for each fixed $j$, and $B_jg_j=1$. In fact

<a id="equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles-2"></a>

$$
g_j-g_{j-1}
        =(1-B_j v_{j-1})v_j-(D_j-D_{j-1}) C_{j-1}.
\tag{23.6.6}
$$

 The first coefficient is $(B_{j-1}-B_j)v_{j-1}$. In both terms the row difference vanishes through order $8n_{j-1}$ in $z$. The maximum pole orders in the other factors are at most $n_{j-1}+n_j$ and $2n_{j-1}$, respectively. This proves analyticity by induction starting at $v_0$. Boundedness for each $j$ follows by removing powers in bounded analytic numerators. The equation follows from $D_j^2=0$.

**Freedom in degree three.** For a fixed last index $J$, one may replace $C_J$ by

<a id="equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles-3"></a>

$$
C_J-\sum_{r\le J}D_r T_r
\tag{23.6.7}
$$

 provided each trivector $T_r$ has the form $z^{-3n_r}$ times a bounded holomorphic function. Indeed $D_J D_r T_r=(D_J-D_r)D_r T_r$ is holomorphic by [(23.6.4)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients-2). The row equation is unchanged. This freedom will be used in [§23.6(vii)](#subsection-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision). For two entries every trivector is zero.

**Boundary convention.** For fixed $w\in{\mathbb D}$, all these identities hold at almost every $\xi\in{\mathbb T}$ in the first variable by radial limits. There $|v_i|\le C_\delta$. Estimates on that circle transfer to the disk by the maximum principle for bounded analytic functions. The approximating rows themselves extend across that circle by [(23.6.3)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients).

<a id="subsection-variation-and-the-cost-of-division-only-the-changes-of-the-row-remain"></a>

### (v) Only the changes of the row remain

Identify bivectors on $\mathbb C^2$ with their scalar coefficients. Work pointwise on the first circle, at a fixed value of $w$, and let

$$
p_i=\frac{B_i^*}{|B_i|^2},\qquad N_i=(-B_{i,2},B_{i,1})^t,\qquad
                a_i=\det(p_i,v_i).
$$

 Since $\det(p_i,N_i)=1$, we have $v_i=p_i+a_i N_i$ with $|a_i|\le C_\delta$. The functions $p_i,N_i$ are used just to estimate [(23.6.5)](#equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles).

For each $i>0$,

$$
\big|\det(v_{i-1},v_i)-(a_i-a_{i-1})\big|
                              \le C_\delta |B_i-B_{i-1}| .
$$

 Indeed in the second column replace $p_i+a_iN_i$ by $p_{i-1}+a_iN_{i-1}$. The cost follows from [(23.6.4)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients-2) and the Lipschitz bound on $B\mapsto B^*/|B|^2$ away from zero. The new determinant is exactly $a_i-a_{i-1}$. Summing gives

<a id="equation-variation-and-the-cost-of-division-only-the-changes-of-the-row"></a>

$$
|C_J|\le C_\delta\left(1+\sum_{i=1}^J|B_i-B_{i-1}|\right),
        \qquad
      |g_J|\le C_\delta\left(1+\sum_{i=1}^J|B_i-B_{i-1}|\right).
\tag{23.6.8}
$$

 In particular the estimate does not count changes in the chosen disk inverses when two successive rows agree. In [§23.6(vi)](#subsection-variation-and-the-cost-of-division-localization-near-a-boundary-direction) we show

<a id="equation-variation-and-the-cost-of-division-only-the-changes-of-the-row-2"></a>

$$
\sum_{i\ge1}|B_i(\xi,w)-B_{i-1}(\xi,w)|
                              \le C_{\delta,b}{\mathfrak V}(\xi,w).
\tag{23.6.9}
$$

 If the right side is uniformly bounded, [(23.6.8)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row) gives a common bound on the $g_J$. A locally uniform subsequential limit solves $FG=1$ by [(23.6.4)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients-2). This proves [(23.6.1)](#equation-variation-and-the-cost-of-division) subject to [(23.6.9)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row-2).

If $F$ is polynomial, [(23.6.8)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row) applies to a single solution for $J$ large enough. It also holds on the two-dimensional torus almost everywhere for the same solution by taking boundary values in both variables. In this case [(23.6.9)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row-2) extends to $|w|=1$.

<a id="subsection-variation-and-the-cost-of-division-localization-near-a-boundary-direction"></a>

### (vi) Localization near a boundary direction

Fix $\xi,w$ and suppress the second variable. Along a radius we have

$$
|F(r_n\xi)-F(r_{2n}\xi)|\le
                      \int_{r_n}^{r_{2n}} |F'(r\xi)|\,dr .
$$

 Since $k_n$ has mean zero, in [(23.6.3)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients) one can subtract $F(r_n\xi)$ inside the integral. Integrate the derivative along the arc between the arguments and use the kernel bound with $h>b+2$. The remaining error at this scale is at most

$$
C_b\int_{-\pi}^{\pi}
              (1+n|u|)^{-b}|F'(r_n\xi e^{iu})|\,du .
$$

 For either integral apply the submean inequality to $|F'|$ on disks of radius $c/(20n)$ about the integration points. Their union lies in $c/(4n)\le1-|z|\le2c/n$. For each $z$ the contributing part of the segment or arc has length at most $C/n$. On the arc, $1+n|u|$ is comparable to $1+n|\xi-z|$, and on the segment the latter is bounded. Thus the total cost at scale $n$ is at most

$$
C_{\delta,b}\int_{c/(4n)\le1-|z|\le2c/n}
              \frac{(1-|z|)^{b-1}|F'(z)|}{|\xi-z|^b}\,dA(z).
$$

 Sum by bounded overlap of the dyadic bands to get [(23.6.9)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row-2). This finishes the proof of [Theorem 23.6.1](#theorem-variation-and-the-cost-of-division). $\square$

**Chords.** Since $b>1$ and $1-|z|\le|\xi-z|$, the weight in ${\mathfrak V}$ is at most $1/|\xi-z|$. In polar coordinates about $\xi$, the area factor cancels this denominator. The integral in a fixed inward direction is the total variation on the chord starting at $\xi$. Thus if all these chord variations are at most $T$, uniformly in $w$, the bound in [(23.6.1)](#equation-variation-and-the-cost-of-division) is at most $C_{\delta,b}(1+T)$.

**The symmetric assertion.** All proofs apply with $z,w$ exchanged. In particular one may use the smaller of the two uniform variation bounds.

<a id="subsection-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision"></a>

### (vii) A sum indexed by a subdivision

Subdivide $[0,J]$ at an arbitrary integer $b$ strictly between its endpoints, then subdivide both parts until all intervals have length one. Write $\mathcal T$ for the triples $(a,b,c)$ of left endpoint, split and right endpoint. Assume $J\ge1$.

<a id="theorem-a-sum-indexed-by-a-subdivision"></a>

#### Theorem 23.6.2.

 For each such tree there is a bounded analytic column $g$ with $B_Jg=1$ and the following pointwise bound on the first circle at each fixed $w\in{\mathbb D}$,

<a id="equation-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision"></a>

$$
|g|\le C_\delta\left(1+\sum_{(a,b,c)\in\mathcal T}
                      (|B_c-B_a|+|B_c-B_b|)\right).
\tag{23.6.10}
$$

 In particular, denoting the pointwise sum of successive differences by $V=\sum_{i=1}^J|B_i-B_{i-1}|$, one can achieve

<a id="equation-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision-2"></a>

$$
|g|\le C_\delta
                \left(1+V\left[1+\log^+\frac{J}{V}\right]\right)
\tag{23.6.11}
$$

 with the term containing $V$ set to zero for $V=0$.

**Proof.** Sum $d_{ab}+d_{bc}-d_{ac}$ over all triples. Every internal edge cancels, giving $C_J-d_{0J}$ with $C_J$ as in [(23.6.5)](#equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles). For each triple subtract $D_c(v_a\wedge v_b\wedge v_c)$, as permitted by [(23.6.7)](#equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles-3). The resulting contribution from that triple is exactly

<a id="equation-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision-3"></a>

$$
(1-B_c v_a)d_{bc} + (B_c v_b-1)d_{ac}.
\tag{23.6.12}
$$

 Use $B_a v_a=B_b v_b=1$ to bound this by $C_\delta(|B_c-B_a|+|B_c-B_b|)$. The remaining $d_{0J}$ is bounded as well. Equation [(23.6.5)](#equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles) with this modified bivector proves [(23.6.10)](#equation-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision).

Bisect as evenly as possible. At depth $j$ there are at most $2^j$ intervals with disjoint interiors. The sum there is at most $C\min(2^j,V)$. Summing up to $\lceil\log_2 J\rceil$ and splitting at $2^j$ comparable to $V$ proves [(23.6.11)](#equation-variation-and-the-cost-of-division-a-sum-indexed-by-a-subdivision-2). $\square$

<a id="subsection-variation-and-the-cost-of-division-intervals-of-small-directional-change"></a>

### (viii) Intervals of small directional change

Define the pointwise variation of the direction on a list by

$$
\mathcal W_{a,b}(\xi,w)=\sum_{j=a+1}^b
                  |B_j(\xi,w)\wedge B_{j-1}(\xi,w)|.
$$

 Wedge products of rows mean exterior products of covectors. By the common upper and lower bounds in [(23.6.4)](#equation-variation-and-the-cost-of-division-agreement-of-taylor-coefficients-2), the summands are comparable to the distances between the orthogonal projections onto the corresponding complex lines, in Hilbert–Schmidt norm.

<a id="theorem-intervals-of-small-directional-change"></a>

#### Theorem 23.6.3.

 Suppose $0=i_0<i_1<\cdots<i_k=J$ and $\mathcal W_{i_{r-1},i_r}\le1$ on ${\mathbb T}\times{\mathbb D}$ for every $r$. Then

<a id="equation-variation-and-the-cost-of-division-intervals-of-small-directional-change"></a>

$$
{\mathfrak M}(B_J)\le C_\delta(1+k)^{\alpha_\delta},
                   \qquad 0<\alpha_\delta<1 .
\tag{23.6.13}
$$

 If such a partition with a common bound on $k$ exists for arbitrarily large $J$, the same estimate holds for $F$. The argument uses a transport matrix from [§23.7(x)](#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords).

**A transport on one interval.** For $a<j\le b$ write $B=B_{j-1},\ C=B_j,\ v=v_j$ and put

$$
t=Bv,\qquad T_j=t I+v(B-t C).
$$

 Then $C T_j=B$, and $T_j-I$ is analytic with a zero at least of order $8n_{j-1}+1-2n_j$ in $z$. Indeed $t-1=(B-C)v$ and $B-tC=(B-C)-(t-1)C$. On the first circle decompose $B=\lambda C+R$ with $R$ orthogonal to $C$. Since

$$
t=\lambda+R v,\qquad B-t C=R-(R v) C,\qquad
                     |R|=|B\wedge C|/|C|,
$$

 we have

<a id="equation-variation-and-the-cost-of-division-intervals-of-small-directional-change-2"></a>

$$
\left\|T_j\right\|_{{\mathrm{op}}}\le
                 \frac{|B|}{|C|}\exp(C_\delta|B\wedge C|).
\tag{23.6.14}
$$

 The norm ratios telescope on each interval.

<a id="subsection-variation-and-the-cost-of-division-one-step-for-a-whole-interval"></a>

### (ix) One step for a whole interval

Let the terminal row be $R=B_J$. Set

$$
e_j=R v_j=1+(R-B_j)v_j.
$$

 These are bounded analytic scalars of norm at most $C_\delta$. For $i\le j$ the function $e_i(1-e_j)$ has the uniformly bounded analytic lift $v_i(1-e_j)$ through $R$. Indeed $1-e_j$ vanishes to order at least $7n_j+1$ when $j<J$, and $e_J=1$.

If $\mathcal W_{a,b}\le1$, put $u=T_b\cdots T_{a+1} v_a$. Then $B_b u=1$. By [(23.6.14)](#equation-variation-and-the-cost-of-division-intervals-of-small-directional-change-2), $u$ is uniformly bounded on the first circle. Furthermore $u-v_a$ is analytic because the zeros in $T_j-I$ absorb the possible pole of $v_a$. Define

$$
L=u-v_a+(D_b-D_J)(u\wedge v_b).
$$

 The last term is analytic since $R-B_b$ vanishes through order $8n_b$, and the wedge has pole order at most $2n_b$. The circle bound gives ${\left\|L\right\|_{\infty}}\le C_\delta$. Now $D_b(u\wedge v_b)=v_b-u$, so

<a id="equation-variation-and-the-cost-of-division-one-step-for-a-whole-interval"></a>

$$
L=v_b-v_a-D_J(u\wedge v_b),\qquad
                            R L=e_b-e_a .
\tag{23.6.15}
$$

 This proves the adjacent difference estimate on the selected sublist. Use the Hilbert space estimate [(30.2.5)](cyclic-and-branched-covers.md#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales)–[(30.2.6)](cyclic-and-branched-covers.md#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales-2) on $e_{i_0},\ldots,e_{i_k}$. It gives an analytic lift for $1-e_0$ of norm at most $C_\delta k^{\alpha_\delta}$. Add the bounded $v_0$ to get [(23.6.13)](#equation-variation-and-the-cost-of-division-intervals-of-small-directional-change). A normal limit proves the last assertion. $\square$

**In particular.** The condition holds on each interval where the sum of the suprema of the summands is at most one. Large individual jumps can be treated separately by [(23.6.14)](#equation-variation-and-the-cost-of-division-intervals-of-small-directional-change-2)–[(23.6.15)](#equation-variation-and-the-cost-of-division-one-step-for-a-whole-interval), since every single summand is at most four. Thus $k$ can be replaced up to an absolute factor by one plus the sum of those suprema. A common partition can be less costly than this sum.

<a id="subsection-variation-and-the-cost-of-division-localization-of-a-norming-measure"></a>

### (x) Localization of a norming measure

Let $F$ be polynomial and let $p=z^n w^\ell$ with $n,\ell\ge0$. Write $A=A({\mathbb D^2})$ and $M=\inf\{{\left\|G\right\|_{\infty}}:G\in A^m,\ FG=p\}$. The infimum is finite since characters of $A$ are evaluations on the closed bidisk, by polynomial density. Some solution for 1 exists by the maximal ideal theorem. We also get the same infimum with bounded holomorphic solutions. Dilate such a solution and correct the uniformly small error in the equation with a fixed solution for 1.

Use $M_0$ for the cost of the right side 1, so $M\le M_0$.

<a id="proposition-localization-of-a-norming-measure"></a>

#### Proposition 23.6.4.

 There are a probability $\mu$ on $\mathbb T^2$, a column $g$ of norm one almost everywhere for $\mu$, and a scalar $\gamma$ such that

<a id="equation-variation-and-the-cost-of-division-localization-of-a-norming-measure"></a>

$$
|\gamma|\le M_0,\qquad \int\gamma\,d\mu=M,\qquad
                      \left\|\gamma-M\right\|_{L^2(\mu)}\le\sqrt{M_0^2-M^2}.
\tag{23.6.16}
$$

 For every trigonometric polynomial $W$ supported on $[-n,n]\times[-\ell,\ell]$ we have

<a id="equation-variation-and-the-cost-of-division-localization-of-a-norming-measure-2"></a>

$$
\boxed{\quad
           \int W\gamma F U\,d\mu=\int W p\,g^* U\,d\mu
                                         \qquad(U\in A^m).\quad}
\tag{23.6.17}
$$

 One may replace $\gamma$ by $M$ if $M=M_0$. In general retaining $\gamma$ is essential to the proof.

**Proof.** In $A^m/\ker F$, norm the class of a solution for $p$ by a functional of norm one. Extend it to continuous columns on the torus and write its polar decomposition as $\int g^*(\cdot)\,d\mu$. Take $G_i$ solving $FG_i=1$ with ${\left\|G_i\right\|_{\infty}}\to M_0$. The functions $p g^*G_i$ have integral $M$. Take a weak-star limit in $L^\infty(\mu)$, passing to a subsequence, and call it $\gamma$. This gives [(23.6.16)](#equation-variation-and-the-cost-of-division-localization-of-a-norming-measure). The column $pW(U-(FU)G_i)$ is analytic because $pW$ has nonnegative indices. It belongs to $\ker F$. Apply the functional and pass to the limit to get [(23.6.17)](#equation-variation-and-the-cost-of-division-localization-of-a-norming-measure-2). $\square$

<a id="subsection-variation-and-the-cost-of-division-the-error-is-the-difference-of-two-costs"></a>

### (xi) The error is the difference of two costs

For a trigonometric polynomial $W$ in the same box with $W\ge0$, [Proposition 23.6.4](#proposition-localization-of-a-norming-measure) gives

<a id="equation-variation-and-the-cost-of-division-the-error-is-the-difference-of"></a>

$$
\begin{aligned}
 \left|\int W F U\,d\mu\right|
   &\le \frac1M\int W|U|\,d\mu+
              \frac{\sqrt{M_0^2-M^2}}{M}\left\|W F U\right\|_{L^2(\mu)},\\
 \int W|G|\,d\mu&\ge
          M_0\int W\,d\mu-(M_0-M){\left\|W\right\|_{\infty}}
                                      \qquad(FG=1,\ G\in A^m).
 \end{aligned}
\tag{23.6.18}
$$

 For the first use Cauchy–Schwarz for $\gamma-M$. For the second take real parts in [(23.6.17)](#equation-variation-and-the-cost-of-division-localization-of-a-norming-measure-2) and use $M_0-{\operatorname{Re}}\gamma\ge0$ with integral $M_0-M$. In particular the second inequality loses nothing for $W=1$ as an estimate with lower bound $M$.

**Application to a pair.** For $m=2$, let $\mathfrak V_z={\mathfrak V}$ and let $\mathfrak V_w$ use the interchanged variables, both on the torus. For each $\nu\in\{z,w\}$ separately,

<a id="equation-variation-and-the-cost-of-division-the-error-is-the-difference-of-2"></a>

$$
C_{\delta,b}\int W(1+\mathfrak V_\nu)\,d\mu
                 \ge M_0\int W\,d\mu-(M_0-M){\left\|W\right\|_{\infty}} .
\tag{23.6.19}
$$

 To justify this for possibly singular $\mu$, choose $J$ with $B_J=F$. The right bound in [(23.6.8)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row) is a continuous function $L$ on the torus for this finite list, with $L\le C_{\delta,b}(1+\mathfrak V_z)$ by [(23.6.9)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row-2). The componentwise Poisson formula and the triangle inequality give $|g_J(rz,rw)|\le\mathcal P_r L$, the product Poisson average, which tends uniformly to $L$. Correct the dilated column by adding a fixed $A^m$ solution for 1 times its residual. This changes the column uniformly by $o(1)$, since $F$ is polynomial and $g_J$ bounded. Apply [(23.6.18)](#equation-variation-and-the-cost-of-division-the-error-is-the-difference-of) and let $r\uparrow1$. Interchange coordinates for the other assertion.

In particular a large $M$ forces large mean variation in both directions. With a small relative drop from $M_0$ to $M$, [(23.6.19)](#equation-variation-and-the-cost-of-division-the-error-is-the-difference-of-2) also applies usefully in regions selected by $W$ whose weighted mass exceeds the indicated error.

<a id="subsection-variation-and-the-cost-of-division-only-the-variation-after-a-chosen-scale"></a>

### (xii) Only the variation after a chosen scale

Fix $0\le n'\le n,\ 0\le\ell'\le\ell$. Write $p'=z^{n'}w^{\ell'}$, $q=p/p'$, and $M'$ for the cost of $p'$. In [Proposition 23.6.4](#proposition-localization-of-a-norming-measure) keep the same $\mu,g$, but take the weak-star limit of $q g^*G_i$ where $F G_i=p'$ with norms tending to $M'$. The resulting $\gamma'$ has $|\gamma'|\le M'$ and integral $M$. For every trigonometric polynomial $W$ of bidegree at most $(n-n',\ell-\ell')$ in absolute value,

<a id="equation-variation-and-the-cost-of-division-only-the-variation-after-a-chosen"></a>

$$
\int W\gamma'\,d\mu
                       =\int W q g^*G\,d\mu\qquad(FG=p').
\tag{23.6.20}
$$

 Indeed $qW(G-G_i)$ is an analytic kernel column.

For a pair and $n'\ge1$ let $a=\lfloor\log_2 n'\rfloor$. In [(23.6.5)](#equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles) start at $a$ with $v_a$ and sum only edges $i=a+1,\ldots,J$, choosing $J\ge a$ large enough that $B_J=F$. By [(23.6.6)](#equation-variation-and-the-cost-of-division-cancellation-of-all-the-poles-2) the only pole left has order at most $2^a$. Multiplying by $p'$ removes it. Estimate [(23.6.8)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row) now gives the continuous boundary majorant

$$
L_z=C_\delta\left(1+\sum_{i=a+1}^J|B_i-B_{i-1}|\right).
$$

 For $n'=0$ use $a=0$ with the holomorphic $v_0$. Use $\ell'$ for the corresponding $L_w$. The dilation argument in [§23.6(xi)](#subsection-variation-and-the-cost-of-division-the-error-is-the-difference-of-two-costs) works with $p'$ as well.

For $W\ge0$, both majorants obey

<a id="equation-variation-and-the-cost-of-division-only-the-variation-after-a-chosen-2"></a>

$$
\max_{\nu=z,w}\left(M'\int W\,d\mu-\int W L_\nu\,d\mu\right)_+
              \le \int W(M'-{\operatorname{Re}}\gamma')\,d\mu .
\tag{23.6.21}
$$

 Here $x_+=\max(x,0)$. Consequently for any family of these weights with sum at most one, the sum of the left sides is at most $M'-M$. The loss is paid once for a whole partition of the torus.

<a id="subsection-variation-and-the-cost-of-division-localizing-both-coordinates-at-once"></a>

### (xiii) Localizing both coordinates at once

Let $K$ be the product of the nonnegative Fejér kernels of degrees $n-n'$ and $\ell-\ell'$, with integral one. For example the first factor with degree $d$ is

$$
\frac1{d+1}\left|\sum_{j=0}^d z^j\right|^2.
$$

 On the torus choose a random center $x$ of law $\sigma(x)\,dm(x)$, with $m$ Haar probability and $\sigma=K*\mu$. At centers where $\sigma>0$, use the conditional probability

$$
d\mu_x(y)=\sigma(x)^{-1}K(x\bar y)\,d\mu(y),
$$

 using coordinatewise multiplication and conjugation. For a pair and $0<t<M'$, [(23.6.21)](#equation-variation-and-the-cost-of-division-only-the-variation-after-a-chosen-2) implies

<a id="equation-variation-and-the-cost-of-division-localizing-both-coordinates-at-once"></a>

$$
\boxed{\quad
       \Pr\left\{\min_{\nu=z,w}\int L_\nu\,d\mu_x<t\right\}
                    \le\frac{M'-M}{M'-t}.\quad}
\tag{23.6.22}
$$

 Indeed apply [(23.6.21)](#equation-variation-and-the-cost-of-division-only-the-variation-after-a-chosen-2) for every center and integrate in $x$. By Fubini the integral on the right is $M'-M$. On the exceptional set the left side is at least $(M'-t)\sigma(x)$. This gives [(23.6.22)](#equation-variation-and-the-cost-of-division-localizing-both-coordinates-at-once).

For instance if $M\ge(1-\epsilon)M'$, then off a set of probability at most $2\epsilon$, both conditional mean majorants are at least $M'/2$. With $n'=\lfloor n/2\rfloor$ and $\ell'=\lfloor\ell/2\rfloor$, the majorants only use the remaining fine scales while the weight uses the other half of the available degrees. The assertion concerns conditional means, and does not force simultaneous pointwise lower bounds for the two variations.

**Without a comparison of costs.** For $p=1$, [(23.6.17)](#equation-variation-and-the-cost-of-division-localization-of-a-norming-measure-2) is valid for every $W\in A$, by absorbing it into the column. Thus [(23.6.19)](#equation-variation-and-the-cost-of-division-the-error-is-the-difference-of-2) for that right side also holds, with $|W|$ in both integrals and the lower bound multiplied by $\cos\theta$, if $|\arg W|\le\theta<\pi/2$ wherever $W\ne0$. Take real parts of the integral of $W$. This gives analytic weights with no restriction on their degree.

<a id="subsection-variation-and-the-cost-of-division-which-changes-are-being-measured"></a>

### (xiv) Which changes are being measured?

In [(23.6.1)](#equation-variation-and-the-cost-of-division), $\partial_z F$ measures motion of the full vector. In [(23.6.13)](#equation-variation-and-the-cost-of-division-intervals-of-small-directional-change) a common scalar factor in two successive rows contributes no angle. [§23.7(x)](#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) bounds the norm exponentially in the analogue of $\sup{\mathfrak V}$ with $|F\wedge\partial_z F|$ replacing $|\partial_z F|$. The linear estimate proved here for pairs uses the larger integrand.

To see why the distinction matters, take

$$
Q(z)=\frac{1+z}{1-z},\qquad
    h(z)=\exp(i\log Q(z)-\pi/2),\qquad
                  F=(h,0),
$$

 using the logarithm on the right half-plane. Then $e^{-\pi}\le |h|\le1$ and the direction is constant. At $\xi=1$, the variation integral of the row diverges. Indeed $h'=2ih/(1-z^2)$. On the part of a small neighborhood of 1 where $|\arg(1-z)|\le\pi/4$, $1-|z|$ is comparable to $|1-z|$ and the integrand in ${\mathfrak V}$ is at least $c_b/|1-z|^2$. Yet $(1/h,0)^t$ is a bounded solution.

**Relation to the full problem.** For arbitrary rows, a common directional partition into boundedly many intervals as in [(23.6.13)](#equation-variation-and-the-cost-of-division-intervals-of-small-directional-change) would suffice for the rows under consideration. No such general partition is known here. For pairs, estimates [(23.6.19)](#equation-variation-and-the-cost-of-division-the-error-is-the-difference-of-2)–[(23.6.22)](#equation-variation-and-the-cost-of-division-localizing-both-coordinates-at-once) show that costly shifted equations require large averaged variation, with localization when the shifted costs change little. No bound ruling out that behavior has been obtained.

[§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) reduces the full problem to the same question for rows containing a fixed singular inner function. It does not by itself bound the variation of the other entries. In particular, starting with a pair and adjoining that function gives three entries. The determinant cancellation in [(23.6.8)](#equation-variation-and-the-cost-of-division-only-the-changes-of-the-row) cannot be applied to the resulting row without handling the degree-three term.

<a id="section-oscillation-rational-ratios-and-chord-estimates"></a>

## 23.7. Oscillation, rational ratios and chord estimates

Partitioning the first-coordinate coefficients into intervals of restricted span leads to a sublinear exponent on the number of intervals. Ratio and chord estimates give related ways to control changes of direction.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-direction"></a>

### (i) A bound that counts changes of direction

Let $F$ be a normalized $m$-entry corona row on the bidisk, with the usual lower bound $\delta>0$. Write its expansion as

$$
F(z,w)=\sum_{j\ge0} z^j f_j(w)
$$

 where each $f_j$ is a *row*. Partition the positive integers into $D$ consecutive intervals, with the last one infinite. For each interval $I$ assume that

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of"></a>

$$
\dim_{{\mathbb C}}\operatorname{span}\{ f_j(w): j\in I\}\le1
                              \qquad(w\in{\mathbb D}).
\tag{23.7.1}
$$

 The line can depend on both $w$ and the interval.

<a id="theorem-a-bound-that-counts-changes-of-direction"></a>

#### Theorem 23.7.1.

 There is a bounded analytic column $G$ with

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-2"></a>

$$
FG=1,\qquad {\left\|G\right\|_{\infty}}\le C(m,\delta)D^\alpha ,
                 \qquad 0<\alpha=\alpha(m,\delta)<1 .
\tag{23.7.2}
$$

 The constant term $f_0(w)$ is unrestricted. For example, in each interval a different single entry can contain all the coefficients of those orders in $z$, with arbitrary dependence on $w$. There is no bound required on the ratio of the frequencies within one interval.

A broader version permits $D$ intervals of the above type and additional intervals $[A,B]$ with no rank restriction. For each unrestricted interval add $1+\log(B/A)$ to the count $D$ in [(23.7.2)](#equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-2). In this statement all unrestricted intervals must be finite.

**Outline of the proof.** We will bridge all but a bounded number of the dyadic steps in each interval by one bounded lift. The proof first solves an equation with right side $z^M$ for a row dilated only in $z$. The power $M$ depends on the lower end of the interval. The upper end determines how many of the original Taylor coefficients we can then recover. [§8.5(i)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum) applies to the shortened sequence without any change in its separation constant.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-from-boundary-patches-to-a-power-of-the-coordinate"></a>

### (ii) From boundary patches to a power of the coordinate

Here is the local fact we use. Suppose a normalized row $B$ with the corona lower bound has analytic solutions of $B Y=1$ of norm at most $C_1$ on each of the sets

$$
({\mathbb D}\cap\{|z-\xi|<d\})\times{\mathbb D},\qquad \xi\in{\mathbb T},
                        \quad 0<d\le1/4.
$$

 Then there exist $M\le C/d$ and an analytic column of norm at most $C$ on the bidisk solving $B T=z^M$, where $C$ can depend on $C_1,m,\delta$.

Indeed choose $n=\lceil C_2/d\rceil$ in [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) for $B$ so that $|1-E_n|\le1/2$ on $|z|\le1-d/8$. Take $M=2n$. The column $V_n/E_n$ solves the equation there. On the boundary patches use $z^M Y$. Take a smooth partition in $z$ subordinate to these sets with overlap bounded by an absolute constant and derivatives at most $C/d$, constant on $|z|\le1-d/4$. For example join the inner column to the outer ones between depths $d/8$ and $d/4$, with a circular partition on arcs of radius $d/2$ and centers spaced between $d/8$ and $d/4$.

Let $a$ be the resulting smooth column, holomorphic in $w$. It is bounded and $B a=z^M$. Put

$$
H=z^{-M}a\wedge{\partial_{\bar z}} a,\qquad
                         \iota_B H={\partial_{\bar z}} a .
$$

 Set $H=0$ in the central region. We have $|H|\le C/d$ since $|z|^{-M}\le C$ on the support of the derivatives. That support is contained in the collar $1-|z|\le d/4$, so $d^{-1}$ times the collar indicator satisfies [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) uniformly. Using [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) on $H$ in $z$ gives a bounded bivector $U$ holomorphic in $w$ with ${\partial_{\bar z}} U=H$. Then $T=a-\iota_B U$ is holomorphic and $BT=z^M$, proving the fact. $\square$

The exact right side will allow us to use divisibility when passing back from a dilated row.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-freezing-the-low-frequencies"></a>

### (iii) Freezing the low frequencies

By dilating $w$ first we can assume holomorphic extension in that coordinate across the closed disk. This preserves [(23.7.1)](#equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of). Fix an interval $[A,B]$ satisfying [(23.7.1)](#equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of), first with $B\ge8A$ finite. Let $J=\lfloor B/2\rfloor$. In the $z$ coordinate use the cutoffs from [§29.10(ix)](commuting-matrices.md#subsection-operator-products-and-pencils-strips-of-taylor-coefficients) and write

$$
F=L+P+H,\quad L=V_A F,\quad P=(V_J-V_A)F,\quad H=F-V_J F .
$$

 Their Euclidean norms are bounded by a constant depending only on $m$, and the support of $P$ in $z$ lies in $[A,B]$. For $r=\exp(-a/B)$ we have

$$
{\left\|H(rz,w)\right\|_{\infty}}\le C_m \exp(-a/2)
$$

 by vanishing through order $J$. For $B=\infty$ instead set $r=1,\ P=F-L,\ H=0$.

**Choosing the line.** There is a factorization

$$
P(z,w)=s(z,w) u(w),\qquad
            {\left\|u\right\|_{\infty}}\le1,\qquad {\left\|s\right\|_{\infty}}\le C_m
$$

 with $u$ a row. This is immediate if $P=0$. Otherwise choose one nonzero coefficient row of $P$ and divide out all its common zeros on the closed $w$ disk, with multiplicities. They are finite in number by the initial dilation. Divide the resulting row by the scalar outer function whose boundary modulus is its Euclidean length. The resulting $u$ is nonvanishing in the disk, has length one almost everywhere on the circle and is bounded away from zero in the disk for this particular row.

All two-by-two minors with the chosen row vanish, and this persists after division, by analytic continuation. Thus division of $P$ by a locally nonzero component of $u$ defines a single holomorphic scalar $s$. It is bounded for this row. For each $z$, the circle bound on $s(z,\cdot)$ is at most $C_m$ since $|u|=1$ there. The maximum principle gives the uniform bound.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-an-affine-line-in-the-space-of-rows"></a>

### (iv) An affine line in the space of rows

Write $F_r(z,w)=F(rz,w)$. Around a given $\xi\in{\mathbb T}$ approximate it by

$$
L(r\xi,w)+s(rz,w)u(w).
$$

 On $|z-\xi|<d=c/A$ the error is at most $C_m(c+\exp(-a/2))$, by the Bernstein inequality for $L$ of degree at most $2A$. All constants below are independent of the particular interval.

Apply [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) in $w$ to the pair $L(r\xi,w),u(w)$, after a fixed normalization. On each label support freeze the two rows at one of their values, calling them $b,v$. By making $c$ and the oscillation small and $a$ large in terms of $m,\delta$, the total error is less than $\delta/10$ in Euclidean norm. The same is true with error $\delta/8$ on open enlargements of the supports, by using the open oscillation inequalities in $w$. Consequently

$$
|F_r-(b+s(rz,w)v)|<\delta/8,\qquad
                        |b+s(rz,w)v|\ge7\delta/8 .
$$

 There is a constant unit column $e$ for this label such that $|F_r e|\ge\delta/4$ everywhere on the enlarged patch. If the component of $b$ orthogonal to the line spanned by $v$ has length at least $\delta/2$, use its normalized adjoint. Otherwise $v\ne0$ and the parallel component of the model row has length at least $7\delta/8-\delta/2$. Use the normalized adjoint of $v$. This also explains why one line suffices.

The analytic columns $e/(F_r e)$ on the patches can now be glued in $w$ by [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition) with $p=w$, keeping the same $z$ cap. The extensions on a $w$ level are constant in $w$, so the argument works on this product set. We have obtained uniformly bounded solutions on the caps required in [§23.7(ii)](#subsection-oscillation-rational-ratios-and-chord-estimates-from-boundary-patches-to-a-power-of-the-coordinate). That result gives

<a id="equation-oscillation-rational-ratios-and-chord-estimates-an-affine-line-in-the-space"></a>

$$
F_r T=z^M,\qquad M\le C_* A,\qquad {\left\|T\right\|_{\infty}}\le C_* .
\tag{23.7.3}
$$

 This holds also for the final infinite interval.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-bridging-an-interval-in-one-step"></a>

### (v) Bridging an interval in one step

Suppose $B<\infty$, with $r$ as before. Set $T'=r^M(V_B T)(z/r,w)$. Polynomial reversal in $z$ bounds its norm by $3 C_*\exp(2a)$. Comparison of coefficients in [(23.7.3)](#equation-oscillation-rational-ratios-and-chord-estimates-an-affine-line-in-the-space) gives

$$
F T'=z^M+z^B W,\qquad {\left\|W\right\|_{\infty}}\le C .
$$

 The bound uses division by a monomial. For $B=\infty$ just use $T'=T$ and omit the error term.

Use [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) for the original row $F$. For any dyadic $k<n$ satisfying $8k\ge C_* A,\ 2n\le B$,

$$
\begin{aligned}
   (1-E_k)E_n
       &=z^{8k-M}U_k E_n F T'
                   -z^{8k-M+B-2n}U_k W F V_n .
 \end{aligned}
$$

 Thus this product has a bounded lift independent of $n/k$. The reverse product $E_k(1-E_n)$ already has such a lift by [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2). Subtracting gives the required lift of $E_n-E_k$. In the final interval [(23.7.3)](#equation-oscillation-rational-ratios-and-chord-estimates-an-affine-line-in-the-space) directly lifts $1-E_k$ once $8k\ge C_* A$.

**Counting steps.** Group dyadic indices $k=1,2,4,\ldots$ by the interval containing $k$. Within a group satisfying [(23.7.1)](#equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of) keep a single step between the first and last dyadic indices in $[C_* A, B/2]$, if there are two or more. Here take $C_*\ge8$. Keep the ordinary adjacent steps outside that range. There are only $O(1+\log C_*)$ such steps per group, including short intervals and the transition to the following group. In the infinite group stop at the first index above $C_* A$ and pass to 1. For an unrestricted interval keep its $O(1+\log(B/A))$ steps.

The shortened list, prefixed by 0 and ending at 1, satisfies [(8.5.2)](delayed-division-and-powers.md#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-2) with $\sigma=1$. Consecutive differences use the preceding argument, [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) and [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm), while every required product uses [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2). Apply [(8.5.3)](delayed-division-and-powers.md#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-3) and take normal limits in the original $w$ dilation. This proves [(23.7.2)](#equation-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-2) and the broader version. $\square$

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice"></a>

### (vi) Rational ratios suffice

Let $F$ be a normalized corona row as in [§10.3(vi)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-correction). Write

$$
D(z,w)=F(z,w)\wedge\partial_z F(z,w),\qquad
                      P(z,w)=F(z,w)^* F(z,w)/|F(z,w)|^2.
$$

 We use the Euclidean norm on exterior powers and the Hilbert–Schmidt norm on matrices.

<a id="theorem-rational-ratios-suffice"></a>

#### Theorem 23.7.2.

 Suppose that for each $w$ and each $i,j$ with $f_j(\cdot,w)$ nonzero as a function, the meromorphic quotient $f_i(\cdot,w)/f_j(\cdot,w)$ is rational of degree at most $d$. Then $FG=1$ has a bounded holomorphic solution with norm at most $C(m,\delta,d)$.

In particular we need no control of the zeros outside the disk of a polynomial representing the direction. There is no assumption on the common scalar factor other than the bounds on $F$ itself.

**More general sufficient conditions.** It suffices for some $M<\infty$ to have

<a id="equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice"></a>

$$
\sup_w \int_{\mathbb D} |D(z,w)|^2\,dA(z)\le M
\tag{23.7.4}
$$

 and, for $v(r,\xi,w)=(1-r)|D(r\xi,w)|$,

<a id="equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2"></a>

$$
\lim_{\tau\downarrow0}\
      \sup_{\xi\in{\mathbb T},\, w\in{\mathbb D}}
          \int_{\{0\le r<1:\ v(r,\xi,w)\le\tau\}}
                   v(r,\xi,w)\,\frac{dr}{1-r}=0 .
\tag{23.7.5}
$$

 Here the bound can depend on $M$ and the rate in [(23.7.5)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2).

The two conditions have different roles. The area bound lets us compare the rows at two parameters in a Hilbert space. Where the derivative of the direction is large, the comparison controls the rows themselves. On the remaining intervals of each radius, [(23.7.5)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2) controls the accumulated variation of the projections.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives"></a>

### (vii) A Hilbert space of derivatives

Consider the analytic map of $w$ into a Hilbert direct sum

$$
{\cal U}(w)=
       \big(F(0,w),D(\cdot,w),(D\otimes F)(\cdot,w)\big)
$$

 using the area $L^2$ norm on the last two components. It is bounded by [(23.7.4)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice). Testing on compactly supported functions and using density and the uniform bound proves weak and hence norm holomorphy.

Suppose ${\left\|{\cal U}(w)-{\cal U}(w_0)\right\|}<\eta$. Use a subscript 0 to denote evaluation at $w_0$. The submean inequality in disks of radius $(1-|z|)/2$ gives

$$
(1-|z|)(|D-D_0|+|D\otimes F-D_0\otimes F_0|)\le C\eta .
$$

 Subtracting tensor products, for $\max(v,v_0)\ge\tau$ we obtain $|F-F_0|\le C_m\eta/\tau$ at $z=r\xi$. Thus $|P-P_0|\le C(m,\delta)\eta/\tau$ there and at the origin for $0<\tau<1$.

Direct differentiation of a projection onto a line gives

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives"></a>

$$
|\partial_r P(r\xi,w)|
                 =\sqrt{2}\, |D(r\xi,w)|/|F(r\xi,w)|^2 .
\tag{23.7.6}
$$

 Indeed the derivative has two adjoint off-diagonal blocks relative to the line and its orthogonal complement. Each block has norm the length of the component of $\partial_r F$ perpendicular to $F$, divided by $|F|$. This gives [(23.7.6)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives).

For $\max(v,v_0)<\tau$, integrate from the left endpoint of its component on the radius, using the bound at that endpoint. If $L(\tau)$ denotes the supremum in [(23.7.5)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2), then

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives-2"></a>

$$
\sup_z |P(z,w)-P(z,w_0)|
                  \le C(m,\delta)(\eta/\tau+L(\tau)).
\tag{23.7.7}
$$

 First choose $\tau$, then $\eta$, to make this as small as required.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-using-one-solution-throughout-a-label"></a>

### (viii) Using one solution throughout a label

Apply [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) to the normalized Hilbert map with oscillation less than $\eta/2$ before normalization. In each label choose a point $w_0$. On the enlargement given by ${\left\|{\cal U}(w)-{\cal U}(w_0)\right\|}<\eta$, [(23.7.7)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives-2) holds. Solve the disk equation $F_0 Y=1$ with ${\left\|Y\right\|_{\infty}}\le C_0(m,\delta)$. Then

$$
|P_0 Y|=1/|F_0|\ge 1/\sqrt m,\qquad
        |F Y|=|F|\,|P Y|\ge\delta/(2\sqrt m)
$$

 if [(23.7.7)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives-2) is at most $1/(2\sqrt m C_0)$. The column $Y/(F Y)$ is analytic on the full $z$ disk times this enlargement. [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition) with the single parameter $w$ glues the columns, giving the result under [(23.7.4)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice)–[(23.7.5)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2). $\square$

**Verifying [(23.7.4)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice) for rational directions.** At a fixed $w$, sum over pairs $i<j$, omitting identically zero components. For $h=f_i/f_j$,

$$
|f_i\partial_z f_j-f_j\partial_z f_i|^2
      =(|f_i|^2+|f_j|^2)^2\,\frac{|h'|^2}{(1+|h|^2)^2}
$$

 almost everywhere. The integral of the final fraction is bounded by $d\int_{{\mathbb C}}(1+|u|^2)^{-2}dA(u)$, by change of variables counting preimages. Constant quotients contribute zero. Thus [(23.7.4)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice) holds uniformly.

**What is needed for [(23.7.5)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2).** We will use the elementary estimate

<a id="equation-oscillation-rational-ratios-and-chord-estimates-using-one-solution-throughout-a-label"></a>

$$
\int_0^1 v(r,\xi,w)^{1/2}\frac{dr}{1-r}
                                   \le C(m,\delta)(1+d).
\tag{23.7.8}
$$

 Multiplication by $\sqrt\tau$ then bounds $L(\tau)$. The estimate concerns each radius separately, including radii ending arbitrarily near poles of a particular quotient.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-rational-functions-on-logarithmic-intervals"></a>

### (ix) Rational functions on logarithmic intervals

Here is a proof of [(23.7.8)](#equation-oscillation-rational-ratios-and-chord-estimates-using-one-solution-throughout-a-label). Consider a rational function $R(s)$ of degree at most $b$, with $|R|\le1,\ s|R'|\le A$ on $0<s\le1$. We claim

<a id="equation-oscillation-rational-ratios-and-chord-estimates-rational-functions-on-logarithmic-intervals"></a>

$$
\int_0^1 (s|R'(s)|)^{1/2}\,\frac{ds}{s}
                          \le C(1+\sqrt A)(1+b).
\tag{23.7.9}
$$

 Assume $R$ nonconstant. Put $x=\log s$; for every nonzero finite zero or pole $a$ of $R$, counted with multiplicity, put $x_a=\log|a|$. Write $u(x)=\sum_a\exp(-|x-x_a|)$. The set $u>1/8$ has length at most $C b$ by integration, so its contribution satisfies [(23.7.9)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-functions-on-logarithmic-intervals).

On the complement, the logarithmic derivative satisfies

$$
\left|\frac{sR'}{R}-k\right|\le 2u(x),
$$

 where $k$ counts zeros minus poles inside $|a|<s$, including the order at zero. Indeed, for each factor use $s/(s-a)$, subtracting one for $|a|<s$. Between consecutive $x_a$'s the function $u$ is convex. Hence the complement consists of at most $2b+1$ intervals with constant $k$. On all the intervals with $k=0$, bound the integrand by $\sqrt{2u}$. Its integral is $O(b)$ by summing the integrals of $\exp(-|x-x_a|/2)$.

When $k\ne0$, the derivative of $\log|R(\mathrm e^x)|$ has the sign of $k$ and magnitude at least $|k|/2$. Therefore $|R|$ decreases from at most one at the appropriate endpoint at least as fast as $\exp(-|k|\,\mathrm{distance}/2)$. The integral of $(2|k|\,|R|)^{1/2}$ is at most $C/\sqrt{|k|}$ there. Summing gives [(23.7.9)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-functions-on-logarithmic-intervals).

For fixed $w,\xi$, every entry of $P((1-s)\xi,w)$ is rational in real $s$ of degree at most $2md$, by clearing denominators in the ratios to one nonzero component. Apparent poles on the interval are removable. The derivative bound follows from [(23.7.6)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives) and Cauchy's estimate. Sum [(23.7.9)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-functions-on-logarithmic-intervals) over the entries and apply [(23.7.6)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives) again to get [(23.7.8)](#equation-oscillation-rational-ratios-and-chord-estimates-using-one-solution-throughout-a-label). This proves the theorem. $\square$

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords"></a>

### (x) An estimate by variation on chords

There is a second method that removes the area condition [(23.7.4)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice) and the small-speed condition [(23.7.5)](#equation-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice-2) in favor of a single integral. It uses [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) to construct matrices that carry one exact solution to the next. Put $\rho=1-|z|$, and as in [§23.7(vi)](#subsection-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice) use $D=F\wedge\partial_z F$.

<a id="theorem-an-estimate-by-variation-on-chords"></a>

#### Theorem 23.7.3.

 Let $F$ be a normalized corona row with $m$ entries and lower bound $\delta$. Suppose, for some real $b\ge1$,

<a id="equation-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords"></a>

$$
M=\sup_{w\in{\mathbb D},\,\xi\in{\mathbb T}}
             \int_{\mathbb D} \frac{\rho^{b-1}|D(z,w)|}{|\xi-z|^b}
                                       \,dA(z)<\infty .
\tag{23.7.10}
$$

 Then $FG=1$ with

<a id="equation-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords-2"></a>

$$
{\left\|G\right\|_{\infty}}\le C\exp(CM),
\tag{23.7.11}
$$

 where $C$ depends only on $b,m,\delta$.

In particular, it suffices for the line spanned by $F$ to have bounded total variation along every straight chord of the $z$ disk, uniformly in the chord and in $w$. Use its orthogonal projection $P$ to measure variation. By [(23.7.6)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives) in the direction of the chord, $|D|\le C_m |dP/ds|$ for Euclidean arclength $s$. Take $b=1$ and integrate in polar coordinates about $\xi$. The area Jacobian cancels the denominator.

This gives another proof for rational ratios. On a straight chord each entry of $P$ is rational of degree at most $2md$ in a real parameter. Both real and imaginary parts have $O(1+md)$ intervals of monotonicity, by clearing denominators in the derivatives. Each has modulus at most one, giving $M\le C_m(1+d)$. For general rows the integral in [(23.7.10)](#equation-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) can be infinite.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent"></a>

### (xi) A power with a small exponent

Fix $H\ge1$. Suppose $B(z,w)$ is a bounded analytic row with a corona lower bound, and for some integer $L\ge1$

$$
{\left\|\partial_z B\right\|_{\infty}}\le H L .
$$

 The following bounds may depend on $H$, the upper and lower row bounds and $m$. There is a bounded holomorphic column $V$ with

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent"></a>

$$
B V=z^L,\qquad {\left\|V\right\|_{\infty}}\le C .
\tag{23.7.12}
$$

Indeed $B$ extends continuously in $z$ up to the circle, uniformly in $w$. At each point $\xi$ on the circle solve in $w$ for $B(\xi,w)$ by the disk theorem. Divide that column by its pairing with $B(z,w)$ on a cap $|z-\xi|<c/L$. For fixed sufficiently small $c>0$ the denominator is within $1/2$ of one. The local argument in [§23.7(ii)](#subsection-oscillation-rational-ratios-and-chord-estimates-from-boundary-patches-to-a-power-of-the-coordinate) of [§23.7(i)](#subsection-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-direction) produces $B T=z^M$, with $M\le C L$ and ${\left\|T\right\|_{\infty}}\le C$.

To reduce $M$, take $E_k=1-z^{8k}U_k,\ B V_k=z^{2k}E_k$ as in [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2), with constants adjusted for the normalization. When $L\ge2$, start at $k=\lfloor L/2\rfloor$. The column $z^{L-2k}V_k$ lifts $z^L E_k$. Double $k$ until $8k\ge M$, using [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) multiplied by $z^L$ at each step. The number of doublings is bounded in terms of $H$ and the fixed parameters. Finish by adding $z^{L+8k-M}U_k T$. For $L=1$ use the first scale of [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) multiplied by $z$ and then the same doubling argument. This proves [(23.7.12)](#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent). $\square$

In particular one can make $L$ any fixed small fraction of a frequency scale at the expense of a larger constant. This lets us divide twice by $z^L$ in the next construction.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients"></a>

### (xii) Matching initial Taylor coefficients

Suppose rows $B,C$ have common uniform upper and lower bounds, and $B-C$ vanishes to order at least $2L$ in $z$. Suppose $C V=z^L$ with a uniformly bounded analytic $V$. Write $v=z^{-L}V$ away from $z=0$, and form

<a id="equation-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients"></a>

$$
a=Bv,\qquad {\cal T}=a I+v(B-aC).
\tag{23.7.13}
$$

 Then

$$
C{\cal T}=B,\qquad
                      {\cal T}\in A^{m\times m}.
$$

 Indeed $a=1+(B-C)v$, so $a-1$ vanishes to order at least $L$, and $B-aC$ also vanishes to that order. All divisions are by monomials with sufficient vanishing. The row identity follows from $Cv=1$.

On the $z$ circle, fixing $w$ and taking radial limits, we have

<a id="equation-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients-2"></a>

$$
\left\|{\cal T}\right\|_{\mathrm{op}}
             \le\frac{|B|}{|C|}\exp(K|B\wedge C|).
\tag{23.7.14}
$$

 To see this, put $B=\lambda C+R$ with $R$ orthogonal to $C$. Then $|\lambda|\le|B|/|C|$, $|R|=|B\wedge C|/|C|$, $a=\lambda+Rv$ and $B-aC=R-(Rv)C$. Use the bound on $v$ there and the fixed row bounds.

**The product.** Suppose $B_j\to F$ locally uniformly, and for each consecutive pair $B_j,B_{j+1}$ the hypotheses apply with the same constants and possibly different $L$. If the first row has a bounded inverse column and

<a id="equation-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients-3"></a>

$$
\sup_{w\in{\mathbb D}}\mathop{\rm ess\,sup}_{\xi\in{\mathbb T}}
                      \sum_j |B_j(\xi,w)\wedge B_{j+1}(\xi,w)|
                         \le M_1,
\tag{23.7.15}
$$

 then applying the consecutive matrices to that column gives bounded solutions throughout. The norm ratios in [(23.7.14)](#equation-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients-2) telescope, and the maximum principle gives a bound $C\exp(K M_1)$ inside. Take a normal limit.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor-jet"></a>

### (xiii) A dilation that preserves a Taylor jet

Set $n=2^j,\ j\ge0$, and $r_n=\exp(-c/n)$ with a small fixed $0<c<1/4$. Take a smooth function $\chi$ supported in $[-4,4]$ and equal to one on $[-2,2]$. On the circle use the kernel

$$
k_n(\theta)=\sum_{l\in\mathbb Z}
                \chi(l/n)(\exp(cl/n)-1)\exp(il\theta).
$$

 For every integer $h\ge2$, summation by parts gives

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor"></a>

$$
|k_n(\theta)|\le C_h c n(1+n|\theta|)^{-h}
                                  \qquad (|\theta|\le\pi).
\tag{23.7.16}
$$

 Indeed the coefficients have size $O(c)$ and their $h$-th differences size $O_h(c n^{-h})$, with $O_h(n)$ terms. Use either the trivial sum or divide the differenced sum by $|1-\exp(i\theta)|^h$.

Use normalized angular measure and put

<a id="equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor-2"></a>

$$
B_j(z,w)= F(r_n z,w)+\int_{-\pi}^\pi
                 k_n(\theta)F(r_n z\mathrm e^{-i\theta},w)
                                          \,\frac{d\theta}{2\pi}.
\tag{23.7.17}
$$

 The integral is uniformly $O_m(c)$. Choose $c$ so this is less than $\delta/2$. The rows have common upper and lower bounds. Their $z$ derivatives have norm at most $C n$, by Cauchy's estimate. Also $B_j$ and $F$ agree in $z$ through degree $2n$, by construction. Consequently $B_j\to F$ locally uniformly by the monomial bound. Equation [(23.7.12)](#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) applies to $B_{j+1}$ with $L=n$. It also applies to $B_0$ with $L=1$. If $B_0 T=z$, take a disk solution $Y(w)$ at zero and use $Y+T(1-B_0Y)/z$ to start the product.

It remains to control [(23.7.15)](#equation-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients-3). For this, the localization in [(23.7.16)](#equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor) is important even though it was unnecessary for the coefficient matching.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-estimating-the-sum-on-each-ray"></a>

### (xiv) Estimating the sum on each ray

Fix $\xi,w$, omit $w$ and write $R_n=F(r_n\xi)$. For two nonzero rows $B,C$ the Hilbert–Schmidt distance of their projections is $\sqrt2|B\wedge C|/(|B||C|)$, by taking the trace of the square of the difference. Thus it suffices to estimate the sum of the changes from $B_j(\xi)$ to $R_n$, and from $R_n$ to $R_{2n}$, in this distance.

By [(23.7.6)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives) the radial change costs at most $C\int_{r_n}^{r_{2n}}|D(r\xi)|\,dr$. For the change due to [(23.7.17)](#equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor-2), wedge the formula with $R_n$. Apply [(23.7.6)](#equation-oscillation-rational-ratios-and-chord-estimates-a-hilbert-space-of-derivatives) on the circular arc between the two sample points, and integrate [(23.7.16)](#equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor) with $h>b+2$. The resulting cost is at most

$$
C\int_{-\pi}^\pi
            (1+n|u|)^{-b}|D(r_n\xi\mathrm e^{iu})|\,du .
$$

 Both estimates use only the direction of the row.

For either integral use the submean inequality for $|D|$ in disks of radius $c/(20n)$ around the integration points. Their union lies where $c/(4n)\le\rho\le 2c/n$. For each $z$ in this band the contributing arc or radial segment has length at most $C/n$. On that arc $1+n|u|$ is comparable to $1+n|\xi-z|$, and on the radial part the latter is bounded. Thus the two costs together are at most

$$
C\int_{\{c/(4n)\le\rho\le 2c/n\}}
                \frac{\rho^{b-1}|D(z)|}{|\xi-z|^b}\,dA(z).
$$

 Sum using bounded overlap for dyadic $n$. This proves [(23.7.15)](#equation-oscillation-rational-ratios-and-chord-estimates-matching-initial-taylor-coefficients-3) with $M_1\le CM$, hence [(23.7.11)](#equation-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords-2). $\square$

For example let $F=(1,\exp(i\log Q-\pi/2))$ with $Q=(1+z)/(1-z)$ and the logarithm on the right half-plane. Near 1 in $|1-z|<2\rho$, one has $|D|\ge c/\rho$. Thus [(23.7.10)](#equation-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) diverges at $\xi=1$ for every fixed $b$, although the row itself has an immediate solution. The estimate is only sufficient.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum"></a>

### (xv) Following partial sums in the spectrum

Here is an endpoint variant of [§6.6(iii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction). All entries may use different orders of summation. We impose a condition on the frequency support at each cut. The argument will use the fact that each *entire prefix* can be localized after multiplication by a suitable monomial.

Let $F$ be a normalized $m$-entry corona row. Each entry is a sum of at most $d$ series, finite or countably infinite. In each series $b=\sum_j a_j$, $a_j\in A$, assume

<a id="equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum"></a>

$$
\sum_j |a_j(z,w)|\le K\quad ((z,w)\in\mathbb D^2).
\tag{23.7.18}
$$

 For each nonzero term at position $j$ suppose there is a real linear form $L_j$ on the frequency lattice and a number $s_j>0$ such that

<a id="equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum-2"></a>

$$
\begin{array}{ll}
  0\le L_j\le C_0s_j &\text{on the supports of all \(a_i,\ i\le j\)},\\
  s_j\le L_j         &\text{on the supports of all \(a_i,\ i\ge j\)} .
 \end{array}
\tag{23.7.19}
$$

 In particular both conditions hold on the current term. We take $C_0\ge1$. Constants and entries or summands of the type in [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) may also be included with fixed parameter bounds.

<a id="theorem-following-partial-sums-in-the-spectrum"></a>

#### Theorem 23.7.4.

 There is a solution $FG=1$ in $A$ with norm bounded only in terms of $m,\delta,d,K,C_0$ and the parameters of the additional summands.

A basic example uses $2^j\le i<2^{j+1}$ for the $z$ index in one series, with arbitrary dependence on $w$. Another series may reverse the coordinates, and a third may use $2^j\le i-\theta k<2^{j+1}$ for the indices of $z^i w^k$. The condition in [(23.7.18)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum) is pointwise, including for these examples. Unlike [§6.6(iii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction) the theorem does require a hypothesis on every entry of the row.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix"></a>

### (xvi) An integral that detects a prefix

Let $Y$ be as in [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set), $B={H^\infty}(Y)$, $\chi\in M(B)$. First work with a series $\sum a_j=b$ satisfying [(23.7.18)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum) on $Y$ and having finitely many terms on each component, padded by zeros. Let $A_j=\sum_{i\le j}a_i$, $A_0=0$, starting at $j=1$. Suppose $\beta=\chi(b)\ne0$. There exist a character $\chi'$ on $\ell^\infty(B)$ agreeing with $\chi$ on constant sequences, and $0\le t\le1$, for which

<a id="equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix"></a>

$$
|\lambda|>|\beta|/2,\quad\lambda\ne\beta,\qquad
            \lambda=\chi'\big((A_{j-1}+t a_j)_j\big).
\tag{23.7.20}
$$

 We can require that the selected pairs of component and index $j$ have $a_j$ nonzero on the original ambient component.

**Proof.** Put $B_* = C([0,1],\ell^\infty(B))$, and let $I$ be the closed ideal generated there by $\ker\chi$ inserted as constants. Write $A_*(t)=(A_{j-1}+t a_j)_j$ and $e$ for the indicator of allowed pairs, equal to one on every nonzero term. Use the unital algebra $e B_*$ with unit $e$, modulo $e I$. The functional

<a id="equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix-2"></a>

$$
\Lambda(H)=\chi\left(\sum_j a_j
                              \int_0^1 H_j(t)\,dt\right)
\tag{23.7.21}
$$

 has norm at most $K$ by [(23.7.18)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum), and vanishes on $I$ by multiplicativity of $\chi$ on constants in this algebra. It satisfies $\Lambda(e)=\beta$, so it induces a nonzero functional on the quotient. The series in [(23.7.21)](#equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix-2) is finite on each component.

For every polynomial $q$, integrating along the successive segments and using its polynomial primitive gives

$$
\Lambda(e q(A_*))=\int_0^\beta q(u)\,du .
$$

 The right side uses the straight segment in ${\mathbb C}$.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-what-a-separated-spectrum-would-imply"></a>

### (xvii) What a separated spectrum would imply

Write $a$ for the class of $e A_*$ in the quotient. On the resolvent set of $a$ the function

$$
h(\zeta)=\Lambda((\zeta-a)^{-1})
$$

 is analytic. For large $|\zeta|$ the polynomial moments give $h(\zeta)=\int_0^\beta(\zeta-u)^{-1}\,du$, so

$$
h'(\zeta)=\frac1\zeta-\frac1{\zeta-\beta}.
$$

 Suppose the spectrum is contained in the union of $\{|u|\le|\beta|/2\}$ and the single point $\beta$. The exterior of the closed disk with that point removed is connected. Thus the formula for $h'$ holds there. On a small circle about $\beta$, the integral of this derivative must be zero, whereas the integral of the right side is $-2\pi i$. This contradiction proves the existence of a spectral value

<a id="equation-oscillation-rational-ratios-and-chord-estimates-what-a-separated-spectrum-would-imply"></a>

$$
|\lambda|>|\beta|/2,\qquad \lambda\ne\beta .
\tag{23.7.22}
$$

 We will use both inequalities. The first gives a substantial prefix. The second forces a remaining term to be visible.

In a commutative unital Banach algebra each spectral value is realized by a character. Lift the resulting character to $B_*$, by first multiplying the input by $e$, and observe that it restricts to evaluation at some $t\in[0,1]$ on scalar continuous functions. Its value on an arbitrary $H$ depends only on $H(t)$, by approximating $H$ in norm by sums of continuous scalar functions times constant elements of $\ell^\infty(B)$. Its restriction $\chi'$ to that algebra agrees with $\chi$ on $B$, and $\chi'(e)=1$. This proves [(23.7.20)](#equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix). $\square$

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-how-the-tail-permits-localization"></a>

### (xviii) How the tail permits localization

We prove the theorem first for polynomial data in the series and finitely many terms, with no bound on these degrees or lengths. The other summands of [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) can be kept as they are. For a finite set of indices we can make all the forms in [(23.7.19)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum-2) rational, decreasing $s_j$ by a factor of two and increasing $C_0$ by a factor of four if necessary. Indeed the weak inequalities $L_j\ge0$ define a rational polyhedral cone. Approximate inside the face containing the form, retaining the strict lower and enlarged upper bounds. We use a common power cover $z=u^A,w=v^B$ on each bidisk as at the end of [§29.10(ix)](commuting-matrices.md#subsection-operator-products-and-pencils-strips-of-taylor-coefficients).

At position $j$ in a series let $P$ be either the earlier prefix or that prefix with the current term included. We may have removed any initial segment before making the test; the bounds in [(23.7.18)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum) still apply. For $0\le t\le1$ write $D_t$ for the part left after the earlier prefix and the fraction $t$ of the current term. There are at most two monomials $p_i$, the same for both choices of $P$, such that on the cover

<a id="equation-oscillation-rational-ratios-and-chord-estimates-how-the-tail-permits-localization"></a>

$$
D_t=\sum_i p_i U_i,\qquad {\left\|U_i\right\|_{\infty}}\le C K,
       \qquad p_i P\ \text{has a representation of type (29.10.1)}.
\tag{23.7.23}
$$

 The parameters in [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors) are bounded independently of the position, the degree and the cover. The monomials $p_i$ themselves have this property as well.

**Nonnegative weights.** First work before the cover. Write $L_j(i,k)=a i+c k$ with $a,c\ge0$. Use $p_1=z^l$ with $l=\lceil s_j/(8a)\rceil$ if $a>0$, and similarly $p_2=w^h,\ h=\lceil s_j/(8c)\rceil$ if $c>0$. The product $p_1 P$ has $z$ indices between $l$ and $(1+8C_0)l$, so [(29.10.6)](commuting-matrices.md#equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates) applies. The second product is similar. The cover merely substitutes monomials in these representations.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-using-one-or-two-monomials"></a>

### (xix) Using one or two monomials

If both weights are positive, apply $V_{l-1}$ in $z$ to $D_t$, taking the constant projection when $l=1$. The complement is divisible by $z^l$. In the retained part $a i\le 2a(l-1)<s_j/4$, hence $c k\ge 3s_j/4$. This gives divisibility by $w^h$. Both quotients have the required bounds by the cutoff estimates and monomial division. With one positive weight use its single power directly.

**Opposite signs.** For $L_j(i,k)=a i-c k$ with $a,c>0$, choose $A$ so $A c/a$ is integral and use $y=u^{A c/a}v^B$. Each term on the cover is a polynomial in $u,y$, since the exponent of $u$ in this description is $(A/a)L_j(i,k)\ge0$. Norms are unchanged by the surjection on the torus. Use the single power $p=u^{\lceil A s_j/a\rceil}$, which divides $D_t$. The product $p P$ has its $u$ indices in a band with ratio at most $1+C_0$, so [(29.10.6)](commuting-matrices.md#equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates) applies before substituting $y$. Interchange coordinates for the reversed signs. Take both cover exponents sufficiently divisible at the start to accommodate the finitely many tests on each bidisk. This proves [(23.7.23)](#equation-oscillation-rational-ratios-and-chord-estimates-how-the-tail-permits-localization).

**Using the character in [(23.7.20)](#equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix).** The index $j$ now labels a copy in the enlarged disjoint union. Restrict to the allowed copies. Because $\chi'(D_t)=\beta-\lambda\ne0$, at least one of the at most two monomials in [(23.7.23)](#equation-oscillation-rational-ratios-and-chord-estimates-how-the-tail-permits-localization) has nonzero character value, padding unused places with zero. At least one of the two prefixes $P$ satisfies

<a id="equation-oscillation-rational-ratios-and-chord-estimates-using-one-or-two-monomials"></a>

$$
|\chi'(P)|>|\beta|/2
\tag{23.7.24}
$$

 by the segment formula. Apply the localization assertion [(6.6.7)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-passing-failure-to-a-smaller-region) to the monomial and the corresponding product $p_i P$, keeping all other equations. To do so, include both prescribed character values as equations, localize the first and then the second, as in [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors). Since $\chi'(p_i)\ne0$, this confines $P$ to any prescribed neighborhood of $\chi'(P)$ on the new larger domains. No numerical lower bound on $|\chi'(p_i)|$ is needed.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-the-number-of-changes-of-character"></a>

### (xx) The number of changes of character

Suppose uniform solvability fails. Take a countable disjoint union of polynomial examples with unbounded costs and use their respective covers. Solutions of common norm on the covers would descend by finite averaging, so on this union there is a character with value $\mu=0$ on $F$. Use smaller and larger domains as in [§6.6(vii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-keeping-room-to-apply-the-extension-lemma). We keep a character on the smaller union with $\chi(F)=\mu$, working in Euclidean norm on $\mathbb C^m$.

First localize the finitely many types of extra summands of [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) by [(6.6.7)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-passing-failure-to-a-smaller-region), carrying the equations $F=0$. Their sum, denoted by $c$, is within $\epsilon/4$ of a single vector $c_*$ on the larger domains. Here $\epsilon>0$ is fixed below. Enlarge $d$ to at least one. Subsequently $c$ includes all transferred prefixes and the tolerance will remain at most $\epsilon/2$. Put $B=F-c$.

If $|\chi(B)|<\epsilon$, make the following change. Define the single scalar function

$$
g=\sum_{i=1}^m \bar\mu_i(F_i-\mu_i).
$$

 It vanishes at $\chi$. Provided $|\mu|\le\delta/4$ and $\epsilon<\delta/10$, the function $|\widehat F-\mu|$ is larger than $4\epsilon$ on the closure of evaluations, by the pointwise lower bound. By [Lemma 6.6.2](structured-data-and-the-singular-reduction.md#lemma-an-isolated-part-of-a-principal-zero-set) of [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set) applied on $K_g$ there is another character with value $\mu'$ on $F$ such that

<a id="equation-oscillation-rational-ratios-and-chord-estimates-the-number-of-changes-of-character"></a>

$$
|\mu'-\mu|=4\epsilon,\qquad
   \langle\mu'-\mu,\mu\rangle=0,\qquad
   |\mu'|^2=|\mu|^2+16\epsilon^2 .
\tag{23.7.25}
$$

 The argument works for $g=0$ as well. The new value of $B$ has norm at least $2\epsilon$, since the two values of $c$ differ by at most $\epsilon$. Replace $\chi,\mu$ accordingly. If no change is needed keep them as they are.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-the-cost-of-each-selection"></a>

### (xxi) The cost of each selection

The remaining vector $B$ now has character value of norm at least $\epsilon$. Some remaining series in some entry therefore has character value $\beta$ with $|\beta|\ge\epsilon/(d\sqrt m)$. Apply [(23.7.20)](#equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix)–[(23.7.24)](#equation-oscillation-rational-ratios-and-chord-estimates-using-one-or-two-monomials) to it. The character on the enlarged algebra annihilates $F-\mu$. The two localizations in [(23.7.24)](#equation-oscillation-rational-ratios-and-chord-estimates-using-one-or-two-monomials) preserve failure of this equation, hence leave a character with value $\mu$ on the next smaller domains.

At selection number $r\ge1$, localize the chosen prefix $P$ to tolerance at most

$$
\min\{\epsilon/(4d\sqrt m),\epsilon 2^{-r-2}\}.
$$

 Transfer it from the remaining series into $c$, adding its character value in [(23.7.24)](#equation-oscillation-rational-ratios-and-chord-estimates-using-one-or-two-monomials) to the appropriate component of $c_*$. This preserves the tolerance on $c$ and spends at least $\epsilon/(4d\sqrt m)$ in the absolute sum [(23.7.18)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum) at every point of the new larger domains.

For any finite number of selections, trace a point of the last nonempty smaller domain back through all inclusions and copies. The transferred terms are disjoint on this chain. Their total absolute sum is at most $mdK$. Hence there can be at most

$$
4m^{3/2}d^2 K/\epsilon
$$

 selections. Each change in [(23.7.25)](#equation-oscillation-rational-ratios-and-chord-estimates-the-number-of-changes-of-character) is followed by a selection. Thus at every stage, including just after a change, we have

$$
|\mu|^2\le16\epsilon^2(1+4m^{3/2}d^2 K/\epsilon).
$$

 Choose $\epsilon$ small enough to make the right side less than $\delta^2/16$, justifying the induction. We could then make another selection at every stage, contradicting the count. $\square$

**Limits.** For general series use product Fejér means in the two coordinates. Positivity preserves [(23.7.18)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum). For each fixed cutoff, the resulting series converges absolutely in polynomial norm, since the sum of absolute values at each retained coefficient is at most $K$ by integration at radii tending to one. To retain the lower bound, first dilate all entries by a common $r<1$, then approximate uniformly by the means and finite sums. These operations preserve [(23.7.19)](#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum-2). Use the uniform estimate with relaxed bounds and take normal limits.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size"></a>

### (xxii) Counting changes of a fixed size

Here is a way to control a whole family of disk functions simultaneously in the supremum norm. We first describe a consequence for corona rows.

Given a finite list $x_1,\ldots,x_N$ in a metric space with metric $d$, let $J_s(x)$ be the largest $k$ for which there are indices

<a id="equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size"></a>

$$
i_1<j_1\le i_2<j_2\le\cdots\le i_k<j_k,\qquad
                         d(x_{i_l},x_{j_l})\ge s .
\tag{23.7.26}
$$

 We allow $k=0$. Suppose $F$ is a normalized corona row as in [§10.3(vi)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-correction). For nonzero rows $v$ write $P_v=v^*v/|v|^2$. Use the Hilbert–Schmidt distance between projections.

<a id="theorem-counting-changes-of-a-fixed-size"></a>

#### Theorem 23.7.5.

 In each finite subset $z_1,\ldots,z_N$ of the first disk, suppose the points can be ordered so that

<a id="equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size-2"></a>

$$
J_s\big((P_{F(z_j,\eta)})_{j=1}^N\big)
                   \le B(s)\qquad\text{for a.e. }\eta\in{\mathbb T},
\tag{23.7.27}
$$

 for every $s>0$, using radial boundary values in $w$. Here $B(s)$ is finite for each $s>0$ and independent of the set. The order must be chosen before $\eta$. Then $FG=1$ with norm bounded in terms of $m,\delta,B$. It suffices to use finite initial lists from a fixed countable dense subset of the first disk.

For example a uniform bound on the sum of the $p$-th powers of the distances along every ordered subsequence implies [(23.7.27)](#equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size-2) for *any* finite $p\ge1$. Even a power bound on $B(s)$ is unnecessary. The order can be changed for each finite list.

An alternative allows one arbitrary entry. Require [(23.7.27)](#equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size-2) on the list of values of all the remaining entries, using ordinary Euclidean distance in place of the projection distance. In this alternative we also allow a finite number of extra terms of the form [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors), with the usual dependence on their parameters.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk"></a>

### (xxiii) The statement on a single disk

Let $U_j(w)$ be finitely many analytic vector functions, with $c\le |U_j|\le C$ for fixed $0<c<C<\infty$. Put $X_j=P_{U_j}$ and $d_*(X,Y)=\max_j |X_j-Y_j|$. Suppose $J_s(X(\eta))\le B(s)$ almost everywhere on the circle, for each $s>0$. Then there is a partition as in [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2), now with

<a id="equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk"></a>

$$
\sup_{w,w'\in{\operatorname{supp}}\theta_\lambda}
                     d_*(X(w),X(w'))\le\epsilon ,
\tag{23.7.28}
$$

 with constants independent of the list length. Only $B(s)$ for one sufficiently small $s=s(\epsilon,c,C)>0$ will be used. For ordinary bounded vectors $Y_j$ instead of projections, apply this statement to $U_j=(1,Y_j)$. The distances are comparable on this bounded set by the formula

$$
|P_u-P_v|=\frac{\sqrt2|u\wedge v|}{|u||v|}.
$$

 Indeed the minors involving the first coordinate already give the Euclidean distance of the $Y$'s, and all minors are bounded by a constant times that distance.

**Plan.** Use the dyadic boxes $B_I$ of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) with the disk variable now called $w$. We first prove a counting estimate on every subtree. We keep track of only some indices and insert others into the list when necessary. A new index between two old ones is recorded when it differs substantially from both at the same point. Analyticity lets us count these events at the boundary, even though a different index can be inserted in every box.

Fix a small number $a>0$, to be chosen in terms of $\epsilon$. Use closed boxes, regarding shared edges as belonging to both boxes for all oscillation tests. We may work in a fixed outer collar, with the remaining disk treated by the last step of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives).

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur-together"></a>

### (xxiv) The two differences have to occur together

Start on a dyadic interval $J$ with only the first and last indices marked. Process its boxes in order from parent to children, inheriting all indices marked on the branch. In $B_I$, whenever an unmarked $j$ between consecutive marked $i,k$ satisfies

<a id="equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur"></a>

$$
|X_i-X_j|\ge a,\qquad |X_j-X_k|\ge a
\tag{23.7.29}
$$

 at some single point there, mark $j$ and repeat until this is impossible.

For each insertion there is a subset of $I$ of length at least $\gamma |I|$ on which the two distances in [(23.7.29)](#equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur) are at least $s>0$ at the boundary. Both constants depend only on $a,c,C$. Indeed the analytic tensor

$$
(U_i\wedge U_j)\otimes(U_j\wedge U_k)
$$

 has bounded norm everywhere and norm bounded below at the specified point. Apply a norm-one linear functional attaining the norm there and normalize the resulting scalar function $h$ to have norm at most one. At the point $w$ in question, $|h(w)|\ge c_1>0$. By the submean inequality for $\log |h|$ with harmonic measure,

$$
\int_{\mathbb T} \log(1/|h|)\,d\omega_w
                                  \le \log(1/c_1).
$$

 Harmonic measure has density at least $c_2/|I|$ on $I$ by the box geometry. On at least half of $I$, $|h|$ is therefore bounded below by a positive constant. Each wedge norm is bounded above, so each is bounded below there, proving the claim.

For fixed $\eta\in J$ outside the dyadic endpoints follow the branch containing it. Insertions subdivide the index interval into two children. At the boundary value $X(\eta)$, the sum of the two children's counts [(23.7.26)](#equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size) is at most their parent's count. Each insertion charged at $\eta$ has two children with positive counts. There are at most $B(s)$ such branchings, as seen by retaining just the positive-count nodes in each finite tree and counting leaves. Integrating gives

<a id="equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur-2"></a>

$$
\sum_{\text{insertions on } I\subset J}|I|
                           \le \gamma^{-1}B(s)|J| .
\tag{23.7.30}
$$

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-why-the-intermediate-indices-stay-controlled"></a>

### (xxv) Why the intermediate indices stay controlled

For each newly marked index run the single-vector stopping construction of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) on the subtree starting there. For the two original indices start on $J$. Use a tolerance small enough that each projection varies by at most $a$ among nonexceptional boxes with the same scalar construction label for that index. This follows from the estimate on $U_j$ there and Lipschitz continuity of the projection on $c\le|U_j|\le C$.

Flag a box if there is any insertion, scalar stop or exceptional box in these constructions there. The sum of lengths of flagged intervals is at most $C_{a,c,C,B}|J|$. Indeed the scalar estimates of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) apply on each starting interval, and [(23.7.30)](#equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur-2) bounds the sum of their lengths. The flagging is only used for this count, independently for each testing interval $J$.

On a consecutive run of unflagged boxes on one branch the marked indices stay fixed. Their projections each vary by at most $a$ on the union. For an unmarked index $j$ let $i,k$ be its marked neighbors. At each point its projection is within $a$ of at least one neighbor, since [(23.7.29)](#equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur) no longer holds. Fix the two reference values of the neighbors at the start. Thus $X_j$ lies in the union of their closed balls of radius $2a$. The union of the boxes is connected since parent and child meet. If the two balls are disjoint, continuity forces $X_j$ to stay in one. Otherwise their union has diameter at most $8a$. Consequently the oscillation in $d_*$ on such a run is at most $8a$.

**Beginning again the count.** We now define the actual stops independently of the testing interval. Choose $a<\epsilon/1000$. Call a box bad if its $d_*$ oscillation exceeds $\epsilon/20$. Starting at the top, use a new stop whenever the values at the center differ by more than $\epsilon/10$ in $d_*$ from those of the most recent stop. Use the center of the new box as the next reference. These rules also apply when a box is bad.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-closing-the-disk-proof"></a>

### (xxvi) Closing the disk proof

For each testing interval $J$ carry out the auxiliary construction starting afresh on $J$. Every bad box under $J$ is flagged. On a branch inside $J$ there is at most one actual stop on each run of unflagged boxes. Thus the number of actual stops there is at most one plus twice the number of flags on that branch. Integrating over $J$ proves the required packing bound for the stops and bad boxes. This choice of a new reference avoids dependence on the number of indices that may have been marked above $J$.

Assign a good box the label of its last actual stop. Boxes with that label all have their values within $3\epsilon/20$ of the reference in $d_*$. Subdivide bad boxes with new labels and smooth as in [§6.5(iii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-from-intervals-to-a-smooth-partition). The Cauchy derivative bounds for each $U_i$ and the projection formula give the uniform continuity on the scale of a box needed for this step. The overlap and admissible density bounds follow exactly from the packing just proved, since derivatives are confined to the thickened bad boxes and edges of stopping rectangles. This proves [(23.7.28)](#equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk). $\square$

**Countably many indices.** When each finite initial list admits its own ordering, use the same dyadic grid and choose a subsequence on which the stop and bad-box indicators eventually agree for each box. The packing inequalities pass by finite sums. The oscillation bounds among any two good boxes of the same limiting label hold on every fixed finite set of indices, since the reference stop is determined by finitely many ancestors. On the bad boxes use the same subdivisions. The smoothing therefore gives [(23.7.28)](#equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk) for the whole countable family.

In particular [(23.7.27)](#equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size-2) gives the partition in $w$ for the projections at every $z$ by continuity and density. Choose $w_0$ per label. The disk solution at $w_0$, divided by its pairing with $F(z,w)$, works over the label by the first argument in [§23.7(viii)](#subsection-oscillation-rational-ratios-and-chord-estimates-using-one-solution-throughout-a-label) of [§23.7(vi)](#subsection-oscillation-rational-ratios-and-chord-estimates-rational-ratios-suffice). Use an open enlargement by the uniform derivative bounds in $w$ and apply [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition). For ordinary vectors use the same partition for the restricted entries, followed by the partitions of [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) for any extra terms. Use local reciprocals and remove the partitions as there, leaving the arbitrary entry free. $\square$

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-boundary-lists-and-a-local-choice-of-order"></a>

### (xxvii) Boundary lists and a local choice of order

**Sampling on the distinguished boundary.** We can impose the test only on the torus. For each list length $N$, require that for almost every tuple $(\xi_1,\ldots,\xi_N)\in\mathbb T^N$ there be an order with the stated bound at almost every $\eta$. Use the traces $F(\xi_j,\eta)$. For almost every $\xi$ the slice $w\mapsto F(\xi,w)$ is analytic with the same upper and lower bounds, by radial limits in $z$ on a countable dense set of $w$'s and normal families. Its trace agrees with the torus trace by Fubini and the $L^2$ power series.

Take a countable independent uniform sample of $\xi$'s. Almost surely all initial lists pass the test. Also for any two $w,w'$ in a fixed countable dense subset of the disk the supremum of the projection distances on the sample equals their essential supremum on the circle. Indeed every set of positive measure above a fixed rational threshold is hit almost surely. Fix such a sample. The supremum identity extends to all pairs by the locally uniform Cauchy estimates in $w$. Thus [(23.7.28)](#equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk) controls the essential supremum on the circle. Bound the wedge of the two rows throughout the disk by the maximum principle, and use the lower row bound to recover the projection distance inside. The ordinary-vector case works by taking differences.

**A local order.** Fix $0<\nu\le1$. It suffices in the partition proof that on each testing interval $J$ there is an ordering and a measurable subset $E\subset J$ of length at least $\nu|J|$ on which the counts are bounded. Stop the auxiliary tree before maximal descendant intervals with density of $E$ less than $\nu/2$. They cover at most the fraction $(1-\nu)/(1-\nu/2)$ of $J$. On every retained interval choose $s$ in the insertion argument so the two distances are large on all but $\nu/4$ of the interval, using the logarithmic integral. Charge to $E$ there, with $\gamma=\nu/4$ in [(23.7.30)](#equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur-2). The same proof bounds actual stops and bad boxes on the retained tree. Begin again on the discarded intervals and sum the geometric series. No global choice of order is needed.

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-an-inequality-that-separates-the-tests"></a>

### (xxviii) An inequality that separates the tests

A possible approach to [(29.10.8)](commuting-matrices.md#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2) is to approximate the two isometries of [§29.10(xii)](commuting-matrices.md#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils) by scalar disk multipliers, allowing direct sums. Here is an obstruction. It involves a forward multiplier as well as adjoints. This distinction will matter for the conclusion.

**Disk localization.** Let $f$ be an $m$-entry disk row with entries bounded by one and let ${\left\|q\right\|_{\infty}}\le1$, all holomorphic. Assume

$$
\max_i |f_i|\ge\delta\quad\text{wherever } |q|<\epsilon,
                       \qquad 0<\epsilon<1 .
$$

 For every $h\in H^2({\mathbb D})$,

<a id="equation-oscillation-rational-ratios-and-chord-estimates-an-inequality-that-separates-the-tests"></a>

$$
\left\|h\right\|_2\le C(m,\delta)
                  \left(\sum_i\left\|M_{f_i}^*h\right\|_2^2\right)^{1/2}
                 +C(m,\delta,\epsilon)\left\|M_q h\right\|_2 .
\tag{23.7.31}
$$

 In particular the first constant stays fixed as $\epsilon\to0$.

To see this, on each component of $\{|q|<\epsilon\}$ solve $fY=1$ with ${\left\|Y\right\|_{\infty}}\le C(m,\delta)$. Each component is simply connected by the maximum principle applied inside every Jordan curve it contains, so the disk theorem applies by a Riemann map. Use [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) for $q$ with oscillation $<\epsilon/8$. Sum those partition functions whose supports meet $|q|<\epsilon/4$, obtaining $0\le\theta\le1$. Thus $\theta=1$ on that set, its support is in $|q|\le3\epsilon/8$, and its gradient is controlled by [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives).

Extend $\theta Y$ by zero. Use [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) to solve

$$
{\bar\partial} U=({\bar\partial}\theta)Y/q
$$

 with norm at most $C(m,\delta,\epsilon)$, taking the data to be zero off the transition set. This set avoids the zeros of $q$. Now $G=\theta Y-qU$ is analytic,

$$
|G|\le C(m,\delta)+C(m,\delta,\epsilon)|q|,\qquad
        |1-fG|\le C(m,\delta,\epsilon)|q|.
$$

 The last bound uses $1-\theta\le4|q|/\epsilon$. Pair $h=fGh+(1-fG)h$ with $h$ and use Cauchy–Schwarz. This proves [(23.7.31)](#equation-oscillation-rational-ratios-and-chord-estimates-an-inequality-that-separates-the-tests), also for the empty sublevel set. $\square$

<a id="subsection-oscillation-rational-ratios-and-chord-estimates-what-happens-for-commuting-isometries"></a>

### (xxix) What happens for commuting isometries

Choose $0<c<1/4$ and $n,l\ge2$ so large that $2^{-n},2^{-l}\le c/4$. Let $q(z,w)=(w^l-b_c(z^n))/2$ with $b_c$ as in [(30.4.1)](cyclic-and-branched-covers.md#equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many). If $|z|,|w|<1/2$, then

$$
|b_c(z^n)|\ge\frac{3c/4}{1+c^2/4},\qquad |q(z,w)|>c/8 .
$$

 For any two disk Schur functions $Z,W$, use [(23.7.31)](#equation-oscillation-rational-ratios-and-chord-estimates-an-inequality-that-separates-the-tests) for $f=(Z,W)$ and $q(Z,W)$, with $\delta=1/2,\ \epsilon=c/8$. Squaring gives a constant $K$ independent of $c,n,l$ and a constant $K_c$ such that

<a id="equation-oscillation-rational-ratios-and-chord-estimates-what-happens-for-commuting-isometries"></a>

$$
I\le K(M_Z M_Z^*+M_W M_W^*)+
                     K_c M_{q(Z,W)}^* M_{q(Z,W)} .
\tag{23.7.32}
$$

 The inequality holds on arbitrary orthogonal sums of these tests.

**A matrix pair.** Let $S_d(a)e_j=e_{j+1}$ for $0\le j<d-1$ and $S_d(a)e_{d-1}=a e_0$. On $H^2({\mathbb D};\mathbb C^n\otimes\mathbb C^l)$ use multiplication by

$$
X(t)=S_n(t)\otimes I,\qquad Y(t)=I\otimes S_l(b_c(t)).
$$

 These are commuting isometries since the matrices on the circle are unitary. Their product is pure with finite wandering dimension. Indeed its $nl$-th power is $t^l b_c(t)^n I$, whose range has finite codimension and whose iterated ranges intersect in zero. Thus this pair has a finite model [(29.10.7)](commuting-matrices.md#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear).

Here $q(X,Y)=0$ identically. On the constant unit vector $h=e_0\otimes e_0$, the adjoints give

$$
M_X^*h=0,\qquad
             M_Y^*h=-c\,e_0\otimes e_{l-1}.
$$

 So [(23.7.32)](#equation-oscillation-rational-ratios-and-chord-estimates-what-happens-for-commuting-isometries) would require $1\le Kc^2$, impossible for small $c$. In particular the three squared norms in [(23.7.32)](#equation-oscillation-rational-ratios-and-chord-estimates-what-happens-for-commuting-isometries) on this vector cannot be approximated simultaneously on unit vectors in sums of scalar disk tests. Even polynomial tests suffice for this separation, by uniform polynomial approximation of $b_c$ and the strict gap.

The last term in [(23.7.32)](#equation-oscillation-rational-ratios-and-chord-estimates-what-happens-for-commuting-isometries) has the opposite operator order to the first two. In the actual corona test [(29.10.9)](commuting-matrices.md#equation-operator-products-and-pencils-why-finite-tests-suffice) *every* term uses an adjoint on the vector. Also the pair $(z,w)$ vanishes at the origin. Thus this obstruction leaves [(29.10.9)](commuting-matrices.md#equation-operator-products-and-pencils-why-finite-tests-suffice) for normalized bidisk rows open.

---

[Previous · Fourier projections and rectangles](fourier-projections-and-rectangles.md) | [Next · Ordered paths and singular tests](ordered-paths-and-singular-tests.md)
