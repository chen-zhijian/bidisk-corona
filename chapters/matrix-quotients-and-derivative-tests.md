# Chapter 37. Matrix quotients and derivative tests

[The bidisk corona problem](../README.md) · Volume VII. Spectral estimates and analytic operator calculus

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/spectral-estimates.html#chapter-matrix-quotients-and-derivative-tests) · [PDF](../books/spectral-estimates.pdf#page=418) · [LaTeX](../books/spectral-estimates.tex) · [Bibliography](../references.md)

A rectangular inverse records information that is lost when each scalar entry is considered separately. We examine one-sided costs for these matrices, the behavior of analytic kernel projections under changes of basis and the derivative measurements associated with a shift decomposition. The last two sections state exactly which estimates use an auxiliary factor independent of the shift multiplicity space.

- [§37.1 Rectangular inverses, winding and one-sided costs](#section-rectangular-inverses-winding-and-one-sided-costs)
- [§37.2 Changing bases and amplified projections](#section-changing-bases-and-amplified-projections)
- [§37.3 Product compressions and Wold estimates](#section-product-compressions-and-wold-estimates)
- [§37.4 Overlapping derivative tests and a common weight](#section-overlapping-derivative-tests-and-a-common-weight)
- [§37.5 Rotation averages, interval criteria and bounded completion](#section-rotation-averages-interval-criteria-and-bounded-completion)

<a id="section-rectangular-inverses-winding-and-one-sided-costs"></a>

## 37.1. Rectangular inverses, winding and one-sided costs

A chain of finite matrices gives a rectangular defect and a loop with prescribed winding. One-sided singular values, ergodic averages on a norming law and Hankel costs give tests of this defect. Uniform control of the required quantities for arbitrary rows remains open.

<a id="proposition-rectangular-inverses-and-analytic-kernel-selection"></a>

### Proposition 37.1.1. Rectangular inverses and analytic kernel selection (conditional)

This gives an equivalence and a necessary condition under failure. The physical choices of kernel vectors in [Proposition 37.1.1(iii)](#part-rectangular-inverses-and-analytic-kernel-selection-a-quantitative-constraint-on-analytic-selection) are measurable. The analytic selection problem remains open.

<a id="part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts"></a>

#### (i) A chain with bounded lifts

Use the whole closed bidisk gap $\delta\le |F|\le1$ for a row of fixed length $m$ in the bidisk algebra $A$. A lift of a scalar $f$ is a column $J$ with $FJ=f$. For a matrix a lift is a sum $\sum F_l J_l$ with the $J_l$ of the same shape and analytic. Use supremum Euclidean operator norms and allow constants depending on $m,\delta$.

For each such row there is a finite list of length $d$ with

<a id="equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts"></a>

$$
e_1=1,\quad e_d=0,\quad \sup_i\|e_i\|_\infty\le C,\qquad
 e_i(1-e_j)\ (i\ge j),\quad e_i-e_{i+1}
          \quad\text{having lifts of norm at most } C.
\tag{37.1.1}
$$

 If $s=S_z(m,\delta)\le1$, for each fixed $0<\eta<1/8$ we can impose

<a id="equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts-2"></a>

$$
\sup_i\operatorname{dist}(e_i,[0,1])\le\eta,\qquad
 \sup_i |e_i-e_{i+1}|\le\eta
\tag{37.1.2}
$$

 everywhere, with the bound for lifts now allowed to depend on $\eta$.

Indeed take the $P_a$ in [Proposition 26.1.3(ii)](ordered-weights-and-exponents.md#part-an-explicit-exponent-for-delayed-division-delayed-division) at $a=0,1,2,4,\ldots,N$ with $N$ a sufficiently large power of two. Here $P_0=1$ and for $a>0$, $P_a=z^aH_a,\ z^a(1-P_a)=FG_a$ with both coefficients bounded by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at a bounded ratio. The ordered products have lifts $z^{i-j}H_iG_j$ with $G_0=0$. For $a<c\le2(a+1)$ write $z^a=FX+z^c Y$ with bounded coefficients by the same source. Then $P_a(1-P_c)=F H_a(X(1-P_c)+Y G_c)$ with $H_0=1$. Subtract $P_c(1-P_a)$. The same proof uses [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) to keep every $P_a$ in the interval neighborhood under the additional hypothesis.

Append zero. To justify this step, $z^N$ has a uniformly bounded lift for all sufficiently large $N$ by [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale). For general $F$, choose one algebra inverse $U$ and a polynomial $F_0$ with uniform error below $\min(\delta/2,1/\|U\|)$. Apply [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) to $F_0$ with $N\ge\|\partial_z F_0\|_\infty+1$ to get $F_0T=z^N$, then use $T+U(F_0-F)T$. Multiply by $H_N$. For the second part extend the ends constantly, take forward moving averages over $\lceil4/\eta\rceil$ successive positions and retain both constant end values. The products in the averages in the wrong order have index differences at most this fixed length and reduce to ordered products by telescoping adjacent differences. The norms in [(37.1.2)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts-2) follow by convexity and cancellation.

<a id="part-rectangular-inverses-and-analytic-kernel-selection-a-uniform-matrix-identity"></a>

#### (ii) A uniform matrix identity

Form the $d$-by-$(d+1)$ matrix $B$ with just $e_i,-(1-e_i)$ in columns $i,i+1$ of row $i$. Then

<a id="equation-rectangular-inverses-and-analytic-kernel-selection-a-uniform-matrix-identity"></a>

$$
\boxed{\quad I_d-B B^T=\sum_l F_l R_l,\qquad
      I_{d+1}-B^T B=\sum_l F_l S_l,\qquad
      \|B\|_\infty+\max_l(\|R_l\|_\infty+\|S_l\|_\infty)\le C .\quad}
\tag{37.1.3}
$$

 These are ordinary transposes. The first difference has diagonal $2e_i(1-e_i)$ and upper diagonal $(1-e_i)e_{i+1}$. The second has upper diagonal $e_i(1-e_i)$ and interior diagonal $1-e_i^2-(1-e_{i-1})^2$, equal to $2e_{i-1}(1-e_{i-1})+(e_{i-1}-e_i)(e_{i-1}+e_i)$. Both outside diagonal entries are zero. The matrices are symmetric tridiagonal, so entrywise bounds of the lifts suffice. Under [(37.1.2)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts-2), $\|B\|_\infty\le1+3\eta,\ \|B^T-B^*\|_\infty\le4\eta$, by the row and column sums of absolute values.

For clarity, for any sequence of parents and any sizes $n$ take the algebra of bounded sequences of analytic $n$-by-$n$ matrices modulo the ideal of sums $\sum F_l J_l$ with uniformly bounded analytic matrices. One may also take the norm closure of that ideal. Uniform inversion for this class is equivalent to direct finiteness of all these quotients, meaning $XY=1$ implies $YX=1$. The forward direction gives zero quotients. Under failure take costs $M=C_F\to\infty$, use $n=d+1$ and append a zero row to $B$ to make $T$. In either quotient $T^T T=1$ and $TT^T=1-P$ for a constant last-coordinate projection of rank one in each size. The projection is nonzero even in the closed quotient since approximation within $1/2$ in its last entry would give a uniform inverse by division. This also proves necessity if testing only the indicated bidiagonal matrices with a final zero row and their transposes. Unnormalized trace gives only $1=\sum_l F_l(\operatorname{tr} S_l-\operatorname{tr} R_l)$, at cost $O(d)$.

<a id="part-rectangular-inverses-and-analytic-kernel-selection-a-quantitative-constraint-on-analytic-selection"></a>

#### (iii) A quantitative constraint on analytic selection

Let $\sigma$ be an exact norming probability from [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2), $X=\overline A^{L^2(\sigma)}$, $h=1/M$. For $K\in X^{d+1}$, write $P_X$ componentwise. Then

<a id="equation-rectangular-inverses-and-analytic-kernel-selection-a-quantitative-constraint-on-analytic-selection"></a>

$$
\boxed{\quad \|P_X\overline K\|_2\le
              \|B\|_\infty\|BK\|_2+C h\|K\|_2 .\quad}
\tag{37.1.4}
$$

 Test the second equality of [(37.1.3)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-uniform-matrix-identity) on $K$ against $J^T$ with $J\in A^{d+1}$ of $L^2$ norm one. Apply $|\int FU\,d\sigma|\le h\int |U|\,d\sigma$ from [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) and $|g|=1$ to the column with entries $J^T S_l K$, first for algebra $K$. The surviving term pairs $BJ$ with $BK$ bilinearly. Take the supremum and use density. Extra Hilbert columns with summed squared norms are allowed by squaring the component estimates and using the triangle inequality.

For example $K_j=\prod_{i<j} e_i\prod_{i\ge j}(1-e_i)$ gives an analytic kernel vector, possibly vanishing at some points. Its projected conjugate must be small relative to its norm under failure. A uniform positive lower bound on that ratio for some nonzero analytic exact kernel vector on each norming law would suffice. More generally for unit analytic $K$,

<a id="equation-rectangular-inverses-and-analytic-kernel-selection-a-quantitative-constraint-on-analytic-selection-2"></a>

$$
1\le\|K-\overline K\|_2+\|B\|_\infty\|BK\|_2+C h .
\tag{37.1.5}
$$

 There is always a measurable complex unit vector in the physical kernel, for instance by normalizing the first nonzero column of the orthogonal kernel projection obtained by the limit of $(I+tB^*B)^{-1}$ as $t\to\infty$. Under [(37.1.2)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts-2) the real part matrix has a real measurable unit kernel vector giving error at most $2\eta$ for $B$. Thus [(37.1.5)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-quantitative-constraint-on-analytic-selection-2) quantifies a required distance to the analytic space under failure. Taking an arbitrary measurable choice as an input of [(37.1.4)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-quantitative-constraint-on-analytic-selection) would lose the norming identity. The lift constants in [(37.1.2)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts-2) are fixed before taking $h\to0$.

<a id="lemma-ordered-matrix-compressions-at-a-character"></a>

### Lemma 37.1.2. Ordered matrix compressions at a character (conditional)

A necessary condition under failure, without an endpoint assumption. This explains how the rectangular inverse of [Proposition 37.1.1](#proposition-rectangular-inverses-and-analytic-kernel-selection) can act even on a space defined using numerical vectors alone. The character evaluates a restricted class of matrix products multiplicatively. It need not evaluate all products this way.

<a id="part-ordered-matrix-compressions-at-a-character-the-ordered-matrix-lifts"></a>

#### (i) The ordered matrix lifts

Take the unsmoothed chain of [Proposition 37.1.1(i)](#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts), with exponents $0=a_1<a_2<\cdots<a_{d-1}=N$, final zero at $d$. Use $E=\operatorname{diag}(e_i)$. For a lower triangular analytic $d$-by-$d$ matrix $L$ of operator supremum at most one there are analytic $J_l$ with

<a id="equation-ordered-matrix-compressions-at-a-character-the-ordered-matrix-lifts"></a>

$$
E L(I-E)=\sum_l F_l J_l,\qquad
                          \max_l\|J_l\|_\infty\le C .
\tag{37.1.6}
$$

 Use the common factors in [Proposition 35.3.7(v)](singular-counts-and-inverse-moments.md#part-variable-costs-of-ordered-cuts-and-independent-tolerances-in-the-delay-equation). Ignore the last row, which gives zero, and truncate the last column. In entry $i,j$, $i\ge j$, multiply $L_{ij}$ by $H_{a_i} z^{a_i-a_j}(G_{a_j})_l$. On the torus this is just left and right multiplication by bounded diagonal matrices. The result is analytic, so the op bound extends inside. By transposing, $(I-E)L^T E$ has the same bound for lifts. Allowing a fixed number of diagonals on the other side changes only the constant, by [(37.1.1)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts) and telescoping. For example the assertion extends to lower triangular block matrices on any repeating list with arbitrary multiplicities, since the same diagonal factorization applies without change on those blocks.

<a id="part-ordered-matrix-compressions-at-a-character-character-compression"></a>

#### (ii) Character compression

Take a sequence of parents with no common uniform inversion budget, and sizes $d$ as above depending on the sequence index. The algebra of bounded sequences of bidisk algebra functions has a character $\chi$ killing all $F_l$, by the proper ideal test. Its restriction to numerical scalar sequences is the limit along a free ultrafilter $\mathcal U$, since no individual parent fails. Use the Hilbert space $\mathcal H=\prod_{\mathcal U}\mathbb C^d$ of bounded numerical vector sequences modulo those tending to zero in norm along $\mathcal U$.

For a bounded sequence of analytic matrices $D$, with these sizes or other growing sizes, set

<a id="equation-ordered-matrix-compressions-at-a-character-character-compression"></a>

$$
\langle y,\Gamma(D)x\rangle=\chi(y^*D x) .
\tag{37.1.7}
$$

 Here $x,y$ are numerical vectors, the first input of the pairing is conjugate-linear, and $\Gamma$ acts between the corresponding Hilbert spaces. The estimate by $\lim_\mathcal U\|D\|_\infty$ follows by discarding any set outside the ultrafilter. Numerical matrices act as their usual Hilbert ultraproducts and can be taken outside either side of $\Gamma$. Every uniformly lifted parent product maps to zero, by the finite number of entries of $F$.

For any moving index $i$ in the list, $\chi(e_i)=0$ or 1 by [(37.1.1)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). Equalities and inequalities of indices here are taken along $\mathcal U$. The indices with value one form an initial part $I$, those with value zero a final part $J$, and neither part has a point next to the other, again by [(37.1.1)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). In particular $d\to\infty$ along $\mathcal U$. For positive exponent entries, membership in $I$ is equivalent to $\chi(z^{a_i})\ne0$ by the two defining relations for $e_i$. No modulus test on this scalar is needed.

Let $\mathcal H_I$ be the closed span of all sequences supported on $[1,i]$ for some $i\in I$. Define $\mathcal H_J$ by the intervals $[j,d]$ with $j\in J$. Then

<a id="equation-ordered-matrix-compressions-at-a-character-character-compression-2"></a>

$$
\mathcal H=\mathcal H_I\oplus\mathcal H_J,\qquad
 P=\operatorname{proj}_{\mathcal H_I},\quad \Gamma(E)=P,\qquad
 \boxed{\quad \Gamma(ED)=P\Gamma(D),\qquad
                \Gamma(DE)=\Gamma(D)P .\quad}
\tag{37.1.8}
$$

 For the decomposition take a unit numerical vector sequence. For a fixed integer $k$, mark the first positions at which cumulative squared mass reaches $l/k$, $1\le l\le k$, and add the first and last positions. These finitely many moving indices are ordered, with repeats allowed. Between the last marked $I$ position and the first marked $J$ position, the squared mass **excluding both marks** is at most $1/k$. Thus the two orthogonal subspaces have dense sum. Large individual atoms cause no problem.

For $y$ supported up to $i\in I$, multiply $y^*(I-E)Dx$ by $e_i$ before applying $\chi$. This leaves its character value unchanged and gives a uniformly lifted product by the diagonal lifts of $e_i(1-e_l)$ for $l\le i$. For $y$ supported from $j\in J$ onwards multiply $y^*EDx$ by $1-e_j$ and use the ordered lifts in the other direction. Density proves the left formula, and the right formula follows identically on the input. This part uses only [(37.1.1)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts), also for the smoothed list. Formula [(37.1.6)](#equation-ordered-matrix-compressions-at-a-character-the-ordered-matrix-lifts) controls the entire analytic matrix before applying [(37.1.7)](#equation-ordered-matrix-compressions-at-a-character-character-compression).

<a id="part-ordered-matrix-compressions-at-a-character-an-obstruction-to-operator-norm-approximation"></a>

#### (iii) An obstruction to operator norm approximation

Call an operator internal here if it is the Hilbert ultraproduct of a uniformly bounded sequence of numerical matrices. The exact distance of $P$ from the internal operators is

<a id="equation-ordered-matrix-compressions-at-a-character-an-obstruction-to-operator-norm-approximation"></a>

$$
\operatorname{dist}(P,\mathrm{internal})=1/2.
\tag{37.1.9}
$$

 The upper bound uses $I_{\mathcal H}/2$. If an internal matrix were closer than $1/2$, its real diagonal entries would have to be strictly above $1/2$ in the limit at every $I$ position and strictly below at every $J$ position. In each list take the first position where the real part is at most $1/2$, using the last position by default. On an ultrafilter set such a position exists and is not first, so this moving position and its predecessor would be in different parts, impossible. In particular no sequence of probability measures on the individual bidisks can uniformly approximate all the $\chi(e_i)$ to within a common error strictly below $1/2$ on all moving indices. This does not rule out approximation on each fixed finite test list.

For the square $T$ of [Proposition 37.1.1](#proposition-rectangular-inverses-and-analytic-kernel-selection), use the diagonal projection $P$ extended by zero on the extra position and the numerical one-place backward shift. Then [(37.1.8)](#equation-ordered-matrix-compressions-at-a-character-character-compression-2) computes $\Gamma(T)$ as the identity on the initial space and the negative backward shift on the final space, including the extra position. That shift has no loss at the lower end of the final space, since each final position has a final predecessor. Its range misses just the last coordinate. The transpose maps to the adjoint. Thus even though $\Gamma$ need not preserve arbitrary products, the rank-one defect survives on these numerical Hilbert ultraproducts. The missing property for a contradiction by [(37.1.9)](#equation-ordered-matrix-compressions-at-a-character-an-obstruction-to-operator-norm-approximation) is operator norm approximation, not weak approximation on finite sets of vectors.

<a id="proposition-one-sided-trace-costs-and-matrix-powers-on-a-norming"></a>

### Proposition 37.1.3. One-sided trace costs and matrix powers on a norming law (conditional)

We give two ways of detecting the rectangular defect of [Proposition 37.1.1](#proposition-rectangular-inverses-and-analytic-kernel-selection). The first uses the singular values on only one side. The second uses an ergodic average on the actual norming law, with no dimension or singular count in the final condition. The conditions have not been established uniformly for bidisk parents.

<a id="part-one-sided-trace-costs-and-matrix-one-sided-estimates"></a>

#### (i) One-sided estimates

For a fixed whole closed bidisk parent $F\in A^{1\times m}$, $\delta\le |F|\le1$, let $M=C_F$ and let $\sigma$ be any exact norming law. We need only

<a id="equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates"></a>

$$
M\left|\int FJ\,d\sigma\right|\le\int |J|\,d\sigma
                   \quad(J\in A^m),
\tag{37.1.10}
$$

 as in [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). Use finite analytic matrices $B:\mathbb C^{n+r}\to\mathbb C^n,\ C:\mathbb C^n\to\mathbb C^{n+r}$, $r\ge1$, and

$$
D=I-CB=\sum_l F_l U_l,\quad R=I-BC=\sum_l F_l V_l,\quad
 \|B\|,\|C\|\le b,\quad
 \max\left\{\left(\sum_l\|U_l\|^2\right)^{1/2},
             \left(\sum_l\|V_l\|^2\right)^{1/2}\right\}\le K.
$$

 Use operator norms, $b\ge1$. It suffices that the bounds hold on the support of $\sigma$. In particular $B$ can be the rectangular matrix of [Proposition 37.1.1](#proposition-rectangular-inverses-and-analytic-kernel-selection) with $C=B^T$. Write $s_j$ for decreasing singular values starting at 1, and $\|\cdot\|_p$ for Schatten norms.

For any polynomial $p$ with $p(1)=1$,

<a id="equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-2"></a>

$$
r M\le K\int(\|p(D)\|_1+\|p(R)\|_1)\,d\sigma .
\tag{37.1.11}
$$

 Indeed $\operatorname{tr} D^a-\operatorname{tr} R^a=r$ for every integer $a\ge0$, by binomial expansion and cyclicity for the positive powers of $CB,BC$. Apply [(37.1.10)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates) to the lifts obtained by writing $r=\operatorname{tr}(D p(D))-\operatorname{tr}(R p(R))$. Trace duality gives [(37.1.11)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-2). For any fixed integer $q\ge1$, with $L=2(1+b^2)$,

<a id="equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-3"></a>

$$
\boxed{\quad
       r M\le K(1+L^q)
          \left(r+\int\min\{\|D\|_q^q,\|R\|_q^q\}\,d\sigma\right) .
       \quad}
\tag{37.1.12}
$$

 Use $p(u)=u^q$, Schatten Hölder, and

<a id="equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-4"></a>

$$
s_{j+r}(D)\le L s_j(R),\qquad
           s_j(R)\le L s_{j+r}(D) .
\tag{37.1.13}
$$

 For the first inequality take a subspace of codimension $j-1$ where $R$ has norm at most $t=s_j(R)$. For $t<1/2$, $BC=I-R$ implies the lower bound $1/(2b)$ for $C$ there. On the image of that subspace, of codimension $j-1+r$, use $DC=CR$ to bound $D$ by $2b^2t$. For the reverse take codimension $j-1+r$ with $D$ small and use $B$ instead. For either large $t$ the trivial bound $1+b^2$ suffices. This proves [(37.1.13)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-4) and allows the smaller side to vary with the point. The first $r$ values cost at most $r(1+b^2)^q$.

<a id="part-one-sided-trace-costs-and-matrix-an-ergodic-obstruction-without-a-trace-norm-assumption"></a>

#### (ii) An ergodic obstruction without a trace norm assumption

Suppose only the representation and bound for $D$ are given and $1$ is always an eigenvalue, as holds by the dimension difference. Put $P_N=N^{-1}\sum_{j=1}^N D^j$. Suppose at almost every point of $\sigma$ these averages converge to a matrix $P$, with $\{\|P_N\|\}$ uniformly integrable for this one parent. Then

<a id="equation-one-sided-trace-costs-and-matrix-powers-an-ergodic-obstruction-without-a-trace"></a>

$$
\boxed{\qquad M\le K
             \frac{\int\|P\|_1\,d\sigma}
                  {\int\operatorname{rank}(P)\,d\sigma}
          \le K\ \mathop{\rm ess\,sup}_{\sigma}\|P\| .\qquad}
\tag{37.1.14}
$$

 The convergence implies all eigenvalues have modulus at most one, with no Jordan blocks of size greater than one on the circle. This follows directly by testing on eigenvectors and the next chain vectors, since $N^{-1}\sum_{j=1}^N j\lambda^{j-1}$ diverges at 1 and does not converge for $|\lambda|=1,\lambda\ne1$. Hence $P$ is the projection onto $\ker(I-D)$ along the other generalized eigenspaces. In particular $\operatorname{tr}P=\operatorname{rank}P\ge1$. Apply [(37.1.10)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates) to $\operatorname{tr}(D P_N)$ using the analytic products $U_l P_N$. For this fixed dimension the hypotheses give convergence of the integrals including trace norms and $DP=P$. Now divide by the positive trace integral. The projection need not itself be given by an algebra matrix.

In particular a bound $\sup_{j\ge1}\|D^j\|\le A_0$ just on the norming law gives $M\le K A_0$. More generally it suffices that this supremum be integrable for each parent separately and that the limiting projections satisfy the uniform estimate in [(37.1.14)](#equation-one-sided-trace-costs-and-matrix-powers-an-ergodic-obstruction-without-a-trace). If $C=B^T$, $B$ real on the law and $\|B\|\le\sqrt2$ there, $D$ is a selfadjoint contraction there and $M\le K$. Closeness to real values by itself does not give this conclusion.

<a id="part-one-sided-trace-costs-and-matrix-a-check-on-the-almost-real-case"></a>

#### (iii) A check on the almost real case

For the template of [Proposition 37.1.1](#proposition-rectangular-inverses-and-analytic-kernel-selection) put the first entry equal to 1 and the last equal to 0, with all the $l$ interior entries equal to $u=1/2+i\eta$. The interior block of $BB^T$ is tridiagonal with diagonal $u^2+(1-u)^2$, off-diagonal $-u(1-u)$, and zero coupling to the two end rows. The sine vector with entries $\sin(j\pi/(l+1))$ gives eigenvalue

$$
1/2-2\eta^2-(1/2+2\eta^2)\cos(\pi/(l+1)),
$$

 negative for sufficiently large $l$. Thus $I-B^TB$ has a real eigenvalue greater than one by transporting the eigenvector through $B^T$.

The spectral radius can still exceed one with adjacent differences at most $\eta$. Insert fixed linear ramps of step at most $\eta$ from 1 to $u$ and from $u$ to 0. For each fixed integer $k>0$, normalized trace of $(I-BB^T)^k$ tends as $l\to\infty$ to

$$
\frac1\pi\int_0^\pi [(1/2+2\eta^2)(1+\cos t)]^k\,dt .
$$

 Indeed only a bounded number of diagonal entries within distance $k$ of the ramps or ends can differ from those on the infinite constant block. Each remaining diagonal entry is the constant Fourier coefficient of the indicated Laurent symbol raised to power $k$, by multiplying the tridiagonal matrix. Alternatively use the Riemann sums from all the sine vectors of the original block. This integral exceeds 1 for sufficiently large fixed $k$, since its base is nonnegative and greater than 1 on an interval. A normalized trace of modulus greater than one forces an eigenvalue of modulus greater than one, again inherited by $I-B^TB$. These are numerical tests of the bounds. They give no parent violating uniform inversion.

<a id="proposition-winding-and-one-sided-hankel-costs"></a>

### Proposition 37.1.4. Winding and one-sided Hankel costs (conditional)

We turn bounded lifts of a path into a loop of invertible functions and give two estimates on actual norming laws. One uses any one of four Hankel operators. The other is an explicit scalar division formula, with a free analytic polynomial and a first-norm cost. Uniform control for the paths from [Proposition 37.1.1](#proposition-rectangular-inverses-and-analytic-kernel-selection) is open.

<a id="part-winding-and-one-sided-hankel-costs-loops-available-for-every-parent"></a>

#### (i) Loops available for every parent

Use the assumptions on $F,A,M,\sigma$ and [(37.1.10)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates). The circle variable $t=e^{i\theta}$ is auxiliary, $dm=d\theta/(2\pi)$, with Fourier coefficients indexed by integer powers of $t$. Consider

<a id="equation-winding-and-one-sided-hankel-costs-loops-available-for-every-parent"></a>

$$
g(t)=1+FJ(t),\qquad
       |g|,|1/g|\le b,\quad |J|\le K,\qquad
                 \operatorname{wind} g=-r,\quad r\ge1 .
\tag{37.1.15}
$$

 Both $g,J$ are smooth in the circle variable with values in the bidisk algebra and its column space. The bounds and nonvanishing hold on the entire closed bidisk. No uniform derivative bounds in $t$ are needed. Winding is constant across the bidisk by continuity.

Every parent admits these data with $r=1$, and bounds $b,K$ depending only on $m,\delta$. Use any list [(37.1.1)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). Interpolate from 1 to 0 along the straight segments between successive entries, with smooth real increasing parameters flat at both ends of each segment. Write $e(\theta)$ for this path. On a segment from $a$ to $c$ with parameter $u$,

$$
e(1-e)=(1-u)a(1-a)+u c(1-c)+u(1-u)(a-c)^2 .
$$

 Use fixed bounded lifts for each diagonal product and each difference. This gives a smooth lift $Z$ vanishing to all orders at the two ends, by choosing zero for the constant end products. Then

<a id="equation-winding-and-one-sided-hankel-costs-loops-available-for-every-parent-2"></a>

$$
g=\exp(2\pi i e),\qquad J=Z\frac{\exp(2\pi i e)-1}{e(1-e)}
\tag{37.1.16}
$$

 works by removability. Under $S_z\le1$, [(37.1.2)](#equation-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts-2) allows $b=\exp(2\pi\eta)$ for any fixed small $\eta>0$, with $K$ also depending on $\eta$.

<a id="part-winding-and-one-sided-hankel-costs-one-hankel-count"></a>

#### (ii) One Hankel count

Use $T_f=P_+ M_f|_{H^2}$, $H_f=P_- M_f|_{H^2}$, where $P_+$ includes frequency zero and $P_-$ projects onto the strictly negative modes. For a complex conjugate in a symbol, take it pointwise including the bidisk parameters. No analyticity of the individual conjugated symbols is required. For every positive integer $q$,

<a id="equation-winding-and-one-sided-hankel-costs-one-hankel-count"></a>

$$
\boxed{\quad M\le C_{b,q}K\left(1+\frac1r
             \int\min_{f=g,\,1/g,\,\bar g,\,\overline{1/g}}
                      \|H_f\|_q^q\,d\sigma\right).\quad}
\tag{37.1.17}
$$

 As in [Proposition 37.1.3](#proposition-one-sided-trace-costs-and-matrix-powers-on-a-norming) the norms are Schatten norms. In particular along a failing sequence with fixed $b,K$ even the integrated pointwise minimum divided by winding magnitude must diverge.

For $B=T_g,\ C=T_{1/g}$ one has

$$
D=I-CB=H_{\overline{1/g}}^*H_g,\qquad
 R=I-BC=H_{\bar g}^*H_{1/g}.
$$

 These are trace class and analytic in the bidisk, since the formulas use ordinary multiplication and projections with symbols $g,1/g$. More explicitly, expanding into Fourier monomials gives norm convergent sums in trace norm by smoothness, as the Hankel matrix of a single monomial of degree $-j$ has $j$ singular values one for $j>0$. Use $H_g=\sum F_l H_{J_l}$, $H_{1/g}=-\sum F_l H_{J_l/g}$ for operator lifts of $D,R$ of combined bounds at most $C_m b^2 K$, or use the column bound pointwise before the projections. Indeed for either list of lifts, every scalar linear combination with Euclidean coefficients of norm one has operator norm at most $b^2K$. This last bound suffices directly in trace duality, without any dependence on $m$.

For each fixed bidisk point,

$$
\operatorname{tr}D-\operatorname{tr}R
  =-\sum_{j\in\mathbb Z}j\,\widehat g(j)\widehat{1/g}(-j)
  =-\frac1{2\pi i}\int_0^{2\pi}\frac{\partial_\theta g}{g}\,d\theta
  =r .
$$

 The first equality counts the $j$ pairs of a negative index and a nonnegative one at distance $j>0$. The same trace difference holds for all positive powers. In fact $D^p-D^{p+1}=C R^p B$, and cyclicity for the trace class factor $R^p$ gives trace $\operatorname{tr}(R^p-R^{p+1})$. Thus [(37.1.11)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-2) holds for polynomials vanishing at zero, in particular $u^q$, with the stated lift bound. The traces used as columns belong to the algebra by the same absolute convergence.

For completeness factor $g=t^{-r}\exp(L_-)\exp(L_+)$ at the fixed point by a periodic smooth logarithm of $t^r g$, with the strictly negative and the nonnegative parts of that logarithm. Then

$$
B=T_{\exp L_-}\,T_{t^{-r}}\,T_{\exp L_+},
       \qquad C=T_{\exp(-L_-)}\,T_{t^r}\,T_{\exp(-L_+)} .
$$

 These identities follow by discarding negative modes after multiplication by the left coanalytic factor, and using analyticity of the right factor. All the outer factors are invertible by negating their exponents. Hence $B$ is onto with kernel dimension $r$, and $C$ is injective with closed range of codimension $r$. The proof of [(37.1.13)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-4) now applies unchanged. For $C$ on a subspace of codimension $j-1$ the image codimension is $j-1+r$. For $B$ injective on a closed subspace of codimension $j-1+r$ with closed image, the image codimension is $j-1$, by quotienting out its kernel in the full domain. This proves [(37.1.12)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates-3) in this setting. Each of the four individual Hankel norms controls the corresponding defect Schatten norm with an extra factor $b$. This proves [(37.1.17)](#equation-winding-and-one-sided-hankel-costs-one-hankel-count).

If $|g|$ is constant in $t$ at almost every point of $\sigma$, with the constant allowed to vary, $D$ is a positive contraction there, since $C=B^*/|g|^2$ there. Its powers converge in trace norm to the orthogonal projection onto $\ker B$ of rank $r$ by the compact spectral theorem and summable domination by the eigenvalues of $D$. For each parent $\|D\|_1$ has a finite uniform bound by smoothness. Apply [(37.1.10)](#equation-one-sided-trace-costs-and-matrix-powers-one-sided-estimates) to $\operatorname{tr} D^{p+1}$ using the lifts above and let $p\to\infty$. This yields $M\le b K$, using $H_{\overline{1/g}}^*H_{J_l}$ in the lifts. Near-unimodularity alone has not been substituted here.

<a id="part-winding-and-one-sided-hankel-costs-first-norm-formula"></a>

#### (iii) First-norm formula

One can take a smooth periodic logarithm $L$ of $t^r g$ **in the bidisk algebra**. First take one logarithm of $g(1)$, for example by radial contraction to its constant value at the origin and a finite succession of near-one quotients. Then integrate $ir+(\partial_\theta g)/g$ in $\theta$, whose integral over the period vanishes. For [(37.1.16)](#equation-winding-and-one-sided-hankel-costs-loops-available-for-every-parent-2) take $L=i\theta+2\pi i(e(\theta)-1)$. Write $L_{>0}$ for the strictly positive frequency part. For any polynomial $p(t)$ of degree below $r$ with coefficients in $A$ and $p(0)=1$, put $k=p\exp(-L_{>0})$. Then $k$ has no negative modes, its zeroth coefficient is one and $gk=t^{-r}p\exp(L-L_{>0})$ has only negative modes. Consequently

<a id="equation-winding-and-one-sided-hankel-costs-first-norm-formula"></a>

$$
\boxed{\quad 1=F\left(-\int J k\,dm\right),\qquad
           M\le\int\!\int |J|\, |p|\, e^{-\Re L_{>0}}\,dm\,d\sigma .
       \quad}
\tag{37.1.18}
$$

 All integrals defining the column are in the algebra. The same test works after any smooth orientation-preserving reparametrization of the loop, with the logarithm recomputed. Even a bound only on the weighted integral on one exact norming law for each parent would suffice.

With Hilbert transform $\mathcal H(t^j)=-i\operatorname{sgn}(j)t^j$,

$$
-\Re L_{>0}=\tfrac12(\mathcal H\,\Im L-\Re L+\Re\widehat L(0)).
$$

 The last two terms cost a factor at most $b$ after exponentiation. The remaining exponential can have large integral even when $\Re L$ is small. This explains why the dependence of $J$ on the path matters. With uniform inversion the simple choice $g=t^{-1}$, $J=(t^{-1}-1)G$ for an inverse $G$ gives both criteria with fixed costs. The unrestricted reverse estimates on a constructed family are the missing step.

<a id="section-changing-bases-and-amplified-projections"></a>

## 37.2. Changing bases and amplified projections

Projecting onto the joint span of kernel vectors from several bases retains a dimension-independent bound under the specified conditions. Analytic separation by products of diagonal disk functions and constant matrices gives a related estimate for matrix division. The norm of the column can depend on the word length.

<a id="proposition-one-projection-bound-for-many-changing-bases"></a>

### Proposition 37.2.1. One projection bound for many changing bases

We amplify the fixed-degree conclusion of [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays). The auxiliary dimensions may grow arbitrarily fast, and several unrelated orthonormal bases may be used in the same projection. The proof uses tangential disk interpolation after enlarging the input of the adjoint by a small orthogonal summand. This avoids any lower condition number assumption within the groups being interpolated.

<a id="part-one-projection-bound-for-many-changing-statement"></a>

#### (i) Statement

Use the setting of [Proposition 36.4.4(i)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-abstract-statement). Thus the ambient spaces are varying $H^2(W)$, $C(t):V_0\to W$ is analytic of norm at most one, and $K(E)$ is the kernel of the ultraproduct of the adjoints of multiplication by $C\otimes I_E$. Here $E$ is any sequence of finite dimensional auxiliary Hilbert spaces, with the spaces of vectors taken **after** amplification. Write $T_L=M_L^*$. Numerical maps between auxiliary spaces act on the indicated factors. The kernel is carried into the corresponding kernel by any uniformly bounded moving $T_L$ in the auxiliary variables. This follows from multiplication in separate tensor factors. Write

$$
k_a(t)=\sqrt{1-|a|^2}/(1-\bar a t),\qquad
    \beta_a(t)=(t-a)/(1-\bar a t).
$$

Assume the following for some $0\le b<1$ and **every fixed** $D<\infty$. For any moving orthogonal sum $E'=\bigoplus_c E'_c$ and lists $A_c$ of at most $D$ disk points, the ambient orthogonal projection onto the ultraproduct of

$$
\bigoplus_c \operatorname{span}\{k_a:a\in A_c\}
                              \otimes W\otimes E'_c
$$

 has restriction to $K(E')$ of norm at most $b$. The number of groups may grow.

For example take regular bidisk tests with $z$ pure, $C$ the Wold multiplier of the row $F$ of length $m$, $\delta\le|F|\le1$ on the closed bidisk, and $s=S_z(m,\delta)\ge1$. Then

<a id="equation-one-projection-bound-for-many-changing-bases-statement"></a>

$$
b=(1-s^{-2})^{1/2}
\tag{37.2.1}
$$

 works. Indeed apply [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with $P=1,\ Q_c=\prod_{a\in A_c}\beta_a(z)$, separately to each group. For fixed $D$ and any $\epsilon>0$ the budgets are bounded independently of all choices. Hence for $x\in K(E')$,

$$
\|x\|\le(s+\epsilon)\|(\bigoplus_c T_{Q_c})x\|.
$$

 Empty groups use $G=0,H=1$. The adjoints are coisometries and their kernels contain the spaces in [Proposition 37.2.1(i)](#part-one-projection-bound-for-many-changing-statement). Take $\epsilon\downarrow0$. The same proof works with $w$ as the shift.

Define $\mathcal V(E)$ as the closed linear span in the ambient ultraproduct of

<a id="equation-one-projection-bound-for-many-changing-bases-statement-2"></a>

$$
v=(I\otimes U)\sum_i k_{a_i}\otimes w_i\otimes e_i ,
     \qquad \sum_i\|w_i\|^2\le1,\quad \|U\|\le1 ,
\tag{37.2.2}
$$

 with arbitrary finite moving lists, $e_i$ orthonormal, $U$ numerical into $E$. Fixed finite linear combinations are of the same form allowing a fixed bound on the coefficient norm, by concatenating the lists and rescaling. We prove

<a id="equation-one-projection-bound-for-many-changing-bases-statement-3"></a>

$$
\boxed{\ \|P_{\mathcal V(E)}|_{K(E)}\|\le b.\ }
\tag{37.2.3}
$$

 In particular we can take the span over **all** choices of bases before computing the angle. Applying [Proposition 37.2.1(i)](#part-one-projection-bound-for-many-changing-statement) separately to different presentations of the inputs would not give [(37.2.3)](#equation-one-projection-bound-for-many-changing-bases-statement-3).

<a id="part-one-projection-bound-for-many-changing-grouping-disk-points"></a>

#### (ii) Grouping disk points

We give the details for generators [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2) since homogeneity and closure then suffice. All errors below can be made arbitrarily small uniformly before the ultraproduct. Fix a desired error and first move each $a_i$ to a grid so that $\|k_{a_i}-k_{a'_i}\|$ is at most this error. In the depth strip $2^{-l-1}<1-|a|\le2^{-l}$, $l\ge0$, use a bounded number of radial subdivisions and angular mesh comparable to a sufficiently small fixed multiple of $2^{-l}$. This works by the kernel inner product formula, or the derivative bound $C/(1-|a|)$ on the normalized kernel. The error in [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2) is bounded by the same number by orthogonality before $U$. Merge identical points to write

<a id="equation-one-projection-bound-for-many-changing-bases-grouping-disk-points"></a>

$$
v=\sum_i k_{a_i}\otimes (I_W\otimes U_i)v_i,\qquad
     v_i\in W\otimes E_i,\quad
     \sum_i\|v_i\|^2\le1,\quad \sum_i U_i U_i^*\le I_E.
\tag{37.2.4}
$$

 There are at most $A$ distinct points in any arc of length $2^{-l}$ in strip $l$, for $A$ depending only on the grid.

Given $\eta>0$, after discarding points of total $\sum\|v_i\|^2$ at most $\eta^2$, partition the remainder into clusters of bounded cardinality $D$ so that

<a id="equation-one-projection-bound-for-many-changing-bases-grouping-disk-points-2"></a>

$$
\sup_j\sum_{\substack{i:\ l_i\le l_j\\c(i)\ne c(j)}}
                    |\langle k_{a_i},k_{a_j}\rangle|^2\le\eta^4.
\tag{37.2.5}
$$

 The cardinality bound may depend on $\eta,A$. To verify this, for $l_i=l\le l_j$ the summand is bounded by

$$
C 2^{l-l_j}(1+2^l\operatorname{dist}(\theta_i,\theta_j))^{-2},
$$

 where angles use circle distance. Summing first within strips shows that gaps at least $L$ cost $O(A2^{-L})$, and within smaller gaps angular distances greater than $M2^{-l}$ cost $O(A/M)$. Choose $L,M$ sufficiently large. Delete $L$ consecutive strips per period $H\gg L/\eta^2$, with a uniformly random shift on the integers. In each remaining run starting at $l_0$, partition the circle into equal arcs of length comparable to $B2^{-l_0}$ with random rotation, or use the entire circle if that length reaches one. Delete points within $M2^{-l_0}$ of any partition endpoint, using no endpoints in the entire-circle case. Take $B\gg M/\eta^2$. The expected discarded weight is at most $\eta^2$. Use a good choice and take one cluster per remaining arc and run. Its cardinality is bounded by $C A(1+B)2^H$. The deleted part has norm at most $\eta$ by [(37.2.4)](#equation-one-projection-bound-for-many-changing-bases-grouping-disk-points). This proves the claim, including the case of a truncated first run.

<a id="part-one-projection-bound-for-many-changing-contractive-analytic-separation-of-the-clusters"></a>

#### (iii) Contractive analytic separation of the clusters

Write $D_0=\bigoplus_i E_i$ on the retained list, with isometric embeddings $J_i:E_i\to D_0$. Put $E'=\bigoplus_c E$, with embeddings $I_c:E\to E'$. Consider the assignment

<a id="equation-one-projection-bound-for-many-changing-bases-contractive-analytic-separation-of-the-clusters"></a>

$$
k_{a_i}\otimes(U_i u\oplus 2\eta J_i u)
          \longmapsto k_{a_i}\otimes I_{c(i)}U_i u ,
                        \qquad u\in E_i.
\tag{37.2.6}
$$

 The difference of the two squared norms on a sum is $4\eta^2\sum_i\|u_i\|^2$ plus the off-cluster part of the input Gram form. Its absolute off-cluster contribution is at most $2\eta^2\sum_i\|u_i\|^2$. Indeed orient each pair with $l_i\le l_j$, breaking ties in a fixed order. Cauchy–Schwarz bounds the sum of the absolute cross terms before doubling by

$$
\left(\sum_{i,j}\|U_j^* U_i u_i\|^2\right)^{1/2}
  \left(\sum_j\|u_j\|^2
      \sum_{\substack{i:\ l_i\le l_j\\c(i)\ne c(j)}}
                   |\langle k_{a_i},k_{a_j}\rangle|^2\right)^{1/2}.
$$

 The first factor is at most $(\sum\|u_i\|^2)^{1/2}$ by [(37.2.4)](#equation-one-projection-bound-for-many-changing-bases-grouping-disk-points).

Consequently [(37.2.6)](#equation-one-projection-bound-for-many-changing-bases-contractive-analytic-separation-of-the-clusters) is the action of $S=T_L$ for a disk analytic contraction $L:E'\to E\oplus D_0$. Here is a proof of that interpolation step. Denote the input and output coefficient maps in [(37.2.6)](#equation-one-projection-bound-for-many-changing-bases-contractive-analytic-separation-of-the-clusters) by $P_i,Q_i$. Positivity just proved gives maps $R_i$ into a common space such that

$$
P_i^*P_j-Q_i^*Q_j=(1-a_i\bar a_j) R_i^* R_j ,
$$

 by dividing out the kernel normalizations. The isometry sending $(P_i u,\bar a_i R_i u)$ to $(Q_i u,R_i u)$ extends by zero on the orthogonal complement to a contraction with blocks $A,B,C_1,D_1$. Then

$$
L(t)^*=A+\bar t B(I-\bar t D_1)^{-1}C_1 .
$$

 The formula gives $L(a_i)^*P_i=Q_i$. Applying the block contraction to $(v,\bar t(I-\bar t D_1)^{-1}C_1v)$ proves contractivity. These are finite spaces at each test. Bounded analytic auxiliary multipliers suffice even without boundary continuity.

<a id="part-one-projection-bound-for-many-changing-taking-the-projection"></a>

#### (iv) Taking the projection

Use $S$ tensored by $I_W$ and the inclusion of the original auxiliary space into the first summand. For the retained sum $v$, $S(v,0)$ is within $2\eta$ of the prescribed output $v'$ from [(37.2.6)](#equation-one-projection-bound-for-many-changing-bases-contractive-analytic-separation-of-the-clusters), by the orthogonality of the $J_i$ and [(37.2.4)](#equation-one-projection-bound-for-many-changing-bases-grouping-disk-points). The difference between $\|v'\|^2$ and $\|v\|^2$ is at most $2\eta^2$, by the same off-cluster bound, now tensored with $I_W$. In particular

$$
\|(I-S^*S)^{1/2}(v,0)\|\le C\sqrt\eta .
$$

 For any unit $x\in K(E)$, $S(x,0)\in K(E')$. Taking ultralimits with the grid and $\eta$ fixed, the output $v'$ belongs to the range in [Proposition 37.2.1(i)](#part-one-projection-bound-for-many-changing-statement). Hence

$$
|\langle x,v\rangle|
       \le |\langle S(x,0),v'\rangle|+C\sqrt\eta
       \le b\|v\|+C'\sqrt\eta .
$$

 Let the deletion parameter and the original grid error tend to zero. The constants implicit in $D$ have no cost after the ultralimit. This proves [(37.2.3)](#equation-one-projection-bound-for-many-changing-bases-statement-3).

<a id="part-one-projection-bound-for-many-changing-invariant-spaces-for-changing-bases"></a>

#### (v) Invariant spaces for changing bases

For a single unamplified copy finite spans suffice directly in [Proposition 37.2.1(i)](#part-one-projection-bound-for-many-changing-statement). The difficulty addressed here is that in many copies a unitary change of basis can mix distant centers and arbitrarily many different scales. The angular and strip deletions used a total mass bound before the numerical contraction. They would not work for an arbitrary unbounded synthesis cost. No improved scalar value of $s$ follows. The issue is whether $\mathcal V$ reduces all the elementary diagonal Blaschke factors in moving bases. That would give one bound independent of word length even for noncommuting products.

<a id="proposition-matrix-blaschke-products-with-a-single-residual-constant"></a>

### Proposition 37.2.2. Matrix Blaschke products with a single residual constant

Use the setting and notation of [Proposition 37.2.1](#proposition-one-projection-bound-for-many-changing-bases) throughout. We prove that the subspace $\mathcal V(E)$ reduces arbitrary moving diagonal disk automorphisms, allowing arbitrary changing numerical bases. This gives a product bound independent of the length in the order of limits below.

<a id="part-matrix-blaschke-products-with-a-single-consequence-for-singular-spaces"></a>

#### (i) Consequence for singular spaces

Take fixed finite $k$ and at each test let $B$ be a word of $k$ diagonal matrices $\operatorname{diag}(\beta_{b_j})$ in the shift variable interspersed with arbitrary constant unitaries on $E$. Dimensions and points can vary without bound. Under [Proposition 37.2.1(i)](#part-one-projection-bound-for-many-changing-statement),

<a id="equation-matrix-blaschke-products-with-a-single-residual-consequence-for-singular-spaces"></a>

$$
\|T_B x\|\ge (1-b^2)^{1/2}\|x\|,\qquad x\in K(E).
\tag{37.2.7}
$$

 Indeed $\mathcal V(E)$ reduces the numerical unitaries by definition. For each diagonal factor the kernel of its adjoint is contained in $\mathcal V(E)$, and multiplication is isometric. Once reduction is proved, it follows that each factor acts unitarily on $\mathcal V(E)^\perp$. Thus [(37.2.7)](#equation-matrix-blaschke-products-with-a-single-residual-consequence-for-singular-spaces) follows from [(37.2.3)](#equation-one-projection-bound-for-many-changing-bases-statement-3).

For [(37.2.1)](#equation-one-projection-bound-for-many-changing-bases-statement) the lower bound is $1/s$, even when $s>1$. In that case the restriction on $K(E)$ is onto as well. For a single diagonal factor, use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with $P=1$, separately in each coordinate, to obtain a uniformly bounded diagonal multiplier of algebra entries $H$ with $T_H T_B=I$ on $K(E)$. The adjoints commute for this factor and $T_H$ preserves the singular space by commutation with the constraint. Hence each factor is invertible on the singular space, and

<a id="equation-matrix-blaschke-products-with-a-single-residual-consequence-for-singular-spaces-2"></a>

$$
\boxed{\ \|(T_B|_{K(E)})^{-1}\|\le s.\ }
\tag{37.2.8}
$$

 For the proof of reduction we use two estimates, one on matrices and one on the disk.

<a id="part-matrix-blaschke-products-with-a-single-a-matrix-estimate"></a>

#### (ii) A matrix estimate

Use Schatten norms $\|\cdot\|_{S_p}$ and entrywise multiplication $\odot$. Suppose $m_{ji}$ acts as a Schur multiplier of norm at most $A\ge1$ on $S_{4/3}$, also true for its conjugate. For every numerical contraction $U$ and $0<\eta<1$ there is a numerical matrix $R$ such that

<a id="equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate"></a>

$$
\|R\|\le C A^4\eta^{-3},\qquad
  \max_i\|(m\odot U-R)e_i\|_2\le\eta .
\tag{37.2.9}
$$

 To see this, let $X$ be any test matrix. Group its nonzero columns by length in $[a,2a)$, with $a=2^h$, projection $E_h$, count $n_h$. Group its positive singular values in $[\lambda,2\lambda)$, $\lambda=2^g$, left projection $P_g$, rank $r_g$. The block $Y=P_g X E_h$ has rank at most $r_g$ and $\|Y\|_{S_2}\le2\sqrt{n_h}\min(a,\lambda)$. After Schur multiplication its rank is at most $n_h$. Therefore

$$
\begin{aligned}
 \|m\odot Y\|_{S_1}
 &\le n_h^{1/4} A r_g^{1/4}\|Y\|_{S_2}\\
 &\le 2A(n_h a)^{3/4}(r_g\lambda)^{1/4}
               (a/\lambda)^{1/4}\min(1,\lambda/a).
\end{aligned}
$$

 For each $h-g$ sum by Hölder, then sum the geometric factors over all differences. This gives

$$
\|m\odot X\|_{S_1}\le C A
    \left(\sum_i\|Xe_i\|\right)^{3/4}\|X\|_{S_1}^{1/4}
  \le \eta\sum_i\|Xe_i\|+ C' A^4\eta^{-3}\|X\|_{S_1}.
$$

 Apply the estimate with the conjugate mask to the trace pairing with $U$. Separation from the sum of the two norm balls in [(37.2.9)](#equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate) proves [(37.2.9)](#equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate).

We use this for masks of the form

<a id="equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate-2"></a>

$$
m_{ji}=\int_{\mathbb T} g_j(t)\,d\mu_i(t),
\tag{37.2.10}
$$

 where $\|\mu_i\|_{\rm TV}\le1$ and $\|g_j\|_\infty+\operatorname{Var}(g_j)\le A_0$ on the circle. The multiplier bound is $C A_0$ independently of both index sets, with repetitions allowed. First take point evaluations in the columns. With angles cut at zero, a continuous function of bounded variation is its initial constant plus the integral of threshold indicators against its derivative measure. Independent choices of thresholds in the rows express the mask as an average of masks of nested column supports, with bounded row multipliers. A mask of nested column supports is bounded by $\sqrt2$ on $S_4$. In fact if $Y$ is $X$ so masked, each entry of $Y^*Y$ equals the corresponding entry of $Y^*X$ or $X^*Y$ according to the smaller support. Thus

$$
\|Y\|_{S_4}^4\le2\|Y^*X\|_{S_2}^2
                    \le2\|Y\|_{S_4}^2\|X\|_{S_4}^2 .
$$

 Duality gives $S_{4/3}$. Independent point choices and phases in the columns give [(37.2.10)](#equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate-2) for complex measures. Continuous $g_j$ suffice here.

<a id="part-matrix-blaschke-products-with-a-single-smooth-frequency-bands"></a>

#### (iii) Smooth frequency bands

Here are details of a Parseval frame $(f_h)$ for disk Hardy space. Include $1$ as a separate low label. For $d=1,2,4,\ldots$, take real smooth $\chi$ compactly supported in $(1/2,2)$ with $\sum_d \chi(n/d)^2=1$ at positive integers $n$. For example normalize a smooth bump positive on $[2^{-1/2},2^{1/2}]$ by the square root of its full dyadic sum of squares. For $0\le j<8d$ put

$$
f_{d,j}(t)=(8d)^{-1/2}\sum_n\chi(n/d)e^{-in\theta_j}t^n ,
            \qquad\theta_j=2\pi j/(8d).
$$

 Finite Fourier orthogonality gives the Parseval assertion, in particular the synthesis map is a contraction. Write $h=(d,j)$. For $r=1$ and $r=e^{1/d}$,

<a id="equation-matrix-blaschke-products-with-a-single-residual-smooth-frequency-bands"></a>

$$
|f_h(r e^{i\theta})|\le C_N\sqrt d
           (1+d\operatorname{dist}(\theta,\theta_j))^{-N}.
\tag{37.2.11}
$$

 This follows by $N$ finite differences of the coefficients, whose absolute sum after differencing is $O_N(d^{1/2-N})$.

In [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2) the closed span is unchanged on replacing kernels by these frame vectors. For one direction, with $u=1-|a|$, the absolute frame coefficient of $k_a$ has bound

$$
C_N\sqrt{du}\,e^{-cdu}
         (1+d\operatorname{dist}(\arg a,\theta_j))^{-N}.
$$

 For $|a|\ge1/2$ this follows as in [(37.2.11)](#equation-matrix-blaschke-products-with-a-single-residual-smooth-frequency-bands), absorbing powers of $1+du$ in the exponential. For $|a|<1/2$ use geometric decay on the band to absorb the angular factor. Thus the sum of absolute coefficients over all bands and angles is uniformly bounded. Conversely with $r=e^{-1/d}$,

$$
f_h(t)=\int f_h(e^{i\theta}/r)
                k_{r e^{i\theta}}(t)\,\frac{dm_1(\theta)}{\sqrt{1-r^2}},
$$

 where $m_1$ is Haar probability. The coefficient measure has uniformly bounded variation by [(37.2.11)](#equation-matrix-blaschke-products-with-a-single-residual-smooth-frequency-bands). Approximate by finite sums in Hardy norm with the same bound up to an arbitrarily small addition. The low label is $k_0$. For clarity, a replacement $\sum_l c_{il}g_{il}$ with $\sum_l |c_{il}|\le C$ in each input slot is permitted in [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2). Use separate slots $(i,l)$, putting $\sqrt{|c_{il}|}$ on the vectors and the other square root and phase on the numerical map back to slot $i$. Both bounds grow by at most $\sqrt C$. Approximation errors are measured before $U$, in squared sum.

<a id="part-matrix-blaschke-products-with-a-single-matrices-of-the-elementary-disk-actions"></a>

#### (iv) Matrices of the elementary disk actions

Let $A_b=M_{\beta_b}$ or $M_{\beta_b}^*$. In the Parseval frame its analysis times operator times synthesis matrix is

$$
m_b(h',h)=f_{h'}^* A_b f_h .
$$

 Uniformly in $b$, this matrix is approximable in operator norm to any positive accuracy by keeping a fixed set of pairs $(h',h)$ with bounded incidence at both ends. We verify the two tails separately.

- For frequency bands of scales $d,d'$ differing by a factor at least eight, put $D=\max(d,d')$, $d_*=\min(d,d')$. The monomial entries between them are bounded by $C/D$, since nonconstant coefficients of $\beta_b$ have moduli $(1-|b|^2)|b|^{n-1}$ at degree $n$ and here $n\ge D/4$. Zero entries cause no problem. The block norm is at most $C\sqrt{d_*/D}$ by Hilbert–Schmidt, also after frame analysis and synthesis on those bands. Include the constant as an extra scale-one band. Sum over the large scale offsets, taking a supremum at each offset.

- For a fixed remaining scale offset, [(37.2.11)](#equation-matrix-blaschke-products-with-a-single-residual-smooth-frequency-bands) on the circle and $|\beta_b|=1$ bound entries by $C_N(1+d_*\operatorname{dist}(\theta_j,\theta_{j'}))^{-N}$, with constants allowed to depend on the offset. The bound follows by splitting the circle according to which center is farther. For the adjoint interchange the labels. The tails of row and column sums tend uniformly to zero on deleting pairs at bounded angular distance in these units and estimating the rest. Low-label pairs at the retained offsets are finite in number. This proves the assertion by the Schur test.

The retained pairs are a bounded union of partial matchings, by greedy coloring of a graph of bounded degree. For one matching write $h'=\pi(h)$. The entries $m_{b_j}(\pi(h),h)$, with the row $j$ now an auxiliary coordinate, are of the form [(37.2.10)](#equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate-2), using $\beta_{b_j}$ or its conjugate and densities $\bar f_{\pi(h)}f_h$. The variation is $2\pi$, and the total variations of the column measures are at most one.

<a id="part-matrix-blaschke-products-with-a-single-reduction"></a>

#### (v) Reduction

Use a stack [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2) with frame vectors $f_{h(i)}$. Within each group of identical labels, a unitary change on the input slots absorbed into $U$ makes the vectors $w_i$ orthogonal within that group, by diagonalizing their Gram matrix. Apply the diagonal action $A_{b_j}$ on output coordinate $j$. The input is the synthesis of the frame coefficients obtained by putting $U_{ji}w_i$ at $(j,h(i))$ and summing repetitions. Their squared norm sum is at most one. The finite-incidence replacement of [Proposition 37.2.2(iv)](#part-matrix-blaschke-products-with-a-single-matrices-of-the-elementary-disk-actions), used separately for each $j$, makes arbitrarily small error in the output by contractive synthesis and uniformity.

On each matching restrict to the participating input labels. The output is the synthesis at labels $\pi(h(i))$ with numerical matrix

$$
m_{b_j}(\pi(h(i)),h(i))\,U_{ji}.
$$

 Replace that matrix by $R$ of [(37.2.9)](#equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate). The error before synthesis has squared norm at most

$$
\sum_i\|w_i\|^2\|((m\odot U)-R)e_i\|^2\le\eta^2
$$

 because the matching is injective and equal-label vectors are orthogonal. The new output is in $\mathcal V(E)$ in the ultraproduct, with a bound allowed to depend on $\eta$. There are a fixed finite number of matchings at each chosen accuracy. Let $\eta$ tend to zero first, then improve the incidence approximation. This proves invariance for both actions, hence reduction and [(37.2.7)](#equation-matrix-blaschke-products-with-a-single-residual-consequence-for-singular-spaces)–[(37.2.8)](#equation-matrix-blaschke-products-with-a-single-residual-consequence-for-singular-spaces-2).

<a id="part-matrix-blaschke-products-with-a-single-scope"></a>

#### (vi) Scope

The proof gives the same subspace for any fixed number of factors. It does not place a moving word of unbounded length in the conclusion. For example if $x$ is a unit singular vector with most of its Hardy coefficients below a moving $N$, $T_{z^N}x$ can be arbitrarily small. The constraint for this approach is to extract an estimate at fixed accuracy before choosing a growing word, or to use the common reducing subspace to obtain one similarity for a larger class of operators. No conclusion on $s=1$, strictness, or the full problem follows just by allowing every fixed word.

<a id="proposition-a-fourth-power-test-for-the-amplified-orthogonal-complement"></a>

### Proposition 37.2.3. A fourth-power test for the amplified orthogonal complement

The common subspace of [Proposition 37.2.1](#proposition-one-projection-bound-for-many-changing-bases)–[Proposition 37.2.2](#proposition-matrix-blaschke-products-with-a-single-residual-constant) admits a singular-value test. We use it to pass through multipliers in the other coordinate. This is a one-sided conclusion. An arbitrary matrix contraction in the other variable need not satisfy the Schatten bounds used below.

<a id="part-a-fourth-power-test-for-the-the-assertion"></a>

#### (i) The assertion

Let $\mathcal H$ carry a pure shift $Z$, represented as multiplication by $t$ on $H^2(W)$. An isometry $V$ commutes with $Z$, with no double commutation hypothesis. Work in the ultraproduct of such tests with moving finite auxiliary space $E$. Use $\mathcal V_Z(E)$ of [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2) and

$$
\mathcal D_Z(E)=\mathcal V_Z(E)^\perp.
$$

 For any moving list of disk points indexed by an orthonormal basis of $E$, we have

<a id="equation-a-fourth-power-test-for-the-amplified-the-assertion"></a>

$$
\boxed{\quad \operatorname{diag}(\beta_{b_j}(V))
                   \,\mathcal D_Z(E)\subset\mathcal D_Z(E).\quad}
\tag{37.2.12}
$$

 This applies to $Z=M_z,V=M_w$ and the reverse on the analytic closures of regular measures. Only the forward action is asserted in [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion).

Identify vectors of $\mathcal H\otimes E$ with Hilbert–Schmidt matrices $X:\bar E\to\mathcal H$ with columns the components. Write $X_g=X P_g$ with $P_g$ the right singular projection of $X$ for $[\lambda_g,2\lambda_g)$, $\lambda_g=2^g$, and $r_g=\operatorname{rank}P_g$. For $f\in H^2$ put $X[f]=(f^*\otimes I_W)X$. Use the frame $f_h$ in [Proposition 37.2.2(iii)](#part-matrix-blaschke-products-with-a-single-smooth-frequency-bands). For bounded sequences in Hilbert norm the test is

<a id="equation-a-fourth-power-test-for-the-amplified-the-assertion-2"></a>

$$
X\in\mathcal D_Z(E)
 \quad\Longleftrightarrow\quad
          \sum_g\lambda_g^{-2}\sum_h
                    \|X_g[f_h]\|_{S_4}^4=o(1).
\tag{37.2.13}
$$

 Smallness here and below is along the ultrafilter. The condition is independent of representative, as will follow from the equivalence.

<a id="part-a-fourth-power-test-for-the-necessity-and-a-synthesis-test"></a>

#### (ii) Necessity and a synthesis test

The supremum of the absolute pairing with one frame version of [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2), with both bounds one, has square

<a id="equation-a-fourth-power-test-for-the-amplified-necessity-and-a-synthesis-test"></a>

$$
\sup_{\substack{L_h\ge0\\\sum_h L_h\le I}}
                       \sum_h\operatorname{tr}(X[f_h]^*X[f_h]L_h).
\tag{37.2.14}
$$

 Indeed group the repeated labels. Their numerical coefficient maps have products with their adjoints summing to at most identity (on the conjugate space take conjugates). For fixed such maps maximize in the coefficient vectors by Hilbert duality. Conversely use square roots. Finite label sets suffice by approximation. This supremum tends to zero exactly on $\mathcal D_Z(E)$, by the frame equivalence of [Proposition 37.2.2](#proposition-matrix-blaschke-products-with-a-single-residual-constant) and the freedom to select a near extremizer in each test. Take

$$
L_h=\sum_g(4\lambda_g^2)^{-1}
                               X_g[f_h]^*X_g[f_h].
$$

 The right projections are disjoint and the frame is Parseval, so $\sum_h L_h\le I$. The value in [(37.2.14)](#equation-a-fourth-power-test-for-the-amplified-necessity-and-a-synthesis-test) is one fourth of the sum in [(37.2.13)](#equation-a-fourth-power-test-for-the-amplified-the-assertion-2). This proves necessity.

For sufficiency we prove a more flexible fact. Let $Y=\sum_g Y_g$ in the same space, with finitely many terms per test, and suppose for $p=4,4/3$

<a id="equation-a-fourth-power-test-for-the-amplified-necessity-and-a-synthesis-test-2"></a>

$$
\sum_g r_g\lambda_g^2=O(1),\qquad
   \|Y_g\|_{S_p}\le C r_g^{1/p}\lambda_g,\qquad
   \sum_g\lambda_g^{-2}\sum_h\|Y_g[f_h]\|_{S_4}^4=o(1).
\tag{37.2.15}
$$

 Assume $Y$ bounded in Hilbert norm. Then $Y\in\mathcal D_Z(E)$. For a frame stack with both bounds one, first arrange orthogonality of coefficient vectors with the same label as in [Proposition 37.2.2(v)](#part-matrix-blaschke-products-with-a-single-reduction). Group those vectors by length in $[a,2a)$, $a=2^l$, count $n_l$. The corresponding stack $B_l$ has rank at most $n_l$, operator norm at most $2a$ as a matrix. Indeed before frame synthesis the distinct labels are orthogonal and repetitions use orthogonal vectors. Thus

$$
|\operatorname{tr}(B_l^*Y_g)|\le
       C\lambda_g a\min(r_g^{3/4} n_l^{1/4},r_g^{1/4}n_l^{3/4}).
$$

 The two bounds in that order are

$$
C(r_g\lambda_g^2)^{3/4}(n_l a^2)^{1/4}(a/\lambda_g)^{1/2},
 \qquad C(r_g\lambda_g^2)^{1/4}(n_l a^2)^{3/4}(\lambda_g/a)^{1/2}.
$$

 Use the second for $l>g$, the first for $l\le g$. By Hölder on each offset the large offsets cost a geometric tail uniformly. On a fixed offset, pair before frame synthesis. At label $h$ the corresponding part of $B_l$ before synthesis has $S_{4/3}$ norm at most $2a\, n_{lh}^{3/4}$, where $n_{lh}$ is its count. Thus

$$
|\operatorname{tr}(B_l^*Y_g)|\le
     2\Big(\lambda_g^{-2}\sum_h\|Y_g[f_h]\|_{S_4}^4\Big)^{1/4}
             (n_l a^2)^{3/4}(\lambda_g/a)^{1/2}.
$$

 Sum on this fixed offset and use [(37.2.15)](#equation-a-fourth-power-test-for-the-amplified-necessity-and-a-synthesis-test-2), then let the offset cutoff grow. This proves the synthesis test and also sufficiency in [(37.2.13)](#equation-a-fourth-power-test-for-the-amplified-the-assertion-2) on taking $Y_g=X_g$.

<a id="part-a-fourth-power-test-for-the-replacing-the-fourth-power-frame-test-by-point-evaluations"></a>

#### (iii) Replacing the fourth-power frame test by point evaluations

Use the measure $\Lambda$ with one atom of mass one at zero plus the circular measures $d\,dm_1$ at radii $e^{-1/d}$ for dyadic $d\ge1$. Then for any finite-column $X$

<a id="equation-a-fourth-power-test-for-the-amplified-replacing-the-fourth-power-frame-test"></a>

$$
\sum_h\|X[f_h]\|_{S_4}^4
                 \asymp\int\|X[k_a]\|_{S_4}^4\,d\Lambda(a).
\tag{37.2.16}
$$

 In one direction use the frame synthesis expansion of $k_a$. Between a frame scale $d$ and evaluation scale $D$, its coefficient bound from [Proposition 37.2.2](#proposition-matrix-blaschke-products-with-a-single-residual-constant) is

$$
C_N\sqrt{d/D}\,e^{-c d/D}
                (1+d\operatorname{dist}(\theta,\theta_j))^{-N}.
$$

 The absolute row sum is at most $C\sqrt{d/D}e^{-cd/D}$. The absolute column integral is at most $C\sqrt{D/d}e^{-cd/D}$. The fourth-norm bound is the row bound to the power $3/4$ times the column bound to $1/4$, by weighted Hölder. This gives $C(d/D)^{1/4} e^{-cd/D}$, summable in the offset. For the constant label the coefficient is $O(D^{-1/2})$, with fourth norm $O(D^{-1/4})$ there. Evaluation at zero is just the constant. For the reverse direction use the integral representation of each $f_{d,j}$ in [Proposition 37.2.2(iii)](#part-matrix-blaschke-products-with-a-single-smooth-frequency-bands) at the same scale. With respect to $d\,dm_1$ the absolute kernel is bounded by $C_N(1+d\operatorname{dist}(\theta,\theta_j))^{-N}$ by [(37.2.11)](#equation-matrix-blaschke-products-with-a-single-residual-smooth-frequency-bands). Both sums or integrals are bounded, proving the reverse. These estimates work with any norm in the integrands.

<a id="part-a-fourth-power-test-for-the-passing-through-the-other-isometry"></a>

#### (iv) Passing through the other isometry

For a contraction $L$ on a Hilbert space the columnwise transformation $x_j\mapsto\beta_{b_j}(L)x_j$ is uniformly bounded in $S_4$ and $S_{4/3}$, for arbitrary finite lists. Indeed dilate $L$ to a unitary for nonnegative powers. For completeness the isometry on the space enlarged by infinitely many copies of the defect space sends $(x,d_1,d_2,\dots)$ to $(Lx,(I-L^*L)^{1/2}x,d_1,\dots)$, with the evident defect-space interpretation. Add negative copies of the isometry's wandering space to get a unitary. Polynomial approximation gives the compression for the disk functions. In a spectral representation of the unitary the transformation is multiplication of column $j$ by $\beta_{b_j}(t)$. Approximate by common finite spectral partitions for the finite list. This is a transposed evaluation mask as in [(37.2.10)](#equation-matrix-blaschke-products-with-a-single-residual-a-matrix-estimate-2), with row repetitions inside each spectral subspace after choosing bases. Transposition and duality give the two required bounds. Compression and the original isometric inclusion cost one.

In the shift representation $V$ is an analytic multiplier with contractive symbol $L(a)$, by commutation with $Z$ and restriction of $V^*$ to each kernel eigenspace. For each $X_g$ form $Y_g$ by the columnwise action in [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion). The global Schatten estimates in [(37.2.15)](#equation-a-fourth-power-test-for-the-amplified-necessity-and-a-synthesis-test-2) follow from the preceding paragraph. Moreover the normalized evaluations of $Y_g$ are obtained from $X_g[k_a]$ by the same action for $L(a)$. Hence [(37.2.16)](#equation-a-fourth-power-test-for-the-amplified-replacing-the-fourth-power-frame-test) and [(37.2.13)](#equation-a-fourth-power-test-for-the-amplified-the-assertion-2) give the last estimate of [(37.2.15)](#equation-a-fourth-power-test-for-the-amplified-necessity-and-a-synthesis-test-2). The total is bounded because the original diagonal action is isometric. The synthesis test proves [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion).

<a id="part-a-fourth-power-test-for-the-what-this-gives-on-the-singular-space"></a>

#### (v) What this gives on the singular space

Write $D_Z=P_{\mathcal D_Z(E)}$. Then $D_Z T=D_Z T D_Z$ for adjoints $T$ of the factors of [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion) and of [Proposition 37.2.2](#proposition-matrix-blaschke-products-with-a-single-residual-constant), including numerical unitaries. For the bidisk singular spaces put the equivalent norm $\|x\|_Z=\|D_Z x\|$ on $K(E)$; [(37.2.3)](#equation-one-projection-bound-for-many-changing-bases-statement-3) gives $\|x\|/s\le\|x\|_Z\le\|x\|$. In this norm every diagonal $z$-factor is unitary, and every diagonal $w$-factor is a contraction. A pure $w$-word has inverse norm at most $s^2$ here by [(37.2.8)](#equation-matrix-blaschke-products-with-a-single-residual-consequence-for-singular-spaces-2) and the two norm comparisons. In the original norm pure words in either one variable have inverse bound $s$.

For alternating words, [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion) does not give reduction by the other variable. For instance with $Z=M_t$ on ordinary Hardy space and $V=Z^N$ for $N\to\infty$, the constant belongs to $\mathcal V_Z$ and $t^N$ belongs to $\mathcal D_Z$ in the scalar ultraproduct by [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2), since $\sup_a\sqrt{1-|a|^2}|a|^N\to0$. Thus $V^*$ does not preserve $\mathcal D_Z$ in general. One can ask whether another projection, which removes the remaining defects inside $\mathcal D_Z$, still has a uniform lower bound on the image of the singular space. This question is open here.

<a id="proposition-ordered-analytic-separation-by-diagonal-disk-functions"></a>

### Proposition 37.2.4. Ordered analytic separation by diagonal disk functions

We give a second proof of the separation behind [Proposition 37.2.1](#proposition-one-projection-bound-for-many-changing-bases). This time the analytic matrix is uniformly approximable in operator norm by sums of bounded-length products of diagonal disk automorphisms and constant matrices. This guarantees compatibility with [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion) in the other variable. The proof includes the summed error estimate. Merely making the error small on individual kernels would not justify this passage.

<a id="part-ordered-analytic-separation-by-diagonal-disk-statement"></a>

#### (i) Statement

Fix an accuracy $\epsilon>0$. Use [(37.2.4)](#equation-one-projection-bound-for-many-changing-bases-grouping-disk-points) with any fixed grid constant $A$, one shift with coefficient space $W$, and any finite auxiliary spaces. The index $i$ runs over distinct points, and $U_i:E_i\to E$ have $\sum_i U_i U_i^*\le I$. With deletion of total coefficient energy at most $\epsilon^2$, we can partition the remaining labels into clusters of uniformly bounded size and find an analytic disk algebra contraction $L:E'\to E$, with $E'=\bigoplus_c E$ and copies $I_c:E\to E'$, such that for the retained sums

$$
v=\sum_i k_{a_i} U_i v_i,\qquad
  v'=\sum_i k_{a_i} I_{c(i)} U_i v_i,\qquad \sum_i\|v_i\|^2\le1 ,
$$

 where $I_W$ is implicit,

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-statement"></a>

$$
|\|v'\|^2-\|v\|^2|\le\epsilon^2,\qquad
       \|M_L^* v-v'\|+\|M_L v'-v\|\le\epsilon .
\tag{37.2.17}
$$

 The deletion can use the $v_i$. After it and the partition are fixed [(37.2.17)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-statement) works for all remaining coefficients as above. At every further tolerance $e>0$, $L$ is approximable to $e$ uniformly by sums of products of numerical matrices and diagonal disk automorphisms. The count of summands, lengths and bounds on numerical factors depend only on $\epsilon,A,e$, allowing arbitrary finite auxiliary dimensions. No interpolation assumption on the points is made.

<a id="part-ordered-analytic-separation-by-diagonal-disk-scales-clusters-and-disk-functions"></a>

#### (ii) Scales, clusters and disk functions

Take a large integer $N$, to tend to infinity at fixed $\epsilon,A$. In the deletion scheme of [Proposition 37.2.1(ii)](#part-one-projection-bound-for-many-changing-grouping-disk-points) use strip gaps $100N$ in a period $H=\lceil C_\epsilon N\rceil$, and angular gaps $2^{12N}2^{-l_0}$ in each remaining run starting at strip $l_0$. Use arcs of length comparable to $C_\epsilon 2^{12N}2^{-l_0}$ or the full circle as in that proof. Here $C_\epsilon$ is sufficiently large to make the discarded energy at most $\epsilon^2$. The weight arguments of [Proposition 37.2.1](#proposition-one-projection-bound-for-many-changing-bases) show that [(37.2.5)](#equation-one-projection-bound-for-many-changing-bases-grouping-disk-points-2) holds with right side $o_N(1)$, independently of the coefficients. The cardinality of each cluster is bounded in terms of $N,\epsilon,A$. Order clusters **finer runs first**, arbitrarily within a run. Write $c(i)$ for the cluster of $i$. Use

$$
\tau=2^{-N},\quad M=2^{2N},\quad r_i=\min(1,2^{6N}2^{-l_i}),
 \quad p_i(t)=\frac{r_i}{1-(1-r_i)e^{-i\arg a_i}t},
 \qquad d_i(t)=\tau+M(1-p_i(t)),
$$

 where $2^{-l_i-1}<1-|a_i|\le2^{-l_i}$. Use any angle at zero. Then

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-scales-clusters-and-disk-functions"></a>

$$
\Re d_i\ge\tau,\quad |d_i|\le \tau+2M,\quad |d_i(a_i)|\le2\tau,\quad
         \Re d_j(a_i)\ge M/2\quad(c(j)<c(i)).
\tag{37.2.18}
$$

 Indeed at its own point $1-p_i$ is at most $2^{-6N}$. In an earlier run the numerator $r_j$ is at most $2^{6N-100N}2^{-l_i}$. For earlier clusters in the same run the angular gap controls the denominator, since the angular gap is at least $2^{12N}2^{-l_0}$ and $r_j\le2^{6N}2^{-l_0}$. Such clusters only occur when the circle was actually split, so the radii in that case are close to one.

<a id="part-ordered-analytic-separation-by-diagonal-disk-the-analytic-contraction"></a>

#### (iii) The analytic contraction

Put $J=\bigoplus_i E_i,\ U=[U_i]:J\to E,\ Q=[I_{c(i)}U_i]:J\to E'$. Both are contractions. Write $U_c$ for the block row of a cluster. In cluster blocks let $\Delta$ be the lower triangle of $U^*U$, **including the entire block diagonal**, so

$$
\Delta+\Delta^*=U^*U+Q^*Q .
$$

 No bound on $\|\Delta\|$ is used. With $D(t)=\operatorname{diag}(d_i(t) I_{E_i})$ define

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction"></a>

$$
L(t)=U(\Delta^*+D(t))^{-1}Q^*.
\tag{37.2.19}
$$

 For $y=(\Delta+D(t)^*)^{-1}U^* x$ the identity

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction-2"></a>

$$
\|x-Uy\|^2+\|Qy\|^2+2\sum_i\Re d_i(t)\|y_i\|^2=\|x\|^2
\tag{37.2.20}
$$

 proves contractivity. The inverse in [(37.2.19)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction) has norm at most $1/\tau$ by accretivity, including on the boundary. To check the asserted approximation of $L$, take $c>0$ large enough that $\|D-cI\|_\infty/c<1$ uniformly, for example $c=2(\tau+2M)^2/\tau$ by [(37.2.18)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-scales-clusters-and-disk-functions). Expand around the numerical inverse $(\Delta^*+cI)^{-1}$, of norm at most $1/c$, by the geometric series. The scalar $p_i$ is a bounded linear combination of a constant and a disk automorphism with uniformly bounded coefficients, by multiplying out its denominator. Thus the truncations have the required form, with accuracy bounds independent of dimensions.

At $t=a_i,\ x=U_i e,\ \|e\|\le1$, earlier clusters have $\|y_{<c(i)}\|\le M^{-1/2}$ by [(37.2.18)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-scales-clusters-and-disk-functions)–[(37.2.20)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction-2), and $\|y\|\le(2\tau)^{-1/2}$. The $i$-th row of the equation gives

$$
U_i^*(x-U_{c(i)}y_{c(i)})
       =U_i^*U_{<c(i)}y_{<c(i)}+\overline{d_i(a_i)}\,y_i .
$$

 Consequently $\Re\langle x,U_{c(i)}y_{c(i)}\rangle\ge \|x\|^2-C(M^{-1/2}+\sqrt\tau)$. As $\|Qy\|\le\|x\|$, this gives

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction-3"></a>

$$
\|L(a_i)^* U_i-I_{c(i)}U_i\|\le C2^{-N/4}.
\tag{37.2.21}
$$

<a id="part-ordered-analytic-separation-by-diagonal-disk-the-sum-over-all-scales"></a>

#### (iv) The sum over all scales

At one strip the kernel synthesis inequality

$$
\left\|\sum_{l_i=l} k_{a_i} x_i\right\|^2
                                \le C_A\sum_{l_i=l}\|x_i\|^2
$$

 holds with any Hilbert coefficients. Indeed the disks of radius $2^{-l-3}$ about the points have bounded overlap depending on $A$. Use submean for the normalized evaluations, integrate over a shell of thickness $O(2^{-l})$, and use the radial Hardy norm. By [(37.2.21)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction-3) and the kernel formula for adjoints, denoting by $v_n,v'_n$ the contributions from one retained run $n$,

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales"></a>

$$
\sum_n\|M_L^* v_n-v'_n\|^2\le C_A H 2^{-N/2}.
\tag{37.2.22}
$$

 A direct sum of norms over the runs would lose their number. We give the additional estimate.

At each gap between successive runs cut the nonnegative Fourier indices at scale $J=2^l$ with $l$ at the middle of the gap rounded down. Use a fixed real smooth low cutoff $P_J$ with values $\phi(k/J)$, equal to one below $J$, zero above $2J$, between zero and one, nonincreasing. Use all intervening gaps even if some retained runs are empty. Take the differences of consecutive cutoffs, including the bottom and top end pieces, to get a nonnegative partition $\Pi_n$ indexed by runs. Only finitely many cuts are needed at each test, and $\tfrac12 I\le\sum_n\Pi_n^2\le I$ since at most two entries overlap. Use only the runs intersecting the strip range after deletion, extending the end cutoffs to cover all frequencies.

For the kernel in its own run the squared mass beyond the upper transition and below the lower one, including both transition regions, is $O(2^{-45N})$ by the geometric coefficients. Indeed low frequencies through $2J$ cost at most $C J2^{-l_i}$, and the tail above $J$ costs at most $\exp(-cJ2^{-l_i})$ when $J$ is the upper cut. Using contractivity of $U,Q$ after applying scalar cutoffs to the input slots, we have

$$
\sum_n(\|\Pi_n v-v_n\|^2+\|\Pi_n v'-v'_n\|^2)
                                                   \le C2^{-45N}.
$$

 We claim

<a id="equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales-2"></a>

$$
\sum_n\|[\Pi_n,M_L^*] f\|^2=o_N(1)\|f\|^2
\tag{37.2.23}
$$

 uniformly, with the cutoffs on the appropriate spaces. For a scalar gate,

$$
\|[P_J,M_{p_i}]\|_{S_2}^2\le C\min(Jr_i,(Jr_i)^{-1}).
$$

 In fact the sum of squares of the cutoff differences for offset $k>0$ is at most $C\min(k^2/J,J)$. Multiply by $r_i^2(1-r_i)^{2k}$ and sum. A gate with $r_i=1$ commutes. For any other gate the distance in dyadic levels of $1/r_i$ from every middle cut is at least $43N$ for large $N$. Hence the sum of these bounds over the cuts is at most $C2^{-43N}$ per gate, also for adjoints. Taking the diagonal sum gives squared commutator bounds at most $C M^2 2^{-43N}\|f\|^2$ summed over $J$ for $M_D^*$. The commutator formula for an inverse in [(37.2.19)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction) costs at most $\tau^{-4}$ in this squared estimate, because the inverse acting first on the input is common to all cuts. Numerical matrices commute with all cutoffs. Taking differences proves [(37.2.23)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales-2).

By [(37.2.22)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales)–[(37.2.23)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales-2) and the partition lower bound, $\|M_L^*v-v'\|=o_N(1)$. The off-cluster estimate in [Proposition 37.2.1(iii)](#part-one-projection-bound-for-many-changing-contractive-analytic-separation-of-the-clusters) gives the squared norm comparison in [(37.2.17)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-statement) with error $o_N(1)$. Finally expand $\|M_L v'-v\|^2$ using contractivity and the preceding pairing bound. This proves [(37.2.17)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-statement) upon choosing $N$ sufficiently large.

<a id="part-ordered-analytic-separation-by-diagonal-disk-remaining-issue"></a>

#### (v) Remaining issue

By [(37.2.12)](#equation-a-fourth-power-test-for-the-amplified-the-assertion), multiplication by each approximant preserves the orthogonal complement for the other coordinate, as does multiplication by $L$ by norm closure. The same holds for appropriately sized rectangular maps by extending with zeros and using numerical coordinate maps. This property by itself does not give a kernel model for the new compressed adjoint. The proof of [(37.2.22)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales) used actual disk kernel vectors and [(37.2.23)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-sum-over-all-scales-2) used Fourier cutoffs in the original shift. To repeat the estimate there one must justify either a replacement of these two estimates or a transfer of the model to the compression. The alternating matrix word bound remains open.

<a id="proposition-matrix-division-and-boundary-words-on-one-axis"></a>

### Proposition 37.2.5. Matrix division and boundary words on one axis

[Proposition 37.2.2](#proposition-matrix-blaschke-products-with-a-single-residual-constant) has an algebra consequence with operator norms and arbitrary growing auxiliary dimensions. Both the boundary estimate and the division cost in this argument are uniform in those dimensions. The cost can depend on word length. The residual constant does not.

<a id="part-matrix-division-and-boundary-words-on-statements"></a>

#### (i) Statements

Use $A=A(\mathbb D^2)$, a row $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, and $s=S_z(m,\delta)\ge1$. If $s<1$ ordinary uniform inversion already holds. All norms of matrix functions below are supremum operator norms, using Hilbert norms on all input and output spaces. Write $F G=\sum_i F_i G_i$, measuring $G$ as one block column. A word on the circle uses numerical contractions and diagonal matrices of disk automorphisms or their boundary conjugates. Allow rectangular numerical contractions. A bound on complexity means upper bounds on the number of words in a sum, the length of each and the norms of the numerical maps, with **no bounds** on dimensions or centers. Use one coordinate, say $z$, throughout the words.

First, let $B$ be a sum of analytic words of bounded complexity mapping a finite Hilbert space $E_1$ to $E$, with

$$
B(t)B(t)^*\ge c^2 I_E \quad(t\in\mathbb T)
$$

 for some fixed $c>0$. For each $\epsilon>0$ there is $K<\infty$ depending only on $m,\delta,c,\epsilon$ and the complexity bounds such that

<a id="equation-matrix-division-and-boundary-words-on-one-statements"></a>

$$
\boxed{\quad I_E=FG+B H,\qquad
       \|G\|_\infty\le K,\qquad
       \|H\|_\infty\le s/c+\epsilon.\quad}
\tag{37.2.24}
$$

 All entries are in the bidisk algebra. The result continues to hold for any uniformly bounded family approximable to each fixed positive accuracy by such analytic sums, with $K$ then depending on the approximation bounds. In particular [(37.2.24)](#equation-matrix-division-and-boundary-words-on-one-statements) holds with $c=1$ for every fixed number of unitary-boundary factors of the indicated form.

Here is a second version allowing signed words. Take $P$ a sum of bounded complexity on the circle with $\|P\|_\infty\le1$. Replace each conjugate automorphism by an algebra function $h_a$ with

<a id="equation-matrix-division-and-boundary-words-on-one-statements-2"></a>

$$
1-\beta_a h_a=F g_a,\qquad
          \sup_a(\|h_a\|_\infty+\|g_a\|_\infty)\le C.
\tag{37.2.25}
$$

 The functions may depend on $F$ and occurrence. A uniform choice of $C$ follows from [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) with degree one. Denote the resulting algebra matrix by $P^\natural$. Then

<a id="equation-matrix-division-and-boundary-words-on-one-statements-3"></a>

$$
\boxed{\quad P^\natural=F G+H,\qquad
             \|G\|_\infty\le K,\qquad \|H\|_\infty\le s+\epsilon.\quad}
\tag{37.2.26}
$$

 Here $K$ can also depend on $C$. If $\|P\|_\infty\le d$ for a fixed $d\ge0$, the last bound can be $sd+\epsilon$, with the same types of dependences. The case $d=0$ is included.

<a id="part-matrix-division-and-boundary-words-on-boundary-calculus-on-the-singular-space"></a>

#### (ii) Boundary calculus on the singular space

Use an analytic Hilbert module $\mathcal H$ carrying the algebra by contractive multipliers, with the $z$ coordinate acting by a pure shift and matrix multipliers bounded by their supremum norms. The particular modules used below have these properties. The singular kernel $K(E)$ in [Proposition 37.2.1](#proposition-one-projection-bound-for-many-changing-bases) is defined in the ultraproduct using $M_F^*$ with arbitrary moving auxiliary multiplicity $E$. The degree-one identities in [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays), and the proof there for fixed degree, apply without change in this module. Write $\mathcal D_Z(E)$ for the complement in [Proposition 37.2.3](#proposition-a-fourth-power-test-for-the-amplified-orthogonal-complement), and $J_E$ for the orthogonal projection onto it restricted to $K(E)$. By [Proposition 37.2.1](#proposition-one-projection-bound-for-many-changing-bases),

$$
s^{-1}\|x\|\le\|J_E x\|\le\|x\|.
$$

 All numerical maps and all elementary analytic diagonal factors reduce the indicated complements in the sense of [Proposition 37.2.2](#proposition-matrix-blaschke-products-with-a-single-residual-constant), and the latter act there by unitaries. These actions extend to signed boundary words with norm bounded by the circle norm of their sum. To check this directly embed the original shift spaces into their bilateral circle spaces $L^2(W)$, with the same auxiliary factor. For a diagonal inner multiplier the inverse on the complement is the physical inverse there, since the multiplier on the bilateral space is unitary and on the complement it is onto. The same argument works in the ultraproduct. Thus restriction of physical multiplication by the whole signed expression is valid after taking the ultraproduct.

For a diagonal factor $B_0$ the intertwining

$$
J_E T_{B_0} x = (M_{B_0}|_{\mathcal D_Z(E)})^* J_E x
$$

 uses $T=M^*$. By [(37.2.25)](#equation-matrix-division-and-boundary-words-on-one-statements-2) the same identity with the inverse actions holds for $T_{\operatorname{diag}(h_a)}$ on the left and the boundary conjugate on the right. In both product orders the defect on the left vanishes on $K(E)$ by the uniformly bounded column $g_a$ and commutation with the scalar parent. All analytic matrix adjoints here preserve the corresponding singular kernels. Numerical rectangular maps intertwine with the analogous projections by [(37.2.2)](#equation-one-projection-bound-for-many-changing-bases-statement-2). Therefore on a sum from $E_1$ to $E$,

<a id="equation-matrix-division-and-boundary-words-on-one-boundary-calculus-on-the-singular-space"></a>

$$
J_{E_1} T_{P^\natural} x=M_P^* J_E x,\qquad
               \|T_{P^\natural}x\|\le sd\|x\|.
\tag{37.2.27}
$$

 The right side of the first identity is computed in the bilateral ultraproduct. For $B$ in [(37.2.24)](#equation-matrix-division-and-boundary-words-on-one-statements) the same intertwining gives

<a id="equation-matrix-division-and-boundary-words-on-one-boundary-calculus-on-the-singular-space-2"></a>

$$
\|T_B x\|\ge(c/s)\|x\|
\tag{37.2.28}
$$

 because the boundary adjoint is bounded below by $c$. For uniform limits use the multiplier norm bound on both sides and closedness of the subspaces. These are angle estimates on a common subspace, so no factor of $s$ per letter occurs.

<a id="part-matrix-division-and-boundary-words-on-matrix-separation"></a>

#### (iii) Matrix separation

We detail the passage from the singular inequalities to the algebra bounds. Write $D$ for the left side of the sought identity, with $q$ columns and output $E$. Use $R=B$ in [(37.2.24)](#equation-matrix-division-and-boundary-words-on-one-statements), $R=I$ in [(37.2.26)](#equation-matrix-division-and-boundary-words-on-one-statements-3), and a fixed $b>0$ slightly larger than $s/c$ or $sd$, respectively. For every $\eta>0$ one has, with a uniform finite $N$,

<a id="equation-matrix-division-and-boundary-words-on-one-matrix-separation"></a>

$$
M_D M_D^*\ \le\
      N^2 M_F M_F^*+b^2 M_R M_R^*+\eta^2 I .
\tag{37.2.29}
$$

 Here $F$ acts on the $E$ output copies. We need [(37.2.29)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation) on the following modules, including arbitrary $q$. Use the closure of algebra rows of length $q$ in the norm

$$
\|u\|^2=\int\operatorname{tr}(u^*u\,d\rho)
$$

 for a positive $q\times q$ matrix measure of trace mass one with strictly positive continuous density on the torus. This norm is equivalent at each individual test to the ordinary vector Hardy norm, so $M_z$ is pure. All matrix multipliers have the required norm bounds by pointwise positive order. If [(37.2.29)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation) failed, use $N\to\infty$ and violating unit vectors. Boundedness of $D$ puts them in the singular kernel in the ultraproduct and contradicts [(37.2.27)](#equation-matrix-division-and-boundary-words-on-one-boundary-calculus-on-the-singular-space) or [(37.2.28)](#equation-matrix-division-and-boundary-words-on-one-boundary-calculus-on-the-singular-space-2), with the fixed slack $\eta^2$.

Apply [(37.2.29)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation) to factor the action on the constant identity $I_q$, which has norm one with the trace normalization. Precisely, if $P=[N M_F,\ b M_R,\ \eta I]$, then $P^*(PP^*)^{-1}M_D$ is a contraction by [(37.2.29)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation) and $PP^*\ge\eta^2 I$. Approximate the first two components by algebra matrices and use the remaining error $E_0=D-FG_0-RH_0$. We obtain

<a id="equation-matrix-division-and-boundary-words-on-one-matrix-separation-2"></a>

$$
\inf_{G_0,H_0}
       \int\operatorname{tr}\left[
      \left(G_0^*G_0/N^2+H_0^*H_0/b^2+E_0^*E_0/\eta^2\right)d\rho
                              \right]\le1.
\tag{37.2.30}
$$

 For using separation we also need singular measures. Weak approximation of measures alone would not justify passage of the infimum in [(37.2.30)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation-2). The following direct reduction suffices.

Take any positive matrix measure $\rho$ of trace mass one. Smooth it by averaging over small rotations, adding a small strictly positive constant density after renormalizing the average. In [(37.2.30)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation-2) for this new law drop the added part and choose one rotation with integral at most $1+o(1)$ for the rotated law. Rotate the trial matrices back to the original law, retaining the bound with rotated $D,F,R$ in the equation. The algebra data are fixed here. They converge uniformly to the original matrices as the rotation support shrinks. The corresponding second-norm difference of the errors tends to zero because the rotated trial matrices have bounded second norms for the original law, with constants $N,b$ fixed. This proves [(37.2.30)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation-2) for the original law without any uniform modulus of continuity across the family.

The continuous selfadjoint matrix functions majorizing the pointwise costs in [(37.2.30)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation-2) form a convex upward set by matrix convexity of $X^*X$. If disjoint from functions strictly below $(1+\alpha)I_q$, $\alpha>0$, separation supplies a positive functional, represented by a positive matrix measure with trace mass normalized to one. Entrywise scalar measure representation and testing constant positive rank-one matrices times nonnegative functions give this representation. It contradicts [(37.2.30)](#equation-matrix-division-and-boundary-words-on-one-matrix-separation-2). Thus there is an algebra choice with all three operator norms bounded by $\sqrt{1+\alpha}$ times the respective scales $N,b,\eta$. Interior bounds follow from the boundary by scalar pairings.

In [(37.2.26)](#equation-matrix-division-and-boundary-words-on-one-statements-3) absorb $E_0$ in $H_0$. In [(37.2.24)](#equation-matrix-division-and-boundary-words-on-one-statements) right multiply both trial matrices by $(I_E-E_0)^{-1}$, of norm at most $(1-\eta\sqrt{1+\alpha})^{-1}$. Take $b$ with smaller slack, then $\alpha,\eta$ sufficiently small. This proves both claims.

<a id="part-matrix-division-and-boundary-words-on-alternating-factors-and-uniformity"></a>

#### (iv) Alternating factors and uniformity

In [(37.2.24)](#equation-matrix-division-and-boundary-words-on-one-statements) a growing degree scalar Blaschke product cannot be admitted merely because it factors into elementary letters at each test. The length or the approximation bounds must be fixed before taking the singular limit. A useful class beyond straight products is furnished by uniformly convergent transfer series as in [(37.2.19)](#equation-ordered-analytic-separation-by-diagonal-disk-functions-the-analytic-contraction). In particular one can take any square inner matrix family with an expansion using bounded numerical maps, elementary diagonals and inverses of matrices $I-T$ with $\|T\|_\infty\le r<1$ uniformly, when the number of such operations is fixed. Truncate the Neumann series in order from the innermost operations. No bound independent of $r\uparrow1$ is shown for $K$.

One possibility is to admit alternating factors in the two coordinates. Neither [(37.2.27)](#equation-matrix-division-and-boundary-words-on-one-boundary-calculus-on-the-singular-space) nor [(37.2.28)](#equation-matrix-division-and-boundary-words-on-one-boundary-calculus-on-the-singular-space-2) can be applied to a signed word in both variables by using a different projection for each factor without paying a new constant at switches. An alternative test is to use the simultaneous column bound in [(37.2.24)](#equation-matrix-division-and-boundary-words-on-one-statements) for several input directions at the same one-coordinate obstruction. No conclusion about strictness at $s=1$ or exclusion of $s>1$ is made here.

<a id="section-product-compressions-and-wold-estimates"></a>

## 37.3. Product compressions and Wold estimates

A margin for the spectrum of the symbol allows comparison of two sides of a Wold decomposition without a doubling hypothesis on the law. Products of compressions and adjoints can be treated in arbitrary order, with losses in the number of scales and the word. This estimate does not justify a uniform expansion involving inverse letters.

<a id="lemma-a-two-sided-wold-comparison-and-a-shorter-triangular-bound"></a>

### Lemma 37.3.1. A two-sided Wold comparison and a shorter triangular bound

This uses the cone margin of the **symbol** in the shift model, with no doubling or Fourier assumption on the weight. It gives a bound in terms of two logarithms of the number of dyadic intervals in an adjoint estimate. It also permits nonuniformly spaced intervals. The comparison is independent of the gap of a parent. The result is an operator estimate and does not yet give division.

<a id="part-a-two-sided-wold-comparison-and-space-and-estimates"></a>

#### (i) Space and estimates

Fix $0<v\le1$, use $A,A_v,D=zw$ as in [Proposition 27.4.1(i)](mixed-splitting-and-changes-of-cone.md#part-a-quantitative-angular-margin-and-a-claims) and use any torus probability $\omega$ of strictly positive continuous density. In $L^2(\omega)$ use

$$
H=\overline{A_v},\quad H_j=D^j H\quad(j\in\mathbb Z),
       \qquad P_{[a,b)}=\operatorname{proj}_{H_a\ominus H_b}
                    \quad(a<b).
$$

 The spectrum condition on $A_v$ is $k,l\ge-v(k+l)$. The two norms using the given weight and Haar are equivalent for membership, with no use of the equivalence constants in estimates. The intersection of the $H_j$'s is zero by total degree and their union is dense since it includes all trigonometric polynomials. This is the bilateral Wold decomposition, with $D$ sending each unit interval to the next unitarily. Write $P_N=P_{[-N,N)}$ for a symmetric interval. The inner product is linear in its first argument.

Let $f\in A$ be a scalar contraction. For any integer $a\ge0$, any $g\in D^{-aN} A$ of norm at most one and $x,y\in P_N L^2(\omega)$, one has

<a id="equation-a-two-sided-wold-comparison-and-a-space-and-estimates"></a>

$$
\begin{aligned}
 &|\langle P_N f x,P_N g y\rangle
             -\langle P_N\bar g x,P_N\bar f y\rangle|\\
 &\qquad\le C\big(\|S_N f x\|\,\|y\|
                      +\|x\|\,\|S_N\bar f y\|\big),\\
 &\qquad S_N=P_{R N}-P_N,\qquad R=\lceil C_0(1+a)/v\rceil .
\end{aligned}
\tag{37.3.1}
$$

 Here $N\ge1$ is an integer and $C,C_0$ are absolute. All the vector norms are in the given second norm. In particular the second multiplier can depend on the scale even when the first one is fixed.

Put $b=1+\lceil\log_2(1/v)\rceil$, and use

$$
U_b(n)=1+\log(1+b)+\log(1+\log(1+n/b)).
$$

 For any integer cuts $1\le N_0<N_1<\cdots<N_n$, $N_{i+1}\ge2N_i$, and $h\in H$,

<a id="equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2"></a>

$$
\boxed{\quad
  \sum_{i=0}^{n-1}
   \big\|P_{[-N_{i+1},-N_i)} M_{\bar f} P_{[0,N_i)} h\big\|^2
                  \ \le\ C U_b(n)^2\|h\|^2 .\quad}
\tag{37.3.2}
$$

 In [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2) one may instead use the reflected negative intervals with both endpoints increased by one. We prove that variant below. The multipliers are on the full space prior to projection. A direct triangular truncation of a general contraction would cost $C(1+\log(1+n))$ in norm. For fixed $v$, the improvement in [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2) becomes unbounded with $n$.

For the analytic operator symbol $A_f$ of multiplication by $f$ in the $D$-model, an application is

<a id="equation-a-two-sided-wold-comparison-and-a-space-and-estimates-3"></a>

$$
\int_{|\zeta|\le 1-2^{-n}}\log(1/|\zeta|^2)
                  \|A_f'(\zeta)^* X(\zeta)\|^2\,dA_0(\zeta)
      \le C U_b(n+1)^2\|X\|_{H^2}^2 ,\qquad n\ge1 .
\tag{37.3.3}
$$

 The input $X$ is analytic in the disk with values in $H\ominus DH$, and $dA_0$ is normalized area. For polynomials of total degree at most $d$ the whole disk is allowed in [(37.3.3)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-3) with $n=\lceil\log_2(2+d)\rceil$. The adjoint on the derivative matters. For the forward derivative on analytic inputs the product rule and the ordinary disk second norm identity give a constant bound directly.

<a id="part-a-two-sided-wold-comparison-and-the-two-sided-comparison"></a>

#### (ii) The two-sided comparison

Multiplication by a trigonometric polynomial of absolute coordinate degrees at most $L$ moves Wold indices by at most $L$. Indeed both it and its conjugate send $H_j$ into $H_{j-L}$. A monomial of $A$ of total degree $q$ sends $H_j$ into $H_{j+c}$ whenever

$$
v q\ge (1+2v)c ,
$$

 since dividing the monomial by $D^c$ leaves it in $A_v$. Hence analytic tails of sufficiently high total degree shift strictly beyond any prescribed finite interval, with their conjugates shifting in the reverse direction.

For [(37.3.1)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates) truncate $D^{aN}g$ in total degree at a plateau of size $\lceil 3(a+3)N/v\rceil$, with support up to twice this size and bounded supremum norm. For instance use a difference of two Fejér means with coefficients $2,-1$ in the simultaneous rotation parameter, taking the longer mean at twice the shorter length. Divide back by $D^{aN}$, writing $g_0$ for this polynomial. Then $P_N M_{g-g_0}P_N=0$ and the same holds for the adjoint. Both $g_0,\bar g_0$ send the central interval into $P_{RN}$ for the indicated absolute $C_0$. Now use

$$
\langle f x,g_0 y\rangle
                              =\langle \bar g_0 x,\bar f y\rangle .
$$

 Restricting both products to $P_N$ has exactly the two outer errors estimated in [(37.3.1)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates). This proves the claim. The same proof works for $P_N'=P_{[1-N,N)}$ in place of $P_N$ with $S_N'=P_{RN}'-P_N'$, by enlarging $C_0$ if needed.

<a id="part-a-two-sided-wold-comparison-and-a-block-of-outputs-acting-on-earlier-inputs"></a>

#### (iii) A block of outputs acting on earlier inputs

We use [(37.3.1)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates) with $a=0,\ g=f,\ x=y$. For any increasing cuts with at least a doubling per step,

$$
\sum_j\|S_{N_j} u\|^2\le C b\|u\|^2,
$$

 by counting overlaps of the two outer intervals. Suppose a vector $x$ is supported in $[0,N_p)$. At every index $j\ge p$ put

$$
d_j(x)=\|P_{N_j} f x\|^2-\|P_{N_j}\bar f x\|^2 .
$$

 On **any** list of $L$ consecutive such indices the average of $|d_j(x)|$ is at most $C\sqrt{b/L}\|x\|^2$ by [(37.3.1)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates) and Cauchy–Schwarz. The assertion holds also with $P'$. On passing from index $j$ to a larger $k$, the first norm square gains exactly the energy in $[N_j,N_k)$, the second exactly that in $[-N_k,-N_j)$, with the stated translation for $P'$. This uses $fx\in H$ and $\bar f x\perp H_{N_p}$.

Take a block of output indices $I=[s,t)$ of length at most $L$ with $s\ge L$. Extend the cuts by further doubling if necessary. For $x$ supported in $[0,N_{s-L})$, choose the lower endpoint index $j$ among $s-L,\ldots,s-1$ and the upper $k$ among $t,\ldots,t+L-1$. Subtract the two identities, bound the two endpoint errors in absolute value, and average. This proves

<a id="equation-a-two-sided-wold-comparison-and-a-a-block-of-outputs-acting-on"></a>

$$
\|P_{[-N_t,-N_s)}\bar f x\|^2
 \le \|P_{[N_{s-L},N_{t+L})} f x\|^2
                 + C\sqrt{b/L}\|x\|^2 .
\tag{37.3.4}
$$

 Again the left interval can be increased by one at both ends.

<a id="part-a-two-sided-wold-comparison-and-recursion"></a>

#### (iv) Recursion

Let $T(n)$ denote the supremum of the norm in [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2), taking a square root and using unit inputs, over all lists of length at most $n$, both endpoint conventions, weights and contractions, at fixed $v$. The norm is that of the sum into the orthogonal output intervals. One always has $T(n)\le C(1+\log(1+n))$. Indeed bisect any list. The first half acts on inputs through the last cut of that half. In the second half separate the common input through that cut at cost at most one by contraction. The two remaining diagonal blocks act on mutually orthogonal inputs with mutually orthogonal outputs, each at cost at most $T(\lceil n/2\rceil)$. The estimate follows by induction, starting with norm at most one on a singleton.

Now take $n\ge 64 b$, $L=\lceil b^{1/3} n^{2/3}\rceil$, and split the outputs into consecutive blocks of length $L$, allowing a shorter last one. At the first block use all the inputs below its last cut as the diagonal block. At any other block $[s,t)$ the diagonal part uses input indices in $[N_s,N_i)$ for output $i$ of the block. These diagonal parts together cost at most $T(L)$, by orthogonality and restriction of the common input. At each block after the first, the immediately preceding input interval $[N_{s-L},N_s)$ costs at most one in aggregate, by contraction and orthogonality. The earlier inputs are $x=P_{[0,N_{s-L})}h$. Apply [(37.3.4)](#equation-a-two-sided-wold-comparison-and-a-a-block-of-outputs-acting-on). In the first term there one may replace $f x$ by $f h$ at the additional norm cost

$$
\|P_{[N_{s-L},N_{t+L})}h\|,
$$

 since multiplication by $f$ does not decrease Wold indices. All these enlarged intervals have bounded overlap. Thus the squared norm of the sum of the earlier contributions is at most

$$
C\left(1+(n/L)\sqrt{b/L}\right)\|h\|^2
                                            \le C'\|h\|^2.
$$

 This gives $T(n)\le T(L)+C$. For $n/b\ge64$, the new ratio is at most $(n/b)^{5/6}$. After at most $C[1+\log(1+\log(1+n/b))]$ steps use the bisection bound on at most $64b$ outputs. This proves [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2).

<a id="part-a-two-sided-wold-comparison-and-derivative-interpretation"></a>

#### (v) Derivative interpretation

Identify the bilateral space with square summable sequences in $W=H\ominus DH$ via the shifts of $W$. Multiplication by $f$ is convolution with entries $A_j$, zero for $j<0$, since it commutes with $D$ and preserves $H$. The analytic symbol $A_f(\zeta)=\sum_{j\ge0} A_j\zeta^j$ is contractive, by the action of the adjoint on the ordinary reproducing kernels with values in $W$. Convolution by the adjoint has matrix entries $A_{j-k}^*$ from input $j$ to output $k$. We denote that contraction by $M^*$. It is $M_{\bar f}$ in the original space.

On $1/(2L)\le1-r\le1/L$, $L=2,4,\ldots$, write $X(\zeta)=\sum x_j\zeta^j$ with $x_j=0$ for negative $j$. Cauchy's estimate gives $\|A_f'(\zeta)\|\le CL$. Discard inputs $j\ge L$, at a total cost bounded by $C\|X\|^2$ in the squared integral over all these annuli. Indeed $\log(1/r^2)\asymp 1/L$ there and $\sum_{L\le j}\exp(-j/L)\le C$ on dyadic scales. The disk $r\le1/2$ uses a constant bound directly.

For the remaining inputs $x^{(L)}=P_{[0,L)}x$, set $u_j=r^{2j}x_j^{(L)}$, and let $J$ on sequences stand for multiplication by the index. The angular coefficient at frequency $k+1$ of $A_f'(re^{it})^* X_{<L}(re^{it})$ is

<a id="equation-a-two-sided-wold-comparison-and-a-derivative-interpretation"></a>

$$
r^{-k-1}\left[(M^*Ju)_k-k(M^*u)_k\right] .
\tag{37.3.5}
$$

 This follows by writing $k=j-l$ for the derivative of $A_l\zeta^l$, with the $l=0$ term zero. The terms from $Ju$ cost at most $C\|Jx^{(L)}\|$ in angular second norm since $k<L$, and the terms at $k\ge0$ from the second part have the same bound. In fact

$$
\sum_{k\ge d}\|(M^*u)_k\|^2\le\sum_{j\ge d}\|u_j\|^2
$$

 for every $d\ge0$, by the matrix support. Sum this inequality with the increments of $d^2$. For $k<0$ in the second part replace $u$ by $x^{(L)}$ at the same cost, since $|k|r^{-k-1}\le CL$ and $\|u-x^{(L)}\|\le C L^{-1}\|Jx^{(L)}\|$. All these squared errors sum after radial integration by

$$
\sum_L L^{-2}\|J x^{(L)}\|^2\le C\|x\|^2.
$$

The remaining expression, in squared integral, is at most

<a id="equation-a-two-sided-wold-comparison-and-a-derivative-interpretation-2"></a>

$$
C\sum_{L}\sum_{N\ge1\ {\rm dyadic}}
       (N/L)^2 e^{-c N/L}
       \|P_{[1-2N,1-N)}M^* P_{[0,L)}x\|^2 .
\tag{37.3.6}
$$

 Here only dyadic $2\le L\le 2^n$ are needed for [(37.3.3)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-3). For $N=2^j L$ replace the input projection by $P_{[0,N)}$. At fixed $j$ the sum of squared errors before the factor is at most $C(1+|j|)\|x\|^2$ by contraction and the overlap of intervals between $L$ and $N$. The new terms at fixed $j$ are bounded by [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2) on at most $n+1$ consecutive dyadic intervals. Summing with the displayed factors proves [(37.3.3)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-3). If $f$ has total degree $\le d$, then $A_j=0$ for $j>d$ by the propagation estimate. In [(37.3.6)](#equation-a-two-sided-wold-comparison-and-a-derivative-interpretation-2) over the whole disk one needs only $N\le d$, so the same argument at fixed $j$ proves the polynomial claim.

<a id="part-a-two-sided-wold-comparison-and-limit-of-the-argument"></a>

#### (vi) Limit of the argument

Neither [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2) nor [(37.3.3)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-3) supplies a uniform bound as the number of scales increases. The step leaving that loss is the sum of norms over the successive block lengths in [Lemma 37.3.1(iv)](#part-a-two-sided-wold-comparison-and-recursion). No transfer from just this derivative estimate to an inverse bound has been used. An additional issue in applying a disk correction to the row is that the canonical pointwise inverse involves operator-valued metrics that vary with the disk variable. The comparison [(37.3.1)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates) is available with a freely varying second multiplier, suggesting a direct way to test those metrics.

<a id="proposition-wold-estimates-for-products-of-compressions-and-disk-derivatives"></a>

### Proposition 37.3.2. Wold estimates for products of compressions and disk derivatives

We use [Lemma 37.3.1](#lemma-a-two-sided-wold-comparison-and-a-shorter-triangular-bound). We allow arbitrarily ordered products of analytic multipliers and adjoints. The estimates include the words in [(32.2.9)](cycles-and-matchings.md#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) without inverse letters, in a model with a strict cone margin. This is a quantitative bound with a loss depending on the number of scales.

<a id="part-wold-estimates-for-products-of-compressions-statements"></a>

#### (i) Statements

Use the setting and notation of [Lemma 37.3.1](#lemma-a-two-sided-wold-comparison-and-a-shorter-triangular-bound). For the cuts $N_0,\ldots,N_n$ write

$$
E_i=P_{N_i},\qquad Q_i=E_{i+1}-E_i,\qquad
                         Q_{s,t}=E_t-E_s .
$$

 A letter $S$ is multiplication on the bilateral space by a scalar contraction $f\in A$ or by $\bar f$. The sign of the former is positive, of the latter negative. Constants can be assigned either sign. For all $k\ge1$, choices of letters, arbitrary bilateral vectors $x$, and $U=U_b(n)$ of [Lemma 37.3.1](#lemma-a-two-sided-wold-comparison-and-a-shorter-triangular-bound),

<a id="equation-wold-estimates-for-products-of-compressions-and-statements"></a>

$$
\boxed{\quad
 \left(\sum_{i<n}\|Q_i S_1 E_i S_2 E_i\cdots S_k E_i x\|^2\right)^{1/2}
                         \le C^k U^{\,2k-1}\|x\| .\quad}
\tag{37.3.7}
$$

 Here and below $C$ is absolute and can increase. There are no regularity constants of the measure.

Let $A_j(\zeta)$ be the analytic $D$-model symbol of the physical scalar multiplier $f_j$ underlying the letter $S_j$. Write $V_j(\zeta)=A_j(\zeta)$ or $A_j(\zeta)^*$ according to its sign, $Z_j=A_j'$ or $(A_j')^*$ respectively. With $X$ analytic or anti-analytic in the disk of finite Hardy second norm, for $n\ge1$

<a id="equation-wold-estimates-for-products-of-compressions-and-statements-2"></a>

$$
\left(\int_{|\zeta|\le1-2^{-n}}\log(1/|\zeta|^2)
     \| Z_1(\zeta)V_2(\zeta)\cdots V_k(\zeta) X(\zeta)\|^2
                                                   dA_0(\zeta)\right)^{1/2}
                 \le C^k U_b(n+1)^{2k-1}\|X\| .
\tag{37.3.8}
$$

 For a first letter of total degree $d$ use $n=\lceil\log_2(2+d)\rceil$ and the whole disk. No degree bound on the other letters is needed. Extra contractions on the left cost nothing. Fixed exterior matrices interspersed in the word are allowed by expanding the products in the exterior basis, at most increasing $C$ in terms of that fixed dimension.

<a id="part-wold-estimates-for-products-of-compressions-decomposition-for-a-list-of-blocks"></a>

#### (ii) Decomposition for a list of blocks

Let $T_k(n)$ be the best constant before $\|x\|$ on the left of [(37.3.7)](#equation-wold-estimates-for-products-of-compressions-and-statements), allowing all lists of at most $n$ outputs, weights and symbols at fixed $v$. It is at most $\sqrt n$ by contraction. We have $T_1(n)\le C U_b(n)$. Indeed [(37.3.2)](#equation-a-two-sided-wold-comparison-and-a-space-and-estimates-2) handles the positive inputs going to negative outputs. For the negative inputs going to positive outputs use the same proof with the signs and $f,\bar f$ interchanged. Explicitly in [(37.3.4)](#equation-a-two-sided-wold-comparison-and-a-a-block-of-outputs-acting-on) take $x$ supported in $[-N_p,0)$, compare the gain for $f x$ above $N_p$ with that for $\bar f x$ below $-N_p$, and in the recursion use that $\bar f$ never increases indices. The same-sign contributions to $T_1$ use ordinary contraction, by replacing the input truncation by the full input less the current interval, since farther input cannot contribute there. The opposite sign transfer against the direction of a letter vanishes.

Split the cuts into blocks of consecutive output indices $[s,t)$ of length at most $L$, with $m$ blocks. At an output $i$ in a block expand the product in [(37.3.7)](#equation-wold-estimates-for-products-of-compressions-and-statements) by replacing $E_i$ by $E_s$ one at a time starting from the right. The first difference uses input $(E_i-E_s)x$. Summed in second norm over all outputs this contribution costs at most $T_k(L)\|x\|$ since for each block it uses just the input $Q_{s,t}x$. The differences with $j$ letters on their left, $1\le j<k$, use the input

$$
Q_{s,t} S_{j+1} E_s\cdots S_k E_s x
$$

 to the corresponding $j$-letter estimate in that block. The square sum of these input norms over the blocks costs at most $T_{k-j}(m)^2\|x\|^2$, using the list of block endpoints as the cuts. Thus

<a id="equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks"></a>

$$
T_k(n)\ \le\ T_k(L)+
         \sum_{j=1}^{k-1} T_j(L)T_{k-j}(m)+
                    \text{bound for the frozen terms},
\tag{37.3.9}
$$

 where one uses the chosen subdivision for each list, or its worst bound. The frozen terms have the form

<a id="equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-2"></a>

$$
Q_{s,t} S_1 E_s S_2 E_s\cdots S_k E_s x .
\tag{37.3.10}
$$

 A bound $\sqrt m$ always works. In particular bisection gives

<a id="equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-3"></a>

$$
T_k(n)\le C^k(1+\log(1+n))^k .
\tag{37.3.11}
$$

 Indeed for powers $2^r$, subtract the bound at $2^{r-1}$ using [(37.3.9)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks) with two blocks and $T_l(2)\le\sqrt2$. An induction with majorant $C^k(1+r)^k$ works since the increment is at least $C^k r^{k-1}$ and $\sqrt2(1+\sum_{j<k} C^j r^j)\le C^k r^{k-1}$ for $r\ge1$ and $C$ sufficiently large. Use monotonicity for intervening $n$.

<a id="part-wold-estimates-for-products-of-compressions-reversing-the-outer-sign"></a>

#### (iii) Reversing the outer sign

For $k\ge2,\ n\ge64 b$ use $L=\lceil b^{1/3} n^{2/3}\rceil$ and full blocks of length $L$ except possibly the last. When $S_1,S_2$ have the same sign, put $z=E_s S_3 E_s\cdots S_k E_s x$, taking just $E_s x$ if $k=2$. Then

<a id="equation-wold-estimates-for-products-of-compressions-and-reversing-the-outer-sign"></a>

$$
\|Q_{s,t} S_1 E_s S_2 z\|
             \le \|Q_{s,t} S_1 S_2 z\|+\|Q_{s,t} S_2 z\|.
\tag{37.3.12}
$$

 Indeed $S_2$ can leave the central interval only in one direction, and $S_1$ cannot bring it back from outside the larger interval. The product $S_1 S_2$ is a single allowed letter. Thus the bound for [(37.3.10)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-2) is $2T_{k-1}(m)$.

For opposite signs keep the first block at cost one. For each other block replace all of the $E_s$'s in [(37.3.10)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-2) by $E_p,\ p=s-L$. The difference costs at most $1+\sum_{j=1}^{k-1}T_j(m)$ in aggregate. In fact replacing from the right uses one input $Q_{p,s}x$, and then vectors $Q_{p,s} S_l E_p\cdots S_k E_p x$ with $l\ge2$, followed only by contractions. These are the previous blocks on the same list.

Apply [(37.3.4)](#equation-a-two-sided-wold-comparison-and-a-a-block-of-outputs-acting-on) to $y=E_p S_2 E_p\cdots S_k E_p x$. It applies to any $y$ in $E_p$, since beyond $E_p$ the positive letter can contribute only to the positive side and the negative letter only to the negative side. With signs exchanged as needed it gives

$$
\|Q_{s,t} S_1 y\|^2
          \le\|Q_{p,t+L} S_1^* y\|^2+C\sqrt{b/L}\|y\|^2 .
$$

 Extend the cuts at the end by further doubling. Summing the errors costs $C\|x\|^2$, since $m\sqrt{b/L}\le C$. The new first letter has the same sign as the second, so use [(37.3.12)](#equation-wold-estimates-for-products-of-compressions-and-reversing-the-outer-sign) at endpoints $p,t+L$. These enlarged blocks can be grouped into at most three lists of disjoint intervals by block index modulo three. Insert gaps if needed as extra intervals. Each list then has at most $2m$ intervals. Consequently the bound for [(37.3.10)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-2) is at most

<a id="equation-wold-estimates-for-products-of-compressions-and-reversing-the-outer-sign-2"></a>

$$
C\left(1+\sum_{j=1}^{k-1} T_j(2m)\right).
\tag{37.3.13}
$$

 One may cap the argument $2m$ at $n$ here since the subdivision is used only for $n\ge64b$.

Induct on $k$ in [(37.3.9)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks) with [(37.3.13)](#equation-wold-estimates-for-products-of-compressions-and-reversing-the-outer-sign-2). At fixed $k$ iterate just the $T_k(L)$ term until the argument is at most $64 b$, then use [(37.3.11)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-3). There are at most $C U_b(n)$ iterations by [Lemma 37.3.1(iv)](#part-a-two-sided-wold-comparison-and-recursion). All products of earlier bounds at one step cost at most the power $U_b(n)^{2k-2}$. The constants grow at most exponentially in $k$. To see this let $a_1$ be sufficiently large and use $a_k=C_1\sum_{j=1}^{k-1}a_j a_{k-j}$ with $C_1$ large absolute. Since $a_l\ge1$, this convolution also covers the sum of earlier constants and the constant term in [(37.3.13)](#equation-wold-estimates-for-products-of-compressions-and-reversing-the-outer-sign-2) after adjusting $C_1$. It dominates the exponential base in [(37.3.11)](#equation-wold-estimates-for-products-of-compressions-and-decomposition-for-a-list-of-blocks-3) by taking $a_1,C_1$ large. The recursion has solution $a_k=C_1^{k-1}a_1^k\,\binom{2k-2}{k-1}/k$, as follows by solving its quadratic generating function. This proves [(37.3.7)](#equation-wold-estimates-for-products-of-compressions-and-statements).

<a id="part-wold-estimates-for-products-of-compressions-changes-of-the-truncated-products"></a>

#### (iv) Changes of the truncated products

In the rest of the proof $L$ is a dyadic integer. Use bilateral indices and write

$$
z_L=P_L S_1 P_L\cdots S_k P_L x,\qquad
  z_L=P_L x\ \text{for the empty product}.
$$

 For any $n$ consecutive dyadic values of $L$, with sums over that range and $U=U_b(n+1)$,

<a id="equation-wold-estimates-for-products-of-compressions-and-changes-of-the-truncated-products"></a>

$$
\left(\sum_L\|z_{2L}-z_L\|^2\right)^{1/2}
     +\left(\sum_L\|J z_L/L\|^2\right)^{1/2}
       \le C^{k+1} U^{\max(0,2k-1)}\|x\| ,
\tag{37.3.14}
$$

 where $J$ multiplies a sequence by its index. For the first term replace the projections from right to left. Each difference before the remaining contractions is the contribution of a suffix of the product in [(37.3.7)](#equation-wold-estimates-for-products-of-compressions-and-statements), or the input difference. This proves the estimate. In particular replacing $z_L$ by $z_{2^j L}$ costs at most $|j|$ times the same bound by shifted ranges and the triangle inequality, for indices at least one. For the second term decompose $P_L$ into $P_1$ and shells $P_{2M}-P_M,\ M<L$. In each shell subtract $z_M$. The cost from $J/L$ there is at most $2M/L$. Sum by $M/L=2^{-j}$ using $\sum_{j\ge1} j2^{-j}<\infty$. For $P_1$ use the geometric sum of $L^{-2}$.

<a id="part-wold-estimates-for-products-of-compressions-passage-to-the-disk"></a>

#### (v) Passage to the disk

On $1/(2L)\le1-r\le1/L,\ L\ge2$, the matrix of multiplication on the angle circle by $V_1(r e^{it})$ is $S_1(r)$ with entries those of $S_1$ times $r^{|p-q|}$ at output $p$, input $q$. For $Z_1$ the formula also has the factor $|p-q|/r$ and a common angular shift by one of either sign, irrelevant to its norm. Denote the matrix with the factor before that shift by $Z(r)$. For $z=P_L z$,

<a id="equation-wold-estimates-for-products-of-compressions-and-passage-to-the-disk"></a>

$$
\begin{aligned}
 &\|S_1(r) z-P_L S_1 z\|+L^{-1}\|Z(r) z\|\\
 &\qquad\le C\left(
    L^{-1}\|J z\|+L^{-1}\|J P_L S_1 z\|+
    \sum_{j\ge0}e^{-c2^j}\|(P_{2^{j+1}L}-P_{2^j L}) S_1 z\|
                                      \right).
\end{aligned}
\tag{37.3.15}
$$

 Indeed on the central output interval the damped matrix is the compression of $r^{\epsilon J} S_1 r^{-\epsilon J}$, with $\epsilon=1$ or $-1$ according to sign. On the central input and output the two diagonal factors have norm at most an absolute constant, with differences from the identity bounded on a vector by $C\|Jz\|/L$. The differentiated expression comes from the commutator with $J$ and a factor $\epsilon/r$. These facts give the first two terms. In an outer shell only the side corresponding to $\epsilon$ contributes. The output decay is at most $C e^{-c2^j}$, also with the extra factor $J/L$ by reducing $c$. Replacing the input factor by the identity there costs at most $C e^{-c2^j}\|Jz\|/L$. This proves [(37.3.15)](#equation-wold-estimates-for-products-of-compressions-and-passage-to-the-disk), first on finite sequences and finite shells.

Take for $z$ the path $P_L S_2 P_L\cdots S_k P_L x$, with $z=P_L x$ for $k=1$. The first two terms in [(37.3.15)](#equation-wold-estimates-for-products-of-compressions-and-passage-to-the-disk) have the required square sum by [(37.3.14)](#equation-wold-estimates-for-products-of-compressions-and-changes-of-the-truncated-products). In the last term replace the input path by the one at $2^j L$, costing at most $j$ times the bound in [(37.3.14)](#equation-wold-estimates-for-products-of-compressions-and-changes-of-the-truncated-products) before the exponential factor. The remaining term uses [(37.3.7)](#equation-wold-estimates-for-products-of-compressions-and-statements) for the whole word on the shifted list. Thus the square sum in $L$ of the left side of [(37.3.15)](#equation-wold-estimates-for-products-of-compressions-and-passage-to-the-disk), even with an arbitrary $r$ in each indicated interval, has square root bounded by $C^k U^{2k-1}\|x\|$.

The angular vector of $X(r e^{it})$ is $(r^{|j|}x_j)_j$ with $x$ its boundary data. Its difference from $P_L x$ has total squared error $\le C\|x\|^2$ by geometric summation on both sides of $L=|j|$, using $1-r^{|j|}\le |j|/L$ on the central interval and exponential decay outside. Apply [(37.3.15)](#equation-wold-estimates-for-products-of-compressions-and-passage-to-the-disk) successively from right to left for the undifferentiated factors. Errors propagate through contractions. In the last step they pass through $Z(r)/L$, of uniformly bounded norm by Cauchy's estimate, and the last application of [(37.3.15)](#equation-wold-estimates-for-products-of-compressions-and-passage-to-the-disk) gives the differentiated term. Radial integration costs the factor $C/L^2$ already supplied by squaring $1/L$. Use $r\le1/2$ separately by Cauchy. This proves [(37.3.8)](#equation-wold-estimates-for-products-of-compressions-and-statements-2). For polynomial $f_1$ its symbol has degree at most $d$ by propagation, so $\|A_1'\|_\infty\le C d$ by the polynomial derivative bound (also by scalarization, growth to radius $1+1/d$ and Cauchy). For $d\ge1$ the missing boundary annulus thus costs a constant, and for $d=0$ the derivative vanishes.

<a id="part-wold-estimates-for-products-of-compressions-remaining-step"></a>

#### (vi) Remaining step

The estimates grow with both the number of scales and the number of letters. For example they permit convergent series in short products with sufficiently fast coefficient decay depending on $U$. They do not justify a uniform Neumann expansion for the inverse of $dd^*+d^*d$ in [(32.2.9)](cycles-and-matchings.md#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators). A separate possibility is an estimate adapted to the sign of a resolvent, using positivity in a harmonic operator metric.

<a id="section-overlapping-derivative-tests-and-a-common-weight"></a>

## 37.4. Overlapping derivative tests and a common weight

The derivative estimate in [Lemma 37.4.1](#lemma-a-matrix-estimate-for-overlapping-derivative-tests) weights the tested directions according to their overlap. Iterating it leads to the Riccati recurrence in [Lemma 37.4.2](#lemma-a-riccati-recurrence-for-derivative-tests). The common weight in [Theorem 37.4.3](#theorem-a-common-weight-and-the-two-matrix-derivative-tests) gives a sufficient condition for both a derivative bound and a Poisson discrepancy estimate. The condition is not uniform for all the matrix products considered there.

<a id="lemma-a-matrix-estimate-for-overlapping-derivative-tests"></a>

### Lemma 37.4.1. A matrix estimate for overlapping derivative tests

The estimate below applies to the actual Wold tests on any regular law. It measures the interaction of the tested directions, even when their numerical basis changes across all locations and scales. There is no bound on the auxiliary dimensions and no packing requirement on the set of locations in the disk. There is a weight depending on the directional overlaps. Its role in applying the result to matrix multipliers is examined in [Lemma 37.4.1(v)](#part-a-matrix-estimate-for-overlapping-derivative-matrix-derivatives-and-limits-of-this-test).

<a id="part-a-matrix-estimate-for-overlapping-derivative-the-finite-input"></a>

#### (i) The finite input

Let $S$ be the shift on $H^2(W)$, $W$ a complex Hilbert space. Use normalized area $dA$ and circle measure $dm$, put $u_a=1-|a|^2$, and write

$$
p_a(t)=\frac{u_a}{1-\bar a t},\qquad
     k_a(t)=p_a(t)/\sqrt{u_a}.
$$

 For an auxiliary Hilbert space $E$ of arbitrary finite dimension let $X\in H^2(W\otimes E)$ be a unit vector. Let $d(X)$ be the supremum, over finite lists of points $a_i$ in the disk, Hilbert spaces $E_i$ of arbitrary finite sizes, and disk algebra rows $A(t)=[A_i(t)]:\bigoplus E_i\to E$ of operator norm at most one, of

$$
\left(\sum_i u_{a_i}\|
                      (M_{A_i}^* X)(a_i)\|^2\right)^{1/2}.
$$

 The identity on $W$ is understood on all auxiliary maps. Thus $0\le d(X)\le1$. We shall use the equivalent inequality

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input"></a>

$$
\left|\left\langle X,\sum_i A_i(t) k_{a_i}(t) v_i\right\rangle\right|
       \le d(X)\|A\|_\infty
                  \left(\sum_i\|v_i\|^2\right)^{1/2}
\tag{37.4.1}
$$

 for $v_i\in W\otimes E_i$. This follows by reproducing and the dual formula for the norm in a Hilbert direct sum.

In a bidisk application take $m$ fixed, $0<\delta<1$, the bidisk algebra, and $\delta\le |F|\le1$ on the closed bidisk. Use the closure of the algebra for a torus probability whose density is bounded above and below by positive constants for that law. Use $z$ as the pure shift, as in [Proposition 37.2.1(i)](#part-one-projection-bound-for-many-changing-statement). Purity follows by norm equivalence to ordinary Hardy space. The parent acts by an analytic multiplier on the Wold coefficient space, independently of $E$. Write $h=\|M_F^*X\|$ in this model. Suppose that for all centers there are identities

$$
1=FJ+\beta_a(z) H,\qquad
          \beta_a(z)=\frac{z-a}{1-\bar a z},\qquad
          \|J\|_\infty\le K,\quad\|H\|_\infty\le b,\quad b\ge1 .
$$

 Then

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input-2"></a>

$$
d(X)^2\le 1-\frac{(1-Kh)_+^2}{b^2}.
\tag{37.4.2}
$$

 Indeed for $Y=(M_{A_i}^* X)_i$ with contractive $A$, $\|Y\|\le1$ and $\|M_F^*Y\|\le h$ by commutation and amplification. Apply the identities on the separate summands to get $\|Y\|\le Kh+b\|(\bigoplus M_{\beta_{a_i}}^*)Y\|$. The squared norm on the right inside this last norm equals $\|Y\|^2-\sum_i u_{a_i}\|Y_i(a_i)\|^2$, by the elementary single zero model space. The function $v^2-b^{-2}(v-Kh)_+^2$ is increasing on $[0,1]$. This proves [(37.4.2)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input-2).

In particular at $s=S_z\le1$, $d(X)=o(1)$ whenever $h=o(1)$, uniformly over such tests, by taking fixed $b>1$ and using the slice bound after a disk automorphism. At $s>1$ the corresponding upper limit is at most $\sqrt{1-s^{-2}}$. All the estimates work equally in $w$.

<a id="part-a-matrix-estimate-for-overlapping-derivative-the-weighted-inequality"></a>

#### (ii) The weighted inequality

Take any finite dimensional space $L$ and any bounded measurable field $D(a):L\to E$. Define positive matrices

$$
H_D(b)=\int_{\mathbb D}
       \frac{D(a)D(a)^*}{|1-a\bar b|^2}\,dA(a),\qquad
 B_D(b)=D(b)^*H_D(b)D(b).
$$

 The following bound holds for every $\theta>0$ with an absolute constant $C$:

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-the-weighted-inequality"></a>

$$
\boxed{\quad
 \int_{\mathbb D} u_b
 \left\|(\theta I_L+\theta^{-1}B_D(b))^{-1/2}
                          D(b)^* X'(b)\right\|^2\,dA(b)
                   \le C d(X) .\quad}
\tag{37.4.3}
$$

 In particular, directions on which $B_D(b)\le R^2 I$ can be tested without the weight at cost $2 C R d(X)$, $R>0$. More precisely one can insert the varying spectral projection $\mathbf1_{[0,R^2]}(B_D(b))$ before $D(b)^*X'(b)$ in this last assertion, by [(37.4.3)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-weighted-inequality) with $\theta=R$. On the whole disk with $D=I$, $H_D(b)=\log(1/u_b)I/|b|^2$, with value $I$ at zero. This follows by geometric expansion and integration. Thus this special case can lose a logarithm near the boundary.

<a id="part-a-matrix-estimate-for-overlapping-derivative-an-analytic-matrix-correction"></a>

#### (iii) An analytic matrix correction

Here is a discrete assertion implying [(37.4.3)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-weighted-inequality). Put $u_i=u_{a_i},\ p_i=p_{a_i},\ k_i=k_{a_i}$. Let $s_i\ge0$ satisfy the synthesis bound

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction"></a>

$$
\left\|\sum_j s_j p_j k_j v_j\right\|_{H^2}^2
                                      \le C_0\sum_j\|v_j\|^2
\tag{37.4.4}
$$

 for scalar $v_j$ and hence also for vectors in any common Hilbert space by orthogonal expansion. Put $D_i:L\to E$ arbitrary, and define

$$
c_{ij}=\frac{u_i}{1-a_i\bar a_j},\qquad
 H_j=\sum_i s_i^2 |c_{ij}|^2 D_iD_i^*,\qquad
 B_j=D_j^*H_j D_j .
$$

 Then

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction-2"></a>

$$
\sum_j s_j^2 u_j^3
       \|(\theta I+\theta^{-1} B_j)^{-1/2}D_j^*X'(a_j)\|^2
                  \le C(1+C_0)d(X).
\tag{37.4.5}
$$

To prove this form the analytic row $U$ and square matrix $V$ on the list by

$$
U_j(t)=s_j t p_j(t) D_j,\qquad
          V_{ij}(t)=s_i s_j c_{ij}p_j(t)D_i^*D_j.
$$

 On the circle,

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction-3"></a>

$$
V+V^*=U^* U+
             \left[s_i s_j\frac{u_i u_j}{1-a_i\bar a_j}D_i^*D_j
             \right]_{ij}\ \ge U^* U.
\tag{37.4.6}
$$

 Indeed $c_{ij}p_j+\overline{c_{ji}p_i} =\bar p_i p_j+u_i u_j/(1-a_i\bar a_j)$ there. The last block matrix is positive by expanding its scalar kernel into the series in $a_i\bar a_j$. Thus $V$ has positive semidefinite real part on the closed disk, by testing constant vectors and harmonicity. For $\lambda>0$ take

$$
A=U(I+\lambda V)^{-1}.
$$

 This is in the disk algebra, and $\|A\|_\infty\le1/\sqrt\lambda$ because on the circle $(I+\lambda V)^*(I+\lambda V)\ge\lambda U^*U$. The matrix multiplication order here is important.

Take $Y=(k_j v_j)_j,\ v_j\in W\otimes L$. From $U=A+\lambda A V$, [(37.4.1)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input) and Cauchy–Schwarz we have

$$
|\langle X, UY\rangle|
       \le \lambda^{-1/2} d(X)\|v\|
                  +\sqrt\lambda\|VY\|_{H^2}.
$$

 For the second term, use [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) on each output summand separately:

$$
\|VY\|_{H^2}^2
 \le C_0 \sum_{i,j}s_i^2 |c_{ij}|^2\|D_i^*D_j v_j\|^2
 = C_0\sum_j\|B_j^{1/2}v_j\|^2 .
$$

 The factors $s_j$ are inside [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) in this calculation. The coefficient of $v_j$ in the pairing on the left is $s_j u_j^{3/2} D_j^* X'(a_j)$, since $t p_j k_j$ is the normalized derivative kernel with this power of $u_j$. If $d(X)>0$, choose $\lambda=d(X)/\theta$, apply Cauchy–Schwarz to the two terms and take the dual norm against the block weight $\theta I+\theta^{-1} B_j$. For $d(X)=0$, send $\lambda\downarrow0$. This proves [(37.4.5)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction-2).

<a id="part-a-matrix-estimate-for-overlapping-derivative-sampling-the-disk"></a>

#### (iv) Sampling the disk

To pass to area take first a continuous field on a compact disk of radius $r<1$, zero off it. Use area quadrature with mesh tending to zero on this disk, with points $a_j$ and corresponding masses $w_j$. Set $s_j=\sqrt{w_j}/u_j,\ D_j=D(a_j)$. Then [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) holds eventually with an absolute constant. In fact the adjoint embedding has squared norm measured by

$$
\sum_j w_j u_j\|f(a_j)+a_j f'(a_j)\|^2 .
$$

 This converges uniformly on the scalar Hardy unit ball to the corresponding integral on $|a|\le r$, by the derivative estimates on a compact disk. The integral even on the full disk has norm bound one, since the coefficient of $|f_n|^2$ is $(n+1)/(n+2)$, by integrating the monomials. Thus $C_0=2$ suffices. The matrices $H_j$ converge uniformly there to $H_D(a_j)$ by the same choice of quadrature and continuity. Now $s_j^2 u_j^3=w_j u_j$, proving [(37.4.3)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-weighted-inequality) on that disk.

Uniformly bounded measurable fields on the compact disk follow by bounded almost everywhere approximation by continuous fields and dominated convergence, for instance using smooth convolution and a subsequence. For a bounded field on the whole disk truncate at radii increasing to one. For each $b$ the integral for $H_D(b)$ converges under these truncations by domination with a constant depending on $b$. Apply Fatou to the nonnegative integrands for [(37.4.3)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-weighted-inequality).

<a id="part-a-matrix-estimate-for-overlapping-derivative-matrix-derivatives-and-limits-of-this-test"></a>

#### (v) Matrix derivatives and limits of this test

For a disk algebra matrix contraction $M:L\to E$ use $D(b)=u_b M'(b)$, of norm at most one by applying the scalar Schwarz–Pick inequality to all constant unit vector pairings. In a sequence of the bidisk tests of [Lemma 37.4.1(i)](#part-a-matrix-estimate-for-overlapping-derivative-the-finite-input) with $s\le1,\ h\to0$, we get

<a id="equation-a-matrix-estimate-for-overlapping-derivative-tests-matrix-derivatives-and-limits-of-this"></a>

$$
\int u_b^3\|\mathbf1_{[0,R^2]}(B_D(b))
                       M'(b)^* X'(b)\|^2\,dA(b)=o(1)
\tag{37.4.7}
$$

 for every fixed $R$. The full integral is bounded by one by the derivative bound and Green's identity. In particular a positive lower limit for the latter integral forces contributions at unbounded directional overlaps, in the auxiliary space, even for one chosen matrix. The estimate does not require the derivative in operator norm to give a scalar Carleson measure.

Here is a check on a family with divergent scalar derivative test. Use the diagonal matrix with entries $t^{2^j}$, $1\le j\le n$. For $m_0=2^j$ the corresponding diagonal entry of $H_D(b)$ is bounded by

$$
m_0^2 \int_0^1 (1-x)x^{m_0-1}\,dx\le1,
$$

 by angular integration with $x=|a|^2$, bounding $(1-x|b|^2)^{-1}\le(1-x)^{-1}$. Hence [(37.4.7)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-matrix-derivatives-and-limits-of-this) applies without the projection. In contrast the area integral of $u\|M'\|_{\rm op}^2$ grows at least proportionally to $n$ by using $1/(2m_0)\le1-x\le1/m_0$ for the indicated entry. This example is also accessible by treating each diagonal direction separately.

For a finite arithmetic check take $a_j=(1-2^{-j})e^{1.2\mathrm i j}$, $1\le j\le8$, on all ordered pairs. On the 32768 equally spaced circle points the scalar identity in [(37.4.6)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction-3) has maximum absolute error below $2\cdot10^{-13}$. On the same grid pairing $t p_j k_j$ with $t^4+t^2+t+1$ reproduces $u_j^{3/2}(4a_j^3+2a_j+1)$ within $5\cdot10^{-15}$. The continuous estimates use the exact identities.

The general matrix question in [Proposition 36.4.8(vii)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of) would need more. Even [(37.4.7)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-matrix-derivatives-and-limits-of-this) without projection would test simultaneous oscillation, whereas the comparison of the derivative of $M_M^*X$ to $M^*X'$ involves the Poisson discrepancy as well. Also $M$ here operates on a free auxiliary space. The Wold symbol of $F$ operates on $W$ itself, where arbitrary matrices need not preserve singularity by their adjoints. Neither extension follows from this estimate. The remaining question is whether a different analytic correction can remove large overlaps, or whether the integrated test controls a matrix substitution without requiring a full derivative comparison. Two related formulations use the recurrence in [Lemma 37.4.2](#lemma-a-riccati-recurrence-for-derivative-tests) and the factorization in [Theorem 37.4.3](#theorem-a-common-weight-and-the-two-matrix-derivative-tests).

<a id="lemma-a-riccati-recurrence-for-derivative-tests"></a>

### Lemma 37.4.2. A Riccati recurrence for derivative tests

We give an iterated version of the test in [Lemma 37.4.1](#lemma-a-matrix-estimate-for-overlapping-derivative-tests). A bounded analytic matrix transfers the derivative measurements to a new vector, with an error measured by the available low slots. The remaining matrices are computable from the data alone. A scalar example rules out uniform decay in the largest individual direction even for data from derivatives of finite Blaschke products.

<a id="part-a-riccati-recurrence-for-derivative-tests-statement"></a>

#### (i) Statement

Keep [(37.4.1)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input), [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction), the notation there and $u_i=1-|a_i|^2$. Extend $d(X)$ homogeneously to all $X$. Take $s_i>0$ and contractions $D_i:L_i\to E$, all spaces other than $W$ finite dimensional, with no size bound. On $\mathcal L=\bigoplus L_i$ write $Z=\operatorname{diag}(a_i I_{L_i})$. Define

$$
R=[s_i u_i D_i],\quad U(t)=t R(I-t Z^*)^{-1},\qquad
 G=\sum_{n\ge0}Z^n R^*R (Z^*)^n.
$$

 Thus $G$ is the Gram matrix of the columns of $U$ in Hardy space. The uniform bound needed below is $\|G\|\le C_* C_0$ for an absolute $C_*$. Here is a direct proof. By duality in [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) with the monomials,

$$
\sum_i s_i^2 u_i^3(n+1)^2 |a_i|^{2n}\le C_0 .
$$

 Multiply by $(n+1)^{-2}$ and sum to get $\sum s_i^2 u_i^2\le(\pi^2/6) C_0$. For the Gram norm use instead the adjoint test

<a id="equation-a-riccati-recurrence-for-derivative-tests-statement"></a>

$$
\sum_i s_i^2 u_i^2\|f(a_i)\|^2 \le C_* C_0\|f\|_2^2 .
\tag{37.4.8}
$$

 Indeed [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) bounds $\sum s_i^2 u_i^3\|(t f)'(a_i)\|^2$ by $C_0\|f\|_2^2$. Apply that bound to $t^n f$, multiply by $(n+1)^{-2}$, and sum. For $x=|a|^2$, the resulting expression at $a$, divided by $s_i^2u_i^3$, is $\sum_{n\ge0} x^n\| f(a)+a f'(a)/(n+1)\|^2$. Minimizing over $a f'(a)$ gives the lower bound

$$
\left[\frac1{1-x}
   -\frac{(\sum x^n/(n+1))^2}{\sum x^n/(n+1)^2}\right]\|f(a)\|^2.
$$

 For $x$ close enough to one this is at least $\|f(a)\|^2/[2(1-x)]$, since $(1-x)\log^2(1-x)\to0$. On the remaining compact disk use the point evaluation bound and the preceding estimate of $\sum s_i^2 u_i^2$. This proves [(37.4.8)](#equation-a-riccati-recurrence-for-derivative-tests-statement). Since $(t p_i)^* f$ in the constant pairing gives $u_i (S^* f)(a_i)$, [(37.4.8)](#equation-a-riccati-recurrence-for-derivative-tests-statement) gives the claimed bound on $G$.

For $\tau>0$ solve for the positive matrix $\Delta$ and define the next row $R_+$ by

<a id="equation-a-riccati-recurrence-for-derivative-tests-statement-2"></a>

$$
\boxed{\begin{aligned}
   \Delta &= R^*R+ Z\Delta (I+\tau\Delta)^{-1} Z^*,\\
   R_+ &= \sqrt\tau\,(I+\tau\Delta)^{-1/2}\Delta Z^*
             =[s_i u_i D_{+,i}].
 \end{aligned}}
\tag{37.4.9}
$$

 The fixed point is unique by the contraction principle, since $H\mapsto H(I+\tau H)^{-1}$ is 1-Lipschitz on positive matrices by the resolvent identity and $\|Z\|<1$. It is obtained by iteration starting from $G$ or zero. We have

<a id="equation-a-riccati-recurrence-for-derivative-tests-statement-3"></a>

$$
G_+=G-\Delta,\qquad D_{+,i}^*D_{+,i}\le D_i^*D_i .
\tag{37.4.10}
$$

 In fact $\Delta-Z\Delta Z^*=R^*R-R_+^*R_+$ by [(37.4.9)](#equation-a-riccati-recurrence-for-derivative-tests-statement-2), and comparing diagonal blocks gives the second claim.

For integers $r\ge0$, repeat [(37.4.9)](#equation-a-riccati-recurrence-for-derivative-tests-statement-2) with the same $\tau$ and centers, and denote the resulting matrices by $D_{r,i},G_r$, with $D_{0,i}=D_i$. For $X\in H^2(W\otimes E)$, put

$$
\mathcal E_D X=(s_i u_i^{3/2}D_i^* X'(a_i))_i .
$$

 Then

<a id="equation-a-riccati-recurrence-for-derivative-tests-statement-4"></a>

$$
\boxed{\quad
 \|\mathcal E_D X\|\le
    r\sqrt{\tau^{-1}+\|G\|}\,d(X)
    +\sqrt{C_0}\,\max_i\|D_{r,i}\|\,\|(S^*)^r X\| .
 \quad}
\tag{37.4.11}
$$

 In particular this covers sequences with unbounded numbers of steps if the first term tends to zero. There is a more precise assertion on the vectors at each step in [Lemma 37.4.2(ii)](#part-a-riccati-recurrence-for-derivative-tests-analytic-transfer).

<a id="part-a-riccati-recurrence-for-derivative-tests-analytic-transfer"></a>

#### (ii) Analytic transfer

Write $B=(I+\tau\Delta)^{1/2}$ and $U_+(t)=tR_+(I-tZ^*)^{-1}$. Set

$$
O(t)=B+\sqrt\tau U_+(t)
     = B(I-t B^{-2} Z^*)(I-t Z^*)^{-1},
 \qquad A(t)=\sqrt\tau U(t)O(t)^{-1}.
$$

 All inverses are analytic past the closed disk because $\|B^{-2}\|\le1$ and $\|Z\|<1$. On the circle,

<a id="equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer"></a>

$$
O^* O=I+\tau U^* U,\qquad
      A^* A=I-O^{-*}O^{-1},\qquad A(0)=0 .
\tag{37.4.12}
$$

 For the first identity the constant coefficients agree by [(37.4.10)](#equation-a-riccati-recurrence-for-derivative-tests-statement-3). In positive degree $n$, $U^*U$ has coefficient $G(Z^*)^n$, and the cross term of $O^*O$ has coefficient $\sqrt\tau B R_+(Z^*)^{n-1}=\tau\Delta(Z^*)^n$. This proves the identity and the contractivity of $A$. Moreover

<a id="equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer-2"></a>

$$
A(t)=\sqrt\tau t R(I-t B^{-2}Z^*)^{-1} B^{-1},
            \qquad D_{+,i}=A(a_i)^* D_i .
\tag{37.4.13}
$$

 For the latter let $J_i:L_i\to\mathcal L$ be inclusion. Equation [(37.4.9)](#equation-a-riccati-recurrence-for-derivative-tests-statement-2) gives $(I-\bar a_i Z B^{-2})\Delta J_i= R^*R J_i$, as required.

Take $X_+=M_A^*X$. From $U= A B/\sqrt\tau+A U_+$ we get

<a id="equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer-3"></a>

$$
\|\mathcal E_D X-\mathcal E_{D_+} X_+\|
        \le \sqrt{\tau^{-1}+\|\Delta\|}\ d(X).
\tag{37.4.14}
$$

 Indeed pair with the inputs $(k_i v_i)_i$ of [(37.4.1)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input). The derivative pairing is exactly that of $t p_i k_i$ with $X$. The first term on the right of the identity for $U$ uses [(37.4.1)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input) with a single disk algebra row. Also $d(X_+)\le d(X)$ by composition. The successive $X_q$ are adjoint images under analytic contractions whose product vanishes at zero to order at least $q$. Dividing by $t^q$ leaves a contraction. Thus $\|X_q\|\le\|(S^*)^q X\|$. The synthesis bound [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) multiplied by $t$ gives $\|\mathcal E_{D_q} X_q\|\le\sqrt{C_0}\max_i\|D_{q,i}\|\|X_q\|$. Sum [(37.4.14)](#equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer-3) and use [(37.4.10)](#equation-a-riccati-recurrence-for-derivative-tests-statement-3) to obtain [(37.4.11)](#equation-a-riccati-recurrence-for-derivative-tests-statement-4).

For the Wold model of [(37.4.2)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input-2), $M_F^*$ commutes with each of these auxiliary adjoints, with the understood changes of space. Thus $\|M_F^* X_q\|\le\|M_F^*X\|$. At $s\le1$, a nonzero lower bound for the original measurements on a singular sequence would persist, with the same vectors of measurements up to $o(1)$, through every number of steps for which $r\sqrt{\tau^{-1}+\|G\|}\,d(X)=o(1)$. The estimate also holds for separate parameters at the different steps with their costs summed.

<a id="part-a-riccati-recurrence-for-derivative-tests-nested-points-and-the-limit-of-the-maximum-test"></a>

#### (iii) Nested points and the limit of the maximum test

Let $a_i=1-2^{-i},\ 1\le i\le n$, and $s_i=1$. These points satisfy [(37.4.4)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-an-analytic-matrix-correction) uniformly. For instance the Gram entries of $p_i k_i$ have absolute values bounded by $2(u_i u_j)^{3/2}/(1-a_i a_j)^3$, hence by $C2^{-3|i-j|/2}$. For scalar $D_i=1$ we claim that for each fixed $q$ and $\tau>0$

<a id="equation-a-riccati-recurrence-for-derivative-tests-nested-points-and-the-limit-of"></a>

$$
\lim_{n\to\infty}\|D_{q,n}\|=1 .
\tag{37.4.15}
$$

 This also holds for independent fixed positive parameters at the finitely many steps.

Here are details. More generally start with positive scalars $c\le D_{0,i}\le1$, with $c>0$ absolute, and put $d_{q,i}=D_{q,i}/D_{0,i}$, a vector. For each fixed $q$ we prove, as $i\to\infty$ uniformly for $n\ge i$, that $\|d_{q,i}\|\to1$ and $\|d_{q,i}-d_{q,i-h}\|\to0$ for every fixed integer $h\ge0$. These statements hold at $q=0$.

The spectral identity [(37.4.12)](#equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer) gives the following evaluation bound for any $b\in\mathbb D$, unit or nonunit $e$ in the output of $U_q$, and $v$ in the input:

<a id="equation-a-riccati-recurrence-for-derivative-tests-nested-points-and-the-limit-of-2"></a>

$$
\|A_q(b)^*e\|^2
 \ge \frac{\tau|\langle e,U_q(b)v\rangle|^2}
             {\|v\|^2+\tau\,\mathbb E_b\|U_q v\|^2} .
\tag{37.4.16}
$$

 Use $A_q O_q=\sqrt\tau U_q$, the point evaluation of $O_q v$ and Poisson expectation. At $b=a_i$ take $e=d_{q,i}$ and $v$ equal to $1/D_{0,l}$ on $i-M<l\le i$ and zero elsewhere, with $M$ fixed. Then $\|v\|^2\le M/c^2$. For $l\le i$,

$$
\|t p_l(t)-a_i p_l(a_i)\|_{L^2(P_{a_i}dm)}
             \le C\, 2^{-(i-l)/2}.
$$

 Indeed $t p_l=\beta_{a_l}+a_l$ and the squared norm on the left is $1-|\beta_{a_l}(a_i)|^2=u_i u_l/(1-a_i a_l)^2$. Thus $U_q v$ has variance bounded by an absolute constant under this Poisson mean. Also $a_i p_l(a_i)\ge c_1>0$ for $1\le l\le i$. By the inductive assertions the value $U_q(a_i)v$ differs from $(\sum_l a_i p_l(a_i)) d_{q,i}$ by $o(1)$ for each fixed $M$, summing over this window. Taking the lower limit in [(37.4.16)](#equation-a-riccati-recurrence-for-derivative-tests-nested-points-and-the-limit-of-2), then sending $M$ to infinity, shows $\|A_q(a_i)^*d_{q,i}\|\to1$.

Finally $A_q(t)^*d_{q,i}$ is an anti-analytic vector contraction. Its variance at $a_i$ is at most $1-\|A_q(a_i)^*d_{q,i}\|^2$. The Poisson kernels of $a_i,a_{i-h}$ are comparable with a constant depending only on $h$. By averaging this gives $\|(A_q(a_i)^*-A_q(a_{i-h})^*)d_{q,i}\|\to0$. Apply [(37.4.13)](#equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer-2) and use the induction hypothesis on the inputs. This proves the two assertions and [(37.4.15)](#equation-a-riccati-recurrence-for-derivative-tests-nested-points-and-the-limit-of).

The positive scalars can be taken to be $u_i |M'(a_i)|$ for $M=\prod_{l=1}^n\beta_{a_l}$. The omitted phases can be restored by right unitary changes of basis on the individual input summands in [(37.4.9)](#equation-a-riccati-recurrence-for-derivative-tests-statement-2). The products of distances from the other zeros have uniform positive lower bound

$$
c=\prod_{l\ge1}\left(\frac{1-2^{-l}}{1+2^{-l}}\right)^2>0 ,
$$

 by the formula for real radial points. Thus even a derivative family can retain individual directions. The scalar family itself satisfies the vanishing measurement assertion on singular tests by [(36.4.6)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots), since the geometric list is Carleson packed.

<a id="part-a-riccati-recurrence-for-derivative-tests-checks-and-remaining-problem"></a>

#### (iv) Checks and remaining problem

For $D_i=1,\ \tau=1$ on the nested example, real matrix iteration of [(37.4.9)](#equation-a-riccati-recurrence-for-derivative-tests-statement-2) from $G_q$ until the successive Frobenius difference is below $5\cdot10^{-16}$ gives the following values of $\|D_{q,n}\|$ rounded to six digits after the decimal point. One can update $R_+^*R_+=Z\Delta(I+\Delta)^{-1}\Delta Z^*$, then divide its entries by $1-a_i a_j$ for $G_+$.

<a id="table-norms-in-the-finite-riccati-recurrence"></a>

**Table 37.4.1.** Norms in the finite Riccati recurrence

| $n$ | $q=1$ | $q=2$ | $q=3$ | $q=4$ |
| --- | --- | --- | --- | --- |
| 1 | 0.342371 | 0.054808 | 0.001499 | 0.000001 |
| 3 | 0.767223 | 0.488445 | 0.215318 | 0.043693 |
| 5 | 0.909711 | 0.771124 | 0.581859 | 0.354759 |
| 8 | 0.968659 | 0.915764 | 0.837767 | 0.728501 |

The maximum Frobenius residual in [(37.4.10)](#equation-a-riccati-recurrence-for-derivative-tests-statement-3) in these checks was below $7\cdot10^{-14}$. These checks do not enter the limit proof.

As a check of complex adjoint orientations take $n=5,\ s_j=1,\ a_j=(j+1)e^{\mathrm i(1+j)}/6$ with $0\le j<5$, and $D_j$ a column with entries $0.45(\cos(2l+1.7j)+\mathrm i\sin(l-1.2j))$, $l=0,1$. For $\tau=0.04,1,9$, start the iteration at $R^*R$ with successive difference below $3\cdot10^{-16}$ or 1000 steps. For $H=I+\tau\Delta$ take 12 steps $B\gets(B+B^{-1}H)/2$ from $B=H$. On realifying the complex matrices into two by two blocks, the maximum Frobenius residual in the first identity of [(37.4.12)](#equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer) on the 128th roots of unity was below $8\cdot10^{-14}$, and in the second identity of [(37.4.13)](#equation-a-riccati-recurrence-for-derivative-tests-analytic-transfer-2) after multiplying by $u_j$ below $2\cdot10^{-15}$.

The unresolved step is to control the **sum** of the surviving measurements, for instance by a decomposition of the surviving directions into packed scalar tests after the transfer. Large individual values do not decide this. The calculation operates on a free auxiliary space throughout. A further argument would still be needed for a symbol acting on $W$ itself and for the Poisson discrepancy of [Proposition 36.4.8(vii)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of). The general endpoint and inversion remain open.

<a id="theorem-a-common-weight-and-the-two-matrix-derivative-tests"></a>

### Theorem 37.4.3. A common weight and the two matrix derivative tests

We give a factorization for the small quantity $d(X)$ in [Lemma 37.4.1(i)](#part-a-matrix-estimate-for-overlapping-derivative-the-finite-input). It gives one sufficient criterion for both the derivative measurement and the Poisson discrepancy in [Proposition 36.4.8(vii)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of). The criterion depends on the tested directions. Even a simple product of diagonal and numerical contractions can violate uniformity of the criterion.

<a id="part-a-common-weight-and-the-two-factorization-of-the-low-slots"></a>

#### (i) Factorization of the low slots

Identify $X\in H^2(W\otimes E)$ with a Hilbert–Schmidt map from $\bar W$ to $H^2(E)$. Use $X^*$ for the adjoint of this map and $X(t)^*$ for the pointwise adjoint. Multipliers on the finite auxiliary space act on the left, and $T_A=M_A^*$. All norm signs on a single Hardy vector $X$ refer to its Hilbert norm, including the squared sum over columns. Write $\mathbb E_a$ for Poisson expectation on the circle, $u_a=1-|a|^2,\ k_a=\sqrt{u_a}/(1-\bar a t)$, with normalized Haar and area measures $dm,dA$. By resolving the input spaces in [(37.4.1)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input) into scalar columns, $d(X)^2$ is precisely

<a id="equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots"></a>

$$
\sup\left\{\sum_i\|X^*(k_{a_i} f_i)\|^2:
        f_i\in A(\mathbb D;E),\quad \sum_i f_i f_i^*\le I_E
                     \ \text{on the circle}\right\}.
\tag{37.4.17}
$$

 Points are allowed to repeat. For $Y:\bar W\to H^2(E)$ Hilbert–Schmidt put

$$
b(Y)=\sup_{a\in\mathbb D}
               \|T_{k_a}Y\|_{\bar W\to H^2(E)} .
$$

 The norm here is the operator norm.

The exact factorization assertion is as follows. For every $\eta>0$ there are a polynomial $V$ on $E$ invertible throughout the closed disk and a $Y$ with $b(Y)\le1$ such that

<a id="equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-2"></a>

$$
\|X-T_VY\|<\eta,\qquad
       \int\|V\|_{S_2}^2\,dm\le d(X)^2+\eta .
\tag{37.4.18}
$$

 Conversely $d(T_VY)\le b(Y)\|V\|_{L^2(S_2)}$ even for a disk algebra matrix $V$. This follows from $(T_VY)^* k_a f=Y^*(k_a V f)$ and [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots). Since $d\le\|\cdot\|$ and $d$ is subadditive, [(37.4.18)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-2) is sharp in the approximation limit.

For the proof, there exists a positive matrix measure $\Lambda$ on the circle of trace mass at most $d(X)^2$ such that simultaneously for all $a,f$ as above

<a id="equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-3"></a>

$$
\|X^*(k_a f)\|^2\le\int f^*d\Lambda f.
\tag{37.4.19}
$$

 For any finite list the possible upper bounds form a compact convex set by weak star compactness. Separation from the target orthant if infeasible gives nonnegative weights $\alpha_i$ with $\sum\alpha_i\|X^*(k_{a_i} f_i)\|^2>d(X)^2\|\sum\alpha_i f_i f_i^*\|_\infty$, since the maximum is attained by a measure on one point and direction. This contradicts [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots) after rescaling. Compactness gives [(37.4.19)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-3) for all pairs.

Rotate the data $X(t)\mapsto X(e^{\mathrm i\theta}t)$ and the measure by the same substitution. The inequality remains valid since all centers and columns are tested. Average against the normalized Fejér kernel. By convexity of squared norms the resulting trigonometric polynomial weight works for the corresponding analytic polynomial mean $X_N$. Its trace integral is unchanged, and $X_N\to X$ in Hilbert norm. Add a positive multiple of the identity of trace cost at most $\eta$. Factor the new weight as $V^* V$ by the shift argument in [Proposition 32.5.2(i)](cycles-and-matchings.md#part-a-symmetric-diagonal-test-and-a-uniform-normalization). For $Y=T_{V^{-1}}X_N$, [(37.4.19)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-3) applied to $V^{-1} f$ gives $\|Y^* k_a f\|\le\|f\|_2$. This is $b(Y)\le1$ by density. We have $T_VY=X_N$, proving [(37.4.18)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-2).

<a id="part-a-common-weight-and-the-two-absolute-averages"></a>

#### (ii) Absolute averages

An elementary consequence is

<a id="equation-a-common-weight-and-the-two-matrix-absolute-averages"></a>

$$
\|Y^* f\|\le C b(Y)\int\|f\|\,dm
\tag{37.4.20}
$$

 for analytic disk algebra columns. To verify this take $b(Y)\le1$, a unit $w\in\bar W$, and $y=Yw$. The backward shift resolvent gives

$$
(T_{k_a}y)(t)=\sqrt{u_a}\frac{t y(t)-a y(a)}{t-a}.
$$

 Thus $\mathbb E_a\|t y(t)-a y(a)\|^2\le1$. Since $\|y\|_2\le1$, $u_a\|y(a)\|^2\le1$. Also $\mathbb E_a|t-a|^2=u_a$, so $\mathbb E_a\|y-y(a)\|^2\le4$.

Here are details of the resulting Hardy estimate. Write $\ell(t)=\log(1/|t|^2)$. Green's formula after an automorphism bounds $\int\log(1/|\beta_a(t)|^2)\|y'(t)\|^2 dA(t)\le4$. Taking the center at depth comparable to a given arc length gives the Carleson box bound for $\ell\|y'\|^2 dA$. Indeed $1-|\beta_a(t)|^2=u_a u_t/|1-\bar a t|^2$ is bounded below on that box by a constant times $u_t$ divided by arc length, and the compact center uses Green at zero. Consequently $\int\ell\|y'\|^2\|g\|^2dA\le C\|g\|_2^2$ for scalar or Hilbert Hardy $g$. For example cover the level sets by boxes above components of the nontangential maximal level sets, integrate in the level, and use the scalar Hardy–Littlewood bound applied to the boundary norm.

Factor $f=g h$ using a scalar outer $g$ with boundary modulus $(\|f\|+\epsilon)^{1/2}$ and $h=f/g$. Then $\|g\|_2\|h\|_2\le\int\|f\|\,dm+\epsilon$. In the Green pairing of $y$ and $f$ expand $f'=g'h+g h'$. Apply the preceding embedding to the undifferentiated factors and Green to the differentiated ones by Cauchy–Schwarz. The value at zero is also bounded by $\|g\|_2\|h\|_2$. Send $\epsilon$ to zero and take the supremum in $w$. This proves [(37.4.20)](#equation-a-common-weight-and-the-two-matrix-absolute-averages).

Let $D(a):L\to E$ be a bounded measurable field, and choose a measurable orthonormal basis of $L$ at each point, with columns of $D(a)$ denoted by $d_l(a)$ in that basis. Use a positive measure $\nu$ on the disk. Define $K_\nu(D)$ for these choices to be the least constant in

<a id="equation-a-common-weight-and-the-two-matrix-absolute-averages-2"></a>

$$
\int \sum_l\left(\mathbb E_a
                  |\langle f(t),d_l(a)\rangle|\right)^2 d\nu(a)
                   \le K_\nu(D)^2 \int\|f\|^2\,dm
\tag{37.4.21}
$$

 for all $f\in L^2(\mathbb T;E)$. If $V$ is any matrix on $E$, then

<a id="equation-a-common-weight-and-the-two-matrix-absolute-averages-3"></a>

$$
\int\sum_l\left(\mathbb E_a\|V(t)d_l(a)\|\right)^2d\nu(a)
                   \le C K_\nu(D)^2\int\|V\|_{S_2}^2\,dm.
\tag{37.4.22}
$$

 Indeed take $f=V^*\gamma$ with a standard complex Gaussian column $\gamma$. The mean absolute value of each scalar pairing is a fixed positive multiple of the norm $\|Vd_l\|$. Use Jensen for the expectation in $\gamma$ before squaring and integrate [(37.4.21)](#equation-a-common-weight-and-the-two-matrix-absolute-averages-2).

<a id="part-a-common-weight-and-the-two-two-tests"></a>

#### (iii) Two tests

All constants below are absolute. We have

<a id="equation-a-common-weight-and-the-two-matrix-two-tests"></a>

$$
\begin{aligned}
  \int u_a^2\|D(a)^* X'(a)\|_{S_2}^2\,d\nu(a)
                             &\le C K_\nu(D)^2 d(X)^2 .
 \end{aligned}
\tag{37.4.23}
$$

 For a disk algebra contraction $A:L\to E$, define

$$
\mathcal D_A(a)= A(a)^*X(a)-\mathbb E_a[A^*X].
$$

 For a field $B(a):J\to L$, the same column bases on $J$ being used for both terms, we also obtain

<a id="equation-a-common-weight-and-the-two-matrix-two-tests-2"></a>

$$
\int\|B(a)^*\mathcal D_A(a)\|_{S_2}^2\,d\nu(a)
       \le C\big[K_\nu(B)^2+K_\nu(AB)^2\big] d(X)^2 .
\tag{37.4.24}
$$

 Here $AB$ means $A(a)B(a)$ at the center.

For the proof use first $X=T_VY$ from [(37.4.18)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-2). With $p_a=\sqrt{u_a}k_a$, the vector $u_a X'(a)^*d_l$ equals $X^*(t p_a k_a d_l)/\sqrt{u_a}$, and the absolute value of its scalar kernel is $P_a=|k_a|^2$ after this division. Apply [(37.4.20)](#equation-a-common-weight-and-the-two-matrix-absolute-averages) to $V t p_a k_a d_l/\sqrt{u_a}$, then [(37.4.22)](#equation-a-common-weight-and-the-two-matrix-absolute-averages-3). For [(37.4.24)](#equation-a-common-weight-and-the-two-matrix-two-tests-2) use, for each column $b_l$ of $B(a)$,

$$
\mathcal D_A(a)^* b_l
       =-X^*\!\left(P_a(t)(A(t)-A(a)) b_l\right).
$$

 The argument on the right is analytic since the pole of $t/(t-a)$ cancels. Apply [(37.4.20)](#equation-a-common-weight-and-the-two-matrix-absolute-averages) and separate the two terms after taking absolute values. Use [(37.4.22)](#equation-a-common-weight-and-the-two-matrix-absolute-averages-3) for $V(t)A(t)$ with $B$, then $V(t)$ with $AB$. This gives [(37.4.24)](#equation-a-common-weight-and-the-two-matrix-two-tests-2). For general $X$ take the approximations [(37.4.18)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-2), use convergence at every interior point in the identities just used, and apply Fatou.

Use $d\nu=\ell(a)u_a^{-2}dA(a)$. With $D=u A'$, [(37.4.23)](#equation-a-common-weight-and-the-two-matrix-two-tests) controls the full analogue of [(37.4.7)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-matrix-derivatives-and-limits-of-this) since $\ell\ge u$. With $B=u A'^*$, [(37.4.24)](#equation-a-common-weight-and-the-two-matrix-two-tests-2) controls $\int\ell\|A'\mathcal D_A\|_{S_2}^2dA$. In particular if

<a id="equation-a-common-weight-and-the-two-matrix-two-tests-3"></a>

$$
K_\nu(u A'^*)+K_\nu(u A A'^*)\le K,
\tag{37.4.25}
$$

 then

<a id="equation-a-common-weight-and-the-two-matrix-two-tests-4"></a>

$$
\int\ell\|(T_A X)'-A^* X'\|_{S_2}^2\,dA
                              \le C K d(X)\|X\|.
\tag{37.4.26}
$$

 Indeed $\partial\mathcal D_A=A^*X'-(T_A X)'$ and $\bar\partial\partial\mathcal D_A=A'^*X'$. Use Green for the squared norm of $\mathcal D_A$ on concentric disks tending to the unit disk. The circle term tends to zero by Hardy convergence and boundedness and continuity of $A$. Drop the nonnegative center term and the other squared derivative. The mixed term is at most $2\|X\|(\int\ell\|A'\mathcal D_A\|_{S_2}^2dA)^{1/2}$ by Green for $X$. This proves [(37.4.26)](#equation-a-common-weight-and-the-two-matrix-two-tests-4). Also $\|(T_A X)(0)\|_{S_2}\le d(X)$ by [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots).

Thus on the actual tests of [Lemma 37.4.1](#lemma-a-matrix-estimate-for-overlapping-derivative-tests) with $s\le1,\ \|M_F^*X\|\to0,\ \|X\|\le1$, these conclusions are uniform in auxiliary dimensions if the displayed constants are bounded. This follows by the homogeneous version of [(37.4.2)](#equation-a-matrix-estimate-for-overlapping-derivative-tests-the-finite-input-2). Diagonal analytic contractions satisfy [(37.4.25)](#equation-a-common-weight-and-the-two-matrix-two-tests-3) and the analogous bound for $u A'$, using the coordinate bases and the scalar Carleson embedding for $\ell |a'|^2$ of a bounded disk function $a$. In this application the embedding is for Poisson averages of absolute values, valid by the same box and maximal argument as in [Theorem 37.4.3(ii)](#part-a-common-weight-and-the-two-absolute-averages). The conclusions of [(37.4.26)](#equation-a-common-weight-and-the-two-matrix-two-tests-4) are preserved under any fixed number of matrix products satisfying the uniform condition, by $d(T_A X)\le d(X)$ and the triangle inequality. The derivative measurement also passes through such products if the individual measurements are controlled, by the product rule and $u\|A'\|\le1$.

<a id="part-a-common-weight-and-the-two-a-failure-of-absolute-averaging-for-a-product"></a>

#### (iv) A failure of absolute averaging for a product

There is a known distinction between analytic and anti-analytic embeddings for bounded analytic operator functions, see Rydhe, Corollary 1.11 [[40]](../references.md#ref-rydhe). The following calculation gives a finite test of the particular condition [(37.4.21)](#equation-a-common-weight-and-the-two-matrix-absolute-averages-2) using only polynomials. On $\mathbb C^n$ write

$$
m_i=4^i,\quad H_{ij}=1/(\pi(i-j))\quad(i\ne j),\quad H_{ii}=0,
   \quad Q(t)=\operatorname{diag}(t^{m_i}),\quad A(t)=Q(t)H Q(t),
        \qquad 1\le i,j\le n .
$$

 The matrix $H$ has norm at most one by compression of multiplication by $\mathrm i(\pi-\theta)/\pi$ in the Fourier basis on $0<\theta<2\pi$, as integration gives coefficient $1/(\pi k)$ for $k\ne0$. Use the unit Hardy column $f_i=t^{m_i}/\sqrt n$. For $t=r e^{\mathrm i\theta}$, the absolute value of component $j$ of $A'(t)^*f(t)$ equals

$$
\frac{r^{m_j-1}}{\pi\sqrt n}
      \left|\sum_{i\ne j} \frac{m_i+m_j}{i-j} r^{2m_i}\right|.
$$

 On $1/(2m_j)\le1-r\le1/m_j$ the earlier terms have one sign and magnitude in sum at least $c m_j\log j$. The later terms together are at most $C m_j$ by the convergent sum of $(1+4^h)e^{-4^h}/h$ for $h\ge1$. Also $r^{m_j-1}$ is bounded below. This gives

$$
K_\nu(u A')^2\ \ge \int u_t\|A'(t)^* f(t)\|^2dA(t)
                                      \ge c'\log^2 n
$$

 for large $n$, for every basis choice, by Poisson reproduction and $\ell\ge u$. For arithmetic checks the integral is exactly

$$
\frac1{\pi^2 n}\sum_{j=1}^n\sum_{i,k\ne j}
 \frac{(m_i+m_j)(m_k+m_j)}
 {(i-j)(k-j)(m_i+m_j+m_k)(1+m_i+m_j+m_k)} .
$$

 The values for $n=4,8,16,32,64,128$ rounded to four places are

$$
0.1353,\quad0.2869,\quad0.5194,\quad0.8408,\quad1.2553,\quad1.7649.
$$

 The lower estimate follows from the radial intervals independently of these checks. The derivative conclusion for this family follows from the three factors in [Theorem 37.4.3(iii)](#part-a-common-weight-and-the-two-two-tests). Hence the absolute averaging cost can be excessive even when the derivative conclusion holds.

<a id="part-a-common-weight-and-the-two-remaining-inference"></a>

#### (v) Remaining inference

The factorization [(37.4.18)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-2) retains cancellations which [(37.4.21)](#equation-a-common-weight-and-the-two-matrix-absolute-averages-2) discards. For example on a finite list, applying $X^*$ to the derivative packets gives $Y^*$ applied to the packets after multiplication by $V$. Duality in the Hilbert–Schmidt norm tests the resulting sum by the analytic projection of $Y$ times the pointwise adjoint of a packet sum. One can ask whether a bound there can use the analytic orientation of the derivative embedding or a controlled approximation of that sum. A direct use of [(37.4.21)](#equation-a-common-weight-and-the-two-matrix-absolute-averages-2) for all matrices fails by [Theorem 37.4.3(iv)](#part-a-common-weight-and-the-two-a-failure-of-absolute-averaging-for-a-product). All maps tested as disk matrices here act on $E$ independently of $W$. The original parent does not have this form, and neither the full inversion estimate nor a negative resolution is established.

<a id="section-rotation-averages-interval-criteria-and-bounded-completion"></a>

## 37.5. Rotation averages, interval criteria and bounded completion

Rotation averaging leads to an interval criterion at a fixed angle. For the localized columns indexed by $(j,r)$, [Lemma 37.5.2](#lemma-bounded-completion-of-the-localized-columns) gives a bounded completion agreeing through $i=j+Cr$. Beyond that index the completion adds a tail. The norm bound does not make its contribution small on the selected intervals. Control at a fixed angle and transfer from the free auxiliary factor to the multiplicity space are both unresolved.

<a id="criterion-rotation-averaging-and-an-interval-criterion-for-the-fixed-angle"></a>

### Criterion 37.5.1. Rotation averaging and an interval criterion for the fixed-angle problem

We continue [Theorem 37.4.3](#theorem-a-common-weight-and-the-two-matrix-derivative-tests) with the same normalized measures and conventions. These tests concern an auxiliary free Hilbert factor. They have no commutation conclusion for an arbitrary multiplier on the Wold multiplicity space.

<a id="part-rotation-averaging-and-an-interval-criterion-two-quantities"></a>

#### (i) Two quantities

Take an analytic contraction $A:L\to E$ on the disk, and a Hardy vector $X$ regarded as a Hilbert–Schmidt map from $\bar W$ to $H^2(E)$. Write $T_A=M_A^*$, $u=1-|t|^2,\ \ell=\log(1/|t|^2)$, and

<a id="equation-rotation-averaging-and-an-interval-criterion-for-two-quantities"></a>

$$
\begin{aligned}
  D(A,X)^2 &=\int\ell\|(T_A X)'-A(t)^*X'\|_{S_2}^2\,dA(t),\\
  P(A,X)^2 &=\int\ell u^2\|A'(t)^*X'\|_{S_2}^2\,dA(t).
 \end{aligned}
\tag{37.5.1}
$$

 Here $dA(t)$ denotes area. Each quantity is bounded by $C\|X\|$ by Green and the scalar derivative bound in all directions. Also $\|(T_A X)(0)\|_{S_2}\le d(X)$ by [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots) with the columns of $A$ and centers zero. The fixed-angle questions ask whether $D$, respectively $P$, tend to zero uniformly for $\|X\|\le1,\ d(X)\to0$, with all finite dimensions allowed to grow. For the use at $s\le1$, see [Lemma 37.4.1(i)](#part-a-matrix-estimate-for-overlapping-derivative-the-finite-input). Here we test the stronger assertion using $d$ alone.

It suffices to use polynomials and finite spaces. Truncate the vector in Hilbert norm, using $d\le\|\cdot\|$ and the preceding bounds. For polynomial $X$ take analytic polynomial Fejér means of $A$, preserving contractivity. Coefficients give convergence of $T_A X$ and dominated convergence gives the remaining terms. Finite sections suffice as well by strong convergence of orthogonal projections. In particular the zero-center observation extends from disk algebra data.

<a id="part-rotation-averaging-and-an-interval-criterion-an-average-with-a-dimension-free-linear-bound"></a>

#### (ii) An average with a dimension-free linear bound

For $A_\zeta(t)=A(\zeta t)$, $|\zeta|=1$, we have

<a id="equation-rotation-averaging-and-an-interval-criterion-for-an-average-with-a-dimension-free"></a>

$$
\int[D(A_\zeta,X)^2+P(A_\zeta,X)^2]\,dm(\zeta)
                         \le C d(X)^2.
\tag{37.5.2}
$$

 Indeed write $A=\sum A_k t^k,\ X=\sum X_n t^n$. Angular orthogonality first in $\zeta$, then in $t$, leaves the weights of $\|A_k^* X_n\|_{S_2}^2$. Both weights vanish if $k=0$ or $n=0$. For $n,k\ge1,\ p=n+k$ they are

$$
\frac{n^2}{p^2}+\mathbf 1_{n>k}\left(1-2\frac{n-k}{n}\right),
 \qquad n^2 k^2\left(\frac1{(p-1)^2}-\frac2{p^2}
                                      +\frac1{(p+1)^2}\right).
$$

 For the first weight the radial difference at $\rho=|t|$ is $(n-k)_+\rho^{n-k-1}-n\rho^{p-1}$, with zero-coefficient terms omitted. Use $\int\ell\rho^{2a-2}\,dA=1/a^2$. Both weights are at most $C\min(k/n,n/k)^2$, by direct simplification.

Fix an integer $q$ and consider $k$ with $R_k=2^q k>1/2$. For such $k$ take $a$ on radius $r_k=\exp(-1/R_k)$, and $u_k=1-r_k^2$. In [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots) use the columns of $t k_a(t) A_k$ integrated over the angle of $a$, where $k_a(t)=\sqrt{u_k}/(1-\bar a t)$. This is admissible since the angle mean of $|k_a(t)|^2$ on the boundary is one and $\sum A_k A_k^*\le I$. Take finite Riemann sums with square root weights and divide the row by $1+o(1)$ by uniform convergence for each finite data set. The tested column is paired after multiplication by one further $k_a$, so the resulting adjoint is $u_k X'(a)^* A_k$. Parseval gives

$$
\sum_{k:R_k>1/2}\sum_{n\ge1}
          u_k^2 n^2 r_k^{2n-2}\|A_k^*X_n\|_{S_2}^2\le d(X)^2.
$$

 On $2^q\le n/k<2^{q+1}$ this coefficient is bounded below by an absolute positive constant, since $n\in[R_k,2R_k)$ and $u_k R_k$ is bounded below. Sum over $q$ with weights $C2^{-2|q|}$ to get [(37.5.2)](#equation-rotation-averaging-and-an-interval-criterion-for-an-average-with-a-dimension-free). The same estimate holds without rotation whenever $X_n X_m^*=0$ for $n\ne m$, since the angular cross terms then vanish in the Hilbert–Schmidt pairing.

<a id="part-rotation-averaging-and-an-interval-criterion-exact-reduction-to-finite-lower-triangular-matrices"></a>

#### (iii) Exact reduction to finite lower triangular matrices

Take integer-graded spaces $E=\bigoplus E_i,\ L=\bigoplus L_j,\ \bar W=\bigoplus U_l$, zero outside finite sets, and lower triangular numerical matrices $H:L\to E,\ B:\bar W\to E$. Let

<a id="equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular"></a>

$$
A(t)_{ij}=t^{i-j}H_{ij},\qquad X(t)_{il}=t^{i-l}B_{il}
\tag{37.5.3}
$$

 on and below the diagonal. Their norms are $\|H\|_{\rm op},\|B\|_{S_2}$ by diagonal unitaries on the circle. For $D,P$ take respectively the two lists

<a id="equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular-2"></a>

$$
\begin{aligned}
  &\sum_{i\ge\max(j,l)} H_{ij}^*B_{il}
       [(j-l)_+\rho^{j-l-1}-(i-l)\rho^{2i-j-l-1}],\\
  &\sum_{i\ge\max(j,l)} H_{ij}^*B_{il}
       (1-\rho^2)(i-j)(i-l)\rho^{2i-j-l-2}.
 \end{aligned}
\tag{37.5.4}
$$

 Sum their squared Hilbert–Schmidt norms over $j,l$ and integrate with $2\rho\log(1/\rho^2)d\rho$ for the squares in [(37.5.1)](#equation-rotation-averaging-and-an-interval-criterion-for-two-quantities). Indeed the respective angular frequencies are $j-l-1,j-l$ and $T_A X$ comes from the lower triangle of $H^*B$. Zero-coefficient terms are always omitted.

It suffices for either fixed-angle question to use [(37.5.3)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular). Given polynomials with ungraded coefficients $A_k,X_n$, take $0\le i,j<N$, $-\deg X\le l<N$, and

$$
H_{ij}=A_{i-j},\qquad B_{il}=X_{i-l}/\sqrt N
$$

 with missing coefficients zero. The Toeplitz section is a contraction, and the Hilbert norm of the new vector is unchanged. Its $d$ is at most that of the original vector. In fact mixing the $l$ columns by the isometry with entries $M^{-1/2}\zeta^l$ over the $M$-th roots of unity, for $M>N+\deg X$, represents the new vector by horizontally adjoining

$$
M^{-1/2} J_\zeta X(\bar\zeta t),\qquad
             J_\zeta v=N^{-1/2}(\zeta^i v)_{i=0}^{N-1}.
$$

 This operation preserves the squared norms in [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots) for each test. Each summand before scaling has $d\le d(X)$ since $J_\zeta$ is a constant isometry and rotations preserve $d$.

For every $j$ with $j+\deg A<N$, summing in $l$ in either formula [(37.5.4)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular-2) gives exactly $1/N$ of the angular mean of the original squared integrand without $\ell$, for each radius. Indeed $i-j=k,\ i-l=n,\ j-l=n-k$, and all terms for each frequency occur. Thus the new squared quantity is at least $(1-\deg A/N)$ times the original. This proves the reduction on taking $N$ sufficiently large separately for each data set.

<a id="part-rotation-averaging-and-an-interval-criterion-an-interval-test-for-the-smallness-hypothesis"></a>

#### (iv) An interval test for the smallness hypothesis

Write $Z_E(z)=\operatorname{diag}(z^i I_{E_i})$ on the circle, and $P_S$ for projection onto grades in an indicated set in the appropriate space. Denote column $l$ of $B$ by $B_l:U_l\to E$. For data [(37.5.3)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular), $d(X)^2$ is the minimum trace of a positive semidefinite matrix $G$ on $E$ subject to

<a id="equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness"></a>

$$
\sum_l\left\|\sum_{b\ge l}\sqrt{1-|a|^2}\,\bar a^{\,b-l}
                                    B_l^* h_b\right\|^2
                \le \sum_b\|G^{1/2}h_b\|^2,
\tag{37.5.5}
$$

 for all $|a|<1$ and finite families $h_b=P_{\ge b}h_b$. By [(37.4.19)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots-3) one can take a measure $Z_E(t)G Z_E(t)^*dm(t)$. To see this, rotate $t$ to $\zeta t$ and undo the row rotation by $Z_E(\zeta)^*$. The vector is unchanged up to a constant right unitary, so average the transformed measures in $\zeta$. This gives the stated measure with $G=\int Z_E(t)^*d\Lambda(t)Z_E(t)$. Expand an arbitrary polynomial column as $f(t)=Z_E(t)\sum_b t^{-b} h_b$. The right side follows by Parseval, and the matching coefficient in $k_a f$ for row $i$ and column $l$ has kernel index $b-l$. This gives [(37.5.5)](#equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness), with the converse by polynomial approximation and [(37.4.17)](#equation-a-common-weight-and-the-two-matrix-factorization-of-the-low-slots).

The following simpler conditions are equivalent up to an absolute change in trace cost. For every $b$, every $h=P_{\ge b}h$ and each of the listed sets $S$, require

<a id="equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness-2"></a>

$$
\|P_S B^*h\|\le\|G^{1/2}h\|,\qquad
          S=\{b\}\quad\text{or}\quad S=[b-2r,b-r]\cap\mathbb Z,
          \quad r=1,2,\ldots.
\tag{37.5.6}
$$

 Necessity up to an absolute factor follows from $a=0$ for the singleton, and $a=\exp(-1/r)$ with $h_{b'}=h/\sqrt r$ for $b-r+1\le b'\le b$, zero otherwise. Every scalar sum multiplying $B_l^*h$ on the indicated interval is bounded below absolutely.

For sufficiency separate $b=l$ and partition the integer pairs $b>l$ into dyadic rectangles $I\times J$ as follows. Take the largest common dyadic length $s\ge1$ for which the intervals containing $b,l$ satisfy $\min I-\max J\ge s$. This gives whole rectangles since failure for the parents implies failure at all larger lengths. Throughout a selected rectangle $s\le b-l\le6s$ by the parent condition. Each interval at one scale has only a bounded number of partners. With $b_0=\min I$, the rectangle output in [(37.5.5)](#equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness) is

$$
\sqrt{1-|a|^2}\left(\bar a^{b_0-l} B_l^*
       \sum_{b\in I}\bar a^{b-b_0} h_b\right)_{l\in J}.
$$

 The sum is supported in grades $\ge b_0$. Cover $J$ by the three tests at $b_0$ for $r=s,2s,4s$. Cauchy–Schwarz bounds the displayed norm by

$$
C\sqrt{(1-|a|^2)s}\,|a|^s
       \left(\sum_{b\in I}\|G^{1/2}h_b\|^2\right)^{1/2}.
$$

 Bounded incidence gives the same estimate on the whole scale with the full input norm. The sum of the scalar factors over dyadic $s$ is bounded uniformly in $a$, by geometric summation up to $s=(1-|a|^2)^{-1}$ and exponential decay thereafter. This yields [(37.5.5)](#equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness) with an absolute multiple of $G$.

<a id="part-rotation-averaging-and-an-interval-criterion-numerical-factorization"></a>

#### (v) Numerical factorization

Let $\mathcal L$ keep the lower block triangle including the diagonal. We obtain the dimension-free equivalence

<a id="equation-rotation-averaging-and-an-interval-criterion-for-numerical-factorization"></a>

$$
\begin{gathered}
d(X)\asymp\inf\{\|V\|_{S_2}: B=\mathcal L(VY),\ V:E\to E\ \text{upper triangular}, \\
Y:\bar W\to E\ \text{lower triangular},\ \|P_{\ge b}Y P_S\|_{\rm op}\le1\ \text{in (37.5.6)}\}.
\end{gathered}
\tag{37.5.7}
$$

 For a feasible $G$ in [(37.5.6)](#equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness-2), perturb by $\epsilon I$, and use Cholesky elimination from the last grade to the first to write $G+\epsilon I=VV^*$ with $V$ upper triangular and invertible. Set $Y=\mathcal L(V^{-1}B)$. On rows $i\ge b$ and columns $l\le b$, all intermediate indices $k$ in $VY$ have $k\ge i\ge l$. Hence $\mathcal L(VY)=B$. Also $P_S B^*h=P_S Y^*V^*h$ on the tested rows, and $V^*$ maps that row tail onto itself. This gives the asserted bounds for $Y$. Let $\epsilon\downarrow0$. Conversely the same identity for $P_S B^*h$ proves [(37.5.6)](#equation-rotation-averaging-and-an-interval-criterion-for-an-interval-test-for-the-smallness-2) directly with $G=VV^*$, without any invertibility requirement.

Two checks clarify the reach. For $Y$ a contraction we have $\|B\|_{S_2}\le\|V\|_{S_2}$. But the corner tests admit $Y_{kl}=1/(k-l+1)$ for $k\ge l$ on $1,\ldots,N$, after absolute rescaling. For the interval the squared Hilbert–Schmidt norm is bounded by $(r+1)\sum_{j\ge r}(1+j)^{-2}$, and the singleton uses the full square sum. The norm of $Y$ grows at least logarithmically by testing on the constant unit vector. Thus replacing the corner bounds by full contractivity loses the issue of interactions across different distances.

The fixed-angle problem now asks for smallness of [(37.5.4)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular-2) under [(37.5.7)](#equation-rotation-averaging-and-an-interval-criterion-for-numerical-factorization) with $\|V\|_{S_2}\to0,\ \|B\|_{S_2}\le1,\ \|H\|_{\rm op}\le1$. Rotation averaging erased the cross terms within each $j,l$ sum. The first unresolved step is to control comparable positive $i-j,i-l$ in the second line using the two triangular orientations of $H^*$ and $V$. The endpoint and full corona problem remain open. The bounded completion in [Lemma 37.5.2](#lemma-bounded-completion-of-the-localized-columns) does not control the added tail in the fixed-angle test.

<a id="lemma-bounded-completion-of-the-localized-columns"></a>

### Lemma 37.5.2. Bounded completion of the localized columns

For the interval test of [(37.5.4)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular-2), we bound the completion of the columns. This addresses the bounded extension step only. It gives no smallness theorem for the unextended expression.

Let $H=(H_{ij})$ be the lower triangular contraction of [(37.5.3)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular). Take finitely many dyadic integer lengths $r\ge1$, a Lipschitz scalar function $\phi$ supported on $[a,A]$ with $0<a<A$, and an integer $C>A$. Form columns $D_q$, indexed by $q=(j,r)$ with domain $L_j$, by setting

$$
D_{iq}=\phi((i-j)/r)H_{ij},\qquad e(q)=j+Cr.
$$

 There exists a block row $G=(G_q)_q$ with operator norm bounded in terms of $a,A,C,\phi$ alone, agreeing with $D_q$ at every $i\le e(q)$.

Indeed every cut $P_{\le b} D P_{e\ge b}$ has bounded norm. Nonzero columns on the cut require $ar\le b-j\le Cr$. First replace the scalar multiplier by $\phi((b-j)/r)$. For each $j$ only boundedly many $r$ occur, so the resulting matrix is bounded by contractivity of $H$ and Cauchy–Schwarz over these copies of $L_j$. For the difference, test the adjoint against $v=(v_i)_{i\le b}$. At fixed $r$ and on the indicated $j$'s, lower triangularity restricts $i$ to $[b-Cr,b]$. A scalar entrywise Lipschitz bound alone would not control the operator norm. Instead use

$$
\phi((i-j)/r)-\phi((b-j)/r)
                 =-\int_i^b \phi'((x-j)/r)\,dx/r .
$$

 For a shell $s\le b-i<2s$ with $s\ge1$ dyadic, we integrate over length at most $2s$. At each $x$ the integrand is a row projection, the original contraction, and a diagonal multiplier on columns. The adjoint output at scale $r$ therefore has norm at most

$$
2\|\phi'\|_\infty\sum_{s\le Cr}(s/r)
                       \|P_{\{s\le b-i<2s\}}v\|.
$$

 The difference vanishes at $i=b$. Taking the square sum over $r$ gives a uniform bound since the dyadic ratio weights have finite sum over offsets. This proves the cut bound, say $K$.

For completeness take $\lambda>K$ and insert columns by decreasing $e$, in groups with common value. Suppose $U$ contains all previously completed columns and $\|U\|<\lambda$. Write $P$ for restriction to rows $i\le e$, $D_0$ for the prescribed columns on those rows, and $\Gamma=\lambda^2 I-UU^*$. Since $PU$ is still prescribed, the cut inequality gives $D_0 D_0^*<P\Gamma P^*$. Insert the columns

$$
\Gamma P^*(P\Gamma P^*)^{-1}D_0 .
$$

 They agree on the prescribed rows. After multiplication on the left by $\Gamma^{-1/2}$ the inserted block has norm less than one, by the preceding strict inequality. Hence the enlarged row still has norm less than $\lambda$, proving the assertion.

The unspecified part acts on later rows of $B$ in [(37.5.4)](#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular-2). The norm bound for $G$ does not show that this added term is small on the selected column intervals. Dropping that term would be unjustified. The fixed-angle estimate, transfer from the auxiliary factor, and full inversion are unresolved.

---

[Previous · Normal actions at the slice threshold](normal-actions-at-the-slice-threshold.md) | [Next · Power tests and norming laws](power-tests-and-norming-laws.md)
