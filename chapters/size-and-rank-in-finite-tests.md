# Chapter 33. Size and rank in finite tests

[The bidisk corona problem](../README.md) · Volume VII. Spectral estimates and analytic operator calculus

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/spectral-estimates.html#chapter-size-and-rank-in-finite-tests) · [PDF](../books/spectral-estimates.pdf#page=4) · [LaTeX](../books/spectral-estimates.tex) · [Bibliography](../references.md)

The initial estimates compare the bottom of the spectrum with the dimension of a low spectral space. The relative estimates then compare arbitrary pairs of indices. In this chapter the output singular values of the row are usually listed in increasing order. When estimating compact operators and Schatten norms we will also use decreasing order, specified at each change.

- [§33.1 The dimension of nearly singular tests](#section-the-dimension-of-nearly-singular-tests)
- [§33.2 Trace powers and probability measures](#section-trace-powers-and-probability-measures)
- [§33.3 Trace bounds](#section-trace-bounds)
- [§33.4 Removing a rank-one term](#section-removing-a-rank-one-term)
- [§33.5 A rank-one defect](#section-a-rank-one-defect)
- [§33.6 Singular value ratios](#section-singular-value-ratios)
- [§33.7 Spectral estimates on finite tests](#section-spectral-estimates-on-finite-tests)
- [§33.8 The logarithmic exponent in finite tests](#section-the-logarithmic-exponent-in-finite-tests)

<a id="section-the-dimension-of-nearly-singular-tests"></a>

## 33.1. The dimension of nearly singular tests

Let $d_r$ count singular directions below a positive level $r$. When $d_r$ is finite, the lower estimate depends on $\log(1+d_r)$ with an exponent below one. A small minimum therefore requires a large low spectral space even if the full test is infinite dimensional.

Let $F=(f_1,\ldots,f_m)$ be a holomorphic row with $\delta\le |F|\le1$ on $\mathbb D^2$. Take any pair of commuting strict contractions $X,Y$ on a nonzero Hilbert space $H$. Write

$$
T=F(X,Y):H^m\to H,\quad S=(TT^*)^{1/2},\quad
             s=\inf_{{\left\|x\right\|}=1}{\left\|T^* x\right\|},\quad
             d_r=\dim {\bf1}_{[0,r)}(S)H .
$$

 Use Euclidean vector norms. Constants $c,C>0$ and $0<\alpha<1$ below depend only on $m,\delta$.

<a id="theorem-the-dimension-of-nearly-singular-tests"></a>

#### Theorem 33.1.1.

 For any $0<r\le1$ with $d_r<\infty$,

<a id="equation-the-dimension-of-nearly-singular-tests"></a>

$$
\boxed{\quad
           s\ \ge\ \frac{c r}{(1+\log(1+d_r))^\alpha}.
                    \quad}
\tag{33.1.1}
$$

 In particular, for fixed $r$, a small value of $s$ requires at least

$$
\exp\big((c r/s)^{1/\alpha}-1\big)-1
$$

 singular values below $r$, counted on the output space. Here $1/\alpha>1$. For finite matrices one can replace $d_r$ by the full dimension and take $r=1$.

A lower bound for $s$ independent of dimension is equivalent to the uniform bidisk corona theorem. We include the equivalence and its finite interpolation version. The estimate [(33.1.1)](#equation-the-dimension-of-nearly-singular-tests) still depends on dimension.

**Main analytic step.** Adding one arbitrary finite Blaschke product $B(z)$ to a row reduces its corona cost to at most $C(1+\log(1+\deg B))^\alpha$. The zeros may repeat or approach the circle. A topological argument chooses $B$ to remove the small spectral subspace for a given test vector.

<a id="subsection-the-dimension-of-nearly-singular-tests-a-generator-of-arbitrary-finite-degree"></a>

### (i) A generator of arbitrary finite degree

In the next theorem we use a lower bound on the augmented row. A finite Blaschke product of degree $D$ is a unimodular constant times $\prod_{j=1}^D (z-a_j)/(1-\bar a_j z)$, with all $a_j\in{\mathbb D}$.

<a id="theorem-a-generator-of-arbitrary-finite-degree"></a>

#### Theorem 33.1.2.

 Suppose ${\mathcal F}=(B(z),F(z,w))$ where $B$ is as above, ${\left\|F\right\|_{\infty}}\le1$, and $\max(|B|,|F|)\ge\delta>0$. There is a bounded analytic column $G$ with

<a id="equation-the-dimension-of-nearly-singular-tests-a-generator-of-arbitrary-finite-degree"></a>

$$
\boxed{\quad {\mathcal F} G=1,\qquad
                  {\left\|G\right\|_{\infty}}\le C(1+\log(1+D))^\alpha.\quad}
\tag{33.1.2}
$$

 The same result holds in the other variable. In particular it applies when $B$ is one of the original generators.

For $B=z^D$ a bound of this type follows from the power construction [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2), [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm), [(8.5.2)](delayed-division-and-powers.md#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-2). Here we give a proof that handles an arbitrary configuration with the same dependence on the degree. We partition by a function of all the zeros and use the separation estimate from that argument. The necessary details are included below.

**Plan of the proof.** First construct a smooth inverse $a$ holomorphic in $w$. Its derivative in $\bar z$ costs $O(1/(1-|z|))$ and vanishes where $B$ is large. The region of possible variation splits into $O(1+\log D)$ layers. The derivative on each layer has a bounded solution operator for the disk equation.

To save a power over summing the bounds, we construct holomorphic scalars encoding successive cutoffs. Both a difference across one layer and a product comparing two ordered cutoffs have bounded lifts through ${\mathcal F}$. A Hilbert space argument then gives the exponent $\alpha<1$.

For $D=0$ use the reciprocal of the constant generator. Henceforth $D\ge1$, $0<\delta\le1$, and all implicit constants in [§33.1(ii)](#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer)–[§33.1(vii)](#subsection-the-dimension-of-nearly-singular-tests-from-the-lifts-to-one-solution) may depend on $m,\delta$.

<a id="subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer"></a>

### (ii) The bounded correction used on each layer

Use the disk correction in [§18.5(ii)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-bounded-correction-used-on-each-layer), with ordinary planar area and $d(z)=1-|z|$. The estimate [(18.5.2)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-bounded-correction-used-on-each) applies with the admissible density specified there.

<a id="subsection-the-dimension-of-nearly-singular-tests-solving-locally-in-the-other-variable"></a>

### (iii) Solving locally in the other variable

We construct a bounded smooth column $a$, holomorphic in $w$, such that

<a id="equation-the-dimension-of-nearly-singular-tests-solving-locally-in-the-other-variable"></a>

$$
{\mathcal F} a=1,\qquad |{\partial_{\bar z}} a|\le C/d(z),\qquad
                         {\partial_{\bar z}} a=0\text{ on }|B|>3\delta/4 .
\tag{33.1.3}
$$

 On $|B(z)|<\delta$, the row $F(z,\cdot)$ has lower bound $\delta$. At each such center $z$ take a bounded holomorphic inverse column in $w$ with a common bound $K_0$ by Carleson's disk theorem [[11]](../references.md#ref-carleson-corona).

Here are details ensuring a uniform smooth choice. At each center the fixed column $b$ satisfies ${\left\|F(v,\cdot)b-1\right\|_{\infty}}<1/8$ for nearby $v$ by Cauchy's inequality. Cover $\{|B|<\delta\}$ by countably many of these open sets. Assign to $v$ the column $b_v$ from the first set containing it, extending by zero off the union.

Take a nonnegative smooth kernel of integral one supported in the unit disk, and average $b_v$ in the variable $v$ with this kernel centered at $z$, of radius $s(1-|z|^2)$. For $|B(z)|<7\delta/8$ and small fixed $s>0$, all sampled $v$ have $|B(v)|<\delta$ and ${\left\|(F(z,\cdot)-F(v,\cdot)) b_v\right\|_{\infty}}<1/8$ by Cauchy's estimate. The average $b_*$ has $|F b_*-1|\le1/4$, and its real first derivatives in $z$ have norm at most $C/d(z)$ by differentiating the kernel.

Use $a=(0,b_*/(F b_*))^t$ in block notation where $|B|\le\delta/2$. Blend it with the column whose only nonzero entry is $1/B$ in the first place, using a smooth function of $|B|^2$ reaching the second column by $|B|=3\delta/4$. Cauchy's estimate on $B$ proves [(33.1.3)](#equation-the-dimension-of-nearly-singular-tests-solving-locally-in-the-other-variable). No partition in $w$ is necessary.

<a id="subsection-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of-the-zeros"></a>

### (iv) Counting by a smooth function of the zeros

For $a\in{\mathbb D}$ define

$$
h_a(z)=\left(\frac{1-|z|^2}{|1-\bar a z|}\right)^{1/2},
           \qquad H(z)=\sum_{j=1}^D h_{a_j}(z).
$$

 We use the letter $H$ locally for this scalar function. Each term is at most $\sqrt2$ and has gradient at most $C h_a(z)/d(z)$, by logarithmic differentiation. Thus

$$
0<H\le\sqrt2 D,\qquad |\nabla H|\le C H/d(z).
$$

 Also

<a id="equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of"></a>

$$
1-|B(z)|^2\le
      \sum_{j=1}^D\frac{(1-|a_j|^2)(1-|z|^2)}
                             {|1-\bar a_j z|^2}
                           \le 2\sqrt2\,H(z).
\tag{33.1.4}
$$

 Here $1-|a|^2\le2|1-\bar a z|$. Fix a numerical $t_*>0$ so small that $H\ge4t_*$ on $|B|\le3/4$.

Let $z_I$ have the central angle of $I$ and $d(z_I)=|I|$. We claim

<a id="equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of-2"></a>

$$
\int_{Q_I}\frac{H(z)}{d(z)}\,dA(z)
                              \le C |I| H(z_I).
\tag{33.1.5}
$$

 It suffices to prove this for one term. For $1-|I|\le r<1$,

$$
\int_I |1-\bar a r\zeta|^{-1/2}\,dm(\zeta)
                  \le C |I| |1-\bar a z_I|^{-1/2} ,
$$

 where $m$ is normalized angular measure. If $|1-\bar a z_I|>20|I|$, compare the denominators by the triangle inequality. Otherwise it suffices to bound the integral by $C\sqrt{|I|}$. For $|a|r\le1/2$ this is immediate. In the other case use the inverse square root of angular distance to $a/|a|$ as a majorant up to a constant. Integrating $(1-r)^{-1/2}$ in the radial variable proves [(33.1.5)](#equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of-2).

<a id="subsection-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level"></a>

### (v) One common bound at every level

<a id="lemma-one-common-bound-at-every-level"></a>

#### Lemma 33.1.3.

 For every $t>0$ the density

<a id="equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level"></a>

$$
d(z)^{-1}{\bf1}_{\{t\le H(z)\le4t\}}
\tag{33.1.6}
$$

 satisfies [(18.5.2)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-bounded-correction-used-on-each) with an absolute bound.

**Proof.** Fix $I$. Bisect its angular interval recursively and use the top halves of the resulting boxes, of depths between $|J|/2$ and $|J|$. On each top half $H$ is comparable to $H(z_J)$. Indeed a radial segment and an arc there have total length $O(|J|)$, so integrate the bound for $|\nabla\log H|$. This also works at the full circle by a radial path from zero.

Select maximal subintervals $J$ of this tree with $H(z_J)\le C_1 t$. For sufficiently large absolute $C_1$, every top half meeting the set in [(33.1.6)](#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level) lies below one of the selected intervals. These intervals have disjoint interiors. On each $Q_J$, bound [(33.1.6)](#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level) by $H/(td(z))$ and apply [(33.1.5)](#equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of-2). The result is at most $C |J|$, proving the lemma on summing. $\square$

Choose a smooth decreasing function $\psi$ on $[0,\infty)$, one on $[0,1]$ and zero on $[2,\infty)$. Put $\chi_0=0$ and

$$
t_j=2^{j-1}t_*,\qquad
      \chi_j(z)=\psi(H(z)/t_j),\qquad 1\le j\le l ,
$$

 ending at the first $t_l\ge\sqrt2 D$. Thus $\chi_l=1$ and $l\le C(1+\log(1+D))$. The derivatives of every individual cutoff are bounded by a fixed multiple of [(33.1.6)](#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level), with $t=t_j$. The difference $\chi_{j+1}-\chi_j$, $j\ge1$, vanishes outside the corresponding layer in [(33.1.6)](#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level). For $j=0$, $\chi_1$ vanishes where ${\partial_{\bar z}} a$ can be nonzero by [(33.1.3)](#equation-the-dimension-of-nearly-singular-tests-solving-locally-in-the-other-variable), [(33.1.4)](#equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of). Finally $\chi_i(1-\chi_j)=0$ for $i<j$, and for $i=j\ge1$ the product is supported in the layer at $t_i$.

<a id="subsection-the-dimension-of-nearly-singular-tests-uniform-lifts-of-differences-and-products"></a>

### (vi) Uniform lifts of differences and products

Use the disk integral of [§33.1(ii)](#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer) to choose bounded columns $u_j$, holomorphic in $w$, solving

$$
{\partial_{\bar z}} u_j=a\,{\partial_{\bar z}}\chi_j,\qquad
           b_j=\chi_j-{\mathcal F} u_j,\qquad u_0=u_l=0 .
$$

 The $b_j$ are bounded analytic scalars, $b_0=0,\ b_l=1$. All bounds are independent of $D$. These calculations with smooth data can be done locally with smooth representatives. For instance subtract a local smooth Cauchy solution in $z$ holomorphic in $w$, leaving a holomorphic remainder.

A lift of $h$ means an analytic column $V$ with ${\mathcal F} V=h$. We claim uniform lift bounds for the scalars

<a id="equation-the-dimension-of-nearly-singular-tests-uniform-lifts-of-differences-and-products"></a>

$$
b_{j+1}-b_j,\qquad b_i(1-b_j)\quad(i\le j).
\tag{33.1.7}
$$

 For the difference start with the smooth column

$$
W=(\chi_{j+1}-\chi_j)a-u_{j+1}+u_j .
$$

 Then ${\mathcal F} W=b_{j+1}-b_j$, and ${\partial_{\bar z}} W=(\chi_{j+1}-\chi_j){\partial_{\bar z}} a$ is controlled by [(33.1.6)](#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level) or vanishes. For the product start with

$$
W=\chi_i(1-\chi_j)a-(1-\chi_j)u_i+\chi_i u_j
                                       -({\mathcal F} u_i)u_j .
$$

 Expansion gives ${\mathcal F} W=b_i(1-b_j)$. Its derivative is controlled by a constant times the sum of the two layer densities at the indices in question, omitting index zero. This uses the final property in [§33.1(v)](#subsection-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level) for the derivative of $a$.

In either case set $v={\partial_{\bar z}} W$, so ${\mathcal F} v=0$. Use [§33.1(ii)](#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer) on $a_k v_s-a_s v_k$ to obtain a uniformly bounded skew matrix $U$, holomorphic in $w$, with ${\partial_{\bar z}} U=a v^t-v a^t$. Then $W-({\mathcal F} U)^t$ has zero ${\partial_{\bar z}}$-derivative and the same pairing with ${\mathcal F}$. This proves [(33.1.7)](#equation-the-dimension-of-nearly-singular-tests-uniform-lifts-of-differences-and-products). $\square$

<a id="subsection-the-dimension-of-nearly-singular-tests-from-the-lifts-to-one-solution"></a>

### (vii) From the lifts to one solution

Apply the adjacent-sum estimate of [§18.5(vii)](selection-composition-and-retractions.md#subsection-changing-local-solutions-separating-adjacent-sums) to the lifts [(33.1.7)](#equation-the-dimension-of-nearly-singular-tests-uniform-lifts-of-differences-and-products). In that estimate the number of layers is $l$ and the column length is $m+1$. Take $K\ge1$ to bound both the $b_j$ and their lifts, and take the exponent $\alpha$ in [(18.5.8)](selection-composition-and-retractions.md#equation-changing-local-solutions-separating-adjacent-sums). The estimate gives $\|x\|\le32K l^\alpha\|R^*x\|$. The compact-set separation argument of [§18.5(viii)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-same-column-for-all-points) then gives a single bounded analytic solution of norm at most $32K l^\alpha$. The estimate on $l$ proves [Theorem 33.1.2](#theorem-a-generator-of-arbitrary-finite-degree). The hypotheses on lifts extend to every ordered pair of layers. Adjacent differences alone would only give a first power of $l$.

<a id="subsection-the-dimension-of-nearly-singular-tests-making-finitely-many-quantities-vanish"></a>

### (viii) Making finitely many quantities vanish

<a id="lemma-making-finitely-many-quantities-vanish"></a>

#### Lemma 33.1.4.

 Let $X$ be a strict contraction, $x\in H$, and $E\subset H$ a subspace of finite dimension $d$. There exists a finite Blaschke product $B$ of degree at most $d$ such that

<a id="equation-the-dimension-of-nearly-singular-tests-making-finitely-many-quantities-vanish"></a>

$$
B(X)^*x\perp E .
\tag{33.1.8}
$$

**Proof.** When $d=0$ take $B=1$. For $p$ on the coefficient unit sphere of polynomials of degree at most $d$, factor $p=B_p O_p$ into a finite Blaschke product and a polynomial with no zeros in ${\mathbb D}$, normalized by $O_p(0)>0$. This follows by reflecting the interior zeros. Zeros on the circle stay in $O_p$. Uniqueness gives $B_{-p}=-B_p$.

The map $p\mapsto B_p$ is continuous for locally uniform convergence. Indeed for $p_j\to p$, the coefficients of $O_{p_j}$ are bounded by the circle bound $|O_{p_j}|=|p_j|$. Any subsequence has a further coefficient limit $O$ with $|O|=|p|$ on the circle, nonzero as a polynomial. By Hurwitz it is zero-free in ${\mathbb D}$, and $O(0)>0$. Thus $O=O_p$. For the uniqueness, common boundary zeros cancel with equal orders and the ratio and its reciprocal are bounded by one by the maximum principle. Dividing proves the continuity of the inner factors.

The map $p\mapsto P_E B_p(X)^* x$ is continuous, since ${\left\|X\right\|}<1$ and the coefficient tails are uniformly controlled by a geometric series. It is an odd map from $S^{2d+1}$ to $\mathbb R^{2d}$ after identifying $E$ with $\mathbb C^d$. By the Borsuk–Ulam theorem [[43]](../references.md#ref-taylor) it has a zero, proving [(33.1.8)](#equation-the-dimension-of-nearly-singular-tests-making-finitely-many-quantities-vanish). $\square$

The degree in this step depends on the dimension of the output being removed. It does not involve the size of the full Hilbert space or any polynomial degrees of $F$.

<a id="subsection-the-dimension-of-nearly-singular-tests-forcing-a-vector-out-of-the-small-spectrum"></a>

### (ix) Forcing a vector out of the small spectrum

Let $x$ be an arbitrary unit vector in $H$, let $E={\bf1}_{[0,r)}(S)H$, and assume $d_r<\infty$. Choose $B$ by [Lemma 33.1.4](#lemma-making-finitely-many-quantities-vanish) and write $v=B(X)^*x$. For commuting contractions, the von Neumann inequality of Andô [[15]](../references.md#ref-das-sarkar-dilations) gives a contractive bidisk polynomial calculus. For strict contractions it gives the same bound for bounded holomorphic functions by dilation and Taylor approximation. We need only the scalar inequality. The corresponding one-variable bound gives ${\left\|B(X)\right\|}\le1$.

Since the adjoints of $B(X)$ and $f_i(X,Y)$ commute,

<a id="equation-the-dimension-of-nearly-singular-tests-forcing-a-vector-out-of-the"></a>

$$
r{\left\|v\right\|}\le{\left\|T^*v\right\|}
            =\left(\sum_i\left\|B(X)^* f_i(X,Y)^*x\right\|^2\right)^{1/2}
            \le{\left\|T^*x\right\|}.
\tag{33.1.9}
$$

 Apply [Theorem 33.1.2](#theorem-a-generator-of-arbitrary-finite-degree) to $(B,F)$. We obtain

$$
B h+F G=1,\qquad
    {\left\|(h,G)\right\|_{\infty}}\le C(1+\log(1+d_r))^\alpha=:L .
$$

 Evaluate at $X,Y$, take adjoints and apply to $x$. By [(33.1.9)](#equation-the-dimension-of-nearly-singular-tests-forcing-a-vector-out-of-the) and the contractive calculus,

$$
1\le L{\left\|v\right\|}+\sqrt m L{\left\|T^*x\right\|}
                  \le L(1/r+\sqrt m){\left\|T^*x\right\|}.
$$

 Take the infimum in $x$ to obtain [(33.1.1)](#equation-the-dimension-of-nearly-singular-tests). $\square$

**Finite matrices of norm one.** For polynomial $F$ the bound with the full dimension remains valid without strictness, by applying it to $\rho X,\rho Y$ and letting $\rho\uparrow1$. The finer bound also holds with $d_r$ as stated. Use a smaller $r'<r$, so by continuity at most $d_r$ singular values lie below $r'$ in the approximants. Then let $r'\uparrow r$. The same conclusion holds for $F$ in the bidisk algebra.

<a id="subsection-the-dimension-of-nearly-singular-tests-no-rapid-increase-of-the-small-singular-values"></a>

### (x) No rapid increase of the small singular values

Write the singular values on the output space of a finite test as

$$
s_1\le s_2\le\cdots\le s_n.
$$

 There is a comparison starting at any index, with constants independent of the starting index. If $j,k\ge1$, $j+k\le n$, then

<a id="equation-the-dimension-of-nearly-singular-tests-no-rapid-increase-of-the-small"></a>

$$
\boxed{\quad s_{j+k}\le
                     C(1+\log(1+k))^\alpha s_j .\quad}
\tag{33.1.10}
$$

 As before, the data may be bounded analytic for strict contractions and continuous up to the boundary for arbitrary contractions.

**A variant of [Lemma 33.1.4](#lemma-making-finitely-many-quantities-vanish).** Let $L,E\subset H$ have dimensions $j,j+k-1$, respectively. There exist a unit $x\in L$ and a Blaschke product $B$ of degree at most $k$ with $B(X)^* x\perp E$.

Indeed consider $A(p,x)=P_E B_p(X)^* x$ for $p$ on the coefficient sphere of degree at most $k$ and $x$ on the unit sphere of $L$. It is continuous by [Lemma 33.1.4](#lemma-making-finitely-many-quantities-vanish) and

$$
A(\zeta p,\xi x)=\bar\zeta\xi A(p,x)
                             \qquad (\zeta,\xi\in{\mathbb T}).
$$

 If nowhere zero, it gives a map $\mathbb{CP}^{k}\times\mathbb{CP}^{j-1}       \to\mathbb{CP}^{j+k-2}$. The pullback of the tautological line is the tensor product of the conjugate first tautological line and the second one, by the displayed transformation law. Its first Chern class is therefore $\pm(h_1-h_2)$, using the standard degree-two generators on the two factors. Its $(j+k-1)$-st power is nonzero. In $\mathbb Z[h_1,h_2]/(h_1^{k+1},h_2^j)$ the surviving term is a nonzero integer times $h_1^k h_2^{j-1}$. This contradicts vanishing in that degree on the target. For a point factor use $h_i=0$ with zeroth power one. This proves the variant.

Take $L,E$ spanned by the first $j,j+k-1$ singular vectors of $S$, respectively. Repeat [(33.1.9)](#equation-the-dimension-of-nearly-singular-tests-forcing-a-vector-out-of-the) with $r=s_{j+k}$, using ${\left\|T^*x\right\|}\le s_j$ and $r\le\sqrt m$ for the last inequality up to a constant. This proves [(33.1.10)](#equation-the-dimension-of-nearly-singular-tests-no-rapid-increase-of-the-small), including by continuity in the non-strict case. $\square$

<a id="subsection-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence"></a>

### (xi) A finite interpolation equivalence

Fix $n\ge1$. For this paragraph take a fixed bounded holomorphic row $F$, with no normalization needed, and a number $\kappa>0$.

<a id="proposition-a-finite-interpolation-equivalence"></a>

#### Proposition 33.1.5.

 The following are equivalent.

1. For all commuting strict contractions $X,Y$ acting in dimension at most $n$, the bound ${\left\|F(X,Y)^*x\right\|}\ge\kappa{\left\|x\right\|}$ holds for every vector $x$.

2. At every set of at most $n$ points of the bidisk, one can find an analytic column $G$ on the whole bidisk with ${\left\|G\right\|_{\infty}}\le1/\kappa$ and $FG=1$ at those points.

For the use in the full problem only the forward implication is needed. We give that implication, and verify the converse by approximation of commuting pairs in [§33.1(xiii)](#subsection-the-dimension-of-nearly-singular-tests-approximating-the-commuting-matrices) and the argument following it.

**A positive cone.** Write the points as $(z_i,w_i)$, and set $F_i=F(z_i,w_i)$. We first show there are positive semidefinite matrices $A,B$ with

<a id="equation-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence"></a>

$$
F_i F_j^*-\kappa^2=
       (1-z_i\bar z_j) A_{ij}+(1-w_i\bar w_j) B_{ij}.
\tag{33.1.11}
$$

 This is the usual finite Agler kernel argument. The cone of possible right sides is closed. Bounded diagonals of the sum force bounded diagonals in $A,B$, hence bounded entries, so one can extract subsequential limits.

If [(33.1.11)](#equation-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence) fails, separation gives a Hermitian matrix $K$ such that the functional $M\mapsto\sum_{i,j} M_{ij} K_{ij}$ is negative on the left matrix and nonnegative on the cone. Testing rank-one matrices gives

$$
[(1-z_i\bar z_j)K_{ij}]\ge0,\qquad
         [(1-w_i\bar w_j)K_{ij}]\ge0.
$$

 Entrywise multiplication of the first matrix by the positive Szegő matrix $[(1-z_i\bar z_j)^{-1}]$ shows $K\ge0$. Adding a small positive multiple of the identity to $K$ preserves strict negativity and makes all three matrices positive definite.

<a id="subsection-the-dimension-of-nearly-singular-tests-from-a-row-bound-to-a-column"></a>

### (xii) From a row bound to a column

Take independent vectors $x_i$ with $x_i^*x_j=K_{ij}$. On their span define the commuting adjoints $X^*x_i=\bar z_i x_i,\ Y^*x_i=\bar w_i x_i$. The strict inequalities in [§33.1(xi)](#subsection-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence) give strict contractions. With $x=\sum_i x_i$, the separation inequality is precisely

$$
\left\|F(X,Y)^* x\right\|^2-\kappa^2\left\|x\right\|^2<0,
$$

 contradicting the operator bound. This proves [(33.1.11)](#equation-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence).

Write $A_{ij}=a_i^*a_j,\ B_{ij}=b_i^*b_j$ in two finite dimensional spaces. Let $v_i=(a_i,b_i)^t$ denote the block column and $Z(z,w)=\operatorname{diag}(zI,wI)$ on their sum. By [(33.1.11)](#equation-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence) the assignment

$$
\binom{F_i^*}{ Z(z_i,w_i)^* v_i}
                      \longmapsto \binom{\kappa}{v_i}
$$

 preserves Gram matrices. It gives an isometry on the initial span. Extend by zero on its orthogonal complement to obtain a contraction $U=\left(\begin{smallmatrix}A_0&B_0\\C_0&D_0 \end{smallmatrix}\right)$. Solving the second block equation and substituting in the first gives $F_i V(z_i,w_i)=\kappa$, where

$$
V=A_0^*+C_0^*(I-ZD_0^*)^{-1} Z B_0^*.
$$

 This is an analytic column on the bidisk. It has norm at most one. Indeed with $h=(I-ZD_0^*)^{-1} Z B_0^*$, write $k=B_0^*+D_0^* h$. Then $h=Z k$ and $U^*(1,h)^t=(V,k)^t$. Contractivity gives $|V|^2+\left\|k\right\|^2\le1+\left\|h\right\|^2\le1+\left\|k\right\|^2$.

Use $G=V/\kappa$ to obtain the stated interpolation. In particular [Theorem 33.1.1](#theorem-the-dimension-of-nearly-singular-tests) gives a norm bound of $C(1+\log(1+n))^\alpha$ on arbitrary sets of at most $n$ points under the original lower and upper row bounds.

<a id="subsection-the-dimension-of-nearly-singular-tests-approximating-the-commuting-matrices"></a>

### (xiii) Approximating the commuting matrices

Here is a short proof of the matrix approximation used below. Call a matrix cyclic if some vector and its first $n-1$ successive images form a basis of its $n$-dimensional space. The commutant of a cyclic matrix consists of its polynomials, since a commuting matrix is determined by its value on a cyclic vector and one can match that value by a polynomial.

For a commuting pair $X,Y$ there is a cyclic matrix $C$ commuting with $Y$. Take a Jordan basis for $Y$ and on each Jordan block retain the nilpotent part but use a different scalar eigenvalue for every block. The sum of cyclic vectors for the individual blocks is cyclic for the resulting matrix, by polynomial interpolation modulo the pairwise coprime powers of the linear factors. For this same vector the determinant testing cyclicity of $X+t C$ is a polynomial with nonzero leading coefficient. Thus there are arbitrarily small $t$ for which $X+t C$ is cyclic and commutes with $Y$.

Consequently $Y=p(X+t C)$ for some polynomial $p$. For each fixed such $t$, approximate $X+t C$ by matrices $A$ with distinct eigenvalues, using triangular form and perturbing its diagonal. The pairs $A,p(A)$ are simultaneously diagonalizable. By choosing the approximations after choosing $t$, these pairs can be made arbitrarily close to $X,Y$. Strict contractions stay strict.

On each diagonalizable approximant, apply the interpolation statement to the at most $n$ joint eigenvalue pairs. Then $F(A,p(A))G(A,p(A))=I$. For the column norm use the complete version of Andô's inequality. It follows at once by compressing the column evaluated at a commuting unitary dilation, and then using radial approximants for bounded analytic functions. Thus ${\left\|G(A,p(A))\right\|}\le1/\kappa$ and the adjoint row has lower bound $\kappa$. Passing to the limit uses continuity of the calculus at the given strict contractions. This proves [Proposition 33.1.5](#proposition-a-finite-interpolation-equivalence). $\square$

<a id="subsection-the-dimension-of-nearly-singular-tests-what-would-suffice-for-the-full-problem"></a>

### (xiv) What would suffice for the full problem?

If a bound in [Proposition 33.1.5](#proposition-a-finite-interpolation-equivalence) holds for all $n$ with the same $\kappa>0$, use a countable dense set of points, taking successive initial subsets and then a normal limit of the solution columns. This gives $FG=1$ on the bidisk by continuity. Conversely a bounded analytic solution of norm at most $1/\kappa$ solves every finite interpolation problem. Thus for a fixed row the exact identity is

$$
\inf_{X,Y}s\big(F(X,Y)\big)=
                    \left(\inf_{FG=1}{\left\|G\right\|_{\infty}}\right)^{-1},
$$

 where the left side uses all finite commuting strict contractions and $1/\infty=0$.

**Consequence for a bad sequence.** If no uniform bound holds at a fixed $m,\delta$, then there are rows and finite tests with $s_1\downarrow0$. One can take the pairs simultaneously diagonalizable by the separation construction. For every fixed $0<r\le1$ the numbers $d_r$ must grow at least as fast as the lower bound in [§33.1](#section-the-dimension-of-nearly-singular-tests). Moreover [(33.1.10)](#equation-the-dimension-of-nearly-singular-tests-no-rapid-increase-of-the-small) forces a long interval of small singular values above *each* sufficiently small one. For example, if $s_j>0$ and $s_{j+k}\ge r$, then

$$
k\ge\exp\big((r/(C s_j))^{1/\alpha}-1\big)-1 .
$$

**Related formulation.** The single singular generator in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) can be added to a row and the same restrictions then apply to the resulting finite tests whenever the augmented row has the stated pointwise lower bound. The power saving in [Theorem 33.1.2](#theorem-a-generator-of-arbitrary-finite-degree) uses the same Hilbert space argument as the estimate for small fractional powers of that generator.

The estimates do not exclude arbitrarily long intervals of small singular values on successively larger spaces. In particular the constants in the interpolation theorem proved here cannot yet be taken independent of $n$.

<a id="section-trace-powers-and-probability-measures"></a>

## 33.2. Trace powers and probability measures

Under failure for pairs an analytic trace, a continuous symbol and a probability satisfy joint estimates. Omitting a disk in the trace parameter leads to a symbol far from the algebra whose square and cube are close to it. The omission is an additional condition.

Let $A=A(\mathbb D^2)$ be the bidisk algebra on $K=\overline{\mathbb D}^2$. For a row $F=(f_1,f_2)\in A^2$ with $\delta\le |F|\le2$ on $K$, set

$$
\mathfrak c_F(g)=\inf_{Y\in A^2,\ FY=g}{\left\|Y\right\|_{\infty}},\qquad M=\mathfrak c_F(1).
$$

 Use Euclidean norms. Suppose the uniform corona estimate for pairs fails. For a suitable fixed $\delta>0$ there is a sequence with $M\to\infty$, analytic functions $T\in A$, continuous $h$ on $K$, and probabilities $\mu$ on $\mathbb T^2$ with the following properties.

$$
\begin{aligned}
   &{\left\|T\right\|_{\infty}}\le C_\delta(1+\log M)(1+\log(1+\log M))^2,\qquad
       \left\|h\right\|_{C(\mathbb T^2)}\le1,\\
   &\boxed{\quad\mathfrak c_F(T^j)\le \frac{C_\delta M}{j+1},\qquad
      \int aT^j{\,d}\mu=\frac{1}{j+1}\int ah^j{\,d}\mu+
                  O(M^{-1+b+o(1)}){\left\|a\right\|_{\infty}} .\quad}
\end{aligned}
$$

 These estimates hold for every $a\in A$ and every integer $0\le j\le b\log M/\log\log M$ with fixed $0<b<1$. The function $h$ has distance $1-o(1)$ from the algebra on the torus. The function $T$ comes from the first derivatives of solutions for constant shifts of $F$.

<a id="corollary-omission-of-a-disk-and-distance-to-the-algebra"></a>

#### Corollary 33.2.1. Omission of a disk and distance to the algebra (conditional)

 If $T$ misses a disk of fixed radius with bounded center, one obtains a bounded function remaining a fixed distance from $A$ whose square and cube approach $A$. This persists under large controlled changes of $T$ in the ideal of $F$. [§33.2(viii)](#subsection-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-norm)–[§33.2(xi)](#subsection-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-bounded-sequences) give a dichotomy and the precise bounds.

**Scope.** These necessary conditions concern pairs. [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate) allows a fixed additional generator in testing the full problem, with arbitrary finite lengths. The argument here uses a two by two determinant. It leaves both the pair problem and the full theorem open.

<a id="subsection-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations"></a>

### (i) Rows with controlled constant perturbations

Put $L=L(M)=(1+\log M)(1+\log(1+\log M))^2$ for $M\ge1$. All constants denoted by $C$ can depend on $\delta$. The characters of $A$ are evaluations on $K$, by polynomial density and the bounds on both coordinates. Thus $M$ is finite. An upper bound on $M$ can also be obtained from any bounded analytic solution in the open bidisk, up to arbitrarily small loss. Dilate that solution and divide by its pairing with $F$, which tends uniformly to one.

Suppose there is no uniform bound in the open bidisk for normalized data with a fixed positive lower bound. There are starting rows $F_0\in A^2$ with $2\delta\le |F_0|\le1$ for some $0<\delta\le1/2$ and with arbitrarily large cost. Indeed otherwise one could solve for all dilations of the open-bidisk data and use normal families.

**Selection.** We can arrange that

<a id="equation-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations"></a>

$$
\sup_{|\lambda|_\infty\le r}M(F+\lambda)\le 2M(F),\qquad
   M(F)=M,\qquad r=1/L(M)\le\delta/8 .
\tag{33.2.1}
$$

 Here $\lambda\in\mathbb C^2$ is a constant row and $|\lambda|_\infty$ is its largest coordinate modulus. If the bound fails, translate by such a row to more than double the current cost. The total Euclidean displacement is at most

$$
\sqrt2\sum_{j\ge0} L(2^j M(F_0))^{-1}=o(1)
                                      \quad(M(F_0)\to\infty),
$$

 by the integral test. In particular all translates remain in $\delta\le |F|\le 2$. For each fixed starting row the cost is bounded on this compact ball of constant shifts. In fact a solution $Y$ at one shift gives the solution $Y/(1+\Delta\lambda\,Y)$ at a nearby shift. The process therefore terminates, giving [(33.2.1)](#equation-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations).

We recall the needed construction from [§28.6](finite-tests-and-polynomial-relations.md#section-approximate-squares-and-cubes) so that the normalizations in this section can be checked directly.

<a id="subsection-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts"></a>

### (ii) Lifting the dependence on the shifts

There is a holomorphic map $\lambda\mapsto Y(\lambda)\in A^2$ on $|\lambda|_\infty<r$, with

<a id="equation-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts"></a>

$$
(F+\lambda)Y(\lambda)=1,\qquad
     \sup_{|\lambda|_\infty\le r/2}{\left\|Y(\lambda)\right\|_{\infty}}\le C M,
                \qquad {\left\|Y(0)\right\|_{\infty}}\le2M .
\tag{33.2.2}
$$

 For its construction let

$$
p=F^*/|F|^2,\quad p_\lambda=p/(1+\lambda p),\quad
  J_\lambda=(-f_2-\lambda_2,f_1+\lambda_1)^{\mathsf T}.
$$

 Here $p_\lambda$ is a continuous column of norm at most $2/\delta$ with $(F+\lambda)p_\lambda=1$. Given any algebra solution $Z$ at $\lambda$, write

$$
Z=p_\lambda+J_\lambda b,\qquad b=\det(p_\lambda,Z).
$$

 Changing the solution changes $b$ by an element of $A$, the determinant of the two solutions in the appropriate order. Hence $[b]\in C(K)/A$ is well defined. It is holomorphic by the local formula for nearby shifts in [§33.2(i)](#subsection-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations). By [(33.2.1)](#equation-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations) its norm is at most $4M/\delta$.

Take a representative of each Taylor coefficient at zero with norm at most $8Mr^{-|\nu|}/\delta$ for the multi-index $\nu$. At zero use the determinant with a prescribed solution of norm at most $2M$. The resulting power series gives a continuous-function-valued holomorphic map $b(\lambda)$ representing the class on the whole polydisk of shifts, with norm $O(M)$ on the smaller one. Then

$$
Y(\lambda)=p_\lambda+J_\lambda b(\lambda)
$$

 takes values in the closed subspace $A^2$, since it differs from any algebra solution by $J_\lambda$ times an algebra function. This proves [(33.2.2)](#equation-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts). $\square$

Write $\varepsilon=1/M$, let $U(\lambda)= (-Y_2(\lambda),Y_1(\lambda))/M$ and use the row determinant $x\wedge y=x_1y_2-x_2y_1$. We have $(F+\lambda)\wedge U(\lambda)=\varepsilon$.

<a id="subsection-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-problem"></a>

### (iii) A probability from a best approximation problem

Write $\Delta(g)=\operatorname{dist}_{C(K)}(g,A)$ and $\Delta_\partial(g)=\operatorname{dist}_{C(\mathbb T^2)}(g|_{\mathbb T^2},A|_{\mathbb T^2})$. With $U=U(0)$, put

$$
h_0=Up,\quad R_0=U-h_0F,\quad D=\Delta_\partial(h_0).
$$

 Then ${\left\|R_0\right\|_{\infty}}\le\varepsilon/\delta$ by orthogonal projection, since $F\wedge U=\varepsilon$. For any $a\in A$, rotating $U-aF$ back and multiplying by $M$ gives an algebra solution. By the maximum principle,

$$
1\le\left\|U-aF\right\|_{C(\mathbb T^2)}
                   \le2\left\|h_0-a\right\|_{C(\mathbb T^2)}+\varepsilon/\delta .
$$

 Thus $1/4\le D\le2/\delta$ for large $M$. Choose $a_0\in A$ with $\left\|h_0-a_0\right\|_{C(\mathbb T^2)}\le d=D+\varepsilon^4$. Then ${\left\|a_0\right\|_{\infty}}\le C$. Set

<a id="equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation"></a>

$$
h=(h_0-a_0)/d,\quad R=R_0/d,\quad
        V=(U-a_0 F)/d=h F+R .
\tag{33.2.3}
$$

 In particular $V\in A^2$, ${\left\|R\right\|_{\infty}}\le C\varepsilon$ and $\left\|h\right\|_{C(\mathbb T^2)}\le1$.

By Hahn–Banach and the measure representation theorem choose a complex measure $\sigma$ on the torus with ${\left\|\sigma\right\|}=1,\ \int A{\,d}\sigma=0,\ \int h_0{\,d}\sigma=D$. Write $\sigma=\omega\mu$, where $\mu=|\sigma|$ is a probability and $|\omega|=1$ almost everywhere. Then

<a id="equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-2"></a>

$$
\int h\omega{\,d}\mu=D/d,\qquad
 \int(1-|h|^2){\,d}\mu+\int|\omega-\bar h|^2{\,d}\mu
               =2(1-D/d)\le C\varepsilon^4 .
\tag{33.2.4}
$$

 In particular, for bounded measurable $g$ on the torus,

<a id="equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-3"></a>

$$
\ell(g)=\int g{\,d}\mu,\qquad
   \left|\ell(g)-\int gh{\,d}\sigma\right|
                    \le C\varepsilon^2\left\|g\right\|_{C(\mathbb T^2)} .
\tag{33.2.5}
$$

 In [(33.2.5)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-3) one can use the essential supremum for measurable $g$.

<a id="subsection-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises"></a>

### (iv) How the centered analytic function arises

For $g\in C(K)$, define ${\operatorname{disk}}(g)$ by taking the supremum of the distances of $g\circ\psi$ from the disk algebra in $C({\overline{\mathbb D}})$ over all disk algebra maps $\psi:{\overline{\mathbb D}}\to K$. By Carleson's theorem [[11]](../references.md#ref-carleson-corona) there is a disk algebra solution $Z$ of $(F\circ\psi)Z=1$ of norm at most $C_\delta$, using dilation and division as above. The function $(V\circ\psi)Z$ approximates $h\circ\psi$ on the whole disk with error $C\varepsilon$. Through every point in the open bidisk there is such a disk carrying ${\mathbb T}$ into $\mathbb T^2$, using two disk automorphisms. By the maximum principle and continuity,

<a id="equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises"></a>

$$
{\operatorname{disk}}(h)\le C\varepsilon,\qquad {\left\|h\right\|_{\infty}}\le1+C\varepsilon .
\tag{33.2.6}
$$

 For $U_i=\partial_{\lambda_i}U(0)$, $U_{ij}=\partial_{\lambda_i}\partial_{\lambda_j}U(0)$, differentiate $(F+\lambda)\wedge U(\lambda)=\varepsilon$ to get

<a id="equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-2"></a>

$$
e_i\wedge U+F\wedge U_i=0,\qquad
 e_i\wedge U_j+e_j\wedge U_i+F\wedge U_{ij}=0 .
\tag{33.2.7}
$$

 If $N$ is the matrix with rows $U_i$, put

$$
T_*=\tfrac12{\operatorname{tr}} N,\qquad T=(T_*-a_0)/d,\qquad
       B=(T_* I-N)/d,\qquad u=h-T .
$$

 The first equations give $U=F{\operatorname{adj}} N$. Hence

<a id="equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3"></a>

$$
V=F(TI+B),\quad FB=uF+R,\quad {\operatorname{tr}} B=0,\quad
          {\left\|B\right\|_{\infty}}+{\left\|T\right\|_{\infty}}+{\left\|u\right\|_{\infty}}\le C L .
\tag{33.2.8}
$$

 The bounds use Cauchy's estimate in [(33.2.2)](#equation-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts). The second equations express $2N_{12},-2N_{21},N_{22}-N_{11}$ as $-F\wedge U_{ij}$ for $(i,j)=(1,1),(2,2),(1,2)$. In particular every entry of $B$ is $F$ times an analytic column of norm at most $C L^2$.

<a id="subsection-trace-powers-and-probability-measures-powers-with-no-linear-term"></a>

### (v) Powers with no linear term

Since $B$ has trace zero,

$$
B^2=P I,\qquad P=B_{11}^2+B_{12}B_{21}=F C_1,\qquad
                         {\left\|C_1\right\|_{\infty}}\le C L^3 .
$$

 Use one controlled factor per product from [§33.2(iv)](#subsection-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises). By [(33.2.8)](#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3), $(P-u^2)F=uR+RB$, so that

<a id="equation-trace-powers-and-probability-measures-powers-with-no-linear-term"></a>

$$
{\left\|P-u^2\right\|_{\infty}}\le C\varepsilon L,\qquad
     {\left\|F B C_1-u^3\right\|_{\infty}}\le C\varepsilon L^3 .
\tag{33.2.9}
$$

 The second estimate follows by writing the difference as $R C_1+u(P-u^2)$.

Take a constant $C_0=C_0(\delta)$ sufficiently large, and write $\Lambda=C_0 L$. For every integer $k\ge2$,

<a id="equation-trace-powers-and-probability-measures-powers-with-no-linear-term-2"></a>

$$
\begin{aligned}
       &{\left\|u^k-F B^{k-2} C_1\right\|_{\infty}}\le\varepsilon\Lambda^{k+1},
                \qquad {\left\|B^{k-2} C_1\right\|_{\infty}}\le\Lambda^{k+1},\\
       &{\left\|h^j F-F(TI+B)^j\right\|_{\infty}}\le\varepsilon\Lambda^j
                         \qquad(j\ge1).
 \end{aligned}
\tag{33.2.10}
$$

 Indeed the first difference is $u^{k-2}(u^2-P)+(u^{k-2}F-FB^{k-2})C_1$. For $m\ge1$ the telescoping identity gives

$$
FB^m-u^m F=\sum_{\ell=0}^{m-1}u^{m-1-\ell} R B^\ell .
$$

 The same identity holds with $TI+B,h$ in place of $B,u$. The factor $m$ can be absorbed in the choice of $C_0$.

**Polynomial consequence.** On expanding $h^j=(T+u)^j$, the constant and linear terms add up to $jT^{j-1}h-(j-1)T^j$. Consequently, after enlarging $C_0$, for $j\ge1$,

<a id="equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3"></a>

$$
\boxed{\quad h^j-jT^{j-1}h+(j-1)T^j=F X_j+E_j,\qquad
   {\left\|X_j\right\|_{\infty}}\le\Lambda^{j+1},\quad
   {\left\|E_j\right\|_{\infty}}\le\varepsilon\Lambda^{j+1} .\quad}
\tag{33.2.11}
$$

 All coefficient columns $X_j$ are in $A^2$. The errors $E_j$ are in $C(K)$. We may use $X_1=E_1=0$.

<a id="subsection-trace-powers-and-probability-measures-a-better-cost-for-powers-of-the-trace"></a>

### (vi) A better cost for powers of the trace

Let $q$ be a polynomial of degree at most $m$, and $p(\zeta)=\int_0^\zeta q(s){\,d} s$. By summing [(33.2.11)](#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3) and using Cauchy's coefficient estimates,

$$
\Delta_\partial\big(p(h)-q(T)h\big)
            \le\varepsilon\Lambda^{m+4}\left\|q\right\|_{{\overline{\mathbb D}}} .
$$

 Here $\left\|q\right\|_{{\overline{\mathbb D}}}=\max_{{\overline{\mathbb D}}}|q|$ and $C_0$ can be increased once for all. In particular

<a id="equation-trace-powers-and-probability-measures-a-better-cost-for-powers-of"></a>

$$
\Delta_\partial(q(T)h)\le\left\|p\right\|_{{\overline{\mathbb D}}}
                                 +\varepsilon\Lambda^{m+4}\left\|q\right\|_{{\overline{\mathbb D}}}.
\tag{33.2.12}
$$

 The estimate also has a direct meaning for division. For any $g,a\in A$ the row $gV-aF$ satisfies $F\wedge(gV-aF)=g\varepsilon/d$ by [(33.2.3)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation). Rotate back and use the maximum principle for this analytic row to obtain

$$
\mathfrak c_F(g)\le C M\big(\Delta_\partial(gh)
                                       +\varepsilon{\left\|g\right\|_{\infty}}\big).
$$

 Thus, enlarging $C_0$ if necessary,

<a id="equation-trace-powers-and-probability-measures-a-better-cost-for-powers-of-2"></a>

$$
\boxed{\quad
     \mathfrak c_F(q(T))\le C M\big(\left\|p\right\|_{{\overline{\mathbb D}}}+
                       \varepsilon\Lambda^{m+5}\left\|q\right\|_{{\overline{\mathbb D}}}\big) .\quad}
\tag{33.2.13}
$$

 For $q(\zeta)=\zeta^j$, the primitive has norm $1/(j+1)$. Since $\log\Lambda=(1+o(1))\log\log M$, for any fixed $0<b<1$ and $0\le j\le b\log M/\log\log M$, one has

$$
\varepsilon\Lambda^{j+5}\le M^{-1+b+o(1)}
                              =o(1/(j+1)).
$$

 This proves the cost bound stated in [§33.2](#section-trace-powers-and-probability-measures).

**Approximation at lower coefficient cost.** Expanding $T^j=(h-u)^j$ instead shows that, for $j\ge2$,

<a id="equation-trace-powers-and-probability-measures-a-better-cost-for-powers-of-3"></a>

$$
{\left\|T^j-jh^{j-1}T+(j-1)h^j-F Z_j\right\|_{\infty}}
            \le\varepsilon\Lambda^{j+3},\qquad {\left\|Z_j\right\|_{\infty}}\le\Lambda^{j+3}.
\tag{33.2.14}
$$

 Indeed use both lines of [(33.2.10)](#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-2) on each product $h^{j-k}u^k$ with $k\ge2$, absorbing all binomial factors as before. This gives $Z_j\in A^2$ by an explicit polynomial formula.

<a id="subsection-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests"></a>

### (vii) An integral formula with analytic tests

With $\ell(g)=\int g{\,d}\mu$, the following estimates are uniform over $a\in A$. First, [(33.2.3)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation) and [(33.2.5)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-3) give

<a id="equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests"></a>

$$
|\ell(a f_i)|\le C\varepsilon{\left\|a\right\|_{\infty}},\qquad i=1,2.
\tag{33.2.15}
$$

 Indeed $\int aV_i{\,d}\sigma=0$. Next, for $j\ge0$, integrate [(33.2.11)](#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3) with exponent $j+1$ against $a\sigma$. All the analytic terms vanish. Using [(33.2.5)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-3) twice gives

<a id="equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2"></a>

$$
\boxed{\quad
 \left|\ell(a T^j)-\frac{\ell(a h^j)}{j+1}\right|
                   \le\varepsilon\Lambda^{j+4}{\left\|a\right\|_{\infty}} .\quad}
\tag{33.2.16}
$$

 For example the term from replacing $\int ahT^j{\,d}\sigma$ is at most $C\varepsilon^2{\left\|a\right\|_{\infty}} (CL)^j$, which is absorbed. Consequently, for $\deg q\le m$,

<a id="equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-3"></a>

$$
\left|\ell(a q(T))-
      \ell\left(a\int_0^1q(th){\,d} t\right)\right|
                   \le\varepsilon\Lambda^{m+5}{\left\|a\right\|_{\infty}}\left\|q\right\|_{{\overline{\mathbb D}}}.
\tag{33.2.17}
$$

 The comparison concerns analytic moments. It does not assert equality of probability distributions. Testing [(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2) with $aT^k$ and applying [(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2) again gives

<a id="equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-4"></a>

$$
\left|\ell(a h^j T^k)-
     \frac{j+1}{j+k+1}\ell(a h^{j+k})\right|
                   \le\varepsilon\Lambda^{j+k+6}{\left\|a\right\|_{\infty}}
                                    \qquad(j,k\ge0).
\tag{33.2.18}
$$

 For $j=1$ in [(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2) we have $\ell(a u)=\ell(a T)+O(\varepsilon\Lambda^5){\left\|a\right\|_{\infty}}$. By [(33.2.9)](#equation-trace-powers-and-probability-measures-powers-with-no-linear-term) and [(33.2.15)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests), $|\ell(a u^2)|\le C\varepsilon L^3{\left\|a\right\|_{\infty}}$.

<a id="example-an-integral-formula-with-analytic-tests"></a>

#### Example 33.2.2.

 If $T$ is invertible and ${\left\|1/T\right\|_{\infty}}$ stays bounded, [(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2) tested at $a=1/T$ gives $\ell(h/T)=2+o(1)$. Hence ${\left\|1/T\right\|_{\infty}}\ge2-o(1)$.

<a id="subsection-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-norm"></a>

### (viii) Removing the loss from the trace norm

Fix $K_0\ge1$, $0<\alpha<1$. Suppose that $s,t,c,e\in A$ all have norm at most $K_0$ and $D_0\in A^2$ satisfies

<a id="equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace"></a>

$$
t=sT+FD_0,\qquad {\left\|D_0\right\|_{\infty}}\le M^\alpha,
                        \qquad cs+et=1 .
\tag{33.2.19}
$$

 Define $v=sh-t=su-FD_0$. The constants in this section may also depend on $K_0$. We claim that, for sufficiently large $M$,

<a id="equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-2"></a>

$$
\begin{aligned}
       &{\left\|v\right\|_{\infty}}\le3K_0,\qquad \boxed{\ \Delta_\partial(v)\ge c_*>0\ },\\
       &{\operatorname{disk}}(v)+\max_i\Delta(f_i v)\le C\varepsilon,\\
       &\Delta(v^2)+\Delta(v^3)
                       \le C \varepsilon(1+M^\alpha)L^3 .
\end{aligned}
\tag{33.2.20}
$$

 In particular the distance bound is independent of $L$.

**Approximation estimates.** The first upper bound and the second line follow directly from [(33.2.3)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation), [(33.2.6)](#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises) and analyticity of $s,t$. Write $g=FD_0=t-sT$, so ${\left\|g\right\|_{\infty}}\le C L$. The square and cube may be approximated, respectively, by

$$
s^2 P-2s FB D_0+g^2,\qquad
       s^3 FB C_1-3s^2 P g+3s g FB D_0-g^3 .
$$

 Indeed the term $ug$ is $FB D_0-RD_0$ by [(33.2.8)](#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3), and $u^2,u^3$ satisfy [(33.2.9)](#equation-trace-powers-and-probability-measures-powers-with-no-linear-term). In particular the error in $ug^2$ is at most $C\varepsilon L{\left\|D_0\right\|_{\infty}}$, involving only one large coefficient. This proves the last line of [(33.2.20)](#equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-2). The analytic approximation to $v^2$ is $F$ times a column of norm at most $C(L^3+LM^\alpha)$. By [(33.2.15)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests) we therefore have, for $y\in A$,

<a id="equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-3"></a>

$$
|\ell(yv^2)|\le C\rho{\left\|y\right\|_{\infty}},\qquad
                     \rho=\varepsilon(1+M^\alpha)L^3.
\tag{33.2.21}
$$

 The quantity $\rho$ tends to zero for every fixed $\alpha<1$.

<a id="subsection-trace-powers-and-probability-measures-why-division-by-a-large-trace-can-work"></a>

### (ix) Why division by a large trace can work

For $y\in A$, [(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2) with $j=1$ gives

<a id="equation-trace-powers-and-probability-measures-why-division-by-a-large-trace"></a>

$$
|\ell(yv)-\ell(yt)|\le C\rho{\left\|y\right\|_{\infty}}.
\tag{33.2.22}
$$

 In detail, $\ell(ysh)=2\ell(ysT)+O(\varepsilon L^5){\left\|y\right\|_{\infty}}$ and $|\ell(yg)|\le C\varepsilon M^\alpha{\left\|y\right\|_{\infty}}$ by [(33.2.15)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests). The term $L^5$ is absorbed for large $M$. Likewise [(33.2.5)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-3) and annihilation of analytic functions give

<a id="equation-trace-powers-and-probability-measures-why-division-by-a-large-trace-2"></a>

$$
|\ell(ys)|\le
       \left|\int y v{\,d}\sigma\right|+C\varepsilon^2{\left\|y\right\|_{\infty}}
       \le(\eta+C\varepsilon^2){\left\|y\right\|_{\infty}},\qquad
                           \eta=\Delta_\partial(v).
\tag{33.2.23}
$$

 Choose $w\in A$ within $\eta+\rho$ of $v$ on the torus. Then ${\left\|w\right\|_{\infty}}\le 6K_0+1$. Applying [(33.2.22)](#equation-trace-powers-and-probability-measures-why-division-by-a-large-trace) to $yt$ and to $yw$, with the uniform bounds on the torus, we obtain

$$
\begin{aligned}
        \ell(yt^2)&=\ell(ytv)+O(\rho){\left\|y\right\|_{\infty}}\\
                  &=\ell(ytw)+O(\eta+\rho){\left\|y\right\|_{\infty}}\\
                  &=\ell(yvw)+O(\eta+\rho){\left\|y\right\|_{\infty}}\\
                  &=\ell(yv^2)+O(\eta+\rho){\left\|y\right\|_{\infty}} .
\end{aligned}
$$

 By [(33.2.21)](#equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-3) it follows that $|\ell(yt^2)|\le C(\eta+\rho){\left\|y\right\|_{\infty}}$. Use $1=(cs+et)^2=s(c^2s+2cet)+e^2t^2$ in [(33.2.23)](#equation-trace-powers-and-probability-measures-why-division-by-a-large-trace-2) and this last bound to get

$$
1\le C(\eta+\rho).
$$

 This proves the lower bound in [(33.2.20)](#equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-2). $\square$

**An explicit instance.** If ${\left\|1/T\right\|_{\infty}}\le K_0$, take $s=1/T,\ t=e=1,\ c=0$. Then $v=h/T-1$, $\ell(v)=1+o(1)$ and $\ell(v^2)=o(1)$. Equation [(33.2.22)](#equation-trace-powers-and-probability-measures-why-division-by-a-large-trace) makes these two moments incompatible with a small uniform error of analytic approximation to $v$.

<a id="subsection-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes"></a>

### (x) An alternative involving squares and cubes

For each $\delta>0$, consider the following assertion about sequences of functions on $K$.

<a id="equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes"></a>

$$
\begin{gathered}
  {\left\|v\right\|_{\infty}}\le1,\quad F\in A^2,\quad\delta\le |F|\le2,\\
  {\operatorname{disk}}(v)+\max_i\Delta(f_i v)+\Delta(v^2)+\Delta(v^3)\to0\\
                \Longrightarrow\qquad\Delta_\partial(v)\to0 .
 \end{gathered}
\tag{33.2.24}
$$

 Here $v\in C(K)$. A uniform corona estimate for pairs implies [(33.2.24)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes) immediately by solving for $1$. Conversely [(33.2.24)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes) has no quantitative rate built in. The disk seminorm may equally be taken just on the circle for the present implication.

Assume the uniform pair estimate fails. Use the rows and trace constructed above. If [(33.2.24)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes) holds at their lower bound, then for each $0<\alpha<1$ and each $A_0<\infty$,

<a id="equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-2"></a>

$$
\boxed{\quad
    \sup_{\substack{D_1\in A^2,\ {\left\|D_1\right\|_{\infty}}\le M^\alpha\\
                    |\lambda|\le A_0}}
            {\operatorname{dist}}\big(\lambda,(T+FD_1)(K)\big)\longrightarrow0 .
       \quad}
\tag{33.2.25}
$$

 Indeed suppose the distance is bounded below on a subsequence by $d_0>0$. Put

$$
s=(T+FD_1-\lambda)^{-1},\qquad t=1+\lambda s,\qquad
               e=1,\qquad c=-\lambda .
$$

 Then $t=sT+F(sD_1)$ and $cs+et=1$. All the scalar functions are bounded uniformly, and the coefficient $sD_1$ is bounded by $M^{\alpha'}$ for any fixed $\alpha<\alpha'<1$ eventually. After rescaling $v$ by $3K_0$, [(33.2.20)](#equation-trace-powers-and-probability-measures-removing-the-loss-from-the-trace-2) contradicts [(33.2.24)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes). This proves [(33.2.25)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-2). $\square$

In particular

<a id="equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-3"></a>

$$
R(\alpha)=\inf_{{\left\|D_1\right\|_{\infty}}\le M^\alpha}
                                  {\left\|T+F D_1\right\|_{\infty}}\to\infty .
\tag{33.2.26}
$$

 If a bounded subsequence existed one could take $\lambda$ outside a fixed disk containing all those ranges.

<a id="subsection-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-bounded-sequences"></a>

### (xi) An obstruction in a quotient of bounded sequences

Assume [(33.2.26)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-3) for every fixed $0<\alpha<1$, along the chosen sequence of rows. Use the index $n$ only when needed. For each $n$ choose exponents $1/8\le\alpha_n<\beta_n\le1/4$ such that

<a id="equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of"></a>

$$
R(\alpha_n)/R(\beta_n)\to1,\qquad
              M^{(\beta_n-\alpha_n)/2}/L^p\to\infty
                           \quad\text{for every fixed }p>0 .
\tag{33.2.27}
$$

 Indeed divide $[1/8,1/4]$ into $k=\lceil\sqrt{\log M}\rceil$ equal intervals. The product of consecutive ratios is bounded by $CL$ since $R(1/4)\to\infty$ and $R(1/8)\le{\left\|T\right\|_{\infty}}\le CL$. Take an interval with ratio at most $(CL)^{1/k}$. Discarding finitely many rows ensures all denominators are positive.

Write $\alpha=\alpha_n,\ \beta=\beta_n$ and $b_n=M_n^{(\alpha_n+\beta_n)/2}$. Let $\mathcal A=\ell^\infty(A)$ with pointwise operations. Use the closed ideal

<a id="equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-2"></a>

$$
\mathcal J=\overline{
     \big\{(F_n X_n)\in\mathcal A:\ X_n\in A^2,\
                  \sup_n{\left\|X_n\right\|_{\infty}}/b_n<\infty\big\}
                             }^{\,\mathcal A} .
\tag{33.2.28}
$$

 The set inside the closure is an ideal, by linearity and multiplication by bounded sequences. It contains all finitely supported sequences since each $F_n$ has an algebra inverse column. In particular $c_0(A)\subset\mathcal J$.

Choose $D_n$ of norm at most $M_n^{\alpha_n}$ and put

$$
T'=T+FD_n,\qquad r'={\left\|T'\right\|_{\infty}}\le R(\alpha)+1,\qquad
                                   W_n=T'/r'.
$$

 Thus $r'\to\infty$ and $R(\beta)/r'\to1$. We claim

<a id="equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-3"></a>

$$
\boxed{\qquad {\left\|W+\mathcal J\right\|}=1,\qquad
                         W^2\in\mathcal J .\qquad}
\tag{33.2.29}
$$

<a id="subsection-trace-powers-and-probability-measures-what-is-allowed-to-grow-in-the-ideal"></a>

### (xii) What is allowed to grow in the ideal

Take any sequence inside the closure sign in [(33.2.28)](#equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-2), with ${\left\|X_n\right\|_{\infty}}\le C_X b_n$. By [(33.2.27)](#equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of), ${\left\|D_n-r'X_n\right\|_{\infty}}\le M^\beta$ eventually since $r'=O(L)$. Therefore

$$
{\left\|W_n-F_n X_n\right\|_{\infty}}
          =\frac{{\left\|T+F(D_n-r'X_n)\right\|_{\infty}}}{r'}
          \ge R(\beta)/r'\to1
$$

 in the sense of a lower bound tending to one. This proves the norm assertion by closure and ${\left\|W\right\|}=1$.

For the second assertion put $g=FD_n$. Then ${\left\|g\right\|_{\infty}}\le CL$ and $h-T'=u-g$. By [(33.2.8)](#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3) and [(33.2.9)](#equation-trace-powers-and-probability-measures-powers-with-no-linear-term),

$$
(h-T')^2=F Z+E,\qquad Z=C_1-2B D_n+g D_n,\quad
     {\left\|E\right\|_{\infty}}\le C\varepsilon(L+M^\alpha).
$$

 We have ${\left\|Z\right\|_{\infty}}\le C(L^3+L M^\alpha)$. It follows that

$$
{\left\|W_n^2-F Z/(r')^2\right\|_{\infty}}
       \le \frac{2{\left\|h\right\|_{\infty}}}{r'}+
          \frac{\left\|h\right\|_{\infty}^2+{\left\|E\right\|_{\infty}}}{(r')^2}\longrightarrow0 .
$$

 By [(33.2.27)](#equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of), $Z/(r')^2$ has norm $O(b_n)$, and its product with $F$ is bounded. This proves $W^2\in\mathcal J$. $\square$

**Two differences in scale.** Using [(33.2.13)](#equation-trace-powers-and-probability-measures-a-better-cost-for-powers-of-2) and the formula for $W_n$ gives

$$
\mathfrak c_F(W_n)\le (CM+M^\alpha)/r'=o(M),\qquad
     \sup_{\substack{a\in A\\{\left\|a\right\|_{\infty}}\le1}}|\ell(aW_n)|
                      \le C/r'=o(1)
$$

 by [(33.2.15)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests)–[(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2). Yet $W$ has quotient norm one in [(33.2.29)](#equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-3). The coefficient allowance $b_n$ is essential to the proof. These statements do not establish the same square-zero relation in the quotient by the closed ideal generated by $F$ with uniformly bounded coefficients.

<a id="subsection-trace-powers-and-probability-measures-a-norming-measure-for-the-trace-itself"></a>

### (xiii) A norming measure for the trace itself

Continue under [(33.2.26)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-3). We can detect [(33.2.29)](#equation-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-3) on the torus. For the same choices as in [§33.2(xi)](#subsection-trace-powers-and-probability-measures-an-obstruction-in-a-quotient-of-bounded-sequences) let $d_n=M_n^{(\alpha_n+3\beta_n)/4}$, so $d_n/b_n\to\infty$. Separation of the open ball of radius $R(\beta)/r'-o(1)$ from

$$
\{W_n-F_n X:\ {\left\|X\right\|_{\infty}}\le d_n,\ X\in A^2\}
                       \subset C(\mathbb T^2)
$$

 is possible by the argument in [§33.2(xii)](#subsection-trace-powers-and-probability-measures-what-is-allowed-to-grow-in-the-ideal), since $d_n r'+M^\alpha\le M^\beta$ eventually. Use real separation and the real part of a complex functional. We obtain complex measures $\tau_n$ of total variation one, and write $\nu_n=|\tau_n|$. In detail,

<a id="equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace"></a>

$$
1\ge{\operatorname{Re}}\int W_n{\,d}\tau_n
       \ge R(\beta)/r'-o(1)
              +d_n\sup_{{\left\|X\right\|_{\infty}}\le1}
                            \left|\int F_n X{\,d}\tau_n\right| .
\tag{33.2.30}
$$

 Here the last supremum uses $X\in A^2$. Thus $\int W_n{\,d}\tau_n\to1$ and $\left\|\tau_n-\overline{W_n}\nu_n\right\|_{\rm TV}\to0$ by the same calculation as in [(33.2.4)](#equation-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-2). For any $Z\in\mathcal J$,

<a id="equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace-2"></a>

$$
\sup_{a\in A,\ {\left\|a\right\|_{\infty}}\le1}
                       \left|\int aZ_n{\,d}\tau_n\right|\to0 .
\tag{33.2.31}
$$

 This follows first for the defining sequences by [(33.2.30)](#equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace), then by uniform closure. In particular [(33.2.31)](#equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace-2) holds for $Z=W^2$. Since $\int(1-|W_n|^2){\,d}\nu_n\to0$, this yields

<a id="equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace-3"></a>

$$
\sup_{a\in A,\ {\left\|a\right\|_{\infty}}\le1}
                   \left|\int aW_n{\,d}\nu_n\right|\to0 .
\tag{33.2.32}
$$

 The measures $\mu_n$ in [(33.2.16)](#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2) were obtained from $h_n$. The argument makes no identification of the two measures. In the rest of this section we use $\nu_n$ and $\tau_n$ exclusively.

<a id="subsection-trace-powers-and-probability-measures-an-estimate-with-uniform-coefficient-bounds"></a>

### (xiv) An estimate with uniform coefficient bounds

The following consequence of [§6.2(iii)](structured-data-and-the-singular-reduction.md#subsection-quotient-ideals-and-bounded-approximate-identities-a-disk-estimate-with-a-parameter)–[§6.2(xiii)](structured-data-and-the-singular-reduction.md#subsection-quotient-ideals-and-bounded-approximate-identities-a-constant-independent-of-the-tuple) will be useful. For every $0<\eta<1$ there is $C_\eta$ depending only on $\delta,\eta$ such that, for every one-coordinate $a\in A$ with ${\left\|a\right\|_{\infty}}\le1$,

<a id="equation-trace-powers-and-probability-measures-an-estimate-with-uniform-coefficient-bounds"></a>

$$
a=a^2 U_a+F X_a+E_a,\qquad
        {\left\|U_a\right\|_{\infty}}+{\left\|X_a\right\|_{\infty}}\le C_\eta,\qquad
        {\left\|E_a\right\|_{\infty}}\le\eta .
\tag{33.2.33}
$$

 All entries are in $A$.

**Uniformity in the earlier cutoff proof.** We give the details of the deduction since qualitative ideal membership alone would be insufficient. First work in the open bidisk with $a=a(z)$. Scale $F$ by $1/2$ in the cited estimates. Their map $\Lambda_{\rm cut}$ sends a smooth scalar cutoff $k(z)$ to the class of a bounded analytic representative $H_k$ modulo $F({H^\infty})^2$. The bound is controlled by ${\left\|k\right\|_{\infty}}$ and the admissible density bound of $|{\bar\partial} k|$, meaning the sum of $\sup(1-|z|)|{\bar\partial} k|$ and the Carleson box bound of $|{\bar\partial} k|{\,d} A$. For analytic $a$, one can take $H_{ak}=aH_k$ by using $a$ times the same correction. If another correction is used, the difference is $F$ times a bounded analytic column with bounds from the two corrections, by the column argument of [§6.2](structured-data-and-the-singular-reduction.md#section-quotient-ideals-and-bounded-approximate-identities).

Use $\theta_N$ for $-\log |a|$. Equation [(6.2.19)](structured-data-and-the-singular-reduction.md#equation-quotient-ideals-and-bounded-approximate-identities-a-constant-independent-of-the-tuple) gives a representative with ${\left\|H_{a\theta_N}\right\|_{\infty}}\le C e^{-N}$. Equation [(6.2.18)](structured-data-and-the-singular-reduction.md#equation-quotient-ideals-and-bounded-approximate-identities-discarding-the-shallow-zeros-2) there gives $1-H_{\theta_N}=a U+F X$, where $U,X$ have bounds in terms of $\delta,N$ alone. For $t=\exp(-A_0N)/2$ use the cutoff $\sigma$ in [(6.2.17)](structured-data-and-the-singular-reduction.md#equation-quotient-ideals-and-bounded-approximate-identities-discarding-the-shallow-zeros). The function $(1-\theta_N)\sigma/a$ has supremum and admissible derivative bounds controlled by $N$, since $\sigma=0$ on $|a|\le t/2$ and the barred derivative does not act on $1/a$.

<a id="subsection-trace-powers-and-probability-measures-products-cannot-approximate-the-trace"></a>

### (xv) Products cannot approximate the trace

The remaining function $(1-\theta_N)(1-\sigma)$ is supported where $|a|\le t$ and $\sup_{D(z,R)}|a|>2t$. The negligible-set estimate [(6.2.16)](structured-data-and-the-singular-reduction.md#equation-quotient-ideals-and-bounded-approximate-identities-a-test-for-negligible-sets-2) bounds the Carleson box norm of the indicator divided by $1-|z|$ in terms of $t,R$. Thus [(6.2.11)](structured-data-and-the-singular-reduction.md#equation-quotient-ideals-and-bounded-approximate-identities-when-a-smooth-function-represents-zero) gives $F$ times a column with bound depending only on $\delta,N$. Linearity modulo the ideal follows by the same column argument with these bounds. Multiplying the resulting formula for $1-H_{\theta_N}$ by $a$ proves [(33.2.33)](#equation-trace-powers-and-probability-measures-an-estimate-with-uniform-coefficient-bounds) in ${H^\infty}$ with error at most $C e^{-N}$, after changing the coefficient of $F$ to use $H_{a\theta_N}$. Take $C e^{-N}<\eta/2$. Dilate the entire identity. Since $a,F$ are continuous on $K$, the undilated $a,F$ can be restored with error at most $\eta/2$ for a sufficiently large dilation parameter below one. This proves [(33.2.33)](#equation-trace-powers-and-probability-measures-an-estimate-with-uniform-coefficient-bounds). The other coordinate works identically. Constant zero gives the trivial identity.

For $p=a(z)b(w)$, with both factors of norm at most one, apply [(33.2.33)](#equation-trace-powers-and-probability-measures-an-estimate-with-uniform-coefficient-bounds) to the two factors with error $\eta/2$ first for $a$, then $\eta/(2(1+{\left\|U_a\right\|_{\infty}}))$ for $b$. Substituting in $p=a^2 U_a b+F X_a b+E_a b$ yields

<a id="equation-trace-powers-and-probability-measures-products-cannot-approximate-the-trace"></a>

$$
p=p^2 U+F X+E,\qquad
           {\left\|U\right\|_{\infty}}+{\left\|X\right\|_{\infty}}\le C'_\eta,\quad
                                    {\left\|E\right\|_{\infty}}\le\eta .
\tag{33.2.34}
$$

 The bounds are uniform in both factors.

For each $n$ substitute this identity into $\int W_n{\,d}\tau_n$, replacing $W_n$ by $p$ and $p^2$ by $W_n^2$. By [(33.2.30)](#equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace)–[(33.2.31)](#equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace-2), uniformly in $p$,

$$
1-o(1)\le
           (1+2C'_\eta)\int|W_n-p|{\,d}\nu_n+\eta+o(1).
$$

 Taking $\eta=1/4$ proves

$$
\boxed{\quad\liminf_n
             \inf_{{\left\|a\right\|},{\left\|b\right\|}\le1}\int |W_n-a(z)b(w)|{\,d}\nu_n>0 .\quad}
$$

 Here $a,b$ are disk algebra functions. This conclusion only uses [(33.2.26)](#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-3) in addition to the selected rows.

<a id="subsection-trace-powers-and-probability-measures-averages-and-analytic-denominators"></a>

### (xvi) Averages and analytic denominators

Let $\mathcal P$ denote the products $a(z)b(w)$ of two disk algebra contractions. The last bound also holds with $\mathcal P$ replaced by its closed absolutely convex hull. Indeed if $p\in\mathcal P$ then, for all large $n$,

$$
c^2\le\int|W_n-p|^2{\,d}\nu_n
         \le 2-2{\operatorname{Re}}\int p\overline{W_n}{\,d}\nu_n
$$

 for a fixed $c>0$. The upper bound on the real part passes to all convex combinations and rotations, hence to all uniform limits of sums of elements of $\mathcal P$ with total absolute coefficient at most one. Since $\int|W_n|^2{\,d}\nu_n\to1$, this gives the asserted gap. In particular arbitrary numbers of summands are allowed.

**Denominators.** Suppose $p_n\in\mathcal P$, $q_n\in A$, ${\left\|q_n\right\|_{\infty}}\le1$, and $\int|W_n q_n-p_n|{\,d}\nu_n\to0$. Then

<a id="equation-trace-powers-and-probability-measures-averages-and-analytic-denominators"></a>

$$
\boxed{\quad\sup_{a\in A,\ {\left\|a\right\|_{\infty}}\le1}
                     \left|\int a q_n{\,d}\nu_n\right|\to0 .\quad}
\tag{33.2.35}
$$

 Indeed [(33.2.30)](#equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace) gives

$$
\int a q_n{\,d}\nu_n=\int a W_n q_n{\,d}\tau_n+o(1)
                         =\int a p_n{\,d}\tau_n+o(1)
$$

 uniformly for the indicated tests. In [(33.2.34)](#equation-trace-powers-and-probability-measures-products-cannot-approximate-the-trace) at $p_n$, replace $p_n^2$ by $W_n^2 q_n^2$ under the integral. For fixed $\eta$ this costs $o(1)$ since ${\left\|U\right\|_{\infty}}\le C'_\eta$. Equation [(33.2.31)](#equation-trace-powers-and-probability-measures-a-norming-measure-for-the-trace-2) applies to the term with $W_n^2$ and to the term with $F$. Thus the limsup is at most $\eta$, which proves [(33.2.35)](#equation-trace-powers-and-probability-measures-averages-and-analytic-denominators).

This rules out approximating $W_n$ in this way whenever the denominators have an analytic test of uniformly positive size. A pointwise lower bound on $|q_n|$ on the torus alone does not justify taking $a=1/q_n$ in [(33.2.35)](#equation-trace-powers-and-probability-measures-averages-and-analytic-denominators).

<a id="section-trace-bounds"></a>

## 33.3. Trace bounds

The normalized trace of the inverse of the row times its adjoint is the average of the squared reciprocal singular values. Trace control is useful for counting exceptional directions. Converting such a count into a uniform lower bound on the very first singular value remains a separate issue.

Let $F=(f_1,\ldots,f_m)$ be holomorphic on the bidisk with $0<\delta\le |F|\le1$. Write $K=K(F)$ for the least norm bound for division by $F$ in ordinary bidisk Hardy space. Thus for every $h\in H^2(\mathbb D^2)$ one can solve

$$
Fg=h,\qquad \left\|g\right\|_{H^2}\le K\left\|h\right\|_{H^2}.
$$

 We use the $H^2$ corona theorem $K\le C_\delta$. [§33.3(i)](#subsection-trace-bounds-an-exact-characterization-of-hardy-division) recalls the Hardy input used below.

<a id="theorem-trace-bounds"></a>

#### Theorem 33.3.1.

 Take any commuting strict contractions $S,T$ on $\mathbb C^n$, and let $A=F(S,T)$ be the row operator. Write $s_1\le\cdots\le s_n$ for its $n$ output singular values. Then

<a id="equation-trace-bounds"></a>

$$
\boxed{\qquad
     \frac1n{\operatorname{Tr}}(AA^*)^{-1}=\frac1n\sum_{j=1}^n\frac1{s_j^2}
                            \le K^2 .\qquad}
\tag{33.3.1}
$$

 Equivalently the canonical right inverse has Hilbert–Schmidt norm at most $K\sqrt n$. In particular,

$$
\#\{j:s_j<r\}\le K^2r^2 n,\qquad
                          s_j\ge K^{-1}\sqrt{j/n}.
$$

There is also a local estimate on every subspace invariant under *either* coordinate. The proof gives a characterization of the precise $H^2$ division constant using weighted finite matrix tests. These bounds control a mean and permit exceptional small singular values. The full corona problem requires control of the smallest one uniformly over all dimensions.

<a id="subsection-trace-bounds-an-exact-characterization-of-hardy-division"></a>

### (i) An exact characterization of Hardy division

For a bounded analytic row $F$, put

$$
A_i=f_i(S,T),\qquad {\mathcal A}(P)=\sum_i A_i P A_i^* .
$$

 Evaluation uses the absolutely convergent power series at strict contractions. Use unnormalized trace ${\operatorname{Tr}}$. Allow $K(F)=\infty$ if division fails.

<a id="theorem-an-exact-characterization-of-hardy-division"></a>

#### Theorem 33.3.2.

 For a finite $K>0$, the bound $K(F)\le K$ is equivalent to

<a id="equation-trace-bounds-an-exact-characterization-of-hardy-division"></a>

$$
{\operatorname{Tr}}(QP)\le K^2{\operatorname{Tr}}\big(Q{\mathcal A}(P)\big)
\tag{33.3.2}
$$

 for every commuting strict pair of every finite size, and all positive semidefinite $P,Q$ satisfying

<a id="equation-trace-bounds-an-exact-characterization-of-hardy-division-2"></a>

$$
SPS^*\le P,\qquad T^*QT\le Q .
\tag{33.3.3}
$$

 The roles of $S,T$ may also be interchanged. The two weights need not commute with each other or with the coordinates.

**Input for [(33.3.1)](#equation-trace-bounds).** For the stated lower bound on $F$, the required Hardy estimate is the usual scalar-row $H^2$ result. See Trent on the $H^2$ corona theorem on the bidisk [[47]](../references.md#ref-trent-hardy). An independent argument with Euclidean row norms and a bound depending only on $\delta$ is in [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses)–[§22.1(x)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families), taking just one corner in formula [(22.1.10)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families) there.

We first give a coefficient proof of [Theorem 33.3.2](#theorem-an-exact-characterization-of-hardy-division). A second proof of the forward implication explains the role of left and right multiplication when the coordinates act in different Hilbert space norms.

<a id="subsection-trace-bounds-a-square-summable-array-of-matrices"></a>

### (ii) A square summable array of matrices

Let $M_F$ be multiplication by the row on $H^2(\mathbb D^2)$. The Hardy bound is equivalent by Hilbert space duality to

<a id="equation-trace-bounds-a-square-summable-array-of-matrices"></a>

$$
\left\|u\right\|^2\le K^2\sum_i\left\|M_{f_i}^*u\right\|^2 .
\tag{33.3.4}
$$

 For one direction pair a right inverse applied to $u$ with $M_F^*u$. For the reverse, for each $h$ represent the bounded functional on $M_F^*u$ given by pairing $h$ with $u$. The same inequality holds entrywise for matrix coefficients with the Hilbert–Schmidt norm.

Write $R=P-SPS^*,\ L=Q-T^*QT$, both positive semidefinite. By telescoping and strictness,

$$
P=\sum_{a\ge0} S^a R S^{*a},\qquad
       Q=\sum_{b\ge0} T^{*b} L T^b .
$$

 Take as the Taylor coefficients of $u$ the matrices

$$
u_{ab}=\overline{L^{1/2}T^b S^a R^{1/2}},
                    \qquad a,b\ge0 ,
$$

 using entrywise conjugation in fixed bases. Then

$$
\sum_{a,b\ge0}\left\|u_{ab}\right\|_{{\mathrm{HS}}}^2={\operatorname{Tr}}(QP).
$$

 Since the adjoint multiplier uses conjugated Taylor coefficients and backward shifts, its output at index $(a,b)$ is

$$
(M_{f_i}^*u)_{ab}
             =\overline{L^{1/2}T^b A_i S^a R^{1/2}} .
$$

 Here the two coordinates commute, and the strict norm bounds justify summation. Its squared norm summed over the indices is ${\operatorname{Tr}}(Q A_i P A_i^*)$. Thus [(33.3.4)](#equation-trace-bounds-a-square-summable-array-of-matrices) proves [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division), including for singular weights.

<a id="subsection-trace-bounds-testing-on-two-truncated-shifts"></a>

### (iii) Testing on two truncated shifts

Assume [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division). Use the space with orthonormal basis $e_{ab}$ for $0\le a,b<N$. Let $S_0,T_0$ be forward shifts in the first and second indices, with zero at the last index. Take $S=rS_0,\ T=rT_0$, $0<r<1$. For $e=e_{00}$ and any vector $v$, choose

$$
P=\sum_{a=0}^{N-1} S^a ee^* S^{*a},\qquad
  Q=\sum_{b=0}^{N-1} T^{*b}vv^*T^b .
$$

 These meet [(33.3.3)](#equation-trace-bounds-an-exact-characterization-of-hardy-division-2). The traces in [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division) become

<a id="equation-trace-bounds-testing-on-two-truncated-shifts"></a>

$$
\sum_{a,b<N}|v^* T^b S^a e|^2
       \ \le\ K^2\sum_i\sum_{a,b<N}|v^*A_i T^b S^a e|^2 .
\tag{33.3.5}
$$

 Let $r\uparrow1$. All evaluations are finite sums since both shifts are nilpotent. The first side tends to $\left\|v\right\|^2$.

Identify $v$ with the bidisk polynomial with its entries as coefficients. The span of the monomials in the rectangle is invariant under each adjoint multiplier. Moreover $f_i(S_0,T_0)$ is the compression of multiplication to this rectangle. Thus the limit of [(33.3.5)](#equation-trace-bounds-testing-on-two-truncated-shifts) is [(33.3.4)](#equation-trace-bounds-a-square-summable-array-of-matrices) on these polynomials. They exhaust all polynomials as $N$ increases, so [(33.3.4)](#equation-trace-bounds-a-square-summable-array-of-matrices) holds by density. This completes [Theorem 33.3.2](#theorem-an-exact-characterization-of-hardy-division). $\square$

**What is needed in the reverse direction.** Even the weights built from rank-one differences in [(33.3.3)](#equation-trace-bounds-an-exact-characterization-of-hardy-division-2) suffice to detect the exact Hardy constant. The unweighted reciprocal trace in [(33.3.1)](#equation-trace-bounds) will follow by a different choice of the two weights.

<a id="subsection-trace-bounds-the-two-sides-of-one-matrix"></a>

### (iv) The two sides of one matrix

Here is a second explanation of [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division). When $P,Q$ are positive definite, the matrices

$$
S_1=P^{-1/2} S P^{1/2},\qquad T_1=Q^{1/2}TQ^{-1/2}
$$

 are contractions by [(33.3.3)](#equation-trace-bounds-an-exact-characterization-of-hardy-division-2), with spectral radii strictly below one. On Hilbert–Schmidt matrices let $C$ multiply on the right by $S_1$, and $D$ on the left by $T_1$. These two contractions *doubly commute*. Each commutes with the other and with its adjoint. With $V=Q^{1/2}P^{1/2}$,

$$
f_i(C,D)V=Q^{1/2} A_i P^{1/2}.
$$

 Thus [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division) is the squared norm estimate $\left\|V\right\|^2\le K^2\sum_i\left\|f_i(C,D)V\right\|^2$.

To see it directly for every such doubly commuting pair, put $E_C=(I-C^*C)^{1/2}$, and similarly $E_D$. The map

$$
u\longmapsto
             \big(E_C E_D C^a D^b u\big)_{a,b\ge0}
$$

 is an isometry by telescoping successively in the two variables, using double commutation and decay of powers. It intertwines $C,D$ with the two backward shifts. Apply [(33.3.4)](#equation-trace-bounds-a-square-summable-array-of-matrices) for the reflected row $\widetilde F(z,w)=\overline{F(\bar z,\bar w)}$, which has the same constant by conjugation of coefficients. This gives the asserted inequality.

For semidefinite weights add $\varepsilon I$ to each, which preserves [(33.3.3)](#equation-trace-bounds-an-exact-characterization-of-hardy-division-2) because $S,T$ are contractions. Then take the limit. In the trace calculation the order of the factors on each side of $A_i$ is essential.

<a id="subsection-trace-bounds-choosing-an-inverse-as-a-weight"></a>

### (v) Choosing an inverse as a weight

Assume $K(F)\le K<\infty$. Put $H={\mathcal A}(I)=AA^*$. Since each $A_i$ commutes with both coordinates,

$$
T H T^*={\mathcal A}(TT^*)\le H,\qquad S H S^*\le H.
$$

 For $\varepsilon>0$ the same inequalities hold for $H_\varepsilon=H+\varepsilon I$. Hence $H_\varepsilon^{-1/2} T H_\varepsilon^{1/2}$ is a contraction, so $T^*H_\varepsilon^{-1}T\le H_\varepsilon^{-1}$. Take $P=I,\ Q=H_\varepsilon^{-1}$ in [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division). It follows that

$$
{\operatorname{Tr}} H_\varepsilon^{-1}
        \le K^2{\operatorname{Tr}}(H_\varepsilon^{-1}H)\le K^2 n .
$$

 Let $\varepsilon\downarrow0$. This proves invertibility of $H$ and [(33.3.1)](#equation-trace-bounds), without a preliminary joint spectrum argument. The canonical right inverse $A^*H^{-1}$ has squared modulus $H^{-1}$, proving the asserted norm estimate. The counting estimates follow by summing the reciprocals of the smallest squared singular values. $\square$

**The column too.** Apply the same result to $S^{\mathsf T},T^{\mathsf T}$. Transposition takes $A_i$ to $A_i^{\mathsf T}$ since $S,T$ commute. Thus

<a id="equation-trace-bounds-choosing-an-inverse-as-a-weight"></a>

$$
\frac1n{\operatorname{Tr}}\left(\sum_i A_i^*A_i\right)^{-1}
                                      \le K^2.
\tag{33.3.6}
$$

 For polynomial data the estimates hold for arbitrary commuting contractions of finite size. Apply them to $rS,rT$ and pass to the limit, using $s_1\ge1/(K\sqrt n)$. The same holds for continuous bidisk algebra data by uniform polynomial approximation and the contractive calculus.

<a id="subsection-trace-bounds-every-invariant-subspace-of-one-coordinate"></a>

### (vi) Every invariant subspace of one coordinate

Set $Q=H^{-1}$ and

$$
M=\sum_i A_i^*Q A_i .
$$

 Both $S^*Q S\le Q$ and $T^*Q T\le Q$ hold. Since $A^*Q A$ is an orthogonal projection of rank $n$, its diagonal blocks give $0\le M\le mI$, ${\operatorname{Tr}} M=n$. For every $P\ge0$ with $S P S^*\le P$ *or* $T P T^*\le P$, [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division) gives

<a id="equation-trace-bounds-every-invariant-subspace-of-one-coordinate"></a>

$$
{\operatorname{Tr}}(QP)\le K^2{\operatorname{Tr}}(MP)\le mK^2{\operatorname{Tr}} P .
\tag{33.3.7}
$$

 For the second case interchange the coordinates in [Theorem 33.3.2](#theorem-an-exact-characterization-of-hardy-division).

Let $L$ be invariant under either $S$ or $T$ and $P_L$ its orthogonal projection. It satisfies the corresponding inequality since the coordinate is contractive. Writing $E_r=\mathbf1_{[0,r)}(H^{1/2})$ for $r>0$, one obtains

<a id="equation-trace-bounds-every-invariant-subspace-of-one-coordinate-2"></a>

$$
\begin{aligned}
    \left\|A^*Q P_L\right\|_{{\mathrm{HS}}}^2&\le mK^2\dim L,\\
    \left\|E_r P_L\right\|_{{\mathrm{HS}}}^2&\le mK^2 r^2\dim L .
 \end{aligned}
\tag{33.3.8}
$$

 Indeed $Q H Q=Q$ and $E_r\le r^2 Q$. These estimates hold for a subspace invariant under just one input, even if it is not invariant under the row entries.

**A consequence.** If $W\subseteq{\operatorname{ran}} E_r$ has dimension $k$, its cyclic span under $S$, and separately its cyclic span under $T$, must each have dimension at least $k/(mK^2r^2)$. Use [(33.3.8)](#equation-trace-bounds-every-invariant-subspace-of-one-coordinate-2) with either span for $L$, since ${\operatorname{Tr}}(P_L E_r)\ge k$. For a single eigenvector of one coordinate, [(33.3.8)](#equation-trace-bounds-every-invariant-subspace-of-one-coordinate-2) already bounds its inverse cost independently of $n$.

<a id="subsection-trace-bounds-a-necessary-condition-on-a-costly-direction"></a>

### (vii) A necessary condition on a costly direction

Return to strict contractions. Fix a vector $x$ and use the admissible weight $P=\sum_{k\ge0} S^k x x^* S^{*k}$. Then [(33.3.7)](#equation-trace-bounds-every-invariant-subspace-of-one-coordinate) says

<a id="equation-trace-bounds-a-necessary-condition-on-a-costly"></a>

$$
\sum_{k\ge0}\left\|A^*Q S^k x\right\|^2
    \ \le\ K^2\sum_{k\ge0}\langle M S^k x,S^k x\rangle
    \ \le\ mK^2\sum_{k\ge0}\left\|S^k x\right\|^2.
\tag{33.3.9}
$$

 The same holds for $T$. Equivalently $K^2 M-Q$ admits both representations

$$
K^2 M-Q=U-S^*US=V-T^*VT,\qquad U,V\ge0.
$$

 Indeed take $U=\sum S^{*k}(K^2 M-Q) S^k$ and similarly for $V$. The first inequality in [(33.3.9)](#equation-trace-bounds-a-necessary-condition-on-a-costly) gives positivity. Conversely these representations give the first part of [(33.3.7)](#equation-trace-bounds-every-invariant-subspace-of-one-coordinate) by trace duality.

**Testing a smallest singular vector.** For a unit eigenvector $x$ of $H$ with eigenvalue $s_1^2$, keeping only $k=0$ on the left of [(33.3.9)](#equation-trace-bounds-a-necessary-condition-on-a-costly) gives

$$
\min\left(\sum_{k\ge0}\left\|S^k x\right\|^2,\,
                \sum_{k\ge0}\left\|T^k x\right\|^2\right)
                          \ge\frac{1}{mK^2s_1^2}.
$$

 For example if ${\left\|S\right\|}\le\rho<1$, the lower bound $s_1\ge\sqrt{1-\rho^2}/(\sqrt m K)$ follows immediately. The inequality also applies when both norms are close to one but the orbit of the chosen vector decays rapidly. In unrestricted tests the sums on the left can be very long.

<a id="subsection-trace-bounds-other-right-sides-and-mixed-weights"></a>

### (viii) Other right sides and mixed weights

There is a version for two bounded analytic rows $F,G$ of possibly different lengths. Write $B_j=g_j(S,T)$, $\mathcal B(P)=\sum_j B_j P B_j^*$. The same coefficient proof gives the equivalence

<a id="equation-trace-bounds-other-right-sides-and-mixed-weights"></a>

$$
\begin{aligned}
      M_G M_G^*&\le K^2 M_F M_F^*\\
        &\ \Longleftrightarrow\
       {\operatorname{Tr}}\big(Q\mathcal B(P)\big)\le K^2{\operatorname{Tr}}\big(Q{\mathcal A}(P)\big)
 \end{aligned}
\tag{33.3.10}
$$

 where the second inequality is required for all strict commuting pairs and all weights [(33.3.3)](#equation-trace-bounds-an-exact-characterization-of-hardy-division-2). When $AA^*>0$, the inverse weight therefore yields

$$
\left\|A^*(AA^*)^{-1} B\right\|_{{\mathrm{HS}}}^2\le K^2 n
$$

 under the operator inequality in [(33.3.10)](#equation-trace-bounds-other-right-sides-and-mixed-weights), with $B=(B_j)_j$. The normalization uses the common output dimension.

**Combining row and column.** Return to $G=1$, and put $P=(\sum_i A_i^* A_i)^{-1}$, $Q=(\sum_i A_i A_i^*)^{-1}$. The argument of [§33.3(v)](#subsection-trace-bounds-choosing-an-inverse-as-a-weight) on the opposite side shows that $S P S^*\le P$ and $T P T^*\le P$. By [(33.3.2)](#equation-trace-bounds-an-exact-characterization-of-hardy-division) and [(33.3.6)](#equation-trace-bounds-choosing-an-inverse-as-a-weight),

$$
{\operatorname{Tr}}(QP)\le K^2{\operatorname{Tr}}(MP)\le mK^4 n .
$$

 In particular if $E_r$ is as in [§33.3(vi)](#subsection-trace-bounds-every-invariant-subspace-of-one-coordinate) and $D_s=\mathbf1_{[0,s)}((\sum A_i^*A_i)^{1/2})$, then

<a id="equation-trace-bounds-other-right-sides-and-mixed-weights-2"></a>

$$
\left\|E_r D_s\right\|_{{\mathrm{HS}}}^2\le m K^4 r^2 s^2 n .
\tag{33.3.11}
$$

 Use $E_r\le r^2 Q$, $D_s\le s^2 P$ successively under the trace against a positive factor. No simultaneous diagonalization of the two square roots is assumed.

<a id="subsection-trace-bounds-two-restrictions-on-a-possible-obstruction"></a>

### (ix) Two restrictions on a possible obstruction

The uniform $H^\infty$ corona estimate is equivalent to a uniform positive lower bound on $s_1$ over all finite commuting strict tests. See the finite interpolation argument in [§33.1(x)](#subsection-the-dimension-of-nearly-singular-tests-no-rapid-increase-of-the-small-singular-values)–[§33.1(xiv)](#subsection-the-dimension-of-nearly-singular-tests-what-would-suffice-for-the-full-problem). That argument also gives constants $C=C(m,\delta)$ and $0<\alpha=\alpha(m,\delta)<1$ with

$$
s_{j+k}\le C(1+\log(1+k))^\alpha s_j
                   \quad(1\le j<j+k\le n).
$$

 Together with [(33.3.1)](#equation-trace-bounds) this gives, for every such $j,k$,

<a id="equation-trace-bounds-two-restrictions-on-a-possible-obstruction"></a>

$$
\frac1{K}\sqrt{\frac{j+k}{n}}
             \le s_{j+k}
             \le C(1+\log(1+k))^\alpha s_j .
\tag{33.3.12}
$$

 For instance, if $s_j<r$ and $s_{j+k}\ge r$ for the first time at $k$, then

$$
\exp\left((r/(Cs_j))^{1/\alpha}-1\right)-1
                  \le k\le K^2 r^2 n-j+1.
$$

 The lower estimate requires many small values near an exceptionally small one. The upper estimate limits the fraction of all values that can be that small. The invariant span restrictions in [(33.3.8)](#equation-trace-bounds-every-invariant-subspace-of-one-coordinate-2) additionally control where such vectors can lie.

These conditions allow the total dimension to grow without bound. In particular the trace theorem does not estimate the operator norm of the canonical inverse independently of dimension. The distinction persists for rows augmented by the scalar generator in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), since the arguments apply to any row satisfying the pointwise bounds.

<a id="section-removing-a-rank-one-term"></a>

## 33.4. Removing a rank-one term

A scalar inner function can be fixed independently of the row in an exact representation of the inverse cost. After removing a rank-one term, an essential lower bound must be combined with the contribution from a coordinate slice.

Use the ordinary Hardy space in $z,v$. Write $S$ for multiplication by $z$ and $R_0$ for the backward shift in $v$. For an inner function $a(z,v)$ define

$$
\mathcal L_a=\overline{{\operatorname{span}}}\{ S^i R_0^j a:i,j\ge0\},\qquad
              Z=S|_{\mathcal L_a},\qquad R=R_0|_{\mathcal L_a}.
$$

 For a polynomial row $F$ with $0<\delta\le |F|\le1$ on ${\mathbb D^2}$, let ${\mathfrak M}(F)$ denote the infimum of uniform Euclidean norms of holomorphic solutions of $FG=1$. Let

$$
L_z(F)=\sup_{\zeta\in{\mathbb T}}\mathfrak M_{\mathbb D}(F(\zeta,\cdot)),
$$

 using the corresponding disk cost. The disk corona theorem bounds $L_z(F)$ in terms of row length and $\delta$.

<a id="theorem-removing-a-rank-one-term"></a>

#### Theorem 33.4.1.

 There is one scalar inner function $a$, independent of the row and its length, such that

<a id="equation-removing-a-rank-one-term"></a>

$$
\boxed{\displaystyle
      {\mathfrak M}(F)=\max\left\{ L_z(F),\
           \frac1{{\gamma_{\rm ess}}(F(Z,R)^*)}\right\}.}
\tag{33.4.1}
$$

 Each Taylor coefficient function of $a$ in one variable is a polynomial in the other. The essential minimum modulus in [(33.4.1)](#equation-removing-a-rank-one-term) is defined in [§33.4(i)](#subsection-removing-a-rank-one-term-the-exact-input-and-the-cost-on-the-edge).

This gives a test using two ordinary shifts restricted to one common cyclic subspace. The second operator in [§4.1](extremal-probabilities.md#section-one-representing-measure) had an extra term of rank one on each slice. We prove that the part affected by that term in the essential estimate is controlled by disk division. A second result locates the remaining part by a Hankel operator between two Fourier subspaces.

<a id="subsection-removing-a-rank-one-term-the-exact-input-and-the-cost-on-the-edge"></a>

### (i) The exact input and the cost on the edge

For any $T$ with infinite-dimensional Hilbert domain put

$$
{\gamma_{\rm ess}}(T)=\sup_{\dim E<\infty}\ \inf_{x\perp E,\ {\left\|x\right\|}=1}{\left\|T x\right\|},
         \qquad \gamma(T)=\inf_{{\left\|x\right\|}=1}{\left\|T x\right\|}.
$$

 By [Theorem 4.1.1](extremal-probabilities.md#theorem-one-representing-measure) and [(4.1.21)](extremal-probabilities.md#equation-one-representing-measure-one-extra-term-at-index-zero), a single $a$ as above gives

<a id="equation-removing-a-rank-one-term-the-exact-input-and-the-cost"></a>

$$
\begin{gathered}
       U:{H^2(\mathbb D_z)}\to\mathcal L_a,\quad U q=a q,\qquad
       E:\mathcal L_a\to{H^2(\mathbb D_z)},\quad E y=y(z,0),\\
       V=R+UE,\qquad
                    {\gamma_{\rm ess}}(F(Z,V)^*)=1/{\mathfrak M}(F).
 \end{gathered}
\tag{33.4.2}
$$

 Here $Z,V$ are commuting isometries and $Z$ is pure, meaning $\bigcap_{n\ge0} Z^n\mathcal L_a=0$. We recall the elementary relations in the model,

<a id="equation-removing-a-rank-one-term-the-exact-input-and-the-cost-2"></a>

$$
U^*U=1,\qquad U^*R=0,\qquad V^*U=E^*,\qquad
          ZU=U S_z,\qquad EZ=S_z E,
\tag{33.4.3}
$$

 where $S_z$ is the scalar disk shift. In fact $a(\zeta,\cdot)$ is inner for almost every $\zeta$, so it is orthogonal to each of its positive-order backward shifts. This gives $U^*R=0$. The other identities follow from the definitions and inner multiplication.

**The slice bound.** For polynomial rows one has $L_z(F)\le{\mathfrak M}(F)$ by restricting a bounded solution to $z=r\zeta$ and taking a normal limit. For any commuting pair $Z_1,V_1$ with $Z_1$ unitary and $V_1$ contractive,

<a id="equation-removing-a-rank-one-term-the-exact-input-and-the-cost-3"></a>

$$
\gamma(F(Z_1,V_1)^*)\ge1/L_z(F).
\tag{33.4.4}
$$

 Indeed use finite spectral partitions of $Z_1$, whose projections commute with $V_1$, and approximate $Z_1$ in norm by the corresponding finite-spectrum operators. The disk assertion on each summand is justified in [§33.4(ii)](#subsection-removing-a-rank-one-term-the-bound-at-a-contraction).

<a id="subsection-removing-a-rank-one-term-the-bound-at-a-contraction"></a>

### (ii) The bound at a contraction

Let $f$ be a polynomial row on the disk and $f g=1$ with a bounded holomorphic column $g$. For a contraction $B$, the disk inequality for columns gives ${\left\|g(rB)\right\|}\le{\left\|g\right\|_{\infty}}$ for $0<r<1$. Thus $f(rB)^*$ is bounded below by $1/{\left\|g\right\|_{\infty}}$, which passes to $f(B)^*$ by norm convergence. Taking the optimal constant proves the disk input to [(33.4.4)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost-3).

For completeness the column inequality for polynomials of degree at most $n$ follows from a common unitary power dilation. On $n+1$ copies of the Hilbert space extend the isometry

$$
(x_0,\ldots,x_{n-1},0)\longmapsto
       (Bx_0,(I-B^*B)^{1/2}x_0,x_1,\ldots,x_{n-1})
$$

 to a unitary. The complementary first column in the two output slots can be supplied by $((I-BB^*)^{1/2}y,-B^* y)$, using $B(I-B^*B)^{1/2}=(I-BB^*)^{1/2}B$. Compress its first $n$ powers to the first copy. The spectral theorem applied to the single unitary bounds the column norm by its circle supremum. Uniform approximation applies to $g(r\,\cdot)$.

**When a general polynomial is evaluated.** For $R,Z$ as in [§33.4](#section-removing-a-rank-one-term) one also has

<a id="equation-removing-a-rank-one-term-the-bound-at-a-contraction"></a>

$$
\gamma(F(Z,R)^*)\ge1/{\mathfrak M}(F) .
\tag{33.4.5}
$$

 On the ambient Hardy space the two operators $S,R_0$ give the compression of multiplication by the symbols $g(rz,r\bar v)$. Analytic polynomials in these two operators multiply exactly and preserve $\mathcal L_a$. Hence a bounded solution for $F$ gives a right inverse of $F(rZ,rR)$ with the same upper bound, by uniform polynomial approximation. Let $r\uparrow1$. This also proves [(33.4.5)](#equation-removing-a-rank-one-term-the-bound-at-a-contraction) for every scalar inner choice of the cyclic generator.

<a id="subsection-removing-a-rank-one-term-keeping-the-weakly-null-part"></a>

### (iii) Keeping the weakly null part

We give details to distinguish norm convergence of vectors from weak convergence in the original space. Fix a free ultrafilter on the positive integers. For a separable Hilbert space $H$, use the space $\dot H$ obtained from bounded weakly null sequences $(x_j)$ in $H$, using

$$
\langle [x_j],[y_j]\rangle=\lim_{{\mathfrak u}}\langle x_j,y_j\rangle.
$$

 Quotient out zero length and complete. Each bounded operator $B:H\to G$ acts by $\dot B[x_j]=[Bx_j]$. Products, adjoints and finite orthogonal sums are preserved. Compact operators give zero.

When $H$ is infinite dimensional we have

<a id="equation-removing-a-rank-one-term-keeping-the-weakly-null-part"></a>

$$
\gamma(\dot B)={\gamma_{\rm ess}}(B).
\tag{33.4.6}
$$

 In fact projection to a fixed finite-dimensional subspace tends to zero for every weakly null sequence, which gives $\ge$. To obtain the reverse inequality take an increasing sequence of finite-dimensional subspaces with dense union. Outside the $j$-th space, choose a unit vector with image norm at most ${\gamma_{\rm ess}}(B)+1/j$. This sequence is weakly null and has unit length in $\dot H$. $\square$

An isometry remains isometric. For the scalar disk shift $S_z$, $\dot S_z$ is unitary since the range has codimension one. In contrast, the isometry $Z$ in [(33.4.2)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost) need not have finite multiplicity.

**Notation.** All dots in [§33.4(iv)](#subsection-removing-a-rank-one-term-a-finite-square-sum-in-the-wandering-space)–[§33.4(vi)](#subsection-removing-a-rank-one-term-the-term-can-be-removed) denote these induced operators. When using coefficient spaces such as ${H^2(\mathbb D_z)}$, the weakly null condition concerns the entire sequence of Hardy functions, without any pointwise estimates.

<a id="subsection-removing-a-rank-one-term-a-finite-square-sum-in-the-wandering-space"></a>

### (iv) A finite square sum in the wandering space

Let $Z$ be any pure isometry on $H$, and let $T:H\to{H^2(\mathbb D_z)}$ intertwine it with $S_z$. Then

<a id="equation-removing-a-rank-one-term-a-finite-square-sum-in-the"></a>

$$
Z T^*-T^* S_z\ \text{is compact},\qquad
                       Z^* T^*=T^* S_z^* .
\tag{33.4.7}
$$

 For the first assertion, write $D=\ker Z^*$ and $P_D=I-ZZ^*$. The mutually orthogonal $Z^kD$ span $H$ by purity. For $b_n=T^*z^n$, put $d_n=P_D b_n$. Since $Z^* b_n=b_{n-1}$ with $b_{-1}=0$,

$$
b_n=\sum_{i=0}^n Z^{n-i} d_i,\qquad
        \sum_{i=0}^n\left\|d_i\right\|^2=\left\|b_n\right\|^2\le\left\|T\right\|^2 .
$$

 The first difference in [(33.4.7)](#equation-removing-a-rank-one-term-a-finite-square-sum-in-the) sends $z^n$ to $-d_{n+1}$. It is Hilbert–Schmidt. The second identity follows by taking the adjoint of the original intertwining. $\square$

**The other direction.** Suppose $J:{H^2(\mathbb D_z)}\to H$ has $Z J=J S_z$. Then $Z^*J-J S_z^*$ vanishes on $z{H^2(\mathbb D_z)}$ and has rank at most one. Thus in either case, after passing to the spaces of [§33.4(iii)](#subsection-removing-a-rank-one-term-keeping-the-weakly-null-part), we obtain an operator from the scalar space intertwining both shifts and their adjoints.

For use below it is enough to have $Z J-J S_z$ compact in this last direction. Indeed $\dot Z\dot J=\dot J\dot S_z$ and $\dot S_z$ is unitary. Multiplying on the left by $\dot Z^*$ and on the right by $\dot S_z^*$ gives $\dot Z^*\dot J=\dot J\dot S_z^*$. This implication uses the isometry of $Z$.

<a id="subsection-removing-a-rank-one-term-where-the-first-coordinate-is-unitary"></a>

### (v) Where the first coordinate is unitary

On $\dot{{\mathcal L}}_a$ set

$$
\mathcal Z_0=\overline{{\operatorname{span}}}\{
      \dot V^k\dot V^{*l}\dot U x:
           k,l\ge0,\ x\in\dot H^2(\mathbb D_z)\},
$$

 where $\dot H^2(\mathbb D_z)$ denotes the construction of [§33.4(iii)](#subsection-removing-a-rank-one-term-keeping-the-weakly-null-part) on ${H^2(\mathbb D_z)}$. This subspace reduces $\dot V$, since $\dot V$ is an isometry.

For every $l\ge1$ use [(33.4.3)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost-2) to write

$$
V^{*l}U=(E V^{l-1})^* .
$$

 The map $E V^{l-1}$ intertwines $Z$ with the scalar disk shift by commutation. Thus [(33.4.7)](#equation-removing-a-rank-one-term-a-finite-square-sum-in-the) gives

$$
\dot Z\dot V^{*l}\dot U
                   =\dot V^{*l}\dot U\dot S_z
                          \qquad(l\ge0),
$$

 where $l=0$ uses [(33.4.3)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost-2) directly. Commuting through $\dot V^k$ gives the same intertwining for each generator of $\mathcal Z_0$. The last argument in [§33.4(iv)](#subsection-removing-a-rank-one-term-a-finite-square-sum-in-the-wandering-space) applies to the adjoints of the shifts as well. In particular $\mathcal Z_0$ reduces $\dot Z$, and $\dot Z$ is unitary on it, since the range contains every generator.

Also ${\operatorname{ran}}\dot U,{\operatorname{ran}}\dot E^*\subset\mathcal Z_0$. Thus the difference

$$
\dot V-\dot R=\dot U\dot E
$$

 and its adjoint are supported on $\mathcal Z_0$, meaning they have range in this space and vanish on its orthogonal complement. It follows that $\mathcal Z_0$ reduces $\dot R$ and that on $\mathcal Z_0^\perp$ we have

<a id="equation-removing-a-rank-one-term-where-the-first-coordinate-is-unitary"></a>

$$
\dot R=\dot V,\qquad
                     \dot R^*=\dot V^* .
\tag{33.4.8}
$$

 This proves the structural assertion needed in [Theorem 33.4.1](#theorem-removing-a-rank-one-term).

<a id="subsection-removing-a-rank-one-term-the-term-can-be-removed"></a>

### (vi) The term can be removed

On $\mathcal Z_0$, estimate [(33.4.4)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost-3) applies to both $(\dot Z,\dot V)$ and $(\dot Z,\dot R)$. On the orthogonal complement their evaluations agree by [(33.4.8)](#equation-removing-a-rank-one-term-where-the-first-coordinate-is-unitary). The minimum modulus on an orthogonal sum is the smaller of the two minimum moduli, using infinity for a zero summand. Therefore

<a id="equation-removing-a-rank-one-term-the-term-can-be-removed"></a>

$$
\begin{aligned}
   &\min\{L_z(F)^{-1},{\gamma_{\rm ess}}(F(Z,V)^*)\}\\
   &\hspace{40pt}=\min\{L_z(F)^{-1},{\gamma_{\rm ess}}(F(Z,R)^*)\} .
 \end{aligned}
\tag{33.4.9}
$$

 Here we used [(33.4.6)](#equation-removing-a-rank-one-term-keeping-the-weakly-null-part), which applies to the polynomial operators since taking dots respects sums, products and adjoints. Equation [(33.4.2)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost) and $L_z(F)\le{\mathfrak M}(F)$ give [(33.4.1)](#equation-removing-a-rank-one-term). $\square$

**All scalar phases.** In [(33.4.9)](#equation-removing-a-rank-one-term-the-term-can-be-removed) either second operator can be replaced by

$$
V_\lambda=R+\lambda U E,\qquad |\lambda|\le1 .
$$

 It commutes with $Z$ and is contractive since $R^*R=I-E^*E$, $U^*R=0$, and $U$ is isometric. The equalities off $\mathcal Z_0$ and the estimate on $\mathcal Z_0$ still apply. In particular if ${\mathfrak M}(F)>L_z(F)$, then for every such $\lambda$

<a id="equation-removing-a-rank-one-term-the-term-can-be-removed-2"></a>

$$
{\gamma_{\rm ess}}(F(Z,V_\lambda)^*)=1/{\mathfrak M}(F).
\tag{33.4.10}
$$

 The term removed in [(33.4.8)](#equation-removing-a-rank-one-term-where-the-first-coordinate-is-unitary) need not be compact. Equation [(33.4.9)](#equation-removing-a-rank-one-term-the-term-can-be-removed) derives from its location in a reducing subspace of the induced pair.

**Scope.** Equations [(33.4.9)](#equation-removing-a-rank-one-term-the-term-can-be-removed)–[(33.4.10)](#equation-removing-a-rank-one-term-the-term-can-be-removed-2) also hold for bidisk algebra rows with a positive lower bound, by uniform polynomial approximation. The passage to dots alone does not give these equations for arbitrary $H^\infty$ symbols.

<a id="subsection-removing-a-rank-one-term-adding-successively-longer-finite-shifts"></a>

### (vii) Adding successively longer finite shifts

One may include the cost $L_z(F)$ in a limit of the backward shift tests themselves. Set $a_n=v^n a$ and let $Z_n,R_n$ denote the restrictions of the same two ordinary shifts to $\mathcal L_{a_n}$. We have

<a id="equation-removing-a-rank-one-term-adding-successively-longer-finite-shifts"></a>

$$
\boxed{\displaystyle
         {\mathfrak M}(F)=\lim_{n\to\infty}
             \frac{1}{{\gamma_{\rm ess}}(F(Z_n,R_n)^*)}.}
\tag{33.4.11}
$$

 For the proof use the orthogonal sum

$$
\mathcal L_{a_n}=\mathcal L_a\oplus\bigoplus_{j=1}^n v^j a\,{H^2(\mathbb D_z)} .
$$

 Indeed the added terms are exactly the first $n$ backward steps including the starting term, with all their $z$ shifts. Orthogonality follows fiberwise from inner multiplication in $v$. On the new summands $R_n$ maps the copy at $j$ to the copy at $j-1$, using $U$ for the copy at zero. The first operator preserves every summand and is the disk shift on each added copy.

Consequently the induced subspace $\mathcal Z_0^\perp$ of the original summand still reduces both operators after taking dots. The only connection to the new copies uses $\dot U$, with range in $\mathcal Z_0$. If ${\mathfrak M}(F)>L_z(F)$, the cost on this reducing part is already ${\mathfrak M}(F)$ by the proof of [(33.4.9)](#equation-removing-a-rank-one-term-the-term-can-be-removed), so [(33.4.5)](#equation-removing-a-rank-one-term-the-bound-at-a-contraction) proves [(33.4.11)](#equation-removing-a-rank-one-term-adding-successively-longer-finite-shifts) with equality at every $n$ in this case.

For the remaining case the sum of added copies is invariant under both adjoints. In reverse order these adjoints act as the disk backward shift in $z$ and the adjoint of the finite forward shift $J_n$ in the other index. [§33.4(viii)](#subsection-removing-a-rank-one-term-why-the-constant-is-exact) shows the cost in the limit is at least $L_z(F)$. Together with [(33.4.5)](#equation-removing-a-rank-one-term-the-bound-at-a-contraction) this proves [(33.4.11)](#equation-removing-a-rank-one-term-adding-successively-longer-finite-shifts).

<a id="subsection-removing-a-rank-one-term-why-the-constant-is-exact"></a>

### (viii) Why the constant is exact

Fix $\zeta\in{\mathbb T}$. In the new copies take a unit vector in $\mathbb C^n$ times the normalized disk Hardy kernel at $r\zeta$. These vectors tend weakly to zero as $r\uparrow1$. The disk backward shift acts on the kernel by the scalar $r\bar\zeta$, so

$$
{\gamma_{\rm ess}}(F(Z_n,R_n)^*)\le\gamma(F(\zeta,J_n)^*).
$$

 On increasing $n$ the right side decreases to the minimum modulus of the adjoint of disk multiplication by $F(\zeta,\cdot)$, since ordinary polynomials are dense and the finite spaces are invariant under the adjoint.

**The disk identity.** For a disk row $f$, this last minimum modulus equals $1/\mathfrak M_{\mathbb D}(f)$. We include the short lifting argument. A bounded column gives a Hardy operator right inverse. Conversely, suppose the least Hardy right inverse norm is $K<\infty$. It is attained by choosing solutions orthogonal to the kernel. On each $t^k H^2({\mathbb D})$ one has the same bound by the shift isometry.

For a finite chain of these subspaces take a norm $\le K$ right inverse preserving the chain as in [(8.3.15)](delayed-division-and-powers.md#equation-congruences-for-inverse-columns-a-linear-operator-for-an-entire). To recall the extension from a smaller space to a larger one, let $B$ be the minimum norm inverse on the larger space. The difference of the old inverse and $B$ takes values in the kernel with norm at $x$ bounded by ${\left\|(K^2 I-B^*B)^{1/2} x\right\|}$ by orthogonality. Factor through that square root with a contraction and extend the contraction by zero. Adding back $B$ proves the extension.

Weak operator compactness gives a right inverse preserving the entire chain. The averages of its translates $S^{*k} T S^k$ have a weak operator cluster point commuting with the shift, as in [(8.3.17)](delayed-division-and-powers.md#equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift). It is multiplication by its column at one, bounded by $K$ by evaluation on kernels. This proves the identity and finishes [(33.4.11)](#equation-removing-a-rank-one-term-adding-successively-longer-finite-shifts). $\square$

<a id="subsection-removing-a-rank-one-term-removing-both-unitary-parts"></a>

### (ix) Removing both unitary parts

Return to $Z,V$ from [(33.4.2)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost). Let ${\mathcal Z}$ be the closed span of all common reducing subspaces of $\dot Z,\dot V$ on which $\dot Z$ is unitary. Define ${\mathcal W}$ analogously using $\dot V$, and put

$$
{\mathcal K}=({\mathcal Z}+{\mathcal W})^\perp .
$$

 These definitions use only the pair. The subspaces ${\mathcal Z},{\mathcal W}$ reduce both operators, with the designated operator unitary on each by surjectivity on the generating parts and closed range. The projections onto the two subspaces commute. Indeed any projection reducing the pair preserves each of these maximal spaces. The closed span of its image of a generating part is again reducing, with the specified operator onto there. Use the same argument for the complementary projection.

In particular ${\mathcal Z}+{\mathcal W}$ is the orthogonal sum of ${\mathcal Z}$ and ${\mathcal W}\cap\mathcal Z^\perp$. Since $\mathcal Z_0\subset{\mathcal Z}$, on ${\mathcal K}$ we have $\dot V=\dot R$ with equality of adjoints too. Let $L_w(F)$ be the slice cost with the coordinates interchanged. Equations [(33.4.2)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost), [(33.4.4)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost-3), [(33.4.6)](#equation-removing-a-rank-one-term-keeping-the-weakly-null-part) give

<a id="equation-removing-a-rank-one-term-removing-both-unitary-parts"></a>

$$
{\mathfrak M}(F)=\max\left\{L_z(F),L_w(F),
       \ \gamma\big(F(\dot Z,\dot V)^*|_{{\mathcal K}}\big)^{-1}\right\}.
\tag{33.4.12}
$$

 Use zero for the last cost if ${\mathcal K}=0$. For this identity we only need the two slice lower bounds, since each slice cost is at most ${\mathfrak M}(F)$.

**[Theorem 33.4.2](#theorem-the-two-models-agree-on-the-remaining-part).** In a mixed Fourier realization, every vector of ${\mathcal K}$ belongs to the isometric part of a specific Hankel operator after passage to weakly null sequences. This operator gives a unitary equivalence with the corresponding space for the model reflected in the two coordinates.

<a id="subsection-removing-a-rank-one-term-the-reflected-realization"></a>

### (x) The reflected realization

We use normalized Haar measure on ${\mathbb T^2}$ and the following subspaces of $L^2$, specified by their Fourier indices:

$$
\begin{array}{c|cc}
      &z&w\\ \hline
    H &\ge0&\ge0\\
    {\mathcal X}&\ge0&<0\\
    {\mathcal Y}&<0&\ge0
 \end{array}
$$

 Identify the space in $z,v$ with ${\mathcal X}$ via $z^i v^j\mapsto z^i w^{-1-j}$. From [§4.1(xv)](extremal-probabilities.md#subsection-one-representing-measure-a-scalar-inner-function), $\theta(z,v)=v a(z,v)$ is inner with the expansion

<a id="equation-removing-a-rank-one-term-the-reflected-realization"></a>

$$
\frac{1+\theta(z,v)}{1-\theta(z,v)}
          =1+2\sum_{k,l\ge1}{\widehat{\mu}}(k,-l)z^k v^l .
\tag{33.4.13}
$$

 Write $T$ for unitary multiplication by $\theta(z,\bar w)$ on the torus. Then $T H\subset H\oplus{\mathcal X}$ and $T^*H\subset H\oplus{\mathcal Y}$. Put

$$
C=P_H T|_H,\qquad D=P_{{\mathcal X}}T|_H,\qquad
                         D'=P_{{\mathcal Y}}T^*|_H .
$$

 We have $\mathcal L_a=\overline{{\operatorname{ran}} D}$ in this realization. Indeed $D(z^i w^j)=Z^i R^j a$ after the stated identification. In particular

<a id="equation-removing-a-rank-one-term-the-reflected-realization-2"></a>

$$
D S_z=Z D,\qquad D S_w=R D
\tag{33.4.14}
$$

 for ordinary forward shifts on $H$.

Use primes for the other model $\mathcal L'=\overline{{\operatorname{ran}} D'}$. It comes from interchanging the two variables of the measure. The corresponding inner symbol in the mixed realization is $\overline{\theta(z,\bar w)}$. The second coordinate $W'$ acts by multiplication by $w$ there. The first is $V'=R'+U'E'$, with $R'=P_{{\mathcal Y}}z|_{\mathcal L'}$ and $U',E'$ defined by interchanging the coordinates.

<a id="subsection-removing-a-rank-one-term-from-one-mixed-quadrant-to-the-other"></a>

### (xi) From one mixed quadrant to the other

Define $B=P_{{\mathcal Y}}T^*|_{\mathcal L_a}$. For $q\in H$ we have $T^* D q=q-T^* C q$. Consequently $T^*\mathcal L_a\subset H\oplus{\mathcal Y}$ and

<a id="equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the"></a>

$$
BD=-D'C,\qquad {\operatorname{ran}} B\subset\mathcal L',\qquad
         B^* B+D D^*=I_{\mathcal L_a}.
\tag{33.4.15}
$$

 The last identity follows by taking norms since the $H$-component of $T^*|_{\mathcal L_a}$ is $D^*$. Interchange the variables to see that $B^*=P_{{\mathcal X}}T|_{\mathcal L'}$, with $B B^*+D'D'^*=I_{\mathcal L'}$. On the full quadrants the entries of $P_{{\mathcal Y}}T^*|_{{\mathcal X}}$ between $z^i w^{-1-j}$ and $z^{-1-k}w^l$ are

$$
\overline{{\widehat{\theta}}(i+k+1,j+l+1)} .
$$

 Thus this is a Hankel matrix in both indices.

We will need the relations

<a id="equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the-2"></a>

$$
\begin{array}{ll}
       B Z=R' B, & B V=W'B-D'E,\\
       B^*W'=R B^*, &B^* V'=Z B^*-D E'.
 \end{array}
\tag{33.4.16}
$$

 For the first, multiply $T^* y$ by $z$ and project on ${\mathcal Y}$. For the second, in the mixed realization

$$
V y=w y-E y+T(E y).
$$

 Here $E y$ is the coefficient at $w^{-1}$. After multiplying by $T^*$, the last term belongs to $H$, the middle term contributes $-D'E y$, and the first gives $W' B y$. The other two identities are obtained by using $T$ in place of $T^*$ with the two coordinates interchanged.

<a id="subsection-removing-a-rank-one-term-every-conditional-measure-is-singular"></a>

### (xii) Every conditional measure is singular

We verify an additional feature of the construction in [§4.1](extremal-probabilities.md#section-one-representing-measure). At every stage impose also $\epsilon_j{\left\|W_j\right\|_{\infty}}\le2^{-j}$, allowed in [(4.1.9)](extremal-probabilities.md#equation-one-representing-measure-a-positive-density-with-two-specified) there. The quantities $W_j$ are fixed before choosing $\epsilon_j$. The densities $A_j$ in that construction have Haar marginals. In the difference $A_j-A_{j-1}$ both absolute frequency indices tend to infinity with $j$.

For each fixed $w\in{\mathbb T}$ the probability $A_j(z,w){\,d} m_{\mathbb T}(z)$ therefore has a weak limit $\nu_w$. Each fixed Fourier coefficient becomes a polynomial in $w,\bar w$ independent of all later stages. These weakly continuous probabilities disintegrate $\mu$ by testing on trigonometric polynomials. Write $Q_j=b_j(z)-b_j(w)$ as before. We claim

<a id="equation-removing-a-rank-one-term-every-conditional-measure-is-singular"></a>

$$
\sup_{w\in{\mathbb T}}\int |Q_j|^2{\,d}\nu_w
               \le 2\epsilon_j{\left\|W_j\right\|_{\infty}}+O(\epsilon_j^2).
\tag{33.4.17}
$$

 Indeed the gaps let us use the density at step $j$ in this integral. Recall its form, with $b=b_j(z)$, $c=b_j(w)$, $A=A_{j-1}$:

$$
A_j=A+2{\operatorname{Re}}\sum_{k=1}^{K}C_k (b\bar c)^k,\qquad
                         C_1=A-\epsilon_j W_j .
$$

 Expand $|b-c|^2$ and replace $|b|^2,|c|^2$ by one also after combining factors of opposite signs. The pointwise multiplier errors are at most $O(\epsilon_j^2)$ by the choice of $\tau$ in [(4.1.12)](extremal-probabilities.md#equation-one-representing-measure-the-two-signs-at-one-stage) there. Every remaining nonzero power of $b\bar c$ or its conjugate integrates to zero in $z$ alone since $N_j$ exceeds all coefficient degrees. The result integrates $2(A-C_1)$, proving [(33.4.17)](#equation-removing-a-rank-one-term-every-conditional-measure-is-singular).

<a id="subsection-removing-a-rank-one-term-restriction-of-the-hankel-map"></a>

### (xiii) Restriction of the Hankel map

For fixed $w$, $|Q_j(\cdot,w)|^2$ tends weak-star to two in $L^\infty({\mathbb T})$, by the high frequencies of $b_j$ and its modulus tending uniformly to one. Thus [(33.4.17)](#equation-removing-a-rank-one-term-every-conditional-measure-is-singular) implies that $\nu_w$ is singular for every $w$. The identical assertion holds for the other conditional measures.

For fixed $k$, only finitely many ${\widehat{\mu}}(k,-l)$ are nonzero, and likewise for fixed $l$. The same finite support on each axis-parallel line holds for $\theta$ by expanding the inverse Cayley transform in [(33.4.13)](#equation-removing-a-rank-one-term-the-reflected-realization). Indeed both degrees in the nonconstant terms on the right there are at least one. In particular the series in $z$ on the right of [(33.4.13)](#equation-removing-a-rank-one-term-the-reflected-realization) at $v=\bar w$ is precisely the Herglotz transform of $\nu_w$. This follows from $\int \bar z^k{\,d}\nu_w(z)=\sum_l{\widehat{\mu}}(k,-l)\bar w^l$. The one-variable version of [§4.1(xv)](extremal-probabilities.md#subsection-one-representing-measure-a-scalar-inner-function) gives inner functions $\theta(\cdot,\bar w)$ for every $w$.

Consequently $v\mapsto\theta(\cdot,v)$ is continuous on the closed disk with values in ${H^2(\mathbb D_z)}$. It is weakly continuous by the polynomial coefficient functions and the unit ball bound. At every boundary point the norm of the value is one, giving strong continuity there. In the interior use analyticity. Thus $\theta$ can be approximated uniformly in $v$ in this Hilbert space norm by polynomials in $z,v$, using Fejér means in $v$.

It follows that

<a id="equation-removing-a-rank-one-term-restriction-of-the-hankel-map"></a>

$$
D|_{{H^2(\mathbb D_w)}}\ \text{and}\ D'|_{{H^2(\mathbb D_z)}}
                                 \ \text{are compact}.
\tag{33.4.18}
$$

 In fact a polynomial symbol gives a finite rank map on $q(w)$. The norm of the error is bounded by $\sup_{v\in{\mathbb T}}\left\|\theta(\cdot,v)-p(\cdot,v)\right\|_{{H^2(\mathbb D_z)}}$ by integrating first in $z$. The other case reverses the variables.

<a id="subsection-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach"></a>

### (xiv) What ordinary Hardy vectors can reach

We claim

<a id="equation-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach"></a>

$$
\dot D^*|_{{\mathcal K}}=0 .
\tag{33.4.19}
$$

 Put $J=P_{{\mathcal K}}\dot D$. By [(33.4.14)](#equation-removing-a-rank-one-term-the-reflected-realization-2) and [(33.4.8)](#equation-removing-a-rank-one-term-where-the-first-coordinate-is-unitary), this intertwines the two ordinary forward shifts after passing to weakly null sequences with the isometries $(\dot Z,\dot V)|_{\mathcal K}$.

On $\dot H$ the two ordinary shifts after passage to dots are doubly commuting isometries. Their joint defect, the product of the projections to the two adjoint kernels, is zero because the original product had rank one. Use the Wold decomposition in the first shift. Its pure part is the closed span of the shifts of the kernel of its adjoint. This kernel consists of classes of functions depending on $w$ alone and their limits, by taking the induced projection. Thus $J$ vanishes there by [(33.4.18)](#equation-removing-a-rank-one-term-restriction-of-the-hankel-map) and on the whole pure part by intertwining.

The same conclusion for the pure part of the second shift uses $D q(z)=U q$ and ${\operatorname{ran}}\dot U\subset{\mathcal Z}$. Both Wold decompositions reduce both shifts, and their projections commute by double commutation. It remains to consider the simultaneous unitary part. On that part the range of $J$ is contained in

$$
\bigcap_{k\ge0}(\dot Z\dot V)^k{\mathcal K}
$$

 by the intertwining. This intersection is zero. Indeed for two commuting isometries the intersection of the ranges of powers of the product is invariant under both factors. The product is onto there, so both isometries are onto there, and it reduces both. The definition of ${\mathcal K}$ excludes such a nonzero reducing subspace. Hence $J=0$, proving [(33.4.19)](#equation-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach). $\square$

We use the same argument in the reflected model to get $\dot D'^*|_{\mathcal K'}=0$, with $\mathcal K'$ defined using $V',W'$.

<a id="subsection-removing-a-rank-one-term-the-two-models-agree-on-the-remaining-part"></a>

### (xv) The two models agree on the remaining part

<a id="theorem-the-two-models-agree-on-the-remaining-part"></a>

#### Theorem 33.4.2.

 With the single inner function of [§33.4(xii)](#subsection-removing-a-rank-one-term-every-conditional-measure-is-singular),

<a id="equation-removing-a-rank-one-term-the-two-models-agree-on-the"></a>

$$
\boxed{\begin{gathered}
     \dot B:{\mathcal K}\longrightarrow\mathcal K'\text{ is unitary},\\
     \dot B\,\dot Z|_{\mathcal K}=\dot V'\dot B|_{\mathcal K},\qquad
     \dot B\,\dot V|_{\mathcal K}=\dot W'\dot B|_{\mathcal K} .
 \end{gathered}}
\tag{33.4.20}
$$

 Moreover on ${\mathcal K}$ this map agrees with multiplication by $\overline{\theta(z,\bar w)}$ in the induced ambient $L^2$ spaces, by [(33.4.19)](#equation-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach) and the two components of $T^*|_{\mathcal L_a}$ in [(33.4.15)](#equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the).

**Proof.** Equation [(33.4.19)](#equation-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach) and [(33.4.15)](#equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the) give isometry on ${\mathcal K}$. In [(33.4.16)](#equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the-2) we have $\dot B\dot Z=\dot R'\dot B$. Since ${\mathcal K}$ is invariant under $\dot Z$, equality of the two norms in this formula gives $\dot E'\dot B|_{\mathcal K}=0$ by $R'^*R'=I-E'^*E'$. Hence $\dot R'$ can be replaced there by $\dot V'$. Also $\dot E|_{\mathcal K}=0$ by [§33.4(iv)](#subsection-removing-a-rank-one-term-a-finite-square-sum-in-the-wandering-space), giving the second equality of [(33.4.20)](#equation-removing-a-rank-one-term-the-two-models-agree-on-the).

For the adjoints, take adjoints of the last two relations of [(33.4.16)](#equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the-2):

$$
\dot W'^* \dot B=\dot B\dot R^*,\qquad
  \dot V'^*\dot B=\dot B\dot Z^*-\dot E'^*\dot D^* .
$$

 On ${\mathcal K}$ use [(33.4.8)](#equation-removing-a-rank-one-term-where-the-first-coordinate-is-unitary), [(33.4.19)](#equation-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach). Therefore the image reduces both primed operators. It lies in $\mathcal K'$ since it has no nonzero common reducing part on which either coordinate is unitary. Here we use the commuting projection observation in [§33.4(ix)](#subsection-removing-a-rank-one-term-removing-both-unitary-parts), applied to the image.

The same proof in the reverse direction shows that $\dot B^*$ maps $\mathcal K'$ isometrically into ${\mathcal K}$. By [(33.4.15)](#equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the) with primes reversed, $\dot B\dot B^*=I$ on $\mathcal K'$, giving surjectivity. $\square$

<a id="subsection-removing-a-rank-one-term-a-necessary-condition-on-expensive-rows"></a>

### (xvi) A necessary condition on expensive rows

No ultrafilter is needed in the next statement. Suppose $F$ is a polynomial row as in [§33.4](#section-removing-a-rank-one-term) and

$$
{\mathfrak M}(F)>\max\{L_z(F),L_w(F)\}.
$$

 Then there are weakly null unit vectors $y_j\in\mathcal L_a$ such that

<a id="equation-removing-a-rank-one-term-a-necessary-condition-on-expensive-rows"></a>

$$
\begin{aligned}
    &{\left\|F(Z,R)^* y_j\right\|}\to 1/{\mathfrak M}(F),\qquad
      {\left\|F(Z,V)^* y_j\right\|}\to 1/{\mathfrak M}(F),\\
    &{\left\|D^* y_j\right\|}\to0,\qquad {\left\|B y_j\right\|}\to1 .
 \end{aligned}
\tag{33.4.21}
$$

 For each fixed $n$ their projections to $z$-degree at most $n$ and to $v$-degree at most $n$ tend to zero in norm.

Indeed choose a weakly null sequence approaching the essential minimum in [(33.4.2)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost), as in [§33.4(iii)](#subsection-removing-a-rank-one-term-keeping-the-weakly-null-part). For every free ultrafilter its class belongs to ${\mathcal K}$ because both reducing parts in [§33.4(ix)](#subsection-removing-a-rank-one-term-removing-both-unitary-parts) have a strict gap above the attained minimum, by [(33.4.4)](#equation-removing-a-rank-one-term-the-exact-input-and-the-cost-3) in each order. Equations [(33.4.8)](#equation-removing-a-rank-one-term-where-the-first-coordinate-is-unitary), [(33.4.15)](#equation-removing-a-rank-one-term-from-one-mixed-quadrant-to-the), [(33.4.19)](#equation-removing-a-rank-one-term-what-ordinary-hardy-vectors-can-reach) give the asserted limits along each ultrafilter and hence along the sequence.

For the $v$ projection, use that $\dot E\dot R^k=0$ on ${\mathcal K}$ for every $k$. For the $z$ projection, the description in [§33.4](#section-removing-a-rank-one-term) shows that the first $n+1$ coefficient functions in $z$ of members of $\mathcal L_a$ have a common finite bound on their $v$-degrees. Indeed one may take the maximum degree among the corresponding first coefficients of $a$, since $R_0$ can only lower these degrees. Thus that projection on the subspace is finite rank.

We may also replace $V$ by any $V_\lambda$ of [§33.4(vi)](#subsection-removing-a-rank-one-term-the-term-can-be-removed) in [(33.4.21)](#equation-removing-a-rank-one-term-a-necessary-condition-on-expensive-rows), uniformly for $|\lambda|\le1$ by the bounded polynomial dependence for a fixed row.

<a id="subsection-removing-a-rank-one-term-the-estimate-that-would-suffice"></a>

### (xvii) The estimate that would suffice

For the one fixed $a$ above it suffices to bound below the essential minimum modulus of $F(Z,R)^*$ uniformly for polynomial rows with a prescribed length and pointwise bounds. Indeed [(33.4.1)](#equation-removing-a-rank-one-term) and the disk corona theorem [[11]](../references.md#ref-carleson-corona) then give the uniform bidisk bound. Polynomial approximation of dilates and a normal limit give the full assertion.

Equivalently one may just rule out sequences of polynomial rows $F_j$ with those same bounds and unit vectors $y_j\in\mathcal L_a$ for which

<a id="equation-removing-a-rank-one-term-the-estimate-that-would-suffice"></a>

$$
\begin{gathered}
      y_j\rightharpoonup0,\qquad {\left\|F_j(Z,R)^*y_j\right\|}\to0,\qquad
           {\left\|B y_j\right\|}\to1,\\
      {\left\|P_{z\le n} y_j\right\|}+{\left\|P_{v\le n} y_j\right\|}\to0
                                       \qquad(n\text{ fixed}).
 \end{gathered}
\tag{33.4.22}
$$

 If the uniform bound fails, apply [(33.4.21)](#equation-removing-a-rank-one-term-a-necessary-condition-on-expensive-rows) to each sufficiently expensive row, choosing a term with both low-degree projections through $j$ and all norm errors below $1/j$. Vanishing of those projections already implies weak convergence by polynomial density. Conversely [(33.4.5)](#equation-removing-a-rank-one-term-the-bound-at-a-contraction) shows that [(33.4.22)](#equation-removing-a-rank-one-term-the-estimate-that-would-suffice) forces unbounded costs.

**The fixed singular entry.** For any fixed bounded analytic corona row $f$, use $A=(\exp(-(1+zw)/(1-zw)),f\circ\Phi)$ from [§4.1(xix)](extremal-probabilities.md#subsection-one-representing-measure-what-the-single-measure-tests). Take $F_j$ polynomial approximations to dilates of $A$ with errors tending uniformly to zero and radii increasing to one, using a fixed normalization if needed. A positive lower bound in [(33.4.1)](#equation-removing-a-rank-one-term) for the essential minimum moduli of that sequence suffices for $f$. This follows by the disk bound, normal limits and the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

The argument removes the scalar correction and locates the remaining obstruction in [(33.4.22)](#equation-removing-a-rank-one-term-the-estimate-that-would-suffice). It does not exclude the simultaneous limits there.

<a id="section-a-rank-one-defect"></a>

## 33.5. A rank-one defect

In a sequence algebra the closure of evaluations distinguishes two kinds of boundary character. The spectrum of a defect and the order of a class in a quotient record this distinction. The result is a dichotomy and does not assert the existence of a character outside that closure.

Let $A={A(\mathbb D^2)}$ be the closed bidisk algebra, $R=\ell^\infty(\mathbb N,A)$ with $\mathbb N=\{1,2,\ldots\}$, and $M(R)$ its character space. Let $E$ be the closure in $M(R)$ of evaluations at $(n,z,w)\in\mathbb N\times{\mathbb D^2}$. Consider the matrix algebra

$$
D=\prod_{n\ge1}^{\infty} M_{n+1}(A),\qquad
  D_\chi=D/\overline{(\ker\chi)D}\qquad(\chi\in M(R)).
$$

 The norm is the supremum of the numerical operator norms. The ideal uses finite sums of products with scalar sequences in $\ker\chi$. Write $e=(e_{00})_n$ for the first matrix unit.

**Main result.** The full bidisk corona assertion is equivalent to each of the following statements.

- In every $D_\chi$ the two equations

  <a id="equation-a-rank-one-defect"></a>

  $$
  YX=1,\qquad XY=1-e
  \tag{33.5.1}
  $$

   have no simultaneous solution, even if the test is restricted to lower bidiagonal $X$ and upper bidiagonal $Y$.

- The class of $e$ has infinite order in $K_0(D_\chi)$ for every $\chi$.

- For every $\chi$ with $\chi(z)=1$ and $\chi((z^n)_n)=0$, the spectrum in $D_\chi$ of

  $$
  d_n={\operatorname{diag}}\big(1,\omega z,\ldots,(\omega z)^n\big)
  $$

   contains $1/2$. Here $\omega\in{\mathbb T}$ is fixed of infinite order.

It suffices throughout to use characters also satisfying $\chi(w)=1$ and $\chi((h(r_n z,r_n w))_n)=0$, where $h$ is the singular generator of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and $r_n$ is fixed below.

This is an equivalence. Whether [(33.5.1)](#equation-a-rank-one-defect) is impossible in all these quotients remains open in this argument.

<a id="subsection-a-rank-one-defect-detecting-an-individual-character"></a>

### (i) Detecting an individual character

We use a general choice $L=(L_n)$ of positive integers, writing $D(L),D(L)_\chi$ for the algebras with sizes $L_n+1$. Use the same convention for $e,d$, and put $Z_L=(z^{L_n})_n$. Call $\chi$ accessible if $\chi\in E$. No sequential assumption is made about this closure.

<a id="theorem-a-spectral-dichotomy-over-a-boundary-character"></a>

#### Theorem 33.5.1. A spectral dichotomy over a boundary character

 Suppose that $\chi(z)=1,\ \chi(Z_L)=0$. Then exactly one of the following holds.

1. If $\chi\in E$, then $\operatorname{sp}_{D(L)_\chi}d={\overline{\mathbb D}}$. The class of $e$ has infinite order.

2. If $\chi\notin E$, then $\operatorname{sp}_{D(L)_\chi}d=\{0\}\cup{\mathbb T}$. In this case [(33.5.1)](#equation-a-rank-one-defect) holds for some $X,Y$ with bidiagonal lifts and $[e]=0$ in $K_0$, although $e\ne0$.

<a id="theorem-accessibility-and-the-order-of-the-endpoint-class"></a>

#### Theorem 33.5.2. Accessibility and the order of the endpoint class

 For an arbitrary character, accessibility is equivalent to infinite order of $[e]$ for every $L$. It is also equivalent to the two endpoint characters lying in the same connected component of the fiber over $\chi$ of the restriction map

<a id="equation-a-rank-one-defect-detecting-an-individual-character"></a>

$$
M\bigg(\prod_{n\ge1}^{\infty} C([0,1],A)\bigg)
                            \longrightarrow M(R).
\tag{33.5.2}
$$

 All fibers are connected if and only if the full corona assertion holds. Continuity of a path is required separately for each $n$. There is no common modulus of continuity.

**Character separation.** By the definition of the topology, $\chi\notin E$ exactly when there is a finite row $F\in R^{1\times m}$ such that

<a id="equation-a-rank-one-defect-detecting-an-individual-character-2"></a>

$$
\chi(F)=0,\qquad
     0<\delta\le |F_n(z,w)|\le 1\quad(n\ge1,\ (z,w)\in{\overline{\mathbb D}^{\,2}}).
\tag{33.5.3}
$$

 Indeed subtract the character values from finitely many tests and normalize. We use Euclidean row and column norms.

<a id="subsection-a-rank-one-defect-all-powers-avoid-an-open-annulus"></a>

### (ii) All powers avoid an open annulus

Given [(33.5.3)](#equation-a-rank-one-defect-detecting-an-individual-character-2), let $J$ be any index set mapping to $\mathbb N$ and pull $R$ back by repetition to $\ell^\infty(J,A)$. Let $\xi$ be any character there restricting to $\chi$. For every choice of integers $k_j\ge0$ and phases $\gamma_j$ we have

<a id="equation-a-rank-one-defect-all-powers-avoid-an-open-annulus"></a>

$$
{\left|\xi\big((\gamma_j z^{k_j})_j\big)\right|}
                                                \in\{0,1\}.
\tag{33.5.4}
$$

 The same holds for the other coordinate. In particular $|\chi(z)|=|\chi(w)|=1$, since if, for example, $\chi(z)=0$, solve at $z=0$ in $w$ and divide the error by $z$.

**Proof.** Use the disk corona theorem [[11]](../references.md#ref-carleson-corona) with a uniform bound depending on $m,\delta$. For disk algebra data choose disk algebra solutions by dilating a bounded solution a little, then dividing by its pairing with the undilated row. The latter is uniformly close to 1 on that disk by continuity of the row.

Fix $0<|\beta|<1$. For $k=k_j>0$ solve at all roots $\lambda$ of $\gamma_j z^k=\beta$ in the other variable. Interpolate the columns using the cardinal functions

$$
\left(\frac1k\sum_{a=0}^{k-1}
                                   (z/\lambda)^a\right)^2.
$$

 Their absolute sum is at most $|\beta|^{-2}$ on ${\overline{\mathbb D}}$ by discrete Parseval. Thus the resulting column $Y$ is uniformly bounded. Divide $1-FY$ by $\gamma_j z^k-\beta$. The quotient is in $A$ by removability and bounded uniformly using the maximum principle in $z$ and the boundary lower bound $1-|\beta|$. For $k=0$ take $Y=0$. Hence the tuple $(F,\gamma_j z^{k_j}-\beta)$ generates the unit ideal in the product. This proves [(33.5.4)](#equation-a-rank-one-defect-all-powers-avoid-an-open-annulus). The division at $z=0$ above uses the same argument. $\square$

<a id="subsection-a-rank-one-defect-finding-a-power-with-character-value-zero"></a>

### (iii) Finding a power with character value zero

Let $\chi\notin E$, and let $F$ satisfy [(33.5.3)](#equation-a-rank-one-defect-detecting-an-individual-character-2). Then $\chi$ kills every finitely supported sequence. Indeed otherwise it would restrict to a character of one copy of $A$, hence to a closed bidisk evaluation by polynomial density.

<a id="lemma-finding-a-power-with-character-value-zero"></a>

#### Lemma 33.5.3.

 There is $L$ with $\chi(Z_L)=0$. One may prescribe $L$ whenever the oscillation

$$
b_n(t)=\max_{\zeta\in{\mathbb T},\ w\in{\overline{\mathbb D}}}
             |F_n(\zeta e^{it},w)-F_n(\zeta,w)|
$$

 satisfies $\int_{\mathbb T} K_{L_n}(t)b_n(t)\,dm(t)\to0$, where $K_q(t)=|\sum_{j=0}^q e^{ijt}|^2/(q+1)$ and $dm=dt/(2\pi)$.

**Proof.** On ${\mathbb T}\times{\overline{\mathbb D}}$ take a continuous column $a_n$, analytic in $w$, with $F_na_n=1$ and $|a_n|\le C(m,\delta)$. Indeed at each $\zeta$ take the disk inverse of [§33.5(ii)](#subsection-a-rank-one-defect-all-powers-avoid-an-open-annulus). It still pairs within $1/2$ of one in a neighborhood of $\zeta$. Divide by this pairing and patch with a continuous partition of unity on the circle.

Convolve $a_n$ in the first variable with $K_{L_n}$. The result multiplied by $z^{L_n}$ extends to a column $V_n$ in $A$ of norm at most the same $C$. Moving the row through the convolution gives

<a id="equation-a-rank-one-defect-finding-a-power-with-character-value"></a>

$$
{\left\|F_n V_n-z^{L_n}\right\|_{\infty}}
           \le C\int_{\mathbb T} K_{L_n}(t)b_n(t)\,dm(t).
\tag{33.5.5}
$$

 Use the maximum principle after the boundary estimate. Apply $\chi$ to get the result. Each $b_n$ is continuous and vanishes at zero, so a choice exists. In particular $L_n=n$ works if ${\left\|\partial_z F_n\right\|_{\infty}}=O(\sqrt n)$, since $\int |t|K_n(t)\,dm(t)=O(\log(n+1)/n)$ for $|t|\le\pi$, by $K_n(t)\lesssim\min(n+1,1/(nt^2))$. $\square$

<a id="subsection-a-rank-one-defect-the-spectrum-fills-the-disk-or-misses-its-interior-annuli"></a>

### (iv) The spectrum fills the disk or misses its interior annuli

Write $B(L)=\prod^\infty_n A^{L_n+1}$ for the diagonal algebra, with the maximum norm at each index. Its quotient $B(L)_\chi$ embeds in $D(L)_\chi$. Indeed diagonal extraction is a contractive $B(L)$-bimodule projection preserving the ideals used in forming the quotients. It also takes any inverse of a diagonal element to an inverse in the diagonal quotient. Thus both spectra of a diagonal element agree.

Assume $\chi(z)=1,\ \chi(Z_L)=0$. The sets $\{n:L_n>j\}$ have indicator of character value one for each fixed $j$. Otherwise some fixed value of $L_n$ would be selected by $\chi$, which would imply $\chi(Z_L)=1$. Selecting the zeroth and last entries and composing with $\chi$ gives values 1 and 0 on $d$. Likewise every $\omega^j$, $j\ge0$, is a value, using index $\min(j,L_n)$. The closed spectrum thus contains $\{0\}\cup{\mathbb T}$. If $\chi\notin E$, apply [(33.5.4)](#equation-a-rank-one-defect-all-powers-avoid-an-open-annulus) to the characters of $B(L)_\chi$ to get equality.

**The accessible case.** Take a net of evaluations approaching $\chi$. Along it, $z\to1,\ |z|^{L_n}\to0$. For $0<r<1$, let $j$ be the first index with $|z|^j\le r$. Then $|z|^j\to r$ and $L_n-j\to\infty$. For any $\varepsilon>0$ some finite initial segment of $\omega^k$ is $\varepsilon$-dense on ${\mathbb T}$. At the indices $j+k$ of this segment, $z^k\to1$ uniformly. Hence the distance from any prescribed point of modulus $r$ to the diagonal entries tends to zero.

Choosing nearest entries and taking a cluster point of their evaluation characters gives a character of $B(L)_\chi$ with the prescribed value. The norm of $d$ is at most one, giving exactly ${\overline{\mathbb D}}$. $\square$

<a id="subsection-a-rank-one-defect-how-the-spectral-gap-produces-a-rank-one-defect"></a>

### (v) How the spectral gap produces a rank-one defect

Suppose $\chi(z)=1,\ \chi(Z_L)=0,\ \chi\notin E$. In $D(L)_\chi$ let $U$ be the forward shift, $V$ the backward shift, both truncated at the endpoints. With $f$ the last matrix unit we have

<a id="equation-a-rank-one-defect-how-the-spectral-gap-produces-a"></a>

$$
VU=1-f,\qquad UV=1-e,\qquad
           dU=\omega Ud,\qquad Vd=\omega dV.
\tag{33.5.6}
$$

 The last two identities use that the central variable $z$ equals 1 in this quotient.

Form the diagonal idempotent

<a id="equation-a-rank-one-defect-how-the-spectral-gap-produces-a-2"></a>

$$
P=1-\frac1{2\pi i}\int_{|\lambda|=1/2}
                                 (\lambda-d)^{-1}\,d\lambda
                            \quad\text{in } B(L)_\chi .
\tag{33.5.7}
$$

 It is the spectral projection for the unit circle. For instance, the resolvent identity with two nested contours proves idempotence of the integral. By [(33.5.6)](#equation-a-rank-one-defect-how-the-spectral-gap-produces-a) and rotation of the contour, $P$ commutes with both shifts. Indeed $(\lambda-d)^{-1}U=U(\lambda-\omega d)^{-1}$, and similarly for $V$. Since $de=e,\ df=0$ in the quotient, $Pe=e,\ Pf=0$.

Now take

$$
X=1-P+UP,\qquad Y=1-P+VP.
$$

 A bounded diagonal lift of $P$ gives the required bidiagonal lifts. Direct multiplication gives

$$
YX=1-P+(1-f)P=1,\qquad XY=1-e.
$$

 Also $e\ne0$ since applying $\chi$ to the first entry annihilates the defining ideal and gives 1 on $e$.

In particular $1$ and $1-e$ are equivalent idempotents in the quotient. Their classes in the Grothendieck group agree, so $[e]=0$. The projection in [(33.5.7)](#equation-a-rank-one-defect-how-the-spectral-gap-produces-a-2) need only have a bounded lift. Its lift need not be an idempotent. $\square$

<a id="subsection-a-rank-one-defect-splitting-one-idempotent-into-any-number-of-copies"></a>

### (vi) Splitting one idempotent into any number of copies

The projection $P$ has an additional property. For each fixed integer $q\ge2$ there are $q$ pairs $X_l,Y_l$ in the corner $P D(L)_\chi P$ such that

<a id="equation-a-rank-one-defect-splitting-one-idempotent-into-any-number"></a>

$$
Y_l X_k=\mathbf1_{\{l=k\}}P,\qquad
                         \sum_{l=0}^{q-1} X_l Y_l=P .
\tag{33.5.8}
$$

 In particular this corner is properly infinite in the algebraic sense and contains the nonzero idempotent $e$. All the operators in [(33.5.8)](#equation-a-rank-one-defect-splitting-one-idempotent-into-any-number) have norms bounded independently of $q$ for this $\chi,L$.

**Proof.** Let $W_l$ send the basis vector at $j$ to the one at $qj+l$, with value zero outside $0,\ldots,L_n$, and let $T_l$ be the numerical transpose. Then

$$
d W_l=\omega^l W_l d^q,\qquad T_l d=\omega^l d^q T_l
$$

 in the quotient. The outer spectral projection of $\omega^l d^q$ is again $P$, by the holomorphic functional calculus, since this polynomial takes 0 to 0 and the circle to the circle. Thus $W_l,T_l$ commute with $P$.

The diagonal projection $1-T_l W_l$ selects $qj+l>L_n$. On this support $(q+1)j\ge L_n$ once $L_n\ge q^2$. Consequently $d^{q+1}(1-T_l W_l)=0$ in the quotient, by factoring out $Z_L$ with a bounded diagonal cofactor. The exceptional set has indicator killed by $\chi$. Since $dP$ is invertible in the $P$ corner, $P(1-T_l W_l)=0$.

The ranges in the numerical matrices are disjoint and fill the full space, giving $T_l W_k=0$ for $l\ne k$, $\sum_l W_l T_l=1$. Take $X_l=W_l P,\ Y_l=T_l P$. Their norms are at most ${\left\|P\right\|}$. $\square$

<a id="subsection-a-rank-one-defect-rank-survives-at-every-accessible-character"></a>

### (vii) Rank survives at every accessible character

Use the algebraic definition of $K_0$ by group completion of equivalence classes of matrix idempotents under direct sum. Equivalence means that rectangular matrices realize the two idempotents as products in opposite orders. Zero padding is allowed.

Suppose $\chi\in E$, with arbitrary $L$, and choose a net of evaluations $x_i=(n_i,z_i,w_i)\to\chi$. Evaluation of bounded lifts gives a unital homomorphism

<a id="equation-a-rank-one-defect-rank-survives-at-every-accessible-character"></a>

$$
D(L)_\chi\longrightarrow
       \prod_i^\infty M_{L_{n_i}+1}({\mathbb C})
                       \big/\{(a_i):{\left\|a_i\right\|}\to0\}.
\tag{33.5.9}
$$

 Every finite sum from $(\ker\chi)D(L)$ tends to zero in norm on this net. The same holds for its norm closure.

If $k[e]=0$ for $k>0$, some matrix idempotent $p$ would give $p\oplus e^{\oplus k}\sim p\oplus0$. Under [(33.5.9)](#equation-a-rank-one-defect-rank-survives-at-every-accessible-character) choose bounded lifts $a_i$ for the image of $p$. Since $a_i^2-a_i\to0$, eventually the matrices

$$
p_i=\tfrac12\left(I+(2a_i-I)
                         (I+4(a_i^2-a_i))^{-1/2}\right)
$$

 are exact idempotents with ${\left\|p_i-a_i\right\|}\to0$. Use the convergent binomial series. Write $P_i,Q_i$ for the two lifted sums formed with this same $p_i$.

Take lifts of the implementing rectangular matrices and compress them on each side by the target and source idempotents. Their two products still differ from $P_i,Q_i$ by terms tending to zero, since compression preserves the product identities in the quotient. Eventually the products are invertible on the respective ranges by the Neumann series. The maps between the ranges are therefore isomorphisms, yet their dimensions differ by $k$. This proves infinite order.

The same argument forbids [(33.5.8)](#equation-a-rank-one-defect-splitting-one-idempotent-into-any-number) with $Pe=eP=e$, since the lifted $P_i$ would have rank equal to $q$ times itself and still contain a nonzero image of $e$ asymptotically. $\square$

<a id="subsection-a-rank-one-defect-two-endpoints-over-a-character"></a>

### (viii) Two endpoints over a character

Write $C=\prod_n^\infty C([0,1],A)$, $\pi$ for [(33.5.2)](#equation-a-rank-one-defect-detecting-an-individual-character), and $\chi_0,\chi_1$ for composition of $\chi$ with endpoint evaluation. Suppose first $\chi\in E$. Along a net $x_i\to\chi$ as in [(33.5.9)](#equation-a-rank-one-defect-rank-survives-at-every-accessible-character), the paths of evaluations $\{(x_i,t):0\le t\le1\}$ in $M(C)$ are connected.

Here is the compactness argument. If a clopen separation of $\pi^{-1}(\chi)$ put $\chi_0,\chi_1$ on opposite sides, take disjoint open neighborhoods of its two compact parts in $M(C)$. Eventually the paths lie entirely in their union, since the image under $\pi$ of its compact complement misses $\chi$. Their endpoints converge to $\chi_0,\chi_1$, a contradiction. In a compact Hausdorff space components coincide with intersections of clopen neighborhoods. Indeed if such an intersection were disconnected, cover its two parts by disjoint open sets. By compactness a finite intersection of the neighborhoods lies in their union, so cutting it by those open sets contradicts the intersection property.

**Conversely.** Suppose $\chi\notin E$, rotate $z$ to make $\chi(z)=1$, and take $L$ from [§33.5(iii)](#subsection-a-rank-one-defect-finding-a-power-with-character-value-zero). On the $n$-th path interpolate $1,z,\ldots,z^{L_n}$ linearly at the mesh $j/L_n$. Call this bounded element $v$ of $C$. For every $\xi\in\pi^{-1}(\chi)$ one has

<a id="equation-a-rank-one-defect-two-endpoints-over-a-character"></a>

$$
|\xi(v)|\in\{0,1\}.
\tag{33.5.10}
$$

 Indeed extend $\xi$ to the product of $A$ over all $(n,t)$, as justified in [§33.5(ix)](#subsection-a-rank-one-defect-why-arbitrary-times-can-be-used). In that product $v-z^{\lfloor L_n t\rfloor}$ is a bounded multiple of $z-1$. Apply [(33.5.4)](#equation-a-rank-one-defect-all-powers-avoid-an-open-annulus). Thus $v$ separates the endpoints by a clopen set in the fiber. $\square$

<a id="subsection-a-rank-one-defect-why-arbitrary-times-can-be-used"></a>

### (ix) Why arbitrary times can be used

To extend $\xi$ as required in [§33.5(viii)](#subsection-a-rank-one-defect-two-endpoints-over-a-character), suppose its kernel generated the whole larger algebra. There would be finitely many $a_j\in\ker\xi$ with

$$
\sum_j a_j(n,t)b_j(n,t)=1
$$

 for bounded $A$-valued coefficients $b_j$ with no continuity in time assumed. At a fixed $n,t$, freeze those coefficients. They still pair within $1/2$ of one in $A$-norm for times in a neighborhood of $t$. Divide by the pairing on this neighborhood and patch by a partition of unity on the interval. The resulting continuous solutions for each $n$ have bound at most twice the original bound. They give an equation in $C$, a contradiction. A character killing the generated proper ideal therefore provides the extension.

This finishes the individual character results. Indeed for an inaccessible character a rotation and the choice of $L$ give [(33.5.1)](#equation-a-rank-one-defect) by [Theorem 33.5.1](#theorem-a-spectral-dichotomy-over-a-boundary-character), and [§33.5(vii)](#subsection-a-rank-one-defect-rank-survives-at-every-accessible-character) covers every $L$ in the accessible case. The path statement follows from [§33.5(viii)](#subsection-a-rank-one-defect-two-endpoints-over-a-character) and [§33.5(ix)](#subsection-a-rank-one-defect-why-arbitrary-times-can-be-used).

**All fibers.** If $E=M(R)$, all rows of $R$ with uniform positive lower bound have bounded inverses, since otherwise a character kills the row. The same holds in $C$. To see this, a failure of uniform bounds in the separate algebras at $(n,t)$ would give a countable sequence of such rows with costs tending to infinity, contradicting the property of $R$. Patch the separate solutions as above.

Consequently all characters of $C$ are approximable by evaluations, by the separation argument [(33.5.3)](#equation-a-rank-one-defect-detecting-an-individual-character-2). For any $\xi\in\pi^{-1}(\chi)$ take evaluations $(x_i,t_i)\to\xi$. Use the whole paths over $x_i$ in [§33.5(viii)](#subsection-a-rank-one-defect-two-endpoints-over-a-character) to show $\xi$ belongs to the component of $\chi_0$. Thus the fiber is connected. The reverse implication follows from the endpoint criterion. $\square$

<a id="subsection-a-rank-one-defect-gluing-with-the-singular-generator"></a>

### (x) Gluing with the singular generator

We give the uniformization argument to specify exactly which form of the corona assertion is tested. Write

$$
h(z,w)=\exp\left(-\frac{1+zw}{1-zw}\right),\qquad q=(1,1).
$$

 Suppose $E\ne M(R)$. Take rows $F_j$ in $A$ as in [(33.5.3)](#equation-a-rank-one-defect-detecting-an-individual-character-2) with no inverse of norm at most $j$ in ${H^\infty({\mathbb D^2})}$, after selecting a sequence. Indeed bounded holomorphic inverses with a common bound give disk algebra inverses with at most twice that bound by dilation and correction in the two variables. There are $0<\rho_j<1$ such that already on $\rho_j{\mathbb D^2}$ this bound $j$ is impossible, by normal families. Set $K_j=\rho_j{\overline{\mathbb D}^{\,2}}$.

Put $\ell=(z+w)/2,\ s=(1-\ell)/(1+\ell)$. For $0<a<1$ let $A_a$ apply $x\mapsto(x+a)/(1+ax)$ in both coordinates. As $a\uparrow1$, $s\circ A_a$ and $h\circ A_a$ tend to zero uniformly on compacts. For the latter, $(1-(A_a)_1(A_a)_2)/(1-a)$ tends to $(1-z)/(1+z)+(1-w)/(1+w)$, of positive real part. This is the rescaling mechanism of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

Starting with $c_0=1$, choose $A_j=A_{a_j}$ and then $0<c_j<c_{j-1}$ so that on $A_j(K_j)$

$$
|s|\le 2^{-j}c_{j-1},\quad |h|\le2^{-j},
              \qquad c_j\le 2^{-j}|s|.
$$

 Define

$$
B_j=\frac{s}{s+c_j}-\frac{s}{s+c_{j-1}},
                      \qquad \psi_j=B_j^2 .
$$

 Then $\psi_j\circ A_j\to1$ uniformly on the varying $K_j$, and $\sum_j|\psi_j|\le1$. Indeed ${\operatorname{Re}}(1/B_j)\ge1$ by expanding the reciprocal and using ${\operatorname{Re}} s>0$. Sum $|B_j|^2\le{\operatorname{Re}} B_j$ by telescoping.

<a id="subsection-a-rank-one-defect-from-one-failing-tuple-to-sizes"></a>

### (xi) From one failing tuple to sizes $n+1$

Take a large fixed integer $b\ge2$, and set

$$
G=\sum_j\psi_j(F_j\circ A_j^{-1}),\qquad
                   H=1-\sum_j\psi_j^b,\qquad B=(h,H,G).
$$

 The sums converge locally uniformly up to the closed bidisk off $q$, by the telescoping tail bound, with the removable value at $s=\infty$. If $|H|<1/2$, then $\sup_j|\psi_j|\ge 2^{-1/(b-1)}$. For large $b$ some $|\psi_j|>1-\delta/4$, whence $|G|\ge\delta/2$.

Yet $B$ has no bounded holomorphic inverse. On $K_j$ the row $B\circ A_j$ differs from $(0,0,F_j)$ by a quantity tending uniformly to zero. A fixed bounded inverse, composed with $A_j$, would give approximate inverses of $F_j$ there. Divide by the resulting pairing to contradict the choice of $\rho_j$.

Put $r_n=1-1/\sqrt{n+1}$. Then $(B(r_n z,r_n w))_n$ has no inverse in $R$, by normal families. Some $\chi$ kills this row, so $\chi\notin E$ and $\chi((h(r_n z,r_n w))_n)=0$. After constant normalization, Cauchy estimates and [(33.5.5)](#equation-a-rank-one-defect-finding-a-power-with-character-value) give $\chi((z^n)_n)=0$, and likewise for $w$.

By [(33.5.4)](#equation-a-rank-one-defect-all-powers-avoid-an-open-annulus), $p=(\chi(z),\chi(w))\in{\mathbb T^2}$. If $p\ne q$, the entries of $(H,G)$ are continuous at $p$, so their dilates have character values $(H,G)(p)$. To see this, multiply the difference from the value at $p$ by large fixed powers of $(2+\bar p_1 z+\bar p_2 w)/4$, whose character value is one. The resulting norms are small for large $n$. This contradicts the lower bound on $(H,G)$. Thus $p=q$.

<a id="subsection-a-rank-one-defect-why-the-ordinary-trace-does-not-decide-the-test"></a>

### (xii) Why the ordinary trace does not decide the test

If $E=M(R)$, apply the bounded inverse property in $R$ to the dilates of any finite corona row in ${H^\infty({\mathbb D^2})}$. Normal families give the full assertion. Conversely [§33.5(xi)](#subsection-a-rank-one-defect-from-one-failing-tuple-to-sizes) shows that if $E\ne M(R)$, even the assertion with first generator $h$ fails. In fact the proof gives a failure already with the other entries continuous up to the closed bidisk except at $q$. This proves the required equivalence between accessibility of all characters and the qualitative corona problem, including uniformity for each length and lower bound. [Theorem 33.5.1](#theorem-a-spectral-dichotomy-over-a-boundary-character) and [Theorem 33.5.2](#theorem-accessibility-and-the-order-of-the-endpoint-class) and [§33.5(xi)](#subsection-a-rank-one-defect-from-one-failing-tuple-to-sizes) now prove all the claims in [§33.5](#section-a-rank-one-defect).

**A trace calculation.** The functional

$$
T_\chi(X)=\chi\big(({\operatorname{Tr}} X_n/(n+1))_n\big)
$$

 is a bounded unital trace on $D_\chi$. It kills the central ideal by multiplicativity of $\chi$. For the characters of [§33.5(xi)](#subsection-a-rank-one-defect-from-one-failing-tuple-to-sizes), $T_\chi(e)=0$, so taking this trace gives identical answers on the two sides of [(33.5.1)](#equation-a-rank-one-defect).

Using the unnormalized trace before passing to the quotient keeps the rank-one difference but loses uniformity. For example, if bounded lifts satisfy

$$
YX=I+\sum_j a_j C_j,\qquad
         XY=I-e+\sum_j a_j D_j
$$

 with $a_j\in\ker\chi$ and bounded matrices $C_j,D_j$, then $1=\sum_j a_j{\operatorname{Tr}}(D_j-C_j)$ componentwise. The available bound on each coefficient grows like $n+1$. Even this exact form of lifting is stronger than equality modulo the closed ideal.

The unresolved question is whether the scalar central quotient always retains enough numerical rank information to rule out [(33.5.1)](#equation-a-rank-one-defect). [§33.5(vii)](#subsection-a-rank-one-defect-rank-survives-at-every-accessible-character) uses accessibility to obtain just such information. Invoking that same approximation at an arbitrary character would assume the desired corona assertion.

<a id="section-singular-value-ratios"></a>

## 33.6. Singular value ratios

A first comparison bounds $s_k/s_j$ by a constant times $1+\log(k/j)$ for $j\le k$. In particular, doubling the index costs a bounded factor regardless of the starting index and dimension.

Let $S,T$ be commuting strict contractions on an $n$-dimensional Hilbert space. Let $F=(f_1,\ldots,f_m)$ be holomorphic on ${\mathbb D^2}$, with $\delta\le |F|\le 1$ in Euclidean norm. Write $s_1\le\cdots\le s_n$ for the eigenvalues of

$$
\left(\sum_{i=1}^m f_i(S,T)f_i(S,T)^*\right)^{1/2}.
$$

<a id="theorem-singular-value-ratios"></a>

#### Theorem 33.6.1.

 With a constant depending only on $m,\delta$,

<a id="equation-singular-value-ratios"></a>

$$
\boxed{\qquad s_k\le C_{m,\delta}
                  \big(1+\log(k/j)\big)s_j
                  \qquad (1\le j\le k\le n).\qquad}
\tag{33.6.1}
$$

 In particular $s_{2j}/s_j$ stays bounded independently of the starting index, the dimension and the pair. One also has

<a id="equation-singular-value-ratios-2"></a>

$$
s_j\ge\frac{c_{m,\delta}}{1+\log(n/j)}.
\tag{33.6.2}
$$

 Indeed simultaneous triangularization gives a joint eigenvector of $S^*,T^*$, on which the adjoint row has norm at least $\delta$ for a unit input. Thus $s_n\ge\delta$. For data continuous on the closed bidisk a limit gives both estimates for arbitrary commuting contractions in finite dimension.

The proof uses a matrix inner function to encode a finite backward shift invariant space. Its degree is measured against the number of vectors being tested. A convexity argument balances the reflected test vectors while adding at most that number to the degree.

A uniform lower bound for $s_1$ would imply the bidisk corona theorem. The logarithm still allows $s_1\to0$. [§33.6(xv)](#subsection-singular-value-ratios-relative-counting-and-the-unresolved-endpoint) discusses this distinction and [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="subsection-singular-value-ratios-an-estimate-on-a-finite-invariant-space"></a>

### (i) An estimate on a finite invariant space

Let ${\mathcal E}$ be finite dimensional. Use $M_g$ for multiplication on Hardy spaces on ${\mathbb D}$, with appropriate coefficient spaces. Assume that $A=(A_1,\ldots,A_m)$ is an analytic row of operators on ${\mathcal E}$, smooth up to ${\mathbb T}$. Write $u(z)=1-|z|^2$. Suppose there is a smooth column $a=(a_i)$ of operators on the closed disk with

<a id="equation-singular-value-ratios-an-estimate-on-a-finite-invariant"></a>

$$
Aa=I,\qquad
   {\left\|A\right\|}+{\left\|a\right\|}+u{\left\|{\bar\partial} a\right\|}\le L.
\tag{33.6.3}
$$

 Here ${\bar\partial}=\partial_{\bar z}$. Assume all $A_i(z),a_l(z),{\bar\partial} a_l(z)$ commute at each point. We take $L\ge1$.

<a id="theorem-an-estimate-on-a-finite-invariant-space"></a>

#### Theorem 33.6.2.

 Let $D\subset H^2({\mathcal E})$ be a $d$-dimensional subspace invariant under $M_z^*$. If a $j$-dimensional subspace of $D$ satisfies

$$
{\left\|M_A^*x\right\|}\le s{\left\|x\right\|} ,
$$

 then

<a id="equation-singular-value-ratios-an-estimate-on-a-finite-invariant-2"></a>

$$
1\le C_{m,L}\,s\big(1+\log(d/j)\big).
\tag{33.6.4}
$$

 The subspace $D$ need only be invariant under the one backward shift. There is no invariance requirement for its $j$-dimensional subspace.

**Structure of the proof.** [§33.6(ii)](#subsection-singular-value-ratios-moving-all-columns-at-once)–[§33.6(iv)](#subsection-singular-value-ratios-spending-at-most-more-degrees) turn the $j$ vectors into one vector with a matrix index. A rectangular matrix $B$, coisometric on the circle, has a special role. Both its energy and the size of the reflected data must be controlled simultaneously. [§33.6(v)](#subsection-singular-value-ratios-integrating-the-singular-values-of-an-array)–[§33.6(vii)](#subsection-singular-value-ratios-pointwise-control-is-enough-in) give estimates for matrix functions on the disk. [§33.6(viii)](#subsection-singular-value-ratios-keeping-the-small-array-in-both-integrals)–[§33.6(x)](#subsection-singular-value-ratios-completing-the-estimate-on-the-invariant-space) prove [(33.6.4)](#equation-singular-value-ratios-an-estimate-on-a-finite-invariant-2) by an integral identity. [§33.6(xi)](#subsection-singular-value-ratios-a-disk-multiplier-for-the-second-operator)–[§33.6(xiv)](#subsection-singular-value-ratios-keeping-at-least-half-the-independent-vectors) pass to [(33.6.1)](#equation-singular-value-ratios). The final compression step uses a second selection to recover exact orthogonality from an approximate one.

All traces are unnormalized. Inner products are linear in the first variable. We use $dm=dt/(2\pi)$ on ${\mathbb T}$, normalized area $dA=dx\,dy/\pi$ and $d\nu=dA/u^2$ on ${\mathbb D}$.

<a id="subsection-singular-value-ratios-moving-all-columns-at-once"></a>

### (ii) Moving all columns at once

We use [Theorem 29.9.1](commuting-matrices.md#theorem-selecting-an-inner-matrix-by-degree), [§29.9(i)](commuting-matrices.md#subsection-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor)–[§29.9(iv)](commuting-matrices.md#subsection-selecting-an-inner-matrix-by-degree-the-dimension-after-removing-constants). For $d$ continuous linear functionals on $H^2(\mathbb C^j)$, there is a rational inner matrix $\Theta$ of size $j$ and degree at most $d$ such that every functional vanishes on every column of $\Theta$. The factors have the form

$$
I-P+b_\lambda P,\qquad {\operatorname{rank}} P=1,\quad P=P^*=P^2,\qquad
                  b_\lambda(z)=\frac{z-\lambda}{1-\bar\lambda z}.
$$

 Constant unitaries are allowed. Degree counts the nonconstant rank-one factors. Equivalently the determinant is a finite Blaschke product of this degree times a phase.

Let $x_1,\ldots,x_j$ be orthonormal vectors as in [Theorem 33.6.2](#theorem-an-estimate-on-a-finite-invariant-space). Collect them as the entries of $X\in H^2(\mathbb C^j\otimes{\mathcal E})$. Matrix multiplications on the first factor and operator multiplications on ${\mathcal E}$ will be written without identities. Put

$$
Y=M_A^*X\in H^2(\mathbb C^j\otimes\mathcal E^m).
$$

 For an array $H$ we view its entries in the second space as rows of a matrix in fixed orthonormal bases. Our assumptions say

<a id="equation-singular-value-ratios-moving-all-columns-at-once"></a>

$$
\int_{\mathbb T} XX^*\,dm=I_j,\qquad
                       \int_{\mathbb T} YY^*\,dm\le s^2 I_j.
\tag{33.6.5}
$$

For $v$ in a basis of $D$ use the $d$ functionals $g\mapsto\sum_i\langle g_i v,x_i\rangle$. They are bounded since every vector in $D$ extends analytically past ${\mathbb T}$. Indeed the Taylor coefficients are obtained by iterating $M_z^*|_D$ and taking the constant coefficient, and the finite restriction has spectral radius less than one. The selection theorem gives

<a id="equation-singular-value-ratios-moving-all-columns-at-once-2"></a>

$$
M_\Theta^* X=0 .
\tag{33.6.6}
$$

 Each component is in $D$ by backward shift invariance and orthogonal to $D$ by selection. Also $M_\Theta^*Y=0$ by commutation of multipliers on separate tensor factors.

<a id="subsection-singular-value-ratios-balancing-the-reflected-array"></a>

### (iii) Balancing the reflected array

Let $G\in L^2({\mathbb T},\mathbb C^j\otimes{\mathcal V})$ with $\int_{\mathbb T}\left\|G\right\|_{{\mathrm{HS}}}^2\,dm\le j s^2$, for a finite dimensional ${\mathcal V}$. Here $\left\|G\right\|_{{\mathrm{HS}}}$ is the Euclidean norm of the whole array. We claim there is an analytic rational $j$-by-$b$ matrix $D_0$, $D_0 D_0^*=I_j$ on ${\mathbb T}$, with

<a id="equation-singular-value-ratios-balancing-the-reflected-array"></a>

$$
\int_{\mathbb D} \left\|D_0'\right\|_{{\mathrm{HS}}}^2\,dA\le j,\qquad
             \int_{\mathbb T} (D_0^*G)(D_0^*G)^*\,dm\le 2s^2 I_b .
\tag{33.6.7}
$$

 It suffices to argue for bounded $G$. For general $G$ truncate its magnitude and allow a strict margin in [(33.6.7)](#equation-singular-value-ratios-balancing-the-reflected-array), using $3s^2/2$ in the separation below. The row coisometry preserves the total $L^2$ norm of the truncation error.

For a square inner $U$ of degree at most $j$, let $C_U:\mathbb C^j\to L^2({\mathbb T},{\mathcal V})$ have as columns the entries of $U^*G$. Then ${\operatorname{Tr}} C_U C_U^*\le j s^2$. Given a positive trace-class $Q$ of trace at most one on the latter Hilbert space, choose its first $j$ eigenvectors in descending order, or its whole positive range if shorter. By the selection theorem we can make $C_U$ orthogonal to all these vectors. Indeed for each such $v$ the functional on a column $g$ is the conjugate of

$$
\int_{\mathbb T}\langle\sum_i\bar g_i G_i,v\rangle\,dm .
$$

 It is bounded and linear after conjugation. Thus

<a id="equation-singular-value-ratios-balancing-the-reflected-array-2"></a>

$$
{\operatorname{Tr}} Q C_U C_U^*\le\frac{j s^2}{j+1}.
\tag{33.6.8}
$$

The convex hull of $C_U C_U^*$ in the real space of self-adjoint compact operators consequently meets $\{H:H<2s^2 I\}$ for $s>0$. Otherwise separation would give a nonzero trace-class functional bounded above on that open set. Its operator must be positive by testing arbitrarily negative rank-one directions. Normalize its trace to one, contradicting [(33.6.8)](#equation-singular-value-ratios-balancing-the-reflected-array-2). If $s=0$ take $D_0=I$.

<a id="subsection-singular-value-ratios-spending-at-most-more-degrees"></a>

### (iv) Spending at most $j$ more degrees

Let $\sum_{\ell=1}^N p_\ell C_{U_\ell} C_{U_\ell}^*$ be a convex combination given by [§33.6(iii)](#subsection-singular-value-ratios-balancing-the-reflected-array). Concatenate

$$
D_0=[\,\sqrt{p_\ell}U_\ell\,]_{\ell=1}^N .
$$

 The operator having columns from $D_0^*G$ has squared norm at most $2s^2$, by multiplying it by its adjoint. Its Gram matrix, or its transpose under the array convention, has the same bound. This proves the second part of [(33.6.7)](#equation-singular-value-ratios-balancing-the-reflected-array).

For a rational inner square matrix $U=\sum U_k z^k$ the Dirichlet energy is

<a id="equation-singular-value-ratios-spending-at-most-more-degrees"></a>

$$
\begin{aligned}
     {\mathfrak d}(U)&=\int_{\mathbb D}\left\|U'\right\|_{{\mathrm{HS}}}^2\,dA
                  =\sum_{k\ge1} k\left\|U_k\right\|_{{\mathrm{HS}}}^2\\
             &=\int_{\mathbb T}{\operatorname{Tr}}(\zeta U'(\zeta)U(\zeta)^*)\,dm(\zeta)
                  =\deg(\det U).
 \end{aligned}
\tag{33.6.9}
$$

 The last identity follows by logarithmic differentiation of the determinant and the argument principle. For a rectangular matrix we use the first line as the definition. Thus ${\mathfrak d}(D_0)=\sum p_\ell{\mathfrak d}(U_\ell)\le j$, finishing [(33.6.7)](#equation-singular-value-ratios-balancing-the-reflected-array).

Apply [(33.6.7)](#equation-singular-value-ratios-balancing-the-reflected-array) with $G=\Theta^*Y$ on the boundary. This is bounded, since $X$ extends past the circle and $A$ is smooth, so the Hardy projection defining $Y$ is smooth. By [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once) it has the required total squared norm. With $B=\Theta D_0$ we have

<a id="equation-singular-value-ratios-spending-at-most-more-degrees-2"></a>

$$
\begin{gathered}
 B B^*=I_j\text{ on }{\mathbb T},\quad
      {\mathfrak d}(B)=\sum p_\ell{\mathfrak d}(\Theta U_\ell)\le d+j,\qquad
                         M_B^*X=M_B^*Y=0,\\
                  \int_{\mathbb T} (B^*Y)(B^*Y)^*\,dm\le 2s^2 I_b .
 \end{gathered}
\tag{33.6.10}
$$

 The second equality in the first line uses the additive degrees of square inner factors. The number $b$ of columns does not enter the estimates.

<a id="subsection-singular-value-ratios-integrating-the-singular-values-of-an-array"></a>

### (v) Integrating the singular values of an array

Let $H$ be an analytic rectangular matrix on the disk with

$$
\int_{\mathbb T} H H^*\,dm\le I,\qquad
                          \int_{\mathbb T}\left\|H\right\|_{{\mathrm{HS}}}^2\,dm\le J .
$$

 Assume $H\in H^2$. The following estimate holds also for anti-analytic arrays by conjugation. For $2<q\le4$ and the unnormalized Schatten norm $\left\|\cdot\right\|_q$,

<a id="equation-singular-value-ratios-integrating-the-singular-values-of-an"></a>

$$
\boxed{\quad
          \int_{\mathbb D} \left\|\sqrt u H\right\|_q^q\,d\nu
                    \le \frac{C J}{q-2} .\quad}
\tag{33.6.11}
$$

 The dimension of neither matrix index is needed in this bound.

First dilate, and suppose the data are smooth up to the circle. For a unit vector $v$, the $H^2$ norm of $v^*H$ is at most one. Thus $\left\|H\right\|_{{\mathrm{op}}}\le u^{-1/2}$ by the reproducing kernel. For $\Phi={\operatorname{Tr}}(H H^*)^{q/2}$ we have

<a id="equation-singular-value-ratios-integrating-the-singular-values-of-an-2"></a>

$$
\Delta\Phi\le C\left\|H\right\|_{{\mathrm{op}}}^{q-2}\left\|H'\right\|_{{\mathrm{HS}}}^2 .
\tag{33.6.12}
$$

 Here $\Delta$ is the ordinary real Laplacian.

To see this use the self-adjoint matrix $R=\left(\begin{smallmatrix}0&H\\H^*&0\end{smallmatrix}\right)$ and $f(t)=|t|^q$, so ${\operatorname{Tr}} f(R)=2\Phi$. In an eigenbasis of $R$ the second directional derivative of ${\operatorname{Tr}} f(R)$ along a self-adjoint matrix $K$ is

$$
\sum_{i,l}
          \frac{f'(\lambda_i)-f'(\lambda_l)}
               {\lambda_i-\lambda_l}\,|K_{il}|^2 .
$$

 Use $f''$ at equal eigenvalues. Direct expansion gives the formula for polynomials, and uniform polynomial approximation through two derivatives on a compact interval gives it for this $C^2$ function. The divided differences are bounded by $q(q-1)\left\|R\right\|_{{\mathrm{op}}}^{q-2}$. Apply the formula along both coordinate derivatives. The first derivative terms involving $\Delta R$ vanish by harmonicity. This proves [(33.6.12)](#equation-singular-value-ratios-integrating-the-singular-values-of-an-2).

<a id="subsection-singular-value-ratios-two-coefficients-with-the-same-energy-bound"></a>

### (vi) Two coefficients with the same energy bound

Put $\alpha=q/2-1\in(0,1]$. Integration by parts twice against $u^{1+\alpha}$ gives

$$
4\alpha(1+\alpha)\int_{\mathbb D} u^{\alpha-1}\Phi\,dA
    =\int_{\mathbb D} u^{1+\alpha}\Delta\Phi\,dA
                     +4(1+\alpha)^2\int_{\mathbb D} u^\alpha\Phi\,dA .
$$

 Both the weight and its normal derivative vanish on ${\mathbb T}$. One can integrate first on smaller concentric disks. The right side is at most

$$
C\int_{\mathbb D} (u\left\|H'\right\|_{{\mathrm{HS}}}^2+\left\|H\right\|_{{\mathrm{HS}}}^2)\,dA\le CJ
$$

 by [(33.6.12)](#equation-singular-value-ratios-integrating-the-singular-values-of-an-2), the pointwise operator bound and Taylor coefficients. The left integral is the one in [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an). Fatou's lemma gives the general case. $\square$

**Apply this to $B$.** Write $W=I_j-BB^*$ inside the disk and $D_B={\mathfrak d}(B)$. Then $0\le W\le I$, $\left\|u B'\right\|_{{\mathrm{op}}}\le C$ by Cauchy's estimate, and

<a id="equation-singular-value-ratios-two-coefficients-with-the-same-energy"></a>

$$
\int_{\mathbb D} \left\|u B'\right\|_{{\mathrm{HS}}}^2\,d\nu=D_B,\qquad
  \int_{\mathbb D} \left\|W\right\|_{{\mathrm{HS}}}^2\,d\nu\le C D_B .
\tag{33.6.13}
$$

 For the second inequality let $K=I-M_B M_B^*$ on $H^2(\mathbb C^j)$. It is a positive contraction. In the standard Taylor basis the trace of its $k$-th diagonal block is $\sum_{l>k}\left\|B_l\right\|_{{\mathrm{HS}}}^2$, since $BB^*=I$ on ${\mathbb T}$. Thus ${\operatorname{Tr}} K=D_B$.

For an orthonormal basis $(e_i)$ of this Hardy space form the analytic matrix $J(z)$ with columns $(K^{1/2}e_i)(z)$. Then

$$
u J(z)J(z)^*=W(z)
$$

 by applying $K$ to the reproducing kernel. Also $\int_{\mathbb T} JJ^*\,dm$ need not be bounded by $I_j$. [§33.6(vii)](#subsection-singular-value-ratios-pointwise-control-is-enough-in) gives the precise replacement needed for [(33.6.13)](#equation-singular-value-ratios-two-coefficients-with-the-same-energy).

<a id="subsection-singular-value-ratios-pointwise-control-is-enough-in"></a>

### (vii) Pointwise control is enough in [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an)

The proof of [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an) for smooth $H$ used only

$$
\sqrt u\left\|H\right\|_{{\mathrm{op}}}\le1,\qquad
                   \int_{\mathbb T}\left\|H\right\|_{{\mathrm{HS}}}^2\,dm\le J .
$$

 These assumptions are preserved by dilation since $u(rz)\ge u(z)$. For the matrix $J(z)$ from [§33.6(vi)](#subsection-singular-value-ratios-two-coefficients-with-the-same-energy-bound) the first follows from $W\le I$, and the second holds with $D_B$ on the right by the trace computation. Use finite column truncations, apply [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an) with $q=4$, and pass to the limit. This proves [(33.6.13)](#equation-singular-value-ratios-two-coefficients-with-the-same-energy).

For $p\ge2$, [(33.6.13)](#equation-singular-value-ratios-two-coefficients-with-the-same-energy) and the operator bounds imply

<a id="equation-singular-value-ratios-pointwise-control-is-enough-in"></a>

$$
\left(\int_{\mathbb D}\left\|M\right\|_p^p\,d\nu\right)^{1/p}
                    \le C(d+j)^{1/p},
            \qquad M=W\ \text{or}\ u B'^*.
\tag{33.6.14}
$$

 Let $V$ be an anti-analytic array with

$$
\int_{\mathbb T} V V^*\,dm\le C_0 s^2 I,\qquad
                  \int_{\mathbb T} \left\|V\right\|_{{\mathrm{HS}}}^2\,dm\le C_0 j s^2 .
$$

 For a bounded operator field $C(z)$ on the second tensor index, of norm at most one and with the matching target space, Hölder's inequality gives

<a id="equation-singular-value-ratios-pointwise-control-is-enough-in-2"></a>

$$
\begin{aligned}
 \int_{\mathbb D}{\left|\langle M(z) C(z) X(z),V(z)\rangle\right|}\,
                                       \frac{dA(z)}{u(z)}
  &\le \left\|M\right\|_{L^p(S_p)}
       \left\|\sqrt u X\right\|_{L^q(S_q)}\left\|\sqrt u V\right\|_{L^q(S_q)}\\
  &\le C_{C_0}\,s\,(d+j)^{1/p}(pj)^{1-1/p}.
 \end{aligned}
\tag{33.6.15}
$$

 Use $q=2p/(p-1)$, measure $d\nu$, and [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once), [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an), [(33.6.14)](#equation-singular-value-ratios-pointwise-control-is-enough-in). On arrays, $C$ acts by right multiplication by its transpose, so its operator bound suffices for Schatten Hölder. Taking $p=2+\log(1+d/j)$, the last bound is at most $C_{C_0}sj(1+\log(1+d/j))$.

<a id="subsection-singular-value-ratios-keeping-the-small-array-in-both-integrals"></a>

### (viii) Keeping the small array in both integrals

For a smooth boundary vector $h$ with strictly negative Fourier indices put

$$
h^\natural(z)=\sum_{k\ge1}{\widehat{h}}(-k)\bar z^{k-1}.
$$

 Its boundary value is $\zeta h(\zeta)$. In particular the integrated row Gram matrix and the squared norm are unchanged. For a smooth vector $g$ on the closed disk, Stokes' formula, with our inner product convention, reads

<a id="equation-singular-value-ratios-keeping-the-small-array-in-both"></a>

$$
\int_{\mathbb T}\langle g,h\rangle\,dm
                  =\int_{\mathbb D}\langle{\bar\partial} g,h^\natural\rangle\,dA.
\tag{33.6.16}
$$

 Indeed the scalar integrand before differentiating is $\langle g,h^\natural\rangle$ and the boundary differential is $d\zeta/(2\pi i)$. For an analytic matrix multiplier $L_0$ we have $(L_0^* h)^\natural=L_0(z)^* h^\natural(z)$.

Define the operator $\mathcal D_A$ on arrays indexed by $i<l$ by sending the entry $v_{il}$ to $A_i v_{il}$ in position $l$ and $-A_l v_{il}$ in position $i$, then adding contributions. By commutation $A\mathcal D_A=0$. With $c={\bar\partial} a$ put $E_{il}=a_i c_l-a_l c_i$. Thus

<a id="equation-singular-value-ratios-keeping-the-small-array-in-both-2"></a>

$$
\mathcal D_A E=c,\qquad
          {\left\|\mathcal D_A\right\|}+{\left\|u E\right\|}\le C_{m,L}.
\tag{33.6.17}
$$

 Use $Aa=I$ and $Ac=0$ from [(33.6.3)](#equation-singular-value-ratios-an-estimate-on-a-finite-invariant).

Now on the circle set

$$
R=A^*X-Y,\qquad
             U=B^*Y,\qquad V=\mathcal D_A^*Y .
$$

 These all have strictly negative Fourier support. For $R$ this is the definition of $Y$. For $U$ use [(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2), and for $V$ use $M_{\mathcal D_A}^* M_A^*=0$. Also $B^*X$ is strictly negative. We will eliminate the possibly large $R$ by two exact identities.

<a id="subsection-singular-value-ratios-cancellation-of-the-large-term"></a>

### (ix) Cancellation of the large term

On the circle $BB^*=I,\ W=0$. Thus

$$
j=\int_{\mathbb T}\big(\langle B^*X,B^*X\rangle
                            +\langle a W X,R\rangle\big)\,dm .
$$

 Use the displayed expressions for the first slots also inside the disk. Applying [(33.6.16)](#equation-singular-value-ratios-keeping-the-small-array-in-both) to both pairings gives

<a id="equation-singular-value-ratios-cancellation-of-the-large-term"></a>

$$
\begin{aligned}
 j={}&\int_{\mathbb D}\langle B'^*X,(B^*X)^\natural\rangle\,dA\\
    &+\int_{\mathbb D}\langle c W X-a B B'^*X,R^\natural\rangle\,dA .
 \end{aligned}
\tag{33.6.18}
$$

 Here $B'^*$ is the adjoint of the holomorphic derivative. The two boundary identities

$$
A^*B^*X=B^*Y+B^*R,\qquad
                     \mathcal D_A^*R=-\mathcal D_A^*Y
$$

 pass to the natural extensions of each negative Fourier series using the rule after [(33.6.16)](#equation-singular-value-ratios-keeping-the-small-array-in-both). Consequently

$$
A^*(B^*X)^\natural=U^\natural+B^*R^\natural,\qquad
                         \mathcal D_A^*R^\natural=-V^\natural .
$$

 In the first integral of [(33.6.18)](#equation-singular-value-ratios-cancellation-of-the-large-term) insert $Aa=I$ on the first slot and move $A$ to the second. The contribution of $B^*R^\natural$ cancels the last term of [(33.6.18)](#equation-singular-value-ratios-cancellation-of-the-large-term), because $B$ and $a$ act on separate indices. For the other term insert $c=\mathcal D_A E$ from [(33.6.17)](#equation-singular-value-ratios-keeping-the-small-array-in-both-2). We obtain the identity

<a id="equation-singular-value-ratios-cancellation-of-the-large-term-2"></a>

$$
\boxed{\displaystyle
       j=\int_{\mathbb D}\langle a B'^* X,U^\natural\rangle\,dA
                    -\int_{\mathbb D}\langle E W X,V^\natural\rangle\,dA .}
\tag{33.6.19}
$$

 No estimates on the negative part of $A^*X$ were used. This is useful since its norm can be much larger than that of $Y$. Both remaining test arrays are built from $Y$.

<a id="subsection-singular-value-ratios-completing-the-estimate-on-the-invariant-space"></a>

### (x) Completing the estimate on the invariant space

For $U^\natural$, [§33.6(iv)](#subsection-singular-value-ratios-spending-at-most-more-degrees) and the definition of the extension give

$$
\int_{\mathbb T} U^\natural (U^\natural)^*\,dm\le 2s^2 I_b,\qquad
                \int_{\mathbb T}\left\|U^\natural\right\|_{{\mathrm{HS}}}^2\,dm\le j s^2 .
$$

 The second bound follows from $\left\|B^*\right\|_{{\mathrm{op}}}=1$ on the circle and [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once), regardless of $b$. For $V^\natural$, [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once) and [(33.6.17)](#equation-singular-value-ratios-keeping-the-small-array-in-both-2) give

$$
\int_{\mathbb T} V^\natural (V^\natural)^*\,dm\le C_{m,L}s^2 I_j,\qquad
         \int_{\mathbb T}\left\|V^\natural\right\|_{{\mathrm{HS}}}^2\,dm\le C_{m,L}j s^2 .
$$

 Here $\mathcal D_A^*$ acts only on the second index, so the first inequality follows by testing arbitrary linear combinations of the $j$ entries.

Apply [(33.6.15)](#equation-singular-value-ratios-pointwise-control-is-enough-in-2) twice in [(33.6.19)](#equation-singular-value-ratios-cancellation-of-the-large-term-2). For the first integral use $u B'^*$ and the second-index multiplier $a$. For the second use $W$ and $u E$. Their bounds in [(33.6.3)](#equation-singular-value-ratios-an-estimate-on-a-finite-invariant), [(33.6.17)](#equation-singular-value-ratios-keeping-the-small-array-in-both-2) give

$$
j\le C_{m,L} s (d+j)^{1/p}(p j)^{1-1/p}
                                             \qquad(p\ge2).
$$

 This implies [(33.6.4)](#equation-singular-value-ratios-an-estimate-on-a-finite-invariant-2) on taking $p=2+\log(1+d/j)$ and using $j\le d$. If $s=0$, [(33.6.19)](#equation-singular-value-ratios-cancellation-of-the-large-term-2) itself gives a contradiction. $\square$

**Why the balancing is used.** The equality $\int\left\|Y\right\|_{{\mathrm{HS}}}^2\,dm= \int\left\|B^*Y\right\|_{{\mathrm{HS}}}^2\,dm$ would hold even with just the original square inner matrix $\Theta$. The operator estimate on the integrated Gram matrix of $B^*Y$ in [(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2) is more specific. Without control of the largest eigenvalue of this matrix, the estimate [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an) can incur a factor depending on $j$ instead of the ratio $d/j$.

<a id="subsection-singular-value-ratios-a-disk-multiplier-for-the-second-operator"></a>

### (xi) A disk multiplier for the second operator

We give the two-operator realization directly. Put ${\mathcal E}=\mathbb C^n$ in an orthonormal basis of the original space, $D_S=(I-SS^*)^{1/2}$, and similarly $D_T$. The map

$$
Jx(z)=D_S(I-z S^*)^{-1}x
$$

 is an isometry into $H^2({\mathcal E})$ by telescoping, and $M_z^*J=JS^*$. Choose a unitary block matrix on ${\mathcal E}\oplus{\mathcal E}$ with

$$
\begin{pmatrix}\alpha&\beta\\ \gamma&\tau\end{pmatrix}
                  \binom{D_S x}{D_T S^*x}
                      =\binom{D_S T^*x}{D_T x}.
$$

 The columns have equal squared norms $\left\|x\right\|^2-\left\|S^*T^*x\right\|^2$ by commutation. The resulting isometry of their spans extends to a unitary.

Define

$$
P(z)=\alpha^*+z\gamma^*(I-z\tau^*)^{-1}\beta^* .
$$

 This is contractive on the disk. Apply the adjoint unitary to $(v,z y)$, where $y=(I-z\tau^*)^{-1}\beta^*v$. The output is $(P(z)v,y)$. The rational matrix $P$ extends across the circle by removability of any apparent boundary poles. Iterating the second block equation and using strictness of $S$ in the first gives

$$
D_S T^*x=\alpha D_Sx+
        \sum_{k\ge1}\beta\tau^{k-1}\gamma D_S S^{*k}x .
$$

 Apply this also to $S^{*l}x$ to get $M_P^*J=JT^*$.

For now take $F$ analytic past the closed bidisk, with the given bounds. Thus $A_i(z)=f_i(z,P(z))$ satisfies

$$
M_{A_i}^*J=J f_i(S,T)^*
$$

 by Taylor expansion. The one-variable von Neumann inequality at $P(z)$ gives ${\left\|A_i\right\|}\le1$, hence ${\left\|A\right\|}\le\sqrt m$.

<a id="subsection-singular-value-ratios-the-only-corona-input-is-on-a-disk"></a>

### (xii) The only corona input is on a disk

For each $\zeta\in{\overline{\mathbb D}}$, choose a disk algebra inverse $g_\zeta(w)$ of $F(\zeta,w)$ with ${\left\|g_\zeta\right\|_{\infty}}\le C_{m,\delta}$ by the disk corona theorem [[11]](../references.md#ref-carleson-corona). One can use a solution holomorphic past the circle by dilating a bounded solution and dividing by its pairing with $F(\zeta,w)$. This pairing is uniformly close to one for a suitable dilation.

Take $h>0$ so small that the row varies by less than $1/(2C_{m,\delta})$ within distance $h$ in the first coordinate. On disks of radii

$$
r(\zeta)=c\max\{1-|\zeta|,h\},
$$

 with $c=c(m,\delta)>0$ small, this same estimate holds by Cauchy's inequality and the choice of $h$. Thus $g_\zeta(w)/(F(z,w)g_\zeta(w))$ is a local holomorphic inverse of controlled norm.

Patch by a partition of unity depending only on $z$, with bounded overlap and first derivatives bounded by $C/r(\zeta)$ on the corresponding disks. For example take a maximal disjoint family of disks with radii $r(\zeta)/10$. It is finite, and intersecting enlargements have comparable radii by the Lipschitz bound. The half-radius disks cover, so normalizing smooth bumps equal to one there gives the claimed partition.

The resulting column $g(z,w)$ satisfies $Fg=1,\ |g|+u|{\bar\partial} g|\le C_{m,\delta}$, and is analytic in $w$ past ${\overline{\mathbb D}}$, locally uniformly in $z$. Set $a_i(z)=g_i(z,P(z))$. The barred derivative acts only on $g$, since $P$ is holomorphic. Use the disk inequality again to get [(33.6.3)](#equation-singular-value-ratios-an-estimate-on-a-finite-invariant). All commutations hold by the common functional calculus in $P(z)$. This verifies [Theorem 33.6.2](#theorem-an-estimate-on-a-finite-invariant-space)'s hypotheses with $L$ depending only on $m,\delta$.

<a id="subsection-singular-value-ratios-obtaining-an-exact-invariant-space"></a>

### (xiii) Obtaining an exact invariant space

Let $j\le k$. Write $L_0$ for the span of the first $j$ output singular vectors in $J{\mathcal E}$, using the isometry of [§33.6(xi)](#subsection-singular-value-ratios-a-disk-multiplier-for-the-second-operator). Put $r=s_k,\ s=s_j$. We can assume $r>0$ and $s/r\le1/8$. Let $E_0\subset J{\mathcal E}$ correspond to singular values strictly below $r$, and $d_0=\dim E_0<k$.

Take an orthonormal basis of $L_0$ as the entries of $X$. Apply the selection argument of [§33.6(ii)](#subsection-singular-value-ratios-moving-all-columns-at-once) with test vectors in a basis of $E_0$. There is a square inner $\Psi$ of degree at most $d_0$ with all entries of $Z=M_\Psi^*X$ perpendicular to $E_0$. They still belong to $J{\mathcal E}$ by backward shift invariance. Thus

$$
r\left\|Z\right\|_{H^2}\le\left\|M_A^*Z\right\|_{H^2}
                 \le\left\|M_A^*X\right\|_{H^2}\le s\sqrt j .
$$

 Put $X'=X-M_\Psi Z$, so $M_\Psi^*X'=0$ and $\left\|X'-X\right\|_{H^2}\le\sqrt j\,s/r$.

**Dimension count.** The entries of $X'$ lie in a common backward shift invariant subspace $D$ of dimension at most $d_0$. Indeed factor $\Psi$ as in [§33.6(ii)](#subsection-singular-value-ratios-moving-all-columns-at-once) and apply the adjoint factors successively, starting with the leftmost factor of the product. In a constant unitary basis each step replaces one entry $v$ by $M_{b_\lambda}^*v$. If the new entries belong to an invariant subspace $N$, then $M_z^* v-\bar\lambda v\in N$, since

$$
(M_z^*-\bar\lambda I)v
                          =(I-\lambda M_z^*)M_{b_\lambda}^*v .
$$

 Thus $N+{\mathbb C} v$ is invariant and contains all the old entries. Work backwards from zero, adding at most one dimension per factor. Constant unitaries cost no dimension.

<a id="subsection-singular-value-ratios-keeping-at-least-half-the-independent-vectors"></a>

### (xiv) Keeping at least half the independent vectors

Regard the arrays $X,X'$ as synthesis maps on $\mathbb C^j$ with columns their component functions. Then $X$ is isometric and

$$
\left\|X'-X\right\|_{{\mathrm{HS}}}^2\le j (s/r)^2 .
$$

 The number of singular values of $X'-X$ strictly exceeding $2s/r$ is less than $j/2$, also if $s=0$. Hence some subspace $L_1\subset\mathbb C^j$ of dimension $j'\ge j/2$ satisfies for $v\in L_1$

$$
{\left\|X'v\right\|}\ge(1-2s/r){\left\|v\right\|},\qquad
  {\left\|M_A^*X'v\right\|}\le(s+2\sqrt m\,s/r){\left\|v\right\|} .
$$

 Use the original subspace bound on $X$ and ${\left\|M_A\right\|}\le\sqrt m$. Since $r\le\sqrt m$, the ratio of the second bound to the first is at most $4\sqrt m\,s/r$.

Apply [Theorem 33.6.2](#theorem-an-estimate-on-a-finite-invariant-space) to $X'L_1$ in $D$, using $\dim D\le d_0<k$. This gives

$$
1\le C_{m,\delta}\frac{s}{r}
                         (1+\log(2k/j)).
$$

 The proof uses the exact annihilation of the new array in [§33.6(ii)](#subsection-singular-value-ratios-moving-all-columns-at-once), which is available because the whole invariant space has already been made small. This proves [(33.6.1)](#equation-singular-value-ratios) after absorbing constants. The case $r=0$ is immediate, and $s/r>1/8$ just needs the constant 8.

Finally for a row on the open bidisk apply the result to $F(\rho z,\rho w)$, $0<\rho<1$. With strict $S,T$ the power series at the operators converges absolutely even at $\rho=1$, by the Cauchy coefficient bounds. Pass to the limit by continuity of singular values. For closed bidisk algebra data one can also dilate the two operators and use uniform approximation by polynomials with the bidisk contraction inequality. $\square$

<a id="subsection-singular-value-ratios-relative-counting-and-the-unresolved-endpoint"></a>

### (xv) Relative counting and the unresolved endpoint

For $0<a<b$ let $N(t)$ count the singular values at most $t$. If $N(b)<n$ and $N(a)>0$, use $k=N(b)+1$, $j=N(a)$ in [(33.6.1)](#equation-singular-value-ratios) to obtain

<a id="equation-singular-value-ratios-relative-counting-and-the-unresolved-endpoint"></a>

$$
N(a)\le e\,\exp(-b/(C_{m,\delta}a))
                                           \big(N(b)+1\big).
\tag{33.6.20}
$$

 The estimate compares two spectral thresholds with the number below the larger one. It remains valid if many singular values lie much farther up the spectrum.

In particular, using [(33.6.2)](#equation-singular-value-ratios-2), there is a $c>0$ depending on $m,\delta$ such that

$$
\frac1n\sum_{j=1}^n e^{c/s_j}\le C_{m,\delta}.
$$

 Indeed take $c$ small enough to majorize each term by $e^{1/2}(n/j)^{1/2}$. The bound [(33.6.1)](#equation-singular-value-ratios) at $k=2j$ also controls a relative change without any reference to $n$. At $j=1$ [§33.1](#section-the-dimension-of-nearly-singular-tests) gives a smaller power of the logarithm. The advantage here is the dependence on $k/j$ throughout the spectrum.

**The remaining issue.** A positive lower bound for $s_1$ independent of $n$ would give the corona theorem by finite interpolation and normal families, as in [§33.1(xi)](#subsection-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence)–[§33.1(xiv)](#subsection-the-dimension-of-nearly-singular-tests-what-would-suffice-for-the-full-problem). By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) one could restrict to the fixed first generator

$$
h(z,w)=\exp(-(1+zw)/(1-zw))
$$

 with arbitrary remaining entries and the corresponding normalization. The argument here covers those rows too.

Inequality [(33.6.1)](#equation-singular-value-ratios) alone cannot force this conclusion. The numerical list $s_j=1/(1+\log(n/j))$ obeys the same ratio estimate with constant one, by expanding $\log(n/j)=\log(n/k)+\log(k/j)$. This example concerns only the information in [(33.6.1)](#equation-singular-value-ratios). No realization of those numbers by corona data is asserted.

<a id="section-spectral-estimates-on-finite-tests"></a>

## 33.7. Spectral estimates on finite tests

Iteration improves the power of the logarithm to an exponent below one depending on the row length and gap. This argument isolates the loss in comparing two low levels even when there is little information about the rest of the spectrum.

Let $S,T$ be commuting strict contractions on an $n$-dimensional Hilbert space and $F=(f_1,\ldots,f_m)$ holomorphic on ${\mathbb D^2}$, with $\delta\le |F|\le1$. Write $s_1\le\cdots\le s_n$ for the eigenvalues of

$$
\left(\sum_i f_i(S,T) f_i(S,T)^*\right)^{1/2}.
$$

 Use Euclidean norms and natural logarithms.

<a id="theorem-spectral-estimates-on-finite-tests"></a>

#### Theorem 33.7.1.

 There are constants $C<\infty$ and $0<\alpha<1$ depending only on $m,\delta$ such that

<a id="equation-spectral-estimates-on-finite-tests"></a>

$$
\boxed{\quad s_k\le C(1+\log(k/j))^\alpha s_j
                           \qquad (1\le j\le k\le n).\quad}
\tag{33.7.1}
$$

 In particular the estimate depends on the ratio of the two indices, even when $j$ is large. For $N(a)=\#\{i:s_i\le a\}$ and $0<a<b,\ N(b)<n$, this gives

<a id="equation-spectral-estimates-on-finite-tests-2"></a>

$$
N(a)\le e\,\exp\big(-(b/(Ca))^{1/\alpha}\big)
                                       \big(1+N(b)\big).
\tag{33.7.2}
$$

 Take $j=N(a)>0,\ k=1+N(b)$. The case $N(a)=0$ is immediate. Since $s_n\ge\delta$ by a joint eigenvector of $S^*,T^*$, [(33.7.1)](#equation-spectral-estimates-on-finite-tests) also gives

$$
\frac1n\sum_{j=1}^n\exp(c\,s_j^{-1/\alpha})\le C'
$$

 for some $c>0$. Choose $c$ so the summands are bounded by $e^{1/2}(n/j)^{1/2}$.

The proof below includes the matrix inner selection and balancing arguments and the disk estimates it uses. It sharpens the first-power logarithm in [§33.6](#section-singular-value-ratios). The estimate still permits $s_1$ to tend to zero. [§33.7(xx)](#subsection-spectral-estimates-on-finite-tests-what-the-distribution-estimate-leaves-open) describes the outstanding question for [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="subsection-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space"></a>

### (i) Small vectors inside an invariant space

Let ${\mathcal E}$ be finite dimensional, $M_g$ multiplication on Hardy spaces on ${\mathbb D}$ with the appropriate coefficients, and $u(z)=1-|z|^2$. Suppose $A=(A_1,\ldots,A_m)$ is a row of analytic operators on ${\mathcal E}$, smooth up to the circle. Assume there is a smooth column $a$ on the closed disk such that, writing ${\bar\partial}=\partial_{\bar z}$,

<a id="equation-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space"></a>

$$
Aa=I,\qquad {\left\|A\right\|}+{\left\|a\right\|}+u{\left\|{\bar\partial} a\right\|}\le L .
\tag{33.7.3}
$$

 Require all $A_i,a_l,{\bar\partial} a_l$ to commute at each point. Here $L\ge1$.

<a id="theorem-small-vectors-inside-an-invariant-space"></a>

#### Theorem 33.7.2.

 Let $D\subset H^2({\mathcal E})$ be a $d$-dimensional subspace invariant under $M_z^*$. Suppose a $j$-dimensional subspace of $D$ satisfies ${\left\|M_A^*x\right\|}\le s{\left\|x\right\|}$. Then

<a id="equation-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space-2"></a>

$$
1\le C_{m,L}\,s\big(1+\log(d/j)\big)^\alpha
\tag{33.7.4}
$$

 with $0<\alpha=\alpha(m,L)<1$.

**Plan.** We put an orthonormal basis of the small subspace in one array $X$, and select a matrix inner function annihilating it under adjoint multiplication. We enlarge the matrix by a convexity argument to control a second array. A positive matrix formed from $XX^*$ then gives an ordered family of smooth cutoffs. We replace them by bounded operators on Hardy space. Their products and differences admit controlled division by $A$. A Hilbert space argument gives the power saving. A separate endpoint calculation shows why $O(1+\log(d/j))$ cutoffs suffice.

We use inner products linear in the first variable, unnormalized traces and Schatten norms, $dm=dt/(2\pi)$ on ${\mathbb T}$, normalized area $dA=dx\,dy/\pi$ and $d\nu=dA/u^2$. We write $\partial=\partial_z$. Constants in the disk proof may depend on $m,L$, independently of all matrix dimensions.

<a id="subsection-spectral-estimates-on-finite-tests-one-inner-matrix-for-many-conditions"></a>

### (ii) One inner matrix for many conditions

Given $d$ bounded linear functionals $\ell_i$ on $H^2(\mathbb C^j)$, there exists a square matrix inner function $\Theta$ of size $j$, a product of at most $d$ rank-one factors up to a constant unitary, with

<a id="equation-spectral-estimates-on-finite-tests-one-inner-matrix-for-many-conditions"></a>

$$
\ell_i(\Theta e_l)=0\quad\text{for all }i,l.
\tag{33.7.5}
$$

 For $\lambda\in{\overline{\mathbb D}}$ and a line $L_1\subset\mathbb C^j$, the factors are

$$
B_{\lambda,L_1}=I-P_{L_1}+b_\lambda P_{L_1},\quad
              b_\lambda(z)=\frac{z-\lambda}{1-\bar\lambda z} .
$$

 Here $P_{L_1}$ is orthogonal projection, and $b_\lambda=-\lambda$ on the parameter boundary. Degree counts nonconstant factors and equals the degree of the determinant.

**Proof.** Parameterize the ordered product $\Psi$ by $M=({\overline{\mathbb D}}\times{\mathbb{CP}^{j-1}})^d$, with its complex orientation. The map $R(\Psi)=(\ell_i(\Psi e_l))_{il}$ is continuous, since the columns vary weakly in $H^2$ by coefficient continuity and the common norm bound. It is right equivariant, $R(\Psi U)=R(\Psi)U$ for constant unitaries.

As reference use $R_0(\Psi)$ with rows $e_1^*\Psi(t_i)$ at distinct disk points $t_i$. At a zero each $t_i$ must be a zero of the determinant. Hence no boundary point is a zero and there are exactly $d!$ possibilities for the ordered parameters $\lambda$. In an order with $\lambda_r=t_r$, after permuting rows, all lines must be ${\mathbb C} e_1$. Indeed in the first row all later matrices are invertible. Inductively the earlier factors multiply $e_1^*$ by a nonzero scalar at $t_r$, and the later ones are invertible there. Conversely these choices are zeros.

<a id="subsection-spectral-estimates-on-finite-tests-a-homotopy-avoiding-the-boundary"></a>

### (iii) A homotopy avoiding the boundary

The differential of the reference map at each zero is block lower triangular. In row $r$, changes of later factors have zero derivative since the first $r$ already annihilate that row. Ignoring invertible complex linear maps on the outputs, the diagonal block is the derivative of $e_1^*B_{\lambda,{\operatorname{span}}(1,\xi)^t}(t_r)$ at $t_r,0$. It takes

$$
(\dot\lambda,\dot\xi)\longmapsto
       \big(-\dot\lambda/(1-|t_r|^2),-\dot\xi^*\big).
$$

 Indeed the projected row is $(1,\xi^*)/(1+|\xi|^2)$. Thus the real degree is $(-1)^{d(j-1)}d!\ne0$. Use ordinary degree on the oriented manifold with corners, or the induced map on top relative homology.

Assume $R$ has no zero. Approximate its functionals by ones using finitely many Taylor coefficients, still without a zero by compactness. Join $R_0$ to this smooth approximation by a linear homotopy $R_t$. Let $J(\Psi)$ stack the first $d+1$ matrix coefficients of $\Psi$ vertically. It has rank $j$, since after a common scalar denominator the numerator has degree at most $d$ and the boundary values are unitary.

Perturb the homotopy to $R_t+C J$, with $C$ a constant $d$-by-$(d+1)j$ complex matrix. A boundary product has at most $d-1$ nonconstant factors followed by a unitary, by moving constant factors right and rotating later lines. The last unitary can be dropped for the zero condition by equivariance. For each shorter length the parameters and time have real dimension at most $2j(d-1)+1<2jd$. The perturbed map is a submersion in $C$. Its zero set therefore projects into a null set of $C$'s by dimension, using countably many charts, also at both endpoints. Take $C$ arbitrarily small outside this finite union. This preserves the initial degree and terminal absence of zeros and avoids boundary zeros throughout, a contradiction. $\square$

<a id="subsection-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices"></a>

### (iv) Two arrays with controlled Gram matrices

Let $x_1,\ldots,x_j$ be orthonormal vectors as in [Theorem 33.7.2](#theorem-small-vectors-inside-an-invariant-space). Collect them as the entries of $X\in H^2(\mathbb C^j\otimes{\mathcal E})$. Matrix multiplications on the first factor and operator multiplications on ${\mathcal E}$ will be written without identities. Put

$$
Y=M_A^*X\in H^2(\mathbb C^j\otimes\mathcal E^m).
$$

 For an array $H$ we view its entries in the second space as rows of a matrix in fixed orthonormal bases. Our assumptions say

<a id="equation-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices"></a>

$$
\int_{\mathbb T} XX^*\,dm=I_j,\qquad
                       \int_{\mathbb T} YY^*\,dm\le s^2 I_j.
\tag{33.7.6}
$$

For $v$ in a basis of $D$ use the $d$ functionals $g\mapsto\sum_i\langle g_i v,x_i\rangle$. They are bounded since every vector in $D$ extends analytically past ${\mathbb T}$. Indeed the Taylor coefficients are obtained by iterating $M_z^*|_D$ and taking the constant coefficient, and the finite restriction has spectral radius less than one. The selection theorem gives

<a id="equation-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices-2"></a>

$$
M_\Theta^* X=0 .
\tag{33.7.7}
$$

 Each component is in $D$ by backward shift invariance and orthogonal to $D$ by selection. Also $M_\Theta^*Y=0$ by commutation of multipliers on separate tensor factors.

On ${\mathbb T}$, the function $\Theta^*Y$ thus has strictly negative Fourier support. Its total squared norm is at most $j s^2$. We shall need a bound on the largest eigenvalue of its integrated Gram matrix. The next step supplies this bound after a modification on the right. The modification retains both annihilation identities.

<a id="subsection-spectral-estimates-on-finite-tests-control-of-the-reflected-gram-matrix"></a>

### (v) Control of the reflected Gram matrix

Apply the reflected-array balancing and degree extension of [§33.6(iii)](#subsection-singular-value-ratios-balancing-the-reflected-array) and [§33.6(iv)](#subsection-singular-value-ratios-spending-at-most-more-degrees) to the array just constructed. The bounds [(33.6.7)](#equation-singular-value-ratios-balancing-the-reflected-array)–[(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2) apply with the same $j$, at a cost of at most $j$ additional degrees.

<a id="subsection-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of"></a>

### (vi) A matrix measuring the size of $X$

For $\gamma=1/8$ put

$$
H(z)=\int_{\mathbb T}
       \left(\frac{u(z)}{|1-\bar\zeta z|}\right)^\gamma
                            X(\zeta)X(\zeta)^*\,dm(\zeta).
$$

 It is positive definite on ${\mathbb D}$ by [(33.7.6)](#equation-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices), with

<a id="equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of"></a>

$$
c\,u X(z)X(z)^*\le H(z)\le 2^\gamma I .
\tag{33.7.8}
$$

 Indeed $X(z)X(z)^*$ is dominated by the Poisson integral of its boundary values, and $u/|1-\bar\zeta z|\le2$. Also $H=O_X(u^\gamma)$ up to the circle, by boundedness of $X$ and integrability of the power singularity.

For the scalar integrand $h=(u/|1-\bar\zeta z|)^\gamma$ one has $|\partial\log h|\le2\gamma/u$ and $\partial{\bar\partial}\log h=-\gamma/u^2$. Therefore

<a id="equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-2"></a>

$$
-\partial{\bar\partial} H\ge c H/u^2,\qquad
      {\left\|H^{-1/2}({\bar\partial} H) H^{-1/2}\right\|}\le C/u .
\tag{33.7.9}
$$

 For the second inequality test two vectors and use Cauchy–Schwarz with weight $h$. The same holds with $\partial$.

For every $t>0$ define

$$
L_t=(I+H/t)^{-1},\qquad P_t=I-L_t,\qquad
                    \Gamma_t=P_t L_t .
$$

 These matrices commute pointwise with each other at all levels, by construction. The derivatives need not commute. Differentiating the inverse in its given order and using [(33.7.9)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-2) yields

<a id="equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-3"></a>

$$
{\bar\partial} P_t=u^{-1}\Gamma_t^{1/2} C_t \Gamma_t^{1/2},
                        \qquad {\left\|C_t\right\|}\le C .
\tag{33.7.10}
$$

 Indeed $C_t=u H^{-1/2}({\bar\partial} H)H^{-1/2}$ works. The adjoint formula holds for $\partial P_t$. Each $P_t$ vanishes continuously at the boundary.

<a id="subsection-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version"></a>

### (vii) The embedding and its inhomogeneous version

For any auxiliary Hilbert index, on which the matrices above act as identities, set

$$
\mathfrak E_t(f)=
                   \int_{\mathbb D} \left\|\Gamma_t^{1/2} f\right\|^2\,dA/u .
$$

 For a smooth vector $f$ up to the circle put $b={\bar\partial} f$. Writing $R=I+H/t,\ L_t=R^{-1}$, one has

<a id="equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version"></a>

$$
\begin{aligned}
 \partial{\bar\partial} (f^* L_t f)
   ={}&2{\operatorname{Re}}(f^* L_t\partial b)-f^* L_t(\partial{\bar\partial} R)L_t f\\
    &+\left\|L_t^{1/2}(\partial f-(\partial R)L_t f)\right\|^2\\
    &+\left\|L_t^{1/2}(b-({\bar\partial} R)L_t f)\right\|^2 .
 \end{aligned}
\tag{33.7.11}
$$

 Expand using $\partial L_t=-L_t(\partial R)L_t$. By [(33.7.9)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-2), the second term is bounded below by $c\left\|\Gamma_t^{1/2}f\right\|^2/u^2$. Integrate [(33.7.11)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version) with weight $u$ and use

$$
\int_{\mathbb D} u\,\partial{\bar\partial} g\,dA=\int_{\mathbb T} g\,dm-\int_{\mathbb D} g\,dA .
$$

 The identity applies to $g=f^*L_t f$ by integration on smaller disks and passage to the limit. For fixed data $L_t-I=O(u^\gamma)$, first derivatives are $O(u^{\gamma-1})$, and mixed derivatives $O(u^{\gamma-2})$ directly from the kernel. If $f$ is analytic, we obtain by density

<a id="equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2"></a>

$$
\mathfrak E_t(f)\le C\left\|f\right\|_{H^2}^2 .
\tag{33.7.12}
$$

We also need $b=a({\bar\partial} P_s)g_0$, with $g_0$ analytic. Here and below $s$ as a cutoff subscript denotes a positive level independent of the small singular value bound. One may first multiply this $b$ by any smooth scalar cutoff of compact support and modulus at most one. After integration by parts the first term in [(33.7.11)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version) uses

<a id="equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-3"></a>

$$
\int_{\mathbb D} u f^*L_t\partial b\,dA
      =-\int_{\mathbb D}\big((\partial u) f^* L_t+
                      u b^* L_t+u f^*(\partial L_t)\big)b\,dA .
\tag{33.7.13}
$$

<a id="subsection-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-level"></a>

### (viii) Controlling a correction at every other level

In [(33.7.13)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-3), $a$ acts on the second index. Thus [(33.7.10)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-3) and commutation of $L_t$ with $\Gamma_s$ bound the absolute value by a constant times

$$
\mathfrak E_s(g_0)
       +\big(\sqrt{\mathfrak E_s(f)}+\sqrt{\mathfrak E_t(f)}\big)
                                      \sqrt{\mathfrak E_s(g_0)} .
$$

 For the last term use $u{\left\|({\bar\partial} L_t)f\right\|}\le C{\left\|\Gamma_t^{1/2}f\right\|}$. Take $t=s$ first in [(33.7.11)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version) and absorb by the scalar quadratic inequality. Then use general $t$. With [(33.7.12)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2) this gives

<a id="equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other"></a>

$$
\mathfrak E_t(f)\le C\big(\left\|f\right\|_{L^2({\mathbb T})}^2+
                                    \left\|g_0\right\|_{H^2}^2\big).
\tag{33.7.14}
$$

Use the Cauchy solution

$$
\mathcal C b(z)=\int_{\mathbb D}\frac{b(v)}{z-v}\,dA(v),\qquad
              U_s g_0=\mathcal C\big(a({\bar\partial} P_s)g_0\big).
$$

 The boundary values have strictly negative indices. Testing there against any negative polynomial $h$ gives

<a id="equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-2"></a>

$$
\int_{\mathbb T}\langle\mathcal C b,h\rangle\,dm
             =\int_{\mathbb D}\langle b,h^\natural\rangle\,dA,\qquad
           h^\natural(z)=\sum_{k\ge1}{\widehat{h}}(-k)\bar z^{k-1}.
\tag{33.7.15}
$$

 We need [(33.7.12)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2) for this anti-analytic test as well. For that purpose apply the identical proof with $\partial,{\bar\partial}$ interchanged in [(33.7.11)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version), using [(33.7.9)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-2) unchanged. Thus [(33.7.10)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-3), [(33.7.12)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2), [(33.7.15)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-2) and Cauchy–Schwarz give

<a id="equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-3"></a>

$$
\left\|U_s g_0\right\|_{L^2({\mathbb T})}+\sqrt{\mathfrak E_t(U_s g_0)}
                           \le C\left\|g_0\right\|_{H^2}.
\tag{33.7.16}
$$

 First use compact cutoffs as in [§33.7(vii)](#subsection-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version), uniformly in the cutoff. For smooth $g_0$ one may remove them since the density is $O(u^{\gamma-1})$ for fixed data. Details are in [§33.7(ix)](#subsection-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors).

<a id="subsection-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors"></a>

### (ix) From smooth matrices to analytic vectors

For $0<\gamma<1$, the integral of $u^{\gamma-1}$ over any disk of radius $r\le1$ inside or meeting ${\overline{\mathbb D}}$ is $O_\gamma(r^{1+\gamma})$, with integration restricted to ${\mathbb D}$. Near the circle integrate first in depth over $0<h<3r$ with length $O(r)$ on each level. Away from the circle use $u\gtrsim r$. Thus the Cauchy integral over $|v-z|<r$ costs $O_\gamma(r^\gamma)$ by dyadic summation for densities dominated by this weight. This proves continuity on ${\overline{\mathbb D}}$ and uniform convergence on removing compact cutoffs tending to one, by dominated convergence away from the singularity. Use Fatou in [(33.7.14)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other). Formula [(33.7.15)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-2) follows by expanding the boundary kernel, or by Stokes for compactly supported data.

For analytic polynomials $g$ define

$$
\mathsf B_t g=P_t g-A U_t g .
$$

 The barred derivative vanishes, so $\mathsf B_t$ takes values in the Hardy space with the same two indices as $g$. Equations [(33.7.3)](#equation-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space), [(33.7.16)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-3) and the zero boundary value of $P_t$ give ${\left\|\mathsf B_t\right\|}\le C$. Extend by continuity to $H^2$. For analytic inputs continuous up to the boundary the same formula holds by uniform polynomial approximation.

<a id="definition-a-controlled-lift-of-a-hardy-space-operator"></a>

#### Definition 33.7.3. A controlled lift of a Hardy space operator

 A bounded operator $J$ on $H^2(\mathbb C^j\otimes{\mathcal E})$ has a controlled lift if, for every analytic polynomial $g$, $Jg=A v$ for an analytic Hardy column $v$ with $\left\|v\right\|_{H^2}\le C\left\|g\right\|_{H^2}$. Consequently

<a id="equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors"></a>

$$
{\left\|J^* x\right\|}\le C{\left\|M_A^*x\right\|} .
\tag{33.7.17}
$$

 We claim controlled lifts, uniformly in the parameters, for

<a id="equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors-2"></a>

$$
\mathsf B_1,\qquad \mathsf B_{t/2}-\mathsf B_t,\qquad
            (I-\mathsf B_t)\mathsf B_s,\quad \mathsf B_s(I-\mathsf B_t)
                                       \quad(0<t\le s).
\tag{33.7.18}
$$

 The construction will track both product orders.

<a id="subsection-spectral-estimates-on-finite-tests-differences-and-products-in-both-orders"></a>

### (x) Differences and products in both orders

Use either $P=P_t$ or its complement with corrections $U_P=U_t$ or $-U_t$, respectively, and put $\mathsf B_P=P-AU_P$ on analytic inputs. The same rule extends linearly to differences. For a single factor in the first two cases of [(33.7.18)](#equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors-2) use $P=P_1$ or $P=P_{t/2}-P_t$. For a product take $P,Q$ to be $I-P_t,P_s$ in either order. The positive matrices $P$ in the single case or $PQ$ in the product case are bounded by $C\Gamma_l$ for some level $l$. This follows pointwise by [(33.7.8)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of) and

$$
\frac{x}{x+s}\frac{t}{x+t}\le\frac{sx}{(x+s)^2},
           \qquad x\ge0,\quad s\ge t .
$$

For a single factor start with $v=a P g-U_Pg$. Then $Av=\mathsf B_Pg$ and ${\bar\partial} v=({\bar\partial} a)P g$. For a product put

$$
v=a P Q g-P U_Q g-U_P(\mathsf B_Q g).
$$

 Then $Av=\mathsf B_P\mathsf B_Qg$ and direct differentiation yields

<a id="equation-spectral-estimates-on-finite-tests-differences-and-products-in-both-orders"></a>

$$
b={\bar\partial} v=({\bar\partial} a)P Q g-(I-a A)({\bar\partial} P)U_Q g .
\tag{33.7.19}
$$

 All $v$'s have boundary norm at most $C\left\|g\right\|_{H^2}$ by [(33.7.16)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-3), and $A b=0$.

For any column $b$ with $A b=0$ set $(a\wedge b)_{il}=a_i b_l-a_l b_i$ for $i<l$. Let $\mathcal D_A$ send a component $v_{il}$ to $A_i v_{il}$ in position $l$ and $-A_l v_{il}$ in position $i$, adding the contributions. By commutation in [(33.7.3)](#equation-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space), $A\mathcal D_A=0,\ \mathcal D_A(a\wedge b)=b$. Consequently $v-\mathcal D_A\mathcal C(a\wedge b)$ is analytic and has the required image.

<a id="subsection-spectral-estimates-on-finite-tests-separating-two-adjacent-intervals"></a>

### (xi) Separating two adjacent intervals

To bound the last Cauchy correction in [§33.7(x)](#subsection-spectral-estimates-on-finite-tests-differences-and-products-in-both-orders) use [(33.7.15)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-2). For the term with ${\bar\partial} a$, apply [(33.7.3)](#equation-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space) and the bound by $C\Gamma_l$, putting one square root on each test, then [(33.7.12)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2). For the other term of [(33.7.19)](#equation-spectral-estimates-on-finite-tests-differences-and-products-in-both-orders), use [(33.7.10)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-3), [(33.7.16)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-3) on $U_Q g$ and [(33.7.12)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2) on the anti-analytic test. All multipliers acting on the second index commute with the square roots. This gives boundary norm at most $C\left\|g\right\|_{H^2}$. The continuity justification in [§33.7(ix)](#subsection-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors) applies throughout. This proves [(33.7.18)](#equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors-2).

Put $J_0=0,\ J_i=\mathsf B_{2^{1-i}}$ for $i\ge1$. Choose $K\ge1$ controlling the operator norms and lift constants of [(33.7.18)](#equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors-2). For $r<i<l$, $x$ in Hardy space and $\eta={\left\|M_A^*x\right\|}$, put

$$
v=(J_i-J_r)^*x,\qquad w=(J_l-J_i)^*x,\qquad R=J_i^* .
$$

 By [(33.7.17)](#equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors), [(33.7.18)](#equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors-2),

$$
{\left\|(I-R)v\right\|}\le2K\eta,\qquad {\left\|Rw\right\|}\le2K\eta.
$$

 In particular ${\left\|v\right\|}\le K{\left\|v-w\right\|}+4K\eta$. If ${\left\|v\right\|},{\left\|w\right\|}\le M$, with $M\ge16K\eta$, then ${\left\|v+w\right\|}\le2^\alpha M$ for some $\alpha<1$. Indeed if ${\left\|v\right\|}\le3M/4$, use $7M/4$. Otherwise ${\left\|v-w\right\|}\ge M/(2K)$, so the parallelogram law gives the bound $\sqrt{4-1/(4K^2)}\,M$.

One step costs at most $K\eta$. Induct over intervals of length at most $2^p$ by bisecting, starting with $16K\eta$. Rounding up the logarithm gives

<a id="equation-spectral-estimates-on-finite-tests-separating-two-adjacent-intervals"></a>

$$
{\left\|J_l^*x\right\|}\le32K l^\alpha{\left\|M_A^*x\right\|}
                               \qquad(l\ge1).
\tag{33.7.20}
$$

 It remains to show that a suitable $J_l$ detects $X$.

<a id="subsection-spectral-estimates-on-finite-tests-testing-the-difference-from-the-identity"></a>

### (xii) Testing the difference from the identity

We return to $s$ in [Theorem 33.7.2](#theorem-small-vectors-inside-an-invariant-space) and the arrays $X,Y$ and $B$ in [(33.7.6)](#equation-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices), [(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2). Write

$$
R=A^*X-Y,\qquad U=B^*Y,\qquad V=\mathcal D_A^*Y
                            \qquad\text{on }{\mathbb T} .
$$

 These arrays have strictly negative Fourier support. For $R$ use the definition of $Y$, for $U$ use [(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2), and for $V$ use $M_{\mathcal D_A}^* M_A^*=0$. The array $B^*X$ is also strictly negative. For such a boundary array $h$ use the anti-analytic extension $h^\natural$ of $\zeta h$ from [(33.7.15)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-2). It preserves the integrated row Gram matrix and satisfies $(L_0^*h)^\natural=L_0(z)^*h^\natural(z)$ for smooth analytic multipliers $L_0$.

Fix $0<t\le1$ and put $Q=I-P_t,\ W=I-BB^*,\ E=a\wedge({\bar\partial} a)$ where the last notation means $E_{il}=a_i{\bar\partial} a_l-a_l{\bar\partial} a_i$. Then $\mathcal D_A E={\bar\partial} a$ since $A{\bar\partial} a=0$, and $u{\left\|E\right\|}\le C$. On ${\mathbb T}$, $Q=I,W=0$, so

$$
j=\int_{\mathbb T}\big(\langle B^* Q X,B^*X\rangle+
                               \langle a W Q X,R\rangle\big)\,dm .
$$

 Apply Stokes' formula $\int_{\mathbb T}\langle g,h\rangle\,dm=\int_{\mathbb D}\langle{\bar\partial} g,h^\natural\rangle\,dA$. In the first integral insert $Aa=I$ after differentiation. Use

$$
A^*(B^*X)^\natural=U^\natural+B^* R^\natural,\qquad
                      \mathcal D_A^*R^\natural=-V^\natural .
$$

 The contribution of $B B'^* QX$ against $R^\natural$ cancels the one from ${\bar\partial} W=-B B'^*$. Terms containing ${\bar\partial} Q$ against $R^\natural$ combine by $BB^*+W=I$. Stokes is justified first on smaller disks, then by the derivative bounds of [§33.7(vii)](#subsection-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version).

<a id="subsection-spectral-estimates-on-finite-tests-three-integrals-with-small-data"></a>

### (xiii) Three integrals with small data

The remaining term against $R^\natural$ is

$$
\int_{\mathbb D}\langle a({\bar\partial} Q)X,R^\natural\rangle\,dA
       =-\int_{\mathbb T}\langle U_t X,R\rangle\,dm
       =\langle\mathsf B_t X,X\rangle_{H^2}.
$$

 Here $U_t X$ in [(33.7.16)](#equation-spectral-estimates-on-finite-tests-controlling-a-correction-at-every-other-3) has negative indices, $Y$ is analytic and $P_t=0$ on the circle. Thus

<a id="equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data"></a>

$$
\boxed{\begin{aligned}
 j-\langle \mathsf B_t X,X\rangle_{H^2}
     ={}&\int_{\mathbb D}\langle a B'^* Q X,U^\natural\rangle\,dA\\
        &-\int_{\mathbb D}\langle E W Q X,V^\natural\rangle\,dA\\
        &+\int_{\mathbb D}\langle a({\bar\partial} Q)X,B U^\natural\rangle\,dA .
 \end{aligned}}
\tag{33.7.21}
$$

 Notice in particular the order $WQ$. The two factors need not commute.

**Bounds used below.** Both $Z=U^\natural,V^\natural$ satisfy

<a id="equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data-2"></a>

$$
\int_{\mathbb T} Z Z^*\,dm\le C s^2 I,\qquad
                   \int_{\mathbb T}\left\|Z\right\|_{{\mathrm{HS}}}^2\,dm\le Cj s^2.
\tag{33.7.22}
$$

 For $U^\natural$ use [(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2), $BB^*=I$ on the circle and $\left\|Y\right\|_{H^2}\le s\sqrt j$. For $V^\natural$ use [(33.7.6)](#equation-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices) and boundedness of $\mathcal D_A$ on the second index.

Also [(33.7.8)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of), [(33.7.10)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-3) imply

<a id="equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data-3"></a>

$$
\left\|Q\sqrt u X\right\|_{{\mathrm{op}}}
                 +\left\|u({\bar\partial} Q)\sqrt u X\right\|_{{\mathrm{op}}}\le C\sqrt t .
\tag{33.7.23}
$$

 Indeed in each case test on $H^{1/2}$ in place of $\sqrt u X$. Both $Q H^{1/2}$ and $\Gamma_t^{1/2}H^{1/2}$ have norm at most $\sqrt t$ by scalar spectral calculus. These pointwise operator estimates are the reason for using a matrix cutoff.

<a id="subsection-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to-work"></a>

### (xiv) Putting the two matrix indices to work

For an analytic matrix $G\in H^2$ assume $\sqrt u\left\|G\right\|_{{\mathrm{op}}}\le1$, $\int_{\mathbb T}\left\|G\right\|_{{\mathrm{HS}}}^2\,dm\le J$. Then for $q=3,4$ we have

<a id="equation-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to"></a>

$$
\int_{\mathbb D}\left\|\sqrt u G\right\|_q^q\,d\nu\le C J.
\tag{33.7.24}
$$

 The same holds for anti-analytic arrays. The first assumption follows from $\int_{\mathbb T} GG^*\,dm\le I$ by applying the Hardy kernel estimate to each constant linear combination of rows. By dilation and Fatou we can assume smooth data, since $u(rz)\ge u(z)$.

Write $\Phi={\operatorname{Tr}}(G G^*)^{q/2}$. We have

$$
\Delta\Phi\le C\left\|G\right\|_{{\mathrm{op}}}^{q-2}\left\|G'\right\|_{{\mathrm{HS}}}^2 .
$$

 Indeed use $R=\left(\begin{smallmatrix}0&G\\G^*&0\end{smallmatrix}\right)$ and $f(v)=|v|^q$. Then ${\operatorname{Tr}} f(R)=2\Phi$. The second derivative along a self-adjoint matrix $K$ is, in an eigenbasis of $R$,

$$
\sum_{i,l}
          \frac{f'(\lambda_i)-f'(\lambda_l)}
               {\lambda_i-\lambda_l}\,|K_{il}|^2 .
$$

 Use $f''$ at equal eigenvalues. Expand polynomials first, then approximate through two derivatives on a compact interval. Each divided difference is bounded by $q(q-1)\left\|R\right\|_{{\mathrm{op}}}^{q-2}$. Apply the formula to both coordinate derivatives, using harmonicity of $R$.

Put $\beta=q/2-1>0$. Integrating twice by parts gives

$$
4\beta(1+\beta)\int_{\mathbb D} u^{\beta-1}\Phi\,dA
   =\int_{\mathbb D} u^{1+\beta}\Delta\Phi\,dA
                   +4(1+\beta)^2\int_{\mathbb D} u^\beta\Phi\,dA .
$$

 Both boundary terms vanish. The right side is bounded by $C\int_{\mathbb D}(u\left\|G'\right\|_{{\mathrm{HS}}}^2+\left\|G\right\|_{{\mathrm{HS}}}^2)\,dA\le CJ$ by Taylor coefficients. This proves [(33.7.24)](#equation-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to). $\square$

<a id="subsection-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff"></a>

### (xv) Smallness from the last cutoff

By [(33.6.9)](#equation-singular-value-ratios-spending-at-most-more-degrees)–[(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2) we have

<a id="equation-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff"></a>

$$
\int_{\mathbb D} \left\|uB'\right\|_{{\mathrm{HS}}}^2\,d\nu\le d+j,\qquad
                \int_{\mathbb D}\left\|W\right\|_{{\mathrm{HS}}}^2\,d\nu\le C(d+j).
\tag{33.7.25}
$$

 To prove the second estimate put $K=I-M_B M_B^*$ on $H^2(\mathbb C^j)$. This is a positive contraction. In the Taylor basis the trace of its $k$-th diagonal block is $\sum_{l>k}\left\|B_l\right\|_{{\mathrm{HS}}}^2$ since $BB^*=I_j$ on the circle. Thus ${\operatorname{Tr}} K={\mathfrak d}(B)$. For an orthonormal basis $(e_i)$ form the analytic matrix $G(z)$ with columns $(K^{1/2} e_i)(z)$. By applying $K$ to the reproducing kernel we have $u G(z)G(z)^*=W(z)\le I$. Moreover $\int_{\mathbb T}\left\|G\right\|_{{\mathrm{HS}}}^2\,dm={\operatorname{Tr}} K$. Apply [(33.7.24)](#equation-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to) with $q=4$ to finite column truncations and pass to the limit. This gives [(33.7.25)](#equation-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff).

From now on write $\left\|\cdot\right\|_{L^q(S_q)}$ using measure $d\nu$. By [(33.7.22)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data-2) and [(33.7.24)](#equation-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to),

$$
\left\|\sqrt u Z\right\|_{L^4(S_4)}\le C s j^{1/4}
                                       \quad(Z=U^\natural,V^\natural).
$$

 Also by [(33.7.23)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data-3), [(33.7.24)](#equation-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to) with $q=3$, and [(33.7.6)](#equation-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices),

$$
\int_{\mathbb D} \left\|Q\sqrt u X\right\|_4^4\,d\nu
            \le C\sqrt t\int_{\mathbb D}\left\|\sqrt u X\right\|_3^3\,d\nu
            \le C\sqrt t\,j .
$$

 Apply Schatten and scalar Hölder with exponents $2,4,4$ to each of the first two integrals of [(33.7.21)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data), using respectively $uB'^*$ and $W$ for the first factor in [(33.7.25)](#equation-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff). The bounded multipliers $a,u E$ on the second index act by right multiplication by their transposes. Both integrals are bounded in absolute value by

<a id="equation-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff-2"></a>

$$
C s\sqrt{dj}\, t^{1/8}.
\tag{33.7.26}
$$

<a id="subsection-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary-values"></a>

### (xvi) An interior product and its boundary values

The factor $B U^\natural$ in [(33.7.21)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data) is a product of an analytic and an anti-analytic matrix. On the boundary it is $\zeta Y$. Write

$$
Z=B U^\natural-zY .
$$

 It vanishes on ${\mathbb T}$ and $\partial{\bar\partial} Z=B'{\bar\partial} U^\natural$. We claim

<a id="equation-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary"></a>

$$
\int_{\mathbb D}\left\|Z\right\|_1\,\frac{dA}{u^{3/2}}
                                       \le C s\sqrt{dj} .
\tag{33.7.27}
$$

 Here $\left\|\cdot\right\|_1$ is the trace norm of the rectangular array, with its second Hilbert index as columns.

Indeed the Green kernel $G(z,v)= \log|(1-\bar v z)/(z-v)|^2$ for $-\partial{\bar\partial}$ with normalized area satisfies

$$
\int_{\mathbb D} G(z,v)\frac{dA(z)}{u(z)^{3/2}}
                                                \le C\sqrt{u(v)}.
$$

 Use $-\partial{\bar\partial}\sqrt u=(2-|z|^2)/(4 u^{3/2})$ and the positive Green formula first on smaller disks, discarding the nonnegative boundary term, then increase the disks to ${\mathbb D}$. Consequently the left side of [(33.7.27)](#equation-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary) is bounded by

$$
C\int_{\mathbb D}\sqrt u\,\left\|B'\right\|_{{\mathrm{HS}}}\left\|{\bar\partial} U^\natural\right\|_{{\mathrm{HS}}}\,dA
    \le C\sqrt{d+j}
                \left(\int_{\mathbb D} u\left\|{\bar\partial} U^\natural\right\|_{{\mathrm{HS}}}^2\,dA\right)^{1/2}.
$$

 Here we used the trace norm bound on a product of two Hilbert–Schmidt matrices. Use Taylor coefficients and [(33.7.22)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data-2) to finish [(33.7.27)](#equation-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary).

Pair the part of the third integral of [(33.7.21)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data) containing $Z$ by operator and trace norm. By [(33.7.23)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data-3), [(33.7.27)](#equation-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary) this costs $C\sqrt t\,s\sqrt{dj}$. For the part with $zY$ use [(33.7.10)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of-3), then Cauchy–Schwarz and [(33.7.12)](#equation-spectral-estimates-on-finite-tests-the-embedding-and-its-inhomogeneous-version-2) on the analytic arrays $X,zY$. The resulting bound is $Csj$.

<a id="subsection-spectral-estimates-on-finite-tests-why-only-the-ratio-of-the-dimensions-enters"></a>

### (xvii) Why only the ratio of the dimensions enters

Combining [§33.7(xii)](#subsection-spectral-estimates-on-finite-tests-testing-the-difference-from-the-identity)–[§33.7(xvi)](#subsection-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary-values) we have

<a id="equation-spectral-estimates-on-finite-tests-why-only-the-ratio-of-the"></a>

$$
{\left|j-\langle\mathsf B_t X,X\rangle\right|}
              \le Cs j\left(1+t^{1/8}\sqrt{d/j}\right)
                                  \qquad(0<t\le1).
\tag{33.7.28}
$$

 In [(33.7.21)](#equation-spectral-estimates-on-finite-tests-three-integrals-with-small-data) the first two terms were bounded by [(33.7.26)](#equation-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff-2). For the last one the extra $\sqrt t$ is at most $t^{1/8}$, so the same expression suffices.

Take

$$
l=1+\left\lceil 4\log_2(d/j)\right\rceil,
                     \qquad t=2^{1-l}\le(j/d)^4 .
$$

 By [(33.7.20)](#equation-spectral-estimates-on-finite-tests-separating-two-adjacent-intervals) we have

$$
|\langle\mathsf B_t X,X\rangle|
       \le\left\|X\right\|_{H^2}\left\|J_l^* X\right\|_{H^2}
       \le C\sqrt j\,l^\alpha\left\|M_A^*X\right\|_{H^2}
       \le C l^\alpha s j .
$$

 This and [(33.7.28)](#equation-spectral-estimates-on-finite-tests-why-only-the-ratio-of-the) imply $1\le C s(1+l^\alpha)$, which proves [(33.7.4)](#equation-spectral-estimates-on-finite-tests-small-vectors-inside-an-invariant-space-2). $\square$

**Two distinct uses of the array.** The positive matrix $H$ in [§33.7(vi)](#subsection-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of) depends only on the boundary Gram density of $X$. Its upper bound in [(33.7.8)](#equation-spectral-estimates-on-finite-tests-a-matrix-measuring-the-size-of) means the cutoff sequence starts at an absolute level. The superharmonic estimate makes each step and each ordered product in [(33.7.18)](#equation-spectral-estimates-on-finite-tests-from-smooth-matrices-to-analytic-vectors-2) cost a fixed amount in Hardy norm.

To stop the sequence one needs information on how much analytic variation the finite invariant space allows. That enters through ${\mathfrak d}(B)\le d+j$, by [(33.7.25)](#equation-spectral-estimates-on-finite-tests-smallness-from-the-last-cutoff) and the Green estimate [(33.7.27)](#equation-spectral-estimates-on-finite-tests-an-interior-product-and-its-boundary). The balancing in [§33.7(v)](#subsection-spectral-estimates-on-finite-tests-control-of-the-reflected-gram-matrix) keeps the integrated Gram matrix of $U^\natural$ small in operator norm. Using only its integrated trace in [(33.7.24)](#equation-spectral-estimates-on-finite-tests-putting-the-two-matrix-indices-to) would lose the normalization by $j$ in the endpoint argument. The proof never requires an estimate on the number of columns of $B$.

<a id="subsection-spectral-estimates-on-finite-tests-realization-and-invariant-subspace"></a>

### (xviii) Realization and invariant subspace

Use the two-operator realization of [§33.6(xi)](#subsection-singular-value-ratios-a-disk-multiplier-for-the-second-operator) with its uniform disk input [§33.6(xii)](#subsection-singular-value-ratios-the-only-corona-input-is-on-a-disk). Apply the invariant-space construction [§33.6(xiii)](#subsection-singular-value-ratios-obtaining-an-exact-invariant-space) with the selection procedure of [§33.7(iv)](#subsection-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices). In particular, with $r=s_k$, $s=s_j$, $r>0$ and $s/r\le1/8$, the resulting array $X'$ belongs to the backward invariant space $D$ of dimension at most $d_0<k$. All estimates to this point are independent of the exponent in [Theorem 33.7.2](#theorem-small-vectors-inside-an-invariant-space).

<a id="subsection-spectral-estimates-on-finite-tests-keeping-at-least-half-the-independent-vectors"></a>

### (xix) Keeping at least half the independent vectors

Regard the arrays $X,X'$ as synthesis maps on $\mathbb C^j$ with columns their component functions. Then $X$ is isometric and

$$
\left\|X'-X\right\|_{{\mathrm{HS}}}^2\le j (s/r)^2 .
$$

 The number of singular values of $X'-X$ strictly exceeding $2s/r$ is less than $j/2$, also if $s=0$. Hence some subspace $L_1\subset\mathbb C^j$ of dimension $j'\ge j/2$ satisfies for $v\in L_1$

$$
{\left\|X'v\right\|}\ge(1-2s/r){\left\|v\right\|},\qquad
  {\left\|M_A^*X'v\right\|}\le(s+2\sqrt m\,s/r){\left\|v\right\|} .
$$

 Use the original subspace bound on $X$ and ${\left\|M_A\right\|}\le\sqrt m$. Since $r\le\sqrt m$, the ratio of the second bound to the first is at most $4\sqrt m\,s/r$.

Apply [Theorem 33.7.2](#theorem-small-vectors-inside-an-invariant-space) to $X'L_1$ in $D$, using $\dim D\le d_0<k$. This gives

$$
1\le C_{m,\delta}\frac{s}{r}
                         (1+\log(2k/j))^\alpha.
$$

 The proof uses the exact annihilation of the new array in [§33.7(iv)](#subsection-spectral-estimates-on-finite-tests-two-arrays-with-controlled-gram-matrices), which is available because the whole invariant space has already been made small. This proves [(33.7.1)](#equation-spectral-estimates-on-finite-tests) after absorbing constants. The case $r=0$ is immediate, and $s/r>1/8$ just needs the constant 8.

Finally for a row on the open bidisk apply the result to $F(\rho z,\rho w)$, $0<\rho<1$. With strict $S,T$ the power series at the operators converges absolutely even at $\rho=1$, by the Cauchy coefficient bounds. Pass to the limit by continuity of singular values. For closed bidisk algebra data one can also dilate the two operators and use uniform approximation by polynomials with the bidisk contraction inequality. $\square$

<a id="subsection-spectral-estimates-on-finite-tests-what-the-distribution-estimate-leaves-open"></a>

### (xx) What the distribution estimate leaves open

The estimates apply in particular to finite tests of normalized tuples containing a fixed nonzero multiple of

$$
h(z,w)=\exp\left(-\frac{1+zw}{1-zw}\right).
$$

 A lower bound on $s_1$ independent of dimension for these tuples would imply the full bidisk corona theorem. By the finite interpolation criterion in [§33.1(xi)](#subsection-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence)–[§33.1(xiv)](#subsection-the-dimension-of-nearly-singular-tests-what-would-suffice-for-the-full-problem) such a bound gives a bounded solution for each of these rows. For clarity, that criterion follows by separating the finite Agler cone. A failed finite interpolation bound produces a commuting pair on the span of one vector per node.

The rescaling step of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) then applies. There are automorphisms $A_k$ of the bidisk with $h\circ A_k\to0$ on compact subsets, and a fixed holomorphic self-map $\Phi$ with $\Phi\circ A_k\to{\mathrm{id}}$ there. Apply the restricted result to $(h,F\circ\Phi)$, compose with $A_k$ and take a normal limit. The first term disappears and the limit solves the original equation. The construction of $\Phi$ and the automorphisms is given in [§9.4(x)](curves-graphs-and-singular-inner-functions.md#subsection-disjoint-analytic-graphs-keeping-the-singular-generator-fixed).

**The endpoint does not follow from [(33.7.1)](#equation-spectral-estimates-on-finite-tests) alone.** The lists

$$
a_j=(1+\log(n/j))^{-\alpha}
                          \qquad(1\le j\le n)
$$

 satisfy [(33.7.1)](#equation-spectral-estimates-on-finite-tests) with constant one because $1+\log(n/j)\le(1+\log(n/k))(1+\log(k/j))$. Yet $a_1\to0$. These are numerical lists, with no claim that they can be realized by a corona row.

Thus [(33.7.2)](#equation-spectral-estimates-on-finite-tests-2) restricts how sparse small singular values can be relative to those at a higher threshold. It gives a bound with exponent $1/\alpha>1$ in the exponential, while the dimension-independent lower bound remains unresolved.

<a id="section-the-logarithmic-exponent-in-finite-tests"></a>

## 33.8. The logarithmic exponent in finite tests

The disk gap $\kappa$ determines the exponent $2\arccos(\kappa)/\pi$, independently of the row length. The argument here includes a further logarithm of $1+\log(k/j)$. The resolvent proof in [Theorem 7.6.1](right-sides-and-the-small-exponent-limit.md#theorem-ratios-of-singular-values-at-the-gap-exponent) removes this extra factor.

Let $F=(f_i)_{i=1}^m$ be holomorphic on ${\mathbb D^2}$, with $\delta\le |F|\le1$ in Euclidean norm, $0<\delta<1$. Let $S,T$ be commuting strict contractions on an $n$-dimensional Hilbert space. Write $s_1\le\cdots\le s_n$ for the eigenvalues of

$$
\left(\sum_i f_i(S,T) f_i(S,T)^*\right)^{1/2}.
$$

 Let $0<\kappa<1$ be such that for every fixed $z$ the row $F(z,\cdot)$ has a holomorphic right inverse of Euclidean supremum norm at most $1/\kappa$ on ${\mathbb D}$. One may take $\kappa$ depending only on $\delta$ by the disk corona theorem. We include a proof of this fact.

<a id="theorem-the-logarithmic-exponent-in-finite-tests"></a>

#### Theorem 33.8.1.

 Put $\gamma=2\arccos(\kappa)/\pi$. For $1\le j\le k\le n$ and $L=1+\log(k/j)$,

<a id="equation-the-logarithmic-exponent-in-finite-tests"></a>

$$
\boxed{\quad s_k\le C_\kappa
              [L(1+\log L)]^\gamma\,s_j .\quad}
\tag{33.8.1}
$$

 There is no dependence on the number of generators. In particular with $L_j=1+\log(n/j)$,

<a id="equation-the-logarithmic-exponent-in-finite-tests-2"></a>

$$
s_j\ge c_\kappa [L_j(1+\log L_j)]^{-\gamma}.
\tag{33.8.2}
$$

 Indeed $|F|\ge\kappa$ by the slice hypothesis. A common unit eigenvector of $S^*,T^*$ gives $s_n\ge\kappa$.

The proof passes through an estimate for exact complexes on the disk. The infimum of the admissible powers of $L$ in that larger class is exactly $\gamma$. For the scalar bidisk problem the power could still be zero. In particular the proof leaves open whether $s_1$ has a positive lower bound independent of $n$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant-space"></a>

### (i) Small vectors in a finite invariant space

Let $E=\bigoplus_{i=0}^l E_i$ be a finite graded Hilbert space and let ${\mathsf a}(z)$ be analytic on a neighborhood of ${\overline{\mathbb D}}$, lowering degree by one. Assume throughout ${\mathbb D}$ that

<a id="equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant"></a>

$$
\mathsf a^2=0,\quad K={\mathsf a}+\mathsf a^*,\qquad
                   \kappa^2 I\le K^2\le I.
\tag{33.8.3}
$$

 Write ${\mathcal E}=E_0,\ A={\mathsf a}|_{E_1},\ \mathcal D_A={\mathsf a}|_{E_2}$, with missing spaces zero. In particular $A\mathcal D_A=0$ and these maps have norm at most one. Write $M_G$ for analytic multiplication.

<a id="theorem-small-vectors-in-a-finite-invariant-space"></a>

#### Theorem 33.8.2.

 Let $D\subset H^2({\mathcal E})$ be a backward shift invariant space of finite dimension $d$. Suppose a subspace of $D$ of dimension $j\ge1$ satisfies ${\left\|M_A^*x\right\|}\le s{\left\|x\right\|}$. Then, with $L=1+\log(d/j)$ and $\gamma$ as in [§33.8](#section-the-logarithmic-exponent-in-finite-tests),

<a id="equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant-2"></a>

$$
\boxed{\quad 1\le C_\kappa s [L(1+\log L)]^\gamma .\quad}
\tag{33.8.4}
$$

**Plan.** [§33.8(ii)](#subsection-the-logarithmic-exponent-in-finite-tests-selection-and-integral-bounds-for-graded-arrays) and [§33.6(iii)](#subsection-singular-value-ratios-balancing-the-reflected-array)–[§33.6(vii)](#subsection-singular-value-ratios-pointwise-control-is-enough-in) make a choice of auxiliary inner functions and give a preliminary logarithmic bound for a class of area integrals. [§33.8(iii)](#subsection-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both-integrals)–[§33.8(v)](#subsection-the-logarithmic-exponent-in-finite-tests-putting-a-parameter-into) put the problem into that form, using the inverse of $K$ and a complex parameter. [§33.8(vi)](#subsection-the-logarithmic-exponent-in-finite-tests-a-matrix-with-harmonic-inverse)–[§33.8(x)](#subsection-the-logarithmic-exponent-in-finite-tests-the-exponent-is-a-harmonic-measure) use positivity on part of the real line to reduce the power. The remaining sections give the bidisk application, discuss the endpoint, and supply two ingredients used in the proof.

**Conventions.** Write $dm$ for normalized circle measure and $dA$ for area divided by $\pi$. Put $u=1-|z|^2,\ d\nu=dA/u^2$. Inner products are linear in the first argument. All logarithms are natural. Generic constants can change within a calculation.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-selection-and-integral-bounds-for-graded-arrays"></a>

### (ii) Selection and integral bounds for graded arrays

Use the column selection, balancing and integral bounds of [§33.6(ii)](#subsection-singular-value-ratios-moving-all-columns-at-once) through [§33.6(vii)](#subsection-singular-value-ratios-pointwise-control-is-enough-in). Here the target space for the array $Y$ in the selection step is $E_1$ in place of $\mathcal E^m$. The argument uses just the Hilbert space structure of that target. For the selection of the inner function use [§33.7(ii)](#subsection-spectral-estimates-on-finite-tests-one-inner-matrix-for-many-conditions). In particular we have [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once)–[(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2) and the integrated bounds [(33.6.11)](#equation-singular-value-ratios-integrating-the-singular-values-of-an)–[(33.6.15)](#equation-singular-value-ratios-pointwise-control-is-enough-in-2).

<a id="subsection-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both-integrals"></a>

### (iii) Keeping the small array in both integrals

For a smooth boundary vector $h$ with strictly negative Fourier indices put

$$
h^\natural(z)=\sum_{k\ge1}{\widehat{h}}(-k)\bar z^{k-1}.
$$

 Its boundary value is $\zeta h(\zeta)$. In particular the integrated row Gram matrix and the squared norm are unchanged. For a smooth vector $g$ on the closed disk, Stokes' formula, with our inner product convention, reads

<a id="equation-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both"></a>

$$
\int_{\mathbb T}\langle g,h\rangle\,dm
                  =\int_{\mathbb D}\langle{\bar\partial} g,h^\natural\rangle\,dA.
\tag{33.8.5}
$$

 Indeed the scalar integrand before differentiating is $\langle g,h^\natural\rangle$ and the boundary differential is $d\zeta/(2\pi i)$. For an analytic matrix multiplier $L_0$ we have $(L_0^* h)^\natural=L_0(z)^* h^\natural(z)$.

Write $\mathsf R_t=(K-tI)^{-1}$ off $\Sigma=[-1,-\kappa]\cup[\kappa,1]$. Let $H=\mathsf a^*\mathsf R_0^2$ be the degree $+1$ part of $\mathsf R_0$. We have ${\mathsf a} H+H{\mathsf a}=I$ since $K^2$ commutes with ${\mathsf a},\mathsf a^*$. Put $a=H|_{E_0}$, $c={\bar\partial} a,\ E_{\!c}=Hc$. Thus

<a id="equation-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both-2"></a>

$$
Aa=I,\qquad Ac=0,\qquad\mathcal D_A E_{\!c}=c .
\tag{33.8.6}
$$

 The last equality follows by applying the homotopy identity to $c$.

Now on the circle set

$$
R=A^*X-Y,\qquad
             U=B^*Y,\qquad V=\mathcal D_A^*Y .
$$

 These all have strictly negative Fourier support. For $R$ this is the definition of $Y$. For $U$ use [(33.6.10)](#equation-singular-value-ratios-spending-at-most-more-degrees-2), and for $V$ use $M_{\mathcal D_A}^* M_A^*=0$. Also $B^*X$ is strictly negative. We will eliminate the possibly large $R$ by two exact identities.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term"></a>

### (iv) Cancellation of the large term

On the circle $BB^*=I,\ W=0$. Thus

$$
j=\int_{\mathbb T}\big(\langle B^*X,B^*X\rangle
                            +\langle a W X,R\rangle\big)\,dm .
$$

 Use the displayed expressions for the first slots also inside the disk. Applying [(33.8.5)](#equation-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both) to both pairings gives

<a id="equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term"></a>

$$
\begin{aligned}
 j={}&\int_{\mathbb D}\langle B'^*X,(B^*X)^\natural\rangle\,dA\\
    &+\int_{\mathbb D}\langle c W X-a B B'^*X,R^\natural\rangle\,dA .
 \end{aligned}
\tag{33.8.7}
$$

 Here $B'^*$ is the adjoint of the holomorphic derivative. The two boundary identities

$$
A^*B^*X=B^*Y+B^*R,\qquad
                     \mathcal D_A^*R=-\mathcal D_A^*Y
$$

 pass to the natural extensions of each negative Fourier series using the rule after [(33.8.5)](#equation-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both). Consequently

$$
A^*(B^*X)^\natural=U^\natural+B^*R^\natural,\qquad
                         \mathcal D_A^*R^\natural=-V^\natural .
$$

 In the first integral of [(33.8.7)](#equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term) insert $Aa=I$ on the first slot and move $A$ to the second. The contribution of $B^*R^\natural$ cancels the last term of [(33.8.7)](#equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term), because $B$ and $a$ act on separate indices. For the other term insert $c=\mathcal D_A E_{\!c}$ from [(33.8.6)](#equation-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both-2). We obtain the identity

<a id="equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term-2"></a>

$$
\boxed{\displaystyle
       j=\int_{\mathbb D}\langle a B'^* X,U^\natural\rangle\,dA
                    -\int_{\mathbb D}\langle E_{\!c} W X,V^\natural\rangle\,dA .}
\tag{33.8.8}
$$

 No estimates on the negative part of $A^*X$ were used. This is useful since its norm can be much larger than that of $Y$. Both remaining test arrays are built from $Y$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-putting-a-parameter-into"></a>

### (v) Putting a parameter into [(33.8.8)](#equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term-2)

For $U^\natural$, [§33.6(iv)](#subsection-singular-value-ratios-spending-at-most-more-degrees) and the definition of the extension give

$$
\int_{\mathbb T} U^\natural (U^\natural)^*\,dm\le 2s^2 I_b,\qquad
                \int_{\mathbb T}\left\|U^\natural\right\|_{{\mathrm{HS}}}^2\,dm\le j s^2 .
$$

 The second bound follows from $\left\|B^*\right\|_{{\mathrm{op}}}=1$ on the circle and [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once), regardless of $b$. For $V^\natural$, [(33.6.5)](#equation-singular-value-ratios-moving-all-columns-at-once) and [(33.8.3)](#equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant) give

$$
\int_{\mathbb T} V^\natural (V^\natural)^*\,dm\le s^2 I_j,\qquad
         \int_{\mathbb T}\left\|V^\natural\right\|_{{\mathrm{HS}}}^2\,dm\le j s^2 .
$$

 Here $\mathcal D_A^*$ acts only on the second index, so the first inequality follows by testing arbitrary linear combinations of the $j$ entries.

Write ${\mathsf U}=\partial K=\mathsf a',\ {\mathsf V}={\bar\partial} K=(\mathsf a')^*$. Use $[\,\cdot\,]_{ij}$ for the block from $E_j$ to $E_i$. For $t\notin\Sigma$ set

$$
a_t=[\mathsf R_t]_{10},\qquad
             \mathfrak E_t=-[\mathsf R_t\mathsf R_{-t}{\mathsf V}\mathsf R_t]_{20}.
$$

 Then $a_0=a,\ \mathfrak E_0=E_{\!c}$. Indeed ${\bar\partial} \mathsf R_0=-\mathsf R_0{\mathsf V}\mathsf R_0$, and its degree $+3$ block is zero because $H{\mathsf V} H=\mathsf R_0^2\mathsf a^*{\mathsf V}\mathsf a^*\mathsf R_0^2=0$. Use $\mathsf a^*{\mathsf V}+{\mathsf V}\mathsf a^*=0$. Thus $[\mathsf R_0{\bar\partial}\mathsf R_0]_{20}=Hc$.

Let $I(t)$ be the right side of [(33.8.8)](#equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term-2) with $a,E_{\!c}$ replaced by $a_t,\mathfrak E_t$. It is holomorphic off $\Sigma$, including at infinity, and $I(0)=j$. For $t\ne0$ one has

<a id="equation-the-logarithmic-exponent-in-finite-tests-putting-a-parameter-into"></a>

$$
\mathfrak E_t=-\frac1{2t}
         [(\mathsf R_t-\mathsf R_{-t}){\mathsf V}\mathsf R_t]_{20}.
\tag{33.8.9}
$$

 This identity will allow averaging two resolvents separately. We first bound $I$ on the real rays $|t|>1$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-a-matrix-with-harmonic-inverse"></a>

### (vi) A matrix with harmonic inverse

The harmonic inverse calculation in [§7.2(vii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse) gives [(7.2.13)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse) and [(7.2.14)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse-2), with $b_t=1+|t|+(|t|-1)^{-1}$ for real $|t|>1$. Smooth boundary data suffice here. Tensoring with an identity is allowed.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays"></a>

### (vii) Both resolvents on the real rays

Take real $|t|>1,\ r=\pm t$. On the first tensor index let $N=W$ or $B^*$. For analytic $X$ and anti-analytic $Z$ on matching arrays define

$$
g=\langle \mathsf R_r{\mathsf V}\mathsf R_t N X,Z\rangle .
$$

 Vectors in a single degree are inserted by zero extension. We have

<a id="equation-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays"></a>

$$
{\left|\int_{\mathbb D} g\,dA\right|}
                   \le C b_t^C\left\|X\right\|_2\left\|Z\right\|_2 .
\tag{33.8.10}
$$

 All $2$-norms here are boundary $L^2$ norms of arrays. Use $\int g\,dA=\int\ell\,\partial(zg)\,dA$, by integration by parts at the two circles of a punctured disk, then letting the inner radius decrease to zero. When the derivative hits a resolvent, the two terms in the differentiated operator are

$$
-\mathsf R_r{\mathsf U}\mathsf R_r{\mathsf V}\mathsf R_t,\qquad
    -\mathsf R_r{\mathsf V}\mathsf R_t{\mathsf U}\mathsf R_t .
$$

 In each, move the two left factors onto $Z$, use ${\left\|N\right\|}\le1$, and apply [(7.2.13)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse) at both ends with Cauchy–Schwarz. We have $\partial{\mathsf V}=0$. The derivative of $Z^*$ contributes a term bounded by

$$
b_t\int_{\mathbb D}\ell\,{\left\|{\bar\partial} Z\right\|}{\left\|{\mathsf V}\mathsf R_t X\right\|}\,dA
                      \le C b_t^C\left\|Z\right\|_2\left\|X\right\|_2
$$

 by Green and [(7.2.13)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse), since $N$ acts on the other index. For $(zX)'$ use Green and [(7.2.13)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse) on $Z$. For $\partial W=-B' B^*$ move $B'$ onto $Z$ and use $\int\ell\left\|B'^* Z\right\|^2dA\le4\left\|Z\right\|_2^2$, applying Green to the anti-analytic functions $B^* Z,Z$ and the product rule. Also $\partial B^*=0$. This proves [(33.8.10)](#equation-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays).

In the first integral defining $I(t)$, move ${\bar\partial}$ from $B^*$ onto $a_t$ by Stokes. The boundary term costs at most $b_t\left\|X\right\|_2\left\|U^\natural\right\|_2$, and ${\bar\partial} a_t= -[\mathsf R_t{\mathsf V}\mathsf R_t]_{10}$ allows [(33.8.10)](#equation-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays). Apply [(33.8.9)](#equation-the-logarithmic-exponent-in-finite-tests-putting-a-parameter-into), [(33.8.10)](#equation-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays) to the other integral. By [§33.8(v)](#subsection-the-logarithmic-exponent-in-finite-tests-putting-a-parameter-into),

<a id="equation-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays-2"></a>

$$
|I(t)|\le C b_t^C\,sj.
\tag{33.8.11}
$$

<a id="subsection-the-logarithmic-exponent-in-finite-tests-deformation-and-resolvent-bounds"></a>

### (viii) Deformation and resolvent bounds

Use the contour from [§7.2(ix)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-deformation-of-the-unit-circle) and the resolvent bounds of [§7.2(x)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-resolvent-bounds-including-the-double-root). In [(7.2.16)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-deformation-of-the-unit-circle) write $I$ for the function denoted by $I_j$ there. Only the location of the spectrum in $\Sigma$ enters, so [(7.2.17)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-resolvent-bounds-including-the-double-root) is uniform in the separation and multiplicity of the eigenvalues. The estimates also hold for transposes by using both adjoint choices.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-an-average-over-the-deformed-arcs"></a>

### (ix) An average over the deformed arcs

For a rectangular matrix $Z$ independent of $\theta$, $2\le q\le4$, and $R$ as in [§7.2(x)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-resolvent-bounds-including-the-double-root),

<a id="equation-the-logarithmic-exponent-in-finite-tests-an-average-over-the-deformed-arcs"></a>

$$
\int_\Omega\left\|R Z\right\|_q^q\,dm
             \le C_\kappa^q\varepsilon^{-(q-1)}\left\|Z\right\|_q^q .
\tag{33.8.12}
$$

 In an eigenbasis of $RZZ^*R^*$ apply scalar Jensen to the spectral resolution of $ZZ^*$ at each vector $R^*e_i/{\left\|R\right\|}$, adding missing mass at zero. This gives

$$
\left\|R Z\right\|_q^q\le \left\|R\right\|^{q-2}{\operatorname{Tr}} R(ZZ^*)^{q/2}R^* .
$$

 Integrate and use [(7.2.17)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-resolvent-bounds-including-the-double-root). The same result holds with $R$ acting on the right, by taking adjoints.

Use $p=2+\log(1+d/j),\ q=2p/(p-1)$ in [(33.6.15)](#equation-singular-value-ratios-pointwise-control-is-enough-in-2). We first bound the integral over the arcs.

<a id="equation-the-logarithmic-exponent-in-finite-tests-an-average-over-the-deformed-arcs-2"></a>

$$
\int_\Omega a_*^2 |I(t)|\,dm
                \le C_\kappa sj L\,\varepsilon^{-1-1/p}.
\tag{33.8.13}
$$

 Indeed in [(33.8.9)](#equation-the-logarithmic-exponent-in-finite-tests-putting-a-parameter-into) assign one weighted resolvent to $X$ and the adjoint of the other to $V^\natural$. Their actions on the second tensor index use transposes under the array convention. The remaining factor $u{\mathsf V}$ has bounded operator norm by Cauchy's estimate and $1/|t|\le C_\kappa$. Apply Schatten Hölder pointwise, and then Cauchy–Schwarz in $\theta$ to the two resulting $S_q$ norms at each $z$. By [(33.8.12)](#equation-the-logarithmic-exponent-in-finite-tests-an-average-over-the-deformed-arcs) each costs at most $C_\kappa\varepsilon^{-1+1/q}$ times its original norm. Now apply the area Hölder estimate in [(33.6.15)](#equation-singular-value-ratios-pointwise-control-is-enough-in-2). For $a_t$ in the first integral there is only one resolvent, and $a_*$ is bounded. This proves [(33.8.13)](#equation-the-logarithmic-exponent-in-finite-tests-an-average-over-the-deformed-arcs-2) since $2-2/q=1+1/p$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-the-exponent-is-a-harmonic-measure"></a>

### (x) The exponent is a harmonic measure

Suppose first that $s>0$, as otherwise [(33.8.8)](#equation-the-logarithmic-exponent-in-finite-tests-cancellation-of-the-large-term-2) is impossible. Apply the logarithmic submean inequality at $v=0$ to $I(t(v))/(sj)$. Its modulus there is $1/s$. On the complement of $\Omega$, [(33.8.11)](#equation-the-logarithmic-exponent-in-finite-tests-both-resolvents-on-the-real-rays-2) and [(7.2.16)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-deformation-of-the-unit-circle) bound the integral of the logarithm above by $C_\kappa$. On $\Omega$ we obtain

$$
\begin{aligned}
 \int_\Omega \log\frac{|I(t)|}{sj}\,dm
  &\le \beta\log\left(\frac1\beta\int_\Omega
                       \frac{a_*^2|I(t)|}{sj}\,dm\right)
                         -2\int_\Omega\log a_*\,dm\\
  &\le C_\kappa+\beta\log(L\varepsilon^{-1-1/p}).
 \end{aligned}
$$

 Zeros cause no difficulty by regularization of the logarithm. Thus

$$
1\le C_\kappa s\,(L\varepsilon^{-1-1/p})^\beta .
$$

 Choose $\varepsilon=c_\kappa/(1+\log L)$ with $c_\kappa$ small enough for the construction. Since $p\ge L$ and $0\le\beta-\gamma\le C_\kappa\varepsilon$, both

$$
\varepsilon^{-\beta/p}\quad\text{and}\quad
                  (L/\varepsilon)^{\beta-\gamma}
$$

 are bounded by constants depending only on $\kappa$. This proves [(33.8.4)](#equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant-2). $\square$

The factor $1+\log L$ arises when the deformed arcs approach the spectrum. The averaged resolvent estimate [(7.2.17)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-resolvent-bounds-including-the-double-root) saves one power of that factor compared with using only pointwise operator norms. The argument does not establish that any such loss is necessary.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-a-disk-multiplier-for-the-second-operator"></a>

### (xi) A disk multiplier for the second operator

We give the two-operator realization directly. Put ${\mathcal E}=\mathbb C^n$ in an orthonormal basis of the original space, $D_S=(I-SS^*)^{1/2}$, and similarly $D_T$. The map

$$
Jx(z)=D_S(I-z S^*)^{-1}x
$$

 is an isometry into $H^2({\mathcal E})$ by telescoping, and $M_z^*J=JS^*$. Choose a unitary block matrix on ${\mathcal E}\oplus{\mathcal E}$ with

$$
\begin{pmatrix}\alpha&\beta\\ \gamma&\tau\end{pmatrix}
                  \binom{D_S x}{D_T S^*x}
                      =\binom{D_S T^*x}{D_T x}.
$$

 The columns have equal squared norms $\left\|x\right\|^2-\left\|S^*T^*x\right\|^2$ by commutation. The resulting isometry of their spans extends to a unitary.

Define

$$
P(z)=\alpha^*+z\gamma^*(I-z\tau^*)^{-1}\beta^* .
$$

 This is contractive on the disk. Apply the adjoint unitary to $(v,z y)$, where $y=(I-z\tau^*)^{-1}\beta^*v$. The output is $(P(z)v,y)$. The rational matrix $P$ extends across the circle by removability of any apparent boundary poles. Iterating the second block equation and using strictness of $S$ in the first gives

$$
D_S T^*x=\alpha D_Sx+
        \sum_{k\ge1}\beta\tau^{k-1}\gamma D_S S^{*k}x .
$$

 Apply this also to $S^{*l}x$ to get $M_P^*J=JT^*$.

For now take $F$ analytic past the closed bidisk, with the given bounds. Thus $A_i(z)=f_i(z,P(z))$ satisfies

$$
M_{A_i}^*J=J f_i(S,T)^*
$$

 by Taylor expansion. The disk functional calculus at $P(z)$ is contractive also for matrix-valued polynomials by the unitary dilation theorem. We use this on the exterior algebra.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-a-scalar-slice-controls-every-degree"></a>

### (xii) A scalar slice controls every degree

Let $\iota_i$ denote contraction by the $i$-th coordinate on the exterior algebra of $\mathbb C^m$, with the standard orthonormal wedge basis. Define

$$
E_l=\bigwedge^l\mathbb C^m\otimes{\mathcal E},\qquad
                {\mathsf a}(z)=\sum_i \iota_i\otimes A_i(z).
$$

 Then $\mathsf a^2=0$ by commutation. For scalar inputs $v_i$ the norm of $\sum v_i\iota_i$ is $|v|$, since a unitary change of basis reduces it to one coordinate. By the matrix disk inequality applied to $F(z,\cdot)$ with this exterior algebra action, ${\left\|{\mathsf a}(z)\right\|}\le1$.

For fixed $z$, let $g(w)$ be a solution for the slice with norm at most $1/\kappa$. Apply the same inequality to

$$
\mathsf b_r=\sum_i \iota_i^*\otimes g_i(rP(z)),
                             \qquad 0<r<1 .
$$

 Take a cluster point ${\mathsf b}$ as $r\uparrow1$. We have ${\mathsf a}{\mathsf b}+{\mathsf b}{\mathsf a}=I,\ {\left\|{\mathsf b}\right\|}\le1/\kappa$. Indeed replace $P(z)$ also in ${\mathsf a}$ by $rP(z)$ before taking limits. Use $\iota_i\iota_l^*+\iota_l^*\iota_i=\delta_{il}I$. The original data extend past the closed bidisk.

Thus $\ker{\mathsf a}={\operatorname{ran}}{\mathsf a}$. On this space ${\mathsf a}{\mathsf b}=I$, so ${\mathsf a}$ has every nonzero singular value at least $\kappa$. The positive operators ${\mathsf a}\mathsf a^*,\mathsf a^*{\mathsf a}$ have complementary orthogonal supports, proving [(33.8.3)](#equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant). No regularity of the choice of $g$ in $z$ was required. Finally $A={\mathsf a}|_{E_1}$ is precisely the row $(A_1,\ldots,A_m)$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-obtaining-an-exact-invariant-space"></a>

### (xiii) Obtaining an exact invariant space

Apply [§33.6(xiii)](#subsection-singular-value-ratios-obtaining-an-exact-invariant-space) to the isometry of [§33.8(xi)](#subsection-the-logarithmic-exponent-in-finite-tests-a-disk-multiplier-for-the-second-operator). Here $r=s_k,\ s=s_j$ with $j\le k$. As there assume $r>0,\ s/r\le1/8$ and write $E_{<r}$ for the singular subspace denoted by $E_0$ there. Use the selection from [§33.8(ii)](#subsection-the-logarithmic-exponent-in-finite-tests-selection-and-integral-bounds-for-graded-arrays). The construction gives the same array $X'$ in a backward invariant space of dimension less than $k$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-keeping-at-least-half-the-independent-vectors"></a>

### (xiv) Keeping at least half the independent vectors

Regard the arrays $X,X'$ as synthesis maps on $\mathbb C^j$ with columns their component functions. Then $X$ is isometric and

$$
\left\|X'-X\right\|_{{\mathrm{HS}}}^2\le j (s/r)^2 .
$$

 The number of singular values of $X'-X$ strictly exceeding $2s/r$ is less than $j/2$, also if $s=0$. Hence some subspace $L_1\subset\mathbb C^j$ of dimension $j'\ge j/2$ satisfies for $v\in L_1$

$$
{\left\|X'v\right\|}\ge(1-2s/r){\left\|v\right\|},\qquad
  {\left\|M_A^*X'v\right\|}\le(s+2s/r){\left\|v\right\|} .
$$

 Use the original subspace bound on $X$ and ${\left\|M_A\right\|}\le1$. Since $r\le1$, the ratio of the second bound to the first is at most $4s/r$.

Apply [Theorem 33.8.2](#theorem-small-vectors-in-a-finite-invariant-space) to $X'L_1$ in $D$, using $\dim D\le d_0<k$. This gives

$$
1\le C_\kappa\frac{s}{r}
                         [L(1+\log L)]^\gamma.
$$

 Here $1+\log(\dim D/j')\le L+\log 2$ with $L=1+\log(k/j)$. This proves [(33.8.1)](#equation-the-logarithmic-exponent-in-finite-tests) after absorbing constants. The case $r=0$ is immediate, and $s/r>1/8$ just needs the constant 8.

Finally for a row on the open bidisk apply the result to $F(\rho z,\rho w)$, $0<\rho<1$. The slice bound is preserved by dilation. With strict $S,T$ the power series at the operators converges absolutely even at $\rho=1$, by the Cauchy coefficient bounds. Pass to the limit by continuity of singular values. For closed bidisk algebra data one can also dilate the two operators and use uniform approximation by polynomials with the bidisk contraction inequality. $\square$

<a id="subsection-the-logarithmic-exponent-in-finite-tests-what-the-exponent-tells-us"></a>

### (xv) What the exponent tells us

For $\eta>\gamma$, [(33.8.2)](#equation-the-logarithmic-exponent-in-finite-tests-2) gives

$$
\frac1n\sum_{j=1}^n
                   \exp(c_{\kappa,\eta}s_j^{-1/\eta})
                        \le C_{\kappa,\eta} .
$$

 Indeed $s_j^{-1/\eta}\le C_{\kappa,\eta}L_j$. Take $c_{\kappa,\eta}$ small enough to majorize the summands by $e^{1/2}(n/j)^{1/2}$. The ratio estimate gives the same bound after replacing $n$ by $k$ and $s_j$ by $s_j/s_k$.

**Sharpness in the larger class.** In [§34.3(i)](operator-ideals-and-matrix-errors.md#subsection-the-critical-schatten-exponent-an-estimate-at-every-initial-segment)–[§34.3(ix)](operator-ideals-and-matrix-errors.md#subsection-the-critical-schatten-exponent-splittings-finite-sections-and-commuting-rows), take the gap there equal to $\kappa$. It constructs polynomial exact complexes satisfying [(33.8.3)](#equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant) and finite Taylor sections of length $N$. The space of vector polynomials of degree below $N$ in the bottom degree is backward shift invariant, with dimension $d=nN$. One has

$$
\log(nN)\le C_\kappa n\log(2n),\qquad
         \min_{x\in D,\ {\left\|x\right\|}=1}{\left\|M_A^* x\right\|}\le C_\kappa n^{-\gamma}.
$$

 The latter follows from the cost of solving one equation modulo $z^N$, by finite singular value duality. Hence no power strictly below $\gamma$ of $1+\log d$ suffices in [(33.8.4)](#equation-the-logarithmic-exponent-in-finite-tests-small-vectors-in-a-finite-invariant-2) at $j=1$. That construction does not show sharpness in [(33.8.1)](#equation-the-logarithmic-exponent-in-finite-tests).

**The scalar problem.** A uniform positive bound on $s_1$ for each fixed row would suffice by bidisk interpolation. By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) it would suffice to handle rows beginning with

$$
h(z,w)=\exp\!\left(-\frac{1+zw}{1-zw}\right)
$$

 after normalization, allowing arbitrarily many remaining entries. We detail both implications in [§33.8(xvi)](#subsection-the-logarithmic-exponent-in-finite-tests-why-the-fixed-first-entry-suffices).

<a id="subsection-the-logarithmic-exponent-in-finite-tests-why-the-fixed-first-entry-suffices"></a>

### (xvi) Why the fixed first entry suffices

Suppose a row $F$ has $s_1\ge c>0$ for every finite test. On any finite subset of the bidisk and any positive kernel $G$ there with both $(1-z_i\bar z_j)G_{ij}$ and $(1-w_i\bar w_j)G_{ij}$ positive, use vectors $v_j$ with Gram entries $G_{ij}=\langle v_j,v_i\rangle$. The maps $S^*v_j=\bar z_j v_j,\ T^*v_j=\bar w_j v_j$ are well-defined commuting contractions by these inequalities. Dilate both by a scalar $\rho\uparrow1$ to apply the hypothesis. This gives positivity of

$$
((F(z_i,w_i)F(z_j,w_j)^*-c^2)G_{ij})_{ij}.
$$

 Finite cone separation and the transfer construction, given in [§33.8(xviii)](#subsection-the-logarithmic-exponent-in-finite-tests-the-finite-interpolation-step-in), produce a contractive column $g$ satisfying $Fg=c$ there. Exhaust a countable dense set and use normal families.

For the fixed entry use $A_k(z,w)=(b_{r_k}(z),b_{r_k}(w))$ with the sign reversed in each factor, so $A_k(0)=(r_k,r_k)$. Put $\sigma=(2-z-w)/(2+z+w)$, choose $1=d_0>d_1>\cdots$ with $d_k/d_{k-1}\to0$, and take $(1-r_k)/(1+r_k)=\sqrt{d_kd_{k-1}}$. Then

$$
Y_k=\frac{\sigma}{\sigma+d_k}
                       -\frac{\sigma}{\sigma+d_{k-1}},\qquad
       \Phi=\sum_k Y_k^2 A_k^{-1}.
$$

 Since ${\operatorname{Re}}(1/Y_k)\ge1$, $\sum |Y_k|^2\le1$ by telescoping, with locally uniform tails. Thus $\Phi$ maps the bidisk holomorphically into itself. By the maximum principle $Y_k\circ A_k\to1$ locally uniformly, hence $\Phi\circ A_k\to{\mathrm{id}}$. Also $h\circ A_k\to0$ by Harnack applied to $-\log|h\circ A_k|$. Solve for $(h,F\circ\Phi)$, compose with $A_k$, and pass to a normal family limit to solve for $F$. $\square$

<a id="subsection-the-logarithmic-exponent-in-finite-tests-the-slice-gap-and-the-exponent-near-one"></a>

### (xvii) The slice gap and the exponent near one

By [§7.2(xxv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-disk-estimate-independent-of-the-row-length) and [§7.2(xxvi)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-the-slice-gap-and-a-bound-near-one) the slice gap is independent of the length. Use [(2.3.26)](duality-and-the-slice-norm.md#equation-moving-slice-measures-a-disk-estimate-independent-of-the) and [(2.3.27)](duality-and-the-slice-norm.md#equation-moving-slice-measures-a-disk-estimate-independent-of-the-2) with Green's and Stokes' identities in the conventions of [(7.2.13)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-matrix-with-harmonic-inverse) and [(33.8.5)](#equation-the-logarithmic-exponent-in-finite-tests-keeping-the-small-array-in-both). Near $\delta=1$, the square root of $\delta^2-4e(1-\delta^2)$ is an admissible $\kappa$, giving $\gamma=O(\sqrt{1-\delta^2})$.

<a id="subsection-the-logarithmic-exponent-in-finite-tests-the-finite-interpolation-step-in"></a>

### (xviii) The finite interpolation step in [§33.8(xvi)](#subsection-the-logarithmic-exponent-in-finite-tests-why-the-fixed-first-entry-suffices)

Put $D^1_{ij}=1-z_i\bar z_j,\ D^2_{ij}=1-w_i\bar w_j$, $F_i=F(z_i,w_i)$ and $H_{ij}=F_i F_j^*-c^2$. Then $H$ belongs to the cone

$$
\{D^1\circ P+D^2\circ Q:P,Q\ge0\}
$$

 where $\circ$ denotes entrywise product. Indeed the cone is closed by diagonal bounds and contains all positive matrices by the Schur product theorem, using the Szegő kernel for the first coordinate. A separating real functional on Hermitian matrices has form $\sum_{ij}G_{ij}H_{ij}$ with $G$ Hermitian. Nonnegativity on the cone gives $G\ge0$ and $D^l\circ G\ge0$ by testing rank one matrices. But [§33.8(xvi)](#subsection-the-logarithmic-exponent-in-finite-tests-why-the-fixed-first-entry-suffices) gives $H\circ G\ge0$, contradicting strict separation after evaluation on the all-ones vector.

Write $P,Q$ as Gram matrices with vectors $p_i,q_i$, using the same order of indices as in [§33.8(xvi)](#subsection-the-logarithmic-exponent-in-finite-tests-why-the-fixed-first-entry-suffices). Put $v_i=(p_i,q_i)$ and $Z(z,w)={\operatorname{diag}}(z I,w I)$. The identity for $H$ gives an isometry on spans

$$
(F_i^*, Z(z_i,w_i)^* v_i)\longmapsto(c,v_i).
$$

 Extend by zero to a contraction with blocks $A,B,C,D$ as in [§7.2(xxvi)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-the-slice-gap-and-a-bound-near-one). Set

$$
x=(I-D^* Z)^{-1} B^*,\qquad
                         g=A^*+C^* Z x .
$$

 The Neumann series applies on ${\mathbb D^2}$. The adjoint sends $(1,Zx)$ to $(g,x)$, so $|g|\le1$. Pairing these vectors against the isometry equations gives $F_i g(z_i,w_i)=c$. This finishes the finite interpolation proof. $\square$

For the converse a bounded solution of $Fg=1$ gives a uniform lower bound $1/{\left\|g\right\|_{\infty}}$ on the finite tests. The realization in [§33.8(xi)](#subsection-the-logarithmic-exponent-in-finite-tests-a-disk-multiplier-for-the-second-operator) and the matrix disk inequality apply to a column as well, by dilation of the functions.

---

[Previous · Cycles and matchings](cycles-and-matchings.md) | [Next · Operator ideals and matrix errors](operator-ideals-and-matrix-errors.md)
