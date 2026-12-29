# Chapter 30. Cyclic and branched covers

[The bidisk corona problem](../README.md) · Volume VI. Finite models, jets and coverings

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/finite-models.html#chapter-cyclic-and-branched-covers) · [PDF](../books/finite-models.pdf#page=153) · [LaTeX](../books/finite-models.tex) · [Bibliography](../references.md)

On $w^d=q(z)$, scalar division modulo the defining equation can be compared with a matrix equation for a cyclic shift. Passing from a matrix solution to a scalar one may require projection onto a commutant. For more general covers, critical points affect the size of that projection and the right sides one can handle.

- [§30.1 Scalar division on cyclic covers](#section-scalar-division-on-cyclic-covers)
- [§30.2 Finite interpolation and cyclic covers](#section-finite-interpolation-and-cyclic-covers)
- [§30.3 Uniform matrix inverses on branched covers](#section-uniform-matrix-inverses-on-branched-covers)
- [§30.4 Two branch values and smooth curves](#section-two-branch-values-and-smooth-curves)
- [§30.5 Critical values and coordinate choices](#section-critical-values-and-coordinate-choices)
- [§30.6 Finite Blaschke covers and averaging in the commutant](#section-finite-blaschke-covers-and-averaging-in-the-commutant)
- [§30.7 The critical factor](#section-the-critical-factor)
- [§30.8 Smooth curves and the cost of two branch values](#section-smooth-curves-and-the-cost-of-two-branch-values)

<a id="section-scalar-division-on-cyclic-covers"></a>

## 30.1. Scalar division on cyclic covers

The target $w^s$ with $0\le s<d$ gives a cost involving $\log(d/(s+1))$. We include the direct argument because it identifies the source of the loss. The estimate with a smaller exponent is proved in [§30.2](#section-finite-interpolation-and-cyclic-covers).

Fix a holomorphic $q:{\mathbb D}\to{\mathbb D}$, an integer $d\ge1$ and a holomorphic row $F=(f_1,\ldots,f_m)$ on ${\mathbb D^2}$ with $0<\delta\le |F|\le1$, using Euclidean norms. We seek a column $G$ bounded and holomorphic *on the bidisk* such that

$$
FG=1\quad\bmod (w^d-q(z)).
$$

 Here the quotient of the difference by $w^d-q(z)$ must be holomorphic. We impose no bound on that quotient. This convention retains multiplicities, including when $q=0$.

<a id="theorem-logarithmic-division-cost-on-a-cyclic-cover"></a>

#### Theorem 30.1.1. Logarithmic division cost on a cyclic cover

 For every integer $0\le s<d$ one can obtain

<a id="equation-scalar-division-on-cyclic-covers"></a>

$$
\boxed{\quad
 \begin{gathered}
             FG=w^s\quad\bmod (w^d-q(z)),\\[-1pt]
             {\left\|G\right\|_{\infty}}\le C(\delta)
                        \left(1+\log\frac{d}{s+1}\right).
 \end{gathered}\quad}
\tag{30.1.1}
$$

 For $s=d-1$ the column can be polynomial in $w$. The constant is independent of $q,d,m$. See [Theorem 30.2.1](#theorem-sublogarithmic-division-on-cyclic-covers) for the improvement to a power of the logarithm with exponent less than one.

<a id="theorem-a-criterion-using-automorphic-translates"></a>

#### Theorem 30.1.2. A criterion using automorphic translates

 For $s=0$ a uniform bound in $d$ holds if no automorphic translates of $q$ converge locally uniformly to zero. Otherwise the existence of such bounds for every row, even allowing dependence on the row, is equivalent to the full bidisk corona theorem.

**The open case.** The singular function of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) belongs to the second class. [§30.1(ix)](#subsection-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal) reduces the unresolved estimate to cancellation of averages on the upper diagonals of bounded analytic matrices.

<a id="subsection-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-variable"></a>

### (i) A bounded polynomial in the second variable

On $\mathbb C^d$ put $S_d(t)e_b=e_{b+1}$ for $0\le b<d-1$ and $S_d(t)e_{d-1}=t e_0$. Write $W=S_d(q(z))$. We use [Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers). It gives an analytic matrix column $Y$ satisfying

<a id="equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second"></a>

$$
A Y=I,\qquad A=F(z,W),\qquad
                 {\left\|Y\right\|_{\infty}}\le K(\delta).
\tag{30.1.2}
$$

 The column maps $\mathbb C^d$ to $\mathbb C^m\otimes\mathbb C^d$. This uses the bidisk $H^2$ estimate of [Theorem 22.1.2](fourier-projections-and-rectangles.md#theorem-logarithmic-dependence-on-the-number-of-distinct-rows-or-columns) with $k=1$ (see [§22.1(xviii)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-projections-that-fail-to-commute)), together with the one-variable lifting in [§30.3(iii)](#subsection-uniform-matrix-inverses-on-branched-covers-a-disk-multiplier-argument).

For $0\le s<d$ define

<a id="equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-2"></a>

$$
V_j(z,w)=\frac{1}{s+1}\sum_{b=0}^s\sum_{a=0}^{d-1}
                            w^{s+a-b}(Y_j(z))_{ab}.
\tag{30.1.3}
$$

 Then

<a id="equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-3"></a>

$$
FV=w^s\quad\bmod (w^d-q(z)),\qquad
               {\left\|V\right\|_{\infty}}\le K(\delta)\sqrt{\frac{d}{s+1}}.
\tag{30.1.4}
$$

 Indeed on $|w|=1$ apply $Y$ to the vector with first $s+1$ entries $w^{s-b}$ and all other entries zero. Apply the row $e(w)=(1,w,\ldots,w^{d-1})$ to each output. The two norms are $\sqrt{s+1}$ and $\sqrt d$, giving [(30.1.4)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-3) by the maximum principle.

For the algebraic identity, $e(w)W\equiv w e(w)$ modulo $w^d-q(z)$, so $e(w)A_j\equiv f_j(z,w)e(w)$. This extends from polynomials by the holomorphic functional calculus, or by local division as in [§30.1(ii)](#subsection-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms). Thus $F V$ equals $e(w)$ applied to the same input and divided by $s+1$, modulo the relation. This gives $w^s$. $\square$

<a id="subsection-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms"></a>

### (ii) The distinction between two quotient norms

For clarity, near any $z_0$ choose $r<1$ so that $|q(z)|<r^d$ on the neighborhood. For holomorphic $h$, the polynomial in $w$

$$
\frac{1}{2\pi i}\int_{|\xi|=r}
          \frac{h(z,\xi)}{\xi^d-q(z)}
             \,\frac{\xi^d-w^d}{\xi-w}\,d\xi
$$

 has degree $<d$. Subtracting it from $h$ on $|w|<r$ gives $w^d-q(z)$ times a holomorphic function by Cauchy's formula. Applied to a polynomial the integral is the usual remainder. Approximation on the contour proves the congruence used in [§30.1(i)](#subsection-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-variable), with all multiplicities. The local quotients agree off the curve and hence agree everywhere.

Let $T_d(F;q)$ be the infimum of the column norms in the unshifted equation in [§30.1](#section-scalar-division-on-cyclic-covers). Define

<a id="equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms"></a>

$$
L(F;q)=\inf\big\{\max({\left\|H\right\|_{\infty}},{\left\|R\right\|_{\infty}}):
  FH+qR=1,\quad H\in({H^\infty(\mathbb D^2)})^m,\ R\in{H^\infty(\mathbb D^2)}\big\}.
\tag{30.1.5}
$$

 An empty infimum is $+\infty$. In [(30.1.5)](#equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms) the remainder $R$ is required to be bounded. Both norms enter the infimum.

**Comparison.** For a fixed $F,q$,

<a id="equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms-2"></a>

$$
\begin{aligned}
   L(F;q)&\le 2\left(1+\liminf_{d\to\infty} T_d(F;q)\right),\\
   \sup_{d\ge1}T_d(F;q)&\le (1+K(\delta))L(F;q).
 \end{aligned}
\tag{30.1.6}
$$

 In particular, a bound on an arbitrary unbounded subsequence of degrees is enough. This comparison uses the scalar right side $w^{d-1}$ in [(30.1.4)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-3).

<a id="subsection-scalar-division-on-cyclic-covers-converting-a-solution-in-either-direction"></a>

### (iii) Converting a solution in either direction

Suppose the lower limit in [(30.1.6)](#equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms-2) is finite, and choose $d_\nu\to\infty$ with corresponding columns $G_\nu$ whose norms converge to that lower limit. Write

$$
1-FG_\nu=(q-w^{d_\nu})R_\nu .
$$

 For fixed $z$, applying the maximum principle in $w$ on circles tending to the boundary gives

<a id="equation-scalar-division-on-cyclic-covers-converting-a-solution-in-either-direction"></a>

$$
\sup_{w\in{\mathbb D}}|R_\nu(z,w)|
                      \le\frac{1+{\left\|G_\nu\right\|_{\infty}}}{1-|q(z)|}.
\tag{30.1.7}
$$

 Hence both sequences are locally bounded. Take simultaneous locally uniform limits along a subsequence. Then $1-FH=qR$. Where $|q|\le1/2$, [(30.1.7)](#equation-scalar-division-on-cyclic-covers-converting-a-solution-in-either-direction) bounds $R$ by $2(1+\lim_\nu{\left\|G_\nu\right\|_{\infty}})$. Where $|q|>1/2$, division in the limiting identity gives the same bound. This proves the first inequality.

Conversely let $H,R$ be as in [(30.1.5)](#equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms). Take $V$ from [(30.1.4)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-3) for $s=d-1$. Then $F(w V)\equiv w^d\equiv q$ and

$$
G=H+R\,w V,\qquad
                     {\left\|G\right\|_{\infty}}\le {\left\|H\right\|_{\infty}}+K(\delta){\left\|R\right\|_{\infty}}
$$

 solves the desired congruence. This proves [(30.1.6)](#equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms-2). $\square$

**An operator consequence.** Each ambient column $G$ gives a commuting analytic column $G(z,W)$ with $A G(z,W)=I$, by the congruence, and with no increase in norm. For this last assertion $W^*$ is the restriction of $M_w^*$ to a coinvariant subspace, using the isometry

$$
e_b\longmapsto\frac{\sqrt{1-|q(z)|^2}\, w^b}
                                {1-\overline{q(z)}\,w^d}.
$$

 The functions are orthonormal by their disjoint power classes, and the backward shift acts by $W^*$. This gives the assertion for analytic multipliers by compression, first for polynomials and then by radial limits.

<a id="subsection-scalar-division-on-cyclic-covers-only-the-scales-between-the-shift-and-the-degree"></a>

### (iv) Only the scales between the shift and the degree

The following calculation uses the telescoping idea of [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm). For every $n\ge1$ use [(30.1.4)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-3) with $q=0$, degree $5n-1$, and shift $n-1$. This yields

<a id="equation-scalar-division-on-cyclic-covers-only-the-scales-between-the-shift"></a>

$$
F V_n=w^{n-1} E_n,\qquad E_n=1-w^{4n}U_n,\qquad
         {\left\|V_n\right\|_{\infty}}+{\left\|U_n\right\|_{\infty}}\le C(\delta).
\tag{30.1.8}
$$

 Indeed division by a power of $w$ preserves the norm when the quotient is holomorphic, by the maximum principle. Apply this to both $E_n$ and $U_n$. Now

<a id="equation-scalar-division-on-cyclic-covers-only-the-scales-between-the-shift-2"></a>

$$
\begin{aligned}
     D_n&=w^{2n+1}U_n V_{2n}-w^{7n+1}U_{2n} V_n ,\\
     F D_n&=(1-E_n)E_{2n}-(1-E_{2n})E_n=E_{2n}-E_n .
 \end{aligned}
\tag{30.1.9}
$$

 In particular ${\left\|D_n\right\|_{\infty}}\le C(\delta)$.

Start at $n=s+1$ and take the first $N=2^k n$ with $4N\ge d$. Then

$$
B= V_n+w^s\sum_{j=0}^{k-1} D_{2^j n}
                        \quad\text{satisfies}\quad FB=w^s E_N.
$$

 Return to the given $q,d$ and use the column $V$ in [(30.1.4)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-3) for shift $d-1$. The desired answer is

$$
B+w^{s+4N-d+1}U_N V .
$$

 Its product with $F$ is congruent to $w^s E_N+w^{s+4N}U_N=w^s$. The exponent is nonnegative and $1+k\le C(1+\log(d/(s+1)))$. This proves [(30.1.1)](#equation-scalar-division-on-cyclic-covers), including $s=0$. $\square$

<a id="subsection-scalar-division-on-cyclic-covers-when-the-unshifted-bound-is-uniform"></a>

### (v) When the unshifted bound is uniform

Write ${\mathcal D}(a,r)=\{z:|(z-a)/(1-\bar a z)|<r\}$ and set

$$
\gamma(q)=\inf_{a\in{\mathbb D}}\
                         \sup_{{\mathcal D}(a,1/2)}|q| .
$$

 This number vanishes precisely when some automorphisms $\phi_k$ have $q\circ\phi_k\to0$ locally uniformly. Indeed move zero to a sequence of near-minimizers, use normal families, and apply the identity theorem on the half-disk. The converse follows from compact convergence.

Suppose $\gamma(q)\ge\gamma>0$. For each $0<r<1$ there is a number $b=b(\gamma,r)>0$ such that every component of $\{|q|<b\}$ lies in ${\mathcal D}(a,r)$ about any of its points $a$. Otherwise translate such points to zero for a sequence with $b\downarrow0$ and take a locally uniform limit of the translated functions. The limit has maximum modulus at least $\gamma$ on the closed half-disk. Yet it has a zero on each centered circle of radius between $r/3$ and $2r/3$, by connectedness and compactness. This is impossible.

By the disk corona theorem, at $z=a$ choose a column $B_a(w)$ of norm at most $C_1(\delta)$ with $F(a,w)B_a(w)=1$, using the bound independent of row length in Treil and Wick, Theorem 0.1 [[46]](../references.md#ref-treil-wick). In ${\mathcal D}(a,r)$ we have

$$
\sup_w |F(z,w)-F(a,w)|\le 2r
$$

 by the scalar Schwarz lemma applied to pairings. Take $r<1/(4C_1)$. On each component above we may use $B=B_a/(F B_a)$, of norm at most $2C_1$. It satisfies $FB=1$ on the entire sublevel set times ${\mathbb D}$.

<a id="subsection-scalar-division-on-cyclic-covers-extending-in-one-variable"></a>

### (vi) Extending in one variable

We recall the disk estimates used here. [§30.3(vi)](#subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function)–[§30.3(viii)](#subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation) give a smooth cutoff $0\le\theta\le1$, equal to one on $|q|<b/4$ and supported in $|q|\le b/2$. For $\sigma=|\nabla\theta|$,

$$
\sup_{z\in{\mathbb D}}(1-|z|)\sigma(z)+
          \sup_I\frac{1}{|I|}\int_{Q_I}\sigma\,dA\le C(b),
$$

 where $Q_I$ is the Carleson square over the arc $I$ of normalized length $|I|$. Use the partition there for $q$ with oscillation less than $b/8$, summing the labels that meet $|q|<b/4$.

Solve in $z$

$$
\partial_{\bar z}U(z,w)=
                     \frac{B(z,w)\,\partial_{\bar z}\theta(z)}{q(z)}
$$

 with right side zero away from the transition. It is bounded by $8 C_1\sigma/b$. The integral in [§30.3(viii)](#subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation) gives ${\left\|U\right\|_{\infty}}\le C(\delta,b)$. Its kernel is independent of $w$. Absolute domination for each $z$ and Morera's theorem give holomorphic dependence on $w$. Hence

$$
H=\theta B-qU,\qquad R=(1-\theta)/q+F U
$$

 are bounded, with the evident zero extensions of the cutoff terms. They satisfy $FH+qR=1$. Both are holomorphic, as follows by applying $\partial_{\bar z}$ distributionally, using $FB=1$ on the transition. Equivalently take the analytic representatives of the bounded distributional solutions.

This proves $L(F;q)\le C(\delta,\gamma)$ and hence $\sup_d T_d(F;q)\le C(\delta,\gamma)$ by [(30.1.6)](#equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms-2). It includes any nonzero constant $q$. For $q(z)=z^N$ the number $\gamma(q)$ is positive for fixed $N$, but it is at most $2^{-N}$.

<a id="subsection-scalar-division-on-cyclic-covers-when-a-single-map-tests-the-full-theorem"></a>

### (vii) When a single map tests the full theorem

Suppose $\gamma(q)=0$. There exist a disk self-map $P$ and automorphisms $\phi_k$ with

<a id="equation-scalar-division-on-cyclic-covers-when-a-single-map-tests-the"></a>

$$
q\circ\phi_k\longrightarrow0,\qquad
          P\circ\phi_k\longrightarrow\operatorname{id}
\tag{30.1.10}
$$

 locally uniformly. We use the rescaling lemma in the proof of [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate). Here we give the one-coordinate argument, as in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

If $q\equiv0$, use the identity maps. Otherwise choose $\phi_k$ as in [§30.1(v)](#subsection-scalar-division-on-cyclic-covers-when-the-unshifted-bound-is-uniform). The points $a_k=\phi_k(0)$ escape compact sets, since an interior limit would give a limiting automorphism and force $q\equiv0$. Pass to a subsequence with $a_k\to\xi\in{\mathbb T}$. Put $v(z)=(1-\bar\xi z)/(1+\bar\xi z)$, $r_k=|v(a_k)|$, and thin so $r_k\downarrow0$ with $r_{k+1}/r_k\to0$, $r_1<1$. Set $b_0=1,\ b_k=\sqrt{r_k r_{k+1}}$ and

$$
X_k=\frac v{v+b_k}-\frac v{v+b_{k-1}},\qquad
              P(z)=\sum_{k\ge1} X_k(z)^2\phi_k^{-1}(z).
$$

 Expanding

$$
X_k^{-1}=\frac{v+b_k+b_{k-1}+b_k b_{k-1}/v}
                              {b_{k-1}-b_k}
$$

 gives ${\operatorname{Re}}(1/X_k)\ge1$. Thus $\sum |X_k|^2\le\sum{\operatorname{Re}} X_k\le1$ by telescoping, and the tails tend to zero on compact sets. Also $X_k(a_k)\to1$ by the ratios defining $b_k$. Normal families give $X_k\circ\phi_k\to1$, and the square sum bounds all the other terms by $1-|X_k\circ\phi_k|^2$. This proves [(30.1.10)](#equation-scalar-division-on-cyclic-covers-when-a-single-map-tests-the) and ensures that $P$ maps into the open disk.

<a id="subsection-scalar-division-on-cyclic-covers-a-fixed-singular-function-is-enough"></a>

### (viii) A fixed singular function is enough

For a given row $F$ define the row of the same length

$$
{\mathcal F}(z,w)=F(P(z),w).
$$

 If $T_d({\mathcal F};q)$ stays bounded along an unbounded sequence, then [(30.1.6)](#equation-scalar-division-on-cyclic-covers-the-distinction-between-two-quotient-norms-2) gives

$$
{\mathcal F}(z,w)H(z,w)+q(z)R(z,w)=1
$$

 with bounded holomorphic coefficients. Substitute $z=\phi_k(u)$. By [(30.1.10)](#equation-scalar-division-on-cyclic-covers-when-a-single-map-tests-the) and a normal limit of $H(\phi_k(u),w)$ this yields $F(u,w)G(u,w)=1$ on the bidisk, with $G$ bounded.

Conversely any bounded analytic solution for $F$ composed with $P$ solves all these congruences. Consequently for this fixed $q$, requiring $\liminf_{d\to\infty}T_d({\mathcal F};q)<\infty$ for the encoded rows is equivalent to the full corona assertion. This proves [Theorem 30.1.2](#theorem-a-criterion-using-automorphic-translates). $\square$

**The singular function in the reduction.** Take

$$
S(z)=\exp\!\left(-\frac{1+z}{1-z}\right).
$$

 For $\phi_a(u)=(a+u)/(1+au)$, $0<a<1$, one has

$$
S(\phi_a(u))=\exp\!\left(-\frac{1+a}{1-a}
                                         \frac{1+u}{1-u}\right).
$$

 Hence $\gamma(S)=0$. For every $d$ the curve $w^d=S(z)$ consists of $d$ disjoint graphs given by the $d$-th roots of unity times $\exp(-(1+z)/(d(1-z)))$. Each graph separately has a disk corona bound. What matters in [Theorem 30.1.2](#theorem-a-criterion-using-automorphic-translates) is one bounded column on the ambient bidisk giving the prescribed identity on all the graphs at once.

<a id="subsection-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal"></a>

### (ix) One average on each upper diagonal

Keep $q,P,\phi_k,{\mathcal F}$ as in [§30.1(vii)](#subsection-scalar-division-on-cyclic-covers-when-a-single-map-tests-the-full-theorem)–[§30.1(viii)](#subsection-scalar-division-on-cyclic-covers-a-fixed-singular-function-is-enough). Let $d_k\to\infty$ be any sequence of positive integers. Use [(30.1.2)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second) for ${\mathcal F}$ in degree $d_k$, with a common bound $M$ on the columns $Y^{(k)}$. For $h\ge1$ put

$$
c_{-h}^{(k)}(u)=\frac1{d_k}
        \sum_{a=0}^{d_k-1-h}
       \left((Y_j^{(k)}(\phi_k(u)))_{a,a+h}\right)_{j=1}^m .
$$

 Each is a vector, with an empty sum interpreted as zero. Fix any sequence of distinct points $u_l\in{\mathbb D}$ with a limit point in ${\mathbb D}$.

<a id="theorem-one-average-on-each-upper-diagonal"></a>

#### Theorem 30.1.3.

 The original row $F$ has a bounded analytic right inverse if and only if the matrix columns above can be chosen so that

<a id="equation-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal"></a>

$$
c_{-h}^{(k)}(u_l)\longrightarrow0
                         \qquad\text{for each }h,l\ge1.
\tag{30.1.11}
$$

 The infimum of possible common bounds $M$ equals the infimum norm of the scalar column. Individual upper entries need not vanish in this test.

**Necessity.** A scalar solution $G$ gives the column $G(P(z),W(z))$ by [§30.1(iii)](#subsection-scalar-division-on-cyclic-covers-converting-a-solution-in-either-direction). For fixed $u$, replacing $S_{d_k}(q(\phi_k(u)))$ by $J_{d_k}=S_{d_k}(0)$ costs at most $2{\left\|G\right\|_{\infty}}\,|q(\phi_k(u))|$ in operator norm, by Schwarz in the parameter $t$ of $S_{d_k}(t)$. At $J_{d_k}$ the column is lower triangular entrywise. This proves [(30.1.11)](#equation-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal), by [(30.1.10)](#equation-scalar-division-on-cyclic-covers-when-a-single-map-tests-the).

<a id="subsection-scalar-division-on-cyclic-covers-keeping-the-identity-in-the-average"></a>

### (x) Keeping the identity in the average

Write $d=d_k$, $Y=Y^{(k)}(\phi_k(u))$ and $Y_{ab}=((Y_j)_{ab})_{j=1}^m$. For $\zeta\in{\mathbb T}$ form

$$
B_k(u,\zeta)=\frac1d\sum_{a,b<d}
                                      \zeta^{a-b}Y_{ab}.
$$

 Indices start at zero. The same argument as in [(30.1.3)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second-2) gives $|B_k|\le M$. Its negative Fourier coefficients are those of [(30.1.11)](#equation-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal). All coefficients are holomorphic functions of $u$. Pass to a subsequence on which each converges locally uniformly. The negative limits vanish by [(30.1.11)](#equation-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal) and the identity theorem.

The nonnegative limits $b_n(u)$ therefore define $G(u,w)=\sum_{n\ge0} b_n(u)w^n$ of norm at most $M$. Indeed take the limit of the Poisson extensions of $B_k$ in the second variable. Local uniform convergence follows by geometric domination.

For fixed $u$ let $R=F(u,J_d)$. We have $\|RY-I\|=o(1)$. To see this, the exact row in [(30.1.2)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second) after substitution is $F(P(\phi_k(u)),S_d(q(\phi_k(u))))$. As in [§30.1(ix)](#subsection-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal), the change of the second argument costs at most $2|q(\phi_k(u))|$. The remaining change costs at most twice the pseudohyperbolic distance from $P(\phi_k(u))$ to $u$, by Schwarz and contractivity. Both tend to zero by [(30.1.10)](#equation-scalar-division-on-cyclic-covers-when-a-single-map-tests-the).

It remains to compare coefficients of $F(u,\cdot)B_k(u,\cdot)$ with the matrix equation. This is where the order of averaging matters.

<a id="subsection-scalar-division-on-cyclic-covers-only-finitely-many-columns-are-lost"></a>

### (xi) Only finitely many columns are lost

Fix $n\ge0$, and expand $F(u,w)=\sum_{r\ge0} f_r w^r$, with $f_r=0$ for $r<0$. Take $d>n$. The coefficient at $n$ of the product on the circle is

<a id="equation-scalar-division-on-cyclic-covers-only-finitely-many-columns-are-lost"></a>

$$
\frac1d\sum_{b=0}^{d-1}\sum_{a=0}^{d-1}
                                      f_{n+b-a}Y_{ab}.
\tag{30.1.12}
$$

 For $b<d-n$ the inner sum is exactly $(RY)_{b+n,b}$. For every other $b$ it has modulus at most $M$, since

$$
\sum_{r\ge0}|f_r|^2\le1,\qquad \sum_{a<d}|Y_{ab}|^2\le M^2 .
$$

 Thus the error in [(30.1.12)](#equation-scalar-division-on-cyclic-covers-only-finitely-many-columns-are-lost) from the desired coefficient $\mathbf1_{\{n=0\}}$ is at most

$$
\|RY-I\|+\frac{n M}{d}.
$$

 This tends to zero. The coefficient [(30.1.12)](#equation-scalar-division-on-cyclic-covers-only-finitely-many-columns-are-lost) converges to the coefficient of $FG$. In fact the contribution from $r>L$ is bounded uniformly by $M(\sum_{r>L}|f_r|^2)^{1/2}$ by Parseval for $B_k$, and convergence for the other terms has already been proved. Consequently $FG=1$. $\square$

**A finite version for lower triangular matrices.** If $F(u,J_d)Y=I$ exactly with an analytic lower triangular column of norm $M$, use only the first $p$ input columns in $B_k$ and divide by $p$, for $1\le p\le d$. The sum then has no negative powers and norm at most $M\sqrt{d/p}$. The calculation in [(30.1.12)](#equation-scalar-division-on-cyclic-covers-only-finitely-many-columns-are-lost) gives the identity modulo $w^{d-p+1}$ exactly. Taking $p=\lceil d/2\rceil$ retains at least half the coefficients with norm at most $\sqrt2 M$.

<a id="subsection-scalar-division-on-cyclic-covers-a-fixed-finite-set-of-sampling-points"></a>

### (xii) A fixed finite set of sampling points

For any fixed $u_1,\ldots,u_N$ from [§30.1(ix)](#subsection-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal), one can obtain [(30.1.11)](#equation-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal) there for *all* $h$ with a bound independent of $k$. The dependence on the finite set is the issue.

Indeed, take $Y$ in [(30.1.2)](#equation-scalar-division-on-cyclic-covers-a-bounded-polynomial-in-the-second) for ${\mathcal F}$, with $d=d_k$, and write $z_l=\phi_k(u_l)$. At $z_l$ the disk theorem in $w$ gives a right inverse of ${\mathcal F}(z_l,w)$ bounded by $C_1(\delta)$. Evaluate it at $W(z_l)$, obtaining a matrix column $D_l$ with $A(z_l)D_l=I$ and the same bound. As in the necessity proof, its upper diagonal averages have norms at most $2C_1(\delta)|q(z_l)|$.

Let $p_l$ be the Lagrange polynomials for the fixed nodes $u_1,\ldots,u_N$, so that $p_l(u_i)=\mathbf1_{\{l=i\}}$. Set

$$
\widetilde Y=Y+(I-YA)
          \sum_{l=1}^N p_l(\phi_k^{-1}(z))(D_l-Y(z_l)).
$$

 Then $A\widetilde Y=I$ and $\widetilde Y(z_l)=D_l$. Its norm is at most

$$
K+(1+K)(C_1+K)
                    \sup_{u\in{\mathbb D}}\sum_{l=1}^N |p_l(u)|.
$$

 This proves the assertion. If $u_l$ converge inside the disk, even arbitrary scalar interpolation on the initial sets cannot have uniform cost, by the Schwarz lemma on nearby pairs. Here the matrix values can be chosen and only their averages must tend to zero. That extra freedom is still unused in this interpolation estimate.

<a id="open-problem-simultaneous-control-on-a-fixed-sequence-of-cyclic-covers"></a>

#### Open problem 30.1.4. Simultaneous control on a fixed sequence of cyclic covers

 For the single map $q=S$, can [(30.1.11)](#equation-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal) hold simultaneously on the whole sequence with a common bound? By [Theorem 30.1.3](#theorem-one-average-on-each-upper-diagonal) an affirmative answer for every $F$ would prove the full bidisk theorem. None of the estimates above supplies it.

<a id="section-finite-interpolation-and-cyclic-covers"></a>

## 30.2. Finite interpolation and cyclic covers

Finite interpolation on the cyclic cover reduces the power of the logarithm. The estimate is uniform in the allowed disk map. When $s$ is fixed and $d$ grows, the displayed bound still depends on the degree.

Suppose $F$ is a bounded holomorphic row of finite length with $0<\delta\le |F|\le1$ on ${\mathbb D^2}$. Use Euclidean norms. Let $q:{\mathbb D}\to{\mathbb D}$ be holomorphic and let $d\ge1$ be an integer. The relation on the cover is $w^d=q(z)$, with multiplicities.

<a id="theorem-sublogarithmic-division-on-cyclic-covers"></a>

#### Theorem 30.2.1. Sublogarithmic division on cyclic covers

 For every integer $0\le s<d$ there is a bounded holomorphic column $G$ on the bidisk such that

<a id="equation-finite-interpolation-and-cyclic-covers"></a>

$$
\boxed{\quad
    FG\equiv w^s\pmod{w^d-q(z)},\qquad
     {\left\|G\right\|_{\infty}}\le C_\delta\left(1+\log\frac{d}{s+1}\right)^{\alpha_\delta}
         \quad}
\tag{30.2.1}
$$

 for an exponent $0<\alpha_\delta<1$. The quotient of the difference by the defining equation is holomorphic. Its norm is unrestricted.

<a id="theorem-matrix-inverses-commuting-at-prescribed-points"></a>

#### Theorem 30.2.2. Matrix inverses commuting at prescribed points

 Let $W(z)={S_d}(q(z))$ be the cyclic shift in [§30.2(i)](#subsection-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power). One can choose an analytic matrix right inverse for $F(z,W(z))$ which commutes with $W$ at any $N\ge1$ prescribed parameter values, allowing repetitions for derivatives. The column norm is bounded by

<a id="equation-finite-interpolation-and-cyclic-covers-2"></a>

$$
C_\delta(1+\log(1+N))^{\alpha_\delta}.
\tag{30.2.2}
$$

 The estimate is independent of the location and spacing of the points. With a separation hypothesis between groups, one can use the largest group size instead of the total, even for infinitely many groups. All constants are independent of the row length.

For the singular map in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) we obtain simultaneous sampling on every sufficiently late copy of a fixed finite list. The bound still grows with the length of that list. [§30.2(x)](#subsection-finite-interpolation-and-cyclic-covers-what-would-remove-the-loss) specifies the remaining uniformity question.

<a id="subsection-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power"></a>

### (i) A polynomial lifting a high power

On $\mathbb C^d$ with basis $e_0,\ldots,e_{d-1}$ write

$$
{S_d}(t)e_b=e_{b+1}\ (b<d-1),\qquad
           {S_d}(t)e_{d-1}=t e_0 .
$$

 Write $A(z)=F(z,W(z))$, acting from $(\mathbb C^d)^m$ to $\mathbb C^d$. We use [Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers). It supplies an analytic column $Y^0$ of $d$-square matrices with

<a id="equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power"></a>

$$
AY^0=I,\qquad {\left\|Y^0\right\|_{\infty}}\le K_\delta .
\tag{30.2.3}
$$

 Its bidisk Hardy space input follows independently from [(22.1.11)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) with $k=1$. In particular [(30.2.3)](#equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power) uses no commutation assertion for projections onto subspaces of the pointwise kernel.

At fixed $z$, evaluation of analytic functions in $w$ at $W$ is completely contractive. Indeed, with $t=q(z)$, the isometry

$$
e_b\longmapsto
         \frac{\sqrt{1-|t|^2}\,w^b}{1-\bar t w^d},\qquad 0\le b<d,
$$

 identifies $W^*$ with the restriction of the backward shift to its range. Use compression, first for polynomials and then by radial limits. Holomorphic dependence follows by the Cauchy formula on circles enclosing the spectrum locally in $z$.

For $0\le s<d$ put

$$
V=\frac1{s+1}\sum_{b=0}^s\sum_{a=0}^{d-1}
                            w^{s+a-b}Y^0_{ab}(z).
$$

 The entries here are vectors of length $m$. On the circle in $w$ the input to $Y^0$ has norm $\sqrt{s+1}$ and the output evaluation row has norm $\sqrt d$. Since $(1,w,\ldots,w^{d-1})W\equiv w(1,w,\ldots,w^{d-1})$,

<a id="equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power-2"></a>

$$
FV\equiv w^s,\qquad
             {\left\|V\right\|_{\infty}}\le K_\delta\sqrt{d/(s+1)} .
\tag{30.2.4}
$$

 For analytic entries the congruence follows by the same Cauchy formula, or by local division with remainder by the monic polynomial in $w$. Thus it includes repeated roots.

<a id="subsection-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales"></a>

### (ii) How to combine the scales

Here is the unweighted version of the estimate in [§8.5(i)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum). For a bounded analytic row $R$ write $h\prec L$ when $h=RU$ with $U$ analytic and ${\left\|U\right\|_{\infty}}\le L$. Suppose $a_0,\ldots,a_l$ are analytic with

<a id="equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales"></a>

$$
{\left\|a_j\right\|_{\infty}}\le K,\qquad a_{j+1}-a_j\prec K,\qquad
                     a_i(1-a_j)\prec K\quad(i\le j),
\tag{30.2.5}
$$

 where $K\ge1$. Then

<a id="equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales-2"></a>

$$
a_l-a_0\prec 32K l^\alpha,\qquad
             \alpha=\log_2\sqrt{4-1/(4K^2)}<1 .
\tag{30.2.6}
$$

 The length-zero case is understood directly.

Fix any probability measure with compact support in the open bidisk. On the $L^2$ closure of the bounded analytic functions let $M$ denote multiplication and put $\eta={\left\|M_R^*h\right\|}$ for any $h$ in this space. If $b\prec K$ then ${\left\|M_b^*h\right\|}\le K\eta$. For $r<j<s$ set

$$
x=M_{a_j-a_r}^*h,\qquad y=M_{a_s-a_j}^*h,\qquad P=M_{a_j}^* .
$$

 Products in [(30.2.5)](#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales) give ${\left\|(I-P)x\right\|},{\left\|Py\right\|}\le2K\eta$, hence

$$
{\left\|x\right\|}\le K{\left\|x-y\right\|}+4K\eta .
$$

 If ${\left\|x\right\|},{\left\|y\right\|}\le L$ with $L\ge16K\eta$, we have ${\left\|x+y\right\|}\le 2^\alpha L$. Indeed for ${\left\|x\right\|}\le3L/4$ use the triangle inequality. Otherwise ${\left\|x-y\right\|}\ge L/(2K)$ and the parallelogram identity gives the result.

Bisect any interval of length at most $2^p$ into lengths at most $2^{p-1}$ when needed. Induction from the adjacent bounds with $L=16K\eta$ gives

$$
{\left\|M_{a_l-a_0}^*h\right\|}\le32K l^\alpha\eta .
$$

 If $\eta=0$, use the adjacent bounds alone.

<a id="subsection-finite-interpolation-and-cyclic-covers-returning-to-one-bounded-column"></a>

### (iii) Returning to one bounded column

Write $a=a_l-a_0$ and $L=32K l^\alpha$. By Hilbert space duality applied to the last inequality, $R u=a$ has a solution of norm at most $L$ in each of the $L^2$ closures. Indeed the functional pairing $h$ with $a$ on the range of $M_R^*$ has norm at most $L$, by testing the multiplier adjoint against 1.

On a compact set in the domain, take majorants of $|U|^2+T|RU-a|^2$ for bounded analytic $U$, with $T>0$. Their set is convex, and for any probability on the compact set their integrals have infimum at most $L^2$ by approximation. Thus some majorant lies strictly below $(L+\varepsilon)^2$. Otherwise separation gives a nonzero positive functional, positive by upward closure, contradicting the integral estimate after normalization. Exhaust the domain, let $T\to\infty$ and $\varepsilon\to0$, and take a normal limit. This proves [(30.2.6)](#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales-2).

**The ordered products.** Apply [(30.2.4)](#equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power-2) with $q=0$, degree $5n-1$, and shift $n-1$ to get

$$
F V_n=w^{n-1}E_n,\qquad E_n=1-w^{4n}U_n,\qquad
            {\left\|V_n\right\|_{\infty}}+{\left\|U_n\right\|_{\infty}}+{\left\|E_n\right\|_{\infty}}\le C_\delta .
$$

 Division by a power, when holomorphic, preserves the norm. For $n\le N$ and for the adjacent reverse order we have

$$
E_n(1-E_N)=F w^{4N-n+1} U_N V_n,\qquad
 E_{2n}(1-E_n)=F w^{2n+1} U_n V_{2n}.
$$

 Subtract the two orders at adjacent indices to lift their difference. Thus [(30.2.5)](#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales) holds on every list $n,2n,\ldots,2^j n$.

Start with $n=s+1$, end at the first $N=2^j n$ with $4N\ge d$ and use [(30.2.6)](#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales-2) to get $F L_0=E_N-E_n$ with ${\left\|L_0\right\|_{\infty}}\le C_\delta j^\alpha$. Take $V$ in [(30.2.4)](#equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power-2) for the original $q,d$ and shift $d-1$. The required column in [(30.2.1)](#equation-finite-interpolation-and-cyclic-covers) is

$$
V_n+w^s L_0+w^{s+4N-d+1}U_N V .
$$

 Indeed its product with $F$ is congruent to $w^s E_N+w^{s+4N}U_N=w^s$. This proves [Theorem 30.2.1](#theorem-sublogarithmic-division-on-cyclic-covers). $\square$

<a id="subsection-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function"></a>

### (iv) Imposing commutation modulo a disk function

Let $B$ be a finite Blaschke product of degree $N\ge1$ in $z$. By [Theorem 33.1.2](size-and-rank-in-finite-tests.md#theorem-a-generator-of-arbitrary-finite-degree) there is a bounded analytic column $(R,G)^t$ on the bidisk with

<a id="equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function"></a>

$$
BR+FG=1,\qquad
    {\left\|R\right\|_{\infty}}+{\left\|G\right\|_{\infty}}\le C_\delta(1+\log(1+N))^{\alpha_\delta}
                        =:L_N .
\tag{30.2.7}
$$

 Here only the case where $F$ already has a lower bound is needed. For clarity [§30.2(v)](#subsection-finite-interpolation-and-cyclic-covers-a-layer-estimate-independent-of-the-row-length) and [§30.2(vi)](#subsection-finite-interpolation-and-cyclic-covers-uniform-corrections-at-each-layer) review the argument and the independence from the row length. Increase the exponent in [(30.2.1)](#equation-finite-interpolation-and-cyclic-covers) or [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function) to the larger of the two if necessary. It remains below one.

Use the analytic column from [(30.2.3)](#equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power) to set

$$
Y=G(z,W(z))+B(z)Y^0(z) R(z,W(z)).
$$

 Then $AY=I$ by [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function). Complete contractivity gives ${\left\|Y\right\|_{\infty}}\le(1+K_\delta)L_N$. Each entry satisfies

<a id="equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function-2"></a>

$$
[Y_j,W]=B(z)[Y^0_j R(z,W),W].
\tag{30.2.8}
$$

 The quotient on the right is bounded by $2K_\delta L_N$. This says exactly that if $a$ occurs with multiplicity $p$ among the chosen zeros then the commutator and its derivatives through order $p-1$ vanish at $a$. The statement concerns derivatives of the whole commutator, including the varying $W$.

**Upper diagonals.** At any zero $a$ of $B$, the column there is $G(a,W(a))$. The analytic function $t\mapsto G(a,{S_d}(t))$ has norm at most $L_N$ on the disk, and at $t=0$ is lower triangular componentwise. Schwarz's lemma applied after subtracting its value at zero, tested against unit vectors, gives

<a id="equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function-3"></a>

$$
{\left\|G(a,W(a))-G(a,{S_d}(0))\right\|}\le2L_N |q(a)| .
\tag{30.2.9}
$$

 In particular every strictly upper entry, as an $m$-vector, and each normalized sum along an upper diagonal has this bound.

<a id="subsection-finite-interpolation-and-cyclic-covers-a-layer-estimate-independent-of-the-row-length"></a>

### (v) A layer estimate independent of the row length

Use $d_z=1-|z|$, normalized arc length and planar area. A density $\sigma$ has size

$$
\sup_z d_z\sigma(z)+\sup_I |I|^{-1}\int_{Q_I}\sigma\,dA ,
$$

 where $Q_I$ has angular interval $I$ and depth $|I|$. We use the disk integral estimate from [§33.1(ii)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer) as in [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function). For data dominated in norm by $\sigma(z)$ and holomorphic in $w$, the equation ${\partial_{\bar z}} u=h$ has a solution holomorphic in $w$ of supremum norm bounded by a constant times this size. The estimate integrates the absolute value of a scalar kernel times the majorant, so it holds unchanged for Hilbert space valued data.

Put $R_0=(B,F)$. There is a bounded smooth inverse column $a$ in the $z$ variable, holomorphic in $w$, with

$$
|a|\le C_\delta,\qquad
     |{\partial_{\bar z}} a|\le C_\delta d_z^{-1}\mathbf1_{\{|B|\le3/4\}}.
$$

 For the $F$ part, on every fixed $z$ use the disk corona theorem in $w$ with the length-independent bound. A column works up to an error $1/4$ on a neighborhood of radius $c_\delta d_z$ by the vector Cauchy estimate. Choose measurably by a countable cover, smooth by averaging at a small fixed multiple of $d_z$ using a smooth radius proportional to $1-|z|^2$, and divide by the pairing. Blend with $(1/B,0)^t$ for $1/2\le|B|\le3/4$.

For the zeros $a_j$ of $B$ counted with multiplicity put

$$
H(z)=\sum_{j=1}^N
                \left(\frac{1-|z|^2}{|1-\bar a_j z|}\right)^{1/2}.
$$

 We have $H\le\sqrt2 N$, $|\nabla H|\le C H/d_z$, and $1-|B|^2\le 2\sqrt2 H$, by summing the individual defects. If $z_I$ is the center angle at depth $|I|$, then

$$
\int_{Q_I} H/d_z\,dA\le C|I| H(z_I).
$$

 For each summand, when $|1-\bar a_j z_I|>20|I|$ compare the denominators directly. Otherwise integrate the angular singularity of order $1/2$ over $I$, giving $C\sqrt{|I|}$, and then integrate $d_z^{-1/2}$ in the radial variable.

<a id="subsection-finite-interpolation-and-cyclic-covers-uniform-corrections-at-each-layer"></a>

### (vi) Uniform corrections at each layer

The density $d_z^{-1}\mathbf1_{\{t\le H\le4t\}}$ has bounded size independent of $t>0$. To see this bisect $I$ repeatedly. On the top half of each box, at depths $|J|/2$ to $|J|$, $H$ is comparable to $H(z_J)$ by its logarithmic derivative. Select maximal $J$ with $H(z_J)\le C_0 t$ for a sufficiently large absolute $C_0$. Every relevant top half is contained in a selected box. Bound the layer density there by $H/(t d_z)$, apply the last estimate in [§30.2(v)](#subsection-finite-interpolation-and-cyclic-covers-a-layer-estimate-independent-of-the-row-length) and sum over the disjoint selected intervals.

Use a smooth decreasing function $\psi$ equal to one up to 1 and zero from 2 onwards. Set

$$
\chi_0=0,\qquad
  \chi_j=\psi(H/t_j),\quad t_j=2^{j-1}t_*,\qquad 1\le j\le l.
$$

 Start so $H\ge4t_*$ on $|B|\le3/4$, with $t_*$ a fixed positive number, and end at the first $t_l\ge\sqrt2 N$. Then $\chi_l=1$. Solve ${\partial_{\bar z}} u_j=a{\partial_{\bar z}}\chi_j$ by the disk estimate with $u_0=u_l=0$. Thus $b_j=\chi_j-R_0 u_j$ are uniformly bounded analytic scalars from 0 to 1.

For an adjacent difference and an ordered product, respectively, start with the columns

$$
\begin{aligned}
  T&=(\chi_{j+1}-\chi_j)a-u_{j+1}+u_j,\\
  T&=\chi_i(1-\chi_j)a-(1-\chi_j)u_i+\chi_i u_j-(R_0 u_i)u_j .
 \end{aligned}
$$

 They pair with $R_0$ to give the required scalar. For each, ${\partial_{\bar z}} T$ is controlled by a bounded number of the layer densities. In the difference the term for $j=0$ vanishes on the support of ${\partial_{\bar z}} a$. In the product the factor of ${\partial_{\bar z}} a$ vanishes if $i<j$, and is localized if $i=j$.

Put $D=\iota_{R_0}$ and solve ${\partial_{\bar z}} U=a\wedge{\partial_{\bar z}} T$. The same Hilbert space estimate applies since $|a\wedge{\partial_{\bar z}} T|\le|a||{\partial_{\bar z}} T|$. Now $D{\partial_{\bar z}} T=0$ and $Da=1$, so $T-DU$ is holomorphic with unchanged pairing. This proves [(30.2.5)](#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales) with a constant depending only on $\delta$. Use [(30.2.6)](#equation-finite-interpolation-and-cyclic-covers-how-to-combine-the-scales-2) and $l\le C(1+\log(1+N))$ to conclude [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function). $\square$

<a id="subsection-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation"></a>

### (vii) Separating subfamilies by a disk equation

Let $B_j$ be finite Blaschke products, $1\le\deg B_j\le N$. Assume for each finite subfamily $J$ and each $z\in{\mathbb D}$ one can omit a single factor so that

<a id="equation-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation"></a>

$$
\prod_{i\in J\setminus\{j\}}|B_i(z)|\ge c>0 .
\tag{30.2.10}
$$

 For $J\ne\varnothing$, write $B_J=\prod_{i\in J}B_i$. Then [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function) holds for $B_J$ with bound $C_c L_N$ independent of the number of groups. In particular [Theorem 30.2.2](#theorem-matrix-inverses-commuting-at-prescribed-points) holds with commutation modulo every group simultaneously, with an extra factor depending only on $c$.

**Proof.** For each assignment of independent signs $\epsilon_i=\pm1$ write $P,Q$ for the products over the positive and negative signs, respectively. At least one has modulus at least $c$ at every point. Solve $P a+Q b=1$ by the disk corona theorem, with bounded coefficients depending only on $c$. The function $h_\epsilon=Q b-P a$ is congruent to $\epsilon_i$ modulo $B_i$. Set $h_i={\mathbb E}(\epsilon_i h_\epsilon)$. Bessel's inequality on the space of signs gives

$$
\sum_{i\in J}|h_i(z)|^2\le C_c,\qquad
                       h_i\equiv\mathbf1_{\{i=j\}}\pmod{B_j}.
$$

 Use [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function) separately to obtain $F G_i=1\bmod B_i$. The column $G=\sum_{i\in J} h_i^2 G_i$ is bounded by $C_c L_N$ and satisfies $FG=1$ modulo every $B_i$. The factors have no shared zero by [(30.2.10)](#equation-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation). Division by the finite Blaschke product $B_J$ therefore gives $R=(1-FG)/B_J$ of norm at most $1+{\left\|G\right\|_{\infty}}$. Apply [§30.2(iv)](#subsection-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function) to get $Y$.

For countably many groups take locally uniform limits of $G$ on an exhaustion by finite subfamilies. The relations modulo each individual $B_i$ persist by convergence of derivatives. Use

$$
Y=G(z,W)+Y^0(I-A G(z,W))
$$

 to obtain a single analytic column satisfying all the commutation requirements. This form does not require any convention on the phases of an infinite product. $\square$

<a id="subsection-finite-interpolation-and-cyclic-covers-all-sufficiently-late-copies-of-one-list"></a>

### (viii) All sufficiently late copies of one list

Put

$$
S(z)=\exp\left(-\frac{1+z}{1-z}\right),\qquad
   r_k=2^{-2^k},\quad b_k=\frac{1-r_k}{1+r_k},\quad
   {\phi_k}(u)=\frac{b_k+u}{1+b_k u}.
$$

 Use a holomorphic self-map $P$ with $P\circ{\phi_k}\to{\mathrm{id}}$ locally uniformly, as constructed in [§22.1(iii)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-fixed-singular-entry-and-a-single-sequence). We have $S\circ{\phi_k}\to0$ locally uniformly. Use $q=S$ and the row ${\mathcal F}(z,w)=F(P(z),w)$.

Fix $N\ge1$ points $u_1,\ldots,u_N\in{\mathbb D}$, allowing repetition. Let $B_k$ have the $N$ zeros ${\phi_k}(u_i)$ with multiplicities. For all sufficiently large $k_0$ depending on the list, the family $(B_k)_{k\ge k_0}$ satisfies [(30.2.10)](#equation-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation) with $c=1/2$.

**Separation.** Write $v(z)=(1-z)/(1+z)$, so $v({\phi_k}(u_i))=r_k v(u_i)$. For $x=\log|v(z)|$, $x_k=\log r_k$, the half-plane formula for pseudohyperbolic distance gives

$$
1-\rho(z,{\phi_k}(u_i))^2=
  \frac{4{\operatorname{Re}} v(z){\operatorname{Re}}(r_k v(u_i))}{|v(z)+r_k\overline{v(u_i)}|^2}
              \le C_{\{u_i\}}\exp(-|x-x_k|).
$$

 Indeed when the moduli differ by at least a factor two use the reverse triangle inequality in the denominator. Otherwise use the bound one, absorbing the fixed $|v(u_i)|$ in the constant. The gaps between the $x_k$ tend to infinity. For a finite subfamily omit the nearest $x_k$ to $x$. If the minimum gap is $D_0$, the sum of the displayed bounds over all remaining indices and nodes is at most

$$
2N C_{\{u_i\}}\frac{\exp(-D_0/2)}{1-\exp(-D_0)} .
$$

 Choosing $k_0$ sufficiently large makes this less than $1/2$. Use $\prod(1-t_j)\ge1-\sum t_j$ for squared distances. This proves the claim.

<a id="subsection-finite-interpolation-and-cyclic-covers-a-quantitative-estimate-on-every-upper-entry"></a>

### (ix) A quantitative estimate on every upper entry

For each $d$, [§30.2(vii)](#subsection-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation) gives a column $G$ with $1-{\mathcal F} G=0\bmod B_k$ for every $k\ge k_0$. We can use the same $G$ for all $d$, since [(30.2.7)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function) is a scalar bidisk assertion. Let $Y^{(d)}$ be the corresponding right inverse from [§30.2(vii)](#subsection-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation). For each individual group the quotient of $1-{\mathcal F} G$ by $B_k$ has supremum norm at most $1+{\left\|G\right\|_{\infty}}$. Use [(30.2.9)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function-3) and the formula for $Y^{(d)}$ at $z={\phi_k}(u)$. For $0\le a<b<d$,

<a id="equation-finite-interpolation-and-cyclic-covers-a-quantitative-estimate-on-every-upper"></a>

$$
\left|Y^{(d)}_{ab}({\phi_k}(u))\right|
    \le C_\delta L_N\left(
            |S({\phi_k}(u))|+\prod_{i=1}^N\rho(u,u_i)\right).
\tag{30.2.11}
$$

 Here the left side is the Euclidean norm over the row entries. The first term bounds the difference between $G(z,W(z))$ and the lower triangular $G(z,{S_d}(0))$. The second bounds $Y^0(I-A G(z,W))$ using the quotient. In particular every upper entry tends to zero at the sampled points on all late copies, uniformly in $d$.

If all $u_i=0$, then for any fixed $0<r<1$

$$
\sup_{\substack{|u|\le r,\ d\ge2\\0\le a<b<d}}
    |Y^{(d)}_{ab}({\phi_k}(u))|
      \le C_\delta L_N\left(\exp\left(-\frac{1-r}{(1+r)r_k}\right)
                                                + r^N\right).
$$

 This follows from ${\operatorname{Re}}(1/v(u))\ge(1-r)/(1+r)$. The choice of $k_0$ changes with $N$. The norm bound $\sup_d{\left\|Y^{(d)}\right\|_{\infty}}\le C_\delta L_N$ is valid for each chosen $N$ without any dependence on $k_0$.

**Why the norm matters.** For fixed $r<1$, first increasing $k$ and then $N$ makes the right side arbitrarily small. The bounds $L_N$ tend to infinity in this procedure. The normal family argument in [§30.2(x)](#subsection-finite-interpolation-and-cyclic-covers-what-would-remove-the-loss) would require a sequence of columns with one common bound.

<a id="subsection-finite-interpolation-and-cyclic-covers-what-would-remove-the-loss"></a>

### (x) What would remove the loss?

Take $d_k\to\infty$ and allow arbitrary analytic right inverses $Y^{(k)}$ in [(30.2.3)](#equation-finite-interpolation-and-cyclic-covers-a-polynomial-lifting-a-high-power) for ${\mathcal F},q=S,d=d_k$. Suppose they have a common norm bound $M$ and for an infinite sequence $u_l$ of distinct points with an interior limit point,

<a id="equation-finite-interpolation-and-cyclic-covers-what-would-remove-the-loss"></a>

$$
\frac1{d_k}\sum_{a=0}^{d_k-1-h}
           Y^{(k)}_{a,a+h}({\phi_k}(u_l))\longrightarrow0
                                      \qquad(h,l\ge1).
\tag{30.2.12}
$$

 Then $F$ has a bounded analytic solution of norm at most $M$. The converse holds with the same bound. This is the test in [§30.1(ix)](#subsection-scalar-division-on-cyclic-covers-one-average-on-each-upper-diagonal).

**Verification.** Write $d=d_k$ and take the Laurent polynomial on the $w$ circle

$$
Z_k(u,w)=d^{-1}\sum_{a,b=0}^{d-1}
                         w^{a-b}Y^{(k)}_{ab}({\phi_k}(u)).
$$

 Its norm is at most $M$ by the input and output vector bounds. Take a subsequence with all Fourier coefficients converging locally uniformly in $u$. All negative limits vanish by [(30.2.12)](#equation-finite-interpolation-and-cyclic-covers-what-would-remove-the-loss). The remaining series defines a holomorphic column $G$ of norm at most $M$, by Poisson averaging at each interior $w$.

At fixed $u$, replacing $W$ by $J={S_d}(0)$ in $A$ costs at most $2|S({\phi_k}(u))|$ by Schwarz's lemma. Thus ${\mathcal F}({\phi_k}(u),J)Y^{(k)}({\phi_k}(u))\to I$ in the sense of vanishing norm error. For fixed $n\ge0$, the coefficient at $w^n$ of ${\mathcal F}({\phi_k}(u),w)Z_k$ is the normalized sum of that matrix product on diagonal $a-b=n$, plus terms from $b+n\ge d$. There are at most $n$ such columns, each costing at most $M/d$ by Cauchy–Schwarz on the Taylor coefficients of the row. The coefficient therefore tends to $\mathbf1_{\{n=0\}}$. It also tends to the coefficient of $FG$ by Parseval, since the row coefficients converge in $\ell^2$ by analytic dependence on the first variable. Hence $FG=1$.

Conversely use $G(P(z),W(z))$ and Schwarz's lemma as in [(30.2.9)](#equation-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function-3). The unresolved issue in [(30.2.11)](#equation-finite-interpolation-and-cyclic-covers-a-quantitative-estimate-on-every-upper) is precisely the dependence on $N$. $\square$

<a id="section-uniform-matrix-inverses-on-branched-covers"></a>

## 30.3. Uniform matrix inverses on branched covers

Evaluating the row on the cyclic matrix of the covering gives a right inverse with a uniform column estimate. The matrix solution need not have the commutation property that would immediately produce a scalar solution of the same norm.

Let $F=(f_1,\dots,f_m)$ be a bounded analytic row on the bidisk with $0<\delta\le |F|\le1$, using the Euclidean norm. For $d\ge1$ set

$$
S_d(t)e_j=e_{j+1}\quad(0\le j<d-1),\qquad
                    S_d(t)e_{d-1}=t e_0.
$$

<a id="theorem-uniform-matrix-inverses-on-branched-covers"></a>

#### Theorem 30.3.1.

 For every holomorphic $q:{\mathbb D}\to{\mathbb D}$, put $W(z)=S_d(q(z))$. There exist analytic $d$-square matrices $Y_j(z)$ with

<a id="equation-uniform-matrix-inverses-on-branched-covers"></a>

$$
\boxed{\qquad
   \sum_{j=1}^m f_j(z,W(z))Y_j(z)=I_d,\qquad
       \sup_{z\in{\mathbb D}}\left\|\sum_{j=1}^m Y_j(z)^*Y_j(z)\right\|^{1/2}
                        \le C(\delta).\qquad}
\tag{30.3.1}
$$

 In particular the bound is independent of $q,d,m$. The functions $f_j$ are evaluated in the second variable by the analytic functional calculus.

This gives a uniform Hilbert space estimate on $w^d=q(z)$, including curves with arbitrarily many sheets and two branch values approaching each other. We also prove a version for $B(w)=q(z)$ with a finite Blaschke product $B$. It uses the distribution of the critical values of $B$, without a bound on its degree or their multiplicities.

**What would settle the problem.** In [(30.3.1)](#equation-uniform-matrix-inverses-on-branched-covers) one would need the $Y_j$ to commute with $W$ with a common bound. Even $q=0$ with this extra requirement would imply the full bidisk theorem by taking $d\to\infty$. The proof below obtains [(30.3.1)](#equation-uniform-matrix-inverses-on-branched-covers) without that requirement. [§30.3(xiv)](#subsection-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries) gives a quantitative version of this distinction.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers"></a>

### (i) Multiplication on the fibers

For a nonconstant finite Blaschke product $B$ of degree $d$ write

$$
E=H^2({\mathbb D})\ominus B H^2({\mathbb D}),\qquad \dim E=d .
$$

 Indeed for a single disk automorphism the orthogonal complement is spanned by the reproducing kernel at the zero. Apply $K_{ab}=K_a\oplus a K_b$ for inner functions $a,b$, using $K_a=H^2\ominus aH^2$. In particular the functions in $E$ are rational, regular on the closed disk.

The unitary map

<a id="equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers"></a>

$$
J:H^2({\mathbb D};E)\longrightarrow H^2({\mathbb D}),\qquad
   J\left(\sum_{k\ge0} t^k e_k\right)(w)
                         =\sum_{k\ge0} B(w)^k e_k(w)
\tag{30.3.2}
$$

 comes from orthogonality and $\bigcap_{k\ge0}B^k H^2=0$. Under this identification multiplication by $B$ is the shift in $t$, and multiplication by $w$ is multiplication by an analytic contraction ${S_B}(t)$ on $E$. Indeed an operator commuting with the shift acts by multiplication, as follows by applying it to constants and then to polynomials. Kernel evaluation gives the pointwise operator norm bound. For $B(w)=w^d$ and basis $1,w,\ldots,w^{d-1}$ this is exactly $S_d(t)$ of [Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers).

At a regular value $t$, write $\lambda_1,\ldots,\lambda_d$ for the roots of $B(w)=t$. Evaluation at each root satisfies

<a id="equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2"></a>

$$
({S_B}(t)e)(\lambda_i)=\lambda_i e(\lambda_i).
\tag{30.3.3}
$$

 This follows from [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers) on multiplying $e$ by $w$. These evaluations are independent. Indeed $k_\lambda^B(w)=(1-\overline{B(\lambda)}B(w))/(1-\bar\lambda w)$ is the reproducing kernel of $E$, by orthogonal projection. It gives a nonzero evaluation at each root, and the eigenvalues in [(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2) are distinct.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values"></a>

### (ii) A condition on the critical values

By continuity the eigenvalues of ${S_B}(t)$ at any $t\in{\mathbb D}$ are precisely the roots, counted with multiplicities. For a bounded analytic scalar function $a$, the multiplier of $J^{-1} M_a J$ is $a({S_B}(t))$. This follows on regular fibers from [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers)–[(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2), and elsewhere by holomorphic dependence in the functional calculus. The same argument applies to matrix functions and shows complete contractivity. In particular

<a id="equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values"></a>

$$
R(z,t)=F(z,{S_B}(t)):E^m\longrightarrow E
                         \quad\text{has norm at most one}.
\tag{30.3.4}
$$

Put $\beta_a(t)=(t-a)/(1-\bar a t)$, $\rho(a,t)=|\beta_a(t)|$, and ${\mathcal D}(a,r)=\{t:\rho(a,t)<r\}$. Write ${\operatorname{cv}}(B)$ for the critical values in ${\mathbb D}$. Assume there is a holomorphic $p:{\mathbb D}\to{\mathbb D}$ such that

<a id="equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values-2"></a>

$$
\operatorname{osc}_{{\mathcal D}(a,1/2)}p\ge\epsilon
                       \quad\text{for every }a\in{\operatorname{cv}}(B).
\tag{30.3.5}
$$

 Oscillation is Euclidean diameter. Use any fixed $0<\epsilon<1$.

<a id="theorem-a-condition-on-the-critical-values"></a>

#### Theorem 30.3.2.

 For $W(z)={S_B}(q(z))$, [(30.3.1)](#equation-uniform-matrix-inverses-on-branched-covers) holds with constant $C(\delta,\epsilon)$ under [(30.3.5)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values-2).

For [Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers) take $p(t)=t$. The only possible critical value is zero. More generally this choice works when all critical values lie in $|t|\le r<1$, with a constant depending on $r$. Precomposing the parameter by a disk automorphism gives the same conclusion for any one disk of fixed pseudohyperbolic radius containing them. [§30.3(xi)](#subsection-uniform-matrix-inverses-on-branched-covers-a-condition-allowing-many-critical-values) allows critical values approaching the boundary.

**Proof outline.** At any fixed parameter $t$, the bidisk $H^2$ corona theorem gives a bounded analytic matrix inverse in $z$. Away from the critical values we use the disk corona theorem on each branch. We join these choices using a disk partition for $p\circ q$ and a single bounded $\bar\partial$ correction.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-a-disk-multiplier-argument"></a>

### (iii) A disk multiplier argument

We first record the disk lifting step. Suppose $A(z)$ is a bounded analytic operator from $H_1$ to $H_2$ and $M_A M_A^*\ge c^2 I$ on $H^2({\mathbb D};H_2)$, with $c>0$. There is an analytic column operator $D(z)$ with $A D=I,\ {\left\|D\right\|_{\infty}}\le1/c$.

Indeed testing on sums of reproducing kernels gives a positive kernel and hence a factorization

$$
\frac{A(z)A(w)^*-c^2 I}{1-z\bar w}=L(z)L(w)^* .
$$

 The factorization follows by completing the space of formal kernel vectors with the given inner products, modulo null vectors. Equality of Gram matrices gives an isometry on the closed span of the following inputs, extended by zero to a contraction on the full space.

$$
\begin{pmatrix}a&b\\ d&e\end{pmatrix}
       \binom{A(w)^*x}{\bar w L(w)^*x}=\binom{cx}{L(w)^*x}.
$$

 The second equation eliminates $L(w)^*x$. Taking adjoints in the first gives $A(z)D(z)=I$ with

$$
c D(z)=a^*+z d^*(I-z e^*)^{-1}b^* .
$$

 For $y=(I-ze^*)^{-1}b^*v$, the adjoint contraction maps $(v,zy)$ to $(cD(z)v,y)$. Thus $\|cD(z)\|\le1$.

**Application.** By [Theorem 22.1.2](fourier-projections-and-rectangles.md#theorem-logarithmic-dependence-on-the-number-of-distinct-rows-or-columns) with $k=1$ (see [§22.1(xviii)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-projections-that-fail-to-commute)), $M_F M_F^*\ge c_\delta^2 I$ on the bidisk Hardy space. Take scalar output and $p=2$, decreasing the lower bound if needed to meet their normalization. The constant is independent of $m$. This is the only bidisk solvability result used here.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend-on-the-degree"></a>

### (iv) Why the bound does not depend on the degree

Fix $t_0\in{\mathbb D}$. The adjoint ${S_B}(t_0)^*$ is the restriction of $M_w^*$ to a coinvariant subspace, up to a unitary identification. In fact use the isometry

$$
e\ \longmapsto\ J\left(\frac{\sqrt{1-|t_0|^2}}{1-\bar t_0 t}e\right).
$$

 The adjoint intertwining for all analytic $a(w)$ follows from kernel evaluation and [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers). Tensor this isometry with the identity in $H^2_z$. For $R_0(z)=R(z,t_0)$ it gives

$$
M_{R_0}M_{R_0}^*\ge c_\delta^2 I.
$$

 One can check the intertwining first for polynomials in both variables and then for bounded analytic functions by radial approximation, or evaluate adjoints on kernel vectors in $z$.

By [§30.3(iii)](#subsection-uniform-matrix-inverses-on-branched-covers-a-disk-multiplier-argument) there is an analytic $D_0(z)$, of norm at most $C_0=1/c_\delta$, with $R_0D_0=I$. As $R$ is a contraction, scalar Schwarz applied after centering the parameter gives

$$
\|R(z,t)-R(z,t_0)\|\le2\rho(t,t_0).
$$

 Consequently on any open region in $z$ where $\rho(q(z),t_0)<r_0=1/(8C_0)$ we can use

<a id="equation-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend"></a>

$$
\Psi(z)=D_0(z)[R(z,q(z))D_0(z)]^{-1},
                         \qquad\|\Psi(z)\|\le2C_0.
\tag{30.3.6}
$$

 No commutation with the model matrix is asserted for this inverse.

**Another inverse used only pointwise.** At each $z$ one can solve $F(z,w)b(w)=1$ on the $w$-disk with a disk corona bound $C_1(\delta)$ independent of length, by Treil and Wick, Theorem 0.1 [[46]](../references.md#ref-treil-wick). Evaluation at $W(z)$ gives a commuting right inverse of the same bound. This observation alone would not give analytic dependence on $z$.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-simultaneous-choices-on-inverse-branches"></a>

### (v) Simultaneous choices on inverse branches

Let $\Omega\subset{\mathbb D}$ be simply connected and suppose

<a id="equation-uniform-matrix-inverses-on-branched-covers-simultaneous-choices-on-inverse-branches"></a>

$$
\rho(q(z),{\operatorname{cv}}(B))\ge \eta>0\qquad(z\in\Omega).
\tag{30.3.7}
$$

 Take distance to the empty set as one. All roots of $B(w)=q(z)$ can be labeled holomorphically on $\Omega$, by the covering property over regular values and simple connectivity. On each branch $\lambda_i(z)$ solve

$$
F(z,\lambda_i(z))b_i(z)=1
$$

 with $|b_i|\le C_1(\delta)$ by a conformal map and the disk theorem. Use the basis of evaluations [(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2) to prescribe the diagonal values $b_i(z)$ of a column of commuting matrices $\Psi(z)$. It is holomorphic since the evaluation matrix and its inverse are holomorphic. It solves the desired equation.

To check its norm without estimating a change of basis, fix $z$. On the sublevel set

$$
\{w:|\beta_{q(z)}(B(w))|<\eta/2\}
$$

 each component contains exactly one root. Indeed $B$ is proper and unbranched over the corresponding disk. Put the constant vector $b_i(z)$ on the component of $\lambda_i(z)$. The disk interpolation lemma in [§30.3(viii)](#subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation) yields a bounded analytic column on ${\mathbb D}$ with the prescribed values at the roots and norm at most $C(\eta) C_1(\delta)$. Its evaluation on ${S_B}(q(z))$ is exactly $\Psi(z)$ by [(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2), so [(30.3.4)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values) gives the bound.

This argument needs the interpolation only for the norm at the individual point. The original definition by diagonal values has already proved holomorphy in the parameter.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function"></a>

### (vi) A partition for a bounded analytic function

For $v:{\mathbb D}\to{\mathbb D}$ holomorphic and $s>0$ there is a locally finite smooth nonnegative partition $\theta_\nu$ of unity with

<a id="equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic"></a>

$$
\operatorname{osc}_{{\operatorname{supp}}\theta_\nu} v<s,\qquad
 \sigma=\sum_\nu|\nabla\theta_\nu|,\qquad
 \sup_z (1-|z|)\sigma(z)+
          \sup_I |I|^{-1}\int_{Q_I}\sigma\,dA\le K(s).
\tag{30.3.8}
$$

 Here $dA$ is Euclidean area, $I$ ranges over arcs of normalized length $|I|$, and $Q_I=\{r\xi:\xi\in I,\ 1-|I|\le r<1\}$.

We include details of the disk tools used in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). Near the circle work with $u(x+iy)=v(e^{2\pi i(x+iy)})$ on the periodic upper half-plane. Integration of $\Delta |u|^2=4|u'|^2$ against $y$ times a cutoff on a doubled box shows

<a id="equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-2"></a>

$$
\int_{I\times(0,|I|)} |u'|^2 y\,dx\,dy
                                     \le C |I|.
\tag{30.3.9}
$$

 Indeed derivatives of the cutoff of orders one and two cost $C/|I|$ and $C/|I|^2$. The boundary term at the bottom is $O(|I|)$. Shift the function upwards before integrating and use Fatou.

Fix $0<h\ll\min(s,1)$. On dyadic intervals denote the means of the boundary trace by $m_I$. Starting with the whole period as a stop, select the maximal proper descendants $I$ of a stop $L$ for which $|m_I-m_L|>h$, then repeat. The sum of lengths of stops contained in a dyadic $J$ is at most $(1+h^{-2})|J|$. The first stops in $J$ are disjoint, and the subsequent squared changes, weighted by length, total at most $|J|$ by orthogonality of the stopped martingale. One can first stop the construction at finite depth.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-labels-and-smoothing"></a>

### (vii) Labels and smoothing

Label a box $I\times[\ell/2,\ell]$, $\ell=|I|$, by the most recent stop $L$ including $I$ if it is a stop. If the oscillation on $I\times[h\ell,\ell]$ exceeds $h$, call the box exceptional. A segment in this rectangle contains a point where $|u'|\ge c h/\ell$. The disk mean inequality in radius $h\ell/4$ charges at least $c(h)\ell$ in [(30.3.9)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-2) on an enlarged box of heights between $h\ell/2$ and $2\ell$. The enlargements overlap at most $C(h)$ times. Thus the sum of the exceptional lengths in each testing box is $O_h(|I|)$, using [(30.3.9)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-2) on a fixed enlargement.

On any other box $u$ differs by at most $4h$ from $m_L$. The mean along $I$ at height $h\ell$ differs from $m_I$ by at most $2h$ by integration around the rectangle, using boundedness on the two vertical edges. Use the oscillation and the stopping rule for the two remaining errors. Subdivide exceptional boxes into $O_h(1)$ pieces, each with its own label and with diameter small enough to give oscillation $h$ by the Cauchy estimate.

Smooth the indicator of each label by a nonnegative smooth mollifier with radius $c h y$, for small absolute $c$. The sum stays one. The extra oscillation is $O(h)$, and the sum of absolute derivatives is $O_h(1/y)$. The derivatives vanish away from thickened exceptional boxes and thickened edges of stopping rectangles $I\times(0,\ell]$. The integral of $dx\,dy/y$ on each of these neighborhoods is $O_h(\ell)$ for an individual box or edge, using width $O(hy)$ for a vertical edge. In a testing box of width $b$, the packing bounds control all terms with $\ell\lesssim b$. Larger vertical edges lie on a common dyadic grid of spacing comparable to $b$, so their union costs $O_h(b)$. This proves [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) near the circle. On the remaining compact disk use small fixed disks and a smooth partition, blending on a compact annulus. $\square$

<a id="subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation"></a>

### (viii) An integral and a sublevel interpolation

If $\sigma$ satisfies the bound in [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) with $K\ge1$, any measurable finite dimensional normed-space data $|D|\le\sigma$ have a solution ${\bar\partial} U=D\,d\bar z$, ${\left\|U\right\|_{\infty}}\le C K$. Use $\mu=\sigma\,dA$ and the Jones kernel [[23]](../references.md#ref-jones)

$$
\begin{aligned}
   P_v(z)&=\int_{|\xi|\ge |v|}\frac{1+z\bar\xi}{1-z\bar\xi}
                                             \,d\mu(\xi),\\
   L(z,v)&=\frac{1-|v|^2}{\pi(z-v)(1-z\bar v)}
                          \exp\big((P_v(v)-P_v(z))/K\big).
\end{aligned}
$$

 The residue gives $\partial_{\bar z}L=\delta_v$. Writing $P(z,\xi)=(1-|z\xi|^2)/|1-z\bar\xi|^2$, we have ${\operatorname{Re}} P_v(v)\le C K$. Indeed for $|\xi|\ge|v|$ the numerator is at most $2(1-|v|^2)$, and $|1-v\bar\xi|\le2^j(1-|v|)$ has mass at most $C K 2^j(1-|v|)$. Sum the dyadic rings.

Where $|z-v|<(1-|v|)/2$ integrate the singularity using the pointwise part of [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic). Elsewhere $|1-z\bar v|\le5|z-v|$, so the integral of $|L|$ against $\mu$ is bounded by $C K$ using

$$
\int P(z,v)\exp\left(-\frac1K
        \int_{|\xi|\ge |v|}P(z,\xi)\,d\mu(\xi)\right)d\mu(v)
                            \le K .
$$

 This follows by integrating the derivative of the exponential of the radial tail. Take $U(z)=\int L(z,v)D(v)\,dA(v)$.

**Interpolation.** For a Schur function $b$, suppose $u$ is analytic of norm at most one on $|b|<r$. Use [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) for $b$ with oscillation less than $r/8$, summing the labels meeting $|b|<r/4$ to give a cutoff $\theta$. Solve ${\bar\partial} U=u\,{\bar\partial}\theta/b$ by the bound above, extending the data by zero off the transition. Then $\theta u-bU$ is analytic, agrees with $u$ at the zeros of $b$, and has norm at most $C(r)$. The bound is independent of dimension.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-where-to-use-each-local-inverse"></a>

### (ix) Where to use each local inverse

We need a consequence of [(30.3.5)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values-2). There are constants $\eta,\tau>0$ depending only on $r_0,\epsilon$ such that any connected open $T\subset{\mathbb D}$ with $\operatorname{osc}_T p<\tau$ satisfies one of the following conditions.

- $T\subset{\mathcal D}(a,r_0)$ for some critical value $a$.

- Every point of $T$ has distance at least $\eta$ from the critical values.

Indeed take $\eta=r_0/4$. If the conclusion fails with oscillations tending to zero, change variables by $\beta_a$ for a critical value approached within $\eta$ in each example. The translated functions have a subsequence converging on compact sets, and [(30.3.5)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values-2) makes the limit nonconstant. The translated connected sets meet each circle of radius between $r_0/3$ and $2r_0/3$. Their images approach a single value along a further subsequence. By compactness the limit function takes that value at a point of every such circle, contradicting the identity theorem. A singleton $T$ satisfies the same conclusion directly.

Apply [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) to $p\circ q$ with oscillation less than $\tau/8$. For each label choose an open disk of radius $\tau/4$ containing the image of its support, centered at an image point. Every component $\Omega$ of the inverse image of this disk under $p\circ q$ is simply connected. For every Jordan curve in the component the maximum principle applied to the difference from the disk center includes its interior as well.

The set $q(\Omega)$ satisfies the dichotomy above. Use [(30.3.6)](#equation-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend) in the first case, and the regular construction in [§30.3(v)](#subsection-uniform-matrix-inverses-on-branched-covers-simultaneous-choices-on-inverse-branches) in the second. Thus on a neighborhood of each label support we have a holomorphic right inverse $\Psi_\nu$ of $A(z)=R(z,q(z))$, with a common bound $C(\delta,\epsilon)$. Use the choices separately on distinct components.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-the-correction-works-for-matrix-columns"></a>

### (x) The correction works for matrix columns

Set $\Psi=\sum_\nu\theta_\nu\Psi_\nu$. Then $A\Psi=I$, and for $L=\partial_{\bar z}\Psi$ we have

$$
A L=0,\qquad
             \|L(z)\|\le C(\delta,\epsilon)\sigma(z).
$$

 We use a pointwise column $D$ with $A D=I$, commuting entrywise with $A$, with norm bounded by $2C_1(\delta)$. To make this choice measurable, use the pointwise solution in [§30.3(iv)](#subsection-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend-on-the-degree) at a center $z_0$ and evaluate the same disk column on $W(z)$ nearby. Divide by its pairing with the row there, which remains invertible on a neighborhood. All entries in this operation are functions of $W(z)$. Use a countable subcover, taking the first applicable choice.

Identify columns with maps $E\to\mathbb C^m\otimes E$. For $i<j$ set $H_{ij}=D_i L_j-D_j L_i$ as the entries of a map $H:E\to\bigwedge^2\mathbb C^m\otimes E$. For a skew array $V$ define $(\iota_A V)_j=\sum_i A_i V_{ij}$ using the skew extension to all pairs. We have

<a id="equation-uniform-matrix-inverses-on-branched-covers-the-correction-works-for-matrix-columns"></a>

$$
\iota_A H=L,\qquad A\iota_A=0,\qquad
     \|H\|\le\sqrt2\|D\|\|L\|,\quad
     \|\iota_A\|\le\sqrt2\|A\| .
\tag{30.3.10}
$$

 The first identity uses $A_iD_j=D_jA_i$ and $AL=0$. The second uses only commutation of the $A_i$. For the norm bounds square and sum over pairs, or use the skew embedding in $\mathbb C^m\otimes\mathbb C^m\otimes E$. The entries of $L$ need no commutation property.

Use [§30.3(viii)](#subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation) to obtain $\partial_{\bar z} V=H$ with a uniform operator norm bound. Then $Y=\Psi-\iota_A V$ satisfies $A Y=I$ and $\partial_{\bar z}Y=0$ distributionally by [(30.3.10)](#equation-uniform-matrix-inverses-on-branched-covers-the-correction-works-for-matrix-columns). Its analytic representative has the required bound. This proves both theorems. $\square$

<a id="subsection-uniform-matrix-inverses-on-branched-covers-a-condition-allowing-many-critical-values"></a>

### (xi) A condition allowing many critical values

Here is one sufficient condition for [(30.3.5)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values-2). Fix $b<1$. Suppose finitely many points $\Lambda\subset{\mathbb D}$ satisfy

<a id="equation-uniform-matrix-inverses-on-branched-covers-a-condition-allowing-many-critical-values"></a>

$$
{\operatorname{cv}}(B)\subset \bigcup_{\lambda\in\Lambda}{\mathcal D}(\lambda,b),
   \qquad
   \sup_{t\in{\mathbb D}}\ \sum_{\lambda\in\Lambda}
                          (1-\rho(t,\lambda)^2)\le K .
\tag{30.3.11}
$$

 Then the bound of [Theorem 30.3.2](#theorem-a-condition-on-the-critical-values) depends only on $\delta,b,K$.

If $\Lambda$ is empty the critical value condition is void. Otherwise use the finite Blaschke product $p$ with simple zeros $\Lambda$. We show that after any translation by an automorphism centering a critical value, this family has no constant limit on compact subsets. The translated zeros $\lambda'$ include one in $|t|\le b$, so any constant limit would have to be zero. On the other hand, $\sum_{\lambda'}(1-|\lambda'|^2)\le K$ by [(30.3.11)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-allowing-many-critical-values). Writing the translated product as $P$, the logarithmic mean formula gives

$$
\int_{\mathbb T} \log|P(\xi/2)|\,dm(\xi)
    =\sum_{\lambda'}\log\max(1/2,|\lambda'|)\ \ge -C K .
$$

 This excludes convergence to zero. Normal families now give [(30.3.5)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values-2) with $\epsilon=\epsilon(b,K)>0$, since arbitrarily small oscillation on the centered half-disk would yield a constant limit there.

For example [(30.3.11)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-allowing-many-critical-values) holds with a fixed bound for any finite subset of $1-2^{-j},\ j\ge1$. Indeed writing $s=1-|t|$ one has

$$
1-\rho(t,1-2^{-j})^2
                    \le C\min(s\,2^j,2^{-j}/s).
$$

 Sum the two geometric tails. Hence critical values may occur at an arbitrarily large number of distinct distances from the circle in this example.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-equal-weights-on-every-set-of-roots"></a>

### (xii) Equal weights on every set of roots

For a nonconstant inner $q$ let $\mu_{q,d}$ be the probability on $\mathbb T^2$ obtained from Haar measure in $z$ and, at each $z$, equal masses on the $d$ roots $w^d=q(z)$. Use boundary values of $q$. Let $H$ be the closure of the analytic polynomials in $L^2(\mu_{q,d})$.

<a id="theorem-equal-weights-on-every-set-of-roots"></a>

#### Theorem 30.3.3.

 For polynomial data with the bidisk bounds and every $h\in H$ there are $g_j\in H$ satisfying

<a id="equation-uniform-matrix-inverses-on-branched-covers-equal-weights-on-every-set-of"></a>

$$
\sum_j f_j g_j=h,\qquad
        \sum_j\|g_j\|_H^2\le C(\delta)^2\|h\|_H^2 .
\tag{30.3.12}
$$

 For the proof use the unitary identification

$$
H^2_z(\mathbb C^d)\ \longrightarrow H,\qquad
                 (a_k)_{0\le k<d}\longmapsto\sum_{k<d} w^k a_k(z).
$$

 Orthogonality on the roots gives the norm. The image contains all analytic polynomials by reducing $w^d$ to $q(z)$. Conversely approximate each coefficient in $H^2_z$ by polynomials. Multiplication by $w$ corresponds to $S_d(q(z))$. [Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers) proves [(30.3.12)](#equation-uniform-matrix-inverses-on-branched-covers-equal-weights-on-every-set-of). $\square$

In particular for every analytic polynomial $a$ one has the adjoint inequality on the vector $a$ in this space,

$$
\|a\|_H^2\le C(\delta)^2
                             \sum_j\|M_{f_j}^* a\|_H^2 .
$$

 All the adjoints refer to $H$. If $a$ is cyclic for the polynomials, multiplication by $a$ identifies the polynomial closure for $|a|^2\mu_{q,d}$ unitarily with $H$, so [(30.3.12)](#equation-uniform-matrix-inverses-on-branched-covers-equal-weights-on-every-set-of) holds there too. Cyclicity matters for this last step.

For finite Blaschke $q$ the formula also defines the solutions on the open curve by evaluating the coefficient functions at interior $z$. The matrix equation gives the scalar equation there by $w^d=q(z)$, including at branch points.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-two-inverses-with-different-commutation-properties"></a>

### (xiii) Two inverses with different commutation properties

For $n,l\ge2$, $0\le c<1$ and $t\in{\mathbb D}$ put

$$
X=S_n(t)\otimes I_l,\qquad
   W=I_n\otimes S_l(\beta_c(t)),\qquad
   A_j=f_j(X,W).
$$

 These matrices represent $z^n=t,\ w^l=\beta_c(t)$. For $c>0$ the curve has two branch values, at $0,c$. For each normalized bidisk row we have two bounded analytic matrix columns on the full parameter disk satisfying

<a id="equation-uniform-matrix-inverses-on-branched-covers-two-inverses-with-different-commutation-properties"></a>

$$
\begin{gathered}
       A Y^{(1)}=A Y^{(2)}=I,\qquad
       {\left\|Y^{(1)}\right\|_{\infty}},\ {\left\|Y^{(2)}\right\|_{\infty}}\le C(\delta),\\
              [Y^{(1)}_j,X]=0,\qquad [Y^{(2)}_j,W]=0.
  \end{gathered}
\tag{30.3.13}
$$

 Here $[L,M]=LM-ML$. In particular this estimate is uniform as $c\downarrow0$.

To obtain the first column apply [Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers) to $q(z)=\beta_c(z^n)$, then evaluate the $z$ dependence of its matrix solution at $S_n(t)$. This is a completely contractive homomorphism on bounded analytic matrix functions by [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers)–[(30.3.4)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values). The parameter $q$ becomes $\beta_c(t)I$, and all entries now commute with $X$. For the second column interchange the variables and use $\beta_c^{-1}(w^l)$, evaluating $w$ at $S_l(\beta_c(t))$. All substitutions can be checked first on regular fibers by [(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2), then continued analytically. This proves [(30.3.13)](#equation-uniform-matrix-inverses-on-branched-covers-two-inverses-with-different-commutation-properties).

For comparison, the row $(z,w)$ on the curve can have a uniform lower bound there for large $n,l$, while the cost of the matrix equation grows at least as $1/c$. At $t=0$ the vector $e_0\otimes e_0$ is killed by $X^*$ and its image under $W^*$ has norm $c$, so the adjoint of the equation gives that lower bound. The row vanishes at the origin of the ambient bidisk. This explains the role of the ambient lower bound in [(30.3.13)](#equation-uniform-matrix-inverses-on-branched-covers-two-inverses-with-different-commutation-properties).

<a id="subsection-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries"></a>

### (xiv) A vanishing commutator on fixed entries

Let $J_d=S_d(0)$ and put $R_d(z)=F(z,J_d)$. The following are equivalent for a fixed bounded analytic row $F$ with positive lower bound.

1. There exists a bounded analytic column $G$ on the bidisk with $FG=1$.

2. Along some $d\to\infty$ there are bounded analytic matrix columns $Y^{(d)}$ of uniformly bounded operator norm, with

   <a id="equation-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries"></a>

   $$
   R_d Y^{(d)}=I,\qquad
        [Y^{(d)}_j(z),J_d]_{ab}\longrightarrow0
   \tag{30.3.14}
   $$

    for each fixed $j,a,b$ and each $z\in{\mathbb D}$.

The infimum bounds in the two assertions agree.

Indeed a scalar column yields $Y_j^{(d)}=G_j(z,J_d)$ with zero commutators and no norm increase. Conversely pass to a subsequence on which every fixed entry of the matrices converges locally uniformly in $z$. By the uniform bound, the limiting matrices define bounded operators on $\ell^2$ with the same column norm bound. Test first on finitely supported vectors with finitely many output coordinates, then increase the output range.

For fixed entries the equation $R_d Y^{(d)}=I$ uses only finitely many summands since the $R_d$ are lower triangular in the power basis. It passes to the limit. The commutator condition says that each limiting matrix commutes with the unilateral shift. Thus it acts by multiplication by $G_j(z,w)$ on $H^2_w$, the series with coefficients given by its first column. Local uniform convergence of the series gives joint holomorphy, and kernel evaluation bounds the column by the same norm. The limiting equation gives $FG=1$. $\square$

[Theorem 30.3.1](#theorem-uniform-matrix-inverses-on-branched-covers) supplies the bounded columns in [(30.3.14)](#equation-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries). The unresolved condition concerns their entries near the beginning of the power basis.

<a id="subsection-uniform-matrix-inverses-on-branched-covers-what-averaging-the-powers-preserves"></a>

### (xv) What averaging the powers preserves

For the matrices of [(30.3.14)](#equation-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries), let

$$
Z^{(d)}_j=\frac1d\sum_{k=0}^{d-1}
                        J_d^k Y_j^{(d)} (J_d^*)^k .
$$

 The norm bound of the column is unchanged as an upper bound. Since $R_d$ commutes entrywise with $J_d$, we have exactly

<a id="equation-uniform-matrix-inverses-on-branched-covers-what-averaging-the-powers-preserves"></a>

$$
R_d Z^{(d)}
             =\frac1d\sum_{k=0}^{d-1}J_d^k(J_d^*)^k
             =\operatorname{diag}(1/d,2/d,\ldots,1).
\tag{30.3.15}
$$

 The average loses the identity in every fixed entry at the start of the diagonal. In fact the first fixed rows of the average tend to zero. Thus a commutation argument must also retain the right side in [(30.3.14)](#equation-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries).

For $t\ne0$, averaging conjugations by $S_d(t)^k$ for $0\le k<d$ preserves the equation and produces commuting coefficients. However $\|S_d(t)^{-k}\|=1/|t|$ for $1\le k<d$. This procedure can have a pole at $t=0$. For example conjugate the matrix taking $e_{d-1}$ to $e_0$ and killing the other basis vectors, with $d\ge2$. Each $1\le k<d$ sends its nonzero entry to the position $(k,k-1)$ with coefficient $1/t$. The pole survives the average.

**Connection with [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** For every finite row the first condition of [§30.3(xiv)](#subsection-uniform-matrix-inverses-on-branched-covers-a-vanishing-commutator-on-fixed-entries) would give the full bidisk corona theorem. By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), it is enough to establish that condition for the augmented rows in that reduction. The matrix result applies to them, but [(30.3.13)](#equation-uniform-matrix-inverses-on-branched-covers-two-inverses-with-different-commutation-properties) supplies two separate choices and [(30.3.15)](#equation-uniform-matrix-inverses-on-branched-covers-what-averaging-the-powers-preserves) does not give the joint commutation required for the limit. No resolution of the general problem is asserted here.

<a id="section-two-branch-values-and-smooth-curves"></a>

## 30.4. Two branch values and smooth curves

A disk automorphism separates the two branch values in the equation $w^\ell=b_c(z^n)$. The resulting curve is smooth. Intrinsic division there has an estimate independent of the two sheet counts but depending on the branch separation parameter $c$.

<a id="subsection-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-sheets"></a>

### (i) Two branch values and arbitrarily many sheets

There is also a reduction to nonsingular one-dimensional domains. For $0<c\le1/4$, write

<a id="equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many"></a>

$$
b_c(u)=\frac{u-c}{1-cu},\qquad
     {\cal V}_{n,l,c}=\{(z,w)\in\mathbb D^2:w^l=b_c(z^n)\},\qquad
     u=z^n,\quad n,l\ge2 .
\tag{30.4.1}
$$

 The gradient of the defining equation never vanishes there, since $z=w=0$ is excluded. Off $u=0,c$ the map to the base disk has $nl$ sheets. Over each of the two branch values just one of the coordinates can vanish.

<a id="proposition-intrinsic-division-on-the-curve"></a>

#### Proposition 30.4.1. Intrinsic division on the curve

 On this curve, for every row $f$ of $m$ bounded analytic functions on the curve with $\max |f_j|\ge\delta$, ${\left\|f_j\right\|_{\infty}}\le1$, there is a solution

<a id="equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-2"></a>

$$
fG=1,\qquad
       {\left\|G\right\|_{\infty}}\le C(m,\delta)/c .
\tag{30.4.2}
$$

 No extension of the data is assumed. The power of $c$ here is optimal uniformly in the two sheet parameters.

**The extra hypothesis that matters.** Fix any sequences $n_k,l_k\to\infty$ and $c_k\downarrow0$. The full bidisk problem is equivalent to the following assertion. For every normalized bidisk corona row $F$, its restrictions to the curves ${\cal V}_{n_k,l_k,c_k}$ admit solutions bounded by a common constant along an infinite subsequence. The constant can depend on $F$. No extension of those solutions to the bidisk is required. In this formulation it is possible to let the branch values approach one another as slowly as desired.

Examples of large bounds on Riemann surfaces make the extra hypothesis important. See also B.-G. Oh, Pacific J. Math. 228 (2006) [[33]](../references.md#ref-oh), who gives a related explicit construction using roots of a disk automorphism. The bounds and limit argument for [(30.4.1)](#equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many) are detailed here.

<a id="subsection-two-branch-values-and-smooth-curves-constructing-a-smooth-right-inverse"></a>

### (ii) Constructing a smooth right inverse

We first find a smooth column $\Psi$ on the curve with $f\Psi=1$, ${\left\|\Psi\right\|_{\infty}}\le C$. We arrange $\bar\partial\Psi$ to vanish near the branch values. Everywhere else we want the estimate in the base coordinate

<a id="equation-two-branch-values-and-smooth-curves-constructing-a-smooth-right-inverse"></a>

$$
|\partial_{\bar u}\Psi|\le\frac{C}{\max(c,|u|)},\qquad
       {\operatorname{supp}}\bar\partial\Psi\subset
              \{|u|\ge a c,\ |u-c|\ge a c\},
\tag{30.4.3}
$$

 with a fixed absolute $a>0$.

**Near the two points.** Over the disk $|u|<c/3$, the $l$ roots of $b_c(u)$ form disjoint analytic branches and each component is a disk in $z$. Over $|u-c|<c/3$ the $n$ roots of $u$ are analytic branches. The domain in $w$ on each component is a disk up to conformal equivalence. Indeed $b_c$ takes this base disk onto a disk containing zero, and its inverse image by $w\mapsto w^l$ is star shaped about zero. The ordinary disk theorem thus supplies uniformly bounded analytic columns on both sets. Give them smooth radial cutoffs in $u$ equal to one on the respective disks of radius $c/6$ and supported inside those of radius $c/3$.

**The rest of the base.** Away from both values use disks of radius comparable to $\max(c,|u|)$, small enough to miss both values, intersected with ${\mathbb D}$. Their lifts are disjoint unions of conformal disks. For detail, on $|u|\le 2c$ where both distances are at least $c/6$, use a mesh of size $c/1000$ and disks of radius $c/50$ around nearby mesh points. On $2^j c\le |u|\le 2^{j+1} c$, $j\ge1$, use the same construction with mesh and radii scaled by $2^j$. The overlap is bounded. Use smooth bumps equal to one on the half disks and normalize their sum on the region where this partition is needed. Multiply the partition by one minus the first two cutoffs. Its derivatives are bounded by the right side of [(30.4.3)](#equation-two-branch-values-and-smooth-curves-constructing-a-smooth-right-inverse). Combining the disk solutions with these weights gives $\Psi$, since only the weights have barred derivatives.

<a id="subsection-two-branch-values-and-smooth-curves-a-cauchy-integral-over-the-base"></a>

### (iii) A Cauchy integral over the base

On the support of [(30.4.3)](#equation-two-branch-values-and-smooth-curves-constructing-a-smooth-right-inverse) let $D=\Psi\wedge\partial_{\bar u}\Psi$ and put $D=0$ near the branch values. For $v\in{\mathbb D}$ in that support use the polynomials from [§10.1(i)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument) to set

$$
L_v(z,w)=\sum_{\zeta^n=v,\ \eta^l=b_c(v)}
                   C_\zeta(z) C_\eta(w)\,D(\zeta,\eta).
$$

 The formula for $C_\zeta$ uses $n$ for the first set of roots and $l$ for the second. It applies for all nonzero levels of modulus less than one by the same geometric sum. Thus $L_v$ interpolates $D$ on the fiber and, with $s=\max(c,|v|)$,

$$
{\left\|L_v\right\|_{\infty}}\le
          \frac{\max_{\text{fiber}}|D|}{|v|\,|b_c(v)|}
                 \le C s^{-3}.
$$

 Here [(30.4.3)](#equation-two-branch-values-and-smooth-curves-constructing-a-smooth-right-inverse) ensures both moduli are at least a fixed multiple of $s$. Set $L_v=0$ outside the support. On the curve define

$$
A(z,w)=\int_{\mathbb D}\frac{L_v(z,w)}{u-v}\,dA(v).
$$

 The polynomials have fixed finite degree for fixed $n,l$, with smooth coefficients locally in $v$. The sum is invariant under root permutations. The Cauchy–Green formula, with the stated normalization of area, yields $\partial_{\bar u} A=D$ in each unbranched chart. The integral is holomorphic over the neighborhoods where $D=0$. Hence $G=\Psi-\iota_f A$ is holomorphic, since $\iota_f D=\partial_{\bar u}\Psi$, and $fG=1$.

For $|u|\ge3/4$ the integral over $|v|\le1/2$ is bounded by

$$
C\int_0^{1/2}\frac{r\,dr}{\max(c,r)^3}\le C'/c .
$$

 On the rest use $\int_{\mathbb D} |u-v|^{-1}dA(v)\le4$. Only this bound near the outer circle is needed. Apply the maximum principle on the compact inverse images of $|u|\le r$ for $3/4<r<1$ to the holomorphic $G$. This proves [(30.4.2)](#equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-2). $\square$

<a id="subsection-two-branch-values-and-smooth-curves-a-lower-bound-by-averaging-over-the-sheets"></a>

### (iv) A lower bound by averaging over the sheets

Let $h$ be bounded and holomorphic on ${\cal V}_{n,l,c}$. For $0\le i<n,\ 0\le j<l$ put

$$
h_{ij}(u)=\frac1{nl}
          \sum_{z^n=u,\ w^l=b_c(u)} z^{-i} w^{-j}h(z,w)
                  \quad(u\ne0,c).
$$

 These functions extend analytically across $0,c$. They are single valued, and their growth at either puncture has order strictly less than one. As $|u|\uparrow1$, both coordinate moduli tend uniformly to one, so the maximum principle gives ${\left\|h_{ij}\right\|_{\infty}}\le{\left\|h\right\|_{\infty}}$. For arbitrary integers $a,b$, write $a=i+S n,\ b=j+T l$ with the indicated ranges for $i,j$. Then

<a id="equation-two-branch-values-and-smooth-curves-a-lower-bound-by-averaging-over"></a>

$$
\frac1{nl}\sum_{z^n=u,\ w^l=b_c(u)}z^{-a}w^{-b}h(z,w)
                 =u^{-S} b_c(u)^{-T}h_{ij}(u).
\tag{30.4.4}
$$

**A row specific to the curve.** Take $f=(z,w)$. Every solution on the curve has

$$
u (G_1)_{n-1,0}(u)+b_c(u)(G_2)_{0,l-1}(u)=1,
$$

 by averaging. Evaluation at $u=0$ gives ${\left\|G_2\right\|_{\infty}}\ge 1/c$. The row has lower bound at least $1/2$ if $2^{-n},2^{-l}\le c/4$. Indeed $|u|<c/4$ implies $|b_c(u)|\ge(3c/4)/(1+c^2/4)>c/4$. This proves sharpness in [(30.4.2)](#equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-2). On the bidisk the same coordinate row vanishes at the origin.

For the upper bound in this example one can also use $u-(1-cu)b_c(u)=c$ and take

$$
G_1=z^{n-1}/c,\qquad
              G_2=-(1-cu)w^{l-1}/c .
$$

 Thus the degeneration of the bound is already visible in a single averaged identity. It cannot be discarded for general data given only on the curve.

<a id="subsection-two-branch-values-and-smooth-curves-from-curve-solutions-to-the-full-bidisk"></a>

### (v) From curve solutions to the full bidisk

Suppose that restrictions of a fixed normalized bidisk row $F$ have solutions bounded by $B$ along a subsequence as in [§30.4(i)](#subsection-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-sheets). Use $n,l,c$ along this subsequence and let

$$
v=\max(2c,1/\min(n,l)),\quad r=v^{1/n},\quad
     s=b_c(v)^{1/l}.
$$

 Then $v\to0,\ b_c(v)\to0$, while $r,s\to1$ since $b_c(v)\ge v/2$. Sample the column $G$ on the grid

$$
z=r\xi,\quad w=s\eta,\qquad \xi^n=1,\quad \eta^l=1 .
$$

 Pass to a weak-star limit of the vector measures assigning $G(r\xi,s\eta)/(nl)$ to $(\xi,\eta)$. Their componentwise variations are dominated by $B$ times the uniform grid measure. Since the latter converges to Haar measure, the limit has density $g$ of norm at most $B$.

Each fixed coefficient $(a,b)$ of those measures is the left side of [(30.4.4)](#equation-two-branch-values-and-smooth-curves-a-lower-bound-by-averaging-over) multiplied by $r^a s^b$. Eventually $S$ in the integer decomposition of [(30.4.4)](#equation-two-branch-values-and-smooth-curves-a-lower-bound-by-averaging-over) equals $-1$ for $a<0$ and zero otherwise, and likewise for the other integer index. Thus the coefficient tends to zero if $a<0$ or $b<0$, by a factor $v$ or $b_c(v)$. It follows that $g$ is the boundary value of a column in $A^m$.

**The grid can test arbitrary fixed data.** For $h\in H^2(\mathbb D^2)$ the product Poisson estimate gives

<a id="equation-two-branch-values-and-smooth-curves-from-curve-solutions-to-the-full"></a>

$$
\frac1{nl}\sum_{\xi,\eta}|h(r\xi,s\eta)|^2
       \le\frac{1+v}{1-v}\frac{1+b_c(v)}{1-b_c(v)}\left\|h\right\|_2^2 .
\tag{30.4.5}
$$

 Indeed averaging the Poisson kernels over the roots retains only powers divisible by the order, producing the kernels of radii $v,b_c(v)$ on the powered variables. The bound is uniform eventually. Approximate $F$ in $H^2$ by polynomials. For a fixed polynomial, evaluation at $(r\xi,s\eta)$ differs uniformly from evaluation at $(\xi,\eta)$ by $o(1)$. By [(30.4.5)](#equation-two-branch-values-and-smooth-curves-from-curve-solutions-to-the-full) and the bound on $G$, we may therefore pass from $FG=1$ on the grid to $Fg=1$ weakly against every continuous test. This proves the asserted converse. Restriction proves necessity. $\square$

<a id="subsection-two-branch-values-and-smooth-curves-only-one-grid-needs-a-uniform-bound"></a>

### (vi) Only one grid needs a uniform bound

The proof uses less than the stated uniform bound. Choose, for example, $n=l=N$, $c=1/N$ and $v=2/N$ for $N\ge4$. It would suffice, for each fixed row $F$, to solve on the corresponding curves along a subsequence with

<a id="equation-two-branch-values-and-smooth-curves-only-one-grid-needs-a-uniform"></a>

$$
{\left\|G\right\|_{\infty}}=o(N),\qquad
      \max_{z^N=2/N,\ w^N=b_{1/N}(2/N)} |G(z,w)|\le B .
\tag{30.4.6}
$$

 The first estimate kills each fixed forbidden coefficient in [(30.4.4)](#equation-two-branch-values-and-smooth-curves-a-lower-bound-by-averaging-over), and the second is used for compactness and [(30.4.5)](#equation-two-branch-values-and-smooth-curves-from-curve-solutions-to-the-full). In contrast, [(30.4.2)](#equation-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-2) only gives $O(N)$ globally. The sharpness example of [§30.4(i)](#subsection-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-sheets) has a uniform grid bound, but fails the global part of [(30.4.6)](#equation-two-branch-values-and-smooth-curves-only-one-grid-needs-a-uniform).

**Dilation is allowed.** The test [(30.4.6)](#equation-two-branch-values-and-smooth-curves-only-one-grid-needs-a-uniform) remains equivalent if $F$ is replaced in the equations by $F_N(z,w)=F(\rho_N z,\rho_N w)$, where $\rho_N=1-N^{-1/2}$. To see sufficiency, apply [(30.4.5)](#equation-two-branch-values-and-smooth-curves-from-curve-solutions-to-the-full) to the difference $F_N-F$, which tends to zero in $H^2$. For necessity dilate a bounded bidisk solution.

For these dilated rows the following two conclusions hold unconditionally.

1. A solution on the curve has global norm $O(1+\log N)$, by dilating the holomorphic solution from [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm).

2. Another solution has a uniform bound on the grid and global norm $O(N)$. In fact both asserted orders in this second statement hold on a family of grids, uniformly for $|u|\le 2/N$ for the local statement.

The two bounds required by [(30.4.6)](#equation-two-branch-values-and-smooth-curves-only-one-grid-needs-a-uniform) have to hold for the same column. [§30.4(vii)](#subsection-two-branch-values-and-smooth-curves-uniform-control-near-the-branch-values) gives the second construction without using the integral on the curve.

<a id="subsection-two-branch-values-and-smooth-curves-uniform-control-near-the-branch-values"></a>

### (vii) Uniform control near the branch values

For $F_N$ choose slice solutions $H_z,H_w$ as in [(10.3.9)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common). Here we choose them directly from disk solutions, smooth in the other boundary parameter. The $k$-th angular derivatives in that parameter can be bounded by $C_{k,m,\delta}N^{k/2}$.

Indeed on an arc of length $a N^{-1/2}$ about $w_0$, solve first at $w_0$ in the $z$ disk and divide by the pairing with $F_N(z,w)$. Choose $a>0$ small in terms of the disk constant. Cauchy's estimate gives the stated derivative bounds for $F_N$, a pairing within $1/2$ of one on that arc, and the corresponding bounds on its reciprocal. Use a smooth partition on overlapping arcs at this scale of bounded overlap, with derivative bounds of the same orders. This gives $H_z$. The other choice is symmetric. The slice solutions at the centers can be taken analytic past the closed disk with the same type of bound, by a slight radial contraction followed by the reciprocal correction.

For $H_z$ truncate the $w$ series to $|j|\le J=\lfloor N^{3/4}\rfloor$ and for $H_w$ truncate similarly in $z$. Write $A_z,A_w$ for the results. Each truncation has error $O(N^{-3})$ on the torus, by the sixteenth derivative estimate and summing $C N^8|j|^{-16}$ beyond $J$. Thus both are uniformly bounded there. On the curve form

$$
Y=(1-u/c)A_z+(u/c)A_w,\qquad c=1/N.
$$

 The apparent poles cancel. The first coefficient is $-(1-cu)w^N/c$ and the second is $z^N/c$. On the outer boundary $|z|=|w|=1$, we have $|Y|\le C N$ and $|F_NY-1|\le C N^{-2}$. By the maximum principle these estimates hold throughout.

Now $w^J A_z$ and $z^J A_w$ are bounded on the bidisk by a constant. For $|u|\le 2c$ it follows that

$$
|Y|\le C c^{-1}\big(|b_c(u)|^{1-J/N}
                           +|u|^{1-J/N}\big)\le C' N^{J/N}\le C''.
$$

 Dividing by $F_NY$ gives the claimed column for large $N$. $\square$

<a id="section-critical-values-and-coordinate-choices"></a>

## 30.5. Critical values and coordinate choices

Different parts of a finite cover may require different choices of regular coordinate. The comparison for a determinant also requires control of correlated Poisson tests. Its endpoint hypothesis is separate from the geometric statements.

<a id="proposition-critical-values-on-separate-parts-of-a-blaschke-cover"></a>

### Proposition 30.5.1. Critical values on separate parts of a Blaschke cover

Inputs are the two disk lemmas, frozen-parameter inverse and exterior correction of [§30.3(iii)](#subsection-uniform-matrix-inverses-on-branched-covers-a-disk-multiplier-argument)–[§30.3(ix)](#subsection-uniform-matrix-inverses-on-branched-covers-where-to-use-each-local-inverse). Applications to widths use [Proposition 11.5.9](semigroup-curves-and-concentrated-measures.md#proposition-all-widths-for-inner-fibers-and-an-interchange-of-the).

<a id="part-critical-values-on-separate-parts-of-a-local-sufficient-condition"></a>

#### (i) A local sufficient condition

Let $B$ be a nonconstant finite Blaschke product. Fix $0<s<1/16,\ 0<\epsilon<1$. Choose a scalar Schur function $p_0$ on the parameter disk, with the identity as one option. For $c$ in the closed unit disk and every connected component $C$ of

$$
\{w\in\mathbb D:|p_0(B(w))-c|<2s\}
$$

 assume there is a scalar Schur function $p_C$ (it can depend on $c$) such that

<a id="equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition"></a>

$$
\operatorname{osc}_{\rho(t,a)<1/2} p_C(t)\ge\epsilon
 \quad\text{for }a\in\{B(w):w\in C,\ B'(w)=0\}.
\tag{30.5.1}
$$

 Empty sets impose no condition. In particular a uniformly bounded number of distinct critical values per component suffices, by [§30.3(xi)](#subsection-uniform-matrix-inverses-on-branched-covers-a-condition-allowing-many-critical-values) or the argument below. Write $E=K_B$, $\mathcal W(t)$ for multiplication by $w$ in the $B$-Wold frame, and $q$ for any Schur function with values in the open disk. For a row $F$ of length $m$ with $\delta\le|F|\le1$ on the bidisk, bounded and holomorphic there, put $A(z)=F(z,\mathcal W(q(z)))$. Then

<a id="equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition-2"></a>

$$
AY=I_E,\qquad Y\in H^\infty(\mathbb D;\mathcal L(E,E^m)),
      \qquad \|Y\|_\infty\le C(\delta,s,\epsilon).
\tag{30.5.2}
$$

 In particular there is no dependence on the degree, the number of components, $m$, the map $q$, or the chosen Schur functions. For the disk algebra version, constant boundary $q$'s follow by approach from the interior as in [Proposition 11.5.9](semigroup-curves-and-concentrated-measures.md#proposition-all-widths-for-inner-fibers-and-an-interchange-of-the).

Here are details for a set of at most $K$ distinct critical values. Take $p_C$ to be the product of the corresponding Blaschke factors. In coordinates sending any one of these values to zero the product vanishes at zero. Along any sequence with at most $K$ factors a subsequence of the transformed products converges locally uniformly to a nonzero finite product times a unimodular constant. This follows by compactness of the closed disk of zeros, with factors tending to unimodular constants for boundary parameters. The limiting product still vanishes at zero, so the oscillation has a positive lower bound depending only on $K$.

<a id="part-critical-values-on-separate-parts-of-projections-onto-groups-of-roots"></a>

#### (ii) Projections onto groups of roots

Fix $c$, restrict to $t$ with $|p_0(t)-c|<s$, and write $P_C(t)$ for the spectral projection of $\mathcal W(t)$ onto the generalized root spaces of $B(w)=t$ in $C$, zero if absent. All these projections commute with the entries of $F(z,\mathcal W(t))$, and are holomorphic by local contour integration, since no root can cross the interior boundary of $C$. On each connected region in this parameter set only a fixed finite list is active. Indeed the individual ranks are locally constant and their sum is $\dim E$.

Put $r=s/4$. The set $\{w:\rho(B(w),t)<r\}$ lies in the union of the components since $|p_0(B(w))-p_0(t)|\le2\rho(B(w),t)$. For scalars $|\alpha_C|\le1$ prescribe the constant $\alpha_C$ there in $C$. The sublevel interpolation of [§30.3(viii)](#subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation) for $\beta_t\circ B$ supplies a disk function of norm $\le L(s)$ agreeing at all roots **with multiplicities**. This last assertion follows from the construction $\theta u-(\beta_t\circ B)U$ with $\theta=1$ near the roots and $U$ holomorphic there. Functional calculus and contractivity now give

<a id="equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots"></a>

$$
\left\|\sum_C\alpha_C P_C(t)\right\|\le L(s).
\tag{30.5.3}
$$

 Averaging independent signs, and doing so also for the adjoints, gives

<a id="equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots-2"></a>

$$
\sum_C\|P_C x\|^2\le L(s)^2\|x\|^2,\qquad
     \left\|\sum_C P_C x_C\right\|^2
                         \le L(s)^2\sum_C\|x_C\|^2.
\tag{30.5.4}
$$

 Both inequalities tensor with the identity in every Hilbert space. In particular summing analytic solutions on the groups will cost only a constant depending on $s$.

<a id="part-critical-values-on-separate-parts-of-a-solution-on-a-single-group"></a>

#### (iii) A solution on a single group

Let $\Omega$ be a nonempty connected component of $\{z:|p_0(q(z))-c|<s\}$. It is simply connected by the maximum principle applied on Jordan curves. Work in a disk coordinate of $\Omega$, using the corresponding compositions of $A,F,q$ and $P=P_C(q)$. The goal is a bounded analytic column $Y_C$ with

<a id="equation-critical-values-on-separate-parts-of-a-a-solution-on-a-single-group"></a>

$$
A Y_C=P,\qquad
                Y_C=(I_m\otimes P)Y_C P.
\tag{30.5.5}
$$

 Use the disk partition [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) for $p_C\circ q$. Its scale is small enough for the dichotomy [§30.3(ix)](#subsection-uniform-matrix-inverses-on-branched-covers-where-to-use-each-local-inverse) with just the critical values in [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition). Specifically, set $r_0=1/(8C_0)$ for the frozen inverse constant $C_0=C_0(\delta)$. Some $\tau>0$ depending only on $r_0,\epsilon$ ensures that a connected image in the parameter disk of oscillation under $p_C$ less than $\tau$ lies in a pseudohyperbolic disk of radius $r_0$ about one such critical value, or stays at pseudohyperbolic distance at least $\eta=r_0/4$ from all of them. To see this, otherwise center at a critical value approached within $\eta$ and pass to a normal limit. That limit is nonconstant by [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition), but takes the same value on at least one point of every radius between $r_0/3$ and $2r_0/3$, by connectedness and compactness. This is impossible.

Take the partition oscillation less than $\tau/8$, and enlarge each support to the preimage of an open Euclidean disk of radius $\tau/4$ centered at an image point of the support. Each connected component is simply connected and has the dichotomy. For the first alternative take the full frozen inverse from [(30.3.6)](#equation-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend) on the component and multiply on the right by $P$. For the second alternative the roots in $C$ admit individual holomorphic labels there. Indeed they are simple, their number is constant, and they continue on all paths by properness of $B$ and the strict outer margin. Solve the scalar row equation on each branch by disk corona after conformal parametrization. Form the column of their spectral values, extended by zero on the other generalized root spaces. It is holomorphic by the spectral projections for the individual simple roots. It is uniformly bounded by the same sublevel argument as [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots), with radius $\min(r,\eta/2)$. Every sublevel component inside $C$ maps properly onto the parameter disk of that radius, without critical points. It therefore contains one simple root. Give it the corresponding constant column and give all other components zero. No regularity of the roots outside $C$ is needed.

Both local columns $\Psi_\nu$ satisfy $A\Psi_\nu=P$. For their partition average $\Psi$, the derivative $L=\partial_{\bar z}\Psi$ in the disk coordinate satisfies $AL=0$ because $P$ is holomorphic, and is bounded by a constant times the gradient sum of [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic). The exterior correction [(30.3.10)](#equation-uniform-matrix-inverses-on-branched-covers-the-correction-works-for-matrix-columns) applies without any change to $L$. It uses a measurable commuting pointwise inverse $D$ obtained from disk division in $w$, solves $\partial_{\bar z}V=D\wedge L$ with uniform norm by the disk lemma, and gives $A(\Psi-\iota_A V)=P$. Compress this analytic column on the left by $I_m\otimes P$ and the right by $P$. Commutation with the entries of the row and [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots) give [(30.5.5)](#equation-critical-values-on-separate-parts-of-a-a-solution-on-a-single-group) with the required bounds in the original coordinate.

<a id="part-critical-values-on-separate-parts-of-assembly-and-application"></a>

#### (iv) Assembly and application

Now $\sum_C Y_C$ on $\Omega$ solves the full equation with a uniform bound by [(30.5.4)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots-2)–[(30.5.5)](#equation-critical-values-on-separate-parts-of-a-a-solution-on-a-single-group). Use a disk partition for $p_0\circ q$ with oscillation $<s/2$, taking $c$ to be an image point of each support. The construction on the components of its enlarged neighborhood gives local full solutions. The same exterior correction, now with $P=I$, proves [(30.5.2)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition-2).

Consequently in [(11.5.46)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-allowed-laws)–[(11.5.47)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-allowed-laws-2) one may impose [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition) in place of [(11.5.46)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-allowed-laws), on either finite Blaschke product in that result. On the $q_i$ side this uses [(11.5.51)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-the-inverse-and-the-two-possible-2) with the variables exchanged. The number of factors in [(11.5.47)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-allowed-laws-2) and the aperture remain fixed. The argument does not replace a general conditional measure by one of the permitted mixtures.

<a id="part-critical-values-on-separate-parts-of-separation-from-the-global-hypothesis"></a>

#### (v) Separation from the global hypothesis

Here is a sequence for which $p_0(t)=t,\ s=1/100$ work and there is at most one distinct critical value per component in [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition), while the global [(11.5.46)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-allowed-laws) cannot hold with any uniform positive oscillation. For $j=14,\ldots,J$ take $h_j=2^{-j}$, and prescribe the targets

<a id="equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis"></a>

$$
(1-h_j)\exp(i k h_j),\qquad 0\le k h_j\le 1/100,
         \quad k\text{ a nonnegative integer}.
\tag{30.5.6}
$$

 Fix this finite list for now and write it as $(1-h_l)e^{i\theta_l}$, $1\le l\le n$, reindexing the depths. Let $\alpha_l>0$ be such that, with $x_l=\sqrt{\alpha_l^2+2\alpha_l}$,

$$
e^{-x_l}\frac{x_l-\alpha_l}{x_l+\alpha_l}=1-h_l.
$$

 The expression decreases continuously from one to zero since $x_l$ and $\alpha_l/x_l$ increase. In particular $\alpha_l\le\frac12(-\log(1-h_l))^2<10^{-7}$. For integers $M\to\infty$ choose $\xi_l\in\mathbb T$ with $\xi_l^M=e^{i\theta_l}$ tending to distinct fixed points on the circle, and set

<a id="equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis-2"></a>

$$
r_l=e^{-\alpha_l/M},\qquad
 B_M(w)= w^M\prod_{l=1}^n
               \frac{r_l-\bar\xi_l w}{1-r_l\bar\xi_l w}.
\tag{30.5.7}
$$

 In the chart $w=\xi_l e^{-x/M}$ on the right half-plane, $B_M(w)$ converges uniformly on compacta to

$$
e^{i\theta_l} e^{-x}(x-\alpha_l)/(x+\alpha_l).
$$

 The derivative converges as well, and the limit derivative has a simple zero at $x_l$, by direct differentiation. Thus there is a critical point in this chart with $x\to x_l$, of value tending to the prescribed target. These $n$ simple critical points and zero of multiplicity $M-1$ exhaust the critical points in the disk. Indeed $wB_M'(w)/B_M(w)>0$ on the circle, so the argument principle gives $M+n-1$. Choose one sufficiently large $M$ for each $J$ so the values are within pseudohyperbolic distance $1/20$ of the targets and the following separation holds.

All the new critical values are within $1/40$ of 1. Each new critical point is in the angular sector containing $\xi_l$ between the consecutive rays $M\arg w=(2k+1)\pi$. These sectors are distinct for large $M$. On every separating ray the image is within $1/20$ of the segment $[-1,0]$. To see this, the angular distances from $\xi_l$ are at least $3/M$. For $0\le u\le1$ and angles of absolute value at least $3/M$ in $[-\pi,\pi]$, $|1-u e^{i\phi}|\ge 1/M$ for large $M$ by minimizing over $u$. Thus a factor in [(30.5.7)](#equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis-2) differs from one by at most $2M(1-r_l)\le2\alpha_l$. At most one center can be within a fixed small angular distance of the ray, chosen in terms of the minimum separation of the fixed limiting points (for one point omit this restriction). For all others the sum of the differences tends uniformly to zero with $M$ for this fixed list. Telescoping gives the assertion. Therefore any parameter disk of radius $2s$ meeting a new critical value misses the images of all separating rays, including zero. A component in [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition) can contain at most one new critical point, and no point over zero in this case. All remaining parameter disks can contain at most the critical value zero.

Finally, for a Schur function $p$,

<a id="equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis-3"></a>

$$
\int_{\mathbb D}(1-|t|^2)|p'(t)|^2\,dA(t)\le C
\tag{30.5.8}
$$

 by its Taylor coefficients. Oscillation at least $\epsilon$ on the pseudohyperbolic half-disk about $a$ forces the part of this integral on the disk of radius $3/4$ to be at least $c\epsilon^2(1-|a|)$. Center at zero by an automorphism, use a derivative lower bound on a segment in the half-disk and the mean inequality on a Euclidean disk of radius $1/8$, and use conformal invariance of $|p'|^2 dA$. The enlarged disks for the actual new critical values have uniformly bounded overlap. Indeed they lie in fixed pseudohyperbolic disks of radius less than $9/10$ about the targets. Depths in such a disk are comparable to the center depth and angular distance is $O(h_j)$. This gives boundedly many possible levels at a point and boundedly many targets per level. But the sum of depths of the actual new critical values is bounded below by $c(J-13)$. Thus any global oscillation in [(11.5.46)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-allowed-laws) is $O((J-13)^{-1/2})$. The choice of $M$ after $J$ affects none of the constants in [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition)–[(30.5.2)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition-2).

This construction separates two sufficient conditions. It gives no lower bound on the inverse norm itself.

<a id="proposition-two-finite-covers-with-different-local-choices-of-coordinate"></a>

### Proposition 30.5.2. Two finite covers with different local choices of coordinate

Use the disk tools in [§30.3](#section-uniform-matrix-inverses-on-branched-covers), the product Koszul estimate from [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses) and [Proposition 11.4.1](semigroup-curves-and-concentrated-measures.md#proposition-concentrated-densities-on-the-numerical-semigroup-curves), [Proposition 11.5.9](semigroup-curves-and-concentrated-measures.md#proposition-all-widths-for-inner-fibers-and-an-interchange-of-the) and [Proposition 30.5.1](#proposition-critical-values-on-separate-parts-of-a-blaschke-cover).

<a id="part-two-finite-covers-with-different-local-the-equation-and-a-pointwise-bound-in-every-exterior-degree"></a>

#### (i) The equation and a pointwise bound in every exterior degree

Take two nonconstant finite Blaschke products $a(z),b(w)$. For a bidisk algebra row with $\delta\le |F|\le1$ put

<a id="equation-two-finite-covers-with-different-local-choices-the-equation-and-a-pointwise-bound"></a>

$$
A(t)=F(\mathcal Z_a(t)\otimes I,I\otimes\mathcal W_b(t)),
    \qquad E=K_a\otimes K_b,\quad t\in\mathbb D.
\tag{30.5.9}
$$

 The matrices are multiplication by the indicated variables in the respective Wold frames. For every $t$, the Koszul complex of $A(t)$ on $E$ is exact. In exterior degrees zero and one there is a right inverse on cycles of norm $C_*(\delta)$ independent of the cover degrees and row length. The differential has norm at most one in each exterior degree.

Indeed on $H^2(\mathbb D^2)$, if $Dh=0$ for $D=\iota_F$, a lift is

$$
H_z\wedge h + D P^w_{<0}(B\wedge h)
             =H_w\wedge h-DP^w_{\ge0}(B\wedge h),
$$

 with the notation of [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses). The two expressions have respectively nonnegative $z$ and $w$ indices, because $B\wedge h$ has no strictly negative pair. Applying $D$ gives $h$. Wedging by a bivector on arbitrary exterior degree may cost a dimension factor. We need only degrees zero and one below, for which wedging by a bivector has norm at most its Hilbert norm (a one-vector wedge can be placed on the left). Accordingly use $C_*(\delta)$ for degrees zero and one, and $C_*(m,\delta)$ in other degrees.

Here is the quotient argument with this convention. If the complex has this bound on the relevant degrees, and $T$ is an isometry commuting with the entries, pass to the quotient by its range, using the orthogonal quotient norm. A quotient cycle has a minimal lift $u$ with $Du=Tv$, where $Dv=0$, $\|v\|\le\|u\|$. For degree zero use $v=0$. Solve $Dx=v$, then solve $Dy=u-Tx$. The class of $y$ is the required lift at cost at most $C(1+C)$. Both quotient and differential here act degree by degree. Apply this first to multiplication by $\beta_t\circ a$, then by $\beta_t\circ b$, still an isometry on the remaining product since it acts on the other variable. The two orthogonal quotients identify with $E$ through the normalized reproducing kernels in the two Wold variables as in [§30.3(iv)](#subsection-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend-on-the-degree). Compression of the differential gives exactly [(30.5.9)](#equation-two-finite-covers-with-different-local-choices-the-equation-and-a-pointwise-bound), proving the bound with the indicated degree convention.

In particular a holomorphic right inverse for $A$ can be glued from bounded local ones on labels of a partition [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic). In a disk coordinate, if $A\Psi=P$ for an analytic matrix $P$ and $L=\partial_{\bar t}\Psi$, then $AL=0$. Solve $\iota_A H=L$ by the minimal Hilbert lift on degree-one cycles, a measurable operator of norm at most $C_*(\delta)$ on cycles. For instance it is given by the pointwise limit of regularized pseudoinverses. Apply [§30.3(viii)](#subsection-uniform-matrix-inverses-on-branched-covers-an-integral-and-a-sublevel-interpolation) to $\partial_{\bar t}V=H$ and take $\Psi-\iota_A V$. The correction uses no pointwise commuting inverse for [(30.5.9)](#equation-two-finite-covers-with-different-local-choices-the-equation-and-a-pointwise-bound).

<a id="part-two-finite-covers-with-different-local-a-finite-sequence-of-subdivisions"></a>

#### (ii) A finite sequence of subdivisions

A region consists of two domains $T\subset T^+$ in the parameter disk with finitely many constraints

<a id="equation-two-finite-covers-with-different-local-choices-a-finite-sequence-of-subdivisions"></a>

$$
|p_j(t)-c_j|<s_j,\qquad |p_j(t)-c_j|<2s_j,
\tag{30.5.10}
$$

 respectively, where $p_j$ are scalar Schur functions and $0<s_*\le s_j<1/16$. Use a connected component for the first list and the containing component for the second. Initially both are the whole disk. A state also records two components $X$ of $a^{-1}(T^+)$, $Y$ of $b^{-1}(T^+)$. All domains here are simply connected by the maximum principle applied to each constraint on a Jordan curve. Each component in the source maps properly onto $T^+$ by its respective finite product. At $t\in T$, the pseudohyperbolic disk of radius $s_*/4$ lies in $T^+$ by Schwarz–Pick and connectedness.

The following stopping and subdivision rules suffice.

- Stop if $T$ lies in a pseudohyperbolic disk of radius $r_0=1/(8C_*)$ (enlarge $C_*$ to at least one).

- Stop if $a$ has no critical point in $X$, or if $b$ has none in $Y$. The choice of side may vary by state.

- Otherwise choose a new $p,s$ as in [(30.5.10)](#equation-two-finite-covers-with-different-local-choices-a-finite-sequence-of-subdivisions), possibly depending on the state. Require the same rules to succeed for every $c\in p(T)$, each component of $T\cap\{|p-c|<s\}$ and the containing component of $T^+\cap\{|p-c|<2s\}$, with all pairs of new source components lying in $X,Y$. Only nonempty domains are used.

If the number of subdivisions along any path is at most $d$, then

<a id="equation-two-finite-covers-with-different-local-choices-a-finite-sequence-of-subdivisions-2"></a>

$$
A(t)U(t)=I_E,\qquad \|U\|_{H^\infty}\le C(\delta,s_*,d).
\tag{30.5.11}
$$

 This gives [(11.5.50)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-the-inverse-and-the-two-possible) with $q=a,\ B=b$, and also in the opposite order, by [(11.5.51)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-the-inverse-and-the-two-possible-2) and disk lifting. It allows the full arbitrary width conclusions of [Proposition 11.5.9](semigroup-curves-and-concentrated-measures.md#proposition-all-widths-for-inner-fibers-and-an-interchange-of-the) for such a pair. There is no claim of a bound independent of $d$ or $s_*$.

<a id="part-two-finite-covers-with-different-local-proof-of-the-subdivision-rule"></a>

#### (iii) Proof of the subdivision rule

Use $P_X(t),P_Y(t)$ for the spectral projections onto the roots over $t$ in the two components. Put $P=P_X\otimes P_Y$. We prove on $T$ a holomorphic solution

<a id="equation-two-finite-covers-with-different-local-choices-proof-of-the-subdivision-rule"></a>

$$
AU=P,\qquad U=(I_m\otimes P)UP.
\tag{30.5.12}
$$

 The projections are holomorphic by local spectral contours, and the estimates [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots)–[(30.5.4)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots-2) apply to the entire list of components over $T^+$, using radius $s_*/4$. For all pairs both square estimates follow by tensoring the individual analysis and synthesis operators. In particular their constants depend only on $s_*$.

For the small disk stop take a full right inverse at the center and use the Neumann correction as in [(30.3.6)](#equation-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend). Here $A$ is an analytic contraction by the pointwise compression above. Compress the resulting column by $P$ as in [(30.5.12)](#equation-two-finite-covers-with-different-local-choices-proof-of-the-subdivision-rule), using commutation of $P$ with every entry of $A$.

For the second stop suppose $a$ unramified in $X$. The proper map $a:X\to T^+$ is a conformal isomorphism by simple connectivity. Write $x$ for its inverse. On the simply connected domain $Y$ solve

$$
F(x(b(w)),w)h(w)=1
$$

 by disk division with the uniform scalar corona bound. For $t\in T$, use the corresponding column of functions of $\mathcal W_b(t)$ with the germ of $h$ at roots in $Y$ and zero at all other roots, including multiplicities. This is holomorphic in $t$ by local functional calculus. Its norm is uniformly bounded by disk interpolation on $\{\rho(b(w),t)<s_*/4\}$ as in [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots), prescribing $h$ on the part in $Y$, zero elsewhere. The resulting column tensored with $P_X(t)$ solves [(30.5.12)](#equation-two-finite-covers-with-different-local-choices-proof-of-the-subdivision-rule). Indeed $x(b(w))$ equals $x(t)$ modulo $b(w)-t$ near each root in $Y$. Thus substitution at multiple roots uses the whole jet and the equation holds. The case of $b$ unramified interchanges the two variables.

At a subdivision use [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) on the new $p$ in a conformal disk coordinate of $T$, with oscillation $<s/2$. For a label take $c$ to be a point in its image. On each component of the resulting enlarged neighborhood $\{|p-c|<s\}\cap T$ the inductive columns for all the new source pairs sum to a solution of $AU=P$. This follows from additivity of spectral projections, and the norm is bounded by [(30.5.12)](#equation-two-finite-covers-with-different-local-choices-proof-of-the-subdivision-rule) and the two tensor square estimates, independently of the number of pairs. Glue these local choices by the degree-one correction after [(30.5.9)](#equation-two-finite-covers-with-different-local-choices-the-equation-and-a-pointwise-bound), then compress by $P$. This proves [(30.5.12)](#equation-two-finite-covers-with-different-local-choices-proof-of-the-subdivision-rule) with a constant depending only on the stated data and remaining depth. At the initial state it proves [(30.5.11)](#equation-two-finite-covers-with-different-local-choices-a-finite-sequence-of-subdivisions-2).

For example take angularly separated regions for the two critical value sets, with Euclidean distance at least $h>0$. The first subdivision with $p(t)=t,\ 4s<h$ always leads to a regular side. Either list may be extremely dense within its own region. The next section tests what happens if the difficult regions coincide.

<a id="part-two-finite-covers-with-different-local-a-family-defeating-every-fixed-subdivision-budget"></a>

#### (iv) A family defeating every fixed subdivision budget

Write $H=1/100$, $h_j=2^{-j}H$. In the parameter disk take the points

<a id="equation-two-finite-covers-with-different-local-choices-a-family-defeating-every-fixed-subdivision"></a>

$$
u_{jk}=(1-h_j)e^{i(k+1/2)h_j},\qquad
        0\le j\le J,\quad 0\le k<2^j.
\tag{30.5.13}
$$

 There is a finite Blaschke product $a_J$ with a distinguished sheet off disjoint radial slits from each of these points to the circle, with every slit starting at a simple branch point incident to the distinguished sheet. To construct it, take a main disk and one auxiliary disk for each slit. Cut the main disk at all the slits, each auxiliary disk only at its own slit, and identify the opposite banks crosswise by equality of the target coordinate. The angles of the slits are distinct. Use the square root of the centered target coordinate at the tip of each slit. These charts give a connected surface with a finite proper holomorphic map to the disk. Properness follows also from the finite covering by ordinary or two-sheeted local models above small compact disks. The surface is simply connected. For example, trim all sheets to a closed concentric disk containing every tip in its interior. With $n$ slits the Euler characteristic is $(n+1)-n=1$ by lifting a triangulation with the tips as vertices. The compact connected orientable surface has nonempty boundary and hence is a disk by surface classification. Any loop is in one such truncation. By uniformization the open surface is a disk, since the bounded nonconstant projection rules out the plane and sphere. The proper disk map in this coordinate is a finite Blaschke product. Indeed divide out its finitely many zeros and use that the modulus tends uniformly to one at the boundary, applying the maximum principle to the zero-free quotient and its reciprocal.

For a dyadic subinterval $I$ of $(0,H)$ of length $h=h_j$ and $j+L\le J$, put

<a id="equation-two-finite-covers-with-different-local-choices-a-family-defeating-every-fixed-subdivision-2"></a>

$$
R(I,L)=\{t:\arg t\in I,\quad
                       2^{-L-1}h<1-|t|<2h\}.
\tag{30.5.14}
$$

 Use open intervals. The tips at levels $j,\ldots,j+L$ inside this angle interval all belong to this rectangle. Coarser slits run at its edges or outside, while deeper ones miss it. The distinguished part over the rectangle minus slits is connected, since inside the rectangle all slits can be passed toward the interior of the disk. Adjoining their tips preserves connectedness. Call this set of points on the cover $M(I,L)$. Under inclusion of such rectangles by dyadic descent and $j'+L'\le j+L$, the smaller distinguished set is contained in the larger. In particular any component containing the larger one contains the critical points of the smaller one as well.

For each $L'\ge1,\ s_*>0$ there is $L>L'$, independent of $I$, such that for every scalar Schur $p$, some dyadic descendant $I'$ of positive relative generation at most $L-L'$ has

<a id="equation-two-finite-covers-with-different-local-choices-a-family-defeating-every-fixed-subdivision-3"></a>

$$
\operatorname{osc}_{R(I',L')}p<s_* .
\tag{30.5.15}
$$

 To verify this, center at $v=(1-h)e^{i\,\mathrm{mid}(I)}$ and use the coefficient integral [(30.5.8)](#equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis-3) in that coordinate, equivalently

$$
\int (1-\rho(v,t)^2)|p'(t)|^2\,dA(t)\le C .
$$

 If the oscillation on a rectangle of width $h'=|I'|$ is at least $s_*$, a path of length at most $C h'$ in the rectangle gives a derivative at least $c s_*/h'$. On a disk of radius $2^{-L'-4} h'$ at that point the integral of $|p'|^2$ is at least $c(L')s_*^2$ by the mean inequality. There $1-\rho(v,t)^2\ge c(L') h'/h$ by the explicit formula. These disks have overlap $O_{L'}(1)$ over all the rectangles in question, since depth determines width up to a fixed factor and each generation has disjoint angle intervals before enlargement. If every rectangle failed [(30.5.15)](#equation-two-finite-covers-with-different-local-choices-a-family-defeating-every-fixed-subdivision-3), summing the costs would give $c(L')s_*^2(L-L')\le C(L')$. Choose $L$ larger.

Start with $L_0=1$, and choose $L_{r+1}$ from [(30.5.15)](#equation-two-finite-covers-with-different-local-choices-a-family-defeating-every-fixed-subdivision-3) with $L'=L_r$. For any fixed $s_*,d$, take $J\ge L_d$ and set $a=b=a_J$. At the root, both components contain the distinguished set of $R((0,H),L_d)$. Suppose $r>0$ steps remain and a rectangle of parameter $L_r$ lies in $T$ with both source components containing its distinguished sets. A proposed new $p$ has a subrectangle [(30.5.15)](#equation-two-finite-covers-with-different-local-choices-a-family-defeating-every-fixed-subdivision-3) with parameter $L_{r-1}$. For $c$ its value at an interior point the entire subrectangle lies in one component of the required smaller constraint. Choose both source components containing the distinguished parts over it. They lie in the previous components by nesting. At every stage a critical point remains in each component, and the target rectangle cannot fit inside a disk of radius $r_0$. For example along a common radius compare depths $h,h/2$; their pseudohyperbolic distance is at least $1/3$, whereas a disk of radius $1/8$ has diameter at most $1/4$. This gives a path defeating both stopping rules after $d$ steps.

The same obstruction applies to any **fixed** [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition) constants for these covers. Indeed one first uses $p_0,s$ in [(30.5.10)](#equation-two-finite-covers-with-different-local-choices-a-finite-sequence-of-subdivisions). Next choose $p_X$ from [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition) and a sufficiently small fixed second radius depending on $\delta,\epsilon$. The dichotomy in [Proposition 30.5.1](#proposition-critical-values-on-separate-parts-of-a-blaschke-cover) applies on the enlarged target component of oscillation at most four times that radius. Either the smaller domain is in a frozen disk or the new source component in $X$ is unramified. Thus [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition) would yield depth two with a uniform lower bound on radii, contrary to the construction for large $J$. Rotating one copy by $\pi$ in the target therefore also gives examples covered by [(30.5.11)](#equation-two-finite-covers-with-different-local-choices-a-finite-sequence-of-subdivisions-2) for separated critical values, even though neither side separately has uniform [(30.5.1)](#equation-critical-values-on-separate-parts-of-a-a-local-sufficient-condition).

This counterexample concerns the method of subdivision only. It does not assert any growth of the actual inverse cost for $a=b=a_J$.

<a id="proposition-correlated-poisson-tests-for-a-determinant"></a>

### Proposition 30.5.3. Correlated Poisson tests for a determinant (conditional)

As in [Proposition 9.5.7](curves-graphs-and-singular-inner-functions.md#proposition-scalar-factors-at-all-projection-heights), assume the non-strict endpoint $S_z\le1$ for pairs of gap $\delta$ and $d>0$ in [(8.6.18)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2), with a sequence [(8.6.20)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4) norming $d$. The latter condition is stronger than the consequences of failure derived here. We retain the original bounded determinant $B$ and the physical functions $S(t,w)=P_t^z\sigma(w)$, $H(t,w)=P_t^z B(w)$. Use the notation $\ell_b(t)=\log(1/\rho(b,t)^2)$ with normalized area, and Poisson densities $P_b,P_c$ relative to normalized Haar.

<a id="part-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound"></a>

#### (i) Joint localizations with one bound

Take any finite list of pairs $b_i,c_i$ in the disk with coefficients $\alpha_i\ge0$ satisfying

<a id="equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound"></a>

$$
\sum_i\alpha_i P_{b_i}(\zeta)P_{c_i}(w)\le1
                                      \quad\text{on }\mathbb T^2.
\tag{30.5.16}
$$

 The centers on the two axes need not be independent. Take bidisk algebra functions $T_i$ with

<a id="equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-2"></a>

$$
|T_i|\le C,\qquad |\Im T_i|\le\eta\to0,\qquad
   T_i(b_i,w)=T_i(z,c_i)=0.
\tag{30.5.17}
$$

 A single constant $C$ works on the whole list along the sequence. One may omit the first zero if $b_i=0$, the second if $c_i=0$. The example of interest is $T_i=(1-Q_{b_i})(1-R_{c_i})$ with the two filters of [(9.5.40)](curves-graphs-and-singular-inner-functions.md#equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate) and [(9.5.44)](curves-graphs-and-singular-inner-functions.md#equation-scalar-factors-at-all-projection-heights-first-norm-recovery-on-one-or-2). These factors can be omitted on the corresponding zero centers as above. Each factor selects the part not yet recovered from that coordinate. Define

$$
\begin{aligned}
  N_i(t)&=\int P_{c_i}(w)|T_i(t,w)|^2 |S(t,w)|\,dm(w),\\
  d\lambda_{it}(w)&=N_i(t)^{-1}P_{c_i}(w)|T_i(t,w)|^2
                                            |S(t,w)|\,dm(w),\\
  \int f\,d\Lambda
        &=\sum_i\alpha_i\int_{\mathbb D}\ell_{b_i}(t)
                                   N_i(t) f(i,t)\,dA(t).
 \end{aligned}
$$

 Ignore zero fibers, and use zero ratios at zeros of $S$. Then

<a id="equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-3"></a>

$$
\boxed{\quad
 \int\left\|S'/S\right\|_{L^1(\lambda_{it})}^2d\Lambda=o(1),
 \qquad
 \int\left(\left\|S'/S\right\|_{L^2(\lambda_{it})}^2+
             \|\bar\partial H\|_{L^2(\lambda_{it})}^2\right)
                                     d\Lambda\le C'.\quad}
\tag{30.5.18}
$$

 Here $S'$ and $\bar\partial H$ are in $t$. The estimates hold simultaneously over all choices, even with unboundedly many distinct radii. If the captured mass satisfies

<a id="equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-4"></a>

$$
M=\sum_i\alpha_i
       \int P_{b_i}P_{c_i}|T_i|^2|\sigma|\,dm_2,\qquad
                                      \liminf M>0,
\tag{30.5.19}
$$

 then for every fixed $p>2$

<a id="equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-5"></a>

$$
\int\|\bar\partial H\|_{L^p(\lambda_{it})}^2
                                   d\Lambda\longrightarrow\infty.
\tag{30.5.20}
$$

 Thus a bounded conditional higher moment after **any** such localization can hold only on tests capturing vanishing mass.

<a id="part-correlated-poisson-tests-for-a-determinant-proof"></a>

#### (ii) Proof

Let $\phi_b$ be a disk automorphism taking zero to $b$. For each $i$ pull back $\sigma T_i^2,\tau T_i^2$ by $(\phi_{b_i},\phi_{c_i})$. Call the results $\sigma_i,\tau_i$. They belong to $Z_1^+,W_1^+$ respectively by [(30.5.17)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-2), since the appropriate analytic section vanishes at the new origin. For a fixed center Hardy composition follows by approximation or Poisson integration, with no uniform norm claimed before the summation. In particular the extension in the first variable is the pullback of $T_i(t,w)^2 S(t,w)$.

Write $F_i,B_i$ for the same pullbacks of $F,B$, without the factors $T_i^2$. These satisfy the full parent bounds and [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual) with the original disk constants. The adjusted one-sided inverses in [Proposition 9.5.7](curves-graphs-and-singular-inner-functions.md#proposition-scalar-factors-at-all-projection-heights) also pull back, giving $B_i'$ of norm $\le d+o(1)$ at their original, slowly growing budgets. By [(30.5.16)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound) and the phase estimate in [Proposition 9.5.7](curves-graphs-and-singular-inner-functions.md#proposition-scalar-factors-at-all-projection-heights),

<a id="equation-correlated-poisson-tests-for-a-determinant-proof"></a>

$$
\begin{aligned}
   &\sum_i\alpha_i\|\sigma_i\|_1=M\le C^2,\qquad
        \sum_i\alpha_i\|\sigma_i-\tau_i\|_1=o(1),\\
   &\sum_i\alpha_i\|B_i'\sigma_i-d|\sigma_i|\|_1=o(1),\qquad
        \sum_i\alpha_i\int B_i\sigma_i\,dm_2=dM+o(1).
 \end{aligned}
\tag{30.5.21}
$$

 Indeed $|T_i^2-|T_i|^2|\le2C\eta$ and the difference from the unadjusted pairing costs at most the adjustment budget times the summed first-norm discrepancy. The latter still tends to zero after that multiplication by the original slow choice of budgets.

We may therefore use [(9.5.50)](curves-graphs-and-singular-inner-functions.md#equation-scalar-factors-at-all-projection-heights-normalization-by-the-actual-first-norm) on these data, homogeneously and summed with weights $\alpha_i$. To spell out uniformity, let $m_i=\|\sigma_i\|_1$, omitting zero terms. The weighted sum of $(d+o(1))m_i-\Re\int B_i'\sigma_i$ is $o(1)$, with the summands nonnegative. The same holds for the discrepancies times the adjustment budget. Outside indices of total weighted mass $o(1)$ their ratios to $m_i$ are uniformly $o(1)$, by choosing a threshold tending to zero slowly. There the normalized data norm $d$ for the **unadjusted** determinants, so [(9.5.50)](curves-graphs-and-singular-inner-functions.md#equation-scalar-factors-at-all-projection-heights-normalization-by-the-actual-first-norm) is uniform by the sequence form of that assertion. The omitted terms cost $O(\sum_{\rm omitted}\alpha_i m_i)$ by the elementary Green bound on $\int\ell |f'|^2/|f|$ for scalar $H^1$. Indeed $\Delta |f|=|f'|^2/|f|$ off zeros, with the needed inequality by regularization. In particular this argument needs no positive lower bound for $M$. Conformal change gives

<a id="equation-correlated-poisson-tests-for-a-determinant-proof-2"></a>

$$
\sum_i\alpha_i\int\ell_{b_i}(t)
    \frac{\big(\int P_{c_i}|\partial_t(T_i^2 S)|\,dm\big)^2}
         {N_i(t)}\,dA(t)=o(1).
\tag{30.5.22}
$$

For removal of the derivative of $T_i$, use

<a id="equation-correlated-poisson-tests-for-a-determinant-proof-3"></a>

$$
\sum_i\alpha_i\int\ell_{b_i}\int P_{c_i}|T_i'|^2 |S|\,dm\,dA
                                                        =O(\eta^2).
\tag{30.5.23}
$$

 For each fixed $w$, center the disk at $b_i$. The derivative measure of $T_i$ in this coordinate with density $\ell_0 |(T_i\circ\phi_{b_i})'|^2$ has Carleson norm $O(\eta^2)$ by Green applied to the square of the bounded harmonic imaginary part at arbitrary centers, as in [(9.5.51)](curves-graphs-and-singular-inner-functions.md#equation-scalar-factors-at-all-projection-heights-a-necessary-loss-of-every-higher). The one-variable embedding on the outer factor of the recentered $S$ bounds the integral by $C\eta^2\int P_{b_i}|\sigma|\,dm_z$. Sum using [(30.5.16)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound). The embedding used here also follows directly by bounding the level sets of a Hardy function by tents of the level sets of its nontangential maximal function and integrating the squared levels. Now Cauchy–Schwarz in $w$ bounds the derivative error in [(30.5.22)](#equation-correlated-poisson-tests-for-a-determinant-proof-2) by a constant times [(30.5.23)](#equation-correlated-poisson-tests-for-a-determinant-proof-3), proving the first estimate in [(30.5.18)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-3). The second follows from the scalar Green bound for $S$ itself and the same Carleson argument with the uniformly bounded harmonic $H$, dropping $|T_i|^2$ at a constant cost and then using [(30.5.16)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound).

Finally Green at $b_i$ for the product of $H$ and $T_i^2 S$, with $T_i^2 S$ zero at $b_i$, gives

<a id="equation-correlated-poisson-tests-for-a-determinant-proof-4"></a>

$$
dM+o(1)=
 \sum_i\alpha_i\int \ell_{b_i}
         \int P_{c_i}(\bar\partial H) T_i^2 S'\,dm\,dA .
\tag{30.5.24}
$$

 The derivative error is $o(1)$ by [(30.5.23)](#equation-correlated-poisson-tests-for-a-determinant-proof-3) and [(30.5.18)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-3). Boundary limits and absolute convergence for each summand follow as for [(9.5.51)](curves-graphs-and-singular-inner-functions.md#equation-scalar-factors-at-all-projection-heights-a-necessary-loss-of-every-higher), in the centered disk. Interpolate the first two estimates for $S'/S$ in [(30.5.18)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-3) to get vanishing with any conditional exponent strictly between one and two. Hölder in $w$, followed by Cauchy–Schwarz for $\Lambda$, gives [(30.5.20)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-5).

This establishes a necessary obstruction after changing the conditioning scale on both axes. It leaves open how to choose centers and masks capturing positive mass with a bounded moment as in [(30.5.20)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-5), or how to rule out the case $d=0$ under failure.

<a id="part-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment-obstruction"></a>

#### (iii) A stronger version for the moment obstruction

For [(30.5.20)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-5) alone the separate restrictions on the centers and the size of the multipliers can be relaxed substantially. Use arbitrary finite lists and analytic algebra functions $h_i$ with the zeros required for $T_i$ in [(30.5.17)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-2). Set $p_i=\alpha_i P_{b_i}P_{c_i}$ on the torus. Suppose

<a id="equation-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment"></a>

$$
\begin{aligned}
    &M=\int\sum_i p_i|h_i|\,|\sigma|\,dm_2,\qquad
                  0<\liminf M\le\limsup M<\infty,\\
    &\int\sum_i p_i |h_i|\,|\sigma-\tau|\,dm_2=o(1),\\
    &\int\sum_i p_i |h_i|\,|B'\sigma-d|\sigma||\,dm_2=o(1),
       \qquad
     \int\sum_i p_i|h_i-|h_i||\,|\sigma|\,dm_2=o(1).
 \end{aligned}
\tag{30.5.25}
$$

 In the third line the first absolute value after the multiplier is the modulus of $B'\sigma-d|\sigma|$. Require also that the second line times the original adjustment budget tends to zero. For example, the first two error bounds including this extra requirement are automatic if $\sum_i p_i|h_i|\le C$ pointwise. No separate bound on $\sum_i p_i$, no uniform bound on $\|h_i\|_\infty$ and no interior near-reality assumption are imposed.

Use $|h_i|$ instead of $|T_i|^2$ in the definitions of $N_i,\lambda_{it},\Lambda$. Then **[(30.5.20)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-5) still holds**. In place of $S'/S$ use

<a id="equation-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment-2"></a>

$$
\partial_t(h_i S)/(h_i S).
\tag{30.5.26}
$$

 Indeed [(30.5.25)](#equation-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment) gives [(30.5.21)](#equation-correlated-poisson-tests-for-a-determinant-proof) for the transformed densities $(h_i\sigma,h_i\tau)\circ(\phi_{b_i},\phi_{c_i})$. The same proof gives [(30.5.22)](#equation-correlated-poisson-tests-for-a-determinant-proof-2) with $h_i$ in place of $T_i^2$. For the two second moments use the scalar Green estimate and the Carleson embedding **on the product $h_i S$**, so their sum is $O(M)$. In Green's identity retain the full derivative $\partial_t(h_i S)$ and interpolate for [(30.5.26)](#equation-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment-2) directly. This proves the assertion. In particular no estimate on the cost of differentiating the individual $h_i$ is required in this version.

The distinction between [(30.5.18)](#equation-correlated-poisson-tests-for-a-determinant-joint-localizations-with-one-bound-3) and [(30.5.26)](#equation-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment-2) matters for the derivative of the original density. Cancellation with the derivative of an arbitrary multiplier has not been excluded in [(30.5.26)](#equation-correlated-poisson-tests-for-a-determinant-a-stronger-version-for-the-moment-2).

<a id="section-finite-blaschke-covers-and-averaging-in-the-commutant"></a>

## 30.6. Finite Blaschke covers and averaging in the commutant

For a general finite Blaschke cover, matrix division, averaging into the commutant and additive scalar division incur different costs. Allowing powers of the inner derivative in the target leads to an estimate with the coordinate exponent. The number of powers required is part of the conclusion.

<a id="proposition-degree-free-division-for-the-inner-derivative-and-normalized-evaluation"></a>

### Proposition 30.6.1. Degree-free division for the inner derivative and normalized evaluation

Write $C_B$ for the inner factor of the derivative of an arbitrary nonconstant finite Blaschke product $B$. We obtain a uniform transfer

$$
C_B B^{n-1}=F G+B^D H,\qquad D\le K n
$$

 for each fixed $K$. There is no geometric hypothesis on the zeros or critical values. This has a vector version for the full normalized evaluation row of the finite model space. The proof uses a bounded subharmonic function and the Carleson integral of [(36.2.22)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact)–[(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3). [Proposition 30.6.1(iv)](#part-degree-free-division-for-the-inner-spending-critical-factors-for-a-shorter-power-chain) gives a sublogarithmic variant with extra copies of $C_B$.

<a id="part-degree-free-division-for-the-inner-the-normalized-kernel-and-its-curvature"></a>

#### (i) The normalized kernel and its curvature

Use $x$ for either disk coordinate, $y$ for the other, and Euclidean norms. Let $B$ have degree $d\ge1$. Its derivative has no zeros on the circle since there

$$
x B'(x)/B(x)=\sum_{j=1}^d
                       \frac{1-|b_j|^2}{|1-\bar b_j x|^2}>0
$$

 for the zeros $b_j$, with multiplicities. The argument principle gives $d-1$ interior critical points with multiplicity. Factor $B'=C_B O$ by removing those zeros as a finite Blaschke product, so $O$ is regular and zero-free on the closed disk. Use any analytic square root of $O$.

Let $(e_j)_{j=1}^d$ be an orthonormal basis of $K_B=H^2\ominus BH^2$. The entries are rational and regular on the closed disk by the elementary product decomposition in [§30.3(i)](#subsection-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers). Define

$$
L(x)=\frac{1-|B(x)|^2}{(1-|x|^2)|O(x)|},\quad
  h(x)=\frac{(1-|x|^2)|B'(x)|}{1-|B(x)|^2},\qquad
  E(x)=\frac{(e_1(x),\ldots,e_d(x))}{\sqrt{O(x)}} .
$$

 Projection of the disk kernel onto $K_B$ yields

<a id="equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature"></a>

$$
|E|^2=L,\qquad 0<L\le1,\qquad 0\le h\le1,\qquad |C_B|=h L .
\tag{30.6.1}
$$

 Indeed $\sum |e_j(x)|^2=(1-|B(x)|^2)/(1-|x|^2)$, with boundary limit $|B'|$. Apply the maximum principle to the normalized row and Schwarz–Pick to $B$.

For any $p>0$ and the ordinary Laplacian $\Delta=4\partial\bar\partial$, direct differentiation gives

<a id="equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2"></a>

$$
\Delta\log L=\frac{4(1-h^2)}{(1-|x|^2)^2},\qquad
 \Delta L^p\ \ge\ 4p L^p\frac{1-h^2}{(1-|x|^2)^2}.
\tag{30.6.2}
$$

 There is no singular derivative term at critical points since $\log |O|$ is harmonic. In particular $L^p$ is bounded subharmonic even for arbitrarily small fixed $p>0$.

Both $L$ and $h$ are unchanged by replacing $B$ by a postcomposition $a=\phi\circ B$ with any disk automorphism $\phi$. This follows from the derivative formula, since the additional factor $\phi'(B)$ is zero-free on the closed disk and $1-|\phi(B)|^2=|\phi'(B)|(1-|B|^2)$. The corresponding $C_a$ agrees with $C_B$ up to a unimodular constant.

<a id="part-degree-free-division-for-the-inner-a-uniform-integral-over-many-levels"></a>

#### (ii) A uniform integral over many levels

Use normalized area $dA$. The Carleson norm is the supremum of mass on $S_I$ divided by normalized arc length $|I|$, where the box has radial depth $|I|$, including the whole disk. For integers $D,n\ge1$, any $a=\phi\circ B$ as above, $0<r<1,\ p>0$, we have

<a id="equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels"></a>

$$
\boxed{\quad
 \left\|\mathbf1_{\{|a|^D<r\}}\,
       L^p |a|^{n-1}\frac{dA}{1-|x|}\right\|_{\rm Carl}
                 \le C_r(1+p^{-1}+\log^+(D/n)).
 \quad}
\tag{30.6.3}
$$

 Constants are independent of degrees, locations, multiplicities and $\phi$.

For any smooth subharmonic $0\le U\le1$ on the disk the measure $(1-|x|^2)\Delta U\,dA$ has bounded Carleson norm. Indeed after the automorphism centered at any $b$, integrating the radial mean formula up to radius tending to one shows

$$
\int \log(1/|\phi_b(x)|)\Delta U(x)\,dA(x)\le2 .
$$

 For an arc of length $l$, choose $b$ at depth $l$ under its center. On the box $1-|\phi_b(x)|^2\ge c(1-|x|^2)/l$ by the formula for this quantity, and $\log(1/t)\ge(1-t^2)/2$. This proves the estimate. Taking $U=L^p$ and using [(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2) handles the part of [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels) multiplied by $1-h^2$, at cost $C/p$, even on the whole disk and without the $|a|^{n-1}$ factor.

For the part with $h^2$, drop $L^p$. Where $|a|\le1/2$ the estimate follows from the same subharmonic bound with $U=|a|^2$, since $h=(1-|x|^2)|a'|/(1-|a|^2)$. For $|a|>1/2$ use dyadic $k\ge2$ with

$$
1/(2k)<1-|a|\le1/k .
$$

 Only $k\le C_r D$ occur on the indicated sublevel by $1-r\le D(1-|a|)$. On each band,

$$
\frac{h^2}{1-|x|}\le C(1-|x|^2)|(a^k)'|^2,\qquad
     |a|^{n-1}\le e^{-(n-1)/(2k)}.
$$

 The first inequality uses $(1-1/k)^{k-1}\ge e^{-1}$. Apply the same subharmonic bound to $|a^k|^2$ before summing. The scales $k<n$ cost a constant by exponential decay, and the others cost $O_r(1+\log^+(D/n))$, also at $n=1$. This proves [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels).

<a id="part-degree-free-division-for-the-inner-algebraic-consequences"></a>

#### (iii) Algebraic consequences

Fix $m,\delta$, let $A=A(\mathbb D^2)$, take $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Let $f$ take values in any finite-dimensional normed space, with entries in $A$ and

$$
\sup_y \|f(x,y)\|\le L(x)^p |a(x)|^{n-1}.
$$

 Then

<a id="equation-degree-free-division-for-the-inner-derivative-algebraic-consequences"></a>

$$
\boxed{\quad
       f=F G+a^D H,\qquad
       \sup\left(\sum_{i=1}^m\|G_i\|^2\right)^{1/2}
                    +\|H\|_\infty
           \le C_{m,\delta}(1+p^{-1}+\log^+(D/n)).
        \quad}
\tag{30.6.4}
$$

 All entries are algebra functions. Use [(36.2.23)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-2) with $q=a^D,\ r=1/2$ and [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels). To see the vector extension directly, its initial local disk inverse $V$, near-zero cutoff $\chi$ and comparison column $W=(V,0)^{\mathsf T}$ are scalar arrays independent of $f$. Form $Y=f(\chi V,(1-\chi)/q)^{\mathsf T}$ entry by entry. Because $f$ is analytic, each entry of $(\bar\partial_x Y)W^{\mathsf T}-W(\bar\partial_x Y)^{\mathsf T}$ is bounded in norm by $C_{m,\delta}$ times the density in [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels). The kernel [(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3) gives the same boundary estimate by integration of the norm. Its scalar skew cancellation holds componentwise and the support of the data is compact in the open $x$-disk for each instance. The resulting column belongs to the algebra as there. Only the $m+1$ scalar array indices cost constants. This proof also works if the stated domination on $f$ holds only on the sublevel, provided $\|f\|_\infty\le1$ everywhere.

In particular we may take

<a id="equation-degree-free-division-for-the-inner-derivative-algebraic-consequences-2"></a>

$$
f=C_B a^{n-1}\quad\text{or}\quad f=E a^{n-1}
\tag{30.6.5}
$$

 with $p=1$ and $p=1/2$, respectively. The second statement gives **one array** with Euclidean norm bounded independently of $d$, before choosing any scalarization of the model space. More generally any analytic vector of sup norm at most one times either target is allowed. At $n=D=1$, for every fixed interior value $c$ one has uniformly

$$
C_B=F G+\phi_c(B)H .
$$

 It is the automorphism of $B$ that occurs in the formula. Rewriting with $B-c$ alone may cost $1/(1-|c|)$. The columns can depend on $c$.

There is also a moving-graph variant if $t(y)$ is a disk algebra contraction with $\|t\|_\infty\le r_0<1$. For either target in [(30.6.5)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences-2) with $a=B$, replace $a^D$ by $q=(B^D-t)/2$ in [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences), allowing dependence on $r_0$. Indeed on the $x$-circle $q_*\ge(1-r_0)/2$, and $q_*<(1-r_0)/4$ implies $|B|^D<(1+r_0)/2$. Use [(36.2.22)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact) at this threshold and [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels) at the latter radius. The same proof permits $t=t(x,y)$ in the bidisk algebra of norm at most $r_0$. Its lack of a uniform derivative bound at the circle is harmless because [(36.2.22)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact) uses the interior Cauchy estimate.

**Checks.** For $B=x^d$ the factor $C_B=x^{d-1}$ up to phase and $E=d^{-1/2}(1,x,\ldots,x^{d-1})$ in the power basis. The scalar target at $a=B$ is $x^{dn-1}$. For $B=\phi_c(x^d)$, $C_B$ is still $x^{d-1}$ up to phase, including at very small nonzero $c$. Dropping that factor from [(30.6.5)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences-2) with $n=D=1$ would imply full uniform inversion by taking $a=x^d,\ d\to\infty$ and normal families, followed by dilation and pairing correction for algebra parents. Even dropping it just at $n=D=2$ would suffice by the shifted-power test of [Proposition 36.2.4(iii)](normal-actions-at-the-slice-threshold.md#part-recursive-inner-tests-and-an-exactness-a-quantitative-separation-of-the-two-conclusions). In fact choose $0<c<1/(2K)$ if both coefficients were bounded by $K$, let $a=\phi_c(x^d)\to-c$ and pass to bounded analytic limits. The pairing tends to $-c-c^2 H$ of modulus at least $c/2$. In [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences) the high coefficient $H$ need not contain $C_B$. No division by this inner factor has been made.

<a id="part-degree-free-division-for-the-inner-spending-critical-factors-for-a-shorter-power-chain"></a>

#### (iv) Spending critical factors for a shorter power chain

There are constants $K<\infty$ and $0<\sigma<1$, depending only on $m,\delta$, with the following property. Write $C=C_B$, $a=\phi\circ B$. Take $1\le j<D$ integers and set

$$
l=\lceil\log_2(D/j)\rceil,\qquad M=2+\lceil\log_2 l\rceil .
$$

 Then

<a id="equation-degree-free-division-for-the-inner-derivative-spending-critical-factors-for-a-shorter"></a>

$$
\boxed{\quad
   C^M a^j=F G+C^{M-1}a^{j+2D} H,\qquad
             \|G\|_\infty\le K l^\sigma,\quad\|H\|_\infty\le K .
       \quad}
\tag{30.6.6}
$$

 In particular the cost exponent can be below one with $O(1+\log(1+\log(D/j)))$ extra copies of the inner derivative. The terminal coefficient retains all but one copy. There is no claim of a sharp coefficient here.

For $k\ge1$, [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences) with $n=k+1$ and terminal exponent $3k$ gives

$$
C a^k=F G_k+a^{3k}H_k,\qquad
                \|G_k\|_\infty+\|H_k\|_\infty\le K_0.
$$

 On the circle of $x$ set $P_k=a^{2k}H_k/C$. Thus $|P_k|\le K_0$ there. These quotients are used **only on the torus**, always clearing the denominator to obtain algebra functions. For $b\le2k$

<a id="equation-degree-free-division-for-the-inner-derivative-spending-critical-factors-for-a-shorter-2"></a>

$$
C^2 P_k(1-P_b)=F(a^{2k-b}H_k G_b).
\tag{30.6.7}
$$

 Take the list $j,2j,\ldots,2^{l-1}j,D$, padding at the end by repeats of $D$ to $2^{M-2}$ intervals. For consecutive list members $u,v$, the difference $C^2(P_u-P_v)$ lifts with a common bound using [(30.6.7)](#equation-degree-free-division-for-the-inner-derivative-spending-critical-factors-for-a-shorter-2) twice. The same equation lifts all $C^2 P_v(1-P_u)$ when $u\le v$, including equality.

For an interval comprising $2^t$ elementary intervals we lift $C^{2+t}(P_u-P_v)$. If the middle member is $b$, use the two previous columns for the halves, with coefficients

$$
C(1-v_0)/(1+\lambda),\qquad C(1+v_0)/(1+\lambda),
          \quad v_0=\lambda(2P_b-1)
$$

 respectively. Both coefficients belong to $A$. The needed correction in the scalar target is

$$
\frac{2\lambda C^{2+t}}{1+\lambda}
       [P_b(P_u-P_b)+(1-P_b)(P_b-P_v)] .
$$

 This follows by expansion. It has a bounded lift by [(30.6.7)](#equation-degree-free-division-for-the-inner-derivative-spending-critical-factors-for-a-shorter-2), since $P_b(P_u-P_b)=P_b(1-P_b)-P_b(1-P_u)$ and the other term uses indices $b,v$ in that order. The sum of the two coefficient moduli is at most

$$
q=\frac{2\sqrt{1+\lambda^2(2K_0+1)^2}}{1+\lambda}.
$$

 Take $\lambda>0$ small so $1<q<2$. The maximum column cost at depth $t$ is bounded by $q$ times the preceding cost plus a constant, so the final column $J$ costs $O(l^{\log_2 q})$. It lifts $C^M(P_j-P_D)$. All equalities after clearing denominators hold throughout by the maximum principle. Finally use

$$
G=C^{M-1}G_j+a^j J,\qquad H=H_D .
$$

 This proves [(30.6.6)](#equation-degree-free-division-for-the-inner-derivative-spending-critical-factors-for-a-shorter). The extra factors are needed in this argument to clear the polynomial weights at each depth. The sharper one-axis weights of [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts) are not polynomials as written, so they cannot be substituted into these quotients without further work.

<a id="proposition-logarithmic-matrix-inverses-on-all-finite-blaschke-covers"></a>

### Proposition 30.6.2. Logarithmic matrix inverses on all finite Blaschke covers

We extend [Theorem 30.3.2](#theorem-a-condition-on-the-critical-values) to every finite Blaschke product at cost $O_\delta(\log(2d))$, without any oscillation hypothesis. The argument uses one common refinement of disk partitions, followed by a single exterior correction. A local form uses [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots)–[(30.5.5)](#equation-critical-values-on-separate-parts-of-a-a-solution-on-a-single-group). We also exhibit genuine covers requiring the logarithm for the global partition argument, even though their particular matrix equations have uniform solutions.

<a id="part-logarithmic-matrix-inverses-on-all-finite-result"></a>

#### (i) Result

Let $B$ be a finite Blaschke product of degree $d\ge1$, $q:\mathbb D\to\mathbb D$ any holomorphic map, $E=K_B=H^2\ominus BH^2$. Write $S_B(t)$ for multiplication by $w$ in the $B$-Wold representation of [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers). Let $F$ be a bounded holomorphic row on the open bidisk with $\delta\le |F|\le1$ there, with Euclidean norms and any finite length $m$. Put $A(z)=F(z,S_B(q(z)))$. There exists a holomorphic operator column $Y:\mathbb D\to\mathcal L(E,E^m)$ with

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result"></a>

$$
\boxed{\quad A(z)Y(z)=I_E,\qquad
            \sup_z\|Y(z)\|_{\rm op}\le C_\delta \log(2d) .\quad}
\tag{30.6.8}
$$

 The estimate is independent of $q,m$, the locations of the critical values and all multiplicities. It applies in particular to parents in the bidisk algebra with the closed-bidisk gap. We do not impose commutation on $Y$.

Here is a sharper parameter. Use $\rho$ for pseudohyperbolic distance. Fix $C_0=C_0(\delta)\ge1$ as in [(30.3.6)](#equation-uniform-matrix-inverses-on-branched-covers-why-the-bound-does-not-depend), put

$$
r_0=1/(8C_0),\qquad \eta=r_0/16,\qquad \alpha=r_0/100.
$$

 Consider just the critical values $a$ of $B$ with $\inf_z\rho(q(z),a)<\eta$. From these take a maximal $\alpha$-separated subset $\Lambda$, so every included critical value lies within $\alpha$ of a node. Define

$$
D(\Lambda)=1+\max_{\lambda\in\Lambda}
         \sum_{\mu\in\Lambda\setminus\{\lambda\}}(1-\rho(\lambda,\mu)^2),
       \qquad D(\varnothing)=1 .
$$

 The bound in [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result) can be replaced by

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2"></a>

$$
C_\delta D(\Lambda)
              \le C'_\delta \log(2+\#\Lambda).
\tag{30.6.9}
$$

 There are at most $d-1$ distinct critical values in the disk, since $wB'(w)/B(w)>0$ on the unit circle and the argument principle gives $d-1$ zeros of $B'$ inside. The restriction to values near the image of $q$ in [(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2) can be useful even when $d$ is large.

<a id="part-logarithmic-matrix-inverses-on-all-finite-a-finite-family-of-disk-tests"></a>

#### (ii) A finite family of disk tests

First prove the right inequality of [(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2). Fix $\lambda$ and translate it to zero by an automorphism. All separations are preserved. For the images $v$ in a shell

$$
2^{-j-1}<1-|v|^2\le2^{-j},\qquad j\ge0,
$$

 the Euclidean disks with centers $v$ and radii $\alpha 2^{-j}/16$ are disjoint. Indeed $|v-v'|\ge\alpha|1-\bar v v'|\ge\alpha(1-|v|)>\alpha 2^{-j}/4$. These disks lie in a strip of area $O(2^{-j})$ near the unit circle, allowing the whole disk for the first shell. Thus there are at most $C\alpha^{-2}2^j$ points there. If $N=\#\Lambda$, the contributions to the row sum are bounded in total by $\sum_{j\ge0}\min(C\alpha^{-2},N2^{-j})\le C_\delta\log(2+N)$.

Use $L=\lceil2D(\Lambda)\rceil$ colors. Choose a coloring minimizing the sum of $1-\rho(\lambda,\mu)^2$ over unordered pairs of distinct nodes of the same color. Changing the color of a single node cannot decrease this sum. Hence for each node its same-color interaction is at most the average over the $L$ choices, and is at most $1/2$. For each nonempty color $j$ let $p_j(t)$ be the Blaschke product of its simple zeros at these nodes. For a node $\lambda$ of this color write $p_j=\beta_\lambda g$, $\beta_\lambda(t)=(t-\lambda)/(1-\bar\lambda t)$. We have

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-a-finite-family-of-disk-tests"></a>

$$
|g(\lambda)|^2
     =\prod_{\mu\ne\lambda\ {\rm of\ color}\ j}\rho(\lambda,\mu)^2
     \ge1-\sum_{\mu\ne\lambda\ {\rm of\ color}\ j}
                        (1-\rho(\lambda,\mu)^2)\ge1/2 .
\tag{30.6.10}
$$

 The product bound uses nonnegativity and factors at most one. For $\rho(t,\lambda)\le r_0/2$ it follows that $|g(t)|\ge1/2$, by Schwarz–Pick and the Euclidean change bound $2\rho(t,\lambda)$.

Consequently every connected $T\subset q(\mathbb D)$ with oscillation $<r_0/8$ under **each** $p_j$ has the following dichotomy.

- It lies in a pseudohyperbolic disk of radius $r_0$ about a node.

- Its distance from every critical value is at least $\eta$.

Indeed if $t_1\in T$ comes within $\eta$ of a critical value, a node $\lambda$ lies within $\eta+\alpha<r_0/8$ of $t_1$, so $|p_j(t_1)|<r_0/8$ for its color. If $T$ reaches radius $r_0/2$ about $\lambda$, the modulus there is at least $r_0/4$ by [(30.6.10)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-a-finite-family-of-disk-tests), a contradiction. The empty list only requires the second case.

<a id="part-logarithmic-matrix-inverses-on-all-finite-joining-the-local-columns"></a>

#### (iii) Joining the local columns

For each nonempty color use [(30.3.8)](#equation-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic) on $p_j\circ q$ with oscillation $<r_0/64$, obtaining smooth nonnegative locally finite partitions $\theta_{j,l}$ and gradient sums $\sigma_j$. Each satisfies

$$
\sup_z(1-|z|)\sigma_j(z)
    +\sup_I |I|^{-1}\int_{Q_I}\sigma_j\,dA\le C_\delta ,
$$

 where $Q_I$ is the Carleson box of normalized arc length $|I|$, and $dA$ is Euclidean area. Take the product partition

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-joining-the-local-columns"></a>

$$
\theta_{\mathbf l}=\prod_j\theta_{j,l_j},\qquad
    \sum_{\mathbf l}|\nabla\theta_{\mathbf l}|\le\sum_j\sigma_j .
\tag{30.6.11}
$$

 This follows by the product rule and summing the unaffected factors to one. There are only finitely many colors, so local finiteness is preserved. For no colors take the single constant partition. The two bounds on the new gradient sum therefore cost $C_\delta L$, regardless of the number of multi-indices.

For a nonempty support take one image value $c_j$ of $p_j\circ q$ there for each color. Enlarge the support to the intersection of the sets $|p_j(q(z))-c_j|<r_0/32$. Every component $\Omega$ is simply connected. The interior of a Jordan curve in the component stays in all these sets by the maximum principle, hence in the same component. The oscillation condition in [Proposition 30.6.2(ii)](#part-logarithmic-matrix-inverses-on-all-finite-a-finite-family-of-disk-tests) holds on $q(\Omega)$.

We recall exactly which local bounds of [§30.3](#section-uniform-matrix-inverses-on-branched-covers) are used. The row $R(z,t)=F(z,S_B(t))$ has operator norm at most one by the model calculus [(30.3.4)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values). For each fixed $t=\lambda$, [§30.3(iii)](#subsection-uniform-matrix-inverses-on-branched-covers-a-disk-multiplier-argument) gives a bounded holomorphic right inverse $D_\lambda(z)$ of norm at most $C_0$ by the bidisk Hardy estimate, compression to the $B$-model at $\lambda$, and one-variable multiplier lifting. Since $\|R(z,t)-R(z,\lambda)\|\le2\rho(t,\lambda)$, the first alternative in [Proposition 30.6.2(ii)](#part-logarithmic-matrix-inverses-on-all-finite-a-finite-family-of-disk-tests) gives the local column

$$
D_\lambda(z)[A(z)D_\lambda(z)]^{-1}
$$

 of norm at most $2C_0$. In the second alternative the roots of $B(w)=q(z)$ admit holomorphic labels on $\Omega$, by properness, absence of critical values and simple connectivity. Apply the disk corona theorem on each branch after conformal parametrization, then prescribe the resulting column by its diagonal values in the evaluation basis [(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2). The column is holomorphic and has norm at most $C_\delta$. For this norm bound, at each fixed $z$ give the separate constant values on the components of $|\beta_{q(z)}(B(w))|<\eta/2$. Each component maps biholomorphically onto the parameter disk of that radius. The sublevel interpolation in [§30.3(vi)](#subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function) gives a bounded disk column with those values at the roots, independently of their number. Evaluate it on $S_B(q(z))$. This pointwise interpolation is used solely for the bound.

Thus a local holomorphic column $\Psi_{\mathbf l}$ solving $A\Psi_{\mathbf l}=I$ is defined on a neighborhood of each support, with norm at most $C_\delta$. Put $\Psi=\sum_{\mathbf l}\theta_{\mathbf l}\Psi_{\mathbf l}$, $M=\partial_{\bar z}\Psi$. Then $A\Psi=I$, $AM=0$, $\|M\|\le C_\delta\sum_j\sigma_j$. [§30.3(ix)](#subsection-uniform-matrix-inverses-on-branched-covers-where-to-use-each-local-inverse) supplies a measurable pointwise right inverse $D$ of norm $C_\delta$ whose entries commute with those of $A$, by solving in $w$ at fixed $z$ and correcting by continuity locally. With skew contraction $(\iota_A V)_j=\sum_i A_i V_{ij}$, use

$$
H_{ij}=D_i M_j-D_j M_i,\qquad
        \iota_A H=M,\qquad A\iota_A=0 .
$$

 The operator norms are $\|H\|\le\sqrt2\|D\|\|M\|$, $\|\iota_A\|\le\sqrt2\|A\|$ by [(30.3.10)](#equation-uniform-matrix-inverses-on-branched-covers-the-correction-works-for-matrix-columns). Apply the Jones integral of [§30.3(vi)](#subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function) to solve $\partial_{\bar z} V=H$ with $\|V\|_\infty\le C_\delta L$. The bound is linear in the Carleson and pointwise constant in [(30.6.11)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-joining-the-local-columns), and uses the finite-dimensional operator norm directly. The analytic representative of $Y=\Psi-\iota_A V$ proves [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result)–[(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2). In particular no column obtained in one color is used as input to a correction in a second color.

<a id="part-logarithmic-matrix-inverses-on-all-finite-local-groups-and-the-other-orientation"></a>

#### (iv) Local groups and the other orientation

Fix $0<s_*<1/16$ and any Schur map $p_0$ on the parameter disk. For $|c|\le1$ take a component $C$ in $w$ of $|p_0(B(w))-c|<2s_*$ and a component $\Omega_0$ in $z$ of $|p_0(q(z))-c|<s_*$. Compute $D_{C,\Omega_0}$ as in [Proposition 30.6.2(i)](#part-logarithmic-matrix-inverses-on-all-finite-result) using critical values from critical points **in $C$** whose distance from $q(\Omega_0)$ is less than $\eta$. Then one also has

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-local-groups-and-the-other-orientation"></a>

$$
\|Y\|_\infty\le C_{\delta,s_*}
                             \sup_{c,C,\Omega_0}D_{C,\Omega_0}.
\tag{30.6.12}
$$

 Use one for an empty supremum. Here is the verification using [Proposition 30.5.1](#proposition-critical-values-on-separate-parts-of-a-blaschke-cover). On $\Omega_0$ the spectral projections $P_C(q(z))$ to the roots in $C$ are holomorphic with the uniform sign bound [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots) and square bounds [(30.5.4)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots-2), with constants depending only on $s_*$. Indeed sublevel interpolation on $\rho(B(w),q(z))<s_*/4$ prescribes separate constants on these groups, respecting all multiplicities. Only finitely many groups are active in each $\Omega_0$, since ranks are locally constant and sum to $d$. The domain $\Omega_0$ is simply connected by the maximum principle. Use a disk coordinate on it.

For each group apply [Proposition 30.6.2(ii)](#part-logarithmic-matrix-inverses-on-all-finite-a-finite-family-of-disk-tests)–[Proposition 30.6.2(iii)](#part-logarithmic-matrix-inverses-on-all-finite-joining-the-local-columns) with its own nodes in that coordinate to solve $A Y_C=P_C$. In the first alternative multiply the frozen column on the right by $P_C$. In the regular alternative only roots in $C$ have to be labeled. Proper continuation holds since the outer margin prevents escape from $C$. For the bound interpolate the branch values on their components in $\rho(B(w),q(z))<\min(\eta/2,s_*/4)$, assigning zero to all other components. Critical points on other groups do not affect the estimate. The exterior correction still applies since $\partial_{\bar z}P_C=0$ in the disk coordinate. Compress the output by $I_m\otimes P_C$ and input by $P_C$ as in [(30.5.5)](#equation-critical-values-on-separate-parts-of-a-a-solution-on-a-single-group). This costs a fixed factor by [(30.5.3)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots). The sum over groups has norm bounded by $C_{\delta,s_*}\sup_C D_{C,\Omega_0}$ by the two square bounds in [(30.5.4)](#equation-critical-values-on-separate-parts-of-a-projections-onto-groups-of-roots-2), including their tensor extensions. Return to the original coordinate and use the outer partition of [Proposition 30.5.1](#proposition-critical-values-on-separate-parts-of-a-blaschke-cover) for $p_0\circ q$ at oscillation $s_*/2$. Its correction multiplies the common bound only by $C_{\delta,s_*}$. This proves [(30.6.12)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-local-groups-and-the-other-orientation).

In the bidisk algebra case, when $q$ is also a finite Blaschke product, we can take the lesser of the two bounds from interchanging $q$ and $B$. More generally if $B$ is any nonconstant inner function and $q$ finite Blaschke of degree $e\ge1$, [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result) with $\log(2e)$ holds in the $B$-Wold model. Indeed [(11.5.50)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-the-inverse-and-the-two-possible)–[(11.5.51)](semigroup-curves-and-concentrated-measures.md#equation-all-widths-for-inner-fibers-and-an-the-inverse-and-the-two-possible-2) identify the row multiplier in that model on $H^2_z(K_B)$ unitarily with the interchanged multiplier on $H^2_w(K_q)$. The two calculations are polynomial identities followed by uniform approximation of the parent. Apply [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result) to the interchanged analytic row, hence obtain a bounded right inverse of the original row multiplier by the unitary identification. Its norm $K$ gives $M_A M_A^*\ge K^{-2}I$. The lifting in [§30.3(iii)](#subsection-uniform-matrix-inverses-on-branched-covers-a-disk-multiplier-argument) gives the desired analytic right inverse of the same bound. This last step is needed because the interchanged solution need not commute with multiplication by $z$.

<a id="part-logarithmic-matrix-inverses-on-all-finite-the-global-partition-can-require-the-logarithm"></a>

#### (v) The global partition can require the logarithm

We test the specific global strategy of [Proposition 30.6.2(iii)](#part-logarithmic-matrix-inverses-on-all-finite-joining-the-local-columns), including more general partitions with its geometric dichotomy. Fix $r_0,\eta$ as above. We construct finite products $B$ of increasing degrees $d$ for which $q(z)=z$ and every smooth locally finite nonnegative partition of unity whose support components satisfy the following dichotomy pays

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-the-global-partition-can-require-the"></a>

$$
\int_{\mathbb D}\sum_l|\nabla\theta_l|\,dA
                                   \ge c_\delta\log d .
\tag{30.6.13}
$$

 The required dichotomy for each component is confinement to a pseudohyperbolic disk of radius $r_0$ or distance at least $\eta$ from all critical values. Equivalently for this lower bound one can impose it on components of the positive sets. The examples concern global partitions before any separation of groups.

We quantify the chart construction of [(30.5.6)](#equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis)–[(30.5.7)](#equation-critical-values-on-separate-parts-of-a-separation-from-the-global-hypothesis-2). Choose $h_0=1/100$ and fixed $0<\varepsilon<\eta/20$. For $j=0,\dots,J$ use depths $h_j=h_0(1+\varepsilon)^{-j}$ and equally spaced angles with spacing at most $\varepsilon h_j$, using $\lceil2\pi/(\varepsilon h_j)\rceil$ angles per circle. Denote the resulting targets by $(1-h_l)e^{i\theta_l}$ after reindexing the full list by $1\le l\le n$, with $h_l$ now the corresponding depth. Then $n\asymp_\varepsilon1/h_{\min}$, where $h_{\min}=h_0(1+\varepsilon)^{-J}$. Every point with depth in $[h_{\min},h_0]$ lies at distance at most $3\varepsilon$ from a target by the Euclidean difference bound divided by the depth of the target.

For each target take $x_l>0$, $a_l=\sqrt{1+x_l^2}-1$, satisfying

$$
e^{-x_l}\frac{x_l-a_l}{x_l+a_l}=1-h_l .
$$

 The left side decreases continuously from one to zero since $a_l/x_l=x_l/(1+\sqrt{1+x_l^2})$ increases. We have $x_l\asymp h_l$, as $x_l\le-\log(1-h_l)$ and $1-e^{-x}(x-a)/(x+a)\le x+2a/x\le2x$. Set $M=n^5$. Choose $\xi_l^M=e^{i\theta_l}$ with $\xi_l$ within angular distance $\pi/M$ of $e^{2\pi i l/n}$, giving mutual separation at least $c/n$ for large $n$. Define

$$
B(w)=w^M \prod_{l=1}^n
         \frac{r_l-\bar\xi_l w}{1-r_l\bar\xi_l w},\qquad
                    r_l=e^{-a_l/M},\qquad d=M+n .
$$

 In the chart $w=\xi_l e^{-x/M}$ on $|x-x_l|\le x_l/2$, uniformly in $l$,

<a id="equation-logarithmic-matrix-inverses-on-all-finite-blaschke-the-global-partition-can-require-the-2"></a>

$$
B(\xi_l e^{-x/M})
          =E_l(x)+O(n^{-3}),\qquad
        E_l(x)=e^{i\theta_l}e^{-x}\frac{x-a_l}{x+a_l}.
\tag{30.6.14}
$$

 Indeed the own factor equals $(e^{-a_l/M}-e^{-x/M})/(1-e^{-(a_l+x)/M})$. Factoring the linear terms in the exponentials gives the claimed approximation with absolute error $O(1/M)$, since $|x+a_l|\ge x_l/2$. Every other factor differs from one by at most $C n/M$, using separation for its denominator and $1-r_j\le C/M$ for its numerator after subtracting one. All factors are contractions on the chart, so telescoping proves [(30.6.14)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-the-global-partition-can-require-the-2).

By Cauchy's estimate the derivative error on $|x-x_l|\le x_l/4$ is $O(n^{-3}/x_l)=O_\varepsilon(n^{-2})$. Since $x_l^2=a_l^2+2a_l$,

$$
E_l'(x)=-e^{i\theta_l}e^{-x}
                                   \frac{x^2-x_l^2}{(x+a_l)^2}.
$$

 For fixed $0<\kappa<1/4$, its modulus is at least $c\kappa$ on $|x-x_l|=\kappa x_l$. Rouché gives an actual critical point inside this circle for all sufficiently large $n$. Its value differs from the target by $O(\kappa x_l+n^{-3})$, by [(30.6.14)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-the-global-partition-can-require-the-2) and the uniform derivative bound on the smaller chart. First choose $\kappa$ sufficiently small for $\eta$, then $n$ large. Dividing by the target depth gives pseudohyperbolic error $<\eta/4$. Thus the entire depth range above lies at distance $<\eta$ from the critical values.

Along each radius take successive depths $h_0, h_0/2,h_0/4,\ldots$ down to $h_{\min}$. Consecutive points have pseudohyperbolic distance at least $1/3>2r_0$. On each such radial segment any label positive at its initial point must vanish somewhere on the segment, since otherwise one connected positive set would contain both endpoints. Both would have to lie in one disk of radius $r_0$ by the dichotomy. This is impossible. The sum of the integrals of the absolute radial derivatives on each segment is therefore at least the sum of the starting values, namely one. Integrate in angle using $|z|\ge1-h_0$. There are $\asymp_\varepsilon\log n\asymp_\varepsilon\log d$ segments as $J\to\infty$, proving [(30.6.13)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-the-global-partition-can-require-the). The argument permits the same label to return on a different component.

For these same examples with $q(z)=z$ one actually has a commuting inverse with uniform bound. Apply the disk corona theorem to $F(B(w),w)$, obtaining a bounded column $b(w)$. Then $b(S_B(z))$ solves the matrix equation by diagonal evaluation at regular fibers and continuation, with the disk bound by complete contractivity. Thus [(30.6.13)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-the-global-partition-can-require-the) limits the absolute gradient estimate for the global dichotomy. It gives no lower bound growing with $d$ for the analytic inverse itself. A remaining test is whether the separated local groups in [(30.6.12)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-local-groups-and-the-other-orientation) or a correction using cancellation across them can give a uniform estimate. Commutation in the full range of [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result) is also open.

<a id="proposition-additive-scalar-division-on-finite-blaschke-covers"></a>

### Proposition 30.6.3. Additive scalar division on finite Blaschke covers

The matrix inverse on the cover need not commute with the coordinate. A normalized evaluation gives an identity for the inner factor of the derivative. A summation by parts allows the cost of this identity to enter **additively** in the sharp scalar estimate. Both orientations are allowed.

<a id="part-additive-scalar-division-on-finite-blaschke-statement"></a>

#### (i) Statement

Use the bidisk algebra $A$, fixed $m,\delta$, the closed-bidisk hypothesis $\delta\le |F|\le1$, Euclidean norms and uniform function norms throughout. Take one or both axes $x$, writing $y$ for the remaining variable for each test. Let $B_x$ be any finite Blaschke product of degree $d_x\ge1$ and $t_x(y)$ any disk algebra contraction. Write

$$
J=\prod_x(B_x(x)-t_x(y)),\qquad d=\max_x d_x,\qquad p=\#\{x\}.
$$

 Let $K_x\ge1$ bound a right inverse in analytic operator norm of $F(y,S_{B_x}(t_x(y)))$, taking $x$ as the operator variable, as in [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result). For the unimodular constant case one can instead use the uniform disk bound by diagonalizing the fixed unitary.

For $s=S_x\ge1$, take $B_1^*=s$, $B_2^*=1$ at $s=1$ and $B_2^*=s^2/\sqrt{1+t_0^2}<s^2$ at $s>1$, with $t_0$ as in [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements). For $\epsilon>0,\ \gamma>1-(2/\pi)\arcsin(1/s)$,

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-statement"></a>

$$
\boxed{\begin{aligned}
       1-FG&=J H,\qquad \|1-FG\|\le B_p^*+\epsilon ,\\
       \|G\|&\le C_{\epsilon,\gamma}
               \left(\max_x K_x+[\log(2d)]^\gamma\right).
 \end{aligned}}
\tag{30.6.15}
$$

 All coefficients are in $A$. The constants also depend on $m,\delta$. There is no uniform estimate asserted on $H$. For $s<1$ take a uniform inverse. In general the budget is at most $C_\epsilon\log(2d)$ by [Proposition 30.6.2](#proposition-logarithmic-matrix-inverses-on-all-finite-blaschke-covers), choosing $\gamma<1$. When the critical-value parameter in [(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2) is bounded, the budget has logarithmic power $\gamma$ alone. In particular in this last case at $s=1$ any positive power suffices. The exponent loss from large critical-value sets concerns the matrix step.

<a id="part-additive-scalar-division-on-finite-blaschke-matrix-evaluation"></a>

#### (ii) Matrix evaluation

Drop the axis subscript, put $B'=C O$ with $C$ inner and $O$ zero-free on the closed disk, and use the row $E=(e_j)/\sqrt O$ from [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature). Here $e_j$ are an orthonormal basis of the model space $K_B$. There is a column $E^\#$, also contractive, with

$$
E E^\#= C .
$$

 Indeed the circle formula $\tilde e_j=B\overline{x e_j}$ defines an orthonormal basis of the same space. It has no negative coefficients by $e_j\perp BH^2$ and is orthogonal to $BH^2$ by $e_j\in H^2$. Take $E^\#=(\tilde e_j)^{\mathsf T}/\sqrt O$. On the circle the pairing is $B |B'|/(x O)=C$ by the positive phase formula in [Proposition 30.6.1](#proposition-degree-free-division-for-the-inner-derivative-and-normalized-evaluation). The identity extends throughout.

Write $T(v)=S_B(v)$. By [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers)–[(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2), $E(x)T(B(x))=x E(x)$, and $T$ is contractive and continuous up to the circle. For boundary continuity, all roots over a circle point are regular, and the $d$ evaluation rows there are independent by the same kernel formula as in [§30.3](#section-uniform-matrix-inverses-on-branched-covers) since their pairwise inner products vanish and their squared norms are $|B'|>0$. Thus local inverse branches in [(30.3.3)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers-2) give the extension. Polynomial approximation and compression of the multiplication row, or the matrix von Neumann inequality, give

$$
A(y,v)=F(y,T(v)),\qquad \|A\|\le1
$$

 in the matrix algebra on the closed bidisk. We may take $A(y,t(y))Y(y)=I$ with $Y$ a disk algebra operator column of norm at most $2K_x$. Dilate an analytic solution for this single instance and right multiply by the inverse of the pairing, which tends uniformly to identity by continuity of the row. For $|t|=1$ constant, $T(t)$ is unitary because multiplication in the Wold representation is isometric, with continuous symbol. The scalar one-disk theorem on each diagonal entry gives the claimed bound.

Put $U=(I_m\otimes E)Y E^\#$, and

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation"></a>

$$
\begin{aligned}
 C &= F U+D,\qquad \|U\|\le2K_x ,\\
 D &= H_0(y,x,t(y))-H_0(y,x,B(x)),\\
 H_0(y,x,v)&=E(x) A(y,v)Y(y)E^\#(x),\qquad \|H_0\|\le 2K_x .
 \end{aligned}
\tag{30.6.16}
$$

 In particular $H_0$ is an algebra function in three variables. The last assertion is useful because a bound for $D$ alone does not give a decomposition adapted to the cover.

<a id="part-additive-scalar-division-on-finite-blaschke-uniform-intermediate-coefficients"></a>

#### (iii) Uniform intermediate coefficients

On the torus set $v=t(y)/B(x)$, $a=|1-v|$. All indices $k,l,n$ below are positive dyadic integers. Put $r_1=0,\ r_n=n$ for $n\ge2$. Given any accuracy, $D$ has a finite uniform approximation $\sum_k D_k$ with

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients"></a>

$$
D_k\in B^{r_k} A,\qquad
          |D_k|\le c K_x h(ka),\qquad
          h(u)=\min(u,u^{-1}),\quad h(0)=0 .
\tag{30.6.17}
$$

 Use Fejér approximation of $H_0$ in its last variable. Apply [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) there, with the other two variables as parameters, and substitute $B(x)$. Its index zero becomes one, using $a\le2$.

Fix $\xi>0$ small, and take the polynomial partition $\Theta_n(v)$ from [(9.7.3)](curves-graphs-and-singular-inner-functions.md#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale) at count one. Thus $\sum_n|\Theta_n|\le1+\xi$, each has degree $\le M n$ and is divisible by $1-v$, with $M=M_\xi$ a positive integer. For $Z_n=\sum_{l\le n}\Theta_l$,

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-2"></a>

$$
|Z_n|\le c_\xi\min(1,na),\qquad
       |1-Z_n|\le c_\xi\min(1,(na)^{-\alpha})
\tag{30.6.18}
$$

 for some $\alpha>0$, with the second right side $c_\xi$ at zero. Use the derivative bound for bounded polynomials of degree $Mn$ on the closed disk and the tail estimate in [(9.7.3)](curves-graphs-and-singular-inner-functions.md#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale).

Set $L=M+3$. There exist $u_n\in B^{Ln}A$ with

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-3"></a>

$$
B^{r_n}(C-u_n)=F J_n,\qquad
       \|u_n\|+\|J_n\|\le c_\xi,\qquad
       u_n=0\quad\text{eventually}.
\tag{30.6.19}
$$

 Indeed apply [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences)–[(30.6.5)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences-2) at starting exponent $r_n$ and terminal exponent $r_n+Ln$. The ratio $(r_n+Ln)/(1+r_n)$ is bounded solely in terms of $L$. For eventual vanishing use the following observation also for other masks. For fixed $F,B$, all sufficiently large $n$ admit $B^n=F X_n$ at a uniform cost. As in [Proposition 9.7.1](curves-graphs-and-singular-inner-functions.md#proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs) after [(9.7.2)](curves-graphs-and-singular-inner-functions.md#equation-a-logarithmic-power-budget-on-growing-unions-result-2), use the disk theorem and a partition on the $x$-circle to get a continuous inverse there analytic in $y$, with common bound (or use arbitrary accuracy). Take a finite Fejér approximation in $x$. After multiplication by $B^n$ its finitely many negative frequencies tend uniformly to zero since each fixed Taylor coefficient of $B^n$ tends to zero by local uniform convergence. Discard them. Choose the initial accuracy and then $n$ so the remaining error can be corrected at cost at most one by an individual algebra inverse. For [(30.6.19)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-3) multiply this identity by $C$.

Define $U_0=\sum_n\Theta_n u_n$. It belongs to $(B-t)A$ since the negative powers are cleared, and $\|U_0\|\le c_\xi$. We claim

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-4"></a>

$$
C^2(C-U_0)=F V,\qquad \|V\|\le c_\xi K_x .
\tag{30.6.20}
$$

 Use [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation) for one $C$ on the left. The only term to handle is $C D(C-U_0)$. Replace $D$ by the finite approximation and split

$$
D_k(C-U_0)=D_k(C-u_k)+D_k(u_k-U_0).
$$

 For the first part [(30.6.19)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-3) and [(30.6.17)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients) give the desired summed cost since $\sum_k h(ka)\le c$. For the second use the finite identity

$$
u_k-U_0=\sum_{l<k}Z_l(u_{2l}-u_l)
              +\sum_{l\ge k}(1-Z_l)(u_l-u_{2l}).
$$

 Here $u_n$ vanishes eventually, so this identity holds even at $a=0$. Use

$$
C(u_l-u_{2l})=u_l(C-u_{2l})-u_{2l}(C-u_l).
$$

 After applying [(30.6.19)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-3), each term still clears the degree $M l$ of either weight since $Ll-r_{2l}\ge M l$. All columns are analytic. On the torus the cleared powers have modulus one. For $a>0$ the resulting column has norm at most

$$
c_\xi K_x\sum_k h(ka)
     \left(\sum_{l<k}|Z_l|+\sum_{l\ge k}|1-Z_l|\right)
 \le c'_\xi K_x\sum_k h(ka)(1+|\log(ka)|)\le c''_\xi K_x .
$$

 Split at $la=1$ in [(30.6.18)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-2) and use geometric summation at either end. At zero every $D_k=0$. Finally choose the approximation error small enough to correct at cost one with an individual inverse. This proves [(30.6.20)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-4). It also proves $C E(C-U_0)=F V_E$ at the same cost in Euclidean array norm by omitting $E^\#$ in [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation) and using vector-valued [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay), which follows by taking scalar projections.

<a id="part-additive-scalar-division-on-finite-blaschke-sharp-scalar-residual"></a>

#### (iv) Sharp scalar residual

By [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) there are masks

<a id="equation-additive-scalar-division-on-finite-blaschke-covers-sharp-scalar-residual"></a>

$$
q_n\in B^{Ln}A,\quad \|q_n\|\le s+\xi,\qquad
     B^{r_n}(1-q_n)=F G_n,\qquad
           \|G_n\|\le c_{\xi,\gamma}[\log(2d)]^\gamma .
\tag{30.6.21}
$$

 List the $d_x$ zeros with repetitions, each with preceding multiplicity $r_n$ and additional multiplicity $Ln$. The parameter $T$ is bounded by $2L d^{1/\alpha'}$ with the exponent $\alpha'$ of [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements). If grouping identical zeros, the same bound follows since $r_1=0$ and $\alpha'<1$. As in [Proposition 30.6.3(iii)](#part-additive-scalar-division-on-finite-blaschke-uniform-intermediate-coefficients) take $q_n=0$ eventually. Set $Q=\sum_n\Theta_n q_n$, so $Q\in(B-t)A$ and $\|Q\|\le(1+\xi)(s+\xi)$. We have

$$
U_0-C Q
       =\sum_n\Theta_n\big[u_n(1-q_n)-q_n(C-u_n)\big].
$$

 This has a lift through $F$ at cost $c_{\xi,\gamma}[\log(2d)]^\gamma$ using [(30.6.19)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-3),[(30.6.21)](#equation-additive-scalar-division-on-finite-blaschke-covers-sharp-scalar-residual), since $Ln-r_n\ge M n$ and the absolute sum of the weights is bounded. Combine with [(30.6.20)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-4) to lift $C^3(1-Q)$ at the budget in [(30.6.15)](#equation-additive-scalar-division-on-finite-blaschke-covers-statement).

Use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) again to write $1=F X+C^3 H_1$ with $\|X\|\le c_{\xi,\gamma}[\log(2d)]^\gamma$ and $\|H_1\|\le s+\xi$, since $\deg C=d_x-1$. If $C$ is constant take $X=0$. Multiply by $1-Q$ and use the last lift. This proves [(30.6.15)](#equation-additive-scalar-division-on-finite-blaschke-covers-statement) for one orientation with residual $Q$, by taking $\xi$ sufficiently small. The budget contains no product of $K_x$ with a growing scalar budget.

<a id="part-additive-scalar-division-on-finite-blaschke-both-orientations"></a>

#### (v) Both orientations

Index the one-axis arrays by $x=z,w$. The product $Q_z Q_w$ is a residual at the desired budget by substituting the second identity into the first. To improve its norm, use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) jointly for each pair of indices in the finite expansions, giving

$$
\begin{gathered}
   P=B_z^{r_n} B_w^{r_k},\quad P(1-q_{nk})=F G_{nk},\quad
   q_{nk}\in B_z^{Ln} B_w^{Lk} A,\quad \|q_{nk}\|\le B_2^*+\xi,\\
                  \|G_{nk}\|\le c_{\xi,\gamma}[\log(2d)]^\gamma .
 \end{gathered}
$$

 With $q=q_{z,n},\ q'=q_{w,k}$,

$$
qq'-q_{nk}=qq'(1-q_{nk})
                         -q_{nk}\big[(1-q)+q(1-q')\big].
$$

 Multiply by $\Theta_{z,n}\Theta_{w,k}$. The two angular degrees and every preceding power needed for the lifts on the right are cleared on their respective axes. The total column cost after summation is $O_{\xi,\gamma}([\log(2d)]^\gamma)$ since the sum of absolute products of weights is at most $(1+\xi)^2$. The new residual is in $J A$ and bounded by $(1+\xi)^2(B_2^*+\xi)$, as required. This is the two-axis comparison of [Proposition 9.7.2(vii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-two-orientations) with the covers replacing the coordinates.

**Scope and checks.** At $B=x^d,t=0$ the graph condition is exact divisibility by $x^d$. A bound independent of degree even here would yield the full problem by normal limits and dilation. In this case the matrix inverse is already bounded, and [(30.6.20)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-4) retains powers of $x^{d-1}$. When $B=t$ at torus points all the angular masks vanish. The constructed residual vanishes there by literal polynomial factors, including for repeated or coincident factors across orientations. No scalar solution on separate branches was glued. One can ask whether an arbitrary number of graph factors over the same cover can share the intermediate estimates without repeatedly paying the degree cost.

<a id="proposition-optimal-averaging-into-the-model-commutant"></a>

### Proposition 30.6.4. Optimal averaging into the model commutant

We quantify a restriction on converting the analytic right inverses of [Proposition 30.6.2](#proposition-logarithmic-matrix-inverses-on-all-finite-blaschke-covers) into commuting columns by universal linear maps. Left-module maps already suffice. Requiring the right-module identity as well forces a critical factor for inner parameters. For powers of an arbitrary finite Blaschke product we compute the exact two-sided cost and the one-sided cost up to absolute constants, including non-inner parameters. All these lower bounds concern the conversion procedure. They do not give lower bounds for corona inverses.

<a id="part-optimal-averaging-into-the-model-commutant-the-conversion-problem"></a>

#### (i) The conversion problem

Let $B$ be a nonconstant finite Blaschke product of degree $d$, $K_B=H^2\ominus BH^2$, and write $S(t)=S_B(t)$ as in [(30.3.2)](#equation-uniform-matrix-inverses-on-branched-covers-multiplication-on-the-fibers)–[(30.3.4)](#equation-uniform-matrix-inverses-on-branched-covers-a-condition-on-the-critical-values). In its Wold representation multiplication by $w$ is multiplication by $S(t)$, and $B(S(t))=tI$. The disk functional calculus at $S(t)$ is completely contractive. Take holomorphic $q:\mathbb D\to\mathbb D$, $W=S(q(z))$, and scalar $\psi\in H^\infty(\mathbb D)$.

Consider bounded analytic families of linear maps $\Phi_z:M_d\to M_d$ such that for every $T\in M_d$

<a id="equation-optimal-averaging-into-the-model-commutant-the-conversion-problem"></a>

$$
[\Phi_z(T),W]=0,\qquad \Phi_z(WT)=W\Phi_z(T),\qquad
                 \Phi_z(I)=\psi(W).
\tag{30.6.22}
$$

 Write $K_l$ for the infimum of $\sup_z\|\Phi_z\|$ using the operator norm on $M_d$. Write $K_b$ for the infimum with $\Phi_z(TW)=\Phi_z(T)W$ also required. The empty infimum is infinite. We give the same estimates if the norms of $\Phi_z$ are completely bounded norms, by proving lower bounds for the stated norm and upper bounds at every matrix amplification.

If $F(z,W)Y(z)=I$, apply [(30.6.22)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem) to each block of $Y$. The resulting column $X$ has blocks commuting with $W$, with

<a id="equation-optimal-averaging-into-the-model-commutant-the-conversion-problem-2"></a>

$$
F(z,W) X(z)=\psi(W),\qquad
        \|X\|_\infty\le \sup_z\|\Phi_z\|_{\rm cb}\,\|Y\|_\infty .
\tag{30.6.23}
$$

 Indeed the left identity applies to every polynomial in $W$ and hence to analytic functions of $W$ by the finite matrix calculus. The column bound uses one rectangular amplification.

<a id="part-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters"></a>

#### (ii) Exact description for inner parameters

Use [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature), writing $B'=C_B O_B$ with $C_B$ the inner factor. For an orthonormal basis $e_i$ of $K_B$, put

$$
E_B=\frac{(e_i)_i}{\sqrt{O_B}},\qquad
 D_B=\frac{(e_i^\#)_i^{\mathsf T}}{\sqrt{O_B}},\qquad
 e_i^\#(\zeta)=B(\zeta)\bar\zeta\,\overline{e_i(\zeta)}
                      \quad(\zeta\in\mathbb T).
$$

 Here $E_B$ is a row and $D_B$ a column. The conjugation $e\mapsto e^\#$ preserves $K_B$. Indeed $\bar B e$ has strictly negative Fourier indices, giving analyticity of $e^\#$, and $\bar B e^\#$ has strictly negative indices as well. It is an isometric involution. Thus both arrays are regular, have the same strictly positive length on the closed disk and have length one on the circle. By the boundary identity $\sum|e_i|^2=|B'|$ and $\zeta B'/B=|B'|$ there, one has

<a id="equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters"></a>

$$
E_B D_B=C_B,\qquad E_B(w)S(B(w))=wE_B(w),\qquad
                    S(B(w))D_B(w)=wD_B(w).
\tag{30.6.24}
$$

 The middle identity is evaluation. For the last, the reproducing kernel gives $\sum_i e_i(x)e_i^\#(w)=(B(x)-B(w))/(x-w)$, first for $w$ on the circle and then by analyticity. At a regular fiber all other left eigenrows therefore annihilate $D_B(w)$, proving the identity there. Continuity covers critical fibers.

For every nonconstant inner $q$ we have

<a id="equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters-2"></a>

$$
\boxed{\quad
 K_l=\inf_{E_B v=\psi}\|v\|_\infty,\qquad
 K_b=
 \begin{cases}
    \|\psi/C_B\|_\infty,& \psi/C_B\in H^\infty,\\
    \infty,&\text{otherwise}.
 \end{cases}\quad}
\tag{30.6.25}
$$

 Here $v$ is a bounded analytic Euclidean column on the $w$-disk. Both right sides are upper bounds for arbitrary $q$.

For the upper bounds take

<a id="equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters-3"></a>

$$
\Phi_z(T)=[E_B(w)T v(w)]\,(W).
\tag{30.6.26}
$$

 The bracket means the disk functional calculus in $w$, fixing $z,T$. Complete contractivity gives the promised estimate. In detail, at each $w$ a block input is multiplied on the left and right by the amplified row and column. Use [(30.6.24)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters) on the full $w$-disk and then $B(W)=q(z)I$, so that each scalar entry $S_{ij}(B(w))$ evaluates to $W_{ij}I$. This proves [(30.6.22)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem), including collisions. For the right identity take $v=D_B\psi/C_B$.

For necessity first take $q(z)=z$. At $z=B(w)$, commutation implies

$$
E_B(w)\Phi_{B(w)}(T)=u_T(w) E_B(w),\qquad
                     |u_T(w)|\le K\|T\| ,
$$

 initially for regular values with simple eigenrows, where $K=\sup_z\|\Phi_z\|$. Division by any locally nonzero coordinate of $E_B$ gives analytic continuation across the exceptional set. For fixed $w$, the functional $T\mapsto u_T(w)$ satisfies $u_{S(B(w))T}(w)=w u_T(w)$. On each input column this forces a multiple of the same left eigenrow on regular fibers. Thus $u_T=E_B T v$ for an analytic column $v$, recovered locally by division using matrix units and a nonzero entry of $E_B$. Taking the norm over all $T$ gives $|E_B||v|\le K$. Since $|E_B|\to1$ uniformly at the circle for this fixed product, $\|v\|_\infty\le K$ by the maximum principle. The identity on $I$ gives $E_B v=\psi$. With the right identity, $S(B(w))v(w)=w v(w)$ as well. Thus $v=D_B h$ with $h$ analytic by the same argument, $\|h\|_\infty\le K$ and $\psi=C_B h$. In fact these computations classify the maps for $q(z)=z$, since their values on regular fibers are determined by all the left eigenrows.

For general inner $q$ let $p=\alpha\circ q$ with $\alpha$ a disk automorphism taking $q(0)$ to zero. The isometry $J:H^2\to H^2,\ Je_n=p^n$ compresses analytic multipliers by

$$
J^*M_fJ=M_{\mathcal T f},\qquad
             \mathcal T f(t)=\sum_{k\ge0}\langle f,p^k\rangle t^k .
$$

 Indeed $\langle f p^j,p^i\rangle=\langle f,p^{i-j}\rangle$ for $i\ge j$, and vanishes otherwise. Compression is contractive, preserves constants and $\mathcal T(f\,g(p))=(\mathcal T f)g$ by $M_{g(p)}J=JM_g$. Apply it to each entry of $\Phi_z(T)$ and evaluate at $t=\alpha(z)$. Testing on fixed matrices $T$ and unit vectors preserves the norm bound. Factors depending on $q$ alone have become the same factors with argument $z$, including in the input $WT$ by linearity and expansion in matrix units. The resulting family works for $q(z)=z$. This proves [(30.6.25)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters-2).

<a id="part-optimal-averaging-into-the-model-commutant-partial-critical-targets"></a>

#### (iii) Partial critical targets

Let $V$ be a nonconstant inner divisor of $B$. Choosing a basis beginning with one for $K_V$ gives the solution of $E_B v=C_V$

<a id="equation-optimal-averaging-into-the-model-commutant-partial-critical-targets"></a>

$$
v=\binom{\sqrt{O_B}\,D_V/\sqrt{O_V}}{0},\qquad
     \|v\|_\infty=\max_{\mathbb T}\sqrt{|B'|/|V'|}.
\tag{30.6.27}
$$

 The norm follows from the circle values. Thus [(30.6.23)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem-2) applies with only the critical factor of a divisor whose boundary derivative dominates a fixed fraction of the total. Formula [(30.6.26)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters-3) also gives an actual scalar column $G_i(z,w)=E_B(w)Y_i(z)v(w)$ with the same bound, with $G_i(z,W)=X_i(z)$.

For the rest of the proof write $B=U^N$ with $U$ an arbitrary nonconstant finite Blaschke product, $1\le j\le N$ and

$$
\psi=C_U U^{j-1},\qquad a=\inf_{z\in\mathbb D}|q(z)|.
$$

 Fix the phase of $C_{U^j}$ to be $\psi$. We obtain

<a id="equation-optimal-averaging-into-the-model-commutant-partial-critical-targets-2"></a>

$$
\boxed{\begin{aligned}
  K_l&\asymp\min\{\sqrt{N/j},1/a\},\\
  K_l&=\sqrt{N/j}\qquad\text{if }q\text{ is inner},\\
  K_b&=\frac{j}{N}+\frac{N-j}{Na}.
 \end{aligned}}
\tag{30.6.28}
$$

 Use $1/0=\infty$, with the last summand taken as zero at $j=N$. All comparison constants are absolute. The upper bound $\sqrt{N/j}$ follows from [(30.6.27)](#equation-optimal-averaging-into-the-model-commutant-partial-critical-targets) with $V=U^j$. For $a>0$ use the two-sided map with target $C_{U^N}=C_U U^{N-1}$ followed by multiplication by $U(W)^j/q(z)$. This gives the upper bound $1/a$.

For inner $q$, [(30.6.25)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters-2) gives an exact lower bound. In the basis from $K_{U^N}=\bigoplus_{b=0}^{N-1}U^b K_U$ one has $E_B=N^{-1/2}(U^b E_U)_{b=0}^{N-1}$, choosing consistent square roots. There is a unit vector $g=C_U f\in K_U$ with $f\in K_U$. Indeed $C_U H^2$ has codimension $\deg U-1$, and if $C_U f\in K_U$ then $f\perp U H^2$ by inner multiplication. Multiply $E_B v=\psi$ by $f$ and project onto $K_{U^j}$. The right side is $U^{j-1}g$ of norm one and the blocks $b\ge j$ on the left disappear. The row of remaining blocks has pointwise norm at most $\sqrt{j/N}$, giving $1\le\sqrt{j/N}\|v\|_\infty$.

<a id="part-optimal-averaging-into-the-model-commutant-the-lower-bounds-at-a-single-parameter"></a>

#### (iv) The lower bounds at a single parameter

Fix $t=q(z)$ and set $J=J_t$ on $\mathbb C^N$ by $Je_b=e_{b+1}$ for $b<N-1$, $Je_{N-1}=t e_0$. In the preceding basis,

$$
U(W)=J\otimes I_{K_U}.
$$

 This follows directly from the Wold representation. More generally the $(i,k)$ entry of $W$ in the $K_U$ index is $S_U(\cdot)_{ik}(J)$. Indeed grouping the powers of $U$ by residues modulo $N$ is the Wold representation for the power map on the $U$ variable. By the same argument $C_U(W)$ has entries $[C_U(S_U(\cdot))_{ik}]\,(J)$.

Use $f,g$ from [Proposition 30.6.4(iii)](#part-optimal-averaging-into-the-model-commutant-partial-critical-targets). The scalar function $g^* C_U(S_U(u)) f$ equals one on the disk, by contractivity and its value one at $u=0$, where the calculus compresses multiplication to $K_U$. Therefore the map

$$
\Lambda(T)=(I\otimes g^*)\,\Phi_z(T\otimes I)\,(I\otimes f)
$$

 has no greater norm, commutes in its output with $J$, is left-equivariant for $J$, and sends $I$ to $J^{j-1}$. It preserves right equivariance when imposed. We now work solely with $J$.

For the left bound average over phases $\omega^N=1$ the maps

$$
T\longmapsto \omega^{-(j-1)} R_\omega
          \Lambda(R_\omega^* T R_\omega) R_\omega^*,\qquad
                         R_\omega e_b=\omega^b e_b.
$$

 All requirements persist since $R_\omega J R_\omega^*=\omega J$. Denote the average by $\Lambda_0$, with norm $K$. As $J$ is cyclic, each commuting matrix is a polynomial of degree below $N$ in $J$, determined by its first column. With $E_{ib}$ the matrix units, the averaging and left equivariance give

$$
\Lambda_0(E_{ib})=c_b J^{i+j-1-b+N\mathbf1_{b\ge j}},\qquad
        \lambda=\sum_{b<j}c_b,\qquad
                1-\lambda=t\sum_{b\ge j} c_b .
$$

 Applying this to the partial shift $\sum_{b\ge j} E_{b-j,b}$ gives $|1-\lambda|\le |t|K$, since $\|J^{N-1}\|=1$.

Let $P_j$ project onto the first $j$ basis vectors. Then $\Lambda_0(P_j)=\lambda J^{j-1}$. Take $|\xi|=1$ with $\xi^N t\ge0$ real and put $A=\sum_{b=0}^{N-1}\xi^b J^b$. The first $j$ columns have lengths at most $\sqrt N$, so $\|A P_j\|\le\sqrt{Nj}$. Also $\|A J^{j-1}\|\ge (N-j+1)/2$. To see this, conjugate $\xi J$ by the diagonal unitary with entries $\xi^b$ to get $J_{|t|}$. Up to a scalar phase the resulting matrix is nonnegative with all entries on and below the diagonal of offset $j-1$ at least one. Test the first $N-j+1$ inputs and last $N-j+1$ outputs on normalized constant vectors. Left equivariance on $AP_j$ thus gives $K\ge|\lambda|\sqrt{N/j}/4$ when $j\le N/2$. Together with the estimate on $1-\lambda$, this gives $K\ge (4\sqrt{j/N}+|t|)^{-1}$. For $j>N/2$ use $K\ge1$. Taking the supremum over the parameters proves the first line of [(30.6.28)](#equation-optimal-averaging-into-the-model-commutant-partial-critical-targets-2).

For the two-sided bound, $E_{ib}=J^i E_{0,N-1}J^{N-1-b}$ implies

$$
J^{j-1}=N J^{N-1}\Lambda(E_{0,N-1}) .
$$

 At $t=0$ this is impossible for $j<N$ by the range of $J^{N-1}$. At $t\ne0$ the identity determines the map uniquely on all matrix units. It is

<a id="equation-optimal-averaging-into-the-model-commutant-the-lower-bounds-at-a-single"></a>

$$
\Lambda(T)=\frac1N\sum_{k=0}^{N-1} J^k T J^{j-1-k}.
\tag{30.6.29}
$$

 Indeed the sum commutes with $J$ by $J^N=tI$, has both module identities and the prescribed value on $I$. Its norm is exactly $j/N+(N-j)/(N|t|)$. The triangle inequality gives this upper bound since negative powers involved have norm $1/|t|$. To attain it, send the distinct unit vectors $e_{(j-1-k)\bmod N}$ by a unitary $T$ to $e_{N-1-k}$, multiplying the latter by the phase $t/|t|$ when $k\ge j$. Each summand on $e_0$ then contributes its full norm in the direction $e_{N-1}$. For $j=N,t=0$ the norm lower bound one suffices.

<a id="part-optimal-averaging-into-the-model-commutant-the-matching-two-sided-construction"></a>

#### (v) The matching two-sided construction

When $a>0$ use [(30.6.29)](#equation-optimal-averaging-into-the-model-commutant-the-lower-bounds-at-a-single) with $J$ replaced by $A=J\otimes I=U(W)$ and $T$ acting on the full space. For $j=N$ this works even at zero since no exponent is negative, and the commutation follows by continuity. This first map has the same upper bound at every amplification and lands in the commutant of $A$. It intertwines left and right multiplication by $W$, since $A$ commutes with $W$.

For its output $X=[X_{ik}]$, indexed by $K_U$ with $N$-square entries, each $X_{ik}$ commutes with $J$, hence is a polynomial in $J$. Apply the second map

<a id="equation-optimal-averaging-into-the-model-commutant-the-matching-two-sided-construction"></a>

$$
X\longmapsto
     \sum_{i,k}(E_U)_i(W)\,(X_{ik}\otimes I_{K_U})\,(D_U)_k(W).
\tag{30.6.30}
$$

 It is completely contractive by the row and column bounds and amplification of $X$. All output terms commute with $W$, since $X_{ik}\otimes I$ is a polynomial in $U(W)$. For left multiplication by $W$, the block entries of $W X$ use $S_U(\cdot)_{ih}(J) X_{hk}$. In [(30.6.30)](#equation-optimal-averaging-into-the-model-commutant-the-matching-two-sided-construction) the first factor tensored by the identity is $S_U(\cdot)_{ih}(U(W))$. The middle identity of [(30.6.24)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters) for $U$, evaluated at $W$, now gives the desired left identity. The last identity of [(30.6.24)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters) gives the right one. The value on $A^{j-1}$ is $C_U(W)U(W)^{j-1}$. Both maps are analytic in $z$ whenever used here. This proves the final line of [(30.6.28)](#equation-optimal-averaging-into-the-model-commutant-partial-critical-targets-2).

<a id="part-optimal-averaging-into-the-model-commutant-implication-and-limit-for-the-inverse"></a>

#### (vi) Implication and limit for the inverse

For $B=U^N$, [(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2) costs at most $C_\delta\log(2\deg U)$, since apart from zero every critical value is an $N$-th power of a critical value of $U$. Thus [(30.6.23)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem-2) gives a commuting analytic solution of

<a id="equation-optimal-averaging-into-the-model-commutant-implication-and-limit-for-the-inverse"></a>

$$
F(z,W)X=C_U(W)U(W)^{j-1},\qquad
        \|X\|_\infty\le C_\delta\log(2\deg U)
                              \min(\sqrt{N/j},1/a).
\tag{30.6.31}
$$

 This uses the full open-bidisk bounds $\delta\le |F|\le1$, with any finite row length and Euclidean norms. In particular the power fraction can be any fixed positive number, uniformly in $N$. For $U(w)=w$, $q(z)=z$, $j=1$, every linear conversion as in [(30.6.22)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem) costs at least $\sqrt N$. Yet the actual commuting right inverse has a uniform bound by solving the disk equation for $F(w^N,w)$ and evaluating at $W$, as $W^N=zI$. This comparison shows why [(30.6.28)](#equation-optimal-averaging-into-the-model-commutant-partial-critical-targets-2) cannot by itself obstruct any inverse bound.

<a id="part-optimal-averaging-into-the-model-commutant-improving-the-power-dependence-with-an-additional-scalar-column"></a>

#### (vii) Improving the power dependence with an additional scalar column

Fix now $m,\delta$. Take $s=S_w\ge1$, $\gamma>1-(2/\pi)\arcsin(1/s)$. For $s<1$ uniform division already gives commuting solutions with a uniform bound. In the same setting $B=U^N$, $1\le j\le N$ there is a commuting analytic column $Z$ satisfying

<a id="equation-optimal-averaging-into-the-model-commutant-improving-the-power-dependence-with-an"></a>

$$
\boxed{\quad
 F(z,W)Z=U(W)^{j-1},\qquad
 \|Z\|_\infty\le C_{m,\delta,\gamma}
          \big\{\log(2\deg U)+[1+\log(N/j)]^\gamma\big\}.
 \quad}
\tag{30.6.32}
$$

 This removes the factor $C_U(W)$ as well as improving the small-fraction dependence. We use the one-axis [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements). The additive estimate of [(30.6.15)](#equation-additive-scalar-division-on-finite-blaschke-covers-statement) addresses a stronger scalar residual requirement at $j=1$. Here no estimate on a residual off the graph is required, and we retain the fraction $j/N$.

First use an algebra parent with the closed-bidisk gap. Write $P=U^{j-1}$, $Q=C_B=C_U U^{N-1}$. If $Q$ is constant use [(30.6.31)](#equation-optimal-averaging-into-the-model-commutant-implication-and-limit-for-the-inverse) at $j=N=1$. Otherwise apply [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with any fixed positive slack, say one, and an exponent $\gamma'$ strictly between $1-(2/\pi)\arcsin(1/s)$ and $\min(1,\gamma)$. List each occurrence of a zero of $U$ with preceding multiplicity $j-1$ and additional multiplicity $N-1$, omitting that list if $N=1$. List the $\deg U-1$ critical points of $U$ with multiplicity, each with preceding multiplicity zero and additional multiplicity one. Repetitions are allowed. Thus the parameter in [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) satisfies

$$
T^\alpha\le(\deg U)((N-1)/j)^\alpha+\deg U-1 .
$$

 We obtain $P=F G+P Q H$, with $\|H\|_\infty\le s+1$ and $\|G\|_\infty\le C_{m,\delta,\gamma}[1+\log(\deg U)+\log(N/j)]^{\gamma'}$. Take $X$ from [(30.6.31)](#equation-optimal-averaging-into-the-model-commutant-implication-and-limit-for-the-inverse) at the full index $N$, so its target is $Q(W)$. Use

$$
Z=G(z,W)+X\,P(W)H(z,W).
$$

 Complete contractivity gives [(30.6.32)](#equation-optimal-averaging-into-the-model-commutant-improving-the-power-dependence-with-an). The argument also gives the additive bound with $C_\delta\log(2\deg U)$ replaced by any available bound for the initial matrix right inverse in [(30.6.23)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem-2), keeping the full $\gamma'$-power term for $G$.

For a bounded analytic open-bidisk parent apply the scalar step to $F(rz,rw)$, then take locally uniform limits of $G,H$ for the fixed $U,N,j$. This gives the same identity and bounds in $H^\infty$. Now use the matrix inverse for the original parent in [(30.6.23)](#equation-optimal-averaging-into-the-model-commutant-the-conversion-problem-2). No continuity of $q$ at the boundary has been used. A remaining test is to improve [(30.6.32)](#equation-optimal-averaging-into-the-model-commutant-improving-the-power-dependence-with-an) when $q$ approaches zero and $j/N$ is small. At $q=0,\ U(w)=w,\ j=1$ a uniform bound would already imply the full theorem by the commuting model criterion of [§30.3](#section-uniform-matrix-inverses-on-branched-covers).

<a id="part-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform-left-module-conversion"></a>

#### (viii) The critical-point condition for uniform left-module conversion

For arbitrary $B$ let $a_i$ be its critical points in the disk, with multiplicities. Define the packing quantity and the minimum length squared by

$$
D_x=\sum_i(1-\rho(x,a_i)^2),\quad D=\sup_{x\in\mathbb D}D_x,\qquad
   l=\inf_{x\in\mathbb D}L(x),\qquad L=|E_B|^2 ,
$$

 where $\rho$ is pseudohyperbolic distance. Then

<a id="equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform"></a>

$$
\boxed{\qquad c\,\frac{e^{-D_x/2}}{1+D_x}\le L(x)\le
                   \frac{C}{1+D_x}.\qquad}
\tag{30.6.33}
$$

 Consequently for $\psi=1$ and inner parameters the costs $K_l$ of any family are uniformly bounded exactly when $D$ is uniformly bounded. Necessity follows by testing $E_B v=1$ at points of small length. Sufficiency uses the disk corona bound for Euclidean rows independent of length, as in [§30.3](#section-uniform-matrix-inverses-on-branched-covers), and [(30.6.25)](#equation-optimal-averaging-into-the-model-commutant-exact-description-for-inner-parameters-2). The upper bound applies to all parameters. In particular a bound on this critical-point packing **and** a bound on the relevant critical-value packing of [(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2) give uniform commuting right inverses.

For the proof center the variable at any $x$ by a disk automorphism. The quantities $L,h$ of [Proposition 30.6.1](#proposition-degree-free-division-for-the-inner-derivative-and-normalized-evaluation) compose with this automorphism since its derivative is zero-free on the closed disk, its modulus transforms the hyperbolic metric, and the inner derivative factor simply composes up to phase. Denote the new critical points by $b_i$, with $D_x=\sum_i(1-|b_i|^2)$. By [(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2),

$$
0\le\Delta\log L\le \Delta\log(1/(1-|w|^2)).
$$

 Taking circular means at radius $r\in(0,1)$ and using $L\ge |C_B|$ in these coordinates gives

$$
-\log L(0)\le \log(1/(1-r^2))+
            \sum_i-\log\max(r,|b_i|)\le \log(1/(1-r^2))
                           +D_x/(2r^2).
$$

 Here the mean of the logarithm of a Blaschke factor is $\log\max(r,|b_i|)$, and $-\log u\le(1-u^2)/(2r^2)$ for $r\le u\le1$. Take $r^2=(1+D_x)/(2+D_x)$ for the lower bound.

For the upper bound suppose $D_x>1$. Write $b(r)$ for the circle mean of $-\log L$ and $H(r)$ for the circle mean of $h^2$. At $|w|=r$,

$$
\frac{(1-r^2)D_x}{4}\, h(w)^2
     \le -h(w)^2\log |C_B(w)|^2
     \le 2(-\log L(w))+1 .
$$

 The first inequality follows from the product formula and $1-\rho(w,b_i)^2\ge(1-r^2)(1-|b_i|^2)/4$. The second follows from $|C_B|=hL$, using $0\log 0=0$. Thus $H(r)\le8(b(r)+1)/(D_x(1-r^2))$. Put $t=-\log(1-r^2)$. By [(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2) and the radial mean formula,

$$
-\frac{db}{dt}=1-
       \frac{\int_0^r H(u)\,u(1-u^2)^{-2}\,du}
            {\int_0^r u(1-u^2)^{-2}\,du} .
$$

 In particular $0\le-db/dt\le1$, so $e^t(b(r)+1)$ is increasing. Hence the preceding fraction is at most $8(b(r)+1)/(D_x(1-r^2))$. Set $X=D_x e^{-t}$, $v(X)=b(r)+1$. We obtain

$$
v'(X)+\frac8{X^2} v(X)\ge \frac1X,\qquad
  e^{-8/D_x}v(D_x)\ge
       \int_1^{D_x} e^{-8/X}\frac{dX}{X}\ge \log D_x-8 .
$$

 The endpoint at $r=0$ follows by continuity. Since $v(D_x)=1-\log L(0)$, this proves the upper bound in [(30.6.33)](#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform). It has the correct order at the origin for $B(w)=w^n$.

The exponential in the lower estimate cannot in general be replaced by an inverse polynomial. Fix $0<c<1$ and let

$$
B(w)=w\frac{w^n-c}{1-cw^n}.
$$

 At zero $L(0)=1/|O_B(0)|\le C_c/n$, since on the circle $|B'|=1+n(1-c^2)/|1-cw^n|^2$ and $O_B$ has no zeros. The critical points are the $n$ roots of $w^n=s_n$, where the smaller root $s_n$ of

$$
c s^2-[1+c^2+n(1-c^2)]s+c=0
$$

 lies in $(0,1)$ and is comparable to $1/n$ for fixed $c$. Set $r=s_n^{1/n}$. Summing the Poisson kernels of these equally spaced points gives

$$
D_x=n(1-r^2)\frac{1-|x|^2}{1-r^2|x|^2}
                         \frac{1-s_n^2|x|^{2n}}{|1-s_n x^n|^2}.
$$

 The last factor is $1+O_c(1/n)$ uniformly. The middle factor is at most one and equals one at zero. Since $n(1-r^2)=2\log n+O_c(1)$, we get $D=2\log n+O_c(1)$. Even with an additional inverse polynomial in $1+D$, the exponent $1/2$ in the lower bound of [(30.6.33)](#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform) cannot be decreased. Meanwhile every critical value has modulus $r|s_n-c|/(1-cs_n)$, tending to $c$. Thus the critical values stay in a fixed compact subdisk and [§30.3](#section-uniform-matrix-inverses-on-branched-covers) gives a uniform initial matrix bound. For inner $q$, even in this example the unweighted left-module conversion costs at least $c'\sqrt n$, with $c'>0$ depending on $c$.

As a separate consequence for [Proposition 30.6.1](#proposition-degree-free-division-for-the-inner-derivative-and-normalized-evaluation), take $p=1/(1+D)$ in [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels)–[(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences). By [(30.6.33)](#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform) the factor $L^p$ is uniformly bounded below. After rescaling, [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences) for targets dominated by $|a|^{n-1}$ alone therefore costs $C_{m,\delta}(1+D+\log^+(D_0/n))$, where $D_0$ is the terminal exponent. This uses critical points with multiplicity. There is no uniform bound on $D$ in the unrestricted question.

<a id="proposition-sharp-degree-free-transfers-with-powers-of-the-inner-derivative"></a>

### Proposition 30.6.5. Sharp degree-free transfers with powers of the inner derivative

We sharpen [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences) at the cost of extra copies of the inner derivative. At a bounded ratio the number of copies and both budgets are uniform. For an unbounded ratio the number of copies grows at most polynomially in that ratio. The column has the same logarithmic exponent as on the coordinate disk. The two-axis coefficient retains the strict gain of [Proposition 8.8.6](delayed-division-and-powers.md#proposition-strict-gain-for-two-moving-delays) for $s>1$. This will allow quotient weights on general covers.

<a id="part-sharp-degree-free-transfers-with-powers-statement"></a>

#### (i) Statement

Use $A=A(\mathbb D^2)$, fixed $m,\delta$, a parent $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk, Euclidean norms, and one or both distinct axes $x$. Let $p$ be the number of axes, $s=S_z=S_w\ge1$, and let $B_p^*$ be the constants of [(30.6.15)](#equation-additive-scalar-division-on-finite-blaschke-covers-statement). Fix $\epsilon>0,\ \gamma>1-(2/\pi)\arcsin(1/s)$. When $s<1$ use uniform inversion instead.

Given a real $L\ge1$, choose a positive integer $M\le C_{\epsilon,\gamma}(1+L)^{C_{\epsilon,\gamma}}$. For each axis let $B_x$ be any nonconstant finite Blaschke product and $C_x$ the inner factor of its derivative. For **all** integers

$$
k_x\ge0,\qquad 1\le D_x\le L(1+k_x)
$$

 we have, with algebra coefficients,

<a id="equation-sharp-degree-free-transfers-with-powers-of-statement"></a>

$$
\boxed{\begin{aligned}
        \prod_x C_x^M B_x^{k_x}
            &= F G+\left(\prod_x B_x^{D_x}\right)H,\\
        \|H\|_\infty &\le B_p^*+\epsilon,\qquad
        \|G\|_\infty\le C_{\epsilon,\gamma}[1+\log L]^\gamma .
 \end{aligned}}
\tag{30.6.34}
$$

 All constants may depend on $m,\delta$. The choice of $M$ precedes every product, exponent and parent, and any larger integer works. Products and powers always refer to the indicated single coordinate. In particular the result includes postcomposition of each $B_x$ with arbitrary automorphisms, which does not change its critical factor up to phase. We do not divide a column by $C_x$.

The following proof uses the evaluation pair of [Proposition 30.6.3](#proposition-additive-scalar-division-on-finite-blaschke-covers) twice. It resolves a problem with applying a single small fixed power at a zero of $B$ when $k$ tends to infinity. The sublevel of $B^D$ can then require charts near the entire image circle. A portion of the preceding exponent makes the angular localization analytic.

<a id="part-sharp-degree-free-transfers-with-powers-a-local-statement-on-an-image-fiber"></a>

#### (ii) A local statement on an image fiber

Write $B,C,E,E^\#$ on one axis as in [Proposition 30.6.3(ii)](#part-additive-scalar-division-on-finite-blaschke-matrix-evaluation). Use $\rho$ for pseudohyperbolic distance and $\phi_a(u)=(u-a)/(1-\bar a u)$. Fix an interior value $\lambda$ of the image disk. For parameters $0<\tau,\eta<1/4$ there is $\kappa>0$, with $1/\kappa$ bounded by a fixed polynomial in $1/\tau,1/\eta$, and a finite list of points $a_i\in\mathbb D$ with disk algebra weights $w_i$ such that

<a id="equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image"></a>

$$
\begin{gathered}
     \sum_i w_i=C,\qquad \sum_i |w_i|\le1,\\
     |C(x)|>1-\kappa,\quad \rho(B(x),\lambda)\le1-\tau
       \quad\Longrightarrow\quad
       \sum_i |w_i(x)|\,|\phi_{a_i}(x)|^J\le 2\eta
       \quad (J\ge 2\tau^{-1}\log(1/\eta)).
 \end{gathered}
\tag{30.6.35}
$$

 Here $x$ is interior for the implication. Constants are independent of the value $\lambda$.

Take all roots $a_i$ of $B=\lambda$ for which

$$
h(a_i)=\frac{(1-|a_i|^2)|B'(a_i)|}{1-|B(a_i)|^2}
                                \ge 1-\omega ,
$$

 with $\omega=c_1\eta^4$ for a sufficiently small absolute $c_1$. They are simple. Their separation products are at least $1-\omega$, by the derivative formula at each zero of $\phi_\lambda\circ B$, dropping the other roots. Put $e_i=E(a_i)^*/|E(a_i)|$. These are normalized model kernels up to phase. They need not be orthogonal for interior $\lambda$, since their unnormalized kernel pairings are $(1-|\lambda|^2)/(1-\bar a_i a_j)$.

For any coefficients $b_i$,

$$
\left\|\sum b_i e_i\right\|\le A_0\|b\|_2,\qquad
                 A_0\le1+c\sqrt\omega .
$$

 Indeed the normalized model kernels at those points have the same Gram matrix, up to phases, as the normalized Hardy kernels by cancellation of $1-|\lambda|^2$. Use Earl's interpolation bound as stated in Gorkin, McCarthy, Pott and Wick, Theorem 2.2 [[20]](../references.md#ref-gorkin-gram), which permits the constant $((1+\sqrt{1-(1-\omega)^2})/(1-\omega))^2$. Interpolate arbitrary signs, apply the multiplier adjoint to the corresponding signed kernel sum to remove the signs, square and average. One may take a limit in the interpolation budget. The bound applies also to finite lists, either directly or by appending a sequence tending to a boundary point with each successive root arbitrarily far in pseudohyperbolic distance from all earlier ones and summable losses in the products. The cases of zero and one selected point need no interpolation.

Take fixed positive semidefinite matrices

$$
W_i=e_i e_i^*/A_0^2,\qquad W_0=I-\sum_{i\ne0} W_i,
                 \qquad w_i=E W_i E^\# .
$$

 Give the extra index zero the arbitrary center $a_0=0$. The sum identity in [(30.6.35)](#equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image) follows from [Proposition 30.6.3](#proposition-additive-scalar-division-on-finite-blaschke-covers), and the absolute bound follows from Cauchy–Schwarz applied with $W_i^{1/2}$.

To prove localization, suppose the two premises of [(30.6.35)](#equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image) hold. By [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature), $h(x)\ge |C(x)|$. Move $x$ and $B(x)$ to zero by disk automorphisms and choose phase so the new function is $z g(z)$ with $\|g\|\le1,\ g(0)=h(x)>1-\kappa$. On $|z|\le 1-\tau/2$, Schwarz–Pick gives $|1-g(z)|\le4\kappa/\tau$. If $\kappa\le\tau^2/16$, Rouché's theorem gives a root $a_i$ of $B=\lambda$ within distance $1-\tau/2$ from $x$. Apply Schwarz–Pick to $C$, after a phase rotation at $x$, to get $|C(a_i)|\ge1-4\kappa/\tau$, so that the root is selected for $4\kappa/\tau\le\omega$. Moreover

$$
E(a_i)e_i=|E(a_i)|\ge |C(a_i)|,\qquad
                    |E(x)e_i|\ge1-16\kappa/\tau^2
$$

 by the same estimate. Thus $E(x)W_i E(x)^*\ge1-\eta^2$ if $c_1$ and then $c_2$ are sufficiently small, with $\kappa=c_2\omega\tau^2$. The sum of moduli of all other weights is at most $\eta$ by Cauchy–Schwarz. The selected power is at most $\eta$, proving [(30.6.35)](#equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image).

<a id="part-sharp-degree-free-transfers-with-powers-localization-with-an-unbounded-preceding-power"></a>

#### (iii) Localization with an unbounded preceding power

Work on one axis with $0\le k,\ 1\le D\le L(1+k)$. Put $b=\lceil k/2\rceil,\ m_0=\lfloor b/2\rfloor+1,\ N=4m_0$. There is a finite list of disk points $\alpha_i$ and disk algebra coefficients $d_i$ such that, for integers $M,J\ge2$ bounded polynomially in $1/\eta,1+L$,

<a id="equation-sharp-degree-free-transfers-with-powers-of-localization-with-an-unbounded-preceding-power"></a>

$$
\begin{aligned}
    &\sum_i d_i=C^{M-1}B^b,\qquad \sum_i |d_i|\le1,\\
    &\sum_i |d_i(x)|\,|\phi_{\alpha_i}(x)|^J\le3\eta
                             \qquad (|B(x)|^D\le1/2).
 \end{aligned}
\tag{30.6.36}
$$

 Once fixed, larger $M,J$ also work, multiplying all coefficients by the extra power of $C$. Neither integer depends on $k,D,B$.

For the $N$-th roots of unity $\zeta_j$, put

$$
\begin{aligned}
      K_{m_0}(v)&=\sum_{|l|<m_0}(1-|l|/m_0)v^l,\qquad
      A_j(u)=N^{-1}u^b K_{m_0}(\bar\zeta_j u),\\
      \lambda_j&=(1-1/m_0)\zeta_j .
 \end{aligned}
$$

 These are polynomials in $u$ after clearing powers in $A_j$, and $\sum_j A_j=u^b$. On the circle the kernels are nonnegative, so the sum of moduli is one. Removing the common power at zero and using the maximum principle on the vector in first norm gives

$$
\sum_j |A_j(u)|\le |u|^{b-m_0+1},\qquad
       |A_j(u)|\le \frac{4}{N m_0 |1-\bar\zeta_j u|^2}.
$$

 The second estimate uses $K_m(v)=v^{1-m}(1-v^m)^2/[m(1-v)^2]$. When $b=0$, the zeroth power is one everywhere.

For $R\ge4$, the sum over $|u-\zeta_j|>R/m_0$ is at most $c/R$. Indeed for each dyadic annulus of distances $[r,2r]$ above this threshold there are at most $c N r$ centers, by spacing (with no centers for $r>2$). Sum the second bound. Fix $R\le c'/\eta$ large enough for this tail to be at most $\eta$. When $|u|^D\le1/2$ we have

$$
1-|u|\ge1/(2D)\ge c/(L m_0).
$$

 For the remaining centers $|1-\bar\lambda_j u|\le (1+R)/m_0$, hence

$$
1-\rho(u,\lambda_j)\ge c/[L(1+R)^2]=:\tau
$$

 with a sufficiently small absolute $c$. This includes $m_0=1$.

Apply [(30.6.35)](#equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image) separately for every $\lambda_j$ and use the combined indices $(j,i)$, taking

$$
d_{ji}=C^{M-2} A_j(B)\,w_{ji},\qquad
                          \alpha_{ji}=a_{ji}.
$$

 Choose $J$ the least integer at least $2\tau^{-1}\log(1/\eta)$, and $M=2+\lceil\kappa^{-1}\log(1/\eta)\rceil$. If $|C|\le1-\kappa$, the extra factor alone bounds the sum by $\eta$. Otherwise apply [(30.6.35)](#equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image) on the retained centers and the tail bound on the others. This proves [(30.6.36)](#equation-sharp-degree-free-transfers-with-powers-of-localization-with-an-unbounded-preceding-power).

<a id="part-sharp-degree-free-transfers-with-powers-exact-correction-and-the-parameter-order"></a>

#### (iv) Exact correction and the parameter order

Set $Q=\prod_x B_x^{D_x}$ and reserve

$$
P=\prod_x C_x B_x^{k_x-b_x}.
$$

 By [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences)–[(30.6.5)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences-2) on each axis we have $P=F V+Q W$ with

$$
\|V\|+\|W\|\le c_{m,\delta}(1+\log L)^2=:K_L .
$$

 Indeed $D_x/(1+k_x-b_x)\le 2L$. For two axes substitute the second identity in the remainder of the first after multiplication by the second target. We can take $K_L\ge1$. This is the only use of the preliminary lift, which need not have a sharp last coefficient.

Take $0<\eta<1/4$ sufficiently small in terms of $\epsilon,s,K_L$, as specified below. Form [(30.6.36)](#equation-sharp-degree-free-transfers-with-powers-of-localization-with-an-unbounded-preceding-power) on each axis with the same $M,J$. For each tuple of indices use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements)–[(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) at one point per axis, without a preceding power, to write

$$
1=F X_{\mathbf i}
          +\left(\prod_x\phi_{\alpha_{x i_x}}(x)^J\right)Y_{\mathbf i},
 \qquad
  \|X_{\mathbf i}\|\le c_{\epsilon,\gamma}[1+\log J]^\gamma,\qquad
             \|Y_{\mathbf i}\|\le B_p^*+\epsilon/2 .
$$

 Multiply by $\prod_x d_{x i_x}$ and sum. The new column $X$ has the same bound. The remainder $T$ has norm at most $B_p^*+\epsilon/2=:A_1$, and on the union of the $|B_x|^{D_x}\le1/2$ it has modulus at most $3\eta A_1$, by [(30.6.36)](#equation-sharp-degree-free-transfers-with-powers-of-localization-with-an-unbounded-preceding-power) on the indicated axis and the absolute bound on the other. Apply [(8.7.29)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner)–[(8.7.30)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-2) to write

$$
T=U+Q T_1,\qquad \|U\|\le c_0\eta A_1
$$

 for an absolute $c_0$. By inner modulus $\|T_1\|\le A_1+\|U\|$. Multiply the summed equation by $P$ and use the reserved identity just on $P U$. This gives [(30.6.34)](#equation-sharp-degree-free-transfers-with-powers-of-statement) with

$$
G=P X+V U,\qquad H=P T_1+W U .
$$

 Choose $\eta=\min(1/8,\epsilon/[2c_0 A_1(1+K_L)])$, increasing $c_0$ if needed. Thus the correction to the column costs at most $\epsilon/2$ and the required coefficient bound follows. Both $M,J$ remain polynomially bounded in $1+L$ with constants allowed in [(30.6.34)](#equation-sharp-degree-free-transfers-with-powers-of-statement), so $1+\log J\le C_\epsilon(1+\log L)$.

**Checks.** When $k=0$ the construction has only the central image value and uses no negative powers. When $B=x^d$ the target is $x^{M(d-1)+dk}$, so the theorem does not give undelayed division on $x^d=0$. A shift $B=\phi_a(x^d)$ retains the factor $x^{M(d-1)}$ up to phase, even for tiny nonzero $a$. Thus the small-shift obstruction in [Proposition 36.2.4](normal-actions-at-the-slice-threshold.md#proposition-recursive-inner-tests-and-an-exactness-obstruction) is respected. For fixed $L$ the same exponent $M$ works at all dyadic indices. This last point allows clearing denominators at a cost depending on recursion depth rather than on the largest index.

<a id="section-the-critical-factor"></a>

## 30.7. The critical factor

A single critical factor can suffice for simultaneous shifts and certain graph differences. For target one, [Theorem 30.7.7](#theorem-one-regular-side-at-each-blaschke-level) uses critical-point packing on one side at each common level. The preferred side may depend on the level, even in the absence of an analytic rule for choosing it.

<a id="proposition-one-critical-factor-and-simultaneous-shifts"></a>

### Proposition 30.7.1. One critical factor and simultaneous shifts (conditional)

A single critical factor on the target gives exact, degree-independent division by products of shifts of an arbitrary finite Blaschke product. At the non-strict endpoint the sharp last coefficient is governed by **simultaneous** constant limits of the outer disk functions. We allow a moving vector in the proof, split the critical factor into two analytic arrays, and correct a small additive error while paying for just one copy of that factor.

<a id="part-one-critical-factor-and-simultaneous-shifts-the-estimate"></a>

#### (i) The estimate

Let $A=A(\mathbb D^2)$, $m\ge1,\ 0<\delta<1$ fixed, $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Use Euclidean norms, uniform function norms and $s=S_z=S_w$. Write $x$ for either axis and $y$ for the other. Let $a(x)$ be any nonconstant finite Blaschke product and $C_a$ the finite Blaschke product formed from the zeros of $a'$ in the disk, with multiplicities. Use any phase and take $C_x=1$.

Fix a nonempty family $\mathscr B$ of $r$-tuples $B=(B_1,\ldots,B_r)$ of disk algebra contractions, $r<\infty$. Write

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-estimate"></a>

$$
\mathcal C=\left\{c:\ B_n\circ\alpha_n\longrightarrow c
       \ \text{locally uniformly on the open disk},\
       B_n\in\mathscr B,\ \alpha_n\in{\rm Aut}(\mathbb D)\right\},
\tag{30.7.1}
$$

 where $c$ is constant and the same automorphism is used on every component. This set is compact by diagonal choice and contains the boundary values of every tuple by continuity. Let $t=(t_1,\ldots,t_h)$ consist of arbitrary bidisk algebra contractions, $h\ge0$ fixed. Fix $P,Q$ in the polydisk algebra of $r+h$ variables with

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-estimate-2"></a>

$$
Q(c,v)\ne0\quad(c\in\mathcal C,\ v\in\overline{\mathbb D}^{\,h}),
 \qquad A_*=\max_{c,v}\left|\frac{P(c,v)}{Q(c,v)}\right|
\tag{30.7.2}
$$

 on this compact set. Put $P_0=P(B(a),t)$, $Q_0=Q(B(a),t)$. For arbitrary integers $j,D\ge0$ with $D\le K(j+1)$, $K<\infty$ fixed and positive, we have

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-estimate-3"></a>

$$
\boxed{\quad C_a\,a^j P_0=F G+a^D Q_0 H,\qquad
              \|G\|+\|H\|\le C.\quad}
\tag{30.7.3}
$$

 The coefficients are in $A$, with the bound depending only on $m,\delta,K,\mathscr B,P,Q,r,h$. There is no dependence on $a,B,t,j,D,F$ beyond the stated restrictions.

If $s=1$, for every $\epsilon>0$ one can take

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-estimate-4"></a>

$$
\|G\|\le C_\epsilon,\qquad \|H\|\le A_*+\epsilon .
\tag{30.7.4}
$$

 Under hypothetical failure with $s=1$ this last bound is sharp in the sense that the limit as the common column budget tends to infinity of the worst individual infimum of $\|H\|$ is $A_*$. This holds even for any fixed admissible pair $j,D$, provided $a=x$ is among the tests and $F,B,t$ vary independently. At $s<1$ uniform inversion gives $H=0$.

For example, let each $B_i$ be a finite Blaschke product from a family as in [(8.7.34)](delayed-division-and-powers.md#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion), and write $d_i=\min_{\mathcal C}|c_i|>0$. Tuples may have further joint restrictions. For $0\le\rho_i<d_i$, set $J_i=B_i(a)-\rho_i t_i$. For fixed integers $0\le e_i\le f_i$, [(30.7.3)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-3)–[(30.7.4)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-4) apply with

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-estimate-5"></a>

$$
P_0=\prod_i J_i^{e_i},\quad Q_0=\prod_i J_i^{f_i},\qquad
 A_*=\max_{c\in\mathcal C}\prod_i(|c_i|-\rho_i)^{e_i-f_i}.
\tag{30.7.5}
$$

 This uses only the indicated individual norm bounds on the added analytic functions. In particular, for $I=a^k B(a)$, $k\ge0$ and fixed $M\ge2$, we obtain

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-estimate-6"></a>

$$
C_a I=FG+I^M H,\qquad
                 A_*=\left(\min_{c\in\mathcal C}|c|\right)^{1-M}.
\tag{30.7.6}
$$

 Here $j=k,\ D=Mk,\ K=M$. The bound is uniform also at $k=0$, including arbitrarily small nonzero $B(0)$. The high coefficient need not contain $C_a$. Dropping the critical factor on the left includes the shifted-power obstruction of [Proposition 36.2.4(iii)](normal-actions-at-the-slice-threshold.md#part-recursive-inner-tests-and-an-exactness-a-quantitative-separation-of-the-two-conclusions).

<a id="part-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits"></a>

#### (ii) A Carleson estimate for simultaneous limits

Use [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels) with $a'=C_a O$, $O$ zero-free on the closed disk. Define

$$
L=\frac{1-|a|^2}{(1-|x|^2)|O|},\qquad
 u=\frac{(1-|x|^2)|a'|}{1-|a|^2}.
$$

 Both lie in $[0,1]$. Write $dA$ for normalized area. The Carleson norm uses the boxes of depth equal to normalized arc length, including the whole disk. For every open neighborhood $V$ of $\mathcal C$ and $\alpha>0$,

<a id="equation-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits"></a>

$$
\left\|\mathbf1_{\{B(a)\notin V\}} L^\alpha
                 \frac{dA(x)}{1-|x|}\right\|_{\rm Carl}
             \le C_{V,\mathscr B}(1+\alpha^{-1}).
\tag{30.7.7}
$$

First work in the input disk of $B$, denoting its variable by $z$. The dyadic Whitney boxes $W_I$ over arcs $I$, of depths in $(|I|/2,|I|]$, meeting $\{B\notin V\}$ have a uniform packing bound $\sum_{I\subset J}|I|\le C|J|$, summing only the selected boxes. Here and below the center belongs to the root box. This is the simultaneous argument of [§2.7(vi)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-what-the-slice-estimate-forces), [§2.7(xiii)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-seeing-only-constant-limits). For details, some fixed pseudohyperbolic radius $R<1$ and $\eta>0$ give $\int_{\Delta(z,R)}\sum_i |B_i'|^2dA\ge\eta$ at every bad point. Otherwise recenter and take $R\uparrow1,\eta\downarrow0$, obtaining by normal families and conformal invariance a simultaneous constant outside $V$. Choose one bad point $b_I$ per selected box. The disks of radius $R$ about these points have bounded overlap because depths are comparable to the center depth and horizontal distances are $O_R(|I|)$. For $I\subset J$ they lie in a fixed enlargement of the box over $J$. Apply the Carleson bound for $(1-|z|^2)\Delta\sum_i |B_i|^2\,dA$ from [Proposition 30.6.1(ii)](#part-degree-free-division-for-the-inner-a-uniform-integral-over-many-levels) to obtain the packing. The collection is finite for each tuple since all its boundary values are in $V$.

Put $\beta_b(z)=(z-b)/(1-\bar b z)$. Packing implies

$$
\sup_z\sum_I(1-|\beta_{b_I}(z)|^2)\le C,\qquad
   \mathbf1_{\{B(z)\notin V\}}\le C\sum_I(1-|\beta_{b_I}(z)|^2)^2 .
$$

 Indeed $\sum(1-|b_I|^2)\delta_{b_I}$ is Carleson by packing and dyadic covering. For the first estimate sum the kernel $(1-|z|^2)/|1-\bar z b_I|^2$ over successive doubled boxes above the direction of $z$, starting at depth $1-|z|$. Each term of this box sum costs $O(2^{-l})$ at doubling number $l$. For the second estimate two points of one Whitney box have pseudohyperbolic distance bounded away from one by the formula for $1-|\beta_b|^2$.

Now $U(x)=\sum_I (|\beta_{b_I}(a(x))|^2-1)$ is uniformly bounded subharmonic. The derivative formula for automorphisms gives

$$
(1-|x|^2)\Delta U(x)=
   \frac{4u(x)^2}{1-|x|^2}
                     \sum_I (1-|\beta_{b_I}(a(x))|^2)^2 .
$$

 The Carleson bound for this Laplacian measure handles the part of [(30.7.7)](#equation-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits) multiplied by $u^2$, even omitting $L^\alpha$. For $1-u^2$ use $\Delta L^\alpha\ge4\alpha L^\alpha(1-u^2)/(1-|x|^2)^2$ from [(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2). This proves [(30.7.7)](#equation-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits).

<a id="part-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization"></a>

#### (iii) The rough lift and a factorization

Put $q=a^D Q_0$. Take an integer $b\ge0$ such that $D\le 2K(b+1)$. For a vector $g$ of any finite length in the algebra with $|g(x,y)|\le\sqrt L\,|a|^b$ we have

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization"></a>

$$
g=U F^{\mathsf T}+q W,\qquad
                 \|U\|_{\rm HS}+\|W\|\le C .
\tag{30.7.8}
$$

 Vectors here are columns. The array norm takes the supremum of the pointwise Hilbert–Schmidt norm. A fixed multiplicative constant in the domination of $g$ costs that same factor.

Indeed choose a neighborhood $V$ as in [(30.7.7)](#equation-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits) on which $|Q(c,v)|\ge\kappa>0$ for all $v$ in the closed polydisk. On the $x$-circle $|q|\ge\kappa$. For $\min_y|q|<\kappa/2$ one has either $B(a)\notin V$ or $|a|^D<1/2$. The second set is absent at $D=0$. On the first use [(30.7.7)](#equation-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits), and on the second use [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels) with $n=b+1,\alpha=1/2$. This bounds the Carleson integral in [(36.2.22)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact)–[(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3) after a fixed normalization of $q$. Apply its vector proof as in [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences). In detail, the local inverse and cutoff are common to every entry, the skew equation has only $m+1$ scalar indices and its boundary integral is bounded by integrating the Euclidean norm. The support of the correction is compact in the open $x$-disk for each instance. This proves [(30.7.8)](#equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization), including the algebra assertion.

Let $N=\deg a$. For an orthonormal basis $(e_i)$ of $H^2\ominus a H^2$, use the two columns $E=(e_i)/\sqrt O$ and $\widetilde E=(\tilde e_i)/\sqrt O$ from [Proposition 30.6.3(ii)](#part-additive-scalar-division-on-finite-blaschke-matrix-evaluation), with $\tilde e_i=a\bar x\,\bar e_i$ on the circle. Then

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization-2"></a>

$$
|E|^2=|\widetilde E|^2=L,\qquad \widetilde E^{\mathsf T}E=C_a .
\tag{30.7.9}
$$

 In fact conjugation as displayed is an antiunitary involution on this model space by the strictly negative Fourier support of $\bar a e_i$. Use the kernel formula of [Proposition 30.6.1](#proposition-degree-free-division-for-the-inner-derivative-and-normalized-evaluation) for both bases. On the circle the pairing is $a\bar x |a'|/O=a'/O$ by positivity of $x a'/a$, and the functions extend analytically.

Take $b=\lceil j/2\rceil,\ b'=j-b$, and

$$
f=a^b E P_0,\qquad g=a^{b'}\widetilde E .
$$

 Then $g^{\mathsf T}f=C_a a^j P_0$ and both meet [(30.7.8)](#equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization) up to fixed constants. Apply [(30.7.8)](#equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization) to $f$ and multiply by $g^{\mathsf T}$ to get [(30.7.3)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-3). We will use the other lift to correct the sharp approximate identity.

<a id="part-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie"></a>

#### (iv) Where the singular image can lie

Assume $s=1$. For a regular torus probability (density bounded above and below by positive constants for each instance), let $\mathcal H=\overline A^{L^2}$. Test with $X\in\mathcal H^N$, $\|X\|\le1$, on any sequence with

$$
\|(M_F^*)^{\oplus N} X\|\longrightarrow0 .
$$

 Identify the coordinate isometry $M_x$ with a pure shift on $H^2(\mathcal W)$ and use $X$ also for the corresponding vector Hardy function, with values in $\mathcal W^N$. Purity follows by equivalence of each norm with the usual product Hardy norm. Put $\ell(x)=\log(1/|x|^2)$,

$$
Y=M_{a^b E}^* X,\qquad
   d\lambda= |a|^{2b}\|(E^*\otimes I_{\mathcal W})X'\|^2\ell\,dA .
$$

 The scalar-space vector $Y$ is singular by adjoint commutation and $|a^b E|\le1$. For every moving disk algebra scalar $R(x)$ of uniformly bounded norm,

<a id="equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie"></a>

$$
\|M_R^* Y\|^2=\int |R|^2 d\lambda+o(1),\qquad
            d\lambda\le L |a|^{2b}\|X'\|^2\ell\,dA .
\tag{30.7.10}
$$

Here are details for the varying-rank step. The packed-area conclusion of [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) and [(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2) holds for the measure $\|X'\|^2\ell\,dA$, and $\|X(0)\|\to0$. To see this, use the scalar-space estimate on the normalized nonzero components whose relative parent errors are at most a threshold tending to zero slowly. The sum of squared norms of the remaining components is bounded by the squared parent error divided by the threshold squared and tends to zero. The estimate for the retained components is uniform by sequence choice. Sum using the squared component weights and use the Green identity for the discarded part.

For the adjoint formula apply [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all)–[(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) to the **column** $A_1=R a^b E$, rescaled to be contractive. The input now has $N$ copies of the parent constraint. Explicitly, at any center $z$ write $\mathbb E_z$ for Poisson averaging in the shift variable, $A_F$ for the parent symbol, $h=P_+((A_F^{\oplus N})^*X)$. The estimate for

$$
D_1(z)=X(z)^*(A_1(z)\otimes I)-\mathbb E_z[X^*(A_1\otimes I)]
$$

 is still $2(2e)^{1/3}(\mathbb E_z\|X\|^{3/2})^{2/3}+2K_e\mathbb E_z\|h\|$ in the notation of [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all). Indeed the operator disk bound and the conditional second moment estimate for $I-A_{Q_z}$ on constant vectors hold after taking $N$ copies by summing squares. In the term containing $A_1$ commute the copies through $A_1\otimes I$, leaving one $I-A_{Q_z}$ on the constant vector. The row $X^*A_F^{\oplus N}-h^*$ is analytic, and the remainder paired through the copies of the common inverse column in [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) costs at most $K_e\|h\|$ pointwise. This gives the displayed bound by Hölder exactly as in [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all). Its nontangential maximal second norm tends to zero with $e$ decreasing sufficiently slowly. For $Z=M_{A_1}^* X$,

$$
\bar\partial D_1=X'^*(A_1\otimes I)-Z'^*,\qquad
 \partial\bar\partial D_1=X'^*(A_1'\otimes I).
$$

 The measure $\ell|A_1'|^2dA$ is uniformly Carleson by the Green estimate applied to $A_1 f$ and $f$ for scalar Hardy $f$, using $A_1'f=(A_1 f)'-A_1 f'$. Thus [(36.1.8)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2) bounds the integrated cross term by $o(1)$. Green applied to $\|D_1\|^2$ as in [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) now gives $\int\ell\|\bar\partial D_1\|^2dA=o(1)$, using the uniform small radial second norm on every radius before passing to the limit. Also $Z(0)=o(1)$ by the bound at zero and $X(0)=o(1)$. The Green norm identity for $Z$ gives [(30.7.10)](#equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie) without a factor of $N$.

For each neighborhood $V$ of $\mathcal C$ and each fixed $0<\tau<1$,

<a id="equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie-2"></a>

$$
\lambda\{B(a)\notin V\}\longrightarrow0,\qquad
     \lambda\{|a|^D\le1-\tau\}\longrightarrow0 .
\tag{30.7.11}
$$

 Indeed restrict either set first to $\sqrt L\,|a|^b\ge\eta>0$. The rest costs at most $\eta^2$ by the second part of [(30.7.10)](#equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie) and Green. Choose a smaller neighborhood $V'$ with closure inside $V$. About each remaining bad point take a disk of sufficiently small fixed pseudohyperbolic radius. Throughout that disk $\sqrt L\,|a|^b\ge\eta/2$, since this is the norm of the contractive holomorphic column $a^b E$. For the uniform estimate on its norm one can pair with the constant unit vector attaining the norm at the center and apply Schwarz–Pick. On the first type of disk $B(a)\notin V'$, and on the second $|a|^D<1-\tau/2$, by Schwarz–Pick on each fixed component. The second type is absent for $D=0$. Use [(30.7.7)](#equation-one-critical-factor-and-simultaneous-shifts-a-carleson-estimate-for-simultaneous-limits) with $\alpha=1/2$ on the first and [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels) with $n=b+1,\alpha=1/2$ on the second. The corresponding measures have mass $\gtrsim_\eta |I|$ on such a disk centered in $W_I$, with the constant also depending on the fixed radius. One disk per affected Whitney box gives bounded overlap and a packed collection by the Carleson bounds. Apply the packed-area estimate just proved and let $\eta\downarrow0$. This proves [(30.7.11)](#equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie-2).

<a id="part-one-critical-factor-and-simultaneous-shifts-the-sharp-comparison"></a>

#### (v) The sharp comparison

Along any free ultrafilter pass to the ultraproduct of the scalar spaces and take the singular subspace $\mathcal K=\ker (M_F^*)_{\mathcal U}$. Write $\pi(g)=M_g^*|_{\mathcal K}$ for the induced conjugate-linear action of uniformly bounded analytic symbols. These preserve the space by commutation. By [Proposition 36.2.3(ii)](normal-actions-at-the-slice-threshold.md#part-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of-the-moving-inner-function)–[Proposition 36.2.3(iii)](normal-actions-at-the-slice-threshold.md#part-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap) with parameter the coordinate $x$, all moving disk algebra contractions of $x$ act normally there. Their joint spectral projections commute with all analytic actions by normal intertwining. This step uses normality only on the scalar singular space.

For the tuple $\pi(B_i(a)),\pi(a^D)$, the vector $Y$ is spectrally supported on

$$
\mathcal C^*\times\mathbb T,
                  \qquad \mathcal C^*
                         =\{(\bar c_i)_i:c\in\mathcal C\}.
$$

 In fact [(30.7.10)](#equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie) applied to scalar polynomials in the tuple and polarized gives all mixed moments of its vector spectral measure as ultralimits of the corresponding moments of $(\overline{B(a)},\overline{a^D})$ against $\lambda$. These measures have mass at most one. Approximate continuous functions on the closed polydisk by polynomials in the coordinates and their conjugates and apply [(30.7.11)](#equation-one-critical-factor-and-simultaneous-shifts-where-the-singular-image-can-lie-2).

We claim

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-sharp-comparison"></a>

$$
\|\pi(P_0)Y\|\le A_*\,\|\pi(Q_0)Y\| .
\tag{30.7.12}
$$

 Partition the conjugated constant set into finitely many disjoint Borel cells of diameter $\theta$ or less, choosing one point $\bar c$ in each. On the associated spectral subspace, $\pi(P_0)$ differs from $\pi(P(c,t))$ by $o_{\theta\to0}(1)$ in operator norm, uniformly over the cells, and likewise for $Q$. For polynomials this follows by telescoping since the restricted coordinate differences have norm at most $\theta$, the remaining actions are contractions and the spectral projections commute with all those actions. Use uniform polynomial approximation for the fixed $P,Q$. The function $P(c,t)/Q(c,t)$ belongs to the bidisk algebra with norm at most $A_*$, by [(30.7.2)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-2). Hence on each cell the claimed inequality holds up to $o(1)$ times the norm of the corresponding component of $Y$. Sum in square norm using the orthogonal decomposition and let $\theta\downarrow0$. This proves [(30.7.12)](#equation-one-critical-factor-and-simultaneous-shifts-the-sharp-comparison) even though the analytic actions of $t_i$ need not be normal.

Since $\pi(a^D)$ acts unitarily on the indicated support and $\pi(Q_0)$ preserves it, [(30.7.12)](#equation-one-critical-factor-and-simultaneous-shifts-the-sharp-comparison) yields on the original sequences

<a id="equation-one-critical-factor-and-simultaneous-shifts-the-sharp-comparison-2"></a>

$$
\|M_f^* X\|\le A_*\,\|(M_q^*)^{\oplus N}X\|+o(1).
\tag{30.7.13}
$$

 Indeed $M_f^* X=M_{P_0}^*Y$, while $M_q^*Y=M_{a^b E}^*(M_q^*)^{\oplus N}X$. The ultrafilter argument applies on any subsequence violating the estimate.

<a id="part-one-critical-factor-and-simultaneous-shifts-a-uniform-algebra-lift-followed-by-exact-correction"></a>

#### (vi) A uniform algebra lift followed by exact correction

Fix $\tau>0$, put $A_\tau=A_*+\tau$ (a positive numerical bound), and let $e>0$. On all regular laws we have, with some common $K_e<\infty$,

<a id="equation-one-critical-factor-and-simultaneous-shifts-a-uniform-algebra-lift-followed-by"></a>

$$
M_fM_f^*\le K_e^2 (M_FM_F^*)^{\oplus N}
                +(A_\tau)^2(M_q M_q^*)^{\oplus N}+e^2 I .
\tag{30.7.14}
$$

 If this failed, take violating unit vectors at budgets tending to infinity. They are singular since $f$ is bounded, contradicting [(30.7.13)](#equation-one-critical-factor-and-simultaneous-shifts-the-sharp-comparison-2). The right side is $D_0 D_0^*$ with the three scaled blocks. Apply $D_0^*(D_0 D_0^*)^{-1} M_f$ to the scalar constant $1$. Its norm is at most one by [(30.7.14)](#equation-one-critical-factor-and-simultaneous-shifts-a-uniform-algebra-lift-followed-by). Approximation in the analytic closures by algebra entries with the error returned to $Z$ gives infimum at most one of the integrated pointwise cost

<a id="equation-one-critical-factor-and-simultaneous-shifts-a-uniform-algebra-lift-followed-by-2"></a>

$$
\frac{|U|_{\rm HS}^2}{K_e^2}
       +\frac{|V|^2}{(A_\tau)^2}+\frac{|Z|^2}{e^2},\qquad
                 f=U F^{\mathsf T}+q V+Z.
\tag{30.7.15}
$$

 As in [Lemma 8.7.3(iv)](delayed-division-and-powers.md#part-exact-delays-for-blaschke-products-of-sharp-coefficient-on-the-range-of-the-moving-power) this holds for every probability. With all data fixed, convolve a given law with smooth probability densities supported near the identity and add a vanishing positive fraction of Haar measure. Pick algebra arrays approaching the infimum and use averaging to find rotations approaching identity of cost at most $1+o(1)$ for the original law. Replacing the rotated $F,q,f$ by the original data changes the equation by $o(1)$ in second norm by uniform continuity and the integrated budgets. Absorb this in $Z$. Separation of the convex upward closed set of continuous majorants of the costs from the open set strictly below $1+e$ would give a positive probability contradicting the infima. Thus one algebra identity has pointwise cost at most $1+e$ on the torus, hence throughout by the maximum principle.

Use [(30.7.8)](#equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization) for $g=W F^{\mathsf T}+q L_0$, at a common bound chosen before $e$. Pair [(30.7.15)](#equation-one-critical-factor-and-simultaneous-shifts-a-uniform-algebra-lift-followed-by-2) with $g$ and substitute this rough lift only in the error term. This gives [(30.7.3)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-3) with

$$
G=U^{\mathsf T}g+W^{\mathsf T}Z,\qquad
            H=g^{\mathsf T}V+L_0^{\mathsf T}Z .
$$

 Since $\|g\|\le1$, the last norm is at most $(A_*+\tau+C e)\sqrt{1+e}$. Choose $\tau$ and then $e$ small to prove [(30.7.4)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-4). In particular there was no cancellation by $C_a$ or division by an analytic array.

<a id="part-one-critical-factor-and-simultaneous-shifts-sharpness-joint-behavior-and-boundary-graphs"></a>

#### (vii) Sharpness, joint behavior and boundary graphs

Suppose uniform inversion fails. Choose $c,v$ giving $A_*$, excluding the trivial lower bound at $A_*=0$. Take $a=x,\ t=v$ constant. In [(30.7.1)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate) we can require that also $\alpha_n\to\zeta$ locally uniformly for some $|\zeta|=1$. Indeed pass to a subsequence of the automorphisms tending to a boundary constant or to an automorphism. In the latter case first compose on the right by a fixed automorphism $\gamma_l$ from a sequence tending to a boundary point. Then choose $n(l)$ large enough on the disk of radius $1-1/l$ to approximate $c$ and the limiting automorphism composed with $\gamma_l$ within $1/l$.

For fixed $j,D$ any common column budget and common last bound $A'<A_*$ give, for each fixed parent, after using that parent precomposed by $\alpha_n^{-1}$, changing variables back and passing to bounded analytic limits,

$$
\zeta^j P(c,v)=F G+\zeta^D Q(c,v)H .
$$

 The pairing is bounded below by $|P(c,v)|-|Q(c,v)|A'>0$. Divide by the pairing for a common bounded analytic inverse. Dilation of that inverse and correction of the pairing using uniform continuity of each individual parent give a common algebra bound, a contradiction. This proves the asserted sharpness, allowing slack in any infimum. The same argument shows that if $Q(c,v)=0,\ P(c,v)\ne0$ at an allowed simultaneous limit, a uniform pair of finite bounds already implies the full theorem for this parent class. It gives no classification when both functions vanish there.

<a id="example-joint-behavior-of-simultaneous-shifts"></a>

#### Example 30.7.2. Joint behavior of simultaneous shifts

 Fix $0<d<1,\ n\ge2,\ r_n=1-n^{-3}$. Take the family of pairs

$$
B^{(n)}(z)=
       \big(\beta_d(z^n),\ \beta_d(\beta_{r_n}(z)^n)\big).
$$

 Each component alone has minimum modulus $d$ on its constant limits. Indeed a constant limit of powers of automorphisms has modulus zero or one, by the derivative estimate in [Lemma 8.7.3(v)](delayed-division-and-powers.md#part-exact-delays-for-blaschke-products-of-necessity-and-checks). Explicitly the hyperbolically normalized derivative at zero for such a power is $n r^{n-1}(1-r^2)/(1-r^{2n})\ge r^n$, $r$ the modulus of the base value there. Each zero limit before the shift is attained by taking the identity or the inverse inner automorphism as the recentering. The two powers cannot simultaneously tend to zero. For unbounded $n$ pass to $n\to\infty$. At a point $z_n$ giving both powers tending to zero we would have $n(1-|z_n|)\to\infty$ and $n(1-|\beta_{r_n}(z_n)|)\to\infty$, whereas

$$
(1-|z|^2)(1-|\beta_{r_n}(z)|^2)
      = (1-r_n^2)\frac{(1-|z|^2)^2}{|1-r_n z|^2}
      \le4(1-r_n^2).
$$

 For bounded $n$ only unimodular constant limits occur. With identity recentering the first power tends to zero and the second tends along even $n$ to one locally uniformly by the automorphism formula. Thus for $P_0=1,\ Q_0=B_1(a) B_2(a)$ in the notation of [(30.7.5)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-5) the joint sharp bound is $d^{-1}$, strictly smaller than $d^{-2}$.

**Boundary test.** In [(30.7.5)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-5) a uniform bound on $H$ for a graph reaching the circle cannot be inferred by taking $\rho_i\uparrow1$. Already $a=x,\ B_1(z)=z,\ P=1,\ Q_0=x-y,\ j=D=0$ would imply uniform inversion if both coefficients were uniformly bounded. This holds even with the graph fixed. Precompose each coordinate of a fixed parent by the inverse of a disk automorphism approaching $1$, then return to the original variables. The difference of the two automorphisms tends to zero on compacta, so Montel limits give $F G=1$. Use dilation as above. More quantitatively for $x-\rho y,\ 0<\rho<1$, under failure the same test gives the last lower bound $(1-\rho)^{-1}$, sharp at $s=1$ by [(30.7.4)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-4). A bound for the residual $(x-y)H$ alone has a different status. For instance [(9.7.9)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers) with one graph $y=a(x)$, followed by multiplication by $C_a$, yields $C_a=F G+(a-y)H$ with uniform column and residual bounds even for arbitrary $a$ when $s\ge1$.

These results leave unrestricted division and strictness open. A related question concerns the residual alone for several boundary shifts on one common cover. The sublevel proof here uses a uniform lower bound on the $x$-circle, and the boundary test explains precisely why controlling the whole last coefficient there is stronger.

<a id="proposition-growing-unions-of-graphs-on-arbitrary-finite-blaschke-covers"></a>

### Proposition 30.7.3. Growing unions of graphs on arbitrary finite Blaschke covers

We combine [(9.7.11)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[(9.7.19)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-two-orientations), [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation)–[(30.6.19)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients-3) and [(30.6.34)](#equation-sharp-degree-free-transfers-with-powers-of-statement). For a cover with bounded matrix cost we obtain the monomial exponent. An exact lift of the differences on an interval replaces the approximation in [(9.7.15)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2). A polynomial recursion permits clearing all critical factors at the end.

<a id="part-growing-unions-of-graphs-on-arbitrary-statement"></a>

#### (i) Statement

Use $A=A(\mathbb D^2)$, fixed $m,\delta$, a parent $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the closed bidisk, Euclidean norms, one or both axes $x$, and write $y$ for the other axis relative to $x$. Let $p$ denote the number of axes used. On each take a nonconstant finite Blaschke product $B_x$ of degree $d_x$ with inner derivative factor $C_x$, and $b_x\ge1$ arbitrary disk algebra contractions $t_{xi}(y)$. Put

$$
J_x=\prod_{i=1}^{b_x}(B_x(x)-t_{xi}(y)),\quad
     J=\prod_x J_x,\quad b=\max_x b_x,\quad d=\max_x d_x.
$$

 Take $K\ge1$ bounding the individual operator right inverses of [Proposition 30.6.3(i)](#part-additive-scalar-division-on-finite-blaschke-statement) for all these tests. It may be taken to be $C_\delta\log(2d)$ by [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result)–[(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2).

Use $s=S_z=S_w\ge1,\ \gamma_0=1-(2/\pi)\arcsin(1/s)$, with $B_1^*=s$ and $B_2^*=1$ when $s=1$, $B_2^*=s^2/\sqrt{1+t_0^2}<s^2$ otherwise, as in [Proposition 30.6.3](#proposition-additive-scalar-division-on-finite-blaschke-covers). Fix $\epsilon>0,\ \gamma>\gamma_0$. For $s<1$ take a uniform inverse. We obtain

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-statement"></a>

$$
\boxed{\begin{aligned}
    1-FG&=J H,\qquad \|1-FG\|\le B_p^*+\epsilon,\\
    \|G\|&\le C_{\epsilon,\gamma}
         \big(K[\log(2b)]^\gamma+[\log(2d)]^\gamma\big).
 \end{aligned}}
\tag{30.7.16}
$$

 All coefficients are in the algebra. Norms are uniform, constants can depend on $m,\delta$, and there is no bound required on $H$. The product is literal. At bounded $K$ the cost is $O_{\epsilon,\gamma}([\log(2bd)]^\gamma)$. For $s=1$ every positive exponent works.

Take preceding products $P_x$, each finite Blaschke or a unimodular constant. Write $P_*=\prod_x P_x$. Fix $\gamma_0<\beta<\min(1,\gamma)$. For a sufficiently small fixed $\alpha>0$ from [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements), put

$$
T=\max_{\substack{x\\V=B_x,C_x}}
   \left(\sum_{a:V(a)=0}
       \left(\frac{\operatorname{ord}_a V}
                       {1+\operatorname{ord}_a P_x}\right)^\alpha
                     \right)^{1/\alpha}.
$$

 Zeros are grouped within each $V$, with empty sum zero. Set $D=\max_x\#\{a:B_x(a)=0\}$, counting **distinct** zeros. Then

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-statement-2"></a>

$$
\boxed{\begin{aligned}
    P_*-FG&=P_* J H,\qquad \|JH\|\le B_p^*+\epsilon,\\
    \|G\|&\le C_{\epsilon,\gamma}
        \big(K[\log(2b)]^\gamma+[1+\log(1+D+T)]^\beta\big).
 \end{aligned}}
\tag{30.7.17}
$$

 We fix $\beta$ in terms of $s,\gamma$. The two sums per axis use $P_x$ separately in different lifts whose columns are added. At $P_*=1$ we have $D\le d,\ T\le d^{1/\alpha}$, proving [(30.7.16)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement) from [(30.7.17)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement-2).

<a id="part-growing-unions-of-graphs-on-arbitrary-masks-on-the-torus"></a>

#### (ii) Masks on the torus

Work first on one axis, suppressing its subscript except on $P_x$. Use $v_i=t_i(y)/B(x)$, $d_i=|1-v_i|$ on the torus. All angular estimates in [Proposition 9.7.2(ii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[Proposition 9.7.2(iii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval) hold on the full $v$-polydisk, before substitution. Retain its notation $P$ for the smoothing integer, distinct from $P_x$. Use a small fixed slack $\xi>0$ and the polynomials $C_{h,n},c_{h,n}=\Delta C_{h,n}$ of [(9.7.11)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[(9.7.12)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2) for $0<h\le\infty$, of total degree at most $Pn$. Here $n$ runs over positive dyadic integers, $\Delta f_1=f_1,\ \Delta f_n=f_n-f_{n/2}$ otherwise, and

$$
\sum_n |c_{h,n}|\le1+\xi,\qquad
       \sum_{m\le n}|c_{h,m}|\le c\min(1,h/Y_n),\qquad
       |1-C_{h,n}|+\sum_{m>n}|c_{h,m}|\le c\min(1,Y_n/h).
$$

 Here $Y_n=\sum_i(1+nd_i)^{-a}$ for the fixed angular exponent $a$ in [(9.7.11)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts), and $C_{\infty,n}=1$.

Put $L=2P+4,\ r_1=0,\ r_n=n$ otherwise. Use [(30.6.34)](#equation-sharp-degree-free-transfers-with-powers-of-statement) with fixed ratio $L+1$, preceding exponent $r_n$, terminal exponent $r_n+Ln$, and slack $\xi$. There is a **single** power $A_0=C^M$, with $M\ge1$ fixed before $b,d$, and

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-masks-on-the-torus"></a>

$$
u_n\in B^{Ln}A,\qquad B^{r_n}(A_0-u_n)=F G_n,\qquad
             \|G_n\|\le c,\qquad \|u_n\|\le s+\xi .
\tag{30.7.18}
$$

 As in [Proposition 30.6.3(iii)](#part-additive-scalar-division-on-finite-blaschke-uniform-intermediate-coefficients) take $u_n=0$ eventually for this instance. Use on the torus

$$
p_h=\sum_n c_{h,n} u_n/A_0 .
$$

 Thus $\|p_h\|\le(1+\xi)(s+\xi)$ there, $p_\infty=u_1/A_0$ and $A_0 p_h\in A$. These quotients are used only with denominators cleared. A lift of $f\in A$ with bounds $V,e$ means $f=F X+E_0$ with algebra functions of norms $\|X\|\le V,\ \|E_0\|\le e$.

For $0<h<H\le\infty$,

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-masks-on-the-torus-2"></a>

$$
A_0^2 p_h(1-p_H)
                  \quad\text{has bounds}\quad c,\ c\sqrt{h/H}.
\tag{30.7.19}
$$

 In [(9.7.14)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on) replace $q_n$ by $u_n/A_0$. For $m\le n$ the column term becomes $u_n c_{h,n}c_{H,m}G_m/B^{r_m}$, analytic since $Ln\ge P(n+m)+r_m$. The residual terms are bounded by $c\sum_n |c_{h,n}|\min(1,Y_n/H)$ as there. Split at $Y_n=\sqrt{hH}$, using the prefix bound on the larger values. For $H=\infty$ the error is zero.

<a id="part-growing-unions-of-graphs-on-arbitrary-an-exact-lift-of-the-differences"></a>

#### (iii) An exact lift of the differences

For $0<h<H\le\infty$, put $\Lambda=1+\log(H/h)$ if $H<\infty$, and $\Lambda=1+\log^+(b_x/h)$ otherwise. We claim

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-an-exact-lift-of-the-differences"></a>

$$
A_0^3 (p_H-p_h)
                    \quad\text{has bounds}\quad c K\Lambda,\ 0 .
\tag{30.7.20}
$$

 Use the polynomials $W_{i,n},T_n$ of [Proposition 9.7.2(iii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval) immediately before [(9.7.16)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3). Thus

$$
C_{H,n}-C_{h,n}=T_n+\sum_i W_{i,n},\qquad
   \sum_n |T_n|+\sum_{i,n}\big(|\Delta W_{i,n}|+nd_i|W_{i,n}|\big)
                                                   \le c\Lambda .
$$

 All degrees are at most $Pn$. Summation by parts gives

$$
A_0(p_H-p_h)=\sum_n (u_n-u_{2n}) T_n
                               +\sum_{i,n}u_n\Delta W_{i,n}.
$$

 The first sum after multiplication by $A_0$ lifts at cost $c\Lambda$ by

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-an-exact-lift-of-the-differences-2"></a>

$$
A_0(u_n-u_j)=u_n(A_0-u_j)-u_j(A_0-u_n) .
\tag{30.7.21}
$$

 Indeed take $j=2n$ and use $Ln\ge Pn+r_{2n}$.

For the second sum write $A_0=F X_i+D_i$ by [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation) multiplied by $C^{M-1}$, with $\|X_i\|\le 2K$. The column from the first term costs $cK\Lambda$. By [(30.6.17)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients) replace each $D_i$ to arbitrary uniform accuracy by a finite sum $\sum_k D_{ik}$ with $D_{ik}\in B^{r_k}A$ and $|D_{ik}|\le c K\min(kd_i,1/(kd_i))$, zero at distance zero. For each $i,k$ use the finite identity

$$
\sum_n u_n\Delta W_{i,n}
       =\sum_{n<k}(u_n-u_k)\Delta W_{i,n}
                         +\sum_{n\ge k}(u_n-u_{2n})W_{i,n}.
$$

 It holds even past the last nonzero $u_n$, by telescoping.

Multiply by $A_0 D_{ik}$ and apply [(30.7.21)](#equation-growing-unions-of-graphs-on-arbitrary-finite-an-exact-lift-of-the-differences-2). For $n<k$ the powers of $D_{ik}$ clear $r_k$ or $r_n$, and those of $u_n$ or $u_k$ clear the polynomial degree. The summed cost is bounded by $c\sum_{i,n}|\Delta W_{i,n}|\sum_k|D_{ik}|\le c'K\Lambda$. For $n\ge k$ the same adjacent clearance as for $T_n$ works, leaving a bound

$$
c\sum_{i,n}|W_{i,n}|\sum_{k\le n}|D_{ik}|
                  \le c' K\sum_{i,n}nd_i |W_{i,n}|\le c'' K\Lambda .
$$

 Only torus norms were used after verifying analyticity. Make the approximation errors sufficiently small for correction by an individual inverse at cost at most one. This proves [(30.7.20)](#equation-growing-unions-of-graphs-on-arbitrary-finite-an-exact-lift-of-the-differences) with no term increasing in the terminal angular index.

<a id="part-growing-unions-of-graphs-on-arbitrary-polynomial-weights-and-the-common-denominator"></a>

#### (iv) Polynomial weights and the common denominator

Choose $s<S_0<S$ sufficiently close to $s$ that $1-(2/\pi)\arcsin(1/S)<\beta$, then choose $\sigma$ strictly between the latter threshold and $\beta$. Choose $\xi$ small so that $(1+\xi)(s+\xi)<S_0$. For a strictly decreasing list of $l+1$ thresholds $h_j$, suppose the adjacent differences and strict ordered products of the $p_{h_j}$ have bounds $U,e$ after multiplication by $A_0^3$. Then

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-polynomial-weights-and-the-common-denominator"></a>

$$
A_0^{R}(p_{h_0}-p_{h_l})
           \quad\text{has bounds}\quad c l^\sigma U,\ c l^\sigma e,
   \qquad 3\le R\le c(1+\log(1+l)).
\tag{30.7.22}
$$

To justify using [Proposition 9.7.2(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) for these torus quotients, first choose the fixed arity $N$ there with strict slack in the bound $N^\sigma$ for the absolute sum of weights. The outer weights are one, and each inner $g_j$ is analytic on a neighborhood of the closed polydisk of radius $S_0$, independent of the two adjacent variables $x_{j-1},x_j$ and equal to one at the ordered vertex with $x_i=1$ for $i<j$, zero otherwise. Approximate uniformly by polynomials in the same restricted variables, adding a constant to preserve the value at the vertex. The slack makes the same sum bound possible. All degrees are now at most some fixed $D_0\ge1$. Telescoping $1-g_j$ from the vertex gives polynomials of degree at most $D_0$ multiplying factors $1-x_i$ for $i<j-1$ and $x_i$ for $i>j$. Upon multiplication by $x_{j-1}-x_j$ these give differences of strict ordered products. The omitted adjacent variables are essential.

Use the balanced subdivision of [Proposition 9.7.2(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis). Multiply each polynomial weight or divided difference by $A_0^{D_0}$ at its recursion level. The results are analytic with the same pointwise moduli on the torus. At a leaf or a strict product use $A_0^3$, padding any shorter path by the remaining powers of $A_0$. Thus $R=3+D_0\lceil\log_N l\rceil$ suffices. At depth $j$ the sum of absolute products of path weights is at most $N^{j\sigma}$. Sum over the depths with the fixed cost of the divided differences and of the leaves of fewer than $N$ intervals. This proves [(30.7.22)](#equation-growing-unions-of-graphs-on-arbitrary-finite-polynomial-weights-and-the-common-denominator) including the error estimate, with no claim of analyticity for $p_h$ on its own.

<a id="part-growing-unions-of-graphs-on-arbitrary-the-terminal-comparison"></a>

#### (v) The terminal comparison

Choose $0<h_*<1/4$ fixed below. Put $T_1=T_0(2+\log b_x)^4$, $T_0\ge2$, and

$$
l=1+\lceil\log_{T_1}(b_x/h_*)\rceil,\qquad
        h_0=\infty,\quad h_j=h_*T_1^{l-j}\quad(1\le j\le l).
$$

 By [(30.7.19)](#equation-growing-unions-of-graphs-on-arbitrary-finite-masks-on-the-torus-2)–[(30.7.20)](#equation-growing-unions-of-graphs-on-arbitrary-finite-an-exact-lift-of-the-differences) the hypotheses of [(30.7.22)](#equation-growing-unions-of-graphs-on-arbitrary-finite-polynomial-weights-and-the-common-denominator) hold with $U=c K(1+\log T_1)$, $e=c/\sqrt{T_1}$, including the first step as $h_1\ge b_x$. Add $A_0^R(1-p_\infty)=F A_0^{R-1}G_1$. Thus

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison"></a>

$$
A_0^R(1-p_{h_*})\quad\text{has bounds}\quad
        c_{h_*,T_0} K[\log(2b_x)]^\beta,\quad c l^\sigma/\sqrt{T_1}.
\tag{30.7.23}
$$

 Indeed $l=O_{h_*}(1+\log b_x)$ and $\sigma<\beta$. The error tends uniformly to zero with $T_0$ large after fixing $h_*$. The power $M R$ on $C$ is at most $c_{h_*}(1+\log(2+\log b_x))$.

Use $\mathcal L_n=\prod_i L_n(v_i)$ as in [Proposition 9.7.2(v)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a-product-divisor), of degree at most $n b_x(2\log(20b_x)+1)$, with the factors $1-v_i$. As proved there, for $c_n=c_{h_*,n}$,

$$
\sum_n|c_n|\,|1-\mathcal L_n|\le c\sqrt{h_*},
               \qquad \sum_n |c_n\mathcal L_n|\le1+\xi+c\sqrt{h_*}.
$$

 Indeed on the prefix $Y_n>\sqrt{h_*}$ use the prefix estimate of [Proposition 30.7.3(ii)](#part-growing-unions-of-graphs-on-arbitrary-masks-on-the-torus) and the uniform bound on the product. On the rest $|1-\mathcal L_n|\le cY_n^{1/a}$.

Take $L_*$ the ceiling of $L+P+b_x(2\log(20b_x)+1)$. By [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with exponent $\beta$, choose

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison-2"></a>

$$
\begin{gathered}
       q_n\in B^{L_* n}A,\qquad
       P_x B^{r_n}(1-q_n)=F Z_n,\qquad \|q_n\|\le s+\xi,\\
       \|Z_n\|\le c[\log(2b)+1+\log(1+D+T)]^\beta=:U_* .
 \end{gathered}
\tag{30.7.24}
$$

 For a zero of $B$ of multiplicity $v$ with preceding multiplicity $u$ from $P_x$, the ratio is $L_* n v/(1+u+r_n v)$. At $n=1$ it is $L_*v/(1+u)$. At larger $n$ it may exceed $L_*v/(1+u)$ when $u$ is arbitrarily large. Instead use $L_* n v/(1+u+r_n v)\le L_*$, so the sum of the $\alpha$-powers costs at most $D L_*^\alpha$. This is why the distinct count occurs in [(30.7.17)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement-2). The parameter of [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) is at most $L_*(T+D^{1/\alpha})$. Choose $q_n=0$ eventually as in [Proposition 30.6.3](#proposition-additive-scalar-division-on-finite-blaschke-covers), multiplying the exact column for $B^n$ by $P_x$.

Set $Q_x'=\sum_n c_n q_n,\ Q_x=\sum_n c_n\mathcal L_n q_n$. Then $Q_x\in J_x A$ since $B^{L_* n}$ clears all powers of the angular polynomials, including the $b_x$ denominators from their linear factors. We have

$$
\|Q_x-Q_x'\|\le c\sqrt{h_*},\qquad
              \|Q_x\|\le(s+\xi)(1+\xi+c\sqrt{h_*}).
$$

 Compare **before** inserting $\mathcal L_n$, using

$$
P_x A_0(p_{h_*}-Q_x')=\sum_n c_n
         \big(u_n P_x(1-q_n)-P_x q_n(A_0-u_n)\big).
$$

 The lift is exact at cost $c U_*$, by [(30.7.18)](#equation-growing-unions-of-graphs-on-arbitrary-finite-masks-on-the-torus),[(30.7.24)](#equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison-2), since $Ln\ge Pn+r_n$ and $L_*\ge L$. Multiply by $A_0^{R-1}$, then combine with [(30.7.23)](#equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison) times $P_x$. We obtain

$$
P_x A_0^R(1-Q_x)=F X+P_x E,\qquad
       \|E\|\le c(l^\sigma/\sqrt{T_1}+\sqrt{h_*}).
$$

 The column bound is $c_{h_*,T_0}(K[\log(2b)]^\beta+U_*)$. In particular the additive error still contains $P_x$.

Finally write $P_x=F V+P_x A_0^R W$ by [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements), with $\|W\|\le s+\xi$ and $\|V\|\le c_{h_*} U_*$. Here the parameter costs at most $M R T$, using only the critical-point sum. For constant $C$ take $V=0$. Multiply by $1-Q_x$ to obtain

<a id="equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison-3"></a>

$$
P_x(1-Q_x)=F V_x+P_x E_x,\quad
      V_x=V(1-Q_x)+W X,\quad E_x=W E.
\tag{30.7.25}
$$

 This is why the critical cost enters additively. The column has the bound of [(30.7.17)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement-2), and $\|E_x\|$ can be made arbitrarily small with fixed parameters. For one axis divide by $1-E_x$ to finish.

<a id="part-growing-unions-of-graphs-on-arbitrary-joint-comparison-and-scope"></a>

#### (vi) Joint comparison and scope

For both axes take [(30.7.25)](#equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison-3) in each orientation, multiply by the opposite preceding product and add with the second equation weighted by $Q_z$. The resulting target is $P_*(1-Q_z Q_w)$, and the error is $P_* (E_z+Q_z E_w)$. Keep the two finite lists in the expressions for $Q_z,Q_w$. For every pair $n,k$ of their indices use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) jointly to get

$$
P_* B_z^{r_n} B_w^{r_k}(1-q_{nk})=F X_{nk},\qquad
   q_{nk}\in B_z^{L_{*z}n}B_w^{L_{*w}k} A,\quad
   \|q_{nk}\|\le B_2^*+\xi,\quad \|X_{nk}\|\le c U_* .
$$

 For $q=q_{z,n},\ q'=q_{w,k}$ use

$$
qq'-q_{nk}=qq'(1-q_{nk})-q_{nk}\big((1-q)+q(1-q')\big).
$$

 Multiply by $P_*$ and both angular weights $c_n\mathcal L_n$ in the respective variables, with index $k$ for $w$. Apply the joint lift to the first term and [(30.7.24)](#equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison-2) separately to the others, retaining the unused opposite preceding product. On both axes $L_* n$ clears the whole angular degree plus $r_n$. The absolute sum of the products of weights is at most $(1+\xi+c\sqrt{h_*})^2$. Thus we may replace $Q_z Q_w$ by the jointly weighted sum $Q\in J A$ at additional column cost $c U_*$, and

$$
\|Q\|\le(B_2^*+\xi)(1+\xi+c\sqrt{h_*})^2 .
$$

 Choose $\xi$ with strict slack for this estimate at $h_*=0$ and for [Proposition 30.7.3(iv)](#part-growing-unions-of-graphs-on-arbitrary-polynomial-weights-and-the-common-denominator). Then fix the angular parameters and [(30.7.18)](#equation-growing-unions-of-graphs-on-arbitrary-finite-masks-on-the-torus), choose $h_*$ small, and last $T_0$ large. The choice of $\alpha$ in [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) can use the same slack on both axes. As in the one-axis case the error coefficient $\mathcal E=E_z+Q_z E_w$ can thus be made small enough to divide the column and residual by $1-\mathcal E$, preserving the desired norm bound and the full divisor. All choices precede the data.

**Tests.** With $B=U^N,\ P_x=U^{j-1},\ 1\le j\le N$, we have $C=C_U U^{N-1}$ up to phase. Writing $d_0=\deg U$, the distinct count is at most $d_0$, and $T^\alpha\le d_0(N/j)^\alpha+d_0-1$ by subadditivity. The matrix cost is at most $c_\delta\log(2d_0)$ by [Proposition 30.6.2](#proposition-logarithmic-matrix-inverses-on-all-finite-blaschke-covers) since every critical value belongs to zero or the $N$-th powers of critical values of $U$. For $U=x$ we get

$$
\|G\|\le c_{\epsilon,\gamma}
                        [1+\log b+\log(N/j)]^\gamma
$$

 with the same sharp residual bound, including both orientations with the maximum ratio. At fixed $b$ and $j/N$ bounded below this is uniform. At $t_1=0,\ j=1$ even one growing power would require a new bound independent of $N$ for unrestricted division. No such improvement follows from these estimates.

<a id="proposition-one-critical-factor-at-the-monomial-exponent"></a>

### Proposition 30.7.4. One critical factor at the monomial exponent

The exponent $M$ on each critical factor in [(30.6.34)](#equation-sharp-degree-free-transfers-with-powers-of-statement) can be taken equal to **one**, including at $s>1$, with the same logarithmic power and the same last-coefficient bounds. The proof uses two vector approximations. Their exceptional radial levels are disjoint on each axis. We correct their product exactly, while using only the first approximation for the main term of the last coefficient.

<a id="part-one-critical-factor-at-the-monomial-statement-and-inputs"></a>

#### (i) Statement and inputs

Take $A=A(\mathbb D^2)$, $m\ge1$, $0<\delta<1$, and all $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Use Euclidean norms and uniform function norms. Write $s=S_z=S_w\ge1$, and use $p=1$ or $2$ distinct coordinate axes $x$. Put

$$
\gamma_0=1-\frac2\pi\arcsin(1/s),\qquad
 B_1^*=s,\qquad B_2^*=
 \begin{cases}
       1,&s=1,\\
       s^2/\sqrt{1+t_0^2},&s>1,
 \end{cases}
$$

 with $t_0$ from [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes). Fix $\epsilon>0,\ \gamma>\gamma_0$. For any $L\ge1$, on each axis let $B_x$ be any nonconstant finite Blaschke product, $C_x$ the inner factor of $B_x'$ and $k_x,D_x$ integers with

$$
k_x\ge0,\qquad 1\le D_x\le L(1+k_x),\qquad
                 q_x=B_x^{D_x},\qquad Q=\prod_x q_x .
$$

 Then there are algebra coefficients satisfying

<a id="equation-one-critical-factor-at-the-monomial-exponent-statement-and-inputs"></a>

$$
\boxed{\begin{aligned}
            \prod_x C_x B_x^{k_x}&= F G+Q H,\\
        \|G\|&\le C_{m,\delta,\epsilon,\gamma}[1+\log L]^\gamma,
                  \qquad \|H\|\le B_p^*+\epsilon .
 \end{aligned}}
\tag{30.7.26}
$$

 All degrees, locations, multiplicities and preceding powers are free. For $s<1$ a uniform inverse gives $H=0$. The single factor $C_x$ is on the target. There is no assumption of a corresponding factor in the final coefficient.

The proof uses the angular Fejér calculation of [Proposition 30.6.5(iii)](#part-sharp-degree-free-transfers-with-powers-localization-with-an-unbounded-preceding-power), the one- and two-axis monomial estimates in [Theorem 8.7.2(ii)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes), the correction in [Theorem 8.7.2(iv)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-factor), and [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences). The two model columns below were used in [Proposition 30.6.3(ii)](#part-additive-scalar-division-on-finite-blaschke-matrix-evaluation) and [(30.7.9)](#equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization-2). We do not require a normality hypothesis for the singular actions.

<a id="part-one-critical-factor-at-the-monomial-finite-positive-matrices-for-localized-evaluations"></a>

#### (ii) Finite positive matrices for localized evaluations

In this section suppress the axis label. Write $B'=C O$ as in [Proposition 30.6.1](#proposition-degree-free-division-for-the-inner-derivative-and-normalized-evaluation), and

$$
\ell(x)=\frac{1-|B(x)|^2}{(1-|x|^2)|O(x)|},\quad
    E=\frac{(e_i)}{\sqrt O},\qquad \widetilde E=\frac{(\tilde e_i)}{\sqrt O},
    \qquad \tilde e_i=B\bar x\,\bar e_i\quad\text{on the circle}.
$$

 Here the basis of $H^2\ominus BH^2$ and its conjugate are written as columns. By [(30.7.9)](#equation-one-critical-factor-and-simultaneous-shifts-the-rough-lift-and-a-factorization-2),

<a id="equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations"></a>

$$
|E|^2=|\widetilde E|^2=\ell\le1,\qquad
                          \widetilde E^{\mathsf T} E=C .
\tag{30.7.27}
$$

 Use either column $e$, and for open disk points let $v_x=e(x)/\sqrt{\ell(x)}$. With $\phi_a(x)=(x-a)/(1-\bar a x)$ and $\rho(x,a)=|\phi_a(x)|$, the reproducing kernel formula gives

<a id="equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-2"></a>

$$
|\langle v_x,v_y\rangle|^2
         =\frac{1-\rho(x,y)^2}{1-\rho(B(x),B(y))^2}.
\tag{30.7.28}
$$

Fix $0<\eta,\tau<1/8$ and an even integer $M_0\ge4$. We construct integers $R,T,J$ with

<a id="equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-3"></a>

$$
T=M_0 R,\qquad R\le c_{M_0}(1+\log(1/(\eta\tau))),\qquad
             \log J\le c_{M_0}(1+\log(1/(\eta\tau))).
\tag{30.7.29}
$$

 For each interior $\lambda$ let $\mathcal D_\lambda=\{x:\rho(B(x),\lambda)\le1-\tau\}$, compact in the open disk. Give $x$ depth index $n=n(x)\ge0$ when $2^{-n-1}<1-|x|\le2^{-n}$. For $r\in\{0,\ldots,T-1\}$, call $n$ good for $r$ when

<a id="equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-4"></a>

$$
(n-r)\bmod T\ \ge R
\tag{30.7.30}
$$

 using remainders in $[0,T-1]$. For each $r,\lambda,e$ there is a finite family of systems indexed by offsets $o$, given equal weights. Each system has points $\alpha_i\in\mathbb D$ and constant positive semidefinite matrices $W_i$ of size $\deg B$, summing to $I$. The indices and matrices may depend on the offset. We claim

<a id="equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-5"></a>

$$
\mathbb E_o
   \left(\sum_i|\phi_{\alpha_i}(x)|^{2J}\langle v_x,W_i v_x\rangle
   \right)^{1/2}
     \le c\eta\qquad(x\in\mathcal D_\lambda,\ n(x)\text{ good for }r).
\tag{30.7.31}
$$

 At every interior point the left side is at most one. For any $n$ the exceptional fraction of shifts $r$ is $1/M_0$. Also $n$ is good for at least one of $r,\ r+T/2\bmod T$, for each $r$. We use the same shift on both axes and both statements, with $M_0$ fixed independently of $\eta,\tau,L$.

**Net and blocks.** In each depth index $l$ meeting $\mathcal D_\lambda$ take an $\eta$-net in that layer of the set, in pseudohyperbolic distance, from a maximal separated subset. There are at most

$$
c\eta^{-2}(1+2^l |I|)
$$

 chosen points with directions in any arc $I$ of normalized length $|I|$. Indeed their Euclidean separations are at least $c\eta 2^{-l}$, so disjoint disks of radius $c'\eta 2^{-l}$ fit in the corresponding enlarged annular region. Assign any direction at zero. The net is finite. Empty collections can be handled by the identity matrix at center zero.

Group the depth indices by intervals $[b,b+T)$, $b=r+jT,\ j\in\mathbb Z$, keeping only nonnegative indices. For a group with $b>0$ divide directions into half-open arcs of normalized width $2^{-b}$ using a common offset $o$ in units of the width. Take the equally spaced offsets $j/N_o$, $0\le j<N_o=\lceil 4/\eta\rceil$. For $b\le0$ take the whole circle. Each group and arc defines a cell, ordered first by increasing $b$, then in any fixed order within the group. Omit empty cells. Its center $\alpha_i$ lies at depth $2^{-b}$ in the middle direction when $b>0$ and is zero otherwise. For any $x$ in this cell,

$$
1-\rho(x,\alpha_i)^2\ge c 2^{-T} .
$$

 This follows from $|1-\bar\alpha_i x|\le C 2^{-b}$ when $b>0$, and directly at the zero center when $b\le0$. Choose $J=\lceil C 2^T\log(1/\eta)\rceil$ so that $|\phi_{\alpha_i}(x)|^J\le\eta$.

**Matrices.** At the cell $i$ use the net points $y$ it contains and define

$$
S_i=\eta^{-2}\sum_y v_y v_y^*,\qquad
 D_i=I-(I+S_i)^{-1},\qquad T_i=(I-D_i)^{1/2}.
$$

 Thus $0\le D_i\le I$ and $D_i\le S_i$. Starting with $V_1=I$, set $V_{i+1}=T_i V_i$, $W_i=V_i^* D_i V_i$. Append the remaining $V_{\rm end}^*V_{\rm end}$ with arbitrary center zero. The sum is $I$ by telescoping. For a unit vector $v$ and a specified cell $i$ let

$$
d=1-\|V_i v\|^2,\qquad a_0=\sum_{j<i}\langle v,D_j v\rangle.
$$

 Then

<a id="equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-6"></a>

$$
d\le4a_0,\qquad \|v-V_i v\|^2\le a_0 .
\tag{30.7.32}
$$

 In fact expand the squared difference as $-d+2\Re\sum_{j<i}\langle v,(I-T_j)V_jv\rangle$. Use $0\le I-T_j\le D_j$, Cauchy–Schwarz and $\sum_{j<i}\langle V_jv,D_j V_jv\rangle=d$. The result is at most $-d+2\sqrt{a_0d}$, proving both bounds even for arbitrarily many earlier cells.

**Localization.** Fix $x\in\mathcal D_\lambda$, $n=n(x)$ good, and let $b$ be its group start. Then $n-b\ge R$. When $b>0$ exclude offsets for which its direction is within $2\eta\,2^{-b}$ of a cell endpoint. Their fraction is at most $4\eta+2/N_o$. There is no exclusion for $b\le0$. Choose $R$ large enough that a net point $y$ with $\rho(x,y)\le\eta$ in layer $n$ is in the same cell $i$. Indeed for $b>0$ such a point has angular distance at most $C\eta\,2^{-n}$. The cell is thus present, and by [(30.7.28)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-2) the component of $v_x$ orthogonal to $v_y$ has norm at most $\eta$. Since $S_i\ge\eta^{-2}v_yv_y^*$, inverse order gives $\|T_i v_x\|^2\le2\eta^2$.

For $x,y\in\mathcal D_\lambda$, the denominator of [(30.7.28)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-2) is at least $c\tau^2$ by moving $\lambda$ to zero. Write $\theta$ for angular distance in turns and $d_j=2^{-j}$. Thus for $y$ in layer $l$

$$
|\langle v_x,v_y\rangle|^2
        \le C\tau^{-2}\frac{d_n d_l}{(d_n+d_l+\theta)^2}.
$$

 The denominator comparison follows from the disk distance formula and also holds with adjusted constant for points of modulus at most $1/2$. For $l<b$ summing over the net on dyadic angular intervals starting at width $d_l$ costs at most $C\tau^{-2}\eta^{-2} d_n/d_l$. In the same group but other cells, possible only for $b>0$, put $h=\eta\,2^{-b}$. Directions there have distance at least $h$. Starting the angular sum at $\max(h,d_l)$ instead, including smaller distances when $h<d_l$, costs at most $C\tau^{-2}\eta^{-2} d_n/\max(h,d_l)$ per layer. These sums follow by multiplying the net count at each doubled width by the kernel bound, giving a geometric series. Consequently with $v=v_x$

$$
a_0\le C\tau^{-2}\eta^{-5}(1+T)2^{-R}.
$$

 Here the additional $\eta^{-2}$ comes from $D_j\le S_j$. Choose $R$ so this is at most $\eta^2$, for example the ceiling of a sufficiently large absolute multiple of $1+\log_2(M_0/(\tau\eta))$. Equations [(30.7.32)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-6) give total earlier weight at most $4\eta^2$, and the total after cell $i$ is $\|T_i V_i v_x\|^2\le(\sqrt 2+1)^2\eta^2$. The selected cell has its power at most $\eta$. For the excluded offsets bound the square root in [(30.7.31)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-5) by one. This proves [(30.7.29)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-3)–[(30.7.31)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-5).

<a id="part-one-critical-factor-at-the-monomial-two-vector-approximations"></a>

#### (iii) Two vector approximations

For each axis split $k=b+b'$ with $b=\lceil k/2\rceil,\ b'=\lfloor k/2\rfloor$. Use tensor columns

$$
f=\bigotimes_x B_x^{b_x}E_x,\qquad
       g=\bigotimes_x B_x^{b'_x}\widetilde E_x .
$$

 They are contractions and $g^{\mathsf T} f=\prod_x C_x B_x^{k_x}$. We work with either tensor using a generic exponent $u=b$ or $b'$ on each axis. Put $m_0=\lfloor u/2\rfloor+1,\ N=4m_0,\ d(u)=u-m_0+1=\lceil u/2\rceil$. For the $N$-th roots of unity $\zeta_j$, use [Proposition 30.6.5(iii)](#part-sharp-degree-free-transfers-with-powers-localization-with-an-unbounded-preceding-power) with

$$
A_j(v)=N^{-1}v^u\sum_{|l|<m_0}(1-|l|/m_0)(\bar\zeta_j v)^l,
                 \qquad \lambda_j=(1-1/m_0)\zeta_j .
$$

 The powers give polynomials, and that calculation gives

<a id="equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations"></a>

$$
\sum_j A_j(v)=v^u,\qquad \sum_j |A_j(v)|\le|v|^{d(u)},\qquad
 \sum_{|v-\zeta_j|>A/m_0}|A_j(v)|\le\eta
\tag{30.7.33}
$$

 for $A=C/\eta$ large enough. Indeed after removing the common power the absolute sum bound follows on the circle by Fejér positivity, then in the disk by the maximum principle. Sum $4/(N m_0|v-\zeta_j|^2)$ on doubled distance intervals to get the tail. For $|v|^D\le1/2$ we have $1-|v|\ge1/(2D)\ge c/(L m_0)$, including for $u=b'$. Hence every nontail center satisfies

$$
1-\rho(v,\lambda_j)\ge c/[L(1+A)^2]=:\tau ,
$$

 using $|1-\bar\lambda_j v|\le(1+A)/m_0$. Take the same small $\tau$ for all axes and both tensors. This includes $u=0$, with $m_0=1,\lambda_j=0$.

Choose $0<\eta<1/8$ and even $M_0\ge4$, with their order specified in [Proposition 30.7.4(vi)](#part-one-critical-factor-at-the-monomial-uniformity-and-checks). Use [Proposition 30.7.4(ii)](#part-one-critical-factor-at-the-monomial-finite-positive-matrices-for-localized-evaluations) with these parameters. For each shift $r$ there are algebra arrays satisfying

<a id="equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-2"></a>

$$
\begin{array}{ll}
       f=X_r F^{\mathsf T}+ Z_r,&
       g=X'_r F^{\mathsf T}+ Z'_r,\\
       \|X_r\|_{\rm HS},\|X'_r\|_{\rm HS}
               \le C_{\epsilon,\gamma}(1+\log J)^\gamma,&
       \|Z_r\|,\|Z'_r\|\le A_1:=B_p^*+\epsilon/3 .
 \end{array}
\tag{30.7.34}
$$

 More precisely, at each bidisk point we have

<a id="equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-3"></a>

$$
|Z_r|\le A_1\prod_x\sqrt{\ell_x(x)}\, w_{r,b_x}(x),
       \qquad
   |Z'_r|\le A_1\prod_x\sqrt{\ell_x(x)}\, w_{r,b'_x}(x),
\tag{30.7.35}
$$

 where

$$
w_{r,u}(x)=
    \begin{cases}
      \min(|B_x(x)|^{d(u)},c_0\eta),
          & |q_x(x)|\le1/2,\ n(x)\ \text{good for }r,\\
      |B_x(x)|^{d(u)},&\text{otherwise}.
    \end{cases}
$$

 Only interior points can be on the sublevel. The constants in [(30.7.35)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-3) are absolute.

To construct the first identity, fix an image index $j_x$ on each axis and take the systems in [Proposition 30.7.4(ii)](#part-one-critical-factor-at-the-monomial-finite-positive-matrices-for-localized-evaluations) for those $\lambda_{j_x}$, the corresponding columns, and independent offsets. For a tuple of matrix indices use

$$
W_{\mathbf i}=\bigotimes_x W_{x i_x},\quad
  e=\bigotimes_x E_x,\qquad
  Q_{\mathbf i}=\prod_x \phi_{\alpha_{x i_x}}(x)^J .
$$

 Use [Theorem 8.7.2(ii)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) at preceding exponents zero and the indicated automorphisms, giving

$$
1=F U_{\mathbf i}+Q_{\mathbf i} V_{\mathbf i},
    \qquad \|U_{\mathbf i}\|\le C_{\epsilon,\gamma}(1+\log J)^\gamma,
                    \qquad \|V_{\mathbf i}\|\le A_1 .
$$

 Multiply by the column $W_{\mathbf i}e$ and sum, then average over offsets, multiply by $\prod_x A_{j_x}(B_x)$ and sum over image indices. This gives the identity in [(30.7.34)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-2) since each matrix system sums to $I$. The needed norm inequality for any Hilbert vectors $h_{\mathbf i}$ is

$$
\left\|\sum_{\mathbf i}(W_{\mathbf i}e)\otimes h_{\mathbf i}\right\|^2
                 \le\sum_{\mathbf i}\langle e,W_{\mathbf i}e\rangle
                                             \|h_{\mathbf i}\|^2 .
$$

 Indeed the block row with entries $W_{\mathbf i}^{1/2}\otimes I$ has norm one, and the inputs can be taken to be $W_{\mathbf i}^{1/2}e\otimes h_{\mathbf i}$. The bound with $h_{\mathbf i}=U_{\mathbf i}$ is in Hilbert–Schmidt norm for the array. With $h_{\mathbf i}=Q_{\mathbf i}V_{\mathbf i}$, pull out $A_1$ and the remaining squared sum factors across the axes. Average the resulting norm bound, using independence, and sum absolute values of the angular coefficients. Each axis gives the factor $\sqrt{\ell_x}|B_x|^{d(u)}$ by [(30.7.33)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations), and on its good sublevel it also gives $c_0\eta\sqrt{\ell_x}$ by [(30.7.31)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-5) on nontail indices and [(30.7.33)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations) on the tail. This proves [(30.7.35)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-3). Repeat for the other tensor. No sum of norms over the dimension of the model space appears.

<a id="part-one-critical-factor-at-the-monomial-a-small-column-for-the-product-of-errors"></a>

#### (iv) A small column for the product of errors

Let $r^+=(r+T/2)\bmod T$. With $\mathbb E_r$ denoting the uniform average over the $T$ shifts put

$$
P_0=\mathbb E_r (Z'_{r^+})^{\mathsf T} Z_r .
$$

 At any point on $|q_x|\le1/2$, at least one of the two shifts is good for $n(x)$, so the product of the two $w$'s from this axis is bounded by

$$
\min\big(|B_x|^{d(b_x)+d(b'_x)}, c_0\eta\big)
            \le \sqrt{c_0\eta}\,|B_x|^{\lfloor k_x/4\rfloor}.
$$

 Here $d(b_x)+d(b'_x)\ge k_x/2$. Thus for $c_0\eta\le1$,

<a id="equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product"></a>

$$
|P_0|\le A_1^2\prod_x m_x(x),\qquad
  m_x(x)=\begin{cases}
       \sqrt{c_0\eta}\,\ell_x(x)|B_x(x)|^{\lfloor k_x/4\rfloor},
                                     & |q_x(x)|\le1/2,\\
       1,                            &\text{otherwise}.
          \end{cases}
\tag{30.7.36}
$$

 In particular the smallness factors multiply on the intersection. The two shifted constructions are used to obtain the factor $\sqrt\eta$ uniformly even at the exceptional levels of either individual approximation.

We claim that if $\sqrt\eta(1+\log L)\le1$ then

<a id="equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-2"></a>

$$
P_0=F X_0+Q W_0,\qquad
       \|X_0\|\le C_{m,\delta} A_1^2\sqrt\eta(1+\log L).
\tag{30.7.37}
$$

 For clarity, use the following form of [(36.2.22)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact)–[(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3). If $|P(x,y)|\le m_x(x) h(y)$ for any bounded nonnegative $h$, then

<a id="equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-3"></a>

$$
P=F V+q_x W,\quad
 \sup_x |V(x,y)|\le C_{m,\delta}\sqrt\eta(1+\log L) h(y),\quad
 \sup_x |W(x,y)|\le(1+C_{m,\delta}\sqrt\eta(1+\log L))h(y).
\tag{30.7.38}
$$

 Indeed in that proof the approximate column is $P(\chi V_{\rm loc},(1-\chi)/q_x)^{\mathsf T}$, where $F V_{\rm loc}=1$ smoothly in the open $x$-disk, analytically in $y$, and $\chi$ is supported in $|q_x|<1/2$. Its first $m$ entries vanish at the $x$-circle. The skew forcing at this $y$ is dominated in norm by

$$
C_{m,\delta}\sqrt\eta\, h(y)\,\mathbf1_{\{|q_x|<1/2\}}
             \frac{\ell_x |B_x|^{\lfloor k_x/4\rfloor}}{1-|x|}.
$$

 Use [(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3) with the measure given by the density after $\sqrt\eta\,h(y)$, independent of $y$. Its Carleson bound is $C_{m,\delta}(1+\log L)$ by [(30.6.3)](#equation-degree-free-division-for-the-inner-derivative-a-uniform-integral-over-many-levels) with $n=1+\lfloor k_x/4\rfloor$ and $D_x/n\le4L$. Integration of the norm gives the first estimate of [(30.7.38)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-3) on the $x$-circle, then throughout by maximum. Since $|q_x|=1$ on that circle the equation gives the second estimate there and hence throughout. All corrections are algebra functions by the compact supports and kernel proof in [Proposition 36.2.5](normal-actions-at-the-slice-threshold.md#proposition-exact-division-from-a-carleson-integral). The function $h$ was used only as a bound.

For one axis use [(30.7.38)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-3) directly. For two axes first take $h=A_1^2 m_y$. Then $W$ is bounded by $C_{m,\delta}A_1^2 m_y$. Apply [(30.7.38)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-3) in the other orientation to $W$ and insert its identity multiplied by $q_x$. This proves [(30.7.37)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-2). Its last coefficient can have size $O(A_1^2)$, so the identity alone does not give the desired sharp bound.

<a id="part-one-critical-factor-at-the-monomial-last-coefficient-by-a-separate-small-correction"></a>

#### (v) Last coefficient by a separate small correction

On the union of the sublevels $|q_x|\le1/2$, choose any one indicated axis and average [(30.7.35)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-3) in $r$. The result is

$$
\mathbb E_r |Z_r|\le A_1(c_0\eta+1/M_0) .
$$

 By [(8.7.29)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner)–[(8.7.30)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-2) in the norm $|(v_r)|=\mathbb E_r |v_r|$ on the finite arrays of Hilbert vectors, write

<a id="equation-one-critical-factor-at-the-monomial-exponent-last-coefficient-by-a-separate-small"></a>

$$
Z_r=U_r+Q V_r,\qquad
       \sup \mathbb E_r |U_r|\le c_1 A_1(\eta+1/M_0)=:\sigma,
              \qquad \sup\mathbb E_r |V_r|\le A_1+\sigma .
\tag{30.7.39}
$$

 For the norm extension take the scalar cutoff of [Theorem 8.7.2(iv)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-factor) for the entire array, supported on the sublevel and equal to one near the zeros. Its gradient has bounded Carleson integral by [(18.5.10)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) at fixed oscillation. The equation for the cutoff correction has a common scalar kernel, e.g. [(36.2.24)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3) at this gradient majorant. Integrate the array norm for the boundary bound. This gives [(8.7.29)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner) with an absolute constant since the inverse of the inner function on the transition has bounded modulus. For two axes the intermediate quotient is bounded on the other sublevel by the same maximum principle as in [(8.7.30)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-2), now for the array norm. The final estimate on $V_r$ follows by $|Q|=1$ on the torus. There is no individual bound needed on the sizes of the corrections indexed by $r$.

Use the first identity of [(30.7.34)](#equation-one-critical-factor-at-the-monomial-exponent-two-vector-approximations-2), pair with $g$ and average. In the remainder $\mathbb E_r g^{\mathsf T} Z_r$ substitute [(30.7.39)](#equation-one-critical-factor-at-the-monomial-exponent-last-coefficient-by-a-separate-small). In the part involving $U_r$ alone use $g=X'_{r^+}F^{\mathsf T}+ Z'_{r^+}$. The remaining scalar satisfies

$$
\begin{aligned}
       \mathbb E_r (Z'_{r^+})^{\mathsf T} U_r
        &=P_0-Q \mathbb E_r (Z'_{r^+})^{\mathsf T}V_r\\
        &=F X_0+Q W,\qquad
          W=W_0-\mathbb E_r (Z'_{r^+})^{\mathsf T} V_r.
 \end{aligned}
$$

 On the torus the left side has modulus at most $A_1\sigma$. Therefore $\|W\|\le A_1\sigma+\|X_0\|$. This uses the small **column** in [(30.7.37)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-2), without using a small bound for $W_0$. The final coefficients are

$$
G=X_0+\mathbb E_r\left(X_r^{\mathsf T}g+
                   (X'_{r^+})^{\mathsf T} U_r\right),\qquad
                         H=W+\mathbb E_r g^{\mathsf T}V_r.
$$

 Thus

<a id="equation-one-critical-factor-at-the-monomial-exponent-last-coefficient-by-a-separate-small-2"></a>

$$
\begin{aligned}
       \|H\|&\le A_1+(1+A_1)\sigma+\|X_0\|,\\
       \|G\|&\le C_{\epsilon,\gamma}(1+\log J)^\gamma(1+\sigma)
                                  +\|X_0\| .
 \end{aligned}
\tag{30.7.40}
$$

<a id="part-one-critical-factor-at-the-monomial-uniformity-and-checks"></a>

#### (vi) Uniformity and checks

First take the even $M_0$ large in terms of $m,\delta,\epsilon$ so that $(1+A_1)c_1 A_1/M_0\le\epsilon/6$. Then choose $\eta=c_\epsilon (1+L)^{-2}$ with $c_\epsilon$ small enough for the previous restrictions, $(1+A_1)c_1 A_1\eta\le\epsilon/6$ and [(30.7.37)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product-2) bounded by $\epsilon/3$. This is possible since $(1+\log L)/(1+L)$ is bounded. Now $\tau^{-1}\le C_\epsilon(1+L)^5$, and [(30.7.29)](#equation-one-critical-factor-at-the-monomial-exponent-finite-positive-matrices-for-localized-evaluations-3) gives $1+\log J\le C_\epsilon(1+\log L)$. All these parameters precede the degrees, $k_x,D_x$, products and parent. In [(30.7.40)](#equation-one-critical-factor-at-the-monomial-exponent-last-coefficient-by-a-separate-small-2) the exponent remains exactly the chosen $\gamma$. This proves [(30.7.26)](#equation-one-critical-factor-at-the-monomial-exponent-statement-and-inputs).

Some independent checks on the argument and on [Proposition 30.6.5](#proposition-sharp-degree-free-transfers-with-powers-of-the-inner-derivative) follow.

- At $k=0$ both angular exponents are zero. All image centers can then be taken at zero, with a fixed finite average over the identical systems. There is no negative power in the algebra calculations. A single exceptional radial fraction $1/M_0$ would suffice for [(30.7.39)](#equation-one-critical-factor-at-the-monomial-exponent-last-coefficient-by-a-separate-small) but would cost $O((1+\log L)/M_0)$ in a direct correction by [(30.6.4)](#equation-degree-free-division-for-the-inner-derivative-algebraic-consequences). The opposite shift in [(30.7.36)](#equation-one-critical-factor-at-the-monomial-exponent-a-small-column-for-the-product) avoids that loss even when the two sublevels overlap.

- In [(30.6.35)](#equation-sharp-degree-free-transfers-with-powers-of-a-local-statement-on-an-image) the normalized model Gram agrees up to phases with the Hardy kernel Gram because all selected roots have the same image. The interpolation estimate used in [Proposition 30.6.5](#proposition-sharp-degree-free-transfers-with-powers-of-the-inner-derivative) gives a synthesis norm at most $1+O(\sqrt\omega)$ by independent signs. With $\kappa=c_2\omega\tau^2$, Schwarz–Pick after both recenterings bounds $|1-g|$ by $4\kappa/\tau$ on radius $1-\tau/2$. This is strictly less than the Rouché margin $\tau/2$ for the stated small constants. The transfer to $E(x)e_i$ then costs $16\kappa/\tau^2$ as stated there. The absolute tails in [(30.6.36)](#equation-sharp-degree-free-transfers-with-powers-of-localization-with-an-unbounded-preceding-power) and the correction of the reserved product in [Proposition 30.6.5(iv)](#part-sharp-degree-free-transfers-with-powers-exact-correction-and-the-parameter-order) have the asserted order, including at $b=0$. This argument uses neither the near-unit derivative selection nor the interpolation estimate.

- For $B=x^d$ the left factor $C B^k=x^{d(k+1)-1}$ up to phase is consistent with the monomial exponent. For $B=\phi_c(x^d)$ the critical factor remains $x^{d-1}$, and the proof has not canceled it. At $s=1$ the one-axis estimate improves the dependence on $L$ of [(30.7.3)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-3) for the pure power terminal multiplier but does not treat the full class [(30.7.2)](#equation-one-critical-factor-and-simultaneous-shifts-the-estimate-2) at this rate.

- Substituting [(30.7.26)](#equation-one-critical-factor-at-the-monomial-exponent-statement-and-inputs) for [(30.6.34)](#equation-sharp-degree-free-transfers-with-powers-of-statement) in [Proposition 30.7.3(ii)](#part-growing-unions-of-graphs-on-arbitrary-masks-on-the-torus) permits $A_0=C$ in [(30.7.18)](#equation-growing-unions-of-graphs-on-arbitrary-finite-masks-on-the-torus). Its separate polynomial recursion still spends further critical powers. Removing those, or dropping $C$ in [(30.7.26)](#equation-one-critical-factor-at-the-monomial-exponent-statement-and-inputs), would require additional work. In particular $k=0,\ D=1,\ B=x^d$ without $C$ would imply uniform inversion by a compact-limit argument. Strictness and unrestricted approximation remain open.

<a id="proposition-uniform-graph-differences-with-one-critical-factor"></a>

### Proposition 30.7.5. Uniform graph differences with one critical factor

A small oscillation partition of the **normalized model evaluation** gives injective charts of a Blaschke product. The charts can be highly disconnected. An estimate on changes of labels pays for them by the size of the evaluation. On each chart we retain an independent disk variable in the error. This gives the angular decomposition of [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation)–[(30.6.17)](#equation-additive-scalar-division-on-finite-blaschke-covers-uniform-intermediate-coefficients) with no matrix cost.

<a id="part-uniform-graph-differences-with-one-critical-statement"></a>

#### (i) Statement

Fix $m,\delta$, let $A=A(\mathbb D^2)$, and take $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk, using Euclidean norms. Write $x$ for either axis, $y$ for the other. Take an arbitrary finite Blaschke product $B(x)$ of degree $d\ge1$ and any disk algebra contraction $t(y)$. Use the notation of [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2)

$$
B'=CO,\quad E=(e_1,\ldots,e_d)/\sqrt O,\quad
 L=|E|^2,\quad h=(1-|x|^2)|B'|/(1-|B|^2),\quad |C|=hL .
$$

 Here $C=C_B$ is the inner derivative factor, $O$ zero-free on the closed disk, and the $e_i$ form an orthonormal basis of $H^2\ominus BH^2$. Thus $0<L\le1,\ 0\le h\le1$. For each instance $L$ is smooth and positive on the closed disk, with boundary value one.

**Assertion.** Given $0<p\le1$ and $f\in A$ with $|f(x,y)|\le L(x)^p$, there exist $G\in A^m$ and $H\in A(\mathbb D^3)$, polynomial in the last variable, such that

<a id="equation-uniform-graph-differences-with-one-critical-factor-statement"></a>

$$
\boxed{\begin{aligned}
 f(x,y)&=F(x,y)G(x,y)+H(x,y,t(y))-H(x,y,B(x)),\\
 \|G\|_\infty+\|H\|_\infty&\le c_{m,\delta}p^{-2}.
 \end{aligned}}
\tag{30.7.41}
$$

 The degree of the last polynomial can depend on the data. The difference is in $(B-t)A$, with no uniform norm required on the quotient. In particular **take $p=1,\ f=C$**. There are no restrictions on either the critical points or the critical values. We give consequences for unweighted targets and commuting matrix inverses in [Proposition 30.7.5(viii)](#part-uniform-graph-differences-with-one-critical-consequences-and-limits).

The argument preceding the algebra approximation also works componentwise for Hilbert-valued targets with a common bound on their norm. Only the scalar version is needed here.

<a id="part-uniform-graph-differences-with-one-critical-disk-estimates"></a>

#### (ii) Disk estimates

Use ordinary area $dA$, pseudohyperbolic distance $\rho$ and tent $S_I$ over an arc $I$ of normalized length $|I|$, with depth $|I|$. Call a nonnegative Borel density $\sigma$ admissible at cost $K\ge1$ if

$$
(1-|x|)\sigma(x)\le K,\qquad
        \int_{S_I}\sigma\,dA\le K|I|
$$

 including the whole disk. Use [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) and [Lemma 19.1.3(ii)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices), [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices). We recall precisely what is needed.

- The Jones kernel $K_\sigma(z,s)$ satisfies $\bar\partial_z K_\sigma=\delta_s$ and $\int |K_\sigma(z,s)|\sigma(s)dA(s)\le cK$. For Borel $D(s,u)$ holomorphic in further variables $u$ on a fixed open set and bounded by $A_0\sigma(s)$, integration of $K_\sigma(q(u),s)D(s,u)$ gives a continuous bounded function with distributional $\bar\partial$ equal to $D(q(u),u)d\bar q$ for a holomorphic disk parameter $q$. This includes a constant interior $q$, in which case the integral is holomorphic. If $\sigma$ has compact support, [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) also gives a bounded holomorphic continuation of the kernel in $z$ throughout a collar of the unit circle, uniformly in $s$ on that support, with collar and bound allowed to depend on the support and cost. In fact the Cauchy pole, the other denominator and all poles in the defining exponent then stay away from a sufficiently small collar.

- At any fixed $0<\eta<1$, if $Y$ is bounded holomorphic on $\{y:\rho(t(y),s)<\eta\}$, $s\in\mathbb D$, there exists a disk column $Y_s$, bounded holomorphic with norm at most $c_\eta\|Y\|$, satisfying

  <a id="equation-uniform-graph-differences-with-one-critical-factor-disk-estimates"></a>

  $$
  |Y_s(y)-Y(y)|\le c_\eta\|Y\|\rho(t(y),s)
                  \quad\text{if }\rho(t(y),s)<\eta/4 .
  \tag{30.7.42}
  $$

   Indeed apply [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) to $\phi_s(t)=(t-s)/(1-\bar s t)$ at oscillation $\eta/8$, and sum the partition labels meeting $|\phi_s(t)|<\eta/3$. This cutoff $\chi$ is one on that open set and zero for $|\phi_s(t)|\ge\eta/2$, with admissible gradient. Solve $\bar\partial U=(\bar\partial\chi)Y/\phi_s(t)$ by the disk kernel with zero extension of the data off the transition, and use $Y_s=\chi Y-\phi_s(t)U$. This is the interpolation argument of [§30.3(vi)](#subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function). For a Borel family on these tubes with a common input bound use that bound in [(30.7.42)](#equation-uniform-graph-differences-with-one-critical-factor-disk-estimates). One can choose $Y_s$ jointly Borel. As in [Lemma 19.1.3(ii)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices), impose [(30.7.42)](#equation-uniform-graph-differences-with-one-critical-factor-disk-estimates) on a countable dense set of $y$'s in the compact metrizable Montel ball of candidates, with a constraint only when the point is in the smaller tube. Feasibility in a fixed compact subset is Borel by testing all finite systems and computing the minimum violation on each by a countable dense set in that compact subset. Choose successively the first feasible member of finite closed covers of decreasing mesh, retaining all earlier choices. The limit gives the required selection, with the full tube inequalities by continuity.

We use the ordinary one-disk corona bound $M_{m,\delta}$ on simply connected proper plane domains by conformal change of variable. For inversion only in $y$, at a fixed $x$, we can choose a disk inverse $V(x,y)$ of $F(x,y)$ jointly Borel, holomorphic in $y$ with common bound $2M_{m,\delta}$. For example use a countable cover of the $x$-disk by small disks on which a frozen inverse divided by its pairing works, and use the first covering disk. Cauchy's estimate allows a fixed sufficiently small multiple of the depth at the center as radius.

<a id="part-uniform-graph-differences-with-one-critical-a-weighted-packing-estimate"></a>

#### (iii) A weighted packing estimate

Set $q=p/3$ and

$$
\mu=L^{q-1}|E'|^2+L^{q-2}|C'|^2,\qquad
  U=\left(L^q/q,\ L^{q-1/2}E,\ L^{q-1} C\right).
$$

 The following bounds use absolute constants independent of the dimension.

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate"></a>

$$
\begin{gathered}
 \mu\le\Delta\Psi,\qquad 0\le\Psi\le c q^{-2},\\
 |\nabla U|^2+|\Delta U|\le c\mu,\qquad
 |\nabla L^{q/2}|^2\le c q^2\mu .
 \end{gathered}
\tag{30.7.43}
$$

 In fact $\Delta L=4|E'|^2,\ |\partial L|^2\le L|E'|^2$, hence $\Delta L^q\ge4q^2 L^{q-1}|E'|^2$. By the product rule and $|C|\le L$,

$$
\Delta(L^{q-2}|C|^2)
        \ge 2L^{q-2}|C'|^2-c L^{q-1}|E'|^2.
$$

 Here the mixed term is bounded in absolute value by $c L^{q-3/2}|E'||C'|$ and absorbed by the two squares. Take $\Psi=c_0 q^{-2} L^q+L^{q-2}|C|^2$ with large absolute $c_0$. Differentiating the three entries of $U$ gives the other bounds since $L^q\le1$ and the division by $q$ is canceled on differentiation.

Thus $(1-|x|)\mu(x)dA(x)$ is Carleson at cost $c q^{-2}$ by the bounded subharmonic estimate in [Proposition 30.6.1(ii)](#part-degree-free-division-for-the-inner-a-uniform-integral-over-many-levels). We also use disk Brownian motion $X$ from any interior point, stopped on the circle at time $\tau$, with generator $\Delta/2$. For $0<a\le1$ the expected number of disjoint time intervals with $U(X)$-increments of norm at least $a$, even if chosen after seeing the path, is at most

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-2"></a>

$$
c q^{-2} a^{-2}.
\tag{30.7.44}
$$

 Indeed $\mathbb E\int_0^\tau\mu(X_u)du\le c q^{-2}$ by [(30.7.43)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate) and the stopped mean formula. Mark time zero and successively the first displacement $a/3$ from the last marked value of $U$, ending at exit. Apply the same formula to the squared displacement from the starting value on each stopped segment. Its Laplacian before the stop is bounded above by $c\mu$, since the displacement there is at most $a/3$. This argument only uses derivatives of $U$, so its possible size $1/q$ causes no loss. Sum first up to a fixed number of stops and then pass to the limit. Each completed displacement costs $a^2/9$ and each interval in the claim contains at least one completed mark after its left endpoint and through its right endpoint. These applications are valid directly for each instance since the functions are smooth up to the circle and the exit time has finite expectation.

Write $x=(1-v)e^{2\pi i u}$ with $v$ the depth. For dyadic intervals $I$ in turns of length $l\le1/16$, let

$$
Q_I=I\times[l/2,l],\quad
 T_I=4I\times[l/8,2l],\quad T_I^+=6I\times[l/16,3l].
$$

 Enlargements have the same angular center, with circular convention. Take $x_I$ at the midpoint and depth $3l/4$, write $\ell_I=L(x_I),\ R_I=\sup_{T_I}L$. Use closures for oscillation, assigning boundaries arbitrarily for partitions up to null sets. Fix $e=10^{-5}$, $\eta=e/100$. Call $I$ good if

$$
h(x_I)\ge3/4,\qquad
       \operatorname{osc}_{T_I} E\le\eta\sqrt{\ell_I},\qquad
       \operatorname{osc}_{T_I} C\le\eta\ell_I .
$$

 Otherwise call it bad. For bad $I$,

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-3"></a>

$$
\int_{T_I^+}\mu\,dA\ge c R_I^q.
\tag{30.7.45}
$$

 To prove this suppose the integral is below $\kappa R_I^q$, for a small absolute $\kappa$. On the enlarged rectangle the root mean square fluctuation of $L^{q/2}$ from its average is at most $c q\sqrt{\kappa}\,R_I^{q/2}$ by scaled Poincaré and [(30.7.43)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate). Polar and planar areas are comparable and all dimensions of the rectangle are comparable to $l$. Its average is at most $(1+c q\sqrt{\kappa})R_I^{q/2}$ by comparison with the average over $T_I$. On an intermediate rectangle still surrounding $T_I$ with margins comparable to $l$, the submean inequality for $L^{q/2}$ on disks of radius $c'l$ gives the same upper bound with a larger absolute constant. Thus $L\le\exp(c''\sqrt{\kappa})R_I$ there. Using the definition of $\mu$ and submean on the holomorphic derivatives now gives

$$
l\sup_{T_I}|E'|\le c\sqrt{\kappa R_I},\qquad
          l\sup_{T_I}|C'|\le c\sqrt{\kappa}\,R_I .
$$

 Consequently $\ell_I\ge R_I/2$ and both oscillation tests hold for sufficiently small $\kappa$. Also [(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2) yields

$$
1-h(x_I)^2=(1-|x_I|^2)^2\Delta\log L(x_I)/4
             \le (1-|x_I|^2)^2 |E'(x_I)|^2/\ell_I\le c\kappa .
$$

 This proves [(30.7.45)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-3). The $T_I^+$ have bounded overlap, so the bad intervals inside a dyadic $J$ satisfy $\sum R_I^p |I|\le c q^{-2}|J|$, using $R_I^p\le R_I^q$ and the Carleson estimate on an enlarged tent.

**Marking rule.** Mark the starting intervals of length $1/16$. At every subsequent interval $I$ let $P$ be the most recent marked proper ancestor. Mark $I$ if either $P$ or $I$ is bad, or if

$$
|E(x_I)-E(x_P)|>e\sqrt{\ell_P}
        \quad\text{or}\quad |C(x_I)-C(x_P)|> e\ell_P.
$$

 Give $Q_I$ the label of the most recent mark including itself. In particular a bad label owns just one box. Then

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-4"></a>

$$
\sum_{\substack{I\subset J\\I\ {\rm marked}}}
                          R_I^p |I|\le c q^{-2}|J|
\tag{30.7.46}
$$

 for every dyadic $J$, including $I=J$ in the sum. Indeed the first marks within $J$ are disjoint. The bad marks were handled above. The good children of a bad mark $P$ also cost at most $2R_P^p |P|$ in total since their centers $x_I$ are in $T_P$ and $R_I\le2\ell_I$ for good $I$.

For the remaining pairs $P,I$ of consecutive marks, both good inside $J$, one has

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-5"></a>

$$
|U(a)-U(b)|\ge c_1\ell_I^q
                         \qquad(a\in Q_P,\ b\in Q_I)
\tag{30.7.47}
$$

 with absolute $0<c_1<1$. Here is a direct check. If $|\log(L(a)/L(b))|\ge e/20$, the first entry of $U$ differs by at least $c e\max(L(a)^q,L(b)^q)$, using $(1-\exp(-qe/20))/q\ge e/40$. Otherwise the ratio is within $\exp(e/20)$ in either direction. Goodness makes $\sqrt{L(a)/\ell_P}$ and $\sqrt{L(b)/\ell_I}$ within $\eta$ of one. The failed center comparison gives either $|E(a)-E(b)|\ge0.9e\sqrt{L(b)}$ or $|C(a)-C(b)|\ge0.9e L(b)$. Rescaling the $a$-entry by $(L(a)/L(b))^{q-1/2}$ or $(L(a)/L(b))^{q-1}$ respectively costs at most $0.1e$ in these normalized units. This proves [(30.7.47)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-5).

For $|J|\le1/16$ start Brownian motion at $x_J$. Read the first hits of circles of depths $3l/4$ in decreasing dyadic order of $l$ from $|J|$ down. For the pair $P,I$, ask that the two corresponding hit angles belong to the middle halves of $P,I$ respectively and that the final exit angle belongs to $I$. This event has probability at least $c|I|/|J|$. For example from the hit over $P$ to the deeper circle the Poisson density on the subarc over $I$ is bounded below by $c/|P|$, since the radii differ by at least $3|P|/8$ and the distances involved are at most $c'|P|$. Use the same bound from $J$ to $P$ if different, the exit bound from $I$, and the strong Markov property. Almost surely the successful intervals $I$ are nested because of the exit condition. Since their $P$'s are the immediately preceding marks, the corresponding time segments have disjoint interiors.

Group the events by $2^{-j-1}<\ell_I^q\le2^{-j}$, $j\ge0$. By [(30.7.44)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-2),[(30.7.47)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-5), the expected successful count in this group is at most $c q^{-2}2^{2j}$. Also $R_I^p\le c\ell_I^p\le c2^{-3j}$ by goodness and $p=3q$. Multiply by these weights, use the probability lower bound and sum the geometric series to prove [(30.7.46)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-4). For a larger $J$ sum over the starting intervals. This proof controls the actual weighted sum over all scales.

<a id="part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels"></a>

#### (iv) A partition with individually controlled labels

We give details as two different gradient estimates are used. First smooth the indicators of the label sets from [Proposition 30.7.5(iii)](#part-uniform-graph-differences-with-one-critical-a-weighted-packing-estimate) by a common smooth nonnegative mollifier of integral one and radius $c v$ at depth $v$ in the periodic $(u,v)$ plane, with $c>0$ a small absolute constant. For $v<1/32$ the resulting labels sum to one, and a point in a smoothed support lies in $T_I$ for some box $Q_I$ of that label. The overlap is bounded absolutely since only a bounded number of comparable boxes can meet the smoothing disk. The gradient sum is at most $c'/v$ by differentiation of the mollifier.

For every **individual** label $P$, its gradient is admissible with an absolute constant. Indeed before smoothing its cell is the tent of $P$ minus the tents of the next marks, which have disjoint base intervals. The gradient can only occur near the tops and the vertical sides of these tents or the parent tent, in neighborhoods of width $O(c v)$. For a testing arc of length $s$, the integral of $1/v$ on these neighborhoods inside the testing tent is $O(s)$. Each top and each pair of sides belonging to a base of length $l\le 2s$ costs $O(l)$ by integration in $v$, and the relevant disjoint bases of such lengths lie in a fixed enlargement of the testing arc. Longer bases give only sides, with a bounded number of distinct endpoints in that enlargement since the dyadic endpoints are on a common grid of spacing at least $2s$. Each such side costs $O(s)$. This is the edge argument of [Proposition 19.2.5(iii)](adaptive-disk-observations.md#part-rounding-a-disk-partition-with-carleson-a-closed-set-containing-the-interfaces).

Multiply the smoothed labels by a fixed radial cutoff equal to one through depth $1/64$ and zero from $1/32$ onward. In addition multiply by a cutoff equal to zero through depth $\tau_0$ and one from $2\tau_0$ onward, with derivative $O(1/\tau_0)$, for an instance-dependent $0<\tau_0<1/512$. Thus each label is compactly supported, and only finitely many are needed. The cutoff gradient costs are admissible uniformly, also after summation by the partition identity. Denote the resulting functions by $\theta_P$. Each gradient remains admissible at absolute cost, and

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-partition-with-individually-controlled-labels"></a>

$$
L^p\sum_P |\nabla\theta_P|
                     \quad\text{is admissible at cost }c q^{-2}.
\tag{30.7.48}
$$

 Indeed throughout the support for a good $P$, $E,C$ differ from their values at $x_P$ by at most $2e\sqrt{\ell_P},2e\ell_P$ respectively by the labeling rule and goodness on $T_I$. Thus $L\le2\ell_P$. For bad $P$ one has $L\le R_P$. Each label is supported in a fixed enlargement of its own tent. For $|P|\le 8s$ use the individual estimate on the full support and sum $c R_P^p|P|$ by [(30.7.46)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-4) on a fixed enlargement of the testing interval, covered by a bounded number of comparable dyadic intervals or the full circle. For $|P|>8s$ only a bounded number of such labels can occur in the testing tent. Indeed all boxes contributing to the smoothing there have length at most $3s$ and meet a fixed enlargement of the arc. Group these boxes by their dyadic ancestors of a common length in $[3s,6s]$, or at the starting length if smaller. There are boundedly many groups. In each group a label from strictly above that length must be the most recent mark at the ancestor, since a newer mark replaces it throughout that newer tent. Use the individual estimate directly. The pointwise part follows from the gradient sum bound.

On the complementary central region and on each bad label use a further smooth bounded-overlap grid partition, in the bad case at mesh $c_\delta |P|$, with derivative sum bounded by $C_{m,\delta}/|P|$. On each resulting support there is a bounded holomorphic inverse of $F$ on a neighborhood in $x$ times the whole $y$-disk, by a frozen disk inverse and division by its pairing. In fact the bad support is within $T_P$, at comparable depth, so use the last paragraph of [Proposition 30.7.5(ii)](#part-uniform-graph-differences-with-one-critical-disk-estimates), choosing the mesh sufficiently small. These refinements preserve the weighted estimate by [(30.7.45)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-3), each bad support costing at most $C_{m,\delta} R_P^p|P|$ in total and meeting a testing tent only for $|P|\le 8s$. The central region has depth bounded below. On the complementary outer strip $v\le2\tau_0$ use the same construction at mesh $c\tau_0$ with gradient sum $O(1/\tau_0)$. Choose $\tau_0$ small enough for the frozen inverses there by uniform continuity of this individual $F$ on the closed bidisk. Such a strip density is admissible uniformly. Here and in the central region multiply the corresponding partitions by the missing complementary radial weights. Grid partitions can be made by smooth compactly supported translates normalized by their sum.

This gives a finite smooth partition $(\theta_i)$ of the open disk with overlap at most $N=N(m,\delta)$ and the estimate [(30.7.48)](#equation-uniform-graph-differences-with-one-critical-factor-a-partition-with-individually-controlled-labels) at cost $c_{m,\delta}q^{-2}$. Its good labels still have their individual absolute gradient estimate. Put $b=1/(8N)$. Reweight by

$$
\omega_i=\psi(\theta_i)/\sum_j\psi(\theta_j),
$$

 where $0\le\psi\le1$ is smooth, zero through $2b$ and one from $4b$ onward. The denominator is at least one. Thus [(30.7.48)](#equation-uniform-graph-differences-with-one-critical-factor-a-partition-with-individually-controlled-labels) holds for the new weights with the permitted constants, and their supports are inside $\{\theta_i>b\}$.

<a id="part-uniform-graph-differences-with-one-critical-injectivity-and-transport-of-cutoffs"></a>

#### (v) Injectivity and transport of cutoffs

Consider a good original label $\theta=\theta_P$, $a=x_P$, $\ell=L(a)$. Set

$$
\mathcal U=\{x: |E(x)-E(a)|<4e\sqrt\ell,\
                      |C(x)-C(a)|<4e\ell\}.
$$

 By [Proposition 30.7.5(iv)](#part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels) the support is compactly contained in $\mathcal U$. Throughout this set $h>2/3$ by $|C|=hL$ and $h(a)\ge3/4$. From the model reproducing kernel, for $x,x'\in\mathcal U$,

<a id="equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs"></a>

$$
\frac{1-\rho(x,x')^2}{1-\rho(B(x),B(x'))^2}
    =\frac{|\langle E(x),E(x')\rangle|^2}{L(x)L(x')}
       \ \ge\ 0.95.
\tag{30.7.49}
$$

 Indeed the unnormalized kernel is $(1-B(x)\overline{B(x')})/(1-x\bar x')$. The two unit evaluation vectors are each within $9e$ of $E(a)/\sqrt\ell$.

Thus $B$ is injective throughout $\mathcal U$. If $B(x)=B(x')$, then $\rho(x,x')\le\sqrt{0.05}$. For distinct points with this equality, the Schur function $\phi_{B(x)}\circ B$ has both zeros, hence after removing the two Blaschke factors it remains contractive. Differentiating at $x$ gives $h(x)\le\rho(x,x')$, impossible. Also there are no critical points here. Write $V=B(\mathcal U)$ and $\lambda:V\to\mathcal U$ for the holomorphic inverse.

Every component of $\mathcal U$ is simply connected by the maximum principle on Jordan interiors applied to the two defining holomorphic differences. Hence the same holds for $V$. Every component of $t^{-1}(V)$ is simply connected as well. For a Jordan curve in it the image is a closed curve in a single simply connected component of $V$, with winding number zero about every point outside that component. Apply the argument principle to $t$ minus such a point to exclude it throughout the interior. One can use polygonal Jordan curves for this criterion. Constant maps give either the disk or the empty set.

Define $\Theta(s)=\theta(\lambda(s))$ on $V$ and extend by zero. It is smooth with compact support, and $|\nabla\Theta|$ is admissible with a uniform cost. The pointwise bound follows from

$$
(1-|B(x)|^2)|\nabla\Theta(B(x))|
                  =(1-|x|^2)|\nabla\theta(x)|/h(x).
$$

 For $s_0=B(x_0)\in V$, change variables by the injective map and use [(30.7.49)](#equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs) to get

<a id="equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs-2"></a>

$$
\begin{aligned}
 \int_{\mathbb D}\frac{1-\rho(s,s_0)^2}{1-|s|^2}
                      |\nabla\Theta(s)|\,dA(s)
 &=\int_{\mathcal U}
       \frac{1-\rho(B(x),B(x_0))^2}{1-|x|^2}\,
                          h(x)|\nabla\theta(x)|\,dA(x)\\
 &\le c\int_{\mathbb D}\frac{1-\rho(x,x_0)^2}{1-|x|^2}
                          |\nabla\theta(x)|\,dA(x)\le c'.
 \end{aligned}
\tag{30.7.50}
$$

 The last estimate is the individual tent bound summed on doubling boxes about the direction of $x_0$, starting at depth $1-|x_0|$, since the kernel is $(1-|x_0|^2)/|1-\bar x_0 x|^2$. To test a dyadic tent $S_J$ take maximal dyadic $I\subset J$ whose top Whitney box $Q_I$ meets $V$, using the same half-depth definition at all lengths through one. Their tents cover $V\cap S_J$ up to null sets. For $s_0$ in the intersection, the testing kernel in [(30.7.50)](#equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs-2) is at least $c/|I|$ on $S_I$. Sum over the disjoint bases and cover general arcs by comparable dyadic arcs. This proves the assertion using only tests centered in $V$.

<a id="part-uniform-graph-differences-with-one-critical-a-local-graph-solution-retaining-the-image-variable"></a>

#### (vi) A local graph solution retaining the image variable

For each good label we seek bounded holomorphic functions $G_i(x,y)$, $D_i(x,y,v)$ on $\{\theta_i(x)>b\}$ times the remaining disks, with

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the"></a>

$$
F(x,y)G_i(x,y)=1+D_i(x,y,B(x)),\qquad
       D_i(x,y,t(y))=0.
\tag{30.7.51}
$$

 The norm bounds will depend only on $m,\delta$. We also arrange that $D_i$ continues in $v$ through the whole unit circle with some bound uniform over its other variables for this particular label. For exact disk labels take the inverse from [Proposition 30.7.5(iv)](#part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels) and $D_i=0$.

Use $V,\lambda,\Theta$ of [Proposition 30.7.5(v)](#part-uniform-graph-differences-with-one-critical-injectivity-and-transport-of-cutoffs) for the good label. Take smooth cutoffs $\chi_1,\chi_2$ in the image disk, smooth functions of $\Theta$. The first is zero for $\Theta\le b/8$ and one for $\Theta\ge b/4$, the second zero for $\Theta\le b/2$ and one for $\Theta\ge3b/4$, with values in $[0,1]$. Their gradient densities are admissible uniformly and compactly supported. Let $K_1,K_2$ be the corresponding Jones kernels. Distinct ranges of $\Theta$ with gaps at least $b/12$ are separated in $\rho$ by a fixed $\eta_0>0$, by integrating the pointwise gradient bound on short segments as in [Lemma 19.1.3(ii)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). In particular there are uniform small pseudohyperbolic neighborhoods available within the larger level sets in what follows.

First suppose $t$ has values in the open disk. On $t^{-1}(V)$ choose a common bounded holomorphic inverse

$$
F(\lambda(t(y)),y)\,Y(y)=1
$$

 by the disk theorem on each component, using [Proposition 30.7.5(v)](#part-uniform-graph-differences-with-one-critical-injectivity-and-transport-of-cutoffs). For $s$ on the support of $\bar\partial\chi_1$, $Y$ is defined on a tube $\rho(t(y),s)<\eta$ with fixed $\eta>0$, since there $\Theta(s)\ge b/8$. Choose $Y_s$ by [(30.7.42)](#equation-uniform-graph-differences-with-one-critical-factor-disk-estimates), including measurability. Put

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-2"></a>

$$
R(s,z,a)=\frac{z-a}{s-a}\frac{1-|s|^2}{1-\bar s z},
             \qquad |R(s,z,a)|\le\frac4{\rho(s,a)}
\tag{30.7.52}
$$

 for $s\in\mathbb D,\ z,a\in\overline{\mathbb D},\ s\ne a$. The bound follows by $|z-a|\le|z-s|+|s-a|$, $|z-s|\le|1-\bar s z|$ and $|1-\bar s a|\ge1-|s|$. The value is one at $z=s$ and zero at $z=a$.

On $W=\{v:\Theta(v)>b/3\}$ define

$$
Z(y,v)=\chi_1(t(y))Y(y)
     -\int K_1(t(y),s)\,\partial_{\bar s}\chi_1(s)
                      R(s,t(y),v)Y_s(y)\,dA(s).
$$

 Use zero extension of the cutoff product. This is uniformly bounded by separation and [Proposition 30.7.5(ii)](#part-uniform-graph-differences-with-one-critical-disk-estimates). It is holomorphic in $v$, and also in $y$ since the integral has precisely the derivative of the cutoff product by [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices), $R(s,s,v)=1$ and $Y_s(y)=Y(y)$ when $t(y)=s$ in the transition. Thus it is jointly holomorphic. For $t(y)\in W$ the integral vanishes upon taking $v=t(y)$, so $Z(y,t(y))=Y(y)$. Consequently

$$
\Xi(y,v)=F(\lambda(v),y)Z(y,v)-1,\qquad v\in W,
$$

 vanishes at $v=t(y)$ whenever defined there. If $t$ is a unimodular constant, instead take $Z=0,\ \Xi=-1$ on $W$, with the same vacuous vanishing condition.

For $s$ on the support of $\bar\partial\chi_2$,

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-3"></a>

$$
|\Xi(y,s)|\le c_{m,\delta}\rho(s,t(y)).
\tag{30.7.53}
$$

 Indeed a uniform disk around $s$ in the pseudohyperbolic metric lies in $W$. If $t(y)$ is in its concentric half disk, apply Schwarz's lemma in that disk in the variable $v$ using the zero at $t(y)$. Otherwise boundedness suffices, including for the unimodular constant. The quotient $\Xi(y,s)/(s-t(y))$ extends holomorphically in $y$ at coincidence by taking the divided difference of $\Xi(y,v)$ in $v$ between $s$ and $t(y)$. Use the derivative in $v$ at coincidence, including for constant $t=s$. It stays bounded by $c_{m,\delta}/|1-\bar s t(y)|$, by [(30.7.53)](#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-3) or the Cauchy estimate in the uniform disk.

On $\theta_i(x)>b$ put $G_i(x,y)=Z(y,B(x))$, and for all $v\in\mathbb D$ set

<a id="equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-4"></a>

$$
\begin{aligned}
 D_i(x,y,v)={}&\chi_2(v)\Xi(y,v)\\
   &-\int K_2(v,s)\,\partial_{\bar s}\chi_2(s)\,
        R(s,v,B(x))R(s,v,t(y))\Xi(y,s)\,dA(s).
 \end{aligned}
\tag{30.7.54}
$$

 Use zero extension again and the divided difference just specified in the second factor times $\Xi$. This choice is Borel and holomorphic in $x,y$ for fixed $s,v$. The first factor is uniformly bounded by the gap $\Theta(B(x))>b$ from the transition. The second times $\Xi$ is uniformly bounded by [(30.7.52)](#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-2)–[(30.7.53)](#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-3), also at coincidence by the divided difference bound. Thus [(30.7.54)](#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-4) is bounded. The integral cancels the cutoff derivative in $v$ since both factors are one at $v=s$ except possibly at the single point $s=t(y)$ for fixed $y$. This proves holomorphy, using also [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices). The integral vanishes at $v=B(x)$ and at $v=t(y)$, directly from the two numerators, with the value at any isolated pole of the integration kernel immaterial. This proves [(30.7.51)](#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the). Near the unit circle $\chi_2=0$, and the compact support property of $K_2$'s density from [Proposition 30.7.5(ii)](#part-uniform-graph-differences-with-one-critical-disk-estimates) gives the asserted continuation of [(30.7.54)](#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-4). The rational factors introduce no new poles in a sufficiently small collar, with bounds there uniform in $x,y$ for this label by the separations, the divided difference estimate and compactness of the integration support. This also justifies evaluation for $|t|=1$ constant.

<a id="part-uniform-graph-differences-with-one-critical-global-correction-and-algebra-approximation"></a>

#### (vii) Global correction and algebra approximation

Take

$$
G_0=f\sum_i\omega_i G_i,\qquad D_0=f\sum_i\omega_i D_i .
$$

 These are uniformly bounded and satisfy $FG_0=f+D_0(x,y,B(x))$, $D_0(x,y,t(y))=0$. Their $\partial_{\bar x}$ derivatives $u,d_0$ are bounded by an admissible density $\sigma(x)$ at cost $c_{m,\delta}p^{-2}$ by [(30.7.48)](#equation-uniform-graph-differences-with-one-critical-factor-a-partition-with-individually-controlled-labels), since $|f|\le L^p$. They are holomorphic in the other variables, and at $x=a$ satisfy

$$
F(a,y)u(a,y)=d_0(a,y,B(a)),\qquad d_0(a,y,t(y))=0.
$$

 Choose the measurable inverse $V(a,y)$ of $F(a,y)$ from [Proposition 30.7.5(ii)](#part-uniform-graph-differences-with-one-critical-disk-estimates). Suppressing the common variable $y$, define data depending holomorphically on the output point by

<a id="equation-uniform-graph-differences-with-one-critical-factor-global-correction-and-algebra-approximation"></a>

$$
\begin{aligned}
 \widetilde u(a,x)&=V(a)d_0(a,B(x))+
          (F(x)V(a))u(a)-V(a)(F(x)u(a)),\\
 \widetilde d(a,x,v)&=(F(x)V(a))d_0(a,v).
 \end{aligned}
\tag{30.7.55}
$$

 They match $u,d_0$ at $x=a$, are bounded by $c_{m,\delta}\sigma(a)$, and satisfy identically

$$
F(x)\widetilde u(a,x)=\widetilde d(a,x,B(x)),\qquad
                        \widetilde d(a,x,t(y))=0.
$$

 Subtract from $G_0,D_0$ the integrals of these respective data against $K_\sigma(x,a)dA(a)$. The outputs $G,D$ are bounded holomorphic by [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices), with norms at most $c_{m,\delta}p^{-2}$, satisfying

$$
f=FG+D(x,y,t(y))-D(x,y,B(x)).
$$

 For a fixed instance $D$ retains a bounded continuation in its last variable through the circle, uniformly in $x,y$. Indeed there are only finitely many labels, the data $d_0$ on a common collar have a bound by an instance-dependent constant times the same $\sigma$ (take a multiple of $L^p\sum_i|\nabla\omega_i|$), and the completing kernel in $x$ is independent of that variable.

Dilate $G,D$ simultaneously in all variables by $r\uparrow1$. The error in the displayed identity with undilated $f,F,t,B$ tends to zero uniformly. For the two compositions compare $r t(y)$ with $t(ry)$ and $r B(x)$ with $B(rx)$, using uniform continuity of the disk data and the uniform last-variable derivative bound on the closed disk for this instance. All first two arguments inside the dilated functions stay at $rx,ry$ in these comparisons. Approximate the dilated $D$ uniformly by a polynomial in the last variable with algebra coefficients. Choose the dilation and approximation sufficiently close so the remaining algebra error can be corrected by adding to the column the error times an individual algebra inverse of $F$, at cost at most one. Such an inverse exists since the maximal ideal space of the bidisk algebra is the closed bidisk and the parent has a closed gap. This proves [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) with the stated order of choices.

<a id="part-uniform-graph-differences-with-one-critical-consequences-and-limits"></a>

#### (viii) Consequences and limits

**Angular terms.** With $f=C$ the representation is $C=FG+D$, and one has a finite exact decomposition over positive dyadic $k$,

<a id="equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits"></a>

$$
D=\sum_k D_k,\qquad D_k\in (B-t)A\cap B^{r_k}A,\qquad
 |D_k|\le c_{m,\delta}\min(ka,(ka)^{-1})
                  \quad\text{on the torus},
\tag{30.7.56}
$$

 where $r_1=0,\ r_k=k$ otherwise, $a=|1-t/B|$, and the bound means zero at zero. Use [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay)–[(9.6.22)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2) on the polynomial $H$ in the third variable with $x,y$ as parameters, take the appropriate sign, and substitute $v=B(x)$. The index zero becomes one using $a\le2$. Each term before substitution is a polynomial in $v,t$ after clearing its negative powers and vanishes identically on $v=t$, giving literal divisibility. This also works for a larger power of $C$ by multiplication.

**Eliminating the matrix costs in ordered lifts.** The following deductions use the cited proofs without strengthening their scalar comparison steps.

- In [(30.7.16)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement)–[(30.7.17)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement-2) replace the factor $K$ throughout the column estimates by one. Indeed apply [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement),[(30.7.56)](#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits) multiplied by $C^{M-1}$ in [Proposition 30.7.3(iii)](#part-growing-unions-of-graphs-on-arbitrary-an-exact-lift-of-the-differences) to each $t_i$. The individual bounds for $X_i$ and $D_{ik}$ there now have a common constant depending only on $m,\delta$. Neither $G$ nor $D_k$ has any dependence on the angular indices used in the ordered cuts other than $k$ in $D_k$. Thus [(30.7.20)](#equation-growing-unions-of-graphs-on-arbitrary-finite-an-exact-lift-of-the-differences) costs $c\Lambda$ and the propagated term of [(30.7.23)](#equation-growing-unions-of-graphs-on-arbitrary-finite-the-terminal-comparison) costs $c_{h_*,T_0}[\log(2b_x)]^\beta$. The common critical power, its final scalar transfer and all residual comparisons are unchanged. In particular the budget in [(30.7.16)](#equation-growing-unions-of-graphs-on-arbitrary-finite-statement) is $c_{\epsilon,\gamma}[\log(2bd)]^\gamma$ for **every** finite cover.

- In [(30.7.60)](#equation-different-covers-parameter-disks-and-high-root-statement-2) the same replacement works. Use [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) for $F(x,A_j(\tau))$, the single cover $B_j(x^{a_j})$ and $t_j(\tau)$. The critical factor is exactly $x^{a_j-1}C_j(x^{a_j})$ up to phase. Multiply by the same $L_j$ in [Proposition 30.7.6(ii)](#part-different-covers-parameter-disks-and-high-a-common-target-on-all-sheets) and compose the last variable of our $H$ with $B_j$. This gives [(30.7.61)](#equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets) for every root $\lambda$ with one common choice at each $j$, at constant cost. The composed function is still in the tridisk algebra, so the common polynomial approximation and grouping in [(30.7.62)](#equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets-2) apply. No independent selections on roots are introduced. Hence the term from [(30.7.64)](#equation-different-covers-parameter-disks-and-high-root-ordered-lifts-with-this-target) is $c\Lambda$, with no changes to the descent or terminal comparison.

In these references $p$ counts orientations, separately from the exponent of [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement). Both improvements keep the precise residual and divisibility statements and use the same exponents as in the original estimates.

**Scalar targets of size one.** Put

$$
D_*=\sup_{x\in\mathbb D}
                    \sum_{b:C(b)=0}(1-\rho(x,b)^2),
$$

 with multiplicities. For $\|f\|_\infty\le1$ one has [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) with cost

<a id="equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits-2"></a>

$$
c_{m,\delta}(1+D_*)^2 .
\tag{30.7.57}
$$

 Indeed use $p=1/(1+D_*)$. By [(30.6.33)](#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform), $L^p$ is bounded below by an absolute constant. Rescale $f$ and apply [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement). Thus bounded packing of critical **points** alone suffices here regardless of critical **values**. The same conclusion follows with $1+\log(1/\inf L)$ in place of $1+D_*$ by choosing its reciprocal for $p$.

**Commuting analytic right inverses.** Let $s=S_z=S_w\ge1$, $\gamma>1-(2/\pi)\arcsin(1/s)$. For $W(y)=S_B(t(y))$ from [§30.3](#section-uniform-matrix-inverses-on-branched-covers), the row $F(W(y),y)$ admits an analytic operator right inverse with blocks commuting with $W(y)$ and norm at most

<a id="equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits-3"></a>

$$
c_{m,\delta,\gamma}\min\{(1+D_*)^2,[\log(2d)]^\gamma\}.
\tag{30.7.58}
$$

 For $s<1$ take a uniform scalar inverse. In the algebra case, evaluate [(30.7.57)](#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits-2) for $f=1$ at $x=W(y)$. Alternatively use [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with $P=1,\ Q=C$, slack one. It gives $1=F X+C Y$, with $\|Y\|\le s+1,\ \|X\|\le c_{m,\delta,\gamma}[\log(2d)]^\gamma$ since $\deg C=d-1$, taking $X=0$ when $C$ is constant. Insert [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) for $C$ and evaluate the column $X+YG$. In both constructions $B(W)=tI$ kills the difference, and complete contractivity bounds the column in operator norm. Commutation holds because every block uses the scalar functional calculus of $W$. This construction uses the parent row throughout. It gives no universal left-module conversion of an arbitrary noncommuting solution as tested in [Proposition 30.6.4](#proposition-optimal-averaging-into-the-model-commutant).

As in [Proposition 30.6.2(i)](#part-logarithmic-matrix-inverses-on-all-finite-result), allow a bounded holomorphic parent with the open-bidisk bounds and a holomorphic map $t:\mathbb D\to\mathbb D$. Apply the algebra estimates to $F(r x,r y)$ and $t(ry)$. Take normal limits of the bounded operator columns for this fixed finite $d,m$. On compact $y$-sets the spectra of $S_B(t(ry))$ stay in a compact subdisk for $r$ close to one, by the spectral identity and the properness of $B$. Thus the rows converge there by the matrix Cauchy integral on a larger circle inside the disk, using locally uniform convergence of the symbols and continuity of the resolvent. The inverse equations and commutations pass to the limit. Here the exponent improvement over [(30.6.8)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result) for small enough $\gamma<1$ uses the fixed class $m,\delta$, without asserting uniformity as $m$ grows.

**Remaining gap.** For $B=x^d,\ t=0$, [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) with $f=C$ controls division of $x^{d-1}$ modulo $x^d$. It does not remove $x^{d-1}$ from that equation. In [(30.7.57)](#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits-2) the packing parameter is $d-1$, and the unrestricted estimate at $f=1$ from the scalar transfer still grows with $d$. Uniform scalar graph division for $f=1$ even on this sequence would give the full inverse bound by normal limits as $d\to\infty$ and radial correction. No such conclusion, nor exclusion of equality at $s=1$, has been established here.

One can ask whether [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) holds with uniform budget for a scalar $f$ of modulus at most one satisfying the weighted bound only where $h$ is small. The proof above uses it also on good-to-good transitions in [(30.7.46)](#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-4). Those terms require a new estimate or a different way of gluing, even if one keeps the bound on every bad box.

<a id="proposition-different-covers-parameter-disks-and-high-root-orders"></a>

### Proposition 30.7.6. Different covers, parameter disks and high root orders

The angular variables can be the roots over the **outer** Blaschke maps. This keeps the count independent of the inner power orders. A single common product of critical factors suffices even though every equation can have a different cover. It can itself be transferred by constant root graphs. We use [Proposition 9.7.2(ii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[Proposition 9.7.2(viii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-arbitrary-root-orders-and-an-initial-delay), [Proposition 9.7.4(ii)](curves-graphs-and-singular-inner-functions.md#part-ordered-estimates-on-unordered-sheets-and-the-two-types-of-sheet-data)–[Proposition 9.7.4(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-estimates-on-unordered-sheets-and-terminal-representatives), the matrix evaluation [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation) and the exact summation of [Proposition 30.7.3(iii)](#part-growing-unions-of-graphs-on-arbitrary-an-exact-lift-of-the-differences).

<a id="part-different-covers-parameter-disks-and-high-statement"></a>

#### (i) Statement

Use the bidisk algebra, Euclidean norms, fixed $m,\delta$ and $\delta\le |F|\le1$ on the closed bidisk. Choose $p=1$ or $2$ axes $x$, with $y$ the opposite coordinate in each orientation. On each take finitely many labels $j$, at least one. Take finite Blaschke products $B_{xj},A_{xj}$ of positive degrees $d_{xj},e_{xj}$, disk algebra contractions $t_{xj}(\tau)$, integers $a_{xj}\ge1,\ h_x,\ell_x\ge0$. Define

$$
\begin{aligned}
    P&=\prod_x x^{h_x},\qquad
    J=\prod_x\left[x^{\ell_x}\prod_j\prod_{A_{xj}(\tau)=y}
                   (B_{xj}(x^{a_{xj}})-t_{xj}(\tau))\right],\\
    b&=\sum_{x,j}d_{xj}e_{xj},\qquad
    T=\max_x\frac{\ell_x+\max_j a_{xj}}{1+h_x}.
 \end{aligned}
$$

 Use multiplicity throughout. Take $K\ge1$ bounding the analytic operator right inverses of [Proposition 30.6.3(i)](#part-additive-scalar-division-on-finite-blaschke-statement) with parent $F$ at $y=A_{xj}(\tau)$, cover $x\mapsto B_{xj}(x^{a_{xj}})$, parameter $t_{xj}(\tau)$. Thus

<a id="equation-different-covers-parameter-disks-and-high-root-statement"></a>

$$
K\le C_\delta\log(2+\max_{x,j}d_{xj})
\tag{30.7.59}
$$

 is available, by [(30.6.9)](#equation-logarithmic-matrix-inverses-on-all-finite-blaschke-result-2). Indeed the critical values are among those of $B_{xj}$ and the single value $B_{xj}(0)$, independent of the power order. Use the unitary case of [Proposition 30.6.3](#proposition-additive-scalar-division-on-finite-blaschke-covers) for unimodular constants.

With $s\ge1,\ \gamma>1-(2/\pi)\arcsin(1/s),\ \epsilon>0$ and $B_p^*$ as in [Proposition 30.7.3(i)](#part-growing-unions-of-graphs-on-arbitrary-statement),

<a id="equation-different-covers-parameter-disks-and-high-root-statement-2"></a>

$$
\boxed{\begin{gathered}
P(1-Q)=F G,\qquad Q\in JA,\qquad \|Q\|_\infty\le B_p^*+\epsilon, \\
\|G\|_\infty\le C_{\epsilon,\gamma} \left(K[\log(2b)]^\gamma+[1+\log(1+T)]^\gamma\right).
\end{gathered}}
\tag{30.7.60}
$$

 Here $A$ without indices denotes the bidisk algebra, both $Q,G$ are in it, and constants also depend on $m,\delta$. Thus $B_1^*=s$, $B_2^*=1$ for $s=1$, and $B_2^*=s^2/\sqrt{1+t_0^2}$ for $s>1$ with $t_0$ from [Theorem 8.7.2(i)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-statements). For $s<1$ one can take $Q=0$. No bound is imposed on $Q/J$.

<a id="part-different-covers-parameter-disks-and-high-a-common-target-on-all-sheets"></a>

#### (ii) A common target on all sheets

Suppress the axis index. Set $D$ to be the least dyadic integer at least $\max(2,h_x,\ell_x,\max_j a_j)$, and $c_j=D/D_j$, where $D_j$ is the least dyadic integer at least $a_j$. Write $C_j$ for the Blaschke product of interior critical points of $B_j$ with multiplicity. Put

$$
C_*=\prod_j C_j(x^{a_j}),\qquad Z=x^{2D}C_* .
$$

 One factor per label suffices regardless of $e_j$. The inner derivative factor of $B_j(x^{a_j})$ is $x^{a_j-1} C_j(x^{a_j})$ with phases chosen consistently. Apply [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation) on the parameter disk, multiplying by

$$
L_j=x^{2D-a_j+1}\prod_{j'\ne j} C_{j'}(x^{a_{j'}}).
$$

 For each $\tau$ over $y$ and each root $\lambda$ of $B_j(\lambda)=t_j(\tau)$, use the label $i=(j,\tau,\lambda)$ and write $c_i=c_j,\ a_i=a_j$. We get

<a id="equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets"></a>

$$
Z=F U_i+D_i,\qquad
  D_i=L_j\,[H_j(\tau,x,\lambda)-H_j(\tau,x,x^{a_j})],
       \qquad \|U_i\|,\|H_j\|\le2K .
\tag{30.7.61}
$$

 Here $H_j$ is the algebra function of [(30.6.16)](#equation-additive-scalar-division-on-finite-blaschke-covers-matrix-evaluation) composed in the last variable with $B_j$, and $U_i$ is independent of the chosen root at the given $\tau$. All data use a common solution for each label $j$. No independent inverses on branches are assumed.

Use $v_i=\lambda/x^{a_i}$, $d_i'=c_i|1-v_i|$ on the torus. By the grouped decomposition of [Proposition 9.7.2(viii)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-arbitrary-root-orders-and-an-initial-delay), each $D_i$ admits finite uniform approximations $\sum_k D_{ik}$ at arbitrary accuracy with positive dyadic indices, where

<a id="equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets-2"></a>

$$
r_k=Dk/2,\qquad x^{r_k}\mid D_{ik},\qquad
     \sum_k |D_{ik}|\le C K,\qquad |D_{ik}|\le C K k d_i'.
\tag{30.7.62}
$$

 Indeed approximate $H_j$ by a common Fejér polynomial in the last variable and apply [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) there with $\lambda$ free. Use scales through $c_j$ at $k=1$, and scale $c_j k$ at $k>1$. The first group has at least $2D-a_j+1$ powers from $L_j$, the others at least $a_j c_j k\ge r_k$. Geometric summation gives [(30.7.62)](#equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets-2). After the powers are cleared the expressions are polynomials in $\lambda$ with algebra coefficients in $(\tau,x)$.

Symmetric expressions in the roots at fixed $(j,\tau)$ descend without choosing holomorphic branches. Write $B_j=N_j/M_j$ in product form. The leading coefficient $l_j(\tau)$ of $N_j-t_j(\tau)M_j$ is invertible in the disk algebra since the degree-$d_j$ coefficient of $N_j$ is unimodular and that of $M_j$ has modulus strictly smaller than one. Thus

<a id="equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets-3"></a>

$$
\prod_\lambda(x^{a_j}-\lambda)
       =(B_j(x^{a_j})-t_j(\tau))M_j(x^{a_j})/l_j(\tau) .
\tag{30.7.63}
$$

 Every symmetric polynomial in the roots has algebra coefficients by the elementary symmetric polynomial theorem. Subsequent sums invariant in $\tau$ descend by removability for the finite map $A_j$ as in [Proposition 9.7.4(ii)](curves-graphs-and-singular-inner-functions.md#part-ordered-estimates-on-unordered-sheets-and-the-two-types-of-sheet-data). They are analytic off finitely many exceptional $y$, bounded there, and extend continuously also for $|x|=1$ by the Cauchy integral on small surrounding circles. Boundary values of $y$ are regular for $A_j$. This includes permanent root collisions.

<a id="part-different-covers-parameter-disks-and-high-ordered-lifts-with-this-target"></a>

#### (iii) Ordered lifts with this target

Use [Proposition 9.7.4(iii)](curves-graphs-and-singular-inner-functions.md#part-ordered-estimates-on-unordered-sheets-and-scaled-count-and-the-prefactor-in-the-recursion) with $v_i,d_i'$ above, smoothing integer $P_0$, $K_0=2P_0+4$ and original parent power masks

$$
q_n\in x^{DK_0 n}A,\quad x^{r_n}(1-q_n)=F G_n,\quad
    \|q_n\|\le s+\xi,\quad \|G_n\|\le C,\quad q_n=0
                            \ \text{eventually}.
$$

 With its angular polynomials $c_{h,n}$ put $p_h=\sum_n c_{h,n}q_n$. A lift at cost $V_0$ and error $e_0$ means an expression $F V+E$ with $\|V\|\le V_0,\|E\|\le e_0$ in the algebra. The strict product $p_h(1-p_H)$, $0<h<H\le\infty$, has a lift at cost $C$ and error $C\sqrt{h/H}$ by [Proposition 9.7.4](curves-graphs-and-singular-inner-functions.md#proposition-ordered-estimates-on-unordered-sheets-and-root-graphs). Multiply by $Z$. Moreover

<a id="equation-different-covers-parameter-disks-and-high-root-ordered-lifts-with-this-target"></a>

$$
Z(p_H-p_h)=F V,\quad \|V\|\le C K \Lambda,\qquad
   \Lambda=\begin{cases}
   1+\log(H/h)& H<\infty,\\
   1+\log^+(b/h)& H=\infty .
   \end{cases}
\tag{30.7.64}
$$

 Use [(9.7.31)](curves-graphs-and-singular-inner-functions.md#equation-ordered-estimates-on-unordered-sheets-and-root-scaled-count-and-the-prefactor-in) and the decomposition of the difference into $(q_n-q_{2n})T_n$ and $q_n\Delta W_{i,n}$ in [Proposition 30.7.3(iii)](#part-growing-unions-of-graphs-on-arbitrary-an-exact-lift-of-the-differences). Thus

$$
\sum_n |T_n|+\sum_{i,n}\big(|\Delta W_{i,n}|+n d_i' |W_{i,n}|\big)
                          \le C\Lambda .
$$

 The first sum lifts after multiplication by $Z$ by the identity $q_n-q_l=q_n(1-q_l)-q_l(1-q_n)$ for $l=2n$. Substitute [(30.7.61)](#equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets) in the other sum. The $U_i$ term costs $C K\Lambda$. For terms using [(30.7.62)](#equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets-2) use

$$
\sum_n q_n\Delta W_{i,n}
    =\sum_{n<k}(q_n-q_k)\Delta W_{i,n}
       +\sum_{n\ge k}(q_n-q_{2n})W_{i,n}.
$$

 For $n<k$, $D_{ik}$ supplies $r_k$ or $r_n$ in the difference identity and the masks supply angular degree $DP_0 n$. For $n\ge k$ the mask delays suffice since $DK_0 n\ge DP_0 n+r_{2n}$. The summed costs are bounded by

$$
C\sum_{i,n}|\Delta W_{i,n}|\sum_k|D_{ik}|,\qquad
  C\sum_{i,n}|W_{i,n}|\sum_{k\le n}|D_{ik}|,
$$

 each at most $C K\Lambda$. The cleared sums descend by [Proposition 30.7.6(ii)](#part-different-covers-parameter-disks-and-high-a-common-target-on-all-sheets) since the weights permute with the labels. Absorb the arbitrary approximation error at cost one with an individual inverse. This proves [(30.7.64)](#equation-different-covers-parameter-disks-and-high-root-ordered-lifts-with-this-target).

Use [Proposition 9.7.2(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) on the analytic $p_h$, multiplying its identities throughout by $Z$ just once. Take the thresholds of [Proposition 30.7.3(v)](#part-growing-unions-of-graphs-on-arbitrary-the-terminal-comparison) with the present $b$, fixed small $h_*$ and $T_1=T_0(2+\log b)^4$. Choose $\gamma_0<\sigma<\beta<\min(1,\gamma)$, $\gamma_0=1-(2/\pi)\arcsin(1/s)$, with the radii in [Proposition 9.7.2(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) sufficiently close to $s$. The $l=1+\lceil\log_{T_1}(b/h_*)\rceil$ intervals give cost $C K l^\sigma(1+\log T_1)\le C_{h_*,T_0} K[\log(2b)]^\beta$ and error $C l^\sigma/\sqrt{T_1}$. Add $Z(1-p_\infty)$ using $Z G_1/x^{r_1}$. The error has no dependence on $K$.

<a id="part-different-covers-parameter-disks-and-high-terminal-comparison-and-transfer"></a>

#### (iv) Terminal comparison and transfer

The terminal masks are precisely those of [Proposition 9.7.4(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-estimates-on-unordered-sheets-and-terminal-representatives). In each orientation, with $K_*=O(P_0+b\log(20b))$ sufficiently large, form

$$
Q_x=\sum_n q^*_{x,n} c_{h_*,n}\prod_i L_{c_i n}(v_i),\qquad
 q^*_{x,n}\in x^{D K_* n+\ell_x} A,\quad
 x^{r_n}(1-q^*_{x,n})=F G^*_{x,n}
$$

 using eventually zero masks. The angular degree costs at most $D(K_*-1)n$ negative powers of $x$. Each factor $1-v_i$ from $L_{c_i n}$ is literal. On removing these factors one recovers enough powers to clear $\prod_i x^{a_i}$ since $a_i\le D/c_i$, using the weighted degree of [Proposition 9.7.4](curves-graphs-and-singular-inner-functions.md#proposition-ordered-estimates-on-unordered-sheets-and-root-graphs). The remaining coefficients are symmetric in the $\lambda$'s and invariant in the $\tau$'s. Thus [(30.7.63)](#equation-different-covers-parameter-disks-and-high-root-a-common-target-on-all-sheets-3) gives the required divisor, including $\ell_x$. The sum of absolute angular weights is at most $1+\xi+C\sqrt{h_*}$. The replacement of $p_{h_*}$ by $Q_x$ after multiplying by $Z$ has cost $C[\log(2b)]^\beta$ and error $C\sqrt{h_*}$ by [(9.7.32)](curves-graphs-and-singular-inner-functions.md#equation-ordered-estimates-on-unordered-sheets-and-root-terminal-representatives), specifically the comparison using $q_n G^*_{x,n}-q^*_{x,n}G_n$ and the estimate for inserting the $L$'s.

Write $Z_*=\prod_x Z_x$ restoring the axis subscripts. Combine orientations by telescoping $1-Q_z Q_w$, and replace every pair of masks by a joint mask as in [Proposition 9.7.4(iv)](curves-graphs-and-singular-inner-functions.md#part-ordered-estimates-on-unordered-sheets-and-terminal-representatives). This costs $C[\log(2b)]^\beta$ since each delay ratio is at most $2K_*+2$; each product of angular weights is cleared with the spare $D n$ powers on its own axis. Multiply this comparison throughout by $Z_*$. Hence for either number of axes

<a id="equation-different-covers-parameter-disks-and-high-root-terminal-comparison-and-transfer"></a>

$$
\begin{gathered}
Z_*(1-Q_0)=F V+E,\qquad Q_0\in JA,\quad \|Q_0\|\le (B_p^*+\xi)(1+\xi+C\sqrt{h_*})^p, \\
\|V\|\le C_{h_*,T_0} K[\log(2b)]^\beta,\quad \|E\|\le C(\sqrt{h_*}+l^\sigma/\sqrt{T_1}) .
\end{gathered}
\tag{30.7.65}
$$

It remains to transfer $P$ to $Z_*$. Apply [(9.7.20)](curves-graphs-and-singular-inner-functions.md#equation-ordered-cuts-by-effective-graph-count-arbitrary-root-orders-and-an-initial) with preceding powers $h_x$, added powers $2D_x$, and the constant root graphs $x^{a_{xj}}=\omega$ for all zeros $\omega$ of $C_{xj}$, counted with multiplicity. Insert a single zero graph of order one on any axis without such graphs. There are at most $b+p$ graphs and the ratio is at most $C(1+T)$. Their product times the added powers is divisible by $Z_*$ by invertibility of the denominators. This gives

$$
P=F X+Z_* H,\qquad \|H\|\le C,\quad
       \|X\|\le C\big([\log(2b)]^\beta+[1+\log(1+T)]^\beta\big).
$$

 The norm assertion uses $|Z_*|=1$ on the torus. In particular it is independent of $K$ and of the total degrees of the composed critical products. Use also $P=F Y+P^2 L$ with uniformly bounded coefficients by [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes), omitting zero exponents. Then with $V'=X(1-Q_0)+H V,\ E'=H E$ we have

$$
P(1-L E')= F\,[Y(1-Q_0)+P L V']+P Q_0 .
$$

 Choose $\xi$ with strict slack for the coefficient and recursion, then $h_*$ sufficiently small and $T_0$ sufficiently large using the fixed bounds for $H,L$. Divide by $1-L E'$ to obtain [(30.7.60)](#equation-different-covers-parameter-disks-and-high-root-statement-2). The transfer uses only constant graphs from the earlier result, and no cancellation of $P$.

**Checks and scope.** Take $B_j$ of bounded degrees, fixed total parameter degree and $a_j$ growing proportionally to $1+h_x$. Then [(30.7.60)](#equation-different-covers-parameter-disks-and-high-root-statement-2) has uniform budget, including for unrelated outer maps and arbitrary coincidences, in both orientations. For $B_j$ the identity this recovers the root and disk-parameter case. For $a_j=1$, the full sum of outer degrees weighted by parameter degrees enters $b$. [Proposition 30.7.3](#proposition-growing-unions-of-graphs-on-arbitrary-finite-blaschke-covers) can be better when a large single cover is shared. A lone graph $x^N=0$ at $h_x=0$ still costs a positive power of $\log(2N)$. The unrestricted theorem remains unresolved. A further test is to eliminate the multiplier $K$ from the ordered lifts by solving uniformly for high powers of the critical factor on the graph.

<a id="theorem-one-regular-side-at-each-blaschke-level"></a>

### Theorem 30.7.7. One regular side at each Blaschke level

For two unrelated finite Blaschke products, a bound on critical-point packing on **one side of each common level** suffices for degree-independent scalar graph division with target one. The choice of side can vary arbitrarily with the level. We use [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) for vector targets, and a separate gluing principle preserving a bound on the residual relative to pseudohyperbolic distance. No analytic selection of the regular side is assumed. [Theorem 30.7.7(vi)](#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing)–[Theorem 30.7.7(vii)](#part-one-regular-side-at-each-blaschke-a-test-beyond-the-exact-evaluation-criterion) relax the packing criterion and treat an example with both evaluation lengths vanishing on a common fiber. [Theorem 30.7.7(viii)](#part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition) retains the full angular decomposition for both example families and more generally under a one-sided packing condition on images.

<a id="part-one-regular-side-at-each-blaschke-statement"></a>

#### (i) Statement

Use $A=A(\mathbb D^2)$, fixed $m,\delta$, $\delta\le|F|\le1$ on the closed bidisk for $F\in A^{1\times m}$, Euclidean norms and uniform function norms. Let $B(x),T(y)$ be nonconstant finite Blaschke products of arbitrary degrees. Write $\rho$ for pseudohyperbolic distance. For either product $P$ use the critical factor $C_P$, evaluation row $E_P$ and $L_P=|E_P|^2$ of [(30.6.1)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2), so $0<L_P\le1$ on the closed disk and $L_P=1$ on the circle. Put

$$
D_P(a)=\sum_{b:P'(b)=0}(1-\rho(a,b)^2),\qquad
   R_P(v)=\max_{P(a)=v} D_P(a)\qquad(v\in\mathbb D),
$$

 counting critical points with multiplicity.

**Assertion.** Suppose, for a fixed $D_0<\infty$, that

<a id="equation-one-regular-side-at-each-blaschke-level-statement"></a>

$$
\sup_{v\in\mathbb D}\min\{R_B(v),R_T(v)\}
                              \le D_0.
\tag{30.7.66}
$$

 Then there exist $G\in A^m,\ H\in A$ satisfying

<a id="equation-one-regular-side-at-each-blaschke-level-statement-2"></a>

$$
\boxed{\begin{aligned}
                1-FG&=(B(x)-T(y))H,\\
      \|G\|_\infty+\sup_{x,y\in\mathbb D}
                     |1-\overline{B(x)}T(y)|\,|H(x,y)|
                       &\le K(m,\delta,D_0).
   \end{aligned}}
\tag{30.7.67}
$$

 In particular $|1-FG|\le K\rho(B(x),T(y))$ throughout the open bidisk. No degree-independent bound on $\|H\|_\infty$ is claimed. The same estimates with bounded holomorphic $G$ and holomorphic $H$ on the open bidisk follow for open-bidisk parents by applying the result to radial dilations. For fixed $B,T$ the weight in [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) is bounded below on compact subsets, so normal limits pass both coefficients and the equation. The claim is independent of $S_z$.

By [(30.6.33)](#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform), boundedness in [(30.7.66)](#equation-one-regular-side-at-each-blaschke-level-statement) is equivalent for families, up to a change of constants, to a common $0<\lambda<1$ such that

<a id="equation-one-regular-side-at-each-blaschke-level-statement-3"></a>

$$
\max\{L_B(x),L_T(y)\}\ge\lambda
                      \quad\text{whenever } B(x)=T(y).
\tag{30.7.68}
$$

 Indeed $c e^{-D_P(a)/2}/(1+D_P(a))\le L_P(a)\le C/(1+D_P(a))$. At a fixed level failure of both one-sided bounds gives two witnesses at that same level. We prove [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) from [(30.7.68)](#equation-one-regular-side-at-each-blaschke-level-statement-3). The critical points on both sides can include points lying over precisely the same level.

<a id="part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube"></a>

#### (ii) From an exact level to a full tube

The following implication is uniform in a finite Blaschke product $P$ and $v\in\mathbb D$.

<a id="equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a"></a>

$$
L_P(a)\ge\lambda\ \text{at all } P(a)=v
 \quad\Longrightarrow\quad
    L_P(x)\ge\lambda/4\quad\text{if }\rho(P(x),v)<r_\lambda
\tag{30.7.69}
$$

 for some $r_\lambda>0$. The hypothesis concerns the entire fiber. A single root with large evaluation length would not give this implication.

Let $Q=\phi_v\circ P$, where $\phi_v(z)=(z-v)/(1-\bar v z)$, and write its zeros $a_i$ with multiplicities. For each $a_i$ center the disk at $a_i$ by an automorphism $\alpha$ taking zero there. For $\widetilde Q=Q\circ\alpha$, $L_{\widetilde Q}(0)=L_P(a_i)$ by the transformation formula of [Proposition 30.6.1(i)](#part-degree-free-division-for-the-inner-the-normalized-kernel-and-its-curvature) and [Proposition 30.6.4(viii)](#part-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform-left-module-conversion). There are numbers $0<r<1,\ \eta>0$ depending only on $\lambda$ such that

$$
\sup_{|z|\le r}|\widetilde Q(z)|\ge\eta .
$$

 Otherwise a sequence of such centered functions would tend locally uniformly to zero, and their hyperbolic derivatives $h$ would do the same by Cauchy's estimate. On any fixed smaller disk, [(30.6.2)](#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2) gives

$$
\Delta\log L_{\widetilde Q}
                    =4(1-h^2)/(1-|z|^2)^2.
$$

 For large indices this is at least half the Laplacian of $\log(1/(1-|z|^2))$. The circle mean inequality for the difference gives $0\ge\log\lambda+\tfrac12\log(1/(1-R^2))$ at the chosen radius $R<1$, which is impossible for $R$ sufficiently close to one.

At a point $z$ in that radius-$r$ disk with $|\widetilde Q(z)|\ge\eta$ the product formula gives

$$
\sum_j (1-\rho(a_i,a_j)^2)\le c_r
       \sum_j (1-\rho(\alpha(z),a_j)^2)
       \le 2c_r\log(1/\eta).
$$

 The comparison follows by centering at $a_i$ and using the formula for $1-\rho^2$. This holds at every zero, hence

<a id="equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a-2"></a>

$$
\sup_x\sum_j (1-\rho(x,a_j)^2)\le C_\lambda.
\tag{30.7.70}
$$

 For details the measure $\sum_j(1-|a_j|^2)\delta_{a_j}$ has a uniform Carleson bound. In a dyadic tent $S_J$ take maximal dyadic $I\subseteq J$ whose upper Whitney box of depths $[|I|/2,|I|]$ contains a zero. For such a zero $a_i$, $(1-|a_i|^2)/|1-\bar a_i z|^2\ge c/|I|$ on $S_I$. Thus the mass there is at most $C_\lambda|I|$. Use half-open angular intervals, with any assignment for zero at the origin. These tents cover all the mass in $S_J$, so sum over their disjoint bases. Pass to arbitrary arcs by comparable dyadic covers. Summing the kernel on doubled tents starting at depth $1-|x|$ gives [(30.7.70)](#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a-2).

If all $\rho(x,a_j)\ge u>0$, then $-\log |Q(x)|\le C_\lambda/(2u^2)$ by $-\log t\le(1-t^2)/(2u^2)$ for $t\ge u$. On the other hand $\|E_P(x)-E_P(a_j)\|\le2\rho(x,a_j)$ by Schwarz–Pick on scalar projections. Take $u=\sqrt\lambda/4$ and $r_\lambda=\exp(-C_\lambda/(2u^2))$, increasing $C_\lambda$ if necessary. This proves [(30.7.69)](#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a).

Under [(30.7.68)](#equation-one-regular-side-at-each-blaschke-level-statement-3), if $L_B(x)<\lambda/4$, every root of $T(y)=B(x)$ has $L_T(y)\ge\lambda$. Thus

<a id="equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a-3"></a>

$$
L_B(x)<\lambda/4,\quad L_T(y)<\lambda/4
                \quad\Longrightarrow\quad \rho(B(x),T(y))\ge r_\lambda .
\tag{30.7.71}
$$

 No regularity of the two sets of levels where the sides were chosen is needed.

<a id="part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations"></a>

#### (iii) A gluing lemma for graph equations

A disk partition here is a finite smooth nonnegative partition of unity on the closed disk, with overlap at most $N$ and gradient sum $\sigma$ satisfying, in ordinary area and normalized arc length,

$$
(1-|s|)\sigma(s)\le K_0,\qquad
                   \int_{S_I}\sigma\,dA\le K_0|I|
$$

 for all boundary arcs. Its derivatives are bounded for the individual instance, possibly with no uniform bound near the circle.

Use coordinates $x,y$, with $x$ the one to be glued. Allow $y$ in a relatively open subset $Y$ of the closed disk. Suppose on neighborhoods of the partition supports in $x$, times $Y$, we have continuous pairs $G_i,H_i$, holomorphic in the interior, satisfying

<a id="equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations"></a>

$$
1-FG_i=(B-T)H_i,\qquad
        |G_i|+|1-\bar B T|\,|H_i|\le M.
\tag{30.7.72}
$$

 On these domains require also an individual finite bound on $|H_i|$, which need not be uniform in the data or number of labels. Then there is a single such pair on $\overline{\mathbb D}\times Y$ at cost $C_{m,\delta,K_0}(1+M)$ in [(30.7.72)](#equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations). It retains an individual finite bound on the unweighted quotient. The statement is symmetric in the two axes, changing the sign of the quotient when interchanging them.

Write $\theta_i$ for the partition functions. First take $G_0=\sum\theta_i G_i,\ H_0=\sum\theta_i H_i$, with zero extension of the products. At $x=a$ in the open disk write

$$
u(a,y)=\sum_i\partial_{\bar a}\theta_i(a)G_i(a,y),\qquad
   w(a,y)=\sum_i\partial_{\bar a}\theta_i(a)H_i(a,y).
$$

 These give the $\bar\partial_x$ coefficients in the interior. Also

$$
F(a,y)u(a,y)=-(B(a)-T(y))w(a,y),
 \qquad |u|+|1-\overline{B(a)}T(y)|\,|w|\le M\sigma(a).
$$

 For each $a$ take a disk algebra inverse $V(a,y)$ of $F(a,y)$ in $y$ on the whole closed disk, uniformly bounded and Borel in $a,y$. The disk theorem and radial correction first give such inverses at each fixed $a$. Use a countable cover of small $a$-neighborhoods with frozen solutions divided by their pairings, selecting the first neighborhood.

Let $\kappa_c(z)=(1-|c|^2)/(1-\bar c z)$, $c=B(a)$. Set

<a id="equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations-2"></a>

$$
\begin{aligned}
 \widetilde w(a,x,y)&=\kappa_c(B(x))w(a,y),\\
 \widetilde u(a,x,y)&=-(B(x)-T(y))V(a,y)\widetilde w(a,x,y)\\
 &\quad +(F(x,y)V(a,y))u(a,y)-V(a,y)(F(x,y)u(a,y)).
 \end{aligned}
\tag{30.7.73}
$$

 Both data are holomorphic in the output variables in the interior, continuous up to the relative boundaries for fixed $a$, and agree with $w,u$ at $x=a$. They satisfy $F(x,y)\widetilde u=-(B(x)-T(y))\widetilde w$ identically. The uniform estimate uses

<a id="equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations-3"></a>

$$
|1-\bar z t|\,|\kappa_c(z)|\le 4|1-\bar c t|
               \qquad(|z|,|t|\le1,\ |c|<1).
\tag{30.7.74}
$$

 Indeed $|1-\bar z t|\le |1-\bar c t|+|z-c|$, $|\kappa_c|\le2$, and $|z-c|\,|\kappa_c(z)|\le 1-|c|^2$. Also $|z-t|\le|1-\bar z t|$. Thus $|\widetilde u|+|1-\overline{B(x)}T(y)|\,|\widetilde w|\le C_{m,\delta} M\sigma(a)$. For a fixed instance $|\widetilde w|\le C_{\rm inst}\sigma(a)$.

Subtract from $G_0,H_0$ the respective integrals of $\widetilde u,\widetilde w$ against the Jones kernel $K_\sigma(x,a)dA(a)$ of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized). The absolute kernel bound $\int |K_\sigma(x,a)|\sigma(a)dA(a)\le c K_0$ gives the claimed estimates. By [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices) the subtractions cancel the two derivatives. The identity for the data preserves the graph equation exactly. The integrals are continuous up to the specified boundary. Indeed $\sigma$ is bounded for this instance, and [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) gives $|K_\sigma(x,a)|\le C/|x-a|$ by the upper bound on the real exponent. For fixed $a$ the kernel extends continuously in $x$ up to the circle off its pole. In its defining exponent the integrand in the other area variable $\xi$ has modulus at most $2/|x-\xi|$ against a bounded density, so the continuity follows by cutting out a small disk about a boundary limit and using dominated convergence on the rest. The same small-disk argument applies to the final kernel integrals by the individual bounds and continuity of the data. This proves the lemma.

<a id="part-one-regular-side-at-each-blaschke-local-choices-and-proof-of"></a>

#### (iv) Local choices and proof of [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2)

First, on the full bidisk we have an $m$-by-$\deg B$ matrix $X_B$ and a row $Y_B$, with algebra entries, such that

<a id="equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of"></a>

$$
E_B=F X_B+(B-T)Y_B,\qquad
    \|X_B\|_{\rm HS}+|1-\bar B T|\,|Y_B|\le c_{m,\delta}.
\tag{30.7.75}
$$

 The norm on the matrix is Hilbert–Schmidt, pointwise. We also have [(30.7.75)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of) with $E_T$ in place of $E_B$, $X_T,Y_T$ in place of $X_B,Y_B$, and the same sign of $B-T$ by negating the other quotient if necessary.

To see this, use [Proposition 30.7.5](#proposition-uniform-graph-differences-with-one-critical-factor) with $p=1/2$ and the row target $E_B$, of Euclidean norm $L_B^{1/2}$. In [Proposition 30.7.5(vii)](#part-uniform-graph-differences-with-one-critical-global-correction-and-algebra-approximation) the initial pair is the same scalar local solution multiplied by the row, one copy for each target entry. Its derivatives in the gluing coordinate carry the same factor since that row is analytic. The bounds on data in [(30.7.55)](#equation-uniform-graph-differences-with-one-critical-factor-global-correction-and-algebra-approximation) therefore hold with Euclidean array norms by the tensor product inequality, with no summation loss in the number of entries. The absolute kernel integral preserves them. Dilation and approximation use a common radius and a common polynomial degree for the finite row, with the final correction by the individual inverse times the row error in Euclidean norm. This gives [(30.7.41)](#equation-uniform-graph-differences-with-one-critical-factor-statement) with a row-valued polynomial difference in the last variable. The difference has norm at most $2c_{m,\delta}\rho(B,T)$ by applying scalar Schwarz–Pick after normalization on every unit projection. Dividing by $B-T$ gives an algebra quotient by polynomial divisibility, and the estimate extends by continuity. This proves [(30.7.75)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of). It is important that the output degree of that polynomial is unrestricted.

For each of the two Schur rows $E_B,E_T$ take a disk partition of the type in [Theorem 30.7.7(iii)](#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations) such that on a relatively open neighborhood of each support **either**

<a id="equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of-2"></a>

$$
|E_P|<\sqrt\lambda/2
       \qquad\text{or}\qquad
       |E_P c_i|>\sqrt\lambda/8
                \quad\text{for a constant unit column } c_i .
\tag{30.7.76}
$$

 The overlap and gradient costs depend only on $\lambda$. In fact by [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) there is a smooth locally finite partition of the open disk for the Hilbert ball map with oscillation below $\sqrt\lambda/32$ on each support. To arrange finite partitions smooth through the boundary, use these functions multiplied by a radial cutoff zero through depth $\tau$, one from depth $2\tau$ onward. Only finitely many labels remain. Use a grid of mesh $c\tau$ multiplied by the complementary cutoff with separate labels, taking $\tau$ sufficiently small using uniform continuity of the individual row on the closed disk. This gives the same oscillation bound. Both the derivative introduced by the radial cutoff and the new grid gradients after summation are bounded by $C/\tau$ in the strip of depth $2\tau$, an admissible bound independent of $\tau$. Use a smooth nonnegative grid partition by normalizing compactly supported translates. At a representative of a support take the first option if the norm is below $\sqrt\lambda/4$, otherwise use the unit dual column of its value. The margins give [(30.7.76)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of-2) on neighborhoods, which may be shrunk to have the same strict bounds on their closures.

On a product of the two neighborhoods choose a pair for [(30.7.72)](#equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations).

- If the second option in [(30.7.76)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of-2) holds in $x$, take $G=X_B c_i/(E_B c_i)$, $H=Y_B c_i/(E_B c_i)$.

- If it holds in $y$, one can instead use the same formula from $T$.

- If both labels use the small-norm option, take $G=0,\ H=1/(B-T)$. By [(30.7.71)](#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a-3) the weighted quotient is at most $1/r_\lambda$. These neighborhoods have compact closure inside the open disks since the boundary lengths of both rows are one. Thus the unweighted quotient has a finite individual bound too.

All these choices are bounded as in [(30.7.72)](#equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations) at cost depending only on $m,\delta,\lambda$. For each $x$-label use [Theorem 30.7.7(iii)](#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations) in $y$ on the whole $y$-disk with that $x$-neighborhood retained, using the sign change as indicated. The outputs again have [(30.7.72)](#equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations) on the $x$-neighborhoods times the whole closed $y$-disk. Apply [Theorem 30.7.7(iii)](#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations) in $x$. Only two uniform gluing constants occur. This gives [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) and proves the claim.

<a id="part-one-regular-side-at-each-blaschke-examples-and-a-failure-diagnostic"></a>

#### (v) Examples and a failure diagnostic

**Two growing powers.** For any fixed nonconstant finite Blaschke products $U,V$ with $U(0)\ne V(0)$, take

$$
B=U(x^n),\qquad T=V(y^k),\qquad n,k\ge1.
$$

 Then [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) holds with a common bound. In fact $L_{U\circ P}=L_U(P)L_P$ by the formula in [Proposition 30.6.1(i)](#part-degree-free-division-for-the-inner-the-normalized-kernel-and-its-curvature), since the zero-free derivative factors multiply under composition. Also

$$
L_{x^n}(x)=\frac1n\sum_{j=0}^{n-1}|x|^{2j}\ge |x|^{2n}.
$$

 At a coincidence, at least one of $|x|^n,|y|^k$ is bounded below by a positive constant depending only on $\rho(U(0),V(0))$, by Schwarz–Pick and the triangle inequality. The two fixed outer products have strictly positive minimum lengths, giving [(30.7.68)](#equation-one-regular-side-at-each-blaschke-level-statement-3). The same proof allows varying outer products with common positive minimum lengths and a uniform positive separation of their values at zero. With $n,k\to\infty$ neither side separately need have bounded critical-point packing, since each has a critical point of multiplicity at least $n-1$ or $k-1$ at zero. The example $U(z)=z^2,\ V(z)=\phi_c(z)^2,\ 0<c<1$, even gives common critical value zero for every $n,k$, with both critical factors vanishing at graph points. Dividing only by one of the scalar critical factors at each point would fail this test.

**Loss of [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2).** For any sequence of pairs whose required budgets in [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) tend to infinity there must be exact graph points $(x_j,y_j)$ with both evaluation lengths tending to zero and both critical-point sums tending to infinity. This follows by taking the infimum in [(30.7.68)](#equation-one-regular-side-at-each-blaschke-level-statement-3) and applying [(30.6.33)](#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform), allowing approximate minimizing points. A stronger sufficient obstruction under hypothetical failure uses common locally constant limits. Suppose for a sequence $B_j,T_j$ and disk automorphisms $\alpha_j,\beta_j,\gamma_j$ one has

<a id="equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic"></a>

$$
\gamma_j\circ B_j\circ\alpha_j\longrightarrow0,\qquad
      \gamma_j\circ T_j\circ\beta_j\longrightarrow0
                 \quad\text{locally uniformly on the disk}.
\tag{30.7.77}
$$

 If [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) holds with one budget for this sequence and all parents, the full theorem for the fixed class follows. Indeed take any algebra parent $F$ and apply the estimate to $F(\alpha_j^{-1}(x),\beta_j^{-1}(y))$. Compose the column back by $\alpha_j,\beta_j$. Its error is bounded by $K$ times the distance between the two functions in [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic), by invariance under the **common** $\gamma_j$. This tends to zero on compact subsets. A normal limit is a bounded holomorphic inverse of $F$ with norm at most $K$. Radially dilate the column and divide by its scalar pairing, uniformly close to one for each individual parent, obtaining an algebra inverse at cost at most $2K$. Conversely the resulting uniform algebra theorem gives the bounded holomorphic theorem by applying it to radial dilations of open-bidisk parents and taking normal limits.

For $B_j=x^j,\ T_j=y^j$ one can even omit the metric error bound in this last argument. Literal divisibility kills every residual Taylor coefficient of total degree below $j$, so any normal limit of uniformly bounded columns solves the equation. Thus the result for separated powers does not pass to arbitrary coincident powers.

The implication from [(30.7.68)](#equation-one-regular-side-at-each-blaschke-level-statement-3) to absence of [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic) also follows directly from [Theorem 30.7.7(i)](#part-one-regular-side-at-each-blaschke-statement)–[Theorem 30.7.7(ii)](#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube). At a centered map tending locally to zero, the argument with circle means forces the evaluation length at its center to vanish, and [(30.7.71)](#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a-3) excludes simultaneous vanishing at centers with images approaching one another. The converse fails, as shown in [Theorem 30.7.7(vii)](#part-one-regular-side-at-each-blaschke-a-test-beyond-the-exact-evaluation-criterion).

<a id="part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing"></a>

#### (vi) Image windows with bounded packing

There is a broader result for a **family** of pairs $B,T$. Suppose that for fixed $0<\alpha<1,\ 0<r_0<1,\ D_1<\infty$ each pair has a finite set $\Lambda\subset\mathbb D$, allowed to depend on the pair, satisfying

<a id="equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing"></a>

$$
\begin{aligned}
   &\sup_{v\in\mathbb D}\sum_{\lambda\in\Lambda}
                    (1-\rho(v,\lambda)^2)\le D_1,\\
   &B(x)=T(y),\quad L_B(x),L_T(y)<\alpha
       \quad\Longrightarrow\quad
          \rho(B(x),\lambda)\le r_0\text{ for some }\lambda\in\Lambda .
 \end{aligned}
\tag{30.7.78}
$$

 Thus only levels with a small evaluation on **both** sides must be covered. If the family has **no** sequence satisfying [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic), then [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) holds uniformly on it. Constants now depend on the family through the bounds in [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) and the quantitative nonconstancy in the next paragraph, in addition to $m,\delta$. Under hypothetical failure of the full theorem, this gives a criterion in both directions for families satisfying [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing), by [Theorem 30.7.7(v)](#part-one-regular-side-at-each-blaschke-examples-and-a-failure-diagnostic).

Write $D(a,R)=\{z:\rho(z,a)<R\}$ and

$$
o_P(a,R)=\sup_{z\in D(a,R)}\rho(P(z),P(a)).
$$

 Absence of [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic) gives some $0<R<1$, $0<\epsilon<1$ such that

<a id="equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-2"></a>

$$
\rho(B(x),T(y))<\epsilon
             \quad\Longrightarrow\quad
          \max\{o_B(x,R),o_T(y,R)\}\ge\epsilon
\tag{30.7.79}
$$

 for every pair in the family. Otherwise take $R\uparrow1,\ \epsilon\downarrow0$, precompose to move zero to the witnessing centers and postcompose both maps by $\phi_{B(x)}$. The triangle inequality gives [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic).

Decrease $\epsilon$ to be below $r_\alpha$ in [(30.7.69)](#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a). Suppose

$$
L_B(x),L_T(y)<\alpha/4,\qquad
                                \rho(B(x),T(y))<\epsilon .
$$

 By the contrapositive of [(30.7.69)](#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a) some $y'$ with $T(y')=B(x)$ has $L_T(y')<\alpha$. Use [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) at $x,y'$ and the pseudohyperbolic triangle inequality. Both $B(x),T(y)$ are within distance $r_1=(r_0+\epsilon)/(1+r_0\epsilon)<1$ of the same $\lambda$. By [(30.7.79)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-2) at least one center belongs to the corresponding set

<a id="equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-3"></a>

$$
\mathcal X_P=\{a:L_P(a)\le\alpha/4,\quad
         \rho(P(a),\lambda)\le r_1\text{ for some }\lambda\in\Lambda,
                          \quad o_P(a,R)\ge\epsilon\}.
\tag{30.7.80}
$$

 These sets are compact in the open disk, since $L_P=1$ on the circle and the oscillation over a fixed radius is continuous by recentering.

For each of $P=B,T$ the dyadic Whitney boxes meeting $\mathcal X_P$ have base lengths satisfying a common Carleson packing bound. Indeed put

$$
U_P=\sum_{\lambda\in\Lambda}(|\phi_\lambda(P)|^2-1),\qquad
       \mu_P=\sum_{\lambda\in\Lambda}|(\phi_\lambda\circ P)'|^2 .
$$

 Then $-D_1\le U_P\le0,\ \Delta U_P=4\mu_P$, so $(1-|z|)\mu_P(z)dA(z)$ has Carleson norm at most $cD_1$ by [Proposition 30.6.1(ii)](#part-degree-free-division-for-the-inner-a-uniform-integral-over-many-levels). For each $a\in\mathcal X_P$, choose its $\lambda$ and put $R'=(1+R)/2$. Then

<a id="equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-4"></a>

$$
\int_{D(a,R')}\mu_P\,dA\ge c(R,r_1,\epsilon)>0.
\tag{30.7.81}
$$

 After recentering $a$ at zero in the argument, the function $\phi_\lambda\circ P$ has modulus at most $r_1$ at zero, and its Euclidean oscillation from zero on the radius $R$ disk is at least $(1-r_1)\epsilon$. This follows from invariance of $\rho$ and $|1-\bar u v|\ge1-|u|$. A segment gives a derivative of size bounded below in that disk, hence [(30.7.81)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-4) by submean on the derivative and conformal invariance of the area integral of its squared norm.

Use dyadic boxes $Q_I$ at depths $[|I|/2,|I|]$ as in [Theorem 30.7.7(ii)](#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube). Select one $a_I$ per box meeting $\mathcal X_P$. The disk $D(a_I,R')$ stays at comparable depth and within angular distance $C_{R'}|I|$ of the base, allowing the full circle for large boxes. This follows directly by applying the inverse automorphism on the radius $R'$ disk. Hence these disks have bounded overlap, by the bounded number of comparable dyadic levels and the angular bound at each level. From [(30.7.81)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-4) and the Carleson estimate on enlarged tents we get

<a id="equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-5"></a>

$$
\sum_{\substack{I\subseteq J\\Q_I\cap\mathcal X_P\ne\varnothing}}
                            |I|\le C|J|
\tag{30.7.82}
$$

 uniformly for every dyadic $J$.

On each axis add a partition selecting small neighborhoods on these boxes. Cover each selected box with a bounded number of smooth bumps equal to one on a covering by smaller disks, supported on slightly larger disks of radius $c_{m,\delta}|I|$ at comparable depth, and with derivatives $O_{m,\delta}(1/|I|)$. The radius constant can be taken sufficiently small for a uniform local inverse of $F$ on each support times the whole opposite disk, by a frozen disk inverse and division by the pairing as in [Proposition 30.7.5(ii)](#part-uniform-graph-differences-with-one-critical-disk-estimates). The bumps have bounded overlap and admissible gradient sum by [(30.7.82)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-5), since a support meeting a test tent of length $s$ must have $|I|\le C s$ and meet a fixed enlargement of its base. There are only finitely many selected boxes in each instance by compactness. For the sum $g$ of bumps add a complementary bump $\psi(g)$, where $\psi$ is one up to $1/4$, vanishes from $1/2$ upward and is smooth with values in $[0,1]$. Normalize by their combined sum, at least $1/4$. The complementary support misses $\mathcal X_P$, with its own neighborhood missing that set.

Multiply these partitions by the corresponding partitions of [(30.7.76)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of-2) with $\lambda$ there replaced by $\alpha$. This preserves the required uniform bounds by the product rule. Use the same gluing argument as in [Theorem 30.7.7(iv)](#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of). Where a new noncomplementary bump is present take the exact local inverse, with zero residual. Where either large evaluation alternative holds use [(30.7.75)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of). On the remaining neighborhoods both lengths are below $\alpha/4$ and both centers miss their sets [(30.7.80)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-3), so the preceding implication gives $\rho(B,T)\ge\epsilon$. Take $G=0$ there as before. The two uses of [Theorem 30.7.7(iii)](#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations) prove the stated result.

<a id="part-one-regular-side-at-each-blaschke-a-test-beyond-the-exact-evaluation-criterion"></a>

#### (vii) A test beyond the exact evaluation criterion

Take $0<c,d<1$, with arbitrary $n,k\ge1$, and

<a id="equation-one-regular-side-at-each-blaschke-level-a-test-beyond-the-exact-evaluation"></a>

$$
B_n(x)=x\phi_c(x^n),\qquad T_k(y)=y\phi_d(y^k).
\tag{30.7.83}
$$

 These pairs fail [(30.7.68)](#equation-one-regular-side-at-each-blaschke-level-statement-3) uniformly as $n,k\to\infty$ already at $x=y=0$. Nevertheless for **$c\ne d$** the full family satisfies [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) at a cost depending only on $m,\delta,c,d$. For $c=d$ the uniform assertion [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) over these powers is equivalent to the full inverse theorem for the fixed class.

Here are the checks. For $P(z)=z\phi_c(z^n)$, on the circle

$$
|P'|=1+n(1-c^2)/|1-c z^n|^2 .
$$

 Hence the zero-free derivative factor $O$ has modulus between $c_1 n$ and $c_2 n$ on the closed disk by the two maximum principles, with positive constants depending only on $c$. This gives $L_P(0)\le1/(c_1 n)$. Also $1-|P|^2\ge1-|\phi_c(z^n)|^2\ge c_3(1-|z|^{2n})$, so

<a id="equation-one-regular-side-at-each-blaschke-level-a-test-beyond-the-exact-evaluation-2"></a>

$$
L_P(z)\ge c_4 |z|^{2n}.
\tag{30.7.84}
$$

 The same estimates hold with $d,k$. Taking $\alpha$ small, the low $L_P$ range has $|z|^n\le1/2$, hence its image stays in a fixed compact subdisk. Thus [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) holds with the single center zero.

Suppose [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic) occurs. Write $x_j=\alpha_j(0)$, $y_j=\beta_j(0)$. By the circle mean argument of [Theorem 30.7.7(ii)](#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube) and invariance of $L$, both lengths at these centers tend to zero. Then [(30.7.84)](#equation-one-regular-side-at-each-blaschke-level-a-test-beyond-the-exact-evaluation-2) gives $|x_j|^{n_j},|y_j|^{k_j}\to0$, and the exponents tend to infinity since each fixed product has a positive minimum length. In fact $\alpha_j^{n_j},\beta_j^{k_j}\to0$ locally uniformly. For example $n_j(1-|x_j|)\to\infty$, since a subsequence with $n_j(1-|x_j|)$ bounded would force $|x_j|\to1$ and $|x_j|^{n_j}$ bounded below. On a fixed compact subdisk $1-|\alpha_j(z)|\ge c_R(1-|x_j|)$ by the automorphism formula. Pass to subsequences with both precomposing automorphisms converging locally to automorphisms or unimodular constants. The uncentered outputs $B_{n_j}\circ\alpha_j,\ T_{k_j}\circ\beta_j$ therefore approach $-c\lim\alpha_j,\ -d\lim\beta_j$ respectively, with values in a compact subdisk on compact sets. Their center values have distance tending to zero, and their oscillations from their respective centers tend to zero by [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic) and invariance of $\rho$. Thus the two limits must be the same constant. This requires both precomposition limits to be unimodular constants and $c=d$. For $c\ne d$, [Theorem 30.7.7(vi)](#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing) now applies.

If $c=d$, take $n_j=k_j=j$, both precompositions the same automorphism sending zero to $1-1/\sqrt j$ with local limit one, and common postcomposition $\phi_{-c}$. The two maps tend to zero locally after this normalization, giving [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic). [Theorem 30.7.7(v)](#part-one-regular-side-at-each-blaschke-examples-and-a-failure-diagnostic) proves the necessity of the full theorem. Sufficiency is immediate with $H=0$.

<a id="part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition"></a>

#### (viii) Preserving angular localization under a one-sided condition

Assume there is no sequence [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic). Strengthen [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) by requiring the windows to cover **all** the low evaluation images of one of the two products, at a fixed threshold $\alpha>0$. The side can be chosen per pair. For instance the condition on the first side reads

<a id="equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one"></a>

$$
L_B(x)<\alpha\quad\Longrightarrow\quad
          \rho(B(x),\lambda)\le r_0
                      \ \text{for some }\lambda\in\Lambda .
\tag{30.7.85}
$$

 Retain the packing bound in [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing). Then we can replace [(30.7.67)](#equation-one-regular-side-at-each-blaschke-level-statement-2) by the stronger estimate

<a id="equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-2"></a>

$$
\boxed{\begin{aligned}
      1-FG&=D(x,y,B(x))-D(x,y,T(y)),\\
      \|G\|_\infty+\|D\|_\infty&\le K ,
 \end{aligned}}
\tag{30.7.86}
$$

 where $G\in A^m$ and $D\in A(\mathbb D^3)$ is polynomial in its last variable. The constants have the dependencies of [Theorem 30.7.7(vi)](#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing) with the new window bounds. This gives precisely the angular decomposition [(30.7.56)](#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits) with scalar target **one**, by applying [Proposition 9.6.5(i)](curves-graphs-and-singular-inner-functions.md#part-summing-all-scales-on-an-arbitrary-an-angular-decomposition-with-a-delay-on-one-side-only) in that last variable and substituting $B,T$. Either side may supply the angular delays.

**A separating row.** There exists a finite Schur row $A_0(v)$ holomorphic across the closed disk, depending only on the windows, such that

<a id="equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-3"></a>

$$
\rho(v,\lambda)\le r_0\ \text{for some }\lambda\in\Lambda
 \quad\Longrightarrow\quad
 |A_0(v)-A_0(w)|\ge c_{r_0,D_1}\rho(v,w)\quad(w\in\mathbb D).
\tag{30.7.87}
$$

 For the empty list the assertion is vacuous. Index the centers $\lambda_j$ by nondecreasing $u_j=1-|\lambda_j|^2$, breaking ties arbitrarily. Define

$$
b_j(v)=\left(\frac{u_j}{1-\bar\lambda_j v}\right)^2
       \exp\left[-\sum_{i\le j}
                  u_i\frac{1+\bar\lambda_i v}{1-\bar\lambda_i v}\right].
$$

 Write $t_i= u_i(1-|\lambda_i|^2|v|^2)/|1-\bar\lambda_i v|^2$. Then

$$
|b_j(v)|\le t_j\exp(-\sum_{i\le j}t_i)
      \le \exp(-\sum_{i<j}t_i)-\exp(-\sum_{i\le j}t_i).
$$

 In particular $\sum|b_j|\le1$. When $\rho(v,\lambda_j)\le r_0$, one has $1-|v|^2\asymp_{r_0}u_j$, $|1-\bar\lambda_j v|\asymp_{r_0}u_j$. For all $i\le j$ this gives $t_i\le C_{r_0}(1-\rho(v,\lambda_i)^2)$ since $u_i\le u_j$. Thus $|b_j(v)|\ge c_{r_0,D_1}>0$. Take the concatenated row of pairs $(b_j,b_j\phi_{\lambda_j})/\sqrt2$. Subtract $\phi_{\lambda_j}(w)$ times the first coordinate difference from the second. Up to the normalization this leaves $b_j(v)(\phi_{\lambda_j}(v)-\phi_{\lambda_j}(w))$, whose modulus is at least $c_{r_0,D_1}(1-r_0)\rho(v,w)$. This proves [(30.7.87)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-3) with a change of constant.

**Local differences.** Use the two partitions constructed in [Theorem 30.7.7(vi)](#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing), refining also by disk partitions on each axis for $A_0(B),A_0(T)$ with oscillations below $c_{r_0,D_1}\epsilon/8$ on neighborhoods of their supports, by [Theorem 30.7.7(iv)](#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of). Use the constant from [(30.7.87)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-3) and $\epsilon$ of [Theorem 30.7.7(vi)](#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing). The exact inverse choices have $D=0$. The large evaluation options of [Theorem 30.7.7(iv)](#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of) already have a local bounded $D$ by the proof of [(30.7.75)](#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of), using the row-valued polynomial difference before taking the quotient and dividing by the specified scalar evaluation. On each remaining rectangle, both evaluation lengths are small, $\rho(B,T)\ge\epsilon$, and at least one of the two images lies in the windows by [(30.7.85)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one). Hence $|A_0(B)-A_0(T)|\ge c_{r_0,D_1}\epsilon$ there. Take a constant unit column $u$ norming this difference at one point of the rectangle. The oscillation bounds give a uniform lower bound throughout the rectangle for $|(A_0(B)-A_0(T))u|$. Take

$$
G=0,\qquad
        D(x,y,v)=\frac{A_0(v)u}{(A_0(B(x))-A_0(T(y)))u}.
$$

 This has the required bound and difference. All local functions are continuous up to the relative boundaries, and holomorphic inside, including in the auxiliary variable.

**Gluing differences.** In [Theorem 30.7.7(iii)](#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations) replace $H_i$ by $D_i(x,y,v)$ with a uniform bound without a weight, using the identity in [(30.7.86)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-2). Write $\mathcal D_x f=f(B(x))-f(T(y))$ for differences in $v$, suppressing $y$. At $x=a$ the $\partial_{\bar x}$ data $u(a),d(a,v)$ now satisfy $F(a)u(a)=-\mathcal D_a d(a,\cdot)$. Replace [(30.7.73)](#equation-one-regular-side-at-each-blaschke-level-a-gluing-lemma-for-graph-equations-2) by

$$
\begin{aligned}
  \widetilde d(a,x,v)&=(F(x)V(a))d(a,v),\\
  \widetilde u(a,x)&=-V(a)\mathcal D_x d(a,\cdot)
                 +(F(x)V(a))u(a)-V(a)(F(x)u(a)).
 \end{aligned}
$$

 At $x=a$ these match $d,u$, their norms are bounded by $C_{m,\delta}M\sigma(a)$, and $F(x)\widetilde u=-\mathcal D_x\widetilde d$. Thus the same subtraction and boundary argument works, with the additional variable merely a parameter for the kernel. Glue in $y$ and then $x$, changing the order of the difference and negating $D$ together as needed. The resulting $D$ belongs to the tridisk algebra. Approximate it uniformly by a polynomial, using an individual algebra inverse of $F$ to correct the remaining error times that inverse at cost at most one, as in [Proposition 30.7.5(vii)](#part-uniform-graph-differences-with-one-critical-global-correction-and-algebra-approximation). This proves [(30.7.86)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-2).

The separated compositions in [Theorem 30.7.7(v)](#part-one-regular-side-at-each-blaschke-examples-and-a-failure-diagnostic) meet [(30.7.85)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one). Indeed when $L_{U(x^n)}<\alpha$ and $\inf L_U\ge l>0$, then $|x|^n<\sqrt{\alpha/l}$, so by Schwarz–Pick the image is in the window about $U(0)$ of that radius for $\alpha<l$. [Theorem 30.7.7(v)](#part-one-regular-side-at-each-blaschke-examples-and-a-failure-diagnostic) excludes [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic) for the stated separated families. The family in [(30.7.83)](#equation-one-regular-side-at-each-blaschke-level-a-test-beyond-the-exact-evaluation) for $c\ne d$ also meets [(30.7.85)](#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one) by [(30.7.84)](#equation-one-regular-side-at-each-blaschke-level-a-test-beyond-the-exact-evaluation-2). Thus both examples retain the angular differences.

**Unresolved direction.** The covering requirement in [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) remains a restriction in [Theorem 30.7.7(vi)](#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing). At a near coincidence in a moving window the derivative estimate in [(30.7.81)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-4) is uniform only after postcomposition at that window. The sum over windows is controlled here by the bounded potential $U_P$. Without [(30.7.78)](#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) this step can lose an unbounded number of image scales. One possibility is to see if absence of [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic) alone permits local graph inverses when the small-length images of both maps extend over arbitrarily many such scales. This would still leave the families satisfying [(30.7.77)](#equation-one-regular-side-at-each-blaschke-level-examples-and-a-failure-diagnostic), which include a test of the full theorem.

<a id="section-smooth-curves-and-the-cost-of-two-branch-values"></a>

## 30.8. Smooth curves and the cost of two branch values

Letting the sheet counts grow produces conditions on analytic sections. Letting the branch values approach one another then recovers an individual row cost. The two-point interpolation description keeps the precise norm that governs the leading term.

<a id="proposition-the-cost-on-curves-with-two-branch-values"></a>

### Proposition 30.8.1. The cost on curves with two branch values

Use $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, and write $M(F)$ for the infimum algebra inverse norm. The test below uses smooth versions of the intersecting rays of [Theorem 31.1.2](cyclic-jets-and-extremal-polynomials.md#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). Compare the equation in [§17.1(i)](analytic-disks-and-extensions.md#subsection-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk), [(17.1.2)](analytic-disks-and-extensions.md#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk). The data here are always the restrictions of a fixed parent, with the full parent gap. No inverse on a punctured covering is used.

<a id="part-the-cost-on-curves-with-two-two-costs"></a>

#### (i) Two costs

Write $\beta_a(x)=(x-a)/(1-ax)$, $0<a<1$. For $p\ge2$ let

<a id="equation-the-cost-on-curves-with-two-branch-two-costs"></a>

$$
X_{p,a}=\{(z,w)\in\mathbb D^2:w^p=\beta_a(z^p)\},
 \qquad K_{p,a}(F)=\inf_{FG=1}\|G\|_{H^\infty(X_{p,a})}.
\tag{30.8.1}
$$

 Use Euclidean norms throughout. The surface is smooth since the two branch values of $x=z^p$ are distinct. For $0\le a<1$, define $L_a(F)$ by minimizing the essential supremum of a column $H(x,z,w)$ on the three-torus subject to

<a id="equation-the-cost-on-curves-with-two-branch-two-costs-2"></a>

$$
\begin{gathered}
 FH=1,\quad H\ \text{analytic in }x,\qquad
 H(0,\cdot,\cdot)\ \text{analytic in }z,\qquad
 H(a,\cdot,\cdot)\ \text{analytic in }w.
 \end{gathered}
\tag{30.8.2}
$$

 Analyticity means absence of strictly negative frequencies in the indicated variable. Evaluation in $x$ uses the bounded disk extension on almost every fiber. Equivalently pair against all first-norm tests in the other variables. These are weak-star closed conditions on bounded balls. The constant-in-$x$ extension of a bidisk inverse is admissible. Also $L_0(F)=M(F)$, since the value at zero then has bidisk spectrum and bounded holomorphic extension with the same bound. As in [Theorem 31.1.2(i)](cyclic-jets-and-extremal-polynomials.md#part-an-exact-jet-cost-on-one-the-finite-target-and-the-limit) one dilates that extension and divides by its pairing with the continuous parent, with arbitrarily small cost increase.

For any sequence $a_p\in(0,1)$ with $a_p\to a<1$,

<a id="equation-the-cost-on-curves-with-two-branch-two-costs-3"></a>

$$
\boxed{\displaystyle\lim_{p\to\infty}K_{p,a_p}(F)=L_a(F).}
\tag{30.8.3}
$$

 In particular for $a=0$ the right side is the original inverse cost, with **no rate** of approach required. The same conclusion holds for the infimum with boundary continuity on the curve. The convergence here is for each fixed parent. Uniform bounds for [(30.8.1)](#equation-the-cost-on-curves-with-two-branch-two-costs) along any one null sequence of branch separations, for all parents of the given length and gap, would suffice for the whole problem at that length and gap.

<a id="part-the-cost-on-curves-with-two-the-lower-bound"></a>

#### (ii) The lower bound

A bounded holomorphic column on $X_{p,b}$ has the unique representation

<a id="equation-the-cost-on-curves-with-two-branch-the-lower-bound"></a>

$$
G=\sum_{0\le i,j<p} z^i w^j g_{ij}(x),\qquad
 x=z^p,\quad \|g_{ij}\|_\infty\le\|G\|_\infty .
\tag{30.8.4}
$$

 Take the Fourier averages under independent rotations by $p$-th roots of unity. The character component divided by $z^i w^j$ descends to the punctured base. At zero the expansion in the local coordinate $z$ starts at degree at least $i$. At $b$ use $w$ and $j$. Thus the punctures are removable. On $|x|\to1$ the denominators have modulus tending uniformly to one for this fixed $p,b$. This proves the bound. Conversely the displayed expression with bounded analytic coefficients is holomorphic. Its norm equals the essential supremum over the boundary grids $z^p=x,\ w^p=\beta_b(x)$, with Haar $x$. For example the maximum of the norms over the finite fiber is bounded subharmonic on the base, by local branches and removable extension at the two exceptional points, and has the indicated radial limits by [(30.8.4)](#equation-the-cost-on-curves-with-two-branch-the-lower-bound).

Give each boundary grid its uniform probability and integrate against Haar in $x$, retaining the base coordinate. The resulting probabilities tend weakly to Haar on the three-torus. This follows on characters since every nonconstant fixed character in $z,w$ averages to zero for all sufficiently large $p$. Along a subsequence realizing the lower limit, multiply these measures by near-minimizing columns. A weak limit has density $H$ in the ball of that limiting radius, by testing continuous vector fields. The equation passes to the limit since $F$ is continuous. For any fixed integers $i,j$, once $p>|i|+|j|$, the conditional integral of $G\bar z^i\bar w^j$ at $x$ is

<a id="equation-the-cost-on-curves-with-two-branch-the-lower-bound-2"></a>

$$
x^{[i<0]}\beta_{a_p}(x)^{[j<0]}
          g_{i\bmod p,\,j\bmod p}(x).
\tag{30.8.5}
$$

 Indeed average the expansion [(30.8.4)](#equation-the-cost-on-curves-with-two-branch-the-lower-bound) on the grid. The factors converge uniformly on the circle, and the remaining functions are uniformly bounded analytic. Consequently every such Fourier coefficient of $H$ in $z,w$ is analytic in $x$, vanishes at zero for $i<0$ and vanishes at $a$ for $j<0$. This proves [(30.8.2)](#equation-the-cost-on-curves-with-two-branch-two-costs-2). At coalescence a coefficient negative in both variables even has a double zero. Only the value is needed.

<a id="part-the-cost-on-curves-with-two-recovery"></a>

#### (iii) Recovery

At $a=0$ restriction gives the upper bound directly. Suppose $a>0$. Smooth an admissible $H$ with product Fejér kernels in $z,w$ to a finite sum $H_d=\sum z^i w^j h_{ij}(x)$. This preserves the norm bound. Uniform continuity of $F$ gives

$$
\|F H_d-1\|_\infty
 \le\|H\|_\infty\int k_d(u)k_d(v)
       \sup_{z,w}|F(z,w)-F(uz,vw)|\,dm(u)dm(v)\ \longrightarrow 0.
$$

 Each $h_{ij}$ factors as $x^{[i<0]}\beta_a(x)^{[j<0]}$ times a bounded analytic function, since the zeros required are distinct. Replace $\beta_a$ in these factors by $\beta_{a_p}$. At fixed $d$ this changes the boundary norms by $o(1)$. If boundary continuity is desired, first radially dilate each remaining bounded analytic quotient with radius $r\uparrow1$. On the boundary this changes the result from $H_d(rx,z,w)$ by $o_r(1)$ at fixed $d$ before varying $a_p$, since the extracted factors are continuous. The bounds on $H_d$ and its pairing error apply also at $rx$.

For $p>d$ substitute $x=z^p,\ \beta_{a_p}(x)=w^p$ on the curve. The extracted factors cancel every negative power. The boundary estimates apply on the grids by continuity in $z,w$, and the norm principle in [Proposition 30.8.1(ii)](#part-the-cost-on-curves-with-two-the-lower-bound) now bounds the column and pairing error throughout the curve. Divide by the pairing and let the errors go to zero, first choosing $d$, then $r$ if needed, then $p$. This proves [(30.8.3)](#equation-the-cost-on-curves-with-two-branch-two-costs-3).

As a check on the hypotheses, the row $(z,w)$ has no parent gap. On the curve alone its inverse norm is at least $1/a$ by taking character zero of $zG_1+wG_2$ and evaluating at $x=0$ in [(30.8.4)](#equation-the-cost-on-curves-with-two-branch-the-lower-bound). Its gap there can stay bounded below as $a\downarrow0$ by taking $p$ sufficiently large, since $a\le |x|+|\beta_a(x)|$ up to an absolute factor. Thus curve gaps alone cannot suffice. What is missing is a bound for **restrictions** exploiting the full parent. Next test the price of interpolating the two one-axis inverses in [(30.8.2)](#equation-the-cost-on-curves-with-two-branch-two-costs-2), including the order in which their norms and their separation can be optimized.

<a id="proposition-two-point-interpolation-and-the-leading-cost-on-smooth-curves"></a>

### Proposition 30.8.2. Two-point interpolation and the leading cost on smooth curves

Use [(30.8.1)](#equation-the-cost-on-curves-with-two-branch-two-costs)–[(30.8.3)](#equation-the-cost-on-curves-with-two-branch-two-costs-3). This identifies its limiting cost in the one-variable spaces of [(8.6.12)](delayed-division-and-powers.md#equation-two-nearby-sets-of-roots-and-inverse-2), with the exact Hilbert norm, and gives a first-norm test at all lengths extending the pair test [Proposition 8.6.3](delayed-division-and-powers.md#proposition-positive-index-tests-for-nearly-agreeing-inverses). It does not establish [(8.6.16)](delayed-division-and-powers.md#equation-two-nearby-sets-of-roots-and-inverse-quantifiers).

<a id="part-two-point-interpolation-and-the-leading-exact-norm-and-the-worst-leading-coefficient"></a>

#### (i) Exact norm and the worst leading coefficient

Use normalized product Haar and let $Z,W$ be the bounded functions analytic in the named boundary coordinate only (no restriction in the other). Vectors and forms use Euclidean norms. At $0<a<1$, take $U\in Z^m,\ V\in W^m,\ FU=FV=1$. Then

<a id="equation-two-point-interpolation-and-the-leading-cost-exact-norm-and-the-worst-leading"></a>

$$
L_a(F)=\inf_{U,V}
 \left\|\begin{pmatrix}U&0\\
       (1-a^2)^{1/2}(V-U)/a &V
           \end{pmatrix}\right\|_{L^\infty(\mathcal L(\mathbb C^2,\mathbb C^{2m}))}.
\tag{30.8.6}
$$

 Indeed, on almost every fiber the compression of multiplication by $H(x)$ to the span of $1,x(1-a^2)^{1/2}/(1-ax)$ in disk Hardy space, with that same compression in every output, has the indicated matrix. Use the Taylor coefficients, or the evaluations at zero and $a$. This gives necessity with $U=H(0),V=H(a)$.

For sufficiency take $K$ strictly larger than the displayed norm. Put $C=F^*/|F|^2,\ R=(K^2-|C|^2)^{1/2}$ pointwise, then put $u=(U-C)/R,\ v=(V-C)/R$. These are in $\ker F$. The constant part $C$ is orthogonal to both kernel columns, so the matrix for $u,v$ has norm strictly below one. The determinant of identity minus its Gram matrix is

$$
(1-|u|^2)(1-|v|^2)
       -\frac{1-a^2}{a^2}\big(|1-\langle v,u\rangle|^2
                                    -(1-|u|^2)(1-|v|^2)\big)>0 .
$$

 For the ball involution $\phi_u(y)=(u-P_u y-\sqrt{1-|u|^2}(I-P_u)y)/(1-\langle y,u\rangle)$, $P_u$ the orthogonal projection onto the line of $u$ (zero at zero), use inner product linear in the first entry. Direct decomposition in the line and its perpendicular gives $\phi_u^2=I$ and $1-|\phi_u(v)|^2=(1-|u|^2)(1-|v|^2)/|1-\langle v,u\rangle|^2$. Hence $|\phi_u(v)|<a$. The column

$$
H(x)=C+R\phi_u\big((x/a)\phi_u(v)\big)
$$

 is measurable in the boundary pair, analytic in $x$, satisfies $FH=1$, interpolates the columns and has norm at most $K$. This includes the zero-dimensional kernel. Let $K$ decrease, proving [(30.8.6)](#equation-two-point-interpolation-and-the-leading-cost-exact-norm-and-the-worst-leading).

At fixed length and gap define

<a id="equation-two-point-interpolation-and-the-leading-cost-exact-norm-and-the-worst-leading-2"></a>

$$
D_K=\sup_F\inf_{\|U\|,\|V\|\le K}\|U-V\|,\qquad
 D_*=\lim_{K\to\infty} D_K,
\tag{30.8.7}
$$

 always imposing the same one-sided conditions and exact equations. The separate disk theorem gives feasible columns at some common $K_0$, for instance by a partition of unity of frozen solutions with small pairing correction. Then

<a id="equation-two-point-interpolation-and-the-leading-cost-exact-norm-and-the-worst-leading-3"></a>

$$
\boxed{\displaystyle\lim_{a\downarrow0}a\sup_F L_a(F)=D_*.}
\tag{30.8.8}
$$

 For the upper bound use $aK+\sqrt{1-a^2}D_K$ for any fixed $K\ge K_0$, then increase $K$. For the lower bound use the lower left entry, and the finite uniform budget $\sup_F L_a(F)+1$ at each fixed $a$. In particular $D_*=0$ is exactly [(8.6.16)](delayed-division-and-powers.md#equation-two-nearby-sets-of-roots-and-inverse-quantifiers). The full assertion requires a bounded **unscaled** cost. In using [(30.8.3)](#equation-the-cost-on-curves-with-two-branch-two-costs-3), the limit over $p$ at fixed parent precedes the supremum over parents.

<a id="part-two-point-interpolation-and-the-leading-first-norm-test-without-a-pair-restriction"></a>

#### (ii) First-norm test, without a pair restriction

Use bilinear pairing between columns and rows, and similarly on exterior powers. Write $Z_1^+$, $W_1^+$ for first-norm fields with strictly positive frequencies in the named variable, with the value space determined by context. Fix any choices $U_0,V_0$ as in [Proposition 30.8.2(i)](#part-two-point-interpolation-and-the-leading-exact-norm-and-the-worst-leading-coefficient) with norms $\le K_0$. For $\Phi$ a first-norm row put

$$
\xi=F\wedge\Phi,\qquad
 E_F(\Phi)=\operatorname{dist}_1(\xi,Z_1^+)
                      +\operatorname{dist}_1(\xi,W_1^+).
$$

 The exact test is

<a id="equation-two-point-interpolation-and-the-leading-cost-first-norm-test-without-a-pair"></a>

$$
D_*=\lim_{\epsilon\downarrow0}\
   \sup_{F,\ \|\Phi\|_1\le1,\ E_F(\Phi)\le\epsilon}
                  \left|\int\Phi(U_0-V_0)\right|.
\tag{30.8.9}
$$

 We can require $\Phi F^*=0$ pointwise. Indeed remove the orthogonal projection onto $F$, lowering the norm without changing the test or $\xi$.

To verify the identity use $d=\iota_F$. Any other one-sided inverse in $Z$ is $U_0+dP$ with $P\in Z$ a bivector, and a change from $U_0$ to $U$ uses $P=U_0\wedge U$ of norm at most $K_0\|U\|$. The same holds in $W$. Thus the limit defining $D_*$ is unchanged by using the two bivector budgets $K$ in place of the two inverse budgets. At each such budget separate the difference from the sum of the two images of the bivector balls plus an error ball by first-norm tests, as in [(8.6.19)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-3). All three balls have weak-star compact images. Since $\Phi dP=(F\wedge\Phi)P$, the penalty in the supremum is exactly $K E_F(\Phi)$. The preannihilator formulas follow on Fourier coefficients by bounded Fejér approximation. Taking $K\to\infty$ gives [(30.8.9)](#equation-two-point-interpolation-and-the-leading-cost-first-norm-test-without-a-pair). In detail the penalized bound dominates the small-$\epsilon$ limit for each fixed $K$. Conversely nearly maximizing tests have $E_F(\Phi)\le(2K_0+1)/K$.

<a id="part-two-point-interpolation-and-the-leading-consequences-of-positive-leading-cost"></a>

#### (iii) Consequences of positive leading cost

Suppose $D_*>0$ and take norm-one, pointwise orthogonal tests in [(30.8.9)](#equation-two-point-interpolation-and-the-leading-cost-first-norm-test-without-a-pair) with the integral tending to $D_*$ in phase, $E_F(\Phi)\to0$. Use budgets $K\to\infty$ sufficiently slowly that $K E_F(\Phi)\to0$, and choose $T=U-V$ with inverse budgets $K$ and $\|T\|_\infty\le D_*+o(1)$. Then $\int\Phi T\to D_*$. With $\mu=|\Phi|dm_2$,

<a id="equation-two-point-interpolation-and-the-leading-cost-consequences-of-positive-leading-cost"></a>

$$
\int\left|T-D_*\Phi^*/|\Phi|\right|^2d\mu=o(1),\qquad
 \sup_{\|G\|_\infty\le1,\ G\in A^m}
                    \left|\int FG\,d\mu\right|=o(1).
\tag{30.8.10}
$$

 The first estimate follows by expanding the square. For the second use $(FG)\Phi T=\xi(G\wedge T)$ since $FT=0$. Split $T=U-V$ and use the two distances of $\xi$, at cost at most $K E_F(\Phi)$. The same argument gives the estimate with $FG$ replaced by $z^{-n}FG$ whenever the first distance is taken to $z^n Z_1^+$ and its product with $K$ still tends to zero. In the other distance the additional $z$ factor costs nothing.

This condition concerns bounded analytic tests. It gives neither a relative estimate on each fiber nor a zero upper bound on $D_*$. One can ask whether the exact algebraic constraint $F\wedge\xi=0$, the two approximate frequency constraints and the pointwise orthogonality can force smaller pairing against $U_0-V_0$. At length two the exterior constraint is vacuous, and the sine sums in [Proposition 8.6.3(iii)](delayed-division-and-powers.md#part-positive-index-tests-for-nearly-agreeing-generic-fourier-support-is-insufficient) show why an argument using just a missing quadrant is insufficient.

---

[Previous · Commuting matrices](commuting-matrices.md) | [Next · Cyclic jets and extremal polynomials](cyclic-jets-and-extremal-polynomials.md)
