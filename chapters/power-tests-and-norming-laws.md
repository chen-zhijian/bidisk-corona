# Chapter 38. Power tests and norming laws

[The bidisk corona problem](../README.md) · Volume VIII. Extremal structure and obstructions to uniformity

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/failure-structure.html#chapter-power-tests-and-norming-laws) · [PDF](../books/failure-structure.pdf#page=4) · [LaTeX](../books/failure-structure.tex) · [Bibliography](../references.md)

Scalar symbols and their powers can encode inverse costs. Projections on delayed ideals constrain where the symbol can be large. These tests can also be made using rotations, Taylor coefficients, Cauchy integrals and matrix weights. A limitation common to the reductions is that control of one target in a weighted space need not yield the estimate for a different target.

- [§38.1 Powers and measures](#section-powers-and-measures)
- [§38.2 Powers and projections](#section-powers-and-projections)
- [§38.3 Rotation bounds](#section-rotation-bounds)
- [§38.4 Zero removal in the scalar tests](#section-zero-removal-in-the-scalar-tests)
- [§38.5 Taylor matrices of the corona ideal](#section-taylor-matrices-of-the-corona-ideal)
- [§38.6 A Cauchy integral criterion](#section-a-cauchy-integral-criterion)
- [§38.7 Matrix weights on moving slices](#section-matrix-weights-on-moving-slices)
- [§38.8 Extremal evaluation and Laurent bands](#section-extremal-evaluation-and-laurent-bands)

<a id="section-powers-and-measures"></a>

## 38.1. Powers and measures

Under failure for pairs, a finite Blaschke product can stay at distance one from a constrained disk algebra while multiplication by each row entry almost puts many of its powers into that algebra. The proof differentiates in the quotient and avoids choosing differentiable optimal solutions.

Suppose the two-generator bidisk estimate fails. In the constrained disk formulation one can then find finite Blaschke products $B$ at distance one from the algebra, with each $f_iB$ arbitrarily close to the algebra. We show that the *same* examples can be chosen with $f_iB^j$ close for a growing range of $j$. The proof differentiates a family of solutions in a quotient space. No differentiability of optimal solutions is required.

**Setting.** For $N\ge2$ put $Z=t^N,\ W=t^{N+1},\ d=N^2-N-1$ and

$$
{\Lambda_N}=N\mathbb Z_{\ge0}+(N+1)\mathbb Z_{\ge0},\qquad
  {\mathcal A_N}=\{h\in H^\infty({\mathbb D}):{\operatorname{supp}}{\widehat{h}}\subset{\Lambda_N}\},\qquad
  \Delta(h)=\operatorname{dist}_{H^\infty}(h,{\mathcal A_N}).
$$

 The row $f=(f_1,\ldots,f_m)\in{{\mathcal A_N}}^m$ has entrywise norm at most one. We use the two families of inequalities

<a id="equation-powers-and-measures"></a>

$$
\max_i\left|
 \frac{\sum_{\xi^l=1}|1-b\xi|^{-2} f_i(\xi t)}
      {\sum_{\xi^l=1}|1-b\xi|^{-2}}\right|\ge\delta
\quad(l=N,N+1,\ 0\le b<1,\ t\in{\mathbb D}).
\tag{38.1.1}
$$

 Here $0<\delta\le1$. The usual lower bound follows as $b\uparrow1$. Write $\varepsilon_f(h)=\max_i\Delta(f_i h)$.

By [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice)–[§28.9(xii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows), uniform solvability in ${\mathcal A_N}$ under [(38.1.1)](#equation-powers-and-measures) for all $m,\delta$ is equivalent to the full bidisk theorem. The equivalence of the *uniform estimates* holds for each fixed length. This section gives further necessary conditions for failure, and does not settle existence or nonexistence of a counterexample.

<a id="subsection-powers-and-measures-a-necessary-condition-for-failure"></a>

### (i) A necessary condition for failure

Write ${\mathfrak m}(f)$ for the infimum of the entrywise uniform norms of ${\mathcal A_N}$ columns $G$ with $fG=1$. For two entries consider the assertion that ${\mathfrak m}(f)\le C_\delta$ for all $N$ under [(38.1.1)](#equation-powers-and-measures), for each $\delta>0$.

<a id="theorem-a-necessary-condition-for-failure"></a>

#### Theorem 38.1.1. (conditional)

 If this assertion fails, then for some fixed $\delta_*>0$ there are two-entry rows satisfying [(38.1.1)](#equation-powers-and-measures) with $\delta_*$, integers $N\to\infty$, numbers $D\to\infty$ comparable to ${\mathfrak m}(f)$, and finite Blaschke products $B$ such that

<a id="equation-powers-and-measures-a-necessary-condition-for-failure"></a>

$$
\begin{aligned}
    &{\left\|B\right\|_{\infty}}=\Delta(B)=1,\qquad \deg B\le d,\\
    &\boxed{\displaystyle
     \varepsilon_f(B^j)\le
       \frac{C}{D}\big[C{\mathcal T}(D)\big]^{j-1}
                   \qquad(j=1,2,\ldots).}
 \end{aligned}
\tag{38.1.2}
$$

 Here ${\mathcal T}(D)=(1+\log D)(1+\log(1+\log D))^2$. The constants are fixed along the sequence. For each $0<c<1$,

<a id="equation-powers-and-measures-a-necessary-condition-for-failure-2"></a>

$$
\max_{1\le j\le c\log D/\log\log D}
         \varepsilon_f(B^j)\le D^{-1+c+o(1)} .
\tag{38.1.3}
$$

**An equivalent test.** For each $\delta>0$ it suffices to find any fixed positive integer $k=k(\delta)$ and $\eta(\delta)>0$ such that

<a id="equation-powers-and-measures-a-necessary-condition-for-failure-3"></a>

$$
\max_{1\le j\le k}\varepsilon_f(B^j)\ \ge\ \eta(\delta)
\tag{38.1.4}
$$

 for every row in this two-entry problem and every finite Blaschke product as in the first line of [(38.1.2)](#equation-powers-and-measures-a-necessary-condition-for-failure). Indeed [(38.1.3)](#equation-powers-and-measures-a-necessary-condition-for-failure-2) would contradict [(38.1.4)](#equation-powers-and-measures-a-necessary-condition-for-failure-3). Conversely a uniform bound for ${\mathfrak m}(f)$ gives [(38.1.4)](#equation-powers-and-measures-a-necessary-condition-for-failure-3) with $k=1$ by multiplying the equation $fG=1$ by $B$.

The difference from the one-power criterion is the quantifier in [(38.1.4)](#equation-powers-and-measures-a-necessary-condition-for-failure-3). It is enough for *one* of the powers in a finite list to have an appreciable error. We have not proved [(38.1.4)](#equation-powers-and-measures-a-necessary-condition-for-failure-3).

<a id="subsection-powers-and-measures-a-neighborhood-where-the-cost-stays-controlled"></a>

### (ii) A neighborhood where the cost stays controlled

Start from rows of norm at most one satisfying [(38.1.1)](#equation-powers-and-measures) with the same $\delta_0>0$, with ${\mathfrak m}$ tending to infinity. All the rows within entrywise distance $\delta_0/4$ of each starting row have norm at most 2 and satisfy [(38.1.1)](#equation-powers-and-measures) with $\delta_0/2$ in place of $\delta$, since the averages are contractions. At fixed $N$ their costs are bounded by a finite constant depending only on $N,\delta_0$, by the constrained disk construction of [§28.9(xii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows) after scaling.

Allow temporarily a norm bound of 2. Write

$$
r(x)=1/{\mathcal T}(x)\qquad(x\ge1).
$$

 Begin with a sufficiently large starting cost $M_0$. If the current row has cost $M$ and some row at distance at most $r(M)$ has cost greater than $2M$, move to such a row. Throughout this procedure the total possible displacement, including the next trial, is bounded by

$$
\sum_{n\ge0}\frac1{{\mathcal T}(2^n M_0)}
                           <\delta_0/4
$$

 for large $M_0$, by integral comparison. Since $N$ stays fixed during this procedure, the finite bound just recalled forces the procedure to end. We have obtained a row $f$ of cost $M\ge M_0$ such that

<a id="equation-powers-and-measures-a-neighborhood-where-the-cost-stays"></a>

$$
{\mathfrak m}(f')\le2M
    \qquad\text{if } f'\in{{\mathcal A_N}}^2,\quad
                           {\left\|f'-f\right\|_{\infty}}\le r(M).
\tag{38.1.5}
$$

 Here and below rows and columns use the maximum of the entry norms. Every row in this neighborhood admits an ordinary disk solution of norm at most $K=K(\delta_0)$ by Carleson's theorem [[11]](../references.md#ref-carleson-corona). The finite bound at fixed $N$ also shows that $N\to\infty$ when the starting costs tend to infinity.

This step explains the function ${\mathcal T}$ in [(38.1.2)](#equation-powers-and-measures-a-necessary-condition-for-failure). Other decreasing radii work when the corresponding sum over doublings has a tail tending to zero.

<a id="subsection-powers-and-measures-two-solutions-and-their-determinant"></a>

### (iii) Two solutions and their determinant

Let $h$ be an ordinary disk solution for $f$ of norm at most $K$. Set $J_f=(-f_2,f_1)^{\mathsf T}$. For any solution $G$ in ${\mathcal A_N}$ there is a scalar $u\in H^\infty({\mathbb D})$ with

$$
G=h+J_f u,\qquad u=\det(h,G).
$$

 Indeed the difference belongs to the kernel of $f$, and $\det(h,J_f)=1$. Replacing $G$ by any other algebra solution changes $u$ by an element of ${\mathcal A_N}$, as is seen by taking the determinant of the two algebra solutions. Conversely any such change in $u$ is possible.

In the quotient $X=H^\infty({\mathbb D})/{\mathcal A_N}$ use brackets for classes. Choose $G$ so that $u$ has least norm $D=\left\|[u]\right\|_X$. A minimizing sequence has a locally convergent subsequence preserving the prescribed Taylor coefficients. Thus

<a id="equation-powers-and-measures-two-solutions-and-their-determinant"></a>

$$
M\le K+2D,\qquad D\le 2KM,\qquad {\left\|G\right\|_{\infty}}\le K+2D .
\tag{38.1.6}
$$

 For the middle inequality compare with solutions of cost tending to $M$. In particular $D\to\infty$.

The extremal calculation in [§38.3(viii)](#subsection-rotation-bounds-attaining-the-distance) gives

<a id="equation-powers-and-measures-two-solutions-and-their-determinant-2"></a>

$$
u=D B,\qquad {\left\|B\right\|_{\infty}}=\Delta(B)=1,
               \qquad \deg B\le d
\tag{38.1.7}
$$

 with $B$ a finite Blaschke product. We recall the main reason. A norming functional for this class can be written as the coefficient of order $d$ in the product with a unit vector $a\in H^1_{{\Lambda_N}}$. This uses $j\notin{\Lambda_N}$ exactly when $d-j\in{\Lambda_N}$, and normal families give attainment. Equality forces $aB=t^d|a|$ on the circle and $|B|=1$ there almost everywhere. The real function $|a|$ has degree at most $d$. Factoring it as $|q|^2$ with $q$ outer of degree at most $d$ gives $a=I q^2$ with $I$ inner, and $IBq=t^d\bar q$ on the circle. The latter is a polynomial trace, proving [(38.1.7)](#equation-powers-and-measures-two-solutions-and-their-determinant-2).

<a id="subsection-powers-and-measures-differentiating-a-bounded-quotient-class"></a>

### (iv) Differentiating a bounded quotient class

Use the row $L=(G_2,-G_1)/D$. It satisfies

$$
L G=0,\qquad L h=B,\qquad {\left\|L\right\|_{\infty}}\le3
$$

 for large $D$. For $i=1,2$ let $e_i$ be the coordinate row and put

$$
f_{s,v}=f+s L+v e_i,\qquad
      h_{s,v}=\frac{h}{1+sB+v h_i}.
$$

 On $|s|,|v|\le 2\rho$, where $\rho=r(M)/16$, [(38.1.5)](#equation-powers-and-measures-a-neighborhood-where-the-cost-stays) applies, and $h_{s,v}$ solves the ordinary disk equation with norm at most $2K$, for large $M$.

Choose any algebra solution $Y$ at $(s,v)$ and set

$$
U(s,v)=[\det(h_{s,v},Y)]\ \in X .
$$

 The class is independent of $Y$ as above. Using [(38.1.5)](#equation-powers-and-measures-a-neighborhood-where-the-cost-stays) we obtain $\left\|U(s,v)\right\|_X\le8KM$. The class is holomorphic on the open parameter bidisk. Indeed a fixed solution $Y_0$ at one point can be continued locally by $Y_0/(f_{s,v}Y_0)$, using a geometric series in the algebra. This construction also works where $G$ itself cannot be continued by the same formula.

Near $v=0$, $G/(1+v G_i)$ is an algebra solution since $LG=0$. There one has the exact identity

$$
U(s,v)=\left[\frac{D B}{(1+s B+v h_i)(1+v G_i)}\right].
$$

 In particular

<a id="equation-powers-and-measures-differentiating-a-bounded-quotient-class"></a>

$$
\partial_v U(s,0)=
       -D\left[\frac{B G_i}{1+sB}+\frac{B h_i}{(1+sB)^2}\right].
\tag{38.1.8}
$$

 We only use the displayed representative to differentiate at zero. The bound on the *class* is available on the larger bidisk of radii $2\rho$, even if the displayed representative has poles there. This is what permits the next estimate.

<a id="subsection-powers-and-measures-where-the-factor-comes-from"></a>

### (v) Where the factor $D^{-1}$ comes from

For $j\ge2$ the coefficient of $s^{j-2}$ in [(38.1.8)](#equation-powers-and-measures-differentiating-a-bounded-quotient-class), up to sign, is

$$
D[B^{j-1}(G_i+(j-1)h_i)]
          =D^2[(J_f)_i B^j]+jD[h_i B^{j-1}].
$$

 Cauchy's estimate on the two circles of radius $\rho$ gives

<a id="equation-powers-and-measures-where-the-factor-comes-from"></a>

$$
D^2\Delta((J_f)_i B^j)
                       \le8KM\,\rho^{-(j-1)}+jKD .
\tag{38.1.9}
$$

 Use [(38.1.6)](#equation-powers-and-measures-two-solutions-and-their-determinant) and $\rho^{-1}=16{\mathcal T}(M)$. For $j=1$ use $D(J_f)_i B=G_i-h_i$ directly. Together the two entries give [(38.1.2)](#equation-powers-and-measures-a-necessary-condition-for-failure), with constants depending only on the initial lower bound. Finally replace $f$ by $f/2$. This restores the unit bound, gives $\delta_*=\delta_0/4$ in [(38.1.1)](#equation-powers-and-measures), and only doubles the cost. The selected $D,B$ are unchanged. This proves [Theorem 38.1.1](#theorem-a-necessary-condition-for-failure). $\square$

**Testing disk algebra functions of $B$.** For any fixed complex polynomial $P$, [(38.1.2)](#equation-powers-and-measures-a-necessary-condition-for-failure) gives

$$
\varepsilon_f(P(B))\longrightarrow0
$$

 along the same sequence. By uniform approximation the conclusion holds for every function $P$ continuous on ${\overline{\mathbb D}}$ and holomorphic inside. Convergence is uniform for $P$ in each norm-compact subset of that algebra, by a finite net and contractivity of evaluation at $B$. It is also uniform over the unit ball of functions holomorphic on a fixed larger disk and bounded there by one, by normal families.

**Quantitative interpretation.** A test involving powers up to a fixed $k$ can be used in place of the first power alone since the maximum in [(38.1.4)](#equation-powers-and-measures-a-necessary-condition-for-failure-3) can only increase. Estimate [(38.1.9)](#equation-powers-and-measures-where-the-factor-comes-from) supplies a mechanism for controlling higher powers without multiplying by a large algebra solution repeatedly. The estimate is useful for the range [(38.1.3)](#equation-powers-and-measures-a-necessary-condition-for-failure-2). It does not bound all powers uniformly as $j\to\infty$.

<a id="subsection-powers-and-measures-high-powers-of-any-disk-map"></a>

### (vi) High powers of any disk map

For the rest of this section keep [(38.1.1)](#equation-powers-and-measures) with arbitrary fixed $m$. Let $B$ be any finite Blaschke product with $\Delta(B)=1$. Use a probability $d\mu=|q|^2dm$, where $dm$ is normalized arc length and $q$ is a polynomial of degree at most $d$, such that

<a id="equation-powers-and-measures-high-powers-of-any-disk-map"></a>

$$
\int\bar B\,a\,d\mu=0\qquad(a\in{\mathcal A_N}).
\tag{38.1.10}
$$

 Such a probability always exists by the argument in [§38.1(iii)](#subsection-powers-and-measures-two-solutions-and-their-determinant). Write $\varepsilon=\varepsilon_f(B)$. The constants in what follows depend only on $m,\delta$, unless specified. Use $0<\alpha<1$ from the power saving in [§8.5(i)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum), and put

$$
\eta_l=C\varepsilon (1+\log(N/l))^\alpha,\qquad 1\le l\le N .
$$

<a id="theorem-high-powers-of-any-disk-map"></a>

#### Theorem 38.1.2.

 For $p\in{\mathcal A_N},\ {\left\|p\right\|_{\infty}}\le1,\ \operatorname{ord}_0 p\ge Nl$,

<a id="equation-powers-and-measures-high-powers-of-any-disk-map-2"></a>

$$
\boxed{\quad\left|\int p\,a\,d\mu\right|\le
                   \eta_l\int |a|\,d\mu\qquad(a\in{\mathcal A_N}).\quad}
\tag{38.1.11}
$$

 This applies to $p=\phi^l$ for every $\phi\in{\mathcal A_N}$ bounded by one with $\phi(0)=0$.

For the proof use [(38.3.11)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff). With $S_R$ a smooth cutoff equal to one through degree $R$ and zero from degree $2R$ onwards, it gives

$$
\Delta((I-S_R)h)\le C\varepsilon_f(h)
       (1+\log(1+N(N+1)/R))^\alpha\qquad(R\ge1).
$$

 At $R=Nl/2$ the cutoff kills $pB$, and $\varepsilon_f(pB)\le\varepsilon$ by multiplication. Thus $\Delta(pB)\le\eta_l$. In $\int \bar B\,(pB)a\,d\mu$ subtract any algebra approximant to $pB$, using [(38.1.10)](#equation-powers-and-measures-high-powers-of-any-disk-map). Taking the infimum gives [(38.1.11)](#equation-powers-and-measures-high-powers-of-any-disk-map-2). $\square$

The right side of [(38.1.11)](#equation-powers-and-measures-high-powers-of-any-disk-map-2) uses a weighted integral of the test function. This makes a positive change of measure possible.

<a id="subsection-powers-and-measures-changing-the-probability-on-the-circle"></a>

### (vii) Changing the probability on the circle

Let ${\mathcal H}$ be the closure of ${\mathcal A_N}$ in $L^2(\mu)$. Take $p$ as in [Theorem 38.1.2](#theorem-high-powers-of-any-disk-map) with the additional assumption that $p$ is inner. Then $p{\mathcal H}$ is closed, and [(38.1.11)](#equation-powers-and-measures-high-powers-of-any-disk-map-2) gives $\left\|P_{p{\mathcal H}}1\right\|_2\le\eta_l$, since multiplication by $p$ is an isometry. Suppose $\eta_l<1$. Set

$$
h=1-P_{p{\mathcal H}}1,\qquad
                       d\nu=\frac{|h|^2}{\left\|h\right\|_2^2}\,d\mu .
$$

 The probability $\nu$ satisfies

<a id="equation-powers-and-measures-changing-the-probability-on-the-circle"></a>

$$
\begin{aligned}
      &\int p\,a\,d\nu=0\qquad(a\in{\mathcal A_N}),\\
      &\left\|\nu-\mu\right\|_{\rm TV}\le2\eta_l .
 \end{aligned}
\tag{38.1.12}
$$

 Here total variation means the full mass of the variation measure. Indeed $pah\in p{\mathcal H}$ whereas $h\perp p{\mathcal H}$. For the distance put $g=h/\left\|h\right\|_2$, so that $\langle g,1\rangle=\left\|h\right\|_2$. Then

$$
\int\big||g|^2-1\big|\,d\mu\le\left\|g-1\right\|_2\left\|g+1\right\|_2
          =2\sqrt{1-\left\|h\right\|_2^2}\le2\eta_l .
$$

**A joint constraint.** For $p=Z^l$ this gives

<a id="equation-powers-and-measures-changing-the-probability-on-the-circle-2"></a>

$$
\int Z^i W^j\,d\nu=0\qquad(i\ge l,\ j\ge0).
\tag{38.1.13}
$$

 Thus the $Z$ marginal has a nonnegative trigonometric polynomial density of degree at most $l-1$. The law of $(Z^l,Z^l W)$ under $\nu$ represents the origin on the bidisk algebra, since every nonconstant analytic monomial integrates to zero. In this assertion there is a single probability for all the moments. Interchanging $Z,W$ can give a different probability. When $\eta_l\ge1$, Haar measure on the original circle also gives [(38.1.12)](#equation-powers-and-measures-changing-the-probability-on-the-circle)–[(38.1.13)](#equation-powers-and-measures-changing-the-probability-on-the-circle-2) in the case $p=Z^l$.

<a id="subsection-powers-and-measures-bounds-for-the-outer-factor-at-every-scale"></a>

### (viii) Bounds for the outer factor at every scale

Let $\phi\in{\mathcal A_N}$ be bounded by one and satisfy $\phi(0)=0$. Take the distribution of its boundary values under $\mu$, replacing each value inside the disk by its harmonic measure on ${\mathbb T}$. Call the resulting probability $\lambda$. If $\phi$ is inner this is the ordinary image measure. Then

$$
d\lambda=|r|^2 dm,\qquad r(\zeta)=\sum_{j\ge0}r_j\zeta^j
$$

 for an outer polynomial $r$ of degree at most $\lfloor d/N\rfloor$ with $r_0>0$. Moreover the *same* polynomial satisfies

<a id="equation-powers-and-measures-bounds-for-the-outer-factor-at"></a>

$$
\boxed{\quad \sum_{j\ge l}|r_j|^2
                           \le\eta_l^2\qquad(1\le l\le N).\quad}
\tag{38.1.14}
$$

Indeed $\int\zeta^j\,d\lambda=\int\phi^j\,d\mu=0$ for $Nj>d$, since $\mu$ has density of degree at most $d$. The density of $\lambda$ and its factor follow by Fourier uniqueness and Fejér–Riesz. For every polynomial $a$, [(38.1.11)](#equation-powers-and-measures-high-powers-of-any-disk-map-2) gives

$$
\left|\int \zeta^l a(\zeta)\,d\lambda\right|
      \le\eta_l\int |a(\phi)|\,d\mu
      \le\eta_l\left\|a\right\|_{L^2(\lambda)} .
$$

 The last inequality follows from subharmonicity of $|a|^2$ and Cauchy–Schwarz. Multiplication by $r$ turns the left side into $|\langle ar,P_+(\bar\zeta^l r)\rangle_{H^2}|$. Since polynomial multiples of $r$ are dense in $H^2$ by outerness, this proves [(38.1.14)](#equation-powers-and-measures-bounds-for-the-outer-factor-at). $\square$

In particular if $Q_l=\sum_{0\le j<l}r_j\zeta^j$, one has

<a id="equation-powers-and-measures-bounds-for-the-outer-factor-at-2"></a>

$$
\left\|\lambda-|Q_l|^2 dm\right\|_{\rm TV}\le2\eta_l,\qquad
   \lambda(E)\le\left(\sqrt{l\,m(E)}+\eta_l\right)^2
\tag{38.1.15}
$$

 for all Borel sets $E\subset{\mathbb T}$, by Cauchy–Schwarz and ${\left\|Q_l\right\|_{\infty}}\le\sqrt{l}$.

<a id="subsection-powers-and-measures-many-short-arcs-at-once"></a>

### (ix) Many short arcs at once

A useful consequence is a bound uniform over *sets* of a given length. For $1\le R\le N,\ 1\le D_0\le N/R$, if $m(E)\le R/N$, then [(38.1.15)](#equation-powers-and-measures-bounds-for-the-outer-factor-at-2) gives

<a id="equation-powers-and-measures-many-short-arcs-at-once"></a>

$$
\lambda(E)\le
       C\big[D_0^{-1}+\varepsilon^2(1+\log(D_0 R))^{2\alpha}\big].
\tag{38.1.16}
$$

 Take $l=\lfloor N/(D_0 R)\rfloor$, which is at least $N/(2D_0 R)$. No bound on the number of components of $E$ is needed. Thus along any sequence with $\varepsilon\to0$, if $\varepsilon(1+\log R)^\alpha\to0$, the masses in [(38.1.16)](#equation-powers-and-measures-many-short-arcs-at-once) tend uniformly to zero. In fact $N/R$ must then tend to infinity by [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2), and $D_0$ can tend to infinity slowly.

For instance [(38.1.16)](#equation-powers-and-measures-many-short-arcs-at-once) applies to each of the two coordinate marginals, and to the image of the joint probability by

$$
\phi(t)=W(t)^k\,\theta(Z(t)),\qquad k\ge1,
$$

 for any disk inner function $\theta$. The bound is independent of $k,\theta$. Thus it controls neighborhoods of sets on the torus of the form $W^k=\overline{\theta(Z)}$ in boundary values.

**An additional calculation.** If $\phi\in{\mathcal A_N}$ has order at least $Nl$ then the same proof as for [(38.1.14)](#equation-powers-and-measures-bounds-for-the-outer-factor-at), now testing $p=\phi$, gives $\sum_{j\ge1}|r_j|^2\le\eta_l^2$. Consequently

$$
\left\|\lambda-dm\right\|_{\rm TV}\le2\eta_l,\qquad
   \int_{\mathbb T} -\log|r|^2\,dm
               \le-\log(1-\eta_l^2)\quad(\eta_l<1).
$$

 For the first inequality use $\left\|r-1\right\|_2\left\|r+1\right\|_2$, as in [§38.1(vii)](#subsection-powers-and-measures-changing-the-probability-on-the-circle). For the second use the outer mean formula at zero. These estimates do not impose absolute continuity of the joint law on the two-dimensional torus. Indeed the original law is always carried by $W^N=Z^{N+1}$.

<a id="subsection-powers-and-measures-a-tube-around"></a>

### (x) A tube around $W^k=\theta(Z)$

Here we treat the graph with $\theta(Z)$ in place of its complex conjugate. The estimate in this direction excludes concentration of almost the whole probability in one tube.

<a id="theorem-a-tube-around"></a>

#### Theorem 38.1.3.

 Fix $k\ge1$. For some $c_k>0,\ C_k<\infty$ depending only on $m,\delta,k$, every holomorphic disk function $\theta$ of norm at most one satisfies

<a id="equation-powers-and-measures-a-tube-around"></a>

$$
\boxed{\quad
  \mu\{|W^k-\theta(Z)|\le R/N\}
       \le1-c_k+C_k\varepsilon(1+\log R)^\alpha
                  \qquad(1\le R\le N).\quad}
\tag{38.1.17}
$$

 The same holds with $Z,W$ interchanged. All functions here are taken in their radial boundary values. The boundary exceptional sets are null for $\mu$.

**First step.** Fix a large constant $a$, to be chosen in terms of $m,\delta,k$. Use $r=\exp(-a R/(N(N+1)))$. By [(38.3.2)](#equation-rotation-bounds-how-much-does-substitution-change-the),

$$
\Delta(B(r\,\cdot)-B)\le C\varepsilon(1+\log(1+aR))^\alpha .
$$

 Also $\Delta(f_i(r\,\cdot)B(r\,\cdot))\le\varepsilon$ by dilation. Since $f_i(r\,\cdot)\in{\mathcal A_N}$, we obtain from [(38.1.10)](#equation-powers-and-measures-high-powers-of-any-disk-map)

<a id="equation-powers-and-measures-a-tube-around-2"></a>

$$
\left|\int f_i(rt)g(t)\,d\mu(t)\right|
      \le C\varepsilon(1+\log(1+aR))^\alpha\int |g|\,d\mu
                                            \quad(g\in{\mathcal A_N}).
\tag{38.1.18}
$$

 Indeed subtract algebra approximants to $f_i(r\,\cdot)B$ after inserting $B\bar B$.

We will construct a column $g\in{{\mathcal A_N}}^m$, bounded by a constant depending only on $m,\delta,k$, such that

<a id="equation-powers-and-measures-a-tube-around-3"></a>

$$
|1-f(rt)g(t)|\le1/2 \quad\text{on the tube in (38.1.17)}.
\tag{38.1.19}
$$

 All subsequent bounds on columns will be independent of $a$ once $a$ is sufficiently large.

<a id="subsection-powers-and-measures-a-polynomial-on-a-larger-bidisk"></a>

### (xi) A polynomial on a larger bidisk

We may assume $N$ sufficiently large in terms of $m,\delta,k$. For bounded $N$, [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2) applied to $B$ bounds $\varepsilon$ from below, so a larger $C_k$ suffices.

Choose a small $\gamma>0$ in terms of $\delta$, and $J=\lfloor\gamma N^2\rfloor$. Apply a de la Vallée Poussin cutoff in $t$, equal to one through $J$ and zero from $2J$ onwards, of norm at most three. The result has the form $P(Z,W)$ with $P$ a polynomial row of total degree at most $2\gamma N$, since every retained index comes from ${\Lambda_N}$. The sampling bound [(28.9.5)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk) of [§28.9(iii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-separating-the-two-radii) gives ${\left\|P\right\|_{\infty}}\le6$ on the bidisk if $\gamma$ is small enough. For $|t|\le r$ the error is bounded by

$$
|f_i(t)-P_i(t^N,t^{N+1})|\le 4r^J
                            \le 4\exp(-a\gamma R/4)=:\tau .
$$

 The first bound uses the vanishing order of the difference. The same error holds in the two averages [(38.1.1)](#equation-powers-and-measures) on $|t|\le r$.

Define $u=r^N,\ v=r^{N+1}$ and $P_0(z,w)=P(uz,vw)$. Inequality [(28.9.6)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk-2) in [§28.9(iii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-separating-the-two-radii) now gives

<a id="equation-powers-and-measures-a-polynomial-on-a-larger-bidisk"></a>

$$
\max_i |P_{0,i}(z,w)|\ge\delta-\tau-C\gamma
                                    \ge\delta/2\quad(z,w\in{\mathbb D}),
\tag{38.1.20}
$$

 on first choosing $\gamma$ small, then $a$ large. By continuity this holds on the closed bidisk. The point of the construction is that $P_0$ is bounded by 6 even for $|z|\le1,\ |w|\le1/v$, where

$$
1/v=\exp(aR/N).
$$

 Also ${\left\|P_0(Z,W)-f(r\,\cdot)\right\|_{\infty}}\le\tau$.

<a id="subsection-powers-and-measures-a-disk-equation-with-rows"></a>

### (xii) A disk equation with $k$ rows

Put $S(z)e_j=e_{j+1}$ for $0\le j<k-1$, and $S(z)e_{k-1}=\theta(z)e_0$ on $\mathbb C^k$. The matrix represents multiplication by $w$ modulo $w^k-\theta(z)$ on the coefficient vectors in degrees $0,\ldots,k-1$.

For a disk polynomial $b$, write $b(w)=\sum_{j=0}^{k-1}w^j b_j(w^k)$. Averaging rotations by $k$-th roots with the corresponding characters gives ${\left\|b_j\right\|_{\infty}}\le{\left\|b\right\|_{\infty}}$, by division by $w^j$. Hence ${\left\|b(S(z))\right\|}\le k{\left\|b\right\|_{\infty}}$ by contraction of $S(z)$. This calculation also applies by uniform approximation to disk algebra functions.

The analytic matrix row $T(z)=(P_{0,i}(z,S(z)))_{1\le i\le m}$ has norm bounded in terms of $m,k$ and admits at every $z$ a right inverse bounded in terms of $m,\delta,k$. Indeed use [(38.1.20)](#equation-powers-and-measures-a-polynomial-on-a-larger-bidisk) and the disk theorem in $w$ for this fixed $z$. The solution can be taken in the disk algebra with twice the bound, by dilating slightly and dividing by the resulting pairing with the polynomial row. Substitute $S(z)$.

Consequently $T T^*\ge c I_k$ pointwise for a fixed $c>0$. Cauchy–Binet bounds the sum of squares of the absolute values of the maximal minors below by $c^k$. Apply the scalar disk corona theorem to this finite row of minors, and use the corresponding adjugates with zero rows inserted in the unused positions. The sum weighted by the scalar corona solution gives a bounded analytic right inverse. Apply it to $e_0$ and read each successive block of length $k$ as coefficients in $w$. This gives a column $Y(z,w)$ of degree at most $k-1$ in $w$, with coefficients bounded by $C(m,\delta,k)$ on the $z$ disk, such that

<a id="equation-powers-and-measures-a-disk-equation-with-rows"></a>

$$
1-P_0Y=(w^k-\theta(z))\,Q(z,w).
\tag{38.1.21}
$$

 Here $Q$ is a polynomial in $w$ with analytic coefficients in $z$, by division by the monic polynomial. This includes multiple roots.

<a id="subsection-powers-and-measures-the-width-of-the-tube"></a>

### (xiii) The width of the tube

For fixed $z\in{\mathbb D}$ take $|w|=s=1/v=\exp(aR/N)>1$ in [(38.1.21)](#equation-powers-and-measures-a-disk-equation-with-rows). The left side has magnitude at most $C s^{k-1}$, and the divisor has magnitude at least $s^k-1$. The maximum principle therefore gives, on the unit bidisk,

$$
|Q|\le \frac{C s^{k-1}}{s^k-1}
                 \le\frac{C}{s-1}\le \frac{C N}{aR}.
$$

 All these constants can depend on $m,\delta,k$. Put $g(t)=Y(Z,W)$, which belongs to ${{\mathcal A_N}}^m$. On the tube in [(38.1.17)](#equation-powers-and-measures-a-tube-around) the radial limit of [(38.1.21)](#equation-powers-and-measures-a-disk-equation-with-rows) gives

$$
|1-f(rt)g(t)|\le C/a+C\tau .
$$

 Choose $a$ so large that this is at most $1/2$, proving [(38.1.19)](#equation-powers-and-measures-a-tube-around-3). For the reversed coordinates the proof uses $1/u$ in place of $1/v$, with the exponent $aR/(N+1)$ in place of $aR/N$.

**Using positivity.** On the whole circle $|1-f(rt)g(t)|\le K$ for some fixed $K\ge1$. If the mass of the tube is $b$, then [(38.1.18)](#equation-powers-and-measures-a-tube-around-2)–[(38.1.19)](#equation-powers-and-measures-a-tube-around-3) give

$$
1\le C_k\varepsilon(1+\log R)^\alpha+b/2+K(1-b) .
$$

 Solving for $b$ gives [(38.1.17)](#equation-powers-and-measures-a-tube-around). $\square$

**What remains.** If the two-entry estimate fails then [(38.1.2)](#equation-powers-and-measures-a-necessary-condition-for-failure), [(38.1.11)](#equation-powers-and-measures-high-powers-of-any-disk-map-2), [(38.1.14)](#equation-powers-and-measures-bounds-for-the-outer-factor-at) and [(38.1.17)](#equation-powers-and-measures-a-tube-around) all hold along one sequence. The bounds on the measures concern the angular scales where $\varepsilon(1+\log R)^\alpha$ is small. There is no conclusion that those measures must be concentrated on one of the graphs tested above. The higher powers in [(38.1.2)](#equation-powers-and-measures-a-necessary-condition-for-failure) give additional tests, yet their number still depends on the unknown size of ${\mathfrak m}(f)$. Proving [(38.1.4)](#equation-powers-and-measures-a-necessary-condition-for-failure-3), or producing an actual sequence violating it, remains an open step in this argument.

<a id="section-powers-and-projections"></a>

## 38.2. Powers and projections

Compare the full norming cost of a polynomial row with the costs on the two kinds of slice. Intersection of two measurable sets models projection onto a product of powers up to an error given by that comparison. The same error bounds the change when both powers double.

Let $F$ be a polynomial row of length $m$, with $\delta\le |F|\le1$ on the bidisk. Use Euclidean norms and the bidisk algebra $A={A(\mathbb D^2)}$. Put

$$
M=\inf_{FG=1}{\left\|G\right\|_{\infty}},\quad
     K_z=\sup_{\substack{a\in{\mathbb D}\\ \nu\in\mathcal M_z(a)}}
                  \inf_{FG=1}\left\|G\right\|_{L^2(\nu)} .
$$

 Use $G\in A^m$. Here $\mathcal M_z(a)$ consists of probabilities on $\mathbb T^2$ annihilating $(z-a)A$. Define $K_w$ by symmetry.

Choose a probability $\mu$ on $\mathbb T^2$ witnessing the full cost as in [(38.2.5)](#equation-powers-and-projections-the-identity-used-for-every-power) below. On ${\mathcal H}=\overline A^{L^2(\mu)}$ let $P_{n,l}$ be orthogonal projection onto $z^n w^l{\mathcal H}$. Write $S(n,l)=\left\|P_{n,l}1\right\|_2^2$ and $\eta=\max(K_z,K_w)/M$.

<a id="theorem-powers-and-projections"></a>

#### Theorem 38.2.1.

 There are measurable sets $E_n,D_l$ on $\mathbb T^2$, with $E_0=D_0=\mathbb T^2$, such that for all integers $n,l\ge0$

<a id="equation-powers-and-projections"></a>

$$
\boxed{\quad
    \left\|P_{n,l}1-\mathbf 1_{E_n\cap D_l}\right\|_2^2
       +\big|S(n,l)-\mu(E_n\cap D_l)\big|\le C\eta .
       \quad}
\tag{38.2.1}
$$

 Moreover

<a id="equation-powers-and-projections-2"></a>

$$
0\le S(n,l)-S(2n,2l)\le C\eta .
\tag{38.2.2}
$$

 All constants are absolute. For the first coordinate alone use $K_z/M$. The estimates are simultaneous over all powers.

Thus an extremal row with large $M$ either has a large restricted weighted cost or exhibits approximate set intersections in [(38.2.1)](#equation-powers-and-projections). The additive errors can accumulate over arbitrarily many scales. The result does not settle the full corona problem.

<a id="subsection-powers-and-projections-two-inner-functions-and-two-costs"></a>

### (i) Two inner functions and two costs

Let $p\in A$ be nonconstant and unimodular on $\mathbb T^2$. Define $\mathcal M_p(a)$ and $K_p$ by replacing $z$ by $p$ in the definition in [§38.2](#section-powers-and-projections). Also put

$$
J_p=\sup_{a\in{\mathbb D}}\ \inf\left\{{\left\|V\right\|_{\infty}}:
    V\in A^m,\quad 1-FV\in(p-a)A,\quad {\left\|1-FV\right\|_{\infty}}\le1\right\}.
$$

 Both $K_p,J_p$ are at most $M$, by using solutions for 1. Put

<a id="equation-powers-and-projections-two-inner-functions-and-two-costs"></a>

$$
\eta_p=\min\{K_p/M,\sqrt{J_p/M}\}.
\tag{38.2.3}
$$

 The $J_p$ test allows an error of norm one in the equation, subject to divisibility. A relaxation to norm $1+s$ with ${\left\|V\right\|_{\infty}}\le B$ gives $J_p\le(B+sM)/(1+s)$ if available at all centers. Indeed replace $V$ by $(V+sG)/(1+s)$ and take an infimum over solutions $G$ for 1.

<a id="theorem-two-inner-functions-and-two-costs"></a>

#### Theorem 38.2.2.

 For any two functions $p,q$ of this kind, including $p=q$, [Theorem 38.2.1](#theorem-powers-and-projections) holds with

$$
P_{n,l}=\operatorname{proj}_{p^n q^l{\mathcal H}},\qquad
         \eta=\max(\eta_p,\eta_q).
$$

 The sets for the first factor can be chosen using $p$ alone and the same holds for $q$. In a bound involving just the first factor one may use $\eta_p$. There are $T_n\in p A$, ${\left\|T_n\right\|_{\infty}}\le1$, satisfying

<a id="equation-powers-and-projections-two-inner-functions-and-two-costs-2"></a>

$$
\left\|T_n-\mathbf 1_{E_n}\right\|_2^2\le C\eta_p
                                   \qquad(n\ge1).
\tag{38.2.4}
$$

 The $L^2$ norms without a measure always use $\mu$. The same assertion holds for the second factor. We do not require the sets to be literally nested. We give a quantitative estimate for their failure of nesting.

<a id="subsection-powers-and-projections-the-identity-used-for-every-power"></a>

### (ii) The identity used for every power

There is a solution in $A^m$. Indeed the characters of $A$ are evaluations on the closed bidisk, by polynomial density. The maximal ideal theorem applies. The value of $M$ is unchanged if bounded holomorphic solutions on the open bidisk are allowed. Dilate such a column slightly towards zero and divide it by its new pairing with $F$, uniformly close to 1.

Choose a norm-one functional on $A^m$ vanishing on $\ker F$ and taking value $M$ on the solutions for 1. It exists by Hahn–Banach on the quotient. Extend it to continuous columns on $\mathbb T^2$ and use its polar decomposition, writing it as $U\mapsto\int g^*U{\,d}\mu$, with $\mu$ a probability and $|g|=1$ almost everywhere. For a minimizing sequence $G_j$, expanding the squared difference shows $G_j/M\to g$ in $L^2(\mu)$. Thus for all $V\in A^m$ and $h\in{\mathcal H}$,

<a id="equation-powers-and-projections-the-identity-used-for-every-power"></a>

$$
\int (FV)h{\,d}\mu=\frac1M\int g^* Vh{\,d}\mu.
\tag{38.2.5}
$$

 For $h\in A$ apply the functional to $Vh-(FV)hG_j$ and take the limit. Use density for the rest. The proof only uses [(38.2.5)](#equation-powers-and-projections-the-identity-used-for-every-power) with $|g|\le1$.

**A first check.** If $u=1-P_{1,0}1$ in the notation of [Theorem 38.2.2](#theorem-two-inner-functions-and-two-costs), then $|u|^2\mu$ annihilates $p A$ because $u\perp p{\mathcal H}$. Apply [(38.2.5)](#equation-powers-and-projections-the-identity-used-for-every-power) with $h=u$ and a solution for 1 nearly minimizing against this measure. It gives

$$
\left\|u\right\|_2^2\le (K_p/M)\left\|u\right\|_2 .
$$

 In particular $S(1,0)\ge1-(K_p/M)^2$. The main argument uses a varying kernel in place of 1 before projecting. This will handle large exponents without paying a factor for the number of zeros.

<a id="subsection-powers-and-projections-a-schur-function-from-the-weighted-cost"></a>

### (iii) A Schur function from the weighted cost

Write $\beta_a(t)=(t-a)/(1-\bar a t)$. For each $a\in{\mathbb D}$ we will use $\varphi\in\beta_a(p) A,\ V\in A^m$ with

<a id="equation-powers-and-projections-a-schur-function-from-the-weighted"></a>

$$
1-\varphi=FV,\qquad {\left\|\varphi\right\|_{\infty}}\le1.
\tag{38.2.6}
$$

 If $J_p$ gives the minimum in [(38.2.3)](#equation-powers-and-projections-two-inner-functions-and-two-costs), require ${\left\|V\right\|_{\infty}}\le2J_p$. Otherwise require

<a id="equation-powers-and-projections-a-schur-function-from-the-weighted-2"></a>

$$
|V|^2\le4 K_p^2(1-|\varphi|^2).
\tag{38.2.7}
$$

 Here $J_p\ge1$, as $p$ takes the value 0 on the closed bidisk. Indeed otherwise $1/p\in A$ has norm one, forcing constancy. Likewise $K_p\ge1$ by taking harmonic measure in each coordinate at a point where $p=0$, using a point mass for a boundary coordinate.

For [(38.2.7)](#equation-powers-and-projections-a-schur-function-from-the-weighted-2) take $K_p<L<2K_p$. There is a solution $FG=1$ and a function $H\in L^2+(p-a)A$, with $L^2$ here the constant, satisfying $|G|^2<{\operatorname{Re}} H$ on the closed bidisk. Indeed in $C(\mathbb T^2,\mathbb R)$ take all majorants of $|G|^2+{\operatorname{Re}}((p-a)u)$ for such solutions and $u\in A$. This is a convex set. If it misses the open set of functions strictly below $L^2$, separation and upward closure give a separating positive measure. Normalize it to a probability. Varying $u$ places it in $\mathcal M_p(a)$, contradicting the definition of $K_p$. Use the maximum principle in each variable to extend the strict inequality. Set

$$
\varphi=\frac{H-L^2}{H+L^2},\qquad V=(1-\varphi)G .
$$

 This gives [(38.2.6)](#equation-powers-and-projections-a-schur-function-from-the-weighted) and [(38.2.7)](#equation-powers-and-projections-a-schur-function-from-the-weighted-2), with ${\left\|\varphi\right\|_{\infty}}<1$.

Choices can be taken Borel in $a$ and bounded on each parameter circle. From one center replace the factor $\beta_a(p)$ in $\varphi$ by $\beta_b(p)$ at nearby $b$. Add the old minus the new error times a fixed solution for 1 to $V$. Start with strict cost inequalities. The norm of $\varphi$ is unchanged on replacing its inner factor. Use a countable subcover and the first applicable choice.

<a id="subsection-powers-and-projections-a-cutoff-that-is-small-on-a-model-space"></a>

### (iv) A cutoff that is small on a model space

Put $t=\eta_p$, with $0<t\le1$. Define

$$
c=\frac{t\varphi}{1-(1-t)\varphi},\qquad
       W=\frac{V}{1-(1-t)\varphi},\qquad B=\beta_a(p).
$$

 Then $c\in BA,\ {\left\|c\right\|_{\infty}}\le1,\ 1-c=FW$. We have

<a id="equation-powers-and-projections-a-cutoff-that-is-small-on"></a>

$$
|W|\le 2M\big(t+\sqrt{t(1-|c|^2)}\big).
\tag{38.2.8}
$$

 For $J_p$ this follows from $J_p=Mt^2$. For $K_p=Mt$ use [(38.2.7)](#equation-powers-and-projections-a-schur-function-from-the-weighted-2) and

$$
|1-(1-t)\varphi|^2-t^2|\varphi|^2
                =t(1-|\varphi|^2)+(1-t)|1-\varphi|^2 .
$$

Multiplication by $B$ on ${\mathcal H}$ is isometric. If $v\in{\mathcal H}\ominus B{\mathcal H}$, then

<a id="equation-powers-and-projections-a-cutoff-that-is-small-on-2"></a>

$$
\left\|cv\right\|_2^2\le t\left\|v\right\|_2^2 .
\tag{38.2.9}
$$

 Indeed $\int c |v|^2{\,d}\mu=0$, and

$$
(2-t)|c|^2\le t+2(1-t){\operatorname{Re}} c
$$

 by $|\varphi|\le1$. This proves [(38.2.9)](#equation-powers-and-projections-a-cutoff-that-is-small-on-2).

**Two factors.** Use one or two of these constructions, with any of the functions and centers allowed above. Use subscripts $j$ and set

$$
B=\prod_j B_j,\quad c=\prod_j c_j,\quad
           W=\sum_j\left(\prod_{i<j} c_i\right)W_j .
$$

 Then $1-c=FW$ and [(38.2.8)](#equation-powers-and-projections-a-cutoff-that-is-small-on) holds with 2 replaced by 4 and $t$ by $\eta=\max_j t_j$, since $1-|c_j|^2\le1-|c|^2$. For two factors split the model space orthogonally into

$$
({\mathcal H}\ominus B_1{\mathcal H})\ \oplus\
                      B_1({\mathcal H}\ominus B_2{\mathcal H}).
$$

 By [(38.2.9)](#equation-powers-and-projections-a-cutoff-that-is-small-on-2) and the triangle inequality, $\left\|cv\right\|_2^2\le2\eta\left\|v\right\|_2^2$ on this space.

<a id="subsection-powers-and-projections-how-to-pair-with-the-extremal-vector"></a>

### (v) How to pair with the extremal vector

Let $k\in A$ satisfy $B\bar k\in A$ on the torus. The choice needed later is a product of normalized kernels

$$
k=\prod_j k_{a_j}(p_j),\qquad
      k_a(s)=\frac{\sqrt{1-|a|^2}}{1-\bar a s},
$$

 since $\beta_a(s)\overline{k_a(s)}=s k_a(s)$ on ${\mathbb T}$. With $B,c,W$ as in [§38.2(iv)](#subsection-powers-and-projections-a-cutoff-that-is-small-on-a-model-space) put

$$
y=\operatorname{proj}_{B{\mathcal H}} k,\qquad u=k-y,\qquad
                   L=\left\|k\right\|_2 .
$$

 The key estimate is

<a id="equation-powers-and-projections-how-to-pair-with-the-extremal"></a>

$$
\int(1-{\operatorname{Re}} c)|y|^2{\,d}\mu\le C\eta L^2,\qquad
                              \left\|cu\right\|_2^2\le2\eta L^2.
\tag{38.2.10}
$$

 Only the first estimate needs proof. Its left side $d$ is the real part of

$$
\int (1-c)y\bar k{\,d}\mu
       =\frac1M\int g^* W y\bar k{\,d}\mu .
$$

 Indeed $(1-c)y\perp u$. Also $y\bar k\in{\mathcal H}$ because $y\in B{\mathcal H}$, giving [(38.2.5)](#equation-powers-and-projections-the-identity-used-for-every-power). By [(38.2.8)](#equation-powers-and-projections-a-cutoff-that-is-small-on) for the product and $1-|c|^2\le2(1-{\operatorname{Re}} c)$,

$$
d\le 4\eta L^2+4\sqrt{2\eta d}\,L .
$$

 This implies [(38.2.10)](#equation-powers-and-projections-how-to-pair-with-the-extremal). In particular

<a id="equation-powers-and-projections-how-to-pair-with-the-extremal-2"></a>

$$
\left\|ck-y\right\|_2^2\le C\eta L^2 .
\tag{38.2.11}
$$

The inclusion $B\bar k\in A$ is essential to this argument. It permits a change of weight even though [(38.2.5)](#equation-powers-and-projections-the-identity-used-for-every-power) is known only with analytic test functions. In what follows we need a corresponding assertion with a real indicator in place of $c$.

<a id="subsection-powers-and-projections-making-the-scalar-error-real"></a>

### (vi) Making the scalar error real

For the individual factors use the sets

$$
A_j=\{|1-c_j|\le1/4\},\qquad
                       e=\prod_j\mathbf 1_{A_j}.
$$

 They depend on the centers. For one or two factors we have

<a id="equation-powers-and-projections-making-the-scalar-error-real"></a>

$$
\left\|y-e k\right\|_2^2\le C\eta L^2,\qquad
        \left|\left\|y\right\|_2^2-\int e|k|^2{\,d}\mu\right|\le C\eta L^2.
\tag{38.2.12}
$$

To see this, first $\int e |u|^2{\,d}\mu\le C\eta L^2$ by [(38.2.10)](#equation-powers-and-projections-how-to-pair-with-the-extremal), since $|c|\ge (3/4)^2$ on this set. We claim $\int(1-e)|y|^2{\,d}\mu\le C\eta L^2$. When $\eta>1/2$ this is immediate. Otherwise the inequality above [(38.2.9)](#equation-powers-and-projections-a-cutoff-that-is-small-on-2) rearranges to

$$
(1-t_j)|1-c_j|^2\le1-|c_j|^2\le2(1-{\operatorname{Re}} c).
$$

 Thus the claim follows from [(38.2.10)](#equation-powers-and-projections-how-to-pair-with-the-extremal). These two bounds prove the first part of [(38.2.12)](#equation-powers-and-projections-making-the-scalar-error-real).

**The mixed term.** To keep order $\eta$ in the second part, note that $\int\bar c u\bar y{\,d}\mu=0$, because $cy\in B{\mathcal H}$. Consequently

$$
\begin{aligned}
 \left|\int e u\bar y{\,d}\mu\right|
 &\le \int e |u|\,|1-c|\,|y|{\,d}\mu
                   +\int(1-e)|cu|\,|y|{\,d}\mu\\
 &\le C\eta L^2
\end{aligned}
$$

 by Cauchy–Schwarz, [(38.2.10)](#equation-powers-and-projections-how-to-pair-with-the-extremal) and the two preceding bounds. Expanding $|k|^2$ proves the second part of [(38.2.12)](#equation-powers-and-projections-making-the-scalar-error-real). The same estimates give

<a id="equation-powers-and-projections-making-the-scalar-error-real-2"></a>

$$
\int |e-c|^2 |k|^2{\,d}\mu\le C\eta L^2
\tag{38.2.13}
$$

 by [(38.2.11)](#equation-powers-and-projections-how-to-pair-with-the-extremal-2). $\square$

<a id="subsection-powers-and-projections-an-analytic-family-of-wandering-vectors"></a>

### (vii) An analytic family of wandering vectors

Use just $p$. Let $U$ be multiplication by $p$ on ${\mathcal H}$, ${\mathcal W}={\mathcal H}\ominus U{\mathcal H}$, and

$$
x_j=\operatorname{proj}_{{\mathcal W}} U^{*j}1,\qquad
                         X(a)=\sum_{j\ge0} a^j x_j .
$$

 The $U^j{\mathcal W}$ are orthogonal, and $U^j x_j$ is the projection of 1 onto the $j$-th of them. Hence $\sum\left\|x_j\right\|_2^2\le1$ and $X$ is analytic into ${\mathcal W}$. In particular, writing $S_p(n)=\left\|\operatorname{proj}_{p^n{\mathcal H}}1\right\|_2^2$,

<a id="equation-powers-and-projections-an-analytic-family-of-wandering-vectors"></a>

$$
S_p(n)-S_p(2n)=\sum_{j=n}^{2n-1}\left\|x_j\right\|_2^2 .
\tag{38.2.14}
$$

 We allow a unitary part $\bigcap_{n\ge0}U^n{\mathcal H}$.

The projection of $k_a(p)$ onto ${\mathcal H}\ominus\beta_a(p){\mathcal H}$ equals $k_a(p)X(a)$. Indeed the orthogonal sum of the $U^j{\mathcal W}$ identifies with $H^2({\mathcal W})$ by sending $U^j v$ to $t^j v$, and the component of 1 becomes $X(t)$. On this space use the ordinary kernel projection of $k_a X$ onto $k_a{\mathcal W}$. On the unitary part $\beta_a(U)$ is unitary, by the formula for the automorphism or the spectral theorem.

Write $P_a=|k_a|^2$ on the circle. By the first inequality of [(38.2.12)](#equation-powers-and-projections-making-the-scalar-error-real), since $1-e$ is real,

<a id="equation-powers-and-projections-an-analytic-family-of-wandering-vectors-2"></a>

$$
\int P_a(p)|{\operatorname{Im}} X(a)|^2{\,d}\mu
                \le C\eta_p \int P_a(p){\,d}\mu .
\tag{38.2.15}
$$

 It is important that $X$ takes values in one fixed space. If $v\in{\mathcal W}$ then $U^j v\perp v$ for $j>0$, so $\int P_a(p)|v|^2{\,d}\mu=\left\|v\right\|_2^2$ for every $a$.

<a id="subsection-powers-and-projections-a-bound-on-the-mass-in-each-octave"></a>

### (viii) A bound on the mass in each octave

Fix $a\in{\mathbb D}$ and put $d=(1-|a|)/4$. On $b=a+d\zeta$, $\zeta\in{\mathbb T}$, the weights $P_a,P_b$ are comparable by absolute constants. Apply [(38.2.15)](#equation-powers-and-projections-an-analytic-family-of-wandering-vectors-2) on that circle with this comparison. In $L^2(P_a(p)\mu)$ the first Fourier coefficient of ${\operatorname{Im}} X(a+d\zeta)$ is $d X'(a)/(2\mathrm i)$, because conjugation reverses Fourier indices. [§38.2(vii)](#subsection-powers-and-projections-an-analytic-family-of-wandering-vectors) therefore gives

<a id="equation-powers-and-projections-a-bound-on-the-mass-in"></a>

$$
(1-|a|)^2\left\|X'(a)\right\|_2^2
                  \le C\eta_p\int P_a(p){\,d}\mu .
\tag{38.2.16}
$$

 Here ${\operatorname{Im}}$ is the imaginary part of the scalar representative in $L^2(\mu)$. No real structure on the abstract wandering space is required.

Now take $a=r\xi$, $r=\exp(-1/(2n))$, and integrate in $\xi$ against normalized arc length $dm$. The mean of $P_a(p)$ is 1 at every point of the torus. Parseval yields

$$
(1-r)^2\sum_{j\ge1}j^2r^{2j-2}\left\|x_j\right\|_2^2\le C\eta_p.
$$

 For $n\le j<2n$ the coefficient of $\left\|x_j\right\|_2^2$ is bounded below by an absolute positive constant. This proves

<a id="equation-powers-and-projections-a-bound-on-the-mass-in-2"></a>

$$
0\le S_p(n)-S_p(2n)\le C\eta_p
                                 \quad(n\ge1).
\tag{38.2.17}
$$

 For the unitary part there is no difference to estimate. For positive integers $i,j$, monotonicity and doubling give

<a id="equation-powers-and-projections-a-bound-on-the-mass-in-3"></a>

$$
|S_p(i)-S_p(j)|\le
                   C\eta_p\big(1+|\log(i/j)|\big).
\tag{38.2.18}
$$

The proof uses both the small imaginary part and the fixed norm on all the Poisson weights. A real function that approximates $X(a)$ can vary with $a$. No derivatives of the approximating functions have been taken.

<a id="subsection-powers-and-projections-geometric-distributions-of-powers"></a>

### (ix) Geometric distributions of powers

For $s>0$ set $r=\exp(-1/(2s))$. Use the single-factor cutoff $c_a$ and indicator $e_a$ in [(38.2.12)](#equation-powers-and-projections-making-the-scalar-error-real) for $p$, and define on the torus

$$
\lambda_{p,s}=\int_{\mathbb T} P_{r\xi}(p)e_{r\xi}{{\,d} m}(\xi),\qquad
 T_{p,s}=\int_{\mathbb T} P_{r\xi}(p)c_{r\xi}{{\,d} m}(\xi).
$$

 Thus $0\le\lambda_{p,s}\le1$, $|T_{p,s}|\le1$ and

<a id="equation-powers-and-projections-geometric-distributions-of-powers"></a>

$$
\left\|T_{p,s}-\lambda_{p,s}\right\|_2^2\le C\eta_p
\tag{38.2.19}
$$

 by [(38.2.13)](#equation-powers-and-projections-making-the-scalar-error-real-2) and the Schwarz inequality with the Poisson weights. In fact $T_{p,s}\in p A$. On the circle

$$
P_a(t)\beta_a(t)=\frac{(1-|a|^2)t}{(1-\bar a t)^2}.
$$

 The factor $c_a/\beta_a(p)$ lies in $A$ with norm at most one. The choice of centers made in [§38.2(iii)](#subsection-powers-and-projections-a-schur-function-from-the-weighted-cost) permits a norm integral for fixed $r$. In particular

<a id="equation-powers-and-projections-geometric-distributions-of-powers-2"></a>

$$
|T_{p,s}|\le\frac{(1-r^2)|p|}{1-r^2 |p|^2}
\tag{38.2.20}
$$

 on the closed bidisk, by integrating the absolute bound.

Let $I_s$ be a positive integer with

$$
{\mathbb P}(I_s=i)=(1-r^2)r^{2i-2},\quad i\ge1.
$$

 Equivalently, $I_s=1+\lfloor s Z\rfloor$ for an exponential random variable $Z$ of mean one. Use independent variables for different factors even if the parameters agree.

**Averaging formula.** For one or two factors form $B,k$ as in [§38.2(v)](#subsection-powers-and-projections-how-to-pair-with-the-extremal-vector) with $a_j=r_j\xi_j$. Use independent uniform angles $\xi_j$. For an index vector $\mathbf i$, denote by $P_{\mathbf i}$ the projection onto $(\prod p_j^{i_j}){\mathcal H}$ and set $S(\mathbf i)=\left\|P_{\mathbf i}1\right\|_2^2$.

<a id="subsection-powers-and-projections-a-calculation-on-the-boundary"></a>

### (x) A calculation on the boundary

With $I=(I_{s_j})_j$, $\eta=\max_j\eta_{p_j}$, the formula is

<a id="equation-powers-and-projections-a-calculation-on-the-boundary"></a>

$$
\begin{aligned}
   \left\|\prod_j\lambda_{p_j,s_j}
                -\mathbb E_I P_I1\right\|_2^2 &\le C\eta,\\
   \left|\int\prod_j\lambda_{p_j,s_j}{\,d}\mu
                              -\mathbb E_I S(I)\right| &\le C\eta .
 \end{aligned}
\tag{38.2.21}
$$

 For the proof write $y=\operatorname{proj}_{B{\mathcal H}}k$. By independence, $\prod_j\lambda_{p_j,s_j}=\mathbb E_\xi e|k|^2$. Also $\mathbb E_\xi |k|^2=1$ pointwise. Cauchy–Schwarz in the angles and the first estimate in [(38.2.12)](#equation-powers-and-projections-making-the-scalar-error-real) give

$$
\left\|\mathbb E_\xi(e|k|^2-\bar k y)\right\|_2^2
                 \le\mathbb E_\xi\left\|e k-y\right\|_2^2\le C\eta .
$$

 For the scalar assertion use the second part of [(38.2.12)](#equation-powers-and-projections-making-the-scalar-error-real) and $\int\bar k y{\,d}\mu=\left\|y\right\|_2^2$.

It remains to show $\mathbb E_\xi\bar k y=\mathbb E_I P_I 1$. Write $M_h$ for multiplication by $h$ on ${\mathcal H}$. Since $M_B$ is isometric, we have

$$
\bar k y=M_{B\bar k} M_{B\bar k}^*1,\qquad
       B\bar k=\prod_j\left(\sqrt{1-r_j^2}
                          \sum_{i\ge1}\bar a_j^{\,i-1}p_j^i\right) ,
$$

 where the product in the last formula takes the whole series for each $j$. Indeed $M_B^* k=M_{B\bar k}^*1$, by testing against ${\mathcal H}$. Expand the operator product. Angular integration retains precisely the equal index vectors, giving the stated formula. All series converge absolutely in operator norm for fixed radii. $\square$

<a id="subsection-powers-and-projections-choosing-sets-in-one-coordinate"></a>

### (xi) Choosing sets in one coordinate

For $s\ge1/4$,

$$
{\mathbb E}|\log(I_s/s)|\le C,
$$

 since $Z\le I_s/s\le Z+4$ and both logarithmic tails are integrable. Thus [(38.2.18)](#equation-powers-and-projections-a-bound-on-the-mass-in-3) and [(38.2.21)](#equation-powers-and-projections-a-calculation-on-the-boundary) give, for integer $n\ge1$ and $n/4\le s\le 4n$,

<a id="equation-powers-and-projections-choosing-sets-in-one-coordinate"></a>

$$
\left|\int\lambda_{p,s}{\,d}\mu-S_p(n)\right|
                      \le C\eta_p .
\tag{38.2.22}
$$

 For two copies of $p$ and $s,v\in[n/4,4n]$, the same reasoning uses $I_s+I'_v$ with an independent copy. In this case

<a id="equation-powers-and-projections-choosing-sets-in-one-coordinate-2"></a>

$$
\left|\int\lambda_{p,s}\lambda_{p,v}{\,d}\mu-S_p(n)\right|
                      \le C\eta_p .
\tag{38.2.23}
$$

 Indeed the sum is bounded below by $I_s$ and above by $4n(Z+Z'+8)$. Taking $v=s$ shows $\int\lambda_{p,s}(1-\lambda_{p,s}){\,d}\mu\le C\eta_p$. Using two different parameters gives

$$
\left\|\lambda_{p,s}-\lambda_{p,v}\right\|_1
 \le \int\big[\lambda_{p,s}(1-\lambda_{p,v})
        +\lambda_{p,v}(1-\lambda_{p,s})\big]{\,d}\mu\le C\eta_p .
$$

 Set $E_n=\{\lambda_{p,n}>1/2\}$. We have proved

<a id="equation-powers-and-projections-choosing-sets-in-one-coordinate-3"></a>

$$
\left\|\lambda_{p,s}-\mathbf 1_{E_n}\right\|_1\le C\eta_p
                            \qquad(n/4\le s\le4n).
\tag{38.2.24}
$$

 Equation [(38.2.19)](#equation-powers-and-projections-geometric-distributions-of-powers) gives [(38.2.4)](#equation-powers-and-projections-two-inner-functions-and-two-costs-2) with $T_n=T_{p,n}$.

For $1\le n\le N$ there is also the bound

$$
\mu(E_N\setminus E_n)\le C\eta_p .
$$

 Use [(38.2.21)](#equation-powers-and-projections-a-calculation-on-the-boundary) and [(38.2.24)](#equation-powers-and-projections-choosing-sets-in-one-coordinate-3) to compare this measure with ${\mathbb E}[S_p(I_N)-S_p(I_N+I'_n)]$, again with independent indices. This difference is $O(\eta_p)$ by [(38.2.18)](#equation-powers-and-projections-a-bound-on-the-mass-in-3) and the same logarithmic bounds at scale $N$.

<a id="subsection-powers-and-projections-the-cost-of-doubling-both-exponents"></a>

### (xii) The cost of doubling both exponents

For $q$ form the sets $D_l$ by the same procedure. Assume first $n,l\ge1$. By the scalar estimate in [(38.2.21)](#equation-powers-and-projections-a-calculation-on-the-boundary) and [(38.2.24)](#equation-powers-and-projections-choosing-sets-in-one-coordinate-3),

<a id="equation-powers-and-projections-the-cost-of-doubling-both-exponents"></a>

$$
\left|{\mathbb E} S(I_s,I'_v)-\mu(E_n\cap D_l)\right|\le C\eta
       \quad\big(n/4\le s\le4n,\ l/4\le v\le4l\big).
\tag{38.2.25}
$$

 Use one pair of independent exponential random variables $Z,Z'$ for the two choices of scales

$$
(n/4,l/4),\qquad (4n,4l).
$$

 The indices increase in both positions. Thus $S$ decreases by inclusion of the subspaces. On the event $1\le Z,Z'\le2$ the first indices are at most $(n,l)$, and the second at least $(2n,2l)$. This event has fixed positive probability, so [(38.2.25)](#equation-powers-and-projections-the-cost-of-doubling-both-exponents) proves [(38.2.2)](#equation-powers-and-projections-2).

For any positive integers $i,j$, [(38.2.2)](#equation-powers-and-projections-2) implies

<a id="equation-powers-and-projections-the-cost-of-doubling-both-exponents-2"></a>

$$
|S(i,j)-S(n,l)|
        \le C\eta\big(1+|\log(i/n)|+|\log(j/l)|\big).
\tag{38.2.26}
$$

 Indeed start at the coordinatewise minimum, then double both entries until both coordinatewise maxima are reached or exceeded. Consequently [(38.2.25)](#equation-powers-and-projections-the-cost-of-doubling-both-exponents) gives the scalar part of [(38.2.1)](#equation-powers-and-projections).

For the vector assertion let $P_-$ be the projection corresponding to the coordinatewise minimum and $P_+$ that for the maximum. Both of the intervening projections satisfy $P_+\le P\le P_-$ in the order on projections. Thus

$$
\left\|P_{i,j}1-P_{n,l}1\right\|_2^2
     \le4\big(\left\|P_-1\right\|_2^2-\left\|P_+1\right\|_2^2\big).
$$

 Use [(38.2.26)](#equation-powers-and-projections-the-cost-of-doubling-both-exponents-2) on the two corners, then average over $i=I_n,j=I'_l$. Combine with [(38.2.21)](#equation-powers-and-projections-a-calculation-on-the-boundary) and [(38.2.24)](#equation-powers-and-projections-choosing-sets-in-one-coordinate-3), using the fact that a difference of numbers in $[0,1]$ has square at most its absolute value. This proves [(38.2.1)](#equation-powers-and-projections). With only one positive exponent, use [(38.2.18)](#equation-powers-and-projections-a-bound-on-the-mass-in-3) and the same argument with one index. $\square$

<a id="subsection-powers-and-projections-the-mixed-difference-has-a-sign-up-to-the-error"></a>

### (xiii) The mixed difference has a sign up to the error

For $0\le n\le N,\ 0\le l\le L$, the preceding estimates give

<a id="equation-powers-and-projections-the-mixed-difference-has-a-sign"></a>

$$
\begin{aligned}
  &S(n,l)-S(N,l)-S(n,L)+S(N,L)\\
  &\hspace{28mm}=\mu((E_n\setminus E_N)\cap(D_l\setminus D_L))
                                          +O(\eta).
 \end{aligned}
\tag{38.2.27}
$$

 Indeed replace each of the four terms by [(38.2.1)](#equation-powers-and-projections) and use the nesting estimate after [(38.2.24)](#equation-powers-and-projections-choosing-sets-in-one-coordinate-3). This is a statement about one vector and all integer powers. No commutation of the orthogonal projections is assumed.

**Conditional localization of the extremal measure.** Take $p=z,q=w$ and $R=E_n\cap D_l$. If $A_0\in A^m$ and $u\in A$ have norms at most one, then

<a id="equation-powers-and-projections-the-mixed-difference-has-a-sign-2"></a>

$$
\begin{aligned}
 \left|\int_R \bar z^n\bar w^l F A_0{\,d}\mu\right|
                    &\le M^{-1}+C\sqrt\eta,\\
 \left|\int_{\mathbb T^2\setminus R} z^n w^l u{\,d}\mu\right|
                    &\le C\sqrt\eta .
 \end{aligned}
\tag{38.2.28}
$$

 For the first, replace $\mathbf 1_R$ by $P_{n,l}1$. After cancelling the monomial the resulting scalar factor belongs to ${\mathcal H}$ with norm at most one, so [(38.2.5)](#equation-powers-and-projections-the-identity-used-for-every-power) applies. For the second replace the complementary indicator by the conjugate of $1-P_{n,l}1$ and use orthogonality. Both replacement costs are bounded by [(38.2.1)](#equation-powers-and-projections).

In particular the same event which permits division by powers in the first estimate also determines which part of the law has small positive moments in the second. These estimates are absolute errors. They do not by themselves give bounds after conditioning on events of very small probability.

<a id="subsection-powers-and-projections-an-analytic-factor-with-a-prescribed-order"></a>

### (xiv) An analytic factor with a prescribed order

Here is a variant of the delayed equations used with [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). The shifted equation now has a small error, and the analytic factor has norm arbitrarily close to one. Use the functions $c_a,W_a$ of [§38.2(iii)](#subsection-powers-and-projections-a-schur-function-from-the-weighted-cost) for $p$. Fix $n\ge1,\ 0<\gamma\le1/2$, put $r=\exp(-\gamma/n)$, and use $a=r\xi$. Define

$$
\begin{aligned}
   T&=\int_{\mathbb T} (p/a)^n P_a(p)c_a{{\,d} m}(\xi),\\
   V_j&=\int_{\mathbb T}(p^{n+j}/a^n-a^j)P_a(p)W_a{{\,d} m}(\xi)
                                      \qquad(j\ge1).
 \end{aligned}
$$

 On $\mathbb T^2$ these integrals give traces of elements of $p^{n+1}A$ and $A^m$, respectively. For the first use the identity above [(38.2.20)](#equation-powers-and-projections-geometric-distributions-of-powers-2). For the second use

$$
P_a(p)=\frac{(1-r^2)p}{(p-a)(1-\bar a p)} ,
$$

 where $p-a$ divides the factor preceding the weight.

By harmonic averaging in $\xi$ we have $\int(p/a)^n P_a(p){{\,d} m}(\xi)=1$ on the torus. Thus

<a id="equation-powers-and-projections-an-analytic-factor-with-a-prescribed"></a>

$$
\begin{gathered}
       T\in p^{n+1}A,\quad {\left\|T\right\|_{\infty}}\le\mathrm e^\gamma,\qquad
             {\left\|p^j(1-T)-FV_j\right\|_{\infty}}\le 2\mathrm e^{-\gamma j/n},       \\
       |V_j|\le C M\left(\eta_p+
                  \sqrt{\eta_p(1-\mathrm e^{-2\gamma}|T|^2)}\right)
                                      \qquad\text{on }\mathbb T^2 .
 \end{gathered}
\tag{38.2.29}
$$

 Indeed the residual is $\int a^jP_a(p)(1-c_a){{\,d} m}(\xi)$. For the column use [(38.2.8)](#equation-powers-and-projections-a-cutoff-that-is-small-on), Cauchy–Schwarz and $\mathrm e^{-2\gamma}|T|^2\le\int P_a(p)|c_a|^2{{\,d} m}(\xi)$. If $K_p$ gives the minimum, the term $M\eta_p$ can be omitted by [(38.2.7)](#equation-powers-and-projections-a-schur-function-from-the-weighted-2). The constants do not depend on either exponent.

<a id="subsection-powers-and-projections-where-the-delayed-estimate-stops"></a>

### (xv) Where the delayed estimate stops

The $T$ of [(38.2.29)](#equation-powers-and-projections-an-analytic-factor-with-a-prescribed) still approximates the set for power $n$. In fact

<a id="equation-powers-and-projections-where-the-delayed-estimate-stops"></a>

$$
\left\|T-\mathbf 1_{E_n}\right\|_2^2\le
                  C\big(\gamma+\eta_p(1+|\log\gamma|)\big).
\tag{38.2.30}
$$

 With $s=n/(2\gamma)$, compare $T$ first with $T_{p,s}$. Pointwise on the torus the squared difference is bounded by

$$
\int P_a(p)|(p/a)^n-1|^2{{\,d} m}(\xi)=\mathrm e^{2\gamma}-1 .
$$

 Then apply [(38.2.19)](#equation-powers-and-projections-geometric-distributions-of-powers) and telescope [(38.2.24)](#equation-powers-and-projections-choosing-sets-in-one-coordinate-3) in $L^1$ through the successive real scales from $n$ to $s$. For precision, at each step use an integer $k$ comparable to the smaller scale so that both scales lie in $[k/4,4k]$, and compare both with $\mathbf 1_{E_k}$. The functions being compared take values in $[0,1]$, giving [(38.2.30)](#equation-powers-and-projections-where-the-delayed-estimate-stops).

**What would still be needed.** [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) uses a fixed singular inner function in an equivalent version of the full bidisk problem. The rescaling in that reduction makes it important to obtain estimates independent of the orders of the monomials. Formula [(38.2.29)](#equation-powers-and-projections-an-analytic-factor-with-a-prescribed) does this for a shifted right side and a norm error as small as desired, by choosing $j/n$ sufficiently large. The power $p^j$ can be small or zero in the bidisk. It cannot simply be cancelled from that estimate.

An affirmative solution of the full problem requires a bound for $M$ in terms of $m,\delta$. The results here give no such bound if the restricted costs themselves become large. Even when $\eta\to0$, the small differences in [(38.2.2)](#equation-powers-and-projections-2) can be distributed across a growing number of dyadic scales. Formula [(38.2.27)](#equation-powers-and-projections-the-mixed-difference-has-a-sign) identifies a constraint across the two coordinates that is invisible in the separate bounds [(38.2.2)](#equation-powers-and-projections-2).

**Related arguments.** The weighted cost and a degree estimate are developed in [§2.2](duality-and-the-slice-norm.md#section-weighted-tests-and-the-size-of-a-finite-model). For the exact delayed equations see [§6.4(vii)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-integrating-local-inverses)–[§6.4(x)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-a-single-ideal-membership-question) and [§10.1(i)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument). The proofs here are independent of those estimates.

<a id="section-rotation-bounds"></a>

## 38.3. Rotation bounds

The Taylor gaps for a numerical semigroup give more information about differences under rotation or substitution than about the distance of the symbol itself. Applied to extremal products these bounds restrict the measures attaining the distance.

Here we study the disk formulation of the bidisk problem in [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice)–[§28.9(xii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows). It uses an algebra with prescribed Taylor zeros. The goal is to bound the distance of $h$ to this algebra using the distances of $f_i h$. We obtain a stronger estimate for the change in $h$ under rotation or holomorphic substitution. For the extremal Blaschke products, this also restricts the distribution of the measures attaining the distance.

**Setting.** For an integer $N\ge2$ put $Z=t^N,\ W=t^{N+1}$, $M=N(N+1)$ and $d=N^2-N-1$. Use

$$
{\Lambda_N}=\{iN+j(N+1):i,j\ge0\text{ integers}\},\qquad
  {\mathcal A_N}=\{h\in H^\infty({\mathbb D}):{\operatorname{supp}}{\widehat{h}}\subset{\Lambda_N}\}.
$$

 Take $f=(f_1,\ldots,f_m)$ in the closed unit ball of ${{\mathcal A_N}}^m$ in the entrywise norm. We assume that for $l=N,N+1$, $0\le b<1$ and $t\in{\mathbb D}$,

<a id="equation-rotation-bounds"></a>

$$
\max_i
 \left|\frac{\sum_{\xi^l=1} |1-b\xi|^{-2} f_i(\xi t)}
                   {\sum_{\xi^l=1} |1-b\xi|^{-2}}\right|
                \ge\delta>0 .
\tag{38.3.1}
$$

 This includes the usual lower bound by taking $b\uparrow1$. For $h\in H^\infty({\mathbb D})$ write

$$
\Delta(h)=\operatorname{dist}_{H^\infty}(h,{\mathcal A_N}),\qquad
        \varepsilon(h)=\max_i\Delta(f_i h).
$$

 Uniform division in ${\mathcal A_N}$ under [(38.3.1)](#equation-rotation-bounds) for all $m$ would give the full bidisk theorem, hence also the singular-generator conclusion of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). For two entries it suffices to prove $\Delta(h)\le C(\delta)\varepsilon(h)$ for all $h$. The bounds proved here retain a factor which can grow with $N$.

<a id="subsection-rotation-bounds-how-much-does-substitution-change-the-class"></a>

### (i) How much does substitution change the class?

Throughout, $C$ and $0<\alpha<1$ can be chosen in terms of $m,\delta$ only. Put

$$
{\mathcal L}(s)=(1+\log(1+s))^\alpha,\qquad s\ge0 .
$$

 Let $v$ be holomorphic on the disk with $|v|\le1$ and $v^N,v^{N+1}\in{\mathcal A_N}$. Write

$$
\gamma=N\max\{{\left\|1-v^N\right\|_{\infty}},{\left\|1-v^{N+1}\right\|_{\infty}}\}.
$$

 Then we have

<a id="equation-rotation-bounds-how-much-does-substitution-change-the"></a>

$$
\boxed{\quad \Delta\big(h(t v(t))-h(t)\big)
          \le C\varepsilon(h)\min\{\gamma,{\mathcal L}(\gamma)\}. \quad}
\tag{38.3.2}
$$

 In particular rotation by $j$ steps among the $N$-th or $(N+1)$-st roots of unity costs at most $C\varepsilon(h){\mathcal L}(|j|)$. A radial contraction $t\mapsto rt$ costs at most $C\varepsilon(h){\mathcal L}(M(1-r))$.

A finite Blaschke product $B$ with $\Delta(B)=1$ has a probability $\mu$ on ${\mathbb T}$ with $\bar B\mu$ annihilating ${\mathcal A_N}$ (see [§38.3(viii)](#subsection-rotation-bounds-attaining-the-distance)). Every such probability with a density satisfies

<a id="equation-rotation-bounds-how-much-does-substitution-change-the-2"></a>

$$
\int_{\mathbb T} |B(tv(t))-B(t)|^2\,d\mu(t)
                \le C\varepsilon(B)\min\{\gamma,{\mathcal L}(\gamma)\}.
\tag{38.3.3}
$$

 Despite this small change, the image of $\mu$ by $t\mapsto(Z,W)$ cannot put much mass in a small square. For $x,y\in{\mathbb T},\ R\ge1$,

<a id="equation-rotation-bounds-how-much-does-substitution-change-the-3"></a>

$$
\boxed{\quad
 \mu\{t: |Z-x|\le R/N,\ |W-y|\le R/N\}
                  \le C\varepsilon(B){\mathcal L}(R).\quad}
\tag{38.3.4}
$$

 We also improve a bound from [§34.5(xi)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues-remains) to

<a id="equation-rotation-bounds-how-much-does-substitution-change-the-4"></a>

$$
1\le C\varepsilon(B){\mathcal L}(\deg B).
\tag{38.3.5}
$$

 A uniform bound in [(38.3.2)](#equation-rotation-bounds-how-much-does-substitution-change-the) for the rotations by all $N$-th roots would suffice for two entries. Indeed their average sends $h$ into ${\mathcal A_N}$. Equation [(38.3.4)](#equation-rotation-bounds-how-much-does-substitution-change-the-3) at $R=2N$ also shows precisely why its dependence on $R$ matters.

<a id="subsection-rotation-bounds-powers-and-the-coefficient-at-the-last-gap"></a>

### (ii) Powers and the coefficient at the last gap

We use the following estimates for the singular generator.

<a id="proposition-the-power-estimate"></a>

#### Proposition 38.3.1. The power estimate

 By [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) of [§28.9(xii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows) with the saving in [(8.5.1)](delayed-division-and-powers.md#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a) of [§8.5(i)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum)–[§8.5(vi)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate), for $1\le L\le N$ there are columns in ${{\mathcal A_N}}^m$ with

<a id="equation-rotation-bounds-powers-and-the-coefficient-at-the"></a>

$$
fG=Z^L,\quad fH=W^L,\qquad
           {\left\|G\right\|_{\infty}}+{\left\|H\right\|_{\infty}}\le C{\mathcal L}(N/L).
\tag{38.3.6}
$$

 There is also a solution for 1 bounded by $C{\mathcal L}(N)$. Multiplying these equations by $h$ and subtracting approximants to $f_i h$ gives

<a id="equation-rotation-bounds-powers-and-the-coefficient-at-the-2"></a>

$$
\Delta(Z^L h)+\Delta(W^L h)\le C\varepsilon(h){\mathcal L}(N/L),
    \qquad \Delta(h)\le C\varepsilon(h){\mathcal L}(N).
\tag{38.3.7}
$$

 Constants absorb the number of entries.

**The estimate near $d$.** Let $H^1_{{\Lambda_N}}$ be the subspace of $L^1({\mathbb T})$ with spectrum in ${\Lambda_N}$. There is a fixed $0<\eta<1/20$ and a bounded smooth frequency cutoff $Q$ on $H^1_{{\Lambda_N}}$ such that

<a id="equation-rotation-bounds-powers-and-the-coefficient-at-the-3"></a>

$$
\begin{aligned}
 {\operatorname{supp}} {\widehat{Qa}} &\subset
  \{d+iN+j(N+1): |i|,|j|\le2\eta N,\quad i>0\text{ or } j>0\},\\
 a-Qa&=fb,\quad b\in (H^1_{{\Lambda_N}})^m,\qquad
               \left\|Qa\right\|_1+\left\|b\right\|_1\le C\left\|a\right\|_1.                      \end{aligned}
\tag{38.3.8}
$$

 This is [(24.6.2)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2)–[(24.6.5)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-isolating-the-translated-square) of [§24.6(i)](ordered-paths-and-singular-tests.md#subsection-band-localization-and-directional-sums-a-small-set-of-right-sides-carries-the-difficulty). The cutoff is a product of two periodic cutoffs in the residues of $k-d$ modulo $N+1,N$ and a smooth cutoff in $(k-d)/N^2$. We need it only for the estimates allowing arbitrary argument and radius in [(38.3.2)](#equation-rotation-bounds-how-much-does-substitution-change-the). The two finite rotation groups and [(38.3.5)](#equation-rotation-bounds-how-much-does-substitution-change-the-4) use just [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2).

**Why $d$ occurs.** For any integer $k=Nq+j$ with $0\le j<N$, membership in ${\Lambda_N}$ is equivalent to $q\ge j$. Thus $k\notin{\Lambda_N}$ if and only if $d-k\in{\Lambda_N}$. In particular all integers greater than $d$ belong to ${\Lambda_N}$.

<a id="subsection-rotation-bounds-one-power-treats-the-entire-complement"></a>

### (iii) One power treats the entire complement

Use normalized circle measure. Throughout, a smooth cutoff $\chi$ is even, equal to 1 on $[-1,1]$ and zero outside $(-2,2)$. Denote by $S_D$ the multiplier $\chi(k/D)$. For $l=N$ or $N+1$ let $P_{l,L}$ be the multiplier

$$
\chi\big(r_l(k)/L\big),\qquad
      r_l(k)\equiv k\pmod l,\quad -l/2<r_l(k)\le l/2 .
$$

 Use $1\le L\le N/8$. All these operators are uniformly bounded on $L^1$ and $L^\infty$. For $S_D,\ D\ge1$, the kernel is at most $C D(1+D|\theta|)^{-2}$ in principal angles, by two differences of its coefficients. For $P_{l,L}$, sample the smooth $l$-periodic extension of $\chi(s/L)$ from the centered interval. Its Fourier coefficients have bounds $C(L/l)(1+|j|L/l)^{-2}$ by integration twice by parts. The resulting combination of rotations has bounded sum of absolute coefficients. These facts apply also to any fixed smooth compactly supported profile after adjusting its scale.

We claim

<a id="equation-rotation-bounds-one-power-treats-the-entire-complement"></a>

$$
\Delta((I-P_{l,L})h)\le C\varepsilon(h){\mathcal L}(N/L).
\tag{38.3.9}
$$

 Take $l=N+1$ and an integer $L$. Approximate $Z^L h$ by $a\in{\mathcal A_N}$ according to [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2). On the circle apply $I-P_{l,L}$ to $t^{-LN}a$. Every exponent of $a$ can be written as $iN+j(N+1)$, with $0\le i\le N,\ j\ge0$. If $i\ge L$, subtracting $LN$ leaves an exponent in ${\Lambda_N}$. If $i<L$, the shifted exponent is congruent to $L-i$ modulo $N+1$, so the multiplier kills it. Thus $(I-P_{l,L})(t^{-LN}a)\in{\mathcal A_N}$, and the error is bounded by the operator norm times the original error. For $l=N$ interchange the roles, using $W^L$. For a real $L$ one may use $\lfloor L\rfloor$ as the power without changing the multiplier. $\square$

The argument controls a whole complement in a single step. In particular the exponent in [(38.3.6)](#equation-rotation-bounds-powers-and-the-coefficient-at-the) survives without a loss from summing the costs of successive annuli.

<a id="subsection-rotation-bounds-turning-through-a-prescribed-number-of-steps"></a>

### (iv) Turning through a prescribed number of steps

Let $\xi^l=1$, $l=N$ or $N+1$, and set $u=|\arg\xi|\in[0,\pi]$. Then

<a id="equation-rotation-bounds-turning-through-a-prescribed-number-of"></a>

$$
\Delta(h(\xi t)-h(t))
                         \le C\varepsilon(h){\mathcal L}(Nu).
\tag{38.3.10}
$$

 If $u=0$ the difference vanishes. When $u\ge1/64$ or $N<64$, use [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2), since rotations preserve ${\mathcal A_N}$ and the norm. Otherwise let $L$ be the largest power of two at most $1/(8u)$. Since $u\ge2\pi/l$, $2L\le N/8$. For $(I-P_{l,L})h$ the bound follows by [(38.3.9)](#equation-rotation-bounds-one-power-treats-the-entire-complement), since $L>1/(16u)$.

Write $P_{l,L}h$ as $P_{l,1}h$ plus the differences

$$
h_D=(P_{l,2D}-P_{l,D})h,\qquad D=1,2,\ldots,L/2
                      \quad\text{in powers of two}.
$$

 By [(38.3.9)](#equation-rotation-bounds-one-power-treats-the-entire-complement), $\Delta(h_D)\le C\varepsilon(h){\mathcal L}(N/D)$. On the support of $h_D$, rotation minus identity has the multiplier $\xi^{r_l(k)}-1$. Insert a smooth cutoff equal to 1 through $|r_l(k)|\le4D$ and zero from $8D$ onwards. The operator on the quotient by ${\mathcal A_N}$ has norm at most $C u D$. Indeed in the rescaled variable $r_l(k)/D$ the product of this cutoff and the difference has its first two derivatives and its value bounded by $C uD$. Apply the periodic multiplier proof in [§38.3(iii)](#subsection-rotation-bounds-one-power-treats-the-entire-complement). The multiplier preserves ${\mathcal A_N}$, which gives the same bound on the quotient. On $P_{l,1}h$ use the same estimate with $D=1$ and the second part of [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2).

The resulting sum is bounded by

$$
C\varepsilon(h) \sum_{D\le L} uD\,{\mathcal L}(N/D)
                     \le C'\varepsilon(h){\mathcal L}(Nu),
$$

 where the sum is dyadic. To verify this put $D=2^{-s}L$ and use ${\mathcal L}(N/D)\le C(1+s)^\alpha{\mathcal L}(Nu)$. This proves [(38.3.10)](#equation-rotation-bounds-turning-through-a-prescribed-number-of). $\square$

<a id="subsection-rotation-bounds-the-error-after-a-taylor-cutoff"></a>

### (v) The error after a Taylor cutoff

For $D\ge1$ we have

<a id="equation-rotation-bounds-the-error-after-a-taylor-cutoff"></a>

$$
\Delta((I-S_D)h)\le C\varepsilon(h){\mathcal L}(M/D).
\tag{38.3.11}
$$

 We may assume $32N\le D<d$. For $D<32N$ use [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2) and boundedness of $S_D$ on the quotient, and for $D\ge d$ the distance is zero. We use the dual formula

<a id="equation-rotation-bounds-the-error-after-a-taylor-cutoff-2"></a>

$$
\Delta(g)=\sup_{a\in H^1_{{\Lambda_N}},\,\left\|a\right\|_1\le1}
                         |{\widehat{ag}}(d)| .
\tag{38.3.12}
$$

 Indeed the annihilator in $L^1$ of ${\mathcal A_N}$ is $t^{-d}H^1_{{\Lambda_N}}$ by the symmetry in [§38.3(ii)](#subsection-rotation-bounds-powers-and-the-coefficient-at-the-last-gap), and the annihilator of this subspace in $L^\infty$ is ${\mathcal A_N}$. Extend the functional of $g$ on the subspace by Hahn–Banach to obtain [(38.3.12)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff-2).

For $a$ in [(38.3.12)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff-2) transfer the multiplier $I-S_D$ on $h$ to the multiplier $1-\chi((d-k)/D)$ on $a$. Call the result $a'$. It has bounded $L^1$ norm and still lies in $H^1_{{\Lambda_N}}$. By [(38.3.8)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-3), $a'-Qa'$ has a bounded $H^1_{{\Lambda_N}}$ lift through $f$.

Put $L=\lfloor D/(16N)\rfloor$. At the indices in [(38.3.8)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-3) we have

$$
|d-k|=|iN+j(N+1)|>D,\qquad
     r_{N+1}(k-d)=-i,\qquad r_N(k-d)=j
$$

 whenever the coefficient of $Qa'$ is nonzero. Apply the smooth multiplier $1-\chi(i/L)$ to this part. The result is divisible in $H^1_{{\Lambda_N}}$ by $Z^L$. Indeed for $i>L$ use $k=(i-1)N+(N-1+j)(N+1)$. For $i<-L$ we must have $j>0$, and can use $k=(N+i)N+(j-1)(N+1)$. In both cases the first coefficient is at least $L$.

<a id="subsection-rotation-bounds-moving-the-argument-inside-the-disk"></a>

### (vi) Moving the argument inside the disk

The remaining part has $|i|\le2L$, so $|j|>2L$ since $(4N+2)L<D$. It is divisible by $W^L$ by the two representations in [§38.3(v)](#subsection-rotation-bounds-the-error-after-a-taylor-cutoff), using the second one for $j>2L$ and the first for $j<-2L$, when $i>0$. Both parts have bounded $L^1$ norm by the periodic multiplier bound in [§38.3(iii)](#subsection-rotation-bounds-one-power-treats-the-entire-complement). Division by a monomial preserves this norm. Thus [(38.3.6)](#equation-rotation-bounds-powers-and-the-coefficient-at-the) gives $a'=fb'$ with $\left\|b'\right\|_1\le C{\mathcal L}(M/D)$. In the coefficient of $a'h$ at $d$, subtract ${\mathcal A_N}$ approximants to $f_i h$, since their products with $b'_i$ have a zero there. This proves [(38.3.11)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff) by [(38.3.12)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff-2). $\square$

**Substitution near 1.** Assume $|u|\le1$ holomorphic with $u^N,u^{N+1}\in{\mathcal A_N}$. Composition $C_u h(t)=h(tu(t))$ acts contractively on the quotient. It preserves ${\mathcal A_N}$ by substitution on monomials and passage to Taylor coefficients. Put $r={\left\|1-u\right\|_{\infty}}$. Then

<a id="equation-rotation-bounds-moving-the-argument-inside-the-disk"></a>

$$
\Delta(C_u h-h)\le C\varepsilon(h)\min\{Mr,{\mathcal L}(Mr)\}.
\tag{38.3.13}
$$

 Here is a useful bound on a polynomial $p$ of degree at most $4D$ with $D\ge1$,

<a id="equation-rotation-bounds-moving-the-argument-inside-the-disk-2"></a>

$$
\Delta(C_u p-p)\le C rD\,\Delta(p).
\tag{38.3.14}
$$

 Given an approximant $a\in{\mathcal A_N}$, replace it by $S_{4D}a$. The difference is a polynomial of degree at most $8D$ with norm at most $C{\left\|p-a\right\|_{\infty}}$. Apply Bernstein's inequality on the unit circle and the maximum principle for its derivative, then integrate along the chord from $t$ to $tu(t)$. The substituted approximant is still in ${\mathcal A_N}$. This gives [(38.3.14)](#equation-rotation-bounds-moving-the-argument-inside-the-disk-2) by taking the infimum.

<a id="subsection-rotation-bounds-one-rotation-and-one-substitution"></a>

### (vii) One rotation and one substitution

To prove [(38.3.13)](#equation-rotation-bounds-moving-the-argument-inside-the-disk), we may take $0<r<1$, using [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2) otherwise. Let $K$ be the largest dyadic integer at most $\min(M,1/r)$. For $(I-S_K)h$ use [(38.3.11)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff) and contractivity of substitution if $1/r<M$. When $1/r\ge M$, take instead the smallest dyadic $K\ge M$ so this tail is zero in the quotient. Telescope $S_K h$ from $S_1h$. For the block $(S_{2D}-S_D)h$, [(38.3.11)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff) and [(38.3.14)](#equation-rotation-bounds-moving-the-argument-inside-the-disk-2) give a bound $C rD\varepsilon(h){\mathcal L}(M/D)$. The first term has the same bound for $D=1$ by [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2). Summing as in [§38.3(iv)](#subsection-rotation-bounds-turning-through-a-prescribed-number-of-steps) gives $C rK\varepsilon(h){\mathcal L}(M/K)$, as required. $\square$

**From $u$ to $v$.** If $\gamma\ge N/10$, [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2) gives [(38.3.2)](#equation-rotation-bounds-how-much-does-substitution-change-the). For $\gamma<N/10$, the function $v$ is nonvanishing and ${\left\|1-v\right\|_{\infty}}\le3\gamma/N$, by dividing $v^{N+1}$ by $v^N$. Take the logarithm with argument close to 0. The power bounds show that for two fixed integers $j,k$,

$$
\begin{aligned}
     N\log v&=2\pi i j+O(\gamma/N),\\
     (N+1)\log v&=2\pi i k+O(\gamma/N).
 \end{aligned}
$$

 The integers are constant by connectedness. Subtracting the equations gives $j=k$, since $|\log v|\le 4\gamma/N$ and the two logarithms of the powers have moduli at most $2\gamma/N$. Also $|j|\le C\gamma$. Put $\xi=\exp(2\pi i j/N)$, $u=v/\xi$. Then ${\left\|1-u\right\|_{\infty}}\le C\gamma/N^2$, and $u$ still meets both power conditions. Use the decomposition

$$
C_v h-h=C_u(h(\xi\,\cdot)-h)+C_u h-h.
$$

 Apply [(38.3.10)](#equation-rotation-bounds-turning-through-a-prescribed-number-of) and [(38.3.13)](#equation-rotation-bounds-moving-the-argument-inside-the-disk). When $j\ne0$ the parameter $\gamma$ is bounded below by an absolute positive constant, so the minimum in [(38.3.2)](#equation-rotation-bounds-how-much-does-substitution-change-the) is valid also in that case. $\square$

<a id="subsection-rotation-bounds-attaining-the-distance"></a>

### (viii) Attaining the distance

For $h$ with $\Delta(h)>0$, choose a least-norm representative $B$ of its class divided by $\Delta(h)$. It exists by normal families since only finitely many Taylor coefficients are prescribed. Then ${\left\|B\right\|_{\infty}}=\Delta(B)=1$. Formula [(38.3.12)](#equation-rotation-bounds-the-error-after-a-taylor-cutoff-2) supplies $a$ with

$$
\left\|a\right\|_1=1,\qquad a\in H^1_{{\Lambda_N}},\qquad {\widehat{aB}}(d)=1 .
$$

 To see attainment use a maximizing sequence with phases adjusted, take a locally uniform subsequential limit and use integral means at each smaller radius. The coefficient passes to the limit.

Equality implies $|B|=1$ and $t^{-d}aB=|a|$ almost everywhere, since a nonzero disk Hardy function has nonzero trace almost everywhere. The real function $|a|$ has no indices below $-d$, so it is a trigonometric polynomial of degree at most $d$. Write $|a|=|q|^2$ for an outer polynomial $q$ of degree at most $d$ by Fejér–Riesz. Then $a=I q^2$ with $I$ inner and

$$
I B q=t^d\bar q\quad\text{on }{\mathbb T} .
$$

 The right side is the trace of a polynomial of degree at most $d$. It follows by inner factorization that $B$ is a finite Blaschke product of degree at most $d$. The probability $d\mu=|q|^2\,dm$ satisfies

<a id="equation-rotation-bounds-attaining-the-distance"></a>

$$
\int_{\mathbb T} \bar B g\,d\mu=0
                                     \quad(g\in{\mathcal A_N}).
\tag{38.3.15}
$$

 This is the extremal reduction of [§34.5(viii)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-to-the-algebra), included here to specify the probability precisely. Any finite Blaschke product of distance 1 can itself play the role of $B$.

For an absolutely continuous probability satisfying [(38.3.15)](#equation-rotation-bounds-attaining-the-distance), use

$$
|B(tv(t))-B(t)|^2\le2{\operatorname{Re}}\big(\overline{B(t)}(B(t)-B(tv(t)))\big)
 \qquad\text{a.e. on }{\mathbb T} .
$$

 The integral of the right side is at most $2\Delta(B-C_v B)$ by [(38.3.15)](#equation-rotation-bounds-attaining-the-distance). This proves [(38.3.3)](#equation-rotation-bounds-how-much-does-substitution-change-the-2). $\square$

<a id="subsection-rotation-bounds-a-single-phase-in-each-small-square"></a>

### (ix) A single phase in each small square

For $x,y\in{\mathbb T}$ and $R\ge1$ write

$$
A_R=A_R(x,y)=\{t\in{\mathbb T}: |t^N-x|,\ |t^{N+1}-y|\le R/N\}.
$$

 We first claim that for some $b_R$ of modulus 1,

<a id="equation-rotation-bounds-a-single-phase-in-each-small"></a>

$$
\int_{A_R}|B-b_R|^2\,d\mu\le C\varepsilon(B){\mathcal L}(R).
\tag{38.3.16}
$$

 If the set is empty we are done. Its Haar measure is bounded above by $C\min(1,R^2/N^2)$. Indeed the possible $t^N$ form an arc of measure at most $C R/N$, and at each such value at most $C R$ of the $N$ roots can occur, by the equal spacing of $t^{N+1}$.

For a matching lower bound with a slightly enlarged square, take $t_0\in A_R$ and write

$$
H_R=\{\xi\in{\mathbb T}: |\xi^N-1|,\ |\xi^{N+1}-1|\le R/N\}.
$$

 Then $t_0 H_R\subset A_{2R}$, and $m(H_R)\ge c\min(1,R^2/N^2)$. For $1\le R\le N$ use all $\xi=\exp(2\pi i j/N+i\theta)$ with $|j|\le R/(8\pi)$, $|\theta|\le R/(8N^2)$. The arcs are disjoint and meet the bounds. For $R>N$ use monotonicity.

For $t\in A_R,\ s\in A_{2R}$ the ratio $s/t$ lies in $H_{3R}$. Thus by [(38.3.3)](#equation-rotation-bounds-how-much-does-substitution-change-the-2) for constant rotations and Fubini,

$$
\begin{aligned}
  \int_{A_{2R}}\!\!\int_{A_R}|B(t)-B(s)|^2\,d\mu(t)\,dm(s)
       &\le\int_{H_{3R}}\!\!\int_{\mathbb T}|B(t)-B(\xi t)|^2\,d\mu(t)\,dm(\xi)\\
       &\le C m(H_{3R})\varepsilon(B){\mathcal L}(R).
 \end{aligned}
$$

 The upper and lower bounds just proved show that $m(H_{3R})\le C m(A_{2R})$. Choose $b_R=B(s)$ for some $s\in A_{2R}$ with at most the mean squared error. This gives [(38.3.16)](#equation-rotation-bounds-a-single-phase-in-each-small). $\square$

<a id="subsection-rotation-bounds-how-much-of-the-probability-can-be-there"></a>

### (x) How much of the probability can be there?

Fix $x,y$ and take $R\ge1$ for which $\mu(A_R)/{\mathcal L}(R)$ is at least half its supremum over $R\ge1$. Write $m_0=\mu(A_R)>0$. For $R_k=2^k R$ we have

$$
\mu(A_{R_k})\le C(1+k)^\alpha m_0,\qquad
      {\mathcal L}(R_k)\le C(1+k)^\alpha{\mathcal L}(R).
$$

 Let $b=b_R$. Comparing the two phases $b,b_{R_k}$ on $A_R$ by [(38.3.16)](#equation-rotation-bounds-a-single-phase-in-each-small) gives

$$
m_0|b-b_{R_k}|^2\le C(1+k)^\alpha\varepsilon(B){\mathcal L}(R).
$$

 Use [(38.3.16)](#equation-rotation-bounds-a-single-phase-in-each-small) on $A_{R_k}$ and the bound on its mass to conclude

<a id="equation-rotation-bounds-how-much-of-the-probability-can"></a>

$$
\int_{A_{R_k}}|B-b|^2\,d\mu
             \le C(1+k)^{2\alpha}\varepsilon(B){\mathcal L}(R).
\tag{38.3.17}
$$

Put $\rho=\min(1,R/N)$ and form the function in ${\mathcal A_N}$

$$
p(t)=
    \left(\frac{\rho}{1-(1-\rho)\bar x Z}\right)^{1/3}
    \left(\frac{\rho}{1-(1-\rho)\bar y W}\right)^{1/3}
$$

 with principal roots. Then ${\operatorname{Re}} p\ge |p|/2$ and $|p|\ge c$ on $A_R$. On $A_{R_{k+1}}\setminus A_{R_k}$ it is at most $C2^{-k/3}$, by $|1-(1-\rho)u|\ge c(\rho+|1-u|)$ on the circle. Consequently [(38.3.17)](#equation-rotation-bounds-how-much-of-the-probability-can) gives $\int|p||B-b|^2\,d\mu\le C\varepsilon(B){\mathcal L}(R)$. By [(38.3.15)](#equation-rotation-bounds-attaining-the-distance) and Cauchy–Schwarz,

$$
\tfrac12\int |p|\,d\mu
     \le\left|\int (\bar b-\bar B)p\,d\mu\right|
     \le\left(\int |p|\,d\mu\right)^{1/2}
                         \left(C\varepsilon(B){\mathcal L}(R)\right)^{1/2}.
$$

 Thus $m_0\le C\varepsilon(B){\mathcal L}(R)$, and the choice of $R$ proves [(38.3.4)](#equation-rotation-bounds-how-much-does-substitution-change-the-3) at all scales. $\square$

<a id="subsection-rotation-bounds-the-degree-and-the-angular-derivative"></a>

### (xi) The degree and the angular derivative

For any bounded disk function $h$ set

$$
R(h)=\sum_{D=1,2,4,\ldots}D\max_{D\le k<2D}|{\widehat{h}}(k)|.
$$

 For $1\le L\le N/32$, take $l=N+1$ in [(38.3.9)](#equation-rotation-bounds-one-power-treats-the-entire-complement). In the part $P_{l,L}h$, only coefficients within $2L$ of $l\mathbb Z$ can remain. Choose $i$ with $|f_i(0)|\ge\delta$ and let $J=\lfloor N/3\rfloor$. Since $N$ is the first positive nongap, $S_J(f_i h)=f_i(0) S_J h$, and $S_J$ sends ${\mathcal A_N}$ to constants. Therefore $S_J h$ differs from a constant by at most $C\varepsilon(h)$ in norm.

All retained indices of $(I-S_J)h$ are at least $N/2$ after applying $P_{l,L}$. In each dyadic interval $[D,2D)$ meeting this range there are at most $C D L/N$ retained indices. Adding their coefficient moduli gives

<a id="equation-rotation-bounds-the-degree-and-the-angular-derivative"></a>

$$
\Delta(h)\le C\varepsilon(h){\mathcal L}(N/L)+C(L/N)R(h).
\tag{38.3.18}
$$

 For a Blaschke product $B$ of degree $b$, $R(B)\le C b$. [§38.3(xii)](#subsection-rotation-bounds-why-the-degree-is-enough-in) recalls the short trace proof. Choose $L=\lfloor c N/(1+b)\rfloor$ with $c>0$ small and fixed. When $L\ge1$, [(38.3.18)](#equation-rotation-bounds-the-degree-and-the-angular-derivative) implies [(38.3.5)](#equation-rotation-bounds-how-much-does-substitution-change-the-4) by absorption. Otherwise $N\le C(1+b)$ and [(38.3.7)](#equation-rotation-bounds-powers-and-the-coefficient-at-the-2) suffices. $\square$

**At the norming probability.** For every $B,\mu$ as in [(38.3.15)](#equation-rotation-bounds-attaining-the-distance),

<a id="equation-rotation-bounds-the-degree-and-the-angular-derivative-2"></a>

$$
\int_{\mathbb T} |B'|\,d\mu\le C M\varepsilon(B).
\tag{38.3.19}
$$

 Indeed take $u=r<1$ in [(38.3.13)](#equation-rotation-bounds-moving-the-argument-inside-the-disk). By [(38.3.15)](#equation-rotation-bounds-attaining-the-distance), ${\left|\int\bar B(B-B(r\,\cdot))\,d\mu\right|}\le C M(1-r)\varepsilon(B)$. Divide by $1-r$ and let $r\uparrow1$, using the analytic continuation of the finite product. The boundary identity $\bar B(t)t B'(t)=|B'(t)|$ follows by differentiating its factors.

<a id="subsection-rotation-bounds-why-the-degree-is-enough-in"></a>

### (xii) Why the degree is enough in [(38.3.18)](#equation-rotation-bounds-the-degree-and-the-angular-derivative)

The Hankel matrix $H=({\widehat{B}}(i+j+1))_{i,j\ge0}$ is a contraction. Indeed it gives the nonnegative coefficients of the product of $B$ with an $L^2$ function supported at the indices $-1,-2,\ldots$. Its rank is at most $b$. Write $B=P/Q$ with degrees at most $b$, $Q(0)\ne0$, and use the coefficient recursion for $k>b$ to express each column after the first $b$ in terms of earlier columns. Thus the trace norm is at most $b$.

For each dyadic $D\ge16$ choose a maximizing $k\in[D,2D)$. On the partial antidiagonal $i+j+1=k,\ k/3\le i\le k/2$ put a constant of modulus 1 giving a nonnegative contribution in the Hilbert–Schmidt pairing with $H$, and zero elsewhere. This matrix has norm at most one and the contribution is at least $c D|{\widehat{B}}(k)|$. Both indices lie between $D/4$ and $2D$. Group the dyadic exponents modulo four. In one group, the sum over any finite set of these partial antidiagonals is still a contraction, by disjointness of the row and column ranges. Pair with $H$ and use the trace norm. Adding the four bounds and the finitely many small scales proves $R(B)\le C b$ when $b\ge1$. It is zero for a constant. $\square$

<a id="open-problem-uniform-control-of-rotations-of-extremal-products"></a>

#### Open problem 38.3.2. Uniform control of rotations of extremal products

 For a hypothetical sequence of extremal products with $\varepsilon(B)\to0$, [(38.3.5)](#equation-rotation-bounds-how-much-does-substitution-change-the-4) forces degrees tending to infinity and [(38.3.4)](#equation-rotation-bounds-how-much-does-substitution-change-the-3) forces vanishing mass in every square of side $O(1/N)$, uniformly over its center. At the same time [(38.3.16)](#equation-rotation-bounds-a-single-phase-in-each-small) bounds the mean square variation there.

To obtain the two-entry corona theorem from this argument it would suffice to bound

$$
\Delta(B(\xi t)-B(t))\le C(\delta)\varepsilon(B)
                                 \qquad(\xi^N=1)
$$

 for all extremal products, including rotations through angles of order one. Averaging gives the distance bound for $B$, then for every $h$ by [§38.3(viii)](#subsection-rotation-bounds-attaining-the-distance). [§28.9(viii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-one-finite-functional-for-two-entries) gives the conclusion. The present proof leaves the factor ${\mathcal L}(N|\arg\xi|)$ in [(38.3.10)](#equation-rotation-bounds-turning-through-a-prescribed-number-of).

<a id="section-zero-removal-in-the-scalar-tests"></a>

## 38.4. Zero removal in the scalar tests

For a polynomial family of slice functionals the number of zeros to be removed enters through a logarithmic ratio. The estimate depends on the degree in the parameter and on the shift. The degree in the second variable can be arbitrary.

Let $F$ be a holomorphic row of length $m$ on $\mathbb D^2$ with $\delta\le |F|\le1$. Let $P(t,w)\ge0$ be a trigonometric polynomial on $\mathbb T^2$, of degree at most $N$ in $t$ in absolute value, and of mean one in $w$ for every $t$. As in [§18.4](selection-composition-and-retractions.md#section-banach-space-data-and-analytic-averages), form the polynomial family of functionals with circle values

$$
q(t)H=t^N\int_{\mathbb T} H(w)P(t,w){{\,d} m_{{\mathbb T}}}(w).
$$

 Here $m_{{\mathbb T}}$ is normalized arc length, and $H\in{H^\infty}({\mathbb D})$. For $s\ge0$ integer define $B_s(F,q)$ as the infimum of supremum Euclidean norms of analytic columns on the bidisk satisfying

$$
q(z)\big(F(z,\cdot)G(z,\cdot)\big)=z^{N+s}
                                          \qquad(z\in{\mathbb D}).
$$

 For $F\in A(\mathbb D^2)^m$ the supremum of $B_0(F,q)$ over $P,N$ equals the ordinary corona cost of $F$, by [Theorem 18.4.2](selection-composition-and-retractions.md#theorem-one-polynomial-family-at-a-time-is-enough).

<a id="theorem-zero-removal-in-the-scalar-tests"></a>

#### Theorem 38.4.1.

 There are constants $C=C(m,\delta)$ and $0<\alpha<1$, depending only on the indicated parameters, such that

<a id="equation-zero-removal-in-the-scalar-tests"></a>

$$
\boxed{\quad B_s(F,q)\le C
         \left(1+{\log^+}\frac{N+1}{s+1}\right)^\alpha .\quad}
\tag{38.4.1}
$$

 There is no dependence on the degree in $w$. [§38.4(vi)](#subsection-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a-time) removes the $N$ zeros from a finite Hilbert space version of the test. The ordinary disk corona theorem then makes a pointwise lower bound on the resulting rows sufficient for the full estimate. The lower bound obtained here still depends on $N$.

<a id="subsection-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided-on-the-disk"></a>

### (i) A fourth power can be divided on the disk

We give a short proof of the power estimate used below to specify its uniformity in the number of columns. Stronger disk ideal results are available, for instance Treil's Theorem 0.1 [[45]](../references.md#ref-treil-ideals). All constants denoted by $C_c$ may depend only on $c>0$.

<a id="lemma-a-fourth-power-can-be-divided-on-the-disk"></a>

#### Lemma 38.4.2.

 Suppose an analytic row $D$ of any finite length in the disk and a scalar analytic $v$, ${\left\|v\right\|_{\infty}}\le1$, satisfy $c|v|\le |D|\le1$. Then

<a id="equation-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided"></a>

$$
D U=v^4,\qquad {\left\|U\right\|_{\infty}}\le C_c
\tag{38.4.2}
$$

 for a bounded analytic column $U$.

First dilate both functions and append a small constant to $D$, scaling by at most $\sqrt2$ to keep the upper bound. Thus one may assume smoothness up to the boundary and that the row is nowhere zero there or inside. The estimates below are uniform for lower comparison $c/\sqrt2$. At the end use normal families as the dilation increases to one and the extra constant tends to zero, discarding the extra coordinate. The scaling factor can be chosen tending to one.

Set $p=D^*/|D|^2$ and form the skew matrix of densities

$$
g_{ij}=v^4\left(p_i{\bar\partial} p_j-p_j{\bar\partial} p_i\right).
$$

 Here ${\bar\partial}=\partial_{\bar z}$, $\partial=\partial_z$. Use the Hilbert–Schmidt norm $|\cdot|_2$ on matrices. By differentiating the formula for $p$ we have

$$
|\partial p|+|{\bar\partial} p|\le C|D'|/|D|^2,\qquad
           |\partial{\bar\partial} p|\le C|D'|^2/|D|^3 .
$$

 Since $\partial$ does not differentiate the conjugate of $D'$, no second derivative of $D$ enters here. Consequently

<a id="equation-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided-2"></a>

$$
|g|_2\le C_c |D'|,\qquad
    |\partial g|_2\le C_c\big(|D'|^2+|v'|^2\big) .
\tag{38.4.3}
$$

 In the term involving $v'$ use $|v|^3/|D|^3\le c^{-3}$. The bounds for tensor products use Euclidean norms only.

<a id="subsection-zero-removal-in-the-scalar-tests-a-bounded-skew-correction-on-the-boundary"></a>

### (ii) A bounded skew correction on the boundary

Choose any smooth skew matrix $B$ with ${\bar\partial} B=g$ in the disk and smooth up to the boundary, for example by the Cauchy integral of a smooth compactly supported extension of $g$. We bound the pairing of $B$ with analytic matrix polynomials $H$ satisfying $H(0)=0$. Use the bilinear entrywise pairing. Green's formula with $L=\log(1/|z|^2)$, ${\,d} A={\,d} x{\,d} y/\pi$, gives

$$
\int_{\mathbb T} B\cdot H{{\,d} m_{{\mathbb T}}}=
          \int_{\mathbb D} \big((\partial g)\cdot H+g\cdot H'\big)L{\,d} A .
$$

 Write $H=ab$ with $a$ a scalar analytic function and $b$ a Hilbert–Schmidt valued analytic function, so that $\left\|a\right\|_2\left\|b\right\|_2\le\left\|H\right\|_1+o(1)$ in boundary norms. For instance choose an outer $a$ with $|a|^2=|H|_2+\eta$ on ${\mathbb T}$, and put $b=H/a$, then let $\eta\downarrow0$.

For scalar or Hilbert valued $h\in H^2$ and bounded analytic Hilbert valued $V$ Green's formula gives

$$
\int_{\mathbb D} |h'|^2L{\,d} A\le\left\|h\right\|_2^2,\qquad
   \int_{\mathbb D} |V'|^2|h|^2 L{\,d} A
                            \le4\left\|V\right\|_{\infty}^2\left\|h\right\|_2^2 .
$$

 For the second use $V'\otimes h=(V\otimes h)'-V\otimes h'$. Thus [(38.4.3)](#equation-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided-2) and Cauchy–Schwarz on the products $ab,a'b,ab'$ give $|\int_{\mathbb T} B\cdot H{{\,d} m_{{\mathbb T}}}|\le C_c\left\|H\right\|_1$.

Extend the functional to all $L^1$ matrices by Hahn–Banach and take the skew part of a representing bounded matrix $B_0$. Skew projection is contractive and preserves the stated pairings since $B$ is skew. Then ${\left\|B_0\right\|_{\infty}}\le C_c$ and $B-B_0$ on the circle is the trace of a bounded analytic matrix $B_1$, by vanishing of the negative Fourier coefficients.

<a id="subsection-zero-removal-in-the-scalar-tests-from-a-hilbert-row-to-a-bidisk-column"></a>

### (iii) From a Hilbert row to a bidisk column

To finish [Lemma 38.4.2](#lemma-a-fourth-power-can-be-divided-on-the-disk) put

$$
U_j=v^4p_j-\sum_i D_i(B-B_1)_{ij}.
$$

 Then $DU=v^4$ by skew symmetry, and ${\bar\partial} U_j=0$ because $Dp=1$ and $D{\bar\partial} p=0$. The column is bounded for each smoothed problem. On the boundary its norm is at most $c^{-1}+C_c$ by the bound on $B_0$ and $|v|^4/|D|\le1/c$. The maximum principle and the limiting argument in [§38.4(i)](#subsection-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided-on-the-disk) prove [(38.4.2)](#equation-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided). $\square$

**The bidisk test.** Write ${\mathcal Q}=L^1({\mathbb T})/H^1_0$, the predual of ${H^\infty}({\mathbb D})$ under bilinear integration. If $d$ bounds the absolute degree of $P$ in $w$, let $\mathcal Q_l$ be the span of the Taylor coefficient functionals of orders $0,\ldots,l$ in ${\mathcal Q}$. Put $V=(\mathcal Q_{2d+1}^m)_{\ell^2}$. Define $p(z)\in V$ by

<a id="equation-zero-removal-in-the-scalar-tests-from-a-hilbert-row-to-a"></a>

$$
p_i(z)H=m^{-1/2} q(z)\big(f_i(z,\cdot)H\big),
                     \qquad 1\le i\le m .
\tag{38.4.4}
$$

 All entries lie in $\mathcal Q_d$. We have $q(z)1=z^N,\ {\left\|q(z)\right\|}\le1$, and

<a id="equation-zero-removal-in-the-scalar-tests-from-a-hilbert-row-to-a-2"></a>

$$
c_0 |z|^N\le c_0{\left\|q(z)\right\|}\le\left\|p(z)\right\|_V\le1 ,
                    \qquad c_0=c_0(m,\delta)>0 .
\tag{38.4.5}
$$

 Indeed a uniformly bounded disk solution in $w$ exists at each fixed $z$. Multiply by that column in the predual to express $q(z)$ as a sum of its products with the $f_i$ times controlled factors. This gives the lower bound by the triangle inequality.

For each test $\rho\in L^1({\mathbb T},V)$, use $\xi=\rho/\left\|\rho\right\|_V$ pointwise where nonzero, zero otherwise. Choose a fixed invertible linear $J:V^*\to\ell_2^{\dim V}$ of norm at most one. Use coordinates with $p,\xi$ rows.

<a id="subsection-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-costs"></a>

### (iv) A two-sided comparison of solution costs

Take the matrix spectral factor $A$, with $A,A^{-1}$ bounded analytic, satisfying

<a id="equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution"></a>

$$
A^*A=p^*p+\xi^*\xi+J^*J\quad\text{on }{\mathbb T},\qquad
                         D=pA^{-1}.
\tag{38.4.6}
$$

 We recall the proof of the comparison from [§18.4(i)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-the-matrix-weight-can-depend-on-the-test)–[§18.4(ii)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional) and [§18.4(xiv)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the-data)–[§18.4(xvi)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-twice-as-many-coefficients-give-a-bounded-lift). The factor exists by the wandering-space argument there. We have

<a id="equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-2"></a>

$$
{\left\|A(z):V^*\to\ell^2\right\|}\le\sqrt3,\qquad
          (c_0/\sqrt3)|z|^N\le |D(z)|_2\le1 .
\tag{38.4.7}
$$

 Use [(38.4.5)](#equation-zero-removal-in-the-scalar-tests-from-a-hilbert-row-to-a-2), [(38.4.6)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution) and the maximum principle. Let $K_s(D)$ denote the disk solution cost of $D U=z^{N+s}$. For a fixed $J$,

<a id="equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3"></a>

$$
\boxed{\quad
        B_s(F,q)\le \frac3{\sqrt m}\sup_\rho K_s(D),\qquad
             \sup_\rho K_s(D)\le\sqrt3\,m B_s(F,q) .\quad}
\tag{38.4.8}
$$

 For the first inequality take $K>\sup_\rho K_s(D)$. For each $\rho$, $Y_\rho=A^{-1}U/\sqrt m$ satisfies $pY_\rho=z^{N+s}/\sqrt m$ and $|\int\rho Y_\rho{{\,d} m_{{\mathbb T}}}|\le K\left\|\rho\right\|_1/\sqrt m$ by [(38.4.6)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution). Separate the weak-star closed affine space of analytic solutions from the compact ball of that radius in $L^\infty(V^*)$ if disjoint. The individual tests prevent strict separation. Hence a solution of that norm exists.

Extend its components pointwise in $z$ from $\mathcal Q_{2d+1}$ to ${\mathcal Q}$ by Hahn–Banach. In $w$ apply the Fejér filter $2\sigma_{2d+1}-\sigma_d$, using $(1-|j|/(l+1))_+$ for $\sigma_l$. The result uses only the specified coefficients, is jointly analytic, preserves degrees through $d$, and costs at most a factor three. This gives the first bound. Conversely restrict a bidisk solution to $V$ by its Taylor coefficients and multiply by $\sqrt m A$. The restriction can cost a factor $\sqrt m$, proving [(38.4.8)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3).

<a id="subsection-zero-removal-in-the-scalar-tests-a-high-order-error-term-costs-a-bounded-amount"></a>

### (v) A high-order error term costs a bounded amount

Take $N\ge1$. By [Lemma 38.4.2](#lemma-a-fourth-power-can-be-divided-on-the-disk) applied to [(38.4.7)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-2) with $v=z^N$, and then [(38.4.8)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3), there exists a bidisk column $W$ of norm at most $C$ with

<a id="equation-zero-removal-in-the-scalar-tests-a-high-order-error-term-costs"></a>

$$
q(z)(F_z W_z)=z^{4N} .
\tag{38.4.9}
$$

 Here $F_z=F(z,\cdot)$, and we use the same convention for columns. More generally the function $z^{4N}$ may be multiplied by any analytic scalar of norm at most one. This proves [(38.4.1)](#equation-zero-removal-in-the-scalar-tests) for $s\ge3N$. For $N=0$, [Lemma 38.4.2](#lemma-a-fourth-power-can-be-divided-on-the-disk) with $v=1$ and scalar multiplication give all cases.

For $0\le s<3N$ use the special case of [Theorem 30.2.1](cyclic-and-branched-covers.md#theorem-sublogarithmic-division-on-cyclic-covers) with the cover $z^{4N}=0$ and coordinates interchanged. That result gives an analytic column $Y$ with

<a id="equation-zero-removal-in-the-scalar-tests-a-high-order-error-term-costs-2"></a>

$$
FY=z^s+z^{4N}H,\qquad
       {\left\|Y\right\|_{\infty}}\le C_\delta
           \left(1+\log\frac{4N}{s+1}\right)^{\alpha_\delta},
                            \qquad \alpha_\delta<1 .
\tag{38.4.10}
$$

 The quotient $H$ is analytic and ${\left\|H\right\|_{\infty}}\le1+{\left\|Y\right\|_{\infty}}$ by the Schwarz lemma with multiplicity in $z$. No continuity on $\mathbb T^2$ is needed. Put $a(z)=q(z)(H_z)$. Then

$$
q(z)(F_z Y_z)=z^{N+s}+z^{4N}a(z),\qquad
                          {\left\|a\right\|_{\infty}}\le1+{\left\|Y\right\|_{\infty}}.
$$

 Subtract $aW$ using [(38.4.9)](#equation-zero-removal-in-the-scalar-tests-a-high-order-error-term-costs). The resulting column costs at most ${\left\|Y\right\|_{\infty}}+C(1+{\left\|Y\right\|_{\infty}})$. This proves [(38.4.1)](#equation-zero-removal-in-the-scalar-tests) after changing constants. $\square$

The only earlier quantitative input here is the bound for the single repeated zero in [(38.4.10)](#equation-zero-removal-in-the-scalar-tests-a-high-order-error-term-costs-2). The order four in [(38.4.9)](#equation-zero-removal-in-the-scalar-tests-a-high-order-error-term-costs) was chosen for the short derivative estimate in [§38.4(i)](#subsection-zero-removal-in-the-scalar-tests-a-fourth-power-can-be-divided-on-the-disk). An improvement of that order alone would not change the logarithmic scale in [(38.4.1)](#equation-zero-removal-in-the-scalar-tests).

<a id="subsection-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a-time"></a>

### (vi) One elementary inner factor at a time

Let $D$ be any bounded analytic Hilbert row of finite length. Put $D_0=D$. With $P_j$ the orthogonal projection onto ${\operatorname{span}}\{D_j(0)^*\}$, zero for a zero vector, set

<a id="equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a"></a>

$$
E_j(z)=I-P_j+zP_j,\qquad
        D_{j+1}(z)=z^{-1}D_j(z)E_j(z)
                  =D_j(z)P_j+z^{-1}D_j(z)(I-P_j).
\tag{38.4.11}
$$

 The apparent singularity is removable since $D_j(0)(I-P_j)=0$. Each $E_j$ is unitary on the circle. Hence all row norms agree almost everywhere there and all $D_j$ are bounded by ${\left\|D\right\|_{\infty}}$. For $k\ge0$ let $\Theta_k=E_0\cdots E_{k-1}$, with the empty product equal to the identity. Then $D\Theta_k=z^kD_k$.

<a id="proposition-one-elementary-inner-factor-at-a-time"></a>

#### Proposition 38.4.3.

 For each $k$, the bounded analytic columns $U$ with $DU\in z^k{H^\infty}$ are exactly the columns $\Theta_k V$ for bounded analytic $V$, with ${\left\|U\right\|_{\infty}}={\left\|V\right\|_{\infty}}$. The same statement holds in $H^2$ with its own norm.

For one step $D_j(0)U(0)=0$ gives $P_j U(0)=0$, so $V=(I-P_j)U+z^{-1}P_j U$ is analytic, belongs to the same Hardy space and satisfies $U=E_j V$. The boundary isometry gives equality of norms and $D_j U=z D_{j+1}V$. Iterate. The converse follows from the product identity. $\square$

Consequently, for the cost used in [(38.4.8)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3),

<a id="equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a-2"></a>

$$
\boxed{\quad K_s(D)=
                   \inf_{D_{N+s} V=1}{\left\|V\right\|_{\infty}} .\quad}
\tag{38.4.12}
$$

 This is an equality of optimal costs, including $+\infty$. The division in [(38.4.11)](#equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a) is entirely finite and uses only the row and its successive Taylor data.

<a id="subsection-zero-removal-in-the-scalar-tests-a-bound-that-improves-near-the-circle"></a>

### (vii) A bound that improves near the circle

Write $r=|z|$. By [(38.4.11)](#equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a),

<a id="equation-zero-removal-in-the-scalar-tests-a-bound-that-improves-near-the"></a>

$$
\begin{aligned}
   D_j(z)&=D_{j+1}(z)\big(P_j+z(I-P_j)\big),\\
   |D_{j+1}(z)|^2-|D_j(z)|^2
           &=(1-r^2)|D_{j+1}(z)(I-P_j)|^2 .
 \end{aligned}
\tag{38.4.13}
$$

 In particular $r|D_{j+1}(z)|\le|D_j(z)|\le|D_{j+1}(z)|$. Using [(38.4.1)](#equation-zero-removal-in-the-scalar-tests), [(38.4.8)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3), and [(38.4.12)](#equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a-2) gives

<a id="equation-zero-removal-in-the-scalar-tests-a-bound-that-improves-near-the-2"></a>

$$
|D_{N+s}(z)|\ge c_1
             \left(1+{\log^+}\frac{N+1}{s+1}\right)^{-\alpha}
                           \qquad(z\in{\mathbb D})
\tag{38.4.14}
$$

 for a constant $c_1>0$ depending only on $m,\delta$. If $r\ge1/2$, take $s=\lfloor 1/(1-r)\rfloor$. Then $r^s\ge1/4$, and $|D_N(z)|\ge r^s|D_{N+s}(z)|$. For $r<1/2$ use $s=0$. In both cases

<a id="equation-zero-removal-in-the-scalar-tests-a-bound-that-improves-near-the-3"></a>

$$
\boxed{\quad |D_N(z)|\ge
       \frac{c_2}{\big(1+\log(1+(N+1)(1-|z|))\big)^\alpha} .\quad}
\tag{38.4.15}
$$

 In particular every layer $(N+1)(1-|z|)\le C_0$ has a lower bound independent of $N$ for fixed $C_0$.

<a id="criterion-a-uniform-disk-lower-bound-after-zero-removal"></a>

#### Criterion 38.4.4. A uniform disk lower bound after zero removal

 Fix $m,\delta$. A pointwise lower bound by a positive constant on the entire disk for all $D_N$ from [(38.4.4)](#equation-zero-removal-in-the-scalar-tests-from-a-hilbert-row-to-a)–[(38.4.7)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-2) is equivalent to the full corona estimate for that row length and those data bounds. A full solution gives such a bound by [(38.4.8)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3), [(38.4.12)](#equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a-2). Conversely, ${\left\|D_N\right\|_{\infty}}\le1$, so the Hilbert disk corona theorem and [(38.4.12)](#equation-zero-removal-in-the-scalar-tests-one-elementary-inner-factor-at-a-2) give a uniform upper bound on $K_0(D)$. Equations [(38.4.8)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution-3) and the norm identity in [§38.4](#section-zero-removal-in-the-scalar-tests) give the assertion in the bidisk algebra. Use dilation and normal families for open-bidisk data. It suffices here to consider algebra rows.

<a id="subsection-zero-removal-in-the-scalar-tests-a-finite-least-squares-formula-at-the-center"></a>

### (viii) A finite least squares formula at the center

Let $D(z)=\sum_{l\ge0} a_l z^l$ and write $d_j=|D_j(0)|$. In the vector Hardy space define

$$
v_j(z)=\sum_{l=0}^j a_{j-l}^* z^l .
$$

 With the inner product linear in the first argument, $[z^j]DU=\langle U,v_j\rangle$. [Proposition 38.4.3](#proposition-one-elementary-inner-factor-at-a-time) and the extremal property of the constant coefficient in $H^2$ give

<a id="equation-zero-removal-in-the-scalar-tests-a-finite-least-squares-formula-at"></a>

$$
\boxed{\quad d_j=
       \operatorname{dist}_{H^2}\big(v_j,{\operatorname{span}}\{v_0,\ldots,v_{j-1}\}\big) .\quad}
\tag{38.4.16}
$$

 Indeed restrict the functional to columns with all the earlier coefficients zero, which by that proposition are $\Theta_j V$. On these it is $D_j(0)V(0)$ and the norm is attained on a constant $V$ of norm one if $d_j>0$. The maximizing $U=\Theta_j V$ can therefore be chosen to have supremum norm one as well. Formula [(38.4.16)](#equation-zero-removal-in-the-scalar-tests-a-finite-least-squares-formula-at) includes the case of linearly dependent earlier vectors.

The central gain is also an exact sum of squares,

<a id="equation-zero-removal-in-the-scalar-tests-a-finite-least-squares-formula-at-2"></a>

$$
d_{j+1}^2-d_j^2=|D_j'(0)(I-P_j)|^2,\qquad
   d_{j+l}^2=d_j^2+\sum_{i=j}^{j+l-1}|D_i'(0)(I-P_i)|^2 .
\tag{38.4.17}
$$

 This follows by taking the two mutually orthogonal components of $D_{j+1}(0)=D_j(0)+D_j'(0)(I-P_j)$.

**A quantitative consequence.** If $d_N\le c_1/2$ for the rows in [(38.4.14)](#equation-zero-removal-in-the-scalar-tests-a-bound-that-improves-near-the-2), then [(38.4.17)](#equation-zero-removal-in-the-scalar-tests-a-finite-least-squares-formula-at-2) gives

$$
\sum_{i=N}^{2N-1}|D_i'(0)(I-P_i)|^2
                                               \ge3c_1^2/4 .
$$

 Thus an estimate at $2N$ alone leaves open the possibility that most of the increase occurs after $N$. [§38.4(ix)](#subsection-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point) explains how to test every point by an analogous one-dimensional distance.

<a id="subsection-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point"></a>

### (ix) The distance at an arbitrary point

Let $k_a(z)=(1-\bar a z)^{-1}$ for $a\in{\mathbb D}$ and $e_a=\sqrt{1-|a|^2}\,k_a$. Put $L_N={\operatorname{span}}\{v_0,\ldots,v_{N-1}\}$, with $L_0=0$. Then, writing $M_D$ for multiplication by the row,

<a id="equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point"></a>

$$
\boxed{\quad |D_N(a)|=
                \operatorname{dist}_{H^2}(M_D^* z^N e_a,L_N) .\quad}
\tag{38.4.18}
$$

 As in [(38.4.16)](#equation-zero-removal-in-the-scalar-tests-a-finite-least-squares-formula-at), restrict to $L_N^\perp=\Theta_N H^2$. On writing the column as $\Theta_N V$ the functional is $\langle D_N V,e_a\rangle=\sqrt{1-|a|^2}D_N(a)V(a)$. Its norm is $|D_N(a)|$ by the reproducing property. At $a\ne0$ one may also use

<a id="equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point-2"></a>

$$
|D_N(a)|=|a|^{-N}
             \operatorname{dist}_{H^2}\big(D(a)^* e_a,L_N\big),
\tag{38.4.19}
$$

 by subtracting the Taylor terms of orders below $N$ from $e_a$, since $M_D^*e_a=D(a)^*e_a$ and $M_D^*z^j=v_j$. Formula [(38.4.18)](#equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point) avoids a small denominator near zero.

**A supremum norm version.** At every $a\in{\mathbb D}$ one has the exact identity

<a id="equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point-3"></a>

$$
|D_N(a)|=
       \sup_{\substack{{\left\|U\right\|_{\infty}}\le1\\ DU\in z^N{H^\infty}}}
                             |(z^{-N}DU)(a)| .
\tag{38.4.20}
$$

 Apply [Proposition 38.4.3](#proposition-one-elementary-inner-factor-at-a-time) and take $V$ constant at a norming vector for the row $D_N(a)$. Thus no loss in norm occurs in passing from the Hilbert calculation to these single-point tests. In [(38.4.20)](#equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point-3) the quotient is understood by analytic continuation across zero.

We next remove the weight and the change of coordinates in [(38.4.6)](#equation-zero-removal-in-the-scalar-tests-a-two-sided-comparison-of-solution) entirely. The resulting test is expressed using only bounded analytic bidisk functions and conditional averages.

<a id="subsection-zero-removal-in-the-scalar-tests-the-column-may-depend-on-the-point"></a>

### (x) The column may depend on the point

For the original $F,q,N$, let $\mathcal U$ be the set of bounded analytic bidisk columns $G$ satisfying

$$
{\left\|G\right\|_{\infty}}\le1,\qquad
                    q(z)(F_zG_z)\in z^N{H^\infty}({\mathbb D}).
$$

 For $G\in\mathcal U$ define the analytic scalar function $h_G(z)=z^{-N}q(z)(F_zG_z)$. We have ${\left\|h_G\right\|_{\infty}}\le1$. The constraint on $\mathcal U$ is linear before imposing the norm bound. It consists of $N$ scalar conditions. Put

$$
\kappa(F,q)=
                \inf_{a\in{\mathbb D}}\sup_{G\in\mathcal U}|h_G(a)|.
$$

<a id="theorem-the-column-may-depend-on-the-point"></a>

#### Theorem 38.4.5.

 For each kernel and row as above,

<a id="equation-zero-removal-in-the-scalar-tests-the-column-may-depend-on-the"></a>

$$
\boxed{\quad \frac1{\kappa(F,q)}
                 \le B_0(F,q)\le \mathfrak C_2(\kappa(F,q)/2) .\quad}
\tag{38.4.21}
$$

 Here $\mathfrak C_2(s)$ is a uniform solution bound for Hilbert space disk corona rows of norm between $s$ and $1$. By [(38.4.1)](#equation-zero-removal-in-the-scalar-tests) the quantity $\kappa(F,q)$ is positive. In particular a uniform positive answer to the single-point problem, allowing the column to vary with the point, would resolve the full bidisk problem when all finite lengths are covered.

**Proof.** A normalized solution gives the first bound. For the second, use the Banach space $E=\ell^\infty(\mathcal U)$ and the map

$$
b(z)=(h_G(z))_{G\in\mathcal U}\in E .
$$

 It is norm analytic, since the scalar functions are uniformly bounded and the local Cauchy estimates are uniform in $G$. Its norm is at least $\kappa(F,q)$ throughout the disk. [Theorem 18.4.1](selection-composition-and-retractions.md#theorem-banach-space-data-and-analytic-averages) gives an analytic map $\Lambda:{\mathbb D}\to E^*$ with

$$
\Lambda(z)b(z)=1,\qquad
                {\left\|\Lambda\right\|_{\infty}}\le\mathfrak C_2(\kappa(F,q)/2).
$$

<a id="subsection-zero-removal-in-the-scalar-tests-combining-the-choices-by-analytic-evaluation"></a>

### (xi) Combining the choices by analytic evaluation

For each $1\le i\le m$, let

$$
Y_i(z,w)=\Lambda(z)\big((G_i(z,w))_{G\in\mathcal U}\big).
$$

 The entries of the argument of $\Lambda$ are uniformly bounded analytic functions on the bidisk. Uniform local Cauchy estimates give norm holomorphy into $E$. It follows that $Y$ is jointly holomorphic. Pairing the column with any constant unit row gives ${\left\|Y\right\|_{\infty}}\le{\left\|\Lambda\right\|_{\infty}}$.

For each fixed $z$, $q(z)$ uses only finitely many Taylor coefficients in $w$. Those are continuous linear operations obtained from the corresponding vector-valued power series. Hence

$$
q(z)(F_zY_z)=
          \Lambda(z)\big((q(z)(F_zG_z))_{G\in\mathcal U}\big)
                                   =z^N\Lambda(z)b(z)=z^N.
$$

 This proves [(38.4.21)](#equation-zero-removal-in-the-scalar-tests-the-column-may-depend-on-the). The functional on the possibly very large space $\ell^\infty(\mathcal U)$ was never passed through an arbitrary pointwise boundary limit. $\square$

**What the constraints mean.** For $G$ bounded and analytic, the circle function

$$
H_G(t)=\int_{\mathbb T} F(t,w)G(t,w)P(t,w){{\,d} m_{{\mathbb T}}}(w)
$$

 is well defined almost everywhere. Its product with $t^N$ is the trace of $q(z)(F_zG_z)$, as follows from the finite coefficient formula and radial convergence. It has no frequencies below $-N$. Thus membership in $\mathcal U$ requires, besides the norm bound, precisely

<a id="equation-zero-removal-in-the-scalar-tests-combining-the-choices-by-analytic-evaluation"></a>

$$
\int_{\mathbb T} t^j H_G(t){{\,d} m_{{\mathbb T}}}(t)=0
                                      \qquad(1\le j\le N).
\tag{38.4.22}
$$

 In that case $H_G$ is the boundary value of $h_G$, so $h_G(a)$ is its Poisson average at $a$. At the origin the test just asks for a nonzero mean of specified size after imposing [(38.4.22)](#equation-zero-removal-in-the-scalar-tests-combining-the-choices-by-analytic-evaluation).

<a id="subsection-zero-removal-in-the-scalar-tests-only-one-polynomial-multiplier-remains"></a>

### (xii) Only one polynomial multiplier remains

Use the Poisson kernel $\mathsf P_a(t)=(1-|a|^2)/|t-a|^2$. For every $a$ the inner supremum defining $\kappa(F,q)$ is

<a id="equation-zero-removal-in-the-scalar-tests-only-one-polynomial-multiplier-remains"></a>

$$
\boxed{\quad
   \inf_{\lambda\in\mathbb C^N}
   \sup_{{\left\|G\right\|_{\infty}}\le1}
       \left|\int_{\mathbb T}
           \left(\mathsf P_a(t)+\sum_{j=1}^N\lambda_j t^j\right)
                       H_G(t){{\,d} m_{{\mathbb T}}}(t)\right| .\quad}
\tag{38.4.23}
$$

 Here $G$ is any bounded analytic bidisk column. Indeed the norm of the Poisson averaging functional on the common kernel of [(38.4.22)](#equation-zero-removal-in-the-scalar-tests-combining-the-choices-by-analytic-evaluation) is its distance in the full dual to the span of those $N$ functionals. This is Hahn–Banach, since the annihilator of that common kernel is their span by finite-dimensional factorization. A minimizer may be taken even if the functionals are dependent, by closedness and local compactness of their finite-dimensional span.

At $a=0$ this uses $1+\sum_{j=1}^N\lambda_j t^j$. For the other points one may replace the Poisson kernel by $1/(1-a\bar t)$, since they agree as tests of analytic functions. The change on functions whose negative spectrum lies in $[-N,-1]$ is absorbed by adjusting the $N$ coefficients.

**A bound in terms of how many moments are imposed.** Combining [(38.4.1)](#equation-zero-removal-in-the-scalar-tests) and [(38.4.21)](#equation-zero-removal-in-the-scalar-tests-the-column-may-depend-on-the) gives

$$
\inf_{a\in{\mathbb D}}\sup_{G\in\mathcal U}|h_G(a)|
                   \ge c(m,\delta)(1+\log(N+1))^{-\alpha}.
$$

 All of the expressions [(38.4.18)](#equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point), [(38.4.20)](#equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point-3), and [(38.4.23)](#equation-zero-removal-in-the-scalar-tests-only-one-polynomial-multiplier-remains) require only a single point at a time. The pointwise condition in [Theorem 38.4.5](#theorem-the-column-may-depend-on-the-point) uses a norm constraint on the original column. The one in [(38.4.20)](#equation-zero-removal-in-the-scalar-tests-the-distance-at-an-arbitrary-point-3) uses the Hilbert row built for a particular boundary test. The equivalence for uniform estimates does not assert that their numerical values agree.

<a id="subsection-zero-removal-in-the-scalar-tests-a-uniform-bound-when-the-span-is-small"></a>

### (xiii) A uniform bound when the span is small

Let $L\subset{\mathcal Q}$ be a linear space of dimension $k$. Suppose that $q(z)\in L$ for all $z\in{\mathbb D}$. Then

<a id="equation-zero-removal-in-the-scalar-tests-a-uniform-bound-when-the-span"></a>

$$
B_0(F,q)\le C(m,\delta,k)
\tag{38.4.24}
$$

 independently of the two degrees of $P$. In fact a single column works for all tests taking values in $L$, and satisfies

<a id="equation-zero-removal-in-the-scalar-tests-a-uniform-bound-when-the-span-2"></a>

$$
\ell(F_zG_z-1)=0\qquad(\ell\in L,\ z\in{\mathbb D}).
\tag{38.4.25}
$$

 No independence as a function of $z$ is required.

To see this, take an Auerbach basis $\ell_1,\ldots,\ell_k$ in $L$, with the vectors and their coordinate functionals of norm one. Such a basis is obtained by maximizing the absolute determinant of $k$ unit vectors in fixed coordinates. Replacing a single vector proves the bound for its coordinate functional. Then

$$
k^{-1}|c|_2\le
      \left\|k^{-1/2}\sum_{i=1}^k c_i\ell_i\right\|_{{\mathcal Q}}
                            \le |c|_2 .
$$

 Apply [(18.4.9)](selection-composition-and-retractions.md#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first-2) to the constant family $k^{-1/2}\ell_i$. The hypotheses hold with $\beta=1/k$. This proves [(38.4.25)](#equation-zero-removal-in-the-scalar-tests-a-uniform-bound-when-the-span-2), hence [(38.4.24)](#equation-zero-removal-in-the-scalar-tests-a-uniform-bound-when-the-span). $\square$

**An approximation consequence.** Suppose instead that $\sup_{z\in{\mathbb D}}\operatorname{dist}_{{\mathcal Q}}(q(z),L)\le\eta$. For the column in [(38.4.25)](#equation-zero-removal-in-the-scalar-tests-a-uniform-bound-when-the-span-2) we then have

$$
\sup_{z\in{\mathbb D}}|q(z)(F_zG_z)-z^N|
                                      \le (1+C(m,\delta,k))\eta .
$$

 This estimate is for the error in the scalar equation. Small error would suffice in the norm formula for the full problem if it held below a fixed threshold less than one for all kernels, with a uniform cost bound. Indeed the proof by positive measures in [§18.4(ix)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus)–[§18.4(xi)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-is-enough) then gives a positive lower bound after normalization.

<a id="subsection-zero-removal-in-the-scalar-tests-a-simple-family-requires-arbitrarily-large-spans"></a>

### (xiv) A simple family requires arbitrarily large spans

Let $P(t,w)$ be the Fejér kernel of degree $N$ evaluated at $tw$, so the probability in $w$ concentrates near $w=\bar t$. For $0\le j\le N$,

$$
q(t)(w^j)= \left(1-\frac j{N+1}\right)t^{N-j}.
$$

 We show that for every $L\subset{\mathcal Q}$ of dimension $k<l=\lfloor N/2\rfloor+1$,

<a id="equation-zero-removal-in-the-scalar-tests-a-simple-family-requires-arbitrarily-large"></a>

$$
\boxed{\quad \sup_{z\in{\mathbb D}}\operatorname{dist}_{{\mathcal Q}}(q(z),L)
                      \ge \frac12\sqrt{1-k/l} .\quad}
\tag{38.4.26}
$$

 Map $a\in{\mathcal Q}$ to $J_l a=l^{-1/2}(a(1),a(w),\ldots,a(w^{l-1}))$. This is a contraction into $\ell_2^l$. Let $\Pi$ be the orthogonal projection onto the orthogonal complement of $J_lL$. Orthogonality of the distinct circle frequencies gives

$$
\int_{\mathbb T} |\Pi J_l q(t)|_2^2{{\,d} m_{{\mathbb T}}}(t)
     =\frac1l\sum_{j=0}^{l-1}
         \left(1-\frac j{N+1}\right)^2|\Pi e_j|_2^2
                   \ge\frac{l-k}{4l}.
$$

 Each squared norm in the integral is bounded by $\operatorname{dist}_{{\mathcal Q}}(q(t),L)^2$. Continuity up to the circle therefore proves [(38.4.26)](#equation-zero-removal-in-the-scalar-tests-a-simple-family-requires-arbitrarily-large).

This calculation shows why simply picking a fixed large number of constant tests and approximating the kernel in their span cannot settle [(38.4.21)](#equation-zero-removal-in-the-scalar-tests-the-column-may-depend-on-the) in general. It makes no assertion of a large division cost for this particular kernel. Even a family with a large span may admit another way to build a bounded column. What remains open here is a lower bound in [(38.4.21)](#equation-zero-removal-in-the-scalar-tests-the-column-may-depend-on-the) or equivalently in the pointwise criterion in [§38.4(vii)](#subsection-zero-removal-in-the-scalar-tests-a-bound-that-improves-near-the-circle), independent of both degrees and valid for every fixed $m,\delta$.

<a id="section-taylor-matrices-of-the-corona-ideal"></a>

## 38.5. Taylor matrices of the corona ideal

With one singular inner function fixed in advance, hypothetical failure constrains every nonzero element of a certain closed ideal. Sampling on a cyclic group expresses the restriction in terms of the Taylor matrix. A square sum improvement is formulated separately.

Let ${\mathcal H}={H^\infty(\mathbb D^2)}$. For $A=\sum_{k,l\ge0}a_{kl}z^kw^l\in{\mathcal H}$ let $\tau_n(A)$ denote the sum of the singular values of $(a_{kl})_{0\le k,l<n}$. By Parseval and Cauchy–Schwarz, $\tau_n(A)\le\sqrt n{\left\|A\right\|_{\infty}}$. Fix the number of entries $m$. A corona row $F\in\mathcal H^m$ has $\inf_{{\mathbb D^2}}|F|>0$.

<a id="theorem-taylor-matrices-of-the-corona-ideal"></a>

#### Theorem 38.5.1. (conditional)

 There is one fixed singular inner function $b$ on ${\mathbb D}$ with the following property. Suppose the bidisk corona theorem fails for length $m$. Then there is a corona row $F$ of that length for which every nonzero $A$ in

$$
{\mathcal I}=\overline{b(zw){\mathcal H}+F\mathcal H^m}^{\,{\left\|\cdot\right\|_{\infty}}}
$$

 satisfies

<a id="equation-taylor-matrices-of-the-corona-ideal"></a>

$$
\boxed{\qquad
 \lim_{n\to\infty}
  \frac{\sqrt{\log n}\,(\log\log n)(\log\log\log n)^5}
       {\sqrt n}\ \tau_n(A)=+\infty .
 \qquad}
\tag{38.5.1}
$$

 Only sufficiently large $n$ enter this expression. In particular, a sufficient condition for the full theorem is that for every corona row its ideal contain a nonzero element satisfying, along some sequence $n\to\infty$,

<a id="equation-taylor-matrices-of-the-corona-ideal-2"></a>

$$
\tau_n(A)\le C_A\sqrt n\,(\log n)^{-1/2-\epsilon_A}
                        \qquad(\epsilon_A>0).
\tag{38.5.2}
$$

 Even the closed ideal with the additional generator above can be used in this condition.

**What is missing.** The proof gives a necessary feature of any negative answer after a holomorphic substitution. It does not prove existence of an element satisfying [(38.5.2)](#equation-taylor-matrices-of-the-corona-ideal-2) for arbitrary data.

<a id="subsection-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a-square-sum"></a>

### (i) An arbitrarily slow gain in a square sum

Regard the whole Taylor matrix of $A$ as a Hilbert–Schmidt operator on $\ell^2$, with singular values $s_1(A)\ge s_2(A)\ge\cdots$. The sum of their squares is at most $\left\|A\right\|_{\infty}^2$.

<a id="theorem-an-arbitrarily-slow-gain-in-a-square-sum"></a>

#### Theorem 38.5.2.

 Let $\omega(k)\ge1$ be any nondecreasing sequence tending to infinity. There is one singular inner function $b_\omega$ on the disk such that the following are equivalent.

1. The bidisk corona theorem holds for rows of length $m$.

2. For every corona row $F$ of that length, some nonzero $A\in\overline{b_\omega(zw){\mathcal H}+F\mathcal H^m}$ satisfies

   <a id="equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a"></a>

   $$
   \sum_{k\ge1}\omega(k)s_k(A)^2<\infty .
   \tag{38.5.3}
   $$

One can omit $b_\omega(zw)$ from this condition. The choice of the weight is made before the row is specified. For a single prescribed $A$ there is always some increasing weight tending to infinity with [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a), by summability of the unweighted series.

**Why these statements concern [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate).** The functions used here all have the form

$$
b(s)=\exp\!\left(-\sum_a c_a\,\frac{a+s}{a-s}\right),
                    \quad a\in{\mathbb T},\quad c_a>0,\quad\sum c_a<\infty .
$$

 There is at least one atom. On disks of any fixed pseudohyperbolic radius with centers approaching an atom radially, $b$ tends uniformly to zero by Harnack's inequality. By a diagonal choice this also holds for some radii increasing to 1. Thus these are in the large-disk case of [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate). Here the possible target $A$ need only meet a restriction on its singular values. Neither the target nor the coefficients are required to satisfy uniform norm estimates across rows.

<a id="subsection-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-of-the-ideal"></a>

### (ii) How to test a nonzero element of the ideal

Assume there is a corona row $F^0$ without a bounded holomorphic inverse. We construct a single holomorphic self-map $\Phi$ of the bidisk and finite lists of bidisk automorphisms $A_{j,v}$. For the normalized average over the list at scale $j$ we obtain, locally uniformly,

<a id="equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element"></a>

$$
\operatorname{av}_v\left\|\Phi\circ A_{j,v}-{\mathrm{id}}\right\|_\infty\to0,\qquad
   \operatorname{av}_v|b(zw)\circ A_{j,v}|\to0 .
\tag{38.5.4}
$$

 Here the norm in the first average is the maximum over two coordinate values at the point under consideration. Attach boundary directions $\xi_{j,v}\in{\mathbb T^2}$ to the maps.

If $\tau_n(A)$ is small at the corresponding scales, then for any trigonometric polynomial $g$ on ${\mathbb T^2}$,

<a id="equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2"></a>

$$
\operatorname{av}_v g(\xi_{j,v}) A\circ A_{j,v}
                \longrightarrow\int_{{\mathbb T^2}}g A^*{\,d}{m_{\mathbb T^2}}
\tag{38.5.5}
$$

 locally uniformly along those scales, where $A^*$ denotes the a.e. radial boundary values and ${m_{\mathbb T^2}}$ is Haar probability. This holds even though most of the points of a fine product grid have been omitted. The key estimate is a decomposition of the sampling error matrix into two matrices, one small in operator norm and one small in Hilbert–Schmidt norm.

Take $F=F^0\circ\Phi$. By [(38.5.4)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element) a bounded column multiplied by $F$, under the averaging on the left of [(38.5.5)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2), becomes $F^0$ times another bounded column up to a locally vanishing error. The generator $b(zw)$ disappears. If $A\ne0$, one can choose $g$ making the right side of [(38.5.5)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2) a nonzero constant. If $A$ belongs to the indicated closed ideal, this puts a nonzero constant arbitrarily close to the ideal of $F^0$, a contradiction. We give the argument for the closure and the precise estimates below.

<a id="subsection-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples"></a>

### (iii) Choosing the number of samples

All indices $j$ below start at a sufficiently large integer. Choose integers $N=N_j\ge2^j$. No upper bound or fixed ratio is required. Define

$$
\ell=\log j,\quad d=\log\ell,\qquad
  M=\lceil N d\rceil,\quad
  K=\left\lfloor\frac{N}{j\ell d^3}\right\rfloor,\quad
  L=\left\lfloor\frac{N}{d^2}\right\rfloor .
$$

 These quantities depend on $j$. We use $K$ sampled product phases and $L$ samples per phase. Introduce the scales

$$
T_j=\frac{\sqrt N}{\sqrt j\,\ell\,d^4},\quad
       \beta=\frac dN,\qquad D=\frac dN .
$$

 The notation distinguishes the mass $\beta$ assigned to each phase and the minimum separation $D$ between retained points in either coordinate pair, measured by the maximum of the two circular distances. The relevant estimates are

<a id="equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples"></a>

$$
\begin{gathered}
    \sum_j K\beta<\infty,\qquad
    K D+L D=o(1),\\
    u_j=\sqrt{\frac{\ell M}{K L}}\asymp
                \sqrt{\frac jN}\,\ell\,d^3,\qquad
    T_j u_j=O(1/d),\qquad M u_j^2\le Cj\ell^2 d^7 .
 \end{gathered}
\tag{38.5.6}
$$

 The first estimate follows from convergence of $\sum 1/(j\log j(\log\log j)^2)$. All are uniform in the allowed $N$.

**Purpose of $T_j$.** For the construction using this sequence, we prove that

<a id="equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples-2"></a>

$$
A\in{\mathcal I},\qquad \tau_{M_j}(A)\le T_j
       \text{ for infinitely many }j\qquad\Longrightarrow\quad A=0.
\tag{38.5.7}
$$

 For [Theorem 38.5.1](#theorem-taylor-matrices-of-the-corona-ideal) we take $N_j=2^j$. For [Theorem 38.5.2](#theorem-an-arbitrarily-slow-gain-in-a-square-sum) we use the freedom to place each scale further out.

<a id="subsection-taylor-matrices-of-the-corona-ideal-sampling-on-a-cyclic-group"></a>

### (iv) Sampling on a cyclic group

Use the group ${\mathbb Z}/M{\mathbb Z}$, with $\zeta=e^{2\pi i/M}$. Choose independent uniform labels $a_k$ for $1\le k\le K$, and independent uniform $i_{kl}$ for $1\le l\le L$, independent also of the $a_k$'s. Our list consists of the $KL$ points

$$
\xi_{kl}=(\zeta^{i_{kl}},\zeta^{a_k-i_{kl}}).
$$

 Define real $M\times M$ matrices, with canonical coordinate vectors $e_i$ and all-ones column ${\mathbf 1}$, by

$$
{\mathsf S}=\frac M{KL}\sum_{k,l}e_{i_{kl}}e_{a_k-i_{kl}}^{\mathsf T},
            \qquad \mathsf I_0=\frac1M{\mathbf 1}\mathbf 1^{\mathsf T}.
$$

 The factor $M$ will be canceled by normalizing the matrix of function values. Use $\|\cdot\|_{{\mathrm{op}}}$ and $\|\cdot\|_{{\mathrm{HS}}}$ for operator and Hilbert–Schmidt norms.

<a id="lemma-sampling-on-a-cyclic-group"></a>

#### Lemma 38.5.3.

 For each sufficiently large $j$ the samples may be fixed so that

<a id="equation-taylor-matrices-of-the-corona-ideal-sampling-on-a-cyclic-group"></a>

$$
{\mathsf S}-\mathsf I_0=U_j+V_j,\qquad
    \left\|U_j\right\|_{{\mathrm{op}}}\le C u_j,\qquad \left\|V_j\right\|_{{\mathrm{HS}}}\longrightarrow0.
\tag{38.5.8}
$$

 Moreover after deleting $o(KL)$ samples the remaining list is separated by at least $D$ on ${\mathbb T^2}$, with the convention of [§38.5(iii)](#subsection-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples). Distances around a single circle use normalized arc length. The matrix in [(38.5.8)](#equation-taylor-matrices-of-the-corona-ideal-sampling-on-a-cyclic-group) uses the *entire* list.

**Separation.** The expected proportion of phase labels with a different label index within $3D$ of the same phase is at most $C K(D+1/M)$, including coincidences. Within each label the expected proportion of first coordinates having another within $D$ is at most $C L(D+1/M)$. Delete such samples. The remaining points are separated, since the angular distance between their products is at most the sum of the two angular distances. The expected deleted fraction tends to zero by [(38.5.6)](#equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples).

<a id="subsection-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations"></a>

### (v) Controlling the cyclic permutations

For $a\in{\mathbb Z}/M{\mathbb Z}$ write $W_a e_i=e_{a-i}$. Given the phases, the conditional expectation of ${\mathsf S}$ is $\mathsf S_0=K^{-1}\sum_k W_{a_k}$, and the expectation of $\mathsf S_0$ is $\mathsf I_0$. Let $\|X\|_{S_q}^q={\operatorname{Tr}}((XX^*)^{q/2})$. For an integer $p=\lceil\ell\rceil$ we show

<a id="equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations"></a>

$$
{\mathbb E}\left\|{\mathsf S}-\mathsf I_0\right\|_{S_{2p}}^{2p}
                        \le M\left(\frac{CpM}{KL}\right)^p.
\tag{38.5.9}
$$

**Symmetrization.** For independent matrices $X_i$ and independent random signs $\varepsilon_i$, equally likely $1,-1$,

<a id="equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations-2"></a>

$$
{\mathbb E}\left\|\sum_i(X_i-{\mathbb E} X_i)\right\|_{S_{2p}}^{2p}
   \le 2^{2p}{\mathbb E}\left\|\sum_i\varepsilon_i X_i\right\|_{S_{2p}}^{2p}.
\tag{38.5.10}
$$

 Use independent copies in place of the means by Jensen's inequality. Each difference can be multiplied by its own random sign without changing the joint distribution. Then use the triangle inequality followed by convexity.

Apply [(38.5.10)](#equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations-2) to $\mathsf S_0-\mathsf I_0$. In the trace expansion of the signed $2p$-th moment of the sum, only strings of indices occurring with even multiplicity survive. They can all be counted by pairing their positions and assigning an index to each pair. There are at most $(2p)^p K^p$ choices. Each trace has modulus at most $M$ since the matrices $W_a$ are unitary. After normalization this gives

$$
{\mathbb E}\left\|\mathsf S_0-\mathsf I_0\right\|_{S_{2p}}^{2p}
                                      \le M(Cp/K)^p .
$$

 As $L\le M$, this is sufficient for the phase part of [(38.5.9)](#equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations). The conditional moment for ${\mathsf S}-\mathsf S_0$ requires a different count, since each summand is a single matrix unit.

<a id="subsection-taylor-matrices-of-the-corona-ideal-a-count-with-repeated-labels"></a>

### (vi) A count with repeated labels

Condition on the $a_k$'s. Put $Q=KL$ and $X_{kl}=e_{i_{kl}}e_{a_k-i_{kl}}^{\mathsf T}$. For the signed, unnormalized sum, expand ${\operatorname{Tr}}((XX^*)^p)$ with $X=\sum_{kl}\varepsilon_{kl}X_{kl}$. After expectation in the signs, bound the sum using all pairings as in [§38.5(v)](#subsection-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations). Repeated labels can occur across pairs. Each matrix unit product has nonnegative trace.

Fix a pairing and its labels $(k,l)$, with $b$ distinct labels used. Start at any of the $M$ coordinate vectors in the trace, applying the factors from right to left. For a previously unused label, a nonzero step at coordinate $q$ requires either $i_{kl}=q$ or $a_k-i_{kl}=q$, as specified by the presence of the adjoint. In either case the conditional probability is exactly $1/M$. The step then determines its next coordinate. A previously used label has already been revealed. Thus the expected trace is at most $M M^{-b}$, even if we ignore closure of the walk.

For each pairing, summing $M^{-b}$ over label assignments gives at most

<a id="equation-taylor-matrices-of-the-corona-ideal-a-count-with-repeated-labels"></a>

$$
(Q/M)^p\prod_{v=0}^{p-1}\big(1+v(M-1)/Q\big)
                              \le 2(Q/M)^p .
\tag{38.5.11}
$$

 Indeed choose the labels independently among $Q$ possibilities. Each repeat contributes a factor $M$ to $M^{p-b}$ and has conditional probability at most $v/Q$ after $v$ choices. The last estimate uses $p^2M/Q\to0$, by [§38.5(iii)](#subsection-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples). Multiplying [(38.5.11)](#equation-taylor-matrices-of-the-corona-ideal-a-count-with-repeated-labels) by $M(2p)^p$, using [(38.5.10)](#equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations-2), and restoring the normalization $(M/Q)^{2p}$ gives

$$
{\mathbb E}\left\|{\mathsf S}-\mathsf S_0\right\|_{S_{2p}}^{2p}
                            \le 2M(CpM/Q)^p.
$$

 This estimate holds for every choice of phases. Combining the two parts by the triangle inequality proves [(38.5.9)](#equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations).

<a id="subsection-taylor-matrices-of-the-corona-ideal-only-the-large-singular-values-need-removal"></a>

### (vii) Only the large singular values need removal

Fix a sufficiently large absolute $C_0$ and let $t=C_0u_j$. Use the singular value decomposition of ${\mathsf S}-\mathsf I_0$. Keep terms with singular value at most $t$ in $U_j$ and the rest in $V_j$. By [(38.5.9)](#equation-taylor-matrices-of-the-corona-ideal-controlling-the-cyclic-permutations),

<a id="equation-taylor-matrices-of-the-corona-ideal-only-the-large-singular-values-need"></a>

$$
{\mathbb E}\left\|V_j\right\|_{{\mathrm{HS}}}^2
    \le t^{2-2p}{\mathbb E}\left\|{\mathsf S}-\mathsf I_0\right\|_{S_{2p}}^{2p}
    \le M t^2 \left(\frac{Cp}{C_0^2\ell}\right)^p=o(1).
\tag{38.5.12}
$$

 Choose $C_0$ so that the last power is at most $j^{-5}$. This suffices by the final bound in [(38.5.6)](#equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples). The expected sum of the squared norm on the left and the fraction deleted in [§38.5(iv)](#subsection-taylor-matrices-of-the-corona-ideal-sampling-on-a-cyclic-group) tends to zero, so there is a choice with both conclusions. This proves [Lemma 38.5.3](#lemma-sampling-on-a-cyclic-group). $\square$

**Application to any array of values.** Let $B$ be the matrix of values of a function on the product grid, divided by $M$. The difference of its sampled mean and its full grid mean, for the function before this division, is $\sum_{i,k}({\mathsf S}-\mathsf I_0)_{ik} B_{ik}$. By [(38.5.8)](#equation-taylor-matrices-of-the-corona-ideal-sampling-on-a-cyclic-group) its modulus is at most

<a id="equation-taylor-matrices-of-the-corona-ideal-only-the-large-singular-values-need-2"></a>

$$
C u_j \left\|B\right\|_{S_1}+o(1)\left\|B\right\|_{{\mathrm{HS}}}.
\tag{38.5.13}
$$

 Here $S_1$ denotes the trace norm, the sum of singular values. Use trace duality for $U_j$ and Cauchy–Schwarz for $V_j$. All estimates apply to complex matrices even though the sampling matrices are real. The error in [(38.5.13)](#equation-taylor-matrices-of-the-corona-ideal-only-the-large-singular-values-need-2) is uniform over the arrays.

Arbitrary rotations of the entire second-coordinate grid are permitted. Keep the same indices and view $B$ as the corresponding matrix of rotated values. This freedom will be used in [§38.5(xi)](#subsection-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations) to separate the effects of different scales. No random choice will be needed after [Lemma 38.5.3](#lemma-sampling-on-a-cyclic-group).

<a id="subsection-taylor-matrices-of-the-corona-ideal-converting-to-an-analytic-estimate"></a>

### (viii) Converting [(38.5.13)](#equation-taylor-matrices-of-the-corona-ideal-only-the-large-singular-values-need-2) to an analytic estimate

Choose a rotation $\theta_j\in{\mathbb T}$, to be specified later. Write $v=(k,l)$ and use

$$
(t_v,w_v)=\xi_{j,v}=
       (\zeta^{i_{kl}},\theta_j\zeta^{a_k-i_{kl}}),\qquad
           t_v w_v=\alpha_{j,k}=\theta_j\zeta^{a_k}.
$$

 Put $s=1-1/N$, $L_s(x)=(s+x)/(1+sx)$, and set

$$
A_{j,v}(x,y)=\big(t_v L_s(x),w_v L_s(y)\big).
$$

 Use these maps for the whole list. For $(x,y)$ in a fixed compact subset of ${\mathbb D^2}$,

<a id="equation-taylor-matrices-of-the-corona-ideal-converting-to-an-analytic-estimate"></a>

$$
|1-L_s(x)|\le C/N,\qquad 1-|L_s(x)|\ge c/N,
\tag{38.5.14}
$$

 and likewise for $y$, by the disk automorphism formula.

<a id="lemma-analytic-form-of-the-sampling-estimate"></a>

#### Lemma 38.5.4. Analytic form of the sampling estimate

 If $A\in{\mathcal H}$ and $\tau_{M_j}(A)\le T_j$ on a subsequence, then [(38.5.5)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2) holds along it for every trigonometric polynomial $g$. Any choices of the rotations work.

**Approximation on the grid.** Write $u=L_s(x),v'=L_s(y)$ and consider $H(t,w)=A(ut,v'w)$ on ${\mathbb T^2}$. Its two angular derivatives have supremum at most $CN{\left\|A\right\|_{\infty}}$ by [(38.5.14)](#equation-taylor-matrices-of-the-corona-ideal-converting-to-an-analytic-estimate) and Cauchy's estimate. Convolve in each variable by the nonnegative kernel

$$
J(t)=c_q\left|\sum_{a=0}^{q-1}t^a\right|^4,
                      \qquad q=\lfloor M/3\rfloor,\quad
                      \int_{\mathbb T} J{{\,d} m_{{\mathbb T}}}=1 .
$$

 Its first absolute angular moment is at most $C/M$. Indeed before normalization the kernel is bounded by $C\min(q^4,|1-t|^{-4})$, and on a small arc of length $c/q$ around 1 it is bounded below by $c' q^4$. Thus $H$ is approximated to uniform error $O(N/M){\left\|A\right\|_{\infty}}=o(1){\left\|A\right\|_{\infty}}$.

<a id="subsection-taylor-matrices-of-the-corona-ideal-the-discrete-fourier-matrices-are-unitary"></a>

### (ix) The discrete Fourier matrices are unitary

The approximating polynomial is analytic in both variables and has degree less than $M$ in each. Its Taylor matrix is the first $M$-by-$M$ block of $A$, multiplied on the left and right by diagonal contractions. The diagonal entries combine powers of $u,v'$ with Fourier coefficients of a nonnegative kernel of integral one.

The normalized matrix of values of the polynomial on the rotated grid is obtained by further left and right multiplication by unitary Fourier matrices and unimodular diagonal matrices. The division by $M$ supplies the two factors $M^{-1/2}$. Hence this normalized matrix has trace norm at most $\tau_M(A)$, and Hilbert–Schmidt norm at most ${\left\|A\right\|_{\infty}}$ by Parseval. Multiplication of the values by a fixed Laurent monomial in $t,w$ adds two unitary diagonal factors. For a trigonometric polynomial $g$ we may sum these estimates with the absolute values of its coefficients.

By [(38.5.13)](#equation-taylor-matrices-of-the-corona-ideal-only-the-large-singular-values-need-2) the difference between the two means of $gH$ tends to zero, since $u_j T_j=o(1)$ by [(38.5.6)](#equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples). The uniform approximation error tends to zero as well. The whole grid mean differs from the integral of $gH$ on ${\mathbb T^2}$ by at most $C_{g,A}N/M$, using the derivative bound and the mesh size, uniformly in the rotation. Finally,

$$
\int_{{\mathbb T^2}}g(t,w)\, A(ut,v'w){\,d}{m_{\mathbb T^2}}(t,w)
                  \longrightarrow\int_{{\mathbb T^2}}g A^*{\,d}{m_{\mathbb T^2}} .
$$

 For each monomial of $g$ the integral uses at most one Taylor coefficient, and $u,v'\to1$ uniformly on the fixed compact set. This proves [(38.5.5)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2). $\square$

**Two technical points.** The averaging uses the directions $(t_v,w_v)$ in $g$, not the interior images of the automorphisms. The Taylor block is taken at the origin. No bound on a larger block and no rate for the square-summable tail of the coefficients enter [Lemma 38.5.4](#lemma-analytic-form-of-the-sampling-estimate).

<a id="subsection-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-samples"></a>

### (x) Making one generator small at the samples

For $\tau\in{\mathbb D}$ define

<a id="equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the"></a>

$$
H_j(\tau)=\beta\sum_{k=1}^{K}
                   \frac{\alpha_{j,k}+\tau}{\alpha_{j,k}-\tau},
        \qquad b(\tau)=\exp\!\left(-\sum_j H_j(\tau)\right).
\tag{38.5.15}
$$

 The parameters $\beta,K$ are those of scale $j$. Here repeated phases are counted repeatedly. All $H_j$ have positive real part. Convergence on compact sets follows from $\sum H_j(0)=\sum K\beta<\infty$, and the defining measure is positive, finite and atomic. This gives the singular inner function used in the theorem.

At a sample $v=(k,l)$, put $\tau=(zw)\circ A_{j,v}$. By [(38.5.14)](#equation-taylor-matrices-of-the-corona-ideal-converting-to-an-analytic-estimate) one has, uniformly on compact sets,

$$
|\tau-\alpha_{j,k}|\le C/N,\qquad
                              1-|\tau|\ge c/N.
$$

 The corresponding term in the sum in [(38.5.15)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the) gives

<a id="equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-2"></a>

$$
{\operatorname{Re}} H_j(\tau)\ge
          \beta\,\frac{1-|\tau|^2}{|\alpha_{j,k}-\tau|^2}
                                     \ge c'\,d\longrightarrow\infty .
\tag{38.5.16}
$$

 It follows that $b(\tau)\to0$ uniformly for all samples at scale $j$.

**Weights for the substitution.** Set

$$
P_j=H_j/(1+H_j),\qquad D_j=1/(1+H_j),
              \quad E_j=\prod_{a>j}D_a,\qquad q_j=P_j^2 E_j^2 .
$$

 Then $|P_j|^2+|D_j|^2\le1$. The products converge locally uniformly by [(38.5.15)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the), and

<a id="equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-3"></a>

$$
\sum_j |q_j|\le1,\qquad P_j(\tau)\longrightarrow1.
\tag{38.5.17}
$$

 The inequality follows by telescoping $(1-|D_j|^2)\prod_{a>j}|D_a|^2$, and the convergence follows from [(38.5.16)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-2). The series in [(38.5.17)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-3) has locally uniformly small tails.

<a id="subsection-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations"></a>

### (xi) A simultaneous choice of rotations

We need the future factors $E_j$ to have little effect on average at the present samples. The choice of phases before the rotations has already been made by [Lemma 38.5.3](#lemma-sampling-on-a-cyclic-group). There are rotations $\theta_j$ for which

<a id="equation-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations"></a>

$$
\frac1K\sum_{k=1}^K
             \big(1-{\operatorname{Re}} E_j(s^2\alpha_{j,k})\big)
                              \le\sum_{a>j} H_a(0) .
\tag{38.5.18}
$$

 Here $s=1-1/N_j$.

**Proof.** Truncate all products at some terminal scale $J$. Choose rotations backwards, beginning with $\theta_J$. At stage $j$ the later factors have already been fixed. The average of the left side over $\theta_j$ is

$$
1-\prod_{j<a\le J}(1+H_a(0))^{-1}
                                      \le\sum_{a>j} H_a(0),
$$

 by the mean value property applied to the finite product. Hence there is a choice at each stage with the desired bound. Take a subsequence as $J\to\infty$ converging in each rotation. The tails of the products on every fixed smaller disk are uniformly small in *all* rotations, since $|1-D_a(\tau)|\le(1+|\tau|)H_a(0)/(1-|\tau|)$. This proves [(38.5.18)](#equation-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations). $\square$

Since $|E_j|\le1$, $|1-E_j|^2\le2(1-{\operatorname{Re}} E_j)$. The right side of [(38.5.18)](#equation-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations) tends to zero, so the mean absolute deviation of the future product from 1 tends to zero at the sample centers. The same holds on every compact set of automorphism parameters. Indeed for $\|X\|_\infty\le r<1$, apply Schwarz–Pick to $E_j((zw)\circ A_{j,v}(X))$ along the line from the origin. For disk values $a,b$ with $\rho(a,b)\le r$, one has $|1-a|\le(1+r)|1-b|/(1-r)$. Together with [(38.5.17)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-3) this proves

<a id="equation-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations-2"></a>

$$
\operatorname{av}_v {\left|1-q_j((zw)\circ A_{j,v}(X))\right|}
                                   \longrightarrow0
\tag{38.5.19}
$$

 uniformly on compact sets.

<a id="subsection-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale"></a>

### (xii) One map for a single scale

Use the retained, $D$-separated points of [Lemma 38.5.3](#lemma-sampling-on-a-cyclic-group) after rotation and write $\Lambda_j$ for their indices. Let $a=\sqrt d/N$ and, for a retained index $v$, put

$$
R_v(z,w)=
        \left(\frac{a}{a+1-\bar t_v z}\right)^4
        \left(\frac{a}{a+1-\bar w_v w}\right)^4 .
$$

 There is an absolute constant $C$ such that

<a id="equation-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale"></a>

$$
\sum_{v\in\Lambda_j}|R_v(z,w)|
                             \le 1+C(a/D)^4=1+C/d^2 .
\tag{38.5.20}
$$

**Proof.** Choose boundary directions for $z,w$, using any direction for a zero coordinate. At angular distance $r$ in the maximum metric from that pair of directions, the modulus of the product is bounded by $C'(1+r/a)^{-4}$. This follows since $|a+1-\bar t z|$ is at least a constant times $a$ plus the angular distance of the directions. Use the larger distance in one factor and the bound 1 for the other. Keep one nearest point with bound 1. By separation all other points are at distance at least $D/2$. In the range $2^{l-1}D\le r<2^lD$, $l\ge0$, there are at most $C''2^{2l}$ points, by disjoint squares. Summing gives [(38.5.20)](#equation-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale). $\square$

Use the holomorphic map

$$
\Psi_j(X)=\frac1{1+C/d^2}
                   \sum_{v\in\Lambda_j} R_v(X)\, A_{j,v}^{-1}(X).
$$

 Its values lie in the open bidisk by [(38.5.20)](#equation-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale). For $v\in\Lambda_j$, its own weight at $A_{j,v}(X)$ tends to 1 uniformly on compact sets, by [(38.5.14)](#equation-taylor-matrices-of-the-corona-ideal-converting-to-an-analytic-estimate) and $Na=\sqrt d\to\infty$. The other absolute weights therefore sum to $o(1)$. We get

<a id="equation-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale-2"></a>

$$
\sup_{v\in\Lambda_j}
             \left\|\Psi_j(A_{j,v}(X))-X\right\|_\infty\longrightarrow0
\tag{38.5.21}
$$

 locally uniformly.

<a id="subsection-taylor-matrices-of-the-corona-ideal-recovering-the-original-row-on-average"></a>

### (xiii) Recovering the original row on average

With [(38.5.17)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-3) and [(38.5.20)](#equation-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale), set

$$
\Phi(z,w)=\sum_j q_j(zw)\Psi_j(z,w).
$$

 The series converges locally uniformly, and at each point the sum of the absolute weights is at most 1. The image lies in the open bidisk, since each map with a nonzero weight has values of norm strictly smaller than 1. If all weights vanish, the value is zero.

At $A_{j,v}(X)$, the absolute sum of the weights from all other scales is at most $1-|q_j((zw)\circ A_{j,v}(X))|$. By [(38.5.19)](#equation-taylor-matrices-of-the-corona-ideal-a-simultaneous-choice-of-rotations-2) and [(38.5.21)](#equation-taylor-matrices-of-the-corona-ideal-one-map-for-a-single-scale-2) we get

$$
\operatorname{av}_v \left\|\Phi(A_{j,v}(X))-X\right\|_\infty\to0
$$

 on compact sets. This uses the estimate $o(1)$ for the fraction of omitted points and the bound 2 there. Together with [(38.5.16)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-2) this proves [(38.5.4)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element).

**Passing through a bounded function.** For every fixed bounded holomorphic row $F^0$, putting $F=F^0\circ\Phi$, we also have

<a id="equation-taylor-matrices-of-the-corona-ideal-recovering-the-original-row-on-average"></a>

$$
\operatorname{av}_v
             |F(A_{j,v}(X))-F^0(X)|\longrightarrow0
\tag{38.5.22}
$$

 locally uniformly. On a fixed compact bidisk take a slightly larger compact bidisk. Use a derivative bound on the larger one where the two arguments are close. Where they differ by more than half the gap of the radii, use $2{\left\|F^0\right\|_{\infty}}$ and the preceding mean displacement estimate. This argument requires no boundary continuity of $F^0$.

The angular samples used in [Lemma 38.5.4](#lemma-analytic-form-of-the-sampling-estimate), including those omitted from interpolation, are precisely the samples in [(38.5.22)](#equation-taylor-matrices-of-the-corona-ideal-recovering-the-original-row-on-average). Thus [(38.5.5)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2) and [(38.5.22)](#equation-taylor-matrices-of-the-corona-ideal-recovering-the-original-row-on-average) can be applied in the same average even though $F^0$ and the future column multiplying it are not subject to any Taylor matrix bound.

<a id="subsection-taylor-matrices-of-the-corona-ideal-a-single-fourier-coefficient-gives-a-constant"></a>

### (xiv) A single Fourier coefficient gives a constant

Suppose a corona row $F^0$ of length $m$ has no bounded inverse. Take $F=F^0\circ\Phi$ as above, which preserves the lower bound. Let $A$ be in ${\mathcal I}=\overline{b(zw){\mathcal H}+F\mathcal H^m}$ with $\tau_{M_j}(A)\le T_j$ for infinitely many $j$. For $A\ne0$, choose a monomial $g(t,w)=\bar t^a\bar w^q$ on the torus such that

$$
c=\int_{{\mathbb T^2}}g A^*{\,d}{m_{\mathbb T^2}}\ne0 ,
$$

 with nonnegative integer exponents. Choose a scalar $V$ and a column $Y$, both bounded holomorphic, such that

$$
{\left\|A-b(zw)V-FY\right\|_{\infty}}<|c|/2 .
$$

 No bound on the norms of $V,Y$ is needed.

Along the indicated subsequence the columns

$$
Y_j(X)=\operatorname{av}_v
                         g(\xi_{j,v}) Y(A_{j,v}(X))
$$

 are bounded by ${\left\|Y\right\|_{\infty}}$. Pass to a further subsequence converging locally uniformly to a bounded column $Y_*$. Apply the weighted average to the approximation of $A$. [Lemma 38.5.4](#lemma-analytic-form-of-the-sampling-estimate) gives $c$ in the limit. The term with $V$ goes to zero by [(38.5.16)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the-2), and by [(38.5.22)](#equation-taylor-matrices-of-the-corona-ideal-recovering-the-original-row-on-average) the last term converges to $F^0Y_*$, since $Y$ is fixed and bounded. It follows that

$$
{\left\|c-F^0Y_*\right\|_{\infty}}\le |c|/2 .
$$

 Thus $Y_* /(F^0Y_*)$ is a bounded inverse of $F^0$, a contradiction. This proves [(38.5.7)](#equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples-2).

In fact the same proof with any trigonometric polynomial $g$ bounds the limiting error by the original uniform error times $\int|g|$. To justify the last mean use [(38.5.5)](#equation-taylor-matrices-of-the-corona-ideal-how-to-test-a-nonzero-element-2) for the constant 1 and uniform approximation of $|g|$ by trigonometric polynomials.

<a id="subsection-taylor-matrices-of-the-corona-ideal-passing-from-selected-sizes-to-every-size"></a>

### (xv) Passing from selected sizes to every size

Choose $N_j=2^j$ throughout the construction. The sequence $M_j$ is eventually increasing with $M_{j+1}/M_j\to 2$. For every fixed nonzero $A\in{\mathcal I}$, [(38.5.7)](#equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples-2) implies that for all sufficiently large $j$, depending on $A$,

<a id="equation-taylor-matrices-of-the-corona-ideal-passing-from-selected-sizes-to-every"></a>

$$
\tau_{M_j}(A)>
                  \frac{\sqrt{2^j}}{\sqrt j\,(\log j)(\log\log j)^4}.
\tag{38.5.23}
$$

 The trace norm cannot increase under compression, so $\tau_n(A)\ge\tau_{M_j}(A)$ for $M_j\le n<M_{j+1}$. In this range, uniformly,

$$
\begin{gathered}
       n\asymp 2^j\log\log j,\qquad \log n\asymp j,\\
       \log\log n\asymp\log j,\qquad
                     \log\log\log n\asymp\log\log j .
 \end{gathered}
$$

 Substitution into the left side of [(38.5.1)](#equation-taylor-matrices-of-the-corona-ideal) gives the lower bound $c(\log\log j)^{1/2}$, which diverges. This proves [(38.5.1)](#equation-taylor-matrices-of-the-corona-ideal) and the implication from [(38.5.2)](#equation-taylor-matrices-of-the-corona-ideal-2). Conversely, when all rows are solvable the constant 1 belongs to every ideal and has $\tau_n=1$. $\square$

**A distance formula.** For this same ${\mathcal I}$, if $\tau_{M_j}(A)\le T_j$ infinitely often, whether or not $A\in{\mathcal I}$, then

<a id="equation-taylor-matrices-of-the-corona-ideal-passing-from-selected-sizes-to-every-2"></a>

$$
\operatorname{dist}_{{\mathcal H}}(A,{\mathcal I})={\left\|A\right\|_{\infty}} .
\tag{38.5.24}
$$

 Indeed the last paragraph of [§38.5(xiv)](#subsection-taylor-matrices-of-the-corona-ideal-a-single-fourier-coefficient-gives-a-constant) gives $\operatorname{dist}_{{\mathcal H}}(A,{\mathcal I})\ge  |\int g A^*{\,d}{m_{\mathbb T^2}}|/\int|g|{\,d}{m_{\mathbb T^2}}$ for every nonzero trigonometric polynomial $g$. Otherwise the same limit would again give an inverse. Take the supremum, using density of trigonometric polynomials in $L^1({\mathbb T^2})$. The reverse inequality uses zero. This also applies to all $A$ satisfying [(38.5.2)](#equation-taylor-matrices-of-the-corona-ideal-2).

<a id="subsection-taylor-matrices-of-the-corona-ideal-using-the-freedom-to-space-the-grids"></a>

### (xvi) Using the freedom to space the grids

Fix the weight $\omega$ of [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a). In the construction take $N_j\ge2^j$ growing fast enough that

$$
\omega(\lfloor\sqrt{M_j}\rfloor)\ge j^4.
$$

 This is possible however slowly $\omega$ tends to infinity. Let $b_\omega$ be the function [(38.5.15)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the) for this new sequence. Assume $A$ satisfies [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a), and denote the square root of that sum by $C_A$.

For $M=M_j$, each singular value of the finite compression is bounded by the corresponding one for the full matrix. Indeed compress a rank less than $k$ approximation and use the operator norm characterization of the $k$-th singular value. Splitting the sum at $n=\lfloor\sqrt M\rfloor$ and using Cauchy–Schwarz gives

<a id="equation-taylor-matrices-of-the-corona-ideal-using-the-freedom-to-space-the"></a>

$$
\begin{aligned}
        \tau_M(A)&\le \sum_{k=1}^M s_k(A)\\
                  &\le C_A\left(\sqrt n+
                         \frac{\sqrt M}{\sqrt{\omega(n)}}\right)\\
                  &\le C_A(M^{1/4}+\sqrt M/j^2)=o(T_j).
 \end{aligned}
\tag{38.5.25}
$$

 For the last relation use $M\asymp N\log\log j$, $N\ge2^j$ and the definition of $T_j$ in [§38.5(iii)](#subsection-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples). If the full assertion fails, [(38.5.7)](#equation-taylor-matrices-of-the-corona-ideal-choosing-the-number-of-samples-2) for this sequence forces every such $A\in{\mathcal I}$ to vanish. This proves sufficiency of [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a), and necessity again uses the constant 1. $\square$

**Examples of the condition.** A finite sum of separated products has finite matrix rank and satisfies [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a) for every weight with finite entries. Taking $\omega(k)=1+\log k$, a finite logarithmically weighted sum of the squared singular values suffices. One can also take any fixed number of iterated logarithms, modified to be positive on the initial indices. No common bound on the weighted sums over the rows is needed.

<a id="subsection-taylor-matrices-of-the-corona-ideal-the-remaining-regularity-question"></a>

### (xvii) The remaining regularity question

The quantitative statement also applies to some targets outside the finite rank setting. For example let $A(z,w)=g(zw)$ for a bounded disk function $g(s)=\sum_{k\ge0}c_k s^k$. The Taylor matrix is diagonal, so

$$
\tau_n(A)=\sum_{k<n}|c_k|.
$$

 The condition in [(38.5.2)](#equation-taylor-matrices-of-the-corona-ideal-2) therefore includes many infinite series. It does not cover arbitrary bounded $g$ by this argument. In particular the nonzero generator constructed in [(38.5.15)](#equation-taylor-matrices-of-the-corona-ideal-making-one-generator-small-at-the) would itself have to satisfy [(38.5.1)](#equation-taylor-matrices-of-the-corona-ideal) in the negative case.

**A distinction about the two weights.** Every $A\in{\mathcal H}$ satisfies

$$
\lim_{n\to\infty}\tau_n(A)/\sqrt n=0 .
$$

 To see this, split the sum of the first $n$ singular values of the full matrix at a fixed index and use the arbitrarily small square-sum tail. This reasoning yields no uniform decay rate over the unit ball. For [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a), given any single square-summable list $s_k$, choose increasing cutoffs $N_l$ such that $\sum_{k\ge N_l}s_k^2\le 2^{-l}$. Then $\omega(k)=1+\sum_{l:N_l\le k}1$ is an admissible weight for that list.

Thus merely taking a nonzero entry of each row and choosing a weight afterwards does not prove [Theorem 38.5.2](#theorem-an-arbitrarily-slow-gain-in-a-square-sum)'s hypothesis. A positive proof by this route would need *one* prescribed unbounded weight for which every corona row admits a nonzero element with [(38.5.3)](#equation-taylor-matrices-of-the-corona-ideal-an-arbitrarily-slow-gain-in-a), or the subsequential improvement in [(38.5.2)](#equation-taylor-matrices-of-the-corona-ideal-2). Only a single scalar element is needed, and it can belong to the norm closure of the ideal.

The sample construction also shows why the two-dimensional boundary behavior matters. Many Fourier coefficients are tested through one trace norm. Pointwise bounds on individual Taylor coefficients do not supply the required estimate for the sum of the singular values.

<a id="section-a-cauchy-integral-criterion"></a>

## 38.6. A Cauchy integral criterion

Choose two bounded inverses of a polynomial pair on the torus, each analytic in its own coordinate. The determinant records their discrepancy. The Cauchy integral test measures a quotient norm of that determinant using finite Hermitian pencils.

A polynomial pair $F$ with $\delta\le|F|\le1$ on the bidisk admits two bounded columns $H_z,H_w$ on the torus satisfying $FH_z=FH_w=1$. Each is analytic in the variable indicated by its subscript. Solve the ordinary disk problems on the slices. Put

$$
D=\det(H_w,H_z).
$$

 Use smooth choices of norm at most $K_\delta$ as in [§38.6(i)](#subsection-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers). Write $d(t,s)=D(\psi(t),\psi(s))$ for $\psi(t)=(t-i)/(t+i)$.

**The test.** Given finite Hermitian $A>0,\ B,\ C>0$, define the operator from the positive frequencies of $t$ to the negative frequencies of $s$ by

<a id="equation-a-cauchy-integral-criterion"></a>

$$
\boxed{\quad
 \begin{aligned}
  S_d(A,B+iC)h
     &=P^s_-\int_{\mathbb R} d(t,s)K_{B+iC}(s,t)h(t){\,d} t,\\
  K_Z(s,t)&=\frac{-i}{2\pi}A^{1/2}(sI-tA-Z)^{-1}.
 \end{aligned}\quad}
\tag{38.6.1}
$$

 All real-line norms use Lebesgue measure.

The uniform bidisk theorem for pairs is equivalent to a bound for [(38.6.1)](#equation-a-cauchy-integral-criterion) depending only on $\delta,K_\delta$. One may take $A$ real with just two allowed eigenvalues $1/j,j$, $B$ real and $C$ a positive scalar. For any bounded scalar $d$, the norm change in [(38.6.1)](#equation-a-cauchy-integral-criterion) between $C$ and $e^u C$ is at most $\frac12 |u|{\left\|d\right\|_{\infty}}$. This leaves a possible accumulation as the height tends to zero. We give an exact distance formula, a version for all row lengths, and an example showing what the separate Fourier constraints alone miss.

<a id="subsection-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers"></a>

### (i) What the scalar symbol remembers

Let $A_0=A({\mathbb D^2})$ denote the bidisk algebra and $M(F)=\inf\{{\left\|G\right\|_{\infty}}:G\in A_0^m,\ FG=1\}$. For polynomial rows with the indicated lower bound a solution exists by the maximal ideal theorem, since the characters are evaluations on the closed bidisk by polynomial density. A bounded analytic solution in the open bidisk gives the same infimum by dilating the solution and dividing by its pairing with $F$, uniformly close to 1.

For fixed $w\in{\mathbb T}$ apply Carleson's theorem [[11]](../references.md#ref-carleson-corona) to the normalized row in $z$. Dilate the solution and divide as above, keeping a bound $K_\delta$ with room to spare. Near this $w$ divide again by the pairing with the varying row. A finite smooth partition of unity on the $w$-circle gives a smooth column $H_z$ on ${\mathbb T^2}$, analytic in $z$, with $F H_z=1$. Obtain $H_w$ in the other order.

**For pairs.** Use $J=(-f_2,f_1)^{\mathsf T}$, so that $\det(X,J)=FX$. For any solution $G^0\in A_0^2$ the functions

$$
b_z=\det(G^0,H_z),\qquad b_w=\det(G^0,H_w)
$$

 are analytic in their indicated variable. Then

<a id="equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers"></a>

$$
\begin{aligned}
       H_z=G^0+J b_z,\qquad H_w=G^0+J b_w,\qquad
       D=b_z-b_w,\qquad H_z-H_w=J D .
 \end{aligned}
\tag{38.6.2}
$$

 In particular $D$ has no Fourier coefficients with both indices strictly negative. It is bounded by $K_\delta^2$. Neither of these two properties requires a uniform estimate for $G^0$.

<a id="subsection-a-cauchy-integral-criterion-which-part-of-the-symbol-must-be-split"></a>

### (ii) Which part of the symbol must be split

For any smooth $D$ on ${\mathbb T^2}$ with the same Fourier zeros define

$$
R(z,w)=\sum_{k<0,\,l\ge0}\widehat D(k,l)z^k w^l,\qquad
       Q(R)=\inf_{a\in A_0}{\left\|R-a\right\|_{\infty}}.
$$

 Both the sum and the full Fourier series of $D$ converge absolutely. Write $\mathcal Z,\mathcal W$ for the closed subspaces of $C({\mathbb T^2})$ with nonnegative first and second indices respectively.

**A scalar identity.**

<a id="equation-a-cauchy-integral-criterion-which-part-of-the-symbol-must"></a>

$$
Q(R)=\inf\{{\left\|W\right\|_{\infty}}:D=Z-W,\ Z\in\mathcal Z,\
                                        W\in\mathcal W\}.
\tag{38.6.3}
$$

 In fact $D-R\in\mathcal Z,\ R\in\mathcal W$. In any proposed decomposition $W+R$ belongs to both spaces and hence to $A_0$, by product Fejér means. Conversely one can use $W=-R+a,\ Z=D-R+a$. Thus the norm of $Z$ is controlled as well.

For the determinant [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers) this gives

<a id="equation-a-cauchy-integral-criterion-which-part-of-the-symbol-must-2"></a>

$$
\boxed{\quad
          Q(R)\le K_\delta M(F),\qquad
          M(F)\le K_\delta+Q(R).\quad}
\tag{38.6.4}
$$

 For the first use [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers) and take infima. For the second a decomposition in [(38.6.3)](#equation-a-cauchy-integral-criterion-which-part-of-the-symbol-must) gives the common column

$$
H_z-JZ=H_w-JW .
$$

 It lies in $A_0^2$, still solves the equation, and the second expression gives the norm estimate since $|J|=|F|\le1$.

For general bounded analytic data, estimates on polynomial rows at each fixed positive lower bound suffice. Use uniform polynomial approximation to dilated rows, rescale with a fixed loss of lower bound, and take normal limits. This passage is used for each fixed row length below.

<a id="subsection-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms"></a>

### (iii) A supremum of integral operator norms

For a smooth $D$ as in [§38.6(ii)](#subsection-a-cauchy-integral-criterion-which-part-of-the-symbol-must-be-split), use the real-line function $d$ of [§38.6](#section-a-cauchy-integral-criterion). Define ${\mathfrak N}(d)$ to be the supremum of ${\left\|S_d(A,B+iC)\right\|}$ over all finite Hermitian $A,B,C$ with $A,C>0$.

<a id="theorem-a-supremum-of-integral-operator-norms"></a>

#### Theorem 38.6.1.

<a id="equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms"></a>

$$
\boxed{\qquad {\mathfrak N}(d)=Q(R).\qquad}
\tag{38.6.5}
$$

 The supremum is unchanged if one uses only

<a id="equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-2"></a>

$$
A={\operatorname{diag}}(j^{-1}I,jI),\quad j\ge2\text{ integral},
        \qquad B\text{ real symmetric},\qquad C=yI,\ y>0 ,
\tag{38.6.6}
$$

 with equal multiplicities for the two slopes. For these $A,B$ the limit $y\downarrow0$ suffices if one uses the norms of the strong limits.

**A separate estimate for the height.** For any bounded measurable $d$ and $Z,Z'$ with positive definite imaginary parts $C,C'$, the operator defined by the *difference* of the two kernels times $d$, even without the frequency projections, has norm at most

<a id="equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-3"></a>

$$
\frac{{\left\|d\right\|_{\infty}}}{2}
               {\left\|C'^{-1/2}(Z'-Z)C^{-1/2}\right\|} .
\tag{38.6.7}
$$

 For an individual kernel and arbitrary $d$ we only use the pairing on compactly supported integrable test vectors, unless boundedness has been shown. In [(38.6.1)](#equation-a-cauchy-integral-criterion), smoothness on the compactified plane is more than enough for boundedness. The difference assertion itself makes no smoothness assumption.

The estimate in [(38.6.7)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-3) can be integrated along matrix paths, giving the logarithm in [§38.6](#section-a-cauchy-integral-criterion). We first prove the precise identity [(38.6.5)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms).

<a id="subsection-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils"></a>

### (iv) Testing a continuous function on pencils

For $v\in C({\mathbb T^2})$, at real $t$ put

$$
V_{A,B}(t)=v\big(\psi(t),\psi(tA+B)\big)
$$

 by the spectral calculus of $tA+B$. Let $P^t_+$ be the Hardy projection on $L^2({\mathbb R};\mathbb C^N)$ and $P^t_-=I-P^t_+$. We claim

<a id="equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils"></a>

$$
Q(v):={\operatorname{dist}}(v,A_0)
          =\sup_{A,B}{\left\|P^t_- M_{V_{A,B}}P^t_+\right\|} .
\tag{38.6.8}
$$

 The supremum permits all Hermitian $A>0,B$, and one can restrict to the $A,B$ of [(38.6.6)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-2). For the easy bound subtract an analytic approximant. Its evaluation acts on the Hardy space since the two Cayley transforms are contractive analytic matrices, unitary at real arguments. Use approximation in $A_0$.

**The interpolation input.** We use the following consequence of the finite argument in [§29.5(i)](commuting-matrices.md#subsection-affine-pencils-why-two-endpoint-slopes-suffice)–[§29.5(iii)](commuting-matrices.md#subsection-affine-pencils-a-finite-failed-interpolation-problem). Let $L$ be an analytic polynomial row and $J_0$ an analytic polynomial on the bidisk. Write $L_{A,B},J_{0;A,B}$ for the corresponding matrix multipliers. If, on the Hardy spaces, for all $A,B$ of [(38.6.6)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-2),

<a id="equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils-2"></a>

$$
M_{J_{0;A,B}} M_{J_{0;A,B}}^*
                   \le r^2 M_{L_{A,B}} M_{L_{A,B}}^* ,
\tag{38.6.9}
$$

 then $L W=J_0$ for a bounded analytic column $W$ of norm at most $r$ on the bidisk.

We include the argument for a general right side. This also specifies why the two slopes can be prescribed before choosing the finite matrices.

<a id="subsection-a-cauchy-integral-criterion-an-arbitrary-right-side"></a>

### (v) An arbitrary right side

Take finitely many points $(t_k,s_k)\in\mathbb H^2$ and abbreviate $L_k,J_k$ for the values at their Cayley images. If interpolation with norm $r>0$ fails, finite Agler separation gives a Hermitian matrix $K$ with

$$
\begin{gathered}
      \sum_{k,l}(r^2 L_k L_l^*-J_k\bar J_l) K_{kl}<0,\\
      P=\left[\frac{t_k-\bar t_l}{2i}K_{kl}\right]>0,
      \qquad Q_0=\left[\frac{s_k-\bar s_l}{2i}K_{kl}\right]>0.
 \end{gathered}
$$

 Indeed separate from sums of positive matrices multiplied entrywise by $1-z_k\bar z_l$ and $1-w_k\bar w_l$. The cone is closed by the diagonal bound. Membership gives a contractive interpolant for the row $rL$ by the isometry construction in [§29.5(iii)](commuting-matrices.md#subsection-affine-pencils-a-finite-failed-interpolation-problem)–[§29.5(iv)](commuting-matrices.md#subsection-affine-pencils-from-the-separating-matrix-to-a-pencil), replacing the constant on the output side at point $k$ by $\bar J_k$. Add a small positive scalar matrix to the separator before converting to half-plane coordinates.

Choose $j\ge2$ so $j^{-1}P<Q_0<jP$. For $A={\operatorname{diag}}(j^{-1}I,jI)$ choose independent vectors $u_k$ with Gram matrix $P$ and $A$-Gram matrix $Q_0$. Stack Gram vectors of the two positive matrices $(jP-Q_0)/(j-j^{-1})$ and $(Q_0-j^{-1}P)/(j-j^{-1})$. The rule $B u_l=(\bar s_l I-\bar t_l A)u_l$ has Hermitian extension since $(s_k-\bar s_l)P_{kl}=(t_k-\bar t_l)(Q_0)_{kl}$. We may use [(38.6.9)](#equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils-2) also with this complex $B$ by doubling with its conjugate and using a real basis for the conjugation swapping the copies, then diagonalizing the real slope.

Testing [(38.6.9)](#equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils-2) on the sum of Hardy kernels at $t_k$ times $u_k$ contradicts the strict inequality, since the adjoints act there by the conjugated values and the Gram matrix is a positive multiple of $K$. Normal families finish the proof. The case $r=0$ follows by taking a limit.

<a id="subsection-a-cauchy-integral-criterion-a-small-auxiliary-coefficient"></a>

### (vi) A small auxiliary coefficient

For a trigonometric polynomial $v$, take $d_0\ge1$ so that $P_0=J v$ is analytic polynomial with $J=(zw)^{d_0}$. Denote by $q$ the supremum on the right of [(38.6.8)](#equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils), restricted to [(38.6.6)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-2).

On each test let $U=M_{J_{A,B}}$, an isometry on the Hardy space by boundary unitarity. For input $h$ in this space decompose

$$
M_{P_{0;A,B}}h=a+U b,\qquad
          b=P^t_+ V_{A,B}h,\qquad a=J_{A,B} P^t_- V_{A,B}h .
$$

 The second vector $a$ is analytic by subtraction. Hence, for $\epsilon>0$,

$$
\begin{aligned}
   M_{P_{0;A,B}}h&=[I,\epsilon^{-1}U]\binom{a}{\epsilon b},\\
   \left\|a\right\|_2^2+\epsilon^2\left\|b\right\|_2^2
       &\le(q^2+\epsilon^2\left\|v\right\|_{\infty}^2)\left\|h\right\|_2^2 .
 \end{aligned}
$$

 Taking the product of this operator factorization with its adjoint gives [(38.6.9)](#equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils-2) for $L=(1,J/\epsilon)$ and $J_0=P_0$. We obtain bounded analytic $a_0,b_0$ such that

$$
P_0=a_0+J b_0,\qquad
                  {\left\|a_0\right\|_{\infty}}\le(q^2+\epsilon^2\left\|v\right\|_{\infty}^2)^{1/2}.
$$

 Dilate both variables by $r\uparrow1$. On the torus $P_0(rz,rw)/J(rz,rw)\to v$ uniformly, and division by $J(rz,rw)$ costs $r^{-2d_0}$. The dilates of $b_0$ belong to $A_0$, proving $Q(v)\le q$ on letting $\epsilon\downarrow0$. Uniform approximation by trigonometric polynomials gives [(38.6.8)](#equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils) for continuous $v$, as both sides are 1-Lipschitz in the uniform norm. $\square$

<a id="subsection-a-cauchy-integral-criterion-the-operator-behind-the-integral"></a>

### (vii) The operator behind the integral

Fix finite Hermitian $A>0,B$. Write $Y(t)=tA+B,\ T(s)=A^{-1/2}(sI-B)A^{-1/2}$. By [Theorem 29.5.2](commuting-matrices.md#theorem-an-exact-unitary-change-of-variables), there is a unitary $\mathcal U_B$ from the $t$-space to the $s$-space given by

$$
(\mathcal U_B h)(s)=\sum_{t\in\operatorname{spec}T(s)}
              E_{T(s)}(t)A^{-1/2}h(t).
$$

 Here $E$ denotes the orthogonal projection onto the specified eigenspace. It takes Hardy spaces onto one another. In particular $\mathcal U_B P^t_\pm=P^s_\pm\mathcal U_B$. Write $U_\pm(B)=\mathcal U_B P^t_\pm$.

For a scalar function $d(t,s)=\sum d_k(t)e_k(s)$ with $\sum{\left\|d_k\right\|_{\infty}}{\left\|e_k\right\|_{\infty}}<\infty$ and continuous factors, write

<a id="equation-a-cauchy-integral-criterion-the-operator-behind-the-integral"></a>

$$
d\cdot V=\sum M_{e_k} V M_{d_k}.
\tag{38.6.10}
$$

 Use the ordinary Fourier expansion in the Cayley variables throughout, or its grouped subseries. This has the intended meaning of pointwise multiplication of a kernel when integrated on compact sets. In the case of $\mathcal U_B$, the spectral identity gives

<a id="equation-a-cauchy-integral-criterion-the-operator-behind-the-integral-2"></a>

$$
d\cdot \mathcal U_B=\mathcal U_B M_{d(t,Y(t))},\qquad
                    {\left\|d\cdot \mathcal U_B\right\|}\le{\left\|d\right\|_{\infty}} .
\tag{38.6.11}
$$

 Indeed $A^{1/2}$ maps the eigenspace of $Y(t)$ at $s$ onto that of $T(s)$ at $t$, so each term in the sum for $\mathcal U_B$ uses exactly the value $d(t,s)$.

**Separate signs.** If $d$ is analytic in $t$, then $(d\cdot U_-(B))P^t_+=0$. If it is analytic in $s$, then $P^s_-(d\cdot U_+(B))=0$. Both assertions follow term by term in [(38.6.10)](#equation-a-cauchy-integral-criterion-the-operator-behind-the-integral).

<a id="subsection-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients"></a>

### (viii) Removing the irrelevant Fourier coefficients

Abbreviate $r(t,s)=R(\psi(t),\psi(s))$ and put

$$
S_d(A,B+i0)=P^s_-(d\cdot U_-(B))P^t_+ .
$$

 Since $d-r$ is analytic in $t$, and $r$ in $s$, the two sign rules imply

<a id="equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients"></a>

$$
\begin{aligned}
     S_d(A,B+i0)
        &=P^s_-(r\cdot U_-(B))P^t_+\\
        &=P^s_-(r\cdot\mathcal U_B)P^t_+\\
        &=\mathcal U_B P^t_- M_{R(\psi(t),\psi(Y(t)))}P^t_+ .
  \end{aligned}
\tag{38.6.12}
$$

 Thus [(38.6.8)](#equation-a-cauchy-integral-criterion-testing-a-continuous-function-on-pencils) gives $\sup_{A,B}{\left\|S_d(A,B+i0)\right\|}=Q(R)$, including the restricted slopes and real matrices in [(38.6.6)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-2).

**A regularization.** Let $\mathcal P_y$ on the $t$-line be the Poisson operator with multiplier $\exp(-y|p|)$ at frequency $p$. For $y>0$ the operator $\mathcal U_B P^t_- \mathcal P_y$ has kernel

<a id="equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients-2"></a>

$$
\frac{-i}{2\pi}(T(s)-tI-iyI)^{-1}A^{-1/2}
      =\frac{-i}{2\pi}A^{1/2}
                       (sI-tA-B-iy A)^{-1}.
\tag{38.6.13}
$$

 Indeed the scalar kernel for negative frequencies is $(-i/2\pi)/(x-t-iy)$ at output $x$, by integrating the Fourier exponential over the negative half-line. Apply the spectral formula in [§38.6(vii)](#subsection-a-cauchy-integral-criterion-the-operator-behind-the-integral). The convergence to $U_-(B)$ as $y\downarrow0$ is strong and uniformly bounded. It therefore also holds after applying [(38.6.10)](#equation-a-cauchy-integral-criterion-the-operator-behind-the-integral), by summability. The next argument allows any positive imaginary part.

<a id="subsection-a-cauchy-integral-criterion-moving-any-positive-distance-vertically"></a>

### (ix) Moving any positive distance vertically

Write $P(x)=1/(\pi(1+x^2))$ on ${\mathbb R}$. We claim that the kernel in [(38.6.1)](#equation-a-cauchy-integral-criterion) gives the operator

<a id="equation-a-cauchy-integral-criterion-moving-any-positive-distance-vertically"></a>

$$
K_{B+iC}
                  =\int_{\mathbb R} P(x)U_-(B+xC){\,d} x .
\tag{38.6.14}
$$

 For the proof insert the regularization [(38.6.13)](#equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients-2) at all $B+xC$. For fixed $s,t$, the matrix

$$
(sI-tA-B-xC-iyA)^{-1}
$$

 is bounded analytic in $x$ in the upper half-plane, continuous on its closure, by the strict sign of the imaginary part. The Poisson integral evaluates it at $x=i$. Test the resulting formula on bounded compactly supported input and output vectors. Fubini at fixed $y>0$ follows from the resolvent bound. As $y\to0$ the resulting kernel converges uniformly on compact sets, since $C>0$. On the operator side use dominated convergence for the regularized contractions acting on each input. This proves [(38.6.14)](#equation-a-cauchy-integral-criterion-moving-any-positive-distance-vertically), including contractivity.

**Taking a limit.** The map $B\mapsto U_-(B)$ is strongly continuous. Indeed on the lower Hardy space use the dense span of the vectors $(t-z)^{-1}v$, ${\operatorname{Im}} z>0$. Their images are $A^{1/2}(sI-zA-B)^{-1}v$. Use pointwise continuity, the bound on compact sets from $({\operatorname{Im}} z)A>0$ and a bound $O(1/|s|)$ at infinity locally uniform in $B$. On the upper Hardy space the operator is zero.

Multiply [(38.6.14)](#equation-a-cauchy-integral-criterion-moving-any-positive-distance-vertically) by $d$ using [(38.6.10)](#equation-a-cauchy-integral-criterion-the-operator-behind-the-integral), then apply the frequency projections. The resulting norm is at most the supremum in [(38.6.12)](#equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients), for arbitrary $A,B,C$. Conversely for $C=yI$ the integral tends strongly to the boundary operator as $y\downarrow0$, by continuity and dominated convergence. This proves [(38.6.5)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms) and the restrictions in [(38.6.6)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-2). $\square$

<a id="subsection-a-cauchy-integral-criterion-two-integrals-of-positive-matrices"></a>

### (x) Two integrals of positive matrices

For any fixed $Z=B+iC$, $C>0$, set

$$
R_Z(s,t)=(sI-tA-Z)^{-1}.
$$

 We have the two exact identities

<a id="equation-a-cauchy-integral-criterion-two-integrals-of-positive-matrices"></a>

$$
\begin{aligned}
      \int_{\mathbb R} R_Z^* C R_Z{\,d} s&=\pi I &&\text{for fixed }t,\\
      \int_{\mathbb R} A^{1/2} R_Z C R_Z^* A^{1/2}{\,d} t
                              &=\pi I &&\text{for fixed }s .
 \end{aligned}
\tag{38.6.15}
$$

 Indeed $R_Z^* C R_Z=R_Z C R_Z^*={\operatorname{Im}} R_Z$ by subtracting the inverse matrices. For the first equality the poles in $s$ are in the upper half-plane, and the expansion at infinity begins with $s^{-1}I$. Close the contour in the lower half-plane to obtain the principal value $i\pi I$. For the second use

$$
A^{1/2}R_Z A^{1/2}=(A^{-1/2}(sI-Z)A^{-1/2}-tI)^{-1}.
$$

 The poles in $t$ lie in the lower half-plane and the first term at infinity is $-t^{-1}I$. Closing in the upper half-plane again gives $i\pi I$. The imaginary parts are absolutely integrable.

**Proof of [(38.6.7)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-3).** By the inverse difference identity $R_{Z'}-R_Z=R_{Z'}(Z'-Z)R_Z$. Against vectors $h(t),g(s)$ the absolute integral of the kernel difference times $d$ is at most

$$
\begin{aligned}
 \frac{{\left\|d\right\|_{\infty}}}{2\pi}
      {\left\|C'^{-1/2}(Z'-Z)C^{-1/2}\right\|}
       &\left(\iint\left\|C'^{1/2}R_{Z'}^* A^{1/2}g(s)\right\|^2
                                                 {\,d} t{\,d} s\right)^{1/2}\\
       {}\cdot&\left(\iint\left\|C^{1/2}R_Z h(t)\right\|^2
                                                  {\,d} s{\,d} t\right)^{1/2}.
 \end{aligned}
$$

 The two factors from [(38.6.15)](#equation-a-cauchy-integral-criterion-two-integrals-of-positive-matrices) give $\pi\left\|g\right\|_2\left\|h\right\|_2$. This proves [(38.6.7)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-3). $\square$

<a id="subsection-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels"></a>

### (xi) A matrix between the two kernels

Let $A',Z'$ act on another finite space with $A'>0$, $C'={\operatorname{Im}} Z'>0$, and $J$ map the first space to the second. Suppose $A'J=JA$. Denote the operator of [(38.6.1)](#equation-a-cauchy-integral-criterion) by $S(A,Z)$ for fixed $d$. There is an estimate

<a id="equation-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels"></a>

$$
\boxed{\quad
  {\left\| S(A',Z')J-J S(A,Z)\right\|}
     \le\frac{{\left\|d\right\|_{\infty}}}{2}
        {\left\| C'^{-1/2}(Z'J-JZ)C^{-1/2}\right\|} .\quad}
\tag{38.6.16}
$$

 Here $J$ acts pointwise. With just bounded measurable $d$, read the assertion as the corresponding bounded kernel difference before projection. Indeed, writing $R'$ for the new resolvent and $R$ for the old, we have

$$
R'J-JR=R'(Z'J-JZ)R,\qquad A'^{1/2}J=JA^{1/2}.
$$

 The same proof using [(38.6.15)](#equation-a-cauchy-integral-criterion-two-integrals-of-positive-matrices) on the two spaces gives [(38.6.16)](#equation-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels).

**Integrating.** For piecewise smooth paths $Z(u)$ with $C(u)={\operatorname{Im}} Z(u)>0$, the norm of the difference at the endpoints is at most

$$
\frac{{\left\|d\right\|_{\infty}}}{2}\int
            {\left\|C(u)^{-1/2}\dot Z(u)C(u)^{-1/2}\right\|}{\,d} u .
$$

 Sum the bounds on partitions and pass to the limit. Taking $Z(u)=B+i e^u C$ proves the estimate in [§38.6](#section-a-cauchy-integral-criterion).

**A use of [(38.6.16)](#equation-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels).** Take $Z=B_0+iC$, with $B_0$ commuting with $A$, and $Z'=B+iC$ on the same space. For a determinant from a pair as in [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers), the integral has norm at most

<a id="equation-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels-2"></a>

$$
C_\delta +\tfrac12 K_\delta^2
                         {\left\|C^{-1/2}(B-B_0) C^{-1/2}\right\|}
\tag{38.6.17}
$$

 when $C$ also commutes with $A$. The commuting case needed to start this estimate is verified next.

<a id="subsection-a-cauchy-integral-criterion-when-the-matrices-preserve-the-slopes"></a>

### (xii) When the matrices preserve the slopes

For $A,B$ commuting, use the simultaneous eigenbasis. On each diagonal entry of [(38.6.12)](#equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients), the corresponding curve in Cayley variables is

$$
t\longmapsto(\psi(t),\psi(\alpha t+\beta)),
                 \qquad \alpha>0,\quad\beta\in{\mathbb R} .
$$

 We show that the Hankel norm of $R$ there is bounded uniformly in the curve for $D$ from [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers).

In [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers) we have $R+b_w\in A_0$. On the curve replace $G^0$ in $b_w$ by a bounded disk solution $G_*$ for the restricted row. This can be taken continuous on the closed disk in the parameter $\psi(t)$ by dilation and division, since the coordinate map is a disk automorphism there. The difference of the two solutions is $J a$ for a disk algebra function $a$, by taking the determinant against one of them. Thus their determinants against $H_w$ differ by an analytic scalar, since $\det(J,H_w)=-1$. We have

$$
{\left\|\det(G_*,H_w)\right\|_{\infty}}\le C_\delta K_\delta .
$$

 The analytic part contributes zero to the scalar Hankel operator. Equation [(38.6.12)](#equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients) gives the asserted boundary bound. If $C$ commutes with $A$, so does every $B+xC$. Formula [(38.6.14)](#equation-a-cauchy-integral-criterion-moving-any-positive-distance-vertically) therefore gives the same bound for the integral with positive height. This proves the input for [(38.6.17)](#equation-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels-2). Commutation of $B,C$ with one another is unnecessary.

**The limitation.** For $A$ with two slopes, $B_0$ can be taken to be the two diagonal blocks of $B$ in the corresponding decomposition. At height $yI$ the additional cost in [(38.6.17)](#equation-a-cauchy-integral-criterion-a-matrix-between-the-two-kernels-2) is proportional to the norm of the off-diagonal block divided by $y$. Therefore this comparison alone does not give the boundary estimate for arbitrary $B$.

<a id="subsection-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols"></a>

### (xiii) How to choose the scalar symbols

Continue with the two slice solutions of [§38.6(i)](#subsection-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers), now for length $m\ge2$. Use the Euclidean norm on exterior squares with basis $e_i\wedge e_j$, $i<j$. For $F$ a row, use contraction

$$
\iota_F(u\wedge v)=(Fu)v-(Fv)u .
$$

 This map has norm $|F|$ and $F\iota_F=0$.

<a id="theorem-how-to-choose-the-scalar-symbols"></a>

#### Theorem 38.6.2.

 The uniform bidisk corona assertion for length $m$ is equivalent to the following estimate. For every normalized polynomial row as in [§38.6](#section-a-cauchy-integral-criterion), there is a smooth bivector $D$ on ${\mathbb T^2}$ with

<a id="equation-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols"></a>

$$
\begin{aligned}
       \iota_F D&=H_z-H_w,\quad
            \widehat D(k,l)=0\qquad(k,l<0),\\
       {\left\|D\right\|_{\infty}}+\max_{i<j}{\mathfrak N}(d_{ij})&\le L(m,\delta),
            \qquad d_{ij}(t,s)=D_{ij}(\psi(t),\psi(s)).
 \end{aligned}
\tag{38.6.18}
$$

 Use any fixed rule for choosing the smooth slice solutions within the norm bound of [§38.6(i)](#subsection-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers). For pairs $D$ is uniquely the determinant in [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers), in the exterior basis.

**Proof.** Given [(38.6.18)](#equation-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols), apply [(38.6.3)](#equation-a-cauchy-integral-criterion-which-part-of-the-symbol-must), [(38.6.5)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms) to each entry. This gives $D=Z-W$, analytic in the indicated variable for each part, with norms bounded in terms of $L,m$. Then

$$
H_z-\iota_F Z=H_w-\iota_F W
$$

 belongs to $A_0^m$, solves the equation, and has the required uniform bound. Use the limit argument in [§38.6(ii)](#subsection-a-cauchy-integral-criterion-which-part-of-the-symbol-must-be-split).

Conversely, from the uniform assertion take a solution $G$ holomorphic past the closed bidisk with controlled norm by dilation and division. Then $D=G\wedge H_z-G\wedge H_w$ satisfies [(38.6.18)](#equation-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols), using [(38.6.3)](#equation-a-cauchy-integral-criterion-which-part-of-the-symbol-must), [(38.6.5)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms). $\square$

<a id="subsection-a-cauchy-integral-criterion-why-the-unestimated-constraints-are-possible"></a>

### (xiv) Why the unestimated constraints are possible

The condition on $D$ in [(38.6.18)](#equation-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols) without the integral bound is already available for suitable choices of the two columns, with no dependence on the degrees. Here are the details to pass from bounded to smooth fields.

Use the boundary lemma in [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses). It gives bounded fields $U_z,U_w,D_0$ satisfying

$$
FU_z=FU_w=1,\qquad
       \iota_F D_0=U_z-U_w,\qquad
            \widehat D_0(k,l)=0\quad(k,l<0),
$$

 with $U_z,U_w$ analytic in their respective variables. Their bounds depend only on the lower bound and row length. Apply product Fejér means to all three, writing $U_z',U_w',D'$ for the resulting polynomials in positive and negative powers.

All three equation errors tend to zero uniformly. Indeed for bounded data $u$ the commutator of a Fejér mean with multiplication by $F$ tends to zero in this norm by uniform continuity of $F$ and concentration of the kernels at the identity. The Fourier constraints remain exact.

Choose any smooth analytic solution $G^0$ with finite, possibly very large norm. Replace $U_z'$ by $H_z=U_z'+G^0(1-FU_z')$, and do the same for $H_w$. Their equations become exact with the required signs and only a small norm change. Let

$$
E=H_z-H_w-\iota_F D'.
$$

 It satisfies $FE=0$ and the two-negative Fourier zeros. Take $D=D'+G^0\wedge E$. The correction has contraction $E$ and keeps the Fourier zeros. Since $G^0$ is fixed while the means improve, it costs as little as desired in norm. This supplies all constraints in [(38.6.18)](#equation-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols) except the bound on ${\mathfrak N}$, without presuming a uniform bound on $G^0$.

<a id="subsection-a-cauchy-integral-criterion-the-height-estimate-can-add-up"></a>

### (xv) The height estimate can add up

Consider the trigonometric polynomials

$$
D_n(z,w)=\bar w\sum_{k=1}^n
                 \frac{\bar z^k w^k-z^k\bar w^k}{k}.
$$

 They have the two-negative Fourier zeros and uniformly bounded norms. For the latter claim use $\sum_{k=1}^n\sin(k\theta)/k$, with $|\theta|\le\pi$. The absolute sum up to $1/|\theta|$ is bounded by one, and summation by parts bounds the rest by an absolute constant from the geometric sum estimate. The corresponding $R_n$ on the diagonal is $\bar z\sum_{k=1}^n 1/k$, giving the precise size of [(38.6.5)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms) by restricting to the diagonal and using the triangle inequality for the converse.

In fact the growth is already present at positive heights:

<a id="equation-a-cauchy-integral-criterion-the-height-estimate-can-add-up"></a>

$$
{\left\|S_{d_n}(1,iy)\right\|}
         \ge \sum_{k=1}^n\frac1k-3ny,\qquad y>0 .
\tag{38.6.19}
$$

 For these scalar matrices [(38.6.13)](#equation-a-cauchy-integral-criterion-removing-the-irrelevant-fourier-coefficients-2) is the negative Hardy projection followed by Poisson smoothing. Take $h(t)=\pi^{-1/2}(t+i)^{-1}$ of Hardy norm one. The terms with $z^k$ after the minus sign in $D_n$ give zero. For the others $\bar\psi^k h$ has negative frequencies, since its only pole is in the upper half-plane. Thus at height zero each contributes $\bar\psi h/k$, still with negative frequencies. Also

$$
\left\|(\mathcal P_y-I)(\bar\psi^k h)\right\|_2
          \le y\left\|(\bar\psi^k h)'\right\|_2\le y(2k+1).
$$

 Use the Fourier multiplier for the first inequality and ${\left\|\psi'\right\|_{\infty}}\le2,\ \left\|h'\right\|_2\le1$ for the second. After multiplication by $\psi^{k-1}$, projection and summation with the weights $1/k$, this proves [(38.6.19)](#equation-a-cauchy-integral-criterion-the-height-estimate-can-add-up).

<a id="subsection-a-cauchy-integral-criterion-the-role-of-the-row-in-the-integral"></a>

### (xvi) The role of the row in the integral

To isolate the change of height, replace $D_n$ by

$$
E_n=(1-z)(1-w)D_n .
$$

 The extra analytic factors preserve the Fourier zeros. Let $e_n$ denote the symbol in real-line variables. At $y=1$ the scalar kernel times $e_n$ has uniformly bounded Hilbert–Schmidt norm. Indeed $|K_i|\le1/(2\pi)$ and $1-\psi\in L^2({\mathbb R})$. In contrast,

$$
{\left\|S_{e_n}(1,i/n)\right\|}\ge \sum_{k=1}^n 1/k-12 .
$$

 Use $h$ of [§38.6(xv)](#subsection-a-cauchy-integral-criterion-the-height-estimate-can-add-up) again. At zero height the $k$-th positive term, before the weight $1/k$, now gives

$$
P_- (1-\psi)\psi^{k-1}P_-
          (\bar\psi^k-\bar\psi^{k-1})h=\bar\psi h .
$$

 The negative terms still vanish. The derivative bound on the input to the inner projection is at most $6k$ by the same calculation, and the outer multiplier has norm at most 2. This proves the bound at height $1/n$. Thus [(38.6.7)](#equation-a-cauchy-integral-criterion-a-supremum-of-integral-operator-norms-3) integrated over logarithmic scales has the optimal order of growth even on smooth symbols with the stated Fourier zeros.

**The corona restriction.** Already the scalar commuting tests of [§38.6(xii)](#subsection-a-cauchy-integral-criterion-when-the-matrices-preserve-the-slopes) exclude the family $D_n$ as the determinants of uniformly bounded slice solutions for pairs with a common lower bound. The extra relation in [(38.6.2)](#equation-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers) is essential. For $m>2$ the freedom to change the bivector by an element of the kernel of $\iota_F$ also enters.

**The fixed singular generator.** For a fixed row $f$ on the bidisk, let $\Phi$ and $h(z,w)=\exp(-(1+zw)/(1-zw))$ be as in [§29.5(xvi)](commuting-matrices.md#subsection-affine-pencils-where-the-full-corona-problem-enters). Then the augmented row $(h,f\circ\Phi)$ has the same bounded solution cost as $f$. Hence [(38.6.18)](#equation-a-cauchy-integral-criterion-how-to-choose-the-scalar-symbols) along polynomial approximations to dilations of these augmented rows would also suffice, with a bound uniform along each approximating sequence. The integral estimate independent of height and matrix size for the required symbols remains open in this argument.

<a id="section-matrix-weights-on-moving-slices"></a>

## 38.7. Matrix weights on moving slices

If every conditional law is a mixture of at most $d$ disk harmonic measures, there is a quantitative lower bound for the testing functional. Boundary atoms are allowed and the locations and weights can move measurably. Dependence on $d$ is retained.

Let $\mathcal A=A(\mathbb D^2)$ denote the bidisk algebra and $F\in\mathcal A^{1\times m}$ a row with $0<\delta\le |F|\le1$. For a probability $\mu$ on $\mathbb T^2$ put

$$
\mathcal C_F(\mu)=\sup_{{\left\|G\right\|_{\infty}}\le1}
            \left|\int_{\mathbb T^2}FG{\,d}\mu\right|,
                     \qquad G\in\mathcal A^{m\times1}.
$$

 All vector norms are Euclidean. Choose $0<\kappa\le 1/100$ so that $1/\kappa$ bounds the disk algebra corona solution norm for the gap $\delta$, uniformly in the finite length. One may use the disk proof in [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator). Put

$$
\eta=1-\frac{\arcsin(0.97\kappa)+\arcsin(0.07\kappa)}{\pi}.
$$

<a id="theorem-matrix-weights-on-moving-slices"></a>

#### Theorem 38.7.1.

 Suppose that given the first coordinate, the second coordinate has a law which is a mixture of at most $d$ disk harmonic measures. Boundary point masses are allowed. The locations and coefficients can move measurably. Then

<a id="equation-matrix-weights-on-moving-slices"></a>

$$
\boxed{\qquad
          \mathcal C_F(\mu)\ge c_\kappa[d\log(2d)]^{-\eta} .
                    \qquad}
\tag{38.7.1}
$$

 This follows from a bound on all analytic moments with a single column. For the same $\kappa$ in this range, $\eta<1-\arcsin(\kappa)/\pi$, improving the exponent in [§2.4](duality-and-the-slice-norm.md#section-sublinear-bounds-for-moving-slices) and [§2.5](duality-and-the-slice-norm.md#section-the-two-orientations-of-a-slice).

The proof uses a matrix weight on finite Taylor series in the second variable. An auxiliary row isolates the directions visible to that weight. Its two spectral gaps enter the estimate separately. A bound independent of $d$ remains open in this argument.

<a id="subsection-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment"></a>

### (i) A column for every analytic moment

Write $\mu=\lambda(d\zeta)\mu_\zeta(dw)$ and let $H_\zeta$ be the closure of the disk algebra in $L^2(\mu_\zeta)$. Consider the bilinear form

$$
(v,y)\longmapsto\int vy{\,d}\mu_\zeta,\qquad v,y\in H_\zeta .
$$

 Let $\sigma_j(\zeta)$ be its approximation numbers as a map to the linear dual, namely the distances to operators of rank $<j$. They decrease from $\sigma_1=1$. They are measurable by increasing finite polynomial compressions and the Hilbert space minimax formula.

Take $L\ge1$. For the absolutely continuous part of $\lambda$ relative to Haar measure $dm$, assume a measurable $0<t(\zeta)\le1$ satisfies

<a id="equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment"></a>

$$
\sum_j\log^+(\sigma_j(\zeta)/t(\zeta))\le L
                                         \quad\text{a.e.}
\tag{38.7.2}
$$

 Here $\log^+x=\max(0,\log x)$, zero also at zero. On this part $t\ge\mathrm{e}^{-L}$. Put $t=0$ on a null support of the singular part. Write

$$
\mathcal N_\mu(v)=\sup_{\substack{a\in\mathcal A\\{\left\|a\right\|_{\infty}}\le1}}
              \left|\int av{\,d}\mu\right|,\qquad
                   T_\mu=\int t{\,d}\lambda .
$$

<a id="theorem-a-column-for-every-analytic-moment"></a>

#### Theorem 38.7.2.

 With $K_L=C_\kappa L^\eta\ge1$, for every $\varepsilon>0$ there is a single $G\in\mathcal A^{m\times1}$ with

<a id="equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment-2"></a>

$$
{\left\|G\right\|_{\infty}}\le K_L,\qquad
         \mathcal N_\mu(1-FG)\le K_L T_\mu+\varepsilon.
\tag{38.7.3}
$$

 The same statement holds with the coordinates exchanged. A mixture as in [§38.7](#section-matrix-weights-on-moving-slices) gives rank at most $d$ by the disk mean formula.

<a id="subsection-matrix-weights-on-moving-slices-separate-gaps-at-the-ends-of-a-complex"></a>

### (ii) Separate gaps at the ends of a complex

Use finite Hilbert spaces and analytic contractions on the disk forming pointwise exact sequences

$$
0\longrightarrow E_2\xrightarrow{D}E_1
                 \xrightarrow{R}E_0\longrightarrow0,\qquad
       RR^*\ge d_0^2 I,\quad D^*D\ge d_2^2 I
$$

 with $0<d_i<1$. Put

$$
\gamma_i=\frac2\pi\arccos d_i,\qquad
      \theta=\tfrac12(\gamma_0+\gamma_2),\qquad
               p_R=R^*(RR^*)^{-1}.
$$

 For $b\in{\mathbb D}$ use harmonic measure $dm_b$ and $G_b(z)=\log|(1-\bar b z)/(z-b)|^2$. Let

$$
N_b=1+\int_{\mathbb D} G_b\big(\left\|R'\right\|_{\mathrm{HS}}^2+\left\|D'\right\|_{\mathrm{HS}}^2\big){{\,d} A} .
$$

 The Hilbert–Schmidt norm and trace are unnormalized, and $dA$ is normalized area.

<a id="lemma-separate-gaps-at-the-ends-of-a-complex"></a>

#### Lemma 38.7.3.

 For a bounded analytic functional $\alpha$ on $E_1$ and a bounded analytic vector $e$ in $E_0$, put $v=\alpha p_R e$. Then

<a id="equation-matrix-weights-on-moving-slices-separate-gaps-at-the-ends-of"></a>

$$
\left|\int_{\mathbb T} v{\,d} m_b-v(b)\right|
       \le C_{d_0,d_2}{\left\|\alpha D\right\|_{\infty}}{\left\|e\right\|_{\infty}}
                                          N_b^\theta.
\tag{38.7.4}
$$

 Only $\alpha D$ is charged on the right. This is a local mean estimate, so the complex and its coefficients may be chosen separately for each center.

Change variables by a disk automorphism taking zero to $b$. The derivative factors transform exactly against area and the Green functions correspond. It therefore suffices to prove [(38.7.4)](#equation-matrix-weights-on-moving-slices-separate-gaps-at-the-ends-of) at zero.

<a id="subsection-matrix-weights-on-moving-slices-where-the-two-powers-come-from"></a>

### (iii) Where the two powers come from

Write $a$ for the differential with blocks $R,D$, $K=a+a^*,\ Q=K^{-1},\ U=\partial K,\ V={\bar\partial} K=U^*$, and $\ell=G_0,\ N=N_0$. The positive operators $R^*R$ and $DD^*$ have orthogonal complementary supports. In particular ${\left\|K\right\|}\le1$, ${\left\|Q\right\|}\le1/\min(d_0,d_2)$. The spectral measure of $K$ on a vector in $E_i$, $i=0,2$, is supported in $d_i\le|x|\le1$, since $K^2$ on those spaces is $RR^*,D^*D$ respectively.

For any bounded analytic or anti-analytic $E_i$-valued vector $h$, either $M=U,V$, and $j=1,2$, we claim

<a id="equation-matrix-weights-on-moving-slices-where-the-two-powers-come-from"></a>

$$
\int_{\mathbb D}\ell\,\left\|M Q^j h\right\|^2{{\,d} A}
                         \le C_{d_i} N^{\gamma_i}\left\|h\right\|_{\infty}^2 .
\tag{38.7.5}
$$

 We use the scalar resolvent lemma of [§7.6(i)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-approximating-two-functions-of-the-spectrum)–[§7.6(v)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-two-taylor-coefficients), on the indicated spectral support. In that lemma take $q=N^{-1/2}$ and write

$$
x^{-j}=\int_{|t|>1}\frac{d\nu(t)}{x-t}+r(x),\qquad
       |r(x)|\le C_{d_i} q^{1-\gamma_i}
                         \quad (d_i\le |x|\le1).
$$

 For $b_t=1+|t|+(|t|-1)^{-1}$ the measure, supported on the real rays, satisfies $\int b_t^m d|\nu|(t)\le C_{d_i,m}q^{-\gamma_i}$ for a fixed large $m$ chosen in advance. Although $K$ may have eigenvalues elsewhere, this formula for $Q^j h$ uses only the given support.

<a id="subsection-matrix-weights-on-moving-slices-an-estimate-before-integration-by-parts"></a>

### (iv) An estimate before integration by parts

For real $|t|>1$, let $P=\pm(K-tI)^{-1}>0$, $B=P^{-1}$. Both norms are at most $b_t$. For an analytic vector $h$, differentiation gives

$$
\partial{\bar\partial}(h^*P h)
        =\left\|P^{1/2}(h'-(\partial B)Ph)\right\|^2+
                      \left\|P^{1/2}({\bar\partial} B)Ph\right\|^2 ,
$$

 using $\partial{\bar\partial} B=0$. Apply Green's identity

$$
\int_{\mathbb D}\ell\,\partial{\bar\partial} f{{\,d} A}=\int_{\mathbb T} f{{\,d} m}-f(0)
$$

 to this function and to $h^*h$. Since $P\ge b_t^{-1}I$, the result is

$$
\int_{\mathbb D}\ell\big(\left\|U P h\right\|^2+\left\|V P h\right\|^2\big){{\,d} A}
                            \le C b_t^C\left\|h\right\|_{\infty}^2 .
$$

 For anti-analytic $h$ exchange the derivatives. One may first work with all functions smooth on the closed disk.

Minkowski's inequality bounds the $L^2(\ell\,dA)$ norm of the real integral in $M Q^j h$ by $C_{d_i} q^{-\gamma_i}{\left\|h\right\|_{\infty}}$. For the other part use

$$
{\left\|M r(K)h\right\|}\le C_{d_i}{\left\|U\right\|_{\mathrm{HS}}}
                                     q^{1-\gamma_i}{\left\|h\right\|_{\infty}} .
$$

 Here $r$ can be extended by zero off the indicated spectral support. Since $\int_{\mathbb D}\ell\,\left\|U\right\|_{\mathrm{HS}}^2{{\,d} A}=N-1$, the bound for this part is at most $C_{d_i}\sqrt{N}\,q^{1-\gamma_i}{\left\|h\right\|_{\infty}}$. The two bounds prove [(38.7.5)](#equation-matrix-weights-on-moving-slices-where-the-two-powers-come-from).

This use of the resolvent decomposition concerns a factor adjacent to a first derivative. No derivative of the remainder is used.

<a id="subsection-matrix-weights-on-moving-slices-the-two-ends-of-each-product"></a>

### (v) The two ends of each product

Write $[\,\cdot\,]_{20}$ for the block from $E_0$ to $E_2$. As in [§34.4(xiii)](operator-ideals-and-matrix-errors.md#subsection-a-weak-schatten-endpoint-the-degree-two-correction),

$$
{\bar\partial} p_R=-D[Q^2 V Q]_{20}.
$$

 Indeed $Q|_{E_0}=p_R$, ${\bar\partial} Q=-Q V Q$, and $V$ raises degree. On $E_2$, $Q=D(Q^2|_{E_2})$. With $Y=(\alpha D)^*$, Green's formula gives

<a id="equation-matrix-weights-on-moving-slices-the-two-ends-of-each-product"></a>

$$
\int_{\mathbb T} v{{\,d} m}-v(0)
           =-\int_{\mathbb D}\ell\,\partial\big(Y^* Q^2 V Q e\big){{\,d} A} .
\tag{38.7.6}
$$

 Here $Y$ is anti-analytic in $E_2$, $e$ analytic in $E_0$, and $\partial V=0$. Differentiating the three inverse factors gives, up to signs,

$$
Q U Q^2 V Q,\qquad Q^2 U Q V Q,\qquad Q^2 V Q U Q .
$$

 Move the first derivative and the factors to its left onto $Y$. The pairs to which we apply [(38.7.5)](#equation-matrix-weights-on-moving-slices-where-the-two-powers-come-from) are

$$
(V Q Y,V Q e),\qquad(V Q^2 Y,V Q e),\qquad
                                   (U Q^2 Y,U Q e).
$$

 The middle factors have bounded norm. Cauchy–Schwarz gives the power $N^{(\gamma_2+\gamma_0)/2}$. When a test is differentiated use Green's formula on its squared norm and [(38.7.5)](#equation-matrix-weights-on-moving-slices-where-the-two-powers-come-from) on the opposite end.

For open disk data first dilate all functions by a common radius $r<1$. The integral defining $N-1$ then uses the smaller Green function $\log(r^2/|z|^2)$ on $r{\mathbb D}$. Use bounded radial convergence on the circle. This proves [(38.7.4)](#equation-matrix-weights-on-moving-slices-separate-gaps-at-the-ends-of). $\square$

<a id="subsection-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space-of-functions"></a>

### (vi) A bilinear form on a space of functions

Let $H$ be finite dimensional and $M_z(f)$ an analytic family in $z\in{\mathbb D}$ of unital representations of the disk algebra in $w$ on $H$. Assume the representations are contractive also on matrices of functions, with the usual supremum operator norm. We use only the case of multiplication modulo $w^n$ with a varying norm. Assume $A$ below is analytic, which holds in this application.

Use $H_j=\bigwedge^j\mathbb C^m\otimes H$, $H_0=H$, and let $A:H_1\to H_0,\ D:H_2\to H_1$ be the bottom two blocks of exterior contraction by $M_z(F_z)$, where $F_z=F(z,\cdot)$. They are analytic contractions with $AD=0$. At each point a disk algebra inverse for $F_z$ supplies exterior multiplication with bottom blocks $g:H_0\to H_1$, $b:H_1\to H_2$ of norms at most $1/\kappa$. In particular

<a id="equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space"></a>

$$
A g=I,\qquad D b+g A=I .
\tag{38.7.7}
$$

 No analytic dependence of $g,b$ is assumed. For the exterior contraction and multiplication bounds use their norms on a scalar row or column, given by its Euclidean length by a unitary change of coordinates.

Suppose $T=T(z)$ is a bounded analytic bilinear form on $H_1\times H$, written also as a map $H\to H_1^*$. We require

<a id="equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space-2"></a>

$$
T(M_z(f)x,y)=T(x,M_z(f)y)
\tag{38.7.8}
$$

 with diagonal action on the first factor. The dual is the space of complex-linear functionals, with its Hilbert norm.

<a id="subsection-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form"></a>

### (vii) The estimate for the bilinear form

Take $s>0$, $L\ge1$, and assume throughout the disk

<a id="equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form"></a>

$$
|T(x,Ay)-T(y,Ax)|\le s{\left\|x\right\|}{\left\|y\right\|} ,
\tag{38.7.9}
$$

 and almost everywhere on the circle

<a id="equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-2"></a>

$$
\sum_j\log^+(\sigma_j(T)/s)\le L .
\tag{38.7.10}
$$

 Finite-dimensional singular values are used here. For an analytic vector $e$ in $H$ of norm at most one put

$$
a=A^*(A A^*)^{-1},\qquad u=T(ae,e) .
$$

 The radial limits exist almost everywhere, using the uniform lower bound on $AA^*$.

<a id="lemma-the-estimate-for-the-bilinear-form"></a>

#### Lemma 38.7.4.

 For every center $c\in{\mathbb D}$ and bounded scalar analytic function $q$,

<a id="equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-3"></a>

$$
\left|\int_{\mathbb T} q u{\,d} m_c-q(c)u(c)\right|
                       \le C_\kappa s L^\eta{\left\|q\right\|_{\infty}} .
\tag{38.7.11}
$$

 The constant is independent of the matrix sizes. The rank information enters through the map $T$ in [(38.7.10)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-2). This differs from applying an estimate in terms of the dimension of the initial space $H$, which can be arbitrarily large even when [(38.7.10)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-2) holds with a fixed constant.

**Construction.** Factor the boundary matrix

$$
P^*P=\max(I,T^*T/s^2),\qquad \Theta=P^{-1},
$$

 using spectral coordinates in the maximum. Here $P,P^{-1}$ are bounded analytic by the matrix factorization in [§34.4(v)](operator-ideals-and-matrix-errors.md#subsection-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm). Multiplication of $P$ on the left by a constant unitary permits $\Theta(c)>0$. This is the only choice made using the center $c$.

<a id="subsection-matrix-weights-on-moving-slices-what-survives-the-change-of-norm"></a>

### (viii) What survives the change of norm

The factorization gives ${\left\|\Theta\right\|}\le1$ and ${\left\|T\Theta\right\|}\le s$ in the disk by the boundary estimates. Also $\log|\det P|$ is bounded harmonic with boundary values given by the left side of [(38.7.10)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-2). Thus

<a id="equation-matrix-weights-on-moving-slices-what-survives-the-change-of-norm"></a>

$$
\begin{aligned}
       -\log|\det\Theta|&\le L,\\
       \int_{\mathbb T}\left\|I-\Theta\right\|_{\mathrm{HS}}^2{\,d} m_c
          &\le2{\operatorname{Tr}}(I-\Theta(c))
                         \le-2\log\det\Theta(c)\le2L .
 \end{aligned}
\tag{38.7.12}
$$

 The second line uses positivity at $c$ and contractivity.

Write $P_1,\Theta_1$ for diagonal copies on $H_1$. Define

$$
{\widetilde A}=P A\Theta_1,\qquad {\widetilde g}=P_1 g\Theta .
$$

 We claim

<a id="equation-matrix-weights-on-moving-slices-what-survives-the-change-of-norm-2"></a>

$$
{\left\|{\widetilde A}\right\|}\le\sqrt2,\qquad
                  {\left\|{\widetilde g}\right\|}\le\sqrt2/\kappa .
\tag{38.7.13}
$$

 Indeed on the boundary the norm ${\left\|P y\right\|}$ lies between $2^{-1/2}$ and 1 times the norm

$$
(\left\|y\right\|^2+s^{-2}\left\|T y\right\|^2)^{1/2}.
$$

 The latter norm is contractive for multiplication by disk algebra functions of norm at most one, also at all matrix levels. On the second summand of this norm use [(38.7.8)](#equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space-2). For a matrix of functions $f=(f_{ij})$ the action on the dual summands has blocks $M(f_{ij})^\top$ with the extra copies from $H_1$. Its norm is that of the transpose of the block action for $f^\top$. Thus the same supremum bound holds there. For $A$ apply the maximum principle. For $g$, freeze the chosen slice column as functions of $w$, use the boundary bound, then evaluate at the chosen point. This proves [(38.7.13)](#equation-matrix-weights-on-moving-slices-what-survives-the-change-of-norm-2).

<a id="subsection-matrix-weights-on-moving-slices-a-row-with-controlled-variation"></a>

### (ix) A row with controlled variation

Let $r=0.9999,\ h=1/5$, and set

$$
\chi(x)=\frac{1-r}{1-rx},\qquad
          C(x)=1-x\chi(x)=\frac{1-x}{1-rx}.
$$

 Use $\chi=\chi(\Theta),\ C=C(\Theta)$ for the corresponding analytic matrices. The Neumann series bounds ${\left\|\chi\right\|}\le1$, and ${\left\|C\right\|}\le 2/(1+r)\le1.001$. For the latter inequality one can apply the disk inequality for contractions, or expand the two squares in $(1+r){\left\|(I-\Theta)x\right\|}\le2{\left\|(I-r\Theta)x\right\|}$ and use contractivity.

Form the analytic row from $H_1\oplus H$ to $H$

$$
R=[\,C A\ \ h\Theta\,] .
$$

 Its norm is at most $m_0=(1.001^2+h^2)^{1/2}$. A pointwise right inverse is $(g,\chi/h)^{\mathsf T}$, by [(38.7.7)](#equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space) and $C+\Theta\chi=I$. Consequently the normalized row $R_0=R/m_0$ has lower singular bound

<a id="equation-matrix-weights-on-moving-slices-a-row-with-controlled-variation"></a>

$$
\frac{1}{m_0\sqrt{\kappa^{-2}+h^{-2}}}
                            \ge0.97\kappa=:d_0 .
\tag{38.7.14}
$$

 Using $C=(I-\Theta)(I-r\Theta)^{-1}$ and [(38.7.12)](#equation-matrix-weights-on-moving-slices-what-survives-the-change-of-norm) gives

<a id="equation-matrix-weights-on-moving-slices-a-row-with-controlled-variation-2"></a>

$$
\begin{aligned}
       \int_{\mathbb D} G_c\left\|R'\right\|_{\mathrm{HS}}^2{{\,d} A}
          &=\int_{\mathbb T}\left\|R-R(c)\right\|_{\mathrm{HS}}^2{\,d} m_c\\
          &\le\int_{\mathbb T}\left\|R-[\,0\ \ h I\,]\right\|_{\mathrm{HS}}^2{\,d} m_c\le C_* L .
 \end{aligned}
\tag{38.7.15}
$$

 The equality is Green's formula entrywise. The mean minimizes the squared distance to a constant matrix. Here $C_*$ is absolute and may be large.

<a id="subsection-matrix-weights-on-moving-slices-the-second-lower-bound"></a>

### (x) The second lower bound

From $H_2\oplus H_1$ to $H_1\oplus H$ use

$$
J=\begin{pmatrix}
                 D&\Theta_1\\0&-C{\widetilde A}/h
                          \end{pmatrix}.
$$

 Then $R J=0$ since $A\Theta_1=\Theta{\widetilde A}$ and $C$ commutes with $\Theta$. By [(38.7.13)](#equation-matrix-weights-on-moving-slices-what-survives-the-change-of-norm-2),

$$
{\left\|J\right\|}\le\sqrt{2+2(1.001)^2/h^2}<7.3 .
$$

 For $(x,y)\in\ker R$, put $v=\chi Ax-hy$. The kernel equation gives $Ax=\Theta v$ and then $y=-Cv/h$. We claim

$$
J(bx,{\widetilde g} v)=(x,y).
$$

 Indeed ${\widetilde A}{\widetilde g}=I$, while $\Theta_1{\widetilde g} v=g\Theta v=g A x$. The first component is then $D b x+g A x=x$ by [(38.7.7)](#equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space). This particular lift uses only one factor $1/\kappa$. In detail,

$$
\begin{aligned}
       \left\|bx\right\|^2+\left\|{\widetilde g} v\right\|^2
          &\le\kappa^{-2}(\left\|x\right\|^2+2\left\|v\right\|^2)\\
          &\le\kappa^{-2}\big(1+2(1+h^2)\big)
                                       (\left\|x\right\|^2+\left\|y\right\|^2).
 \end{aligned}
$$

 Thus $J/7.3$ covers $\ker R$ and its nonzero singular values are at least

<a id="equation-matrix-weights-on-moving-slices-the-second-lower-bound"></a>

$$
\frac{\kappa}{7.3\sqrt{1+2(1+h^2)}}\ge0.07\kappa=:d_2 .
\tag{38.7.16}
$$

For [Lemma 38.7.3](#lemma-separate-gaps-at-the-ends-of-a-complex) we need an injective analytic next map with controlled derivative. Using $J$ itself could charge the derivative of $D$ in every direction of the original space. An inner frame avoids this loss.

<a id="subsection-matrix-weights-on-moving-slices-the-derivative-of-the-kernel-frame"></a>

### (xi) The derivative of the kernel frame

Apply [§34.4(xv)](operator-ideals-and-matrix-errors.md#subsection-a-weak-schatten-endpoint-reducing-the-size-of-the-next-map)–[§34.4(xviii)](operator-ideals-and-matrix-errors.md#subsection-a-weak-schatten-endpoint-a-bound-in-terms-of-the-original-row), to $R_0$ with next map $J/7.3$. There is an analytic inner matrix $D_0$ whose range is $\ker R$ at every point, with $D_0^*D_0\ge d_2^2 I$. In fact take an orthonormal basis for the wandering space of the analytic kernel of $R_0$. Its shifted columns span the kernel on Hardy space, and orthogonality gives the boundary isometry. Factoring $J/7.3$ through these columns by a contractive analytic multiplier gives the range and lower bound.

For $W=RR^*$ the same volume identity gives

$$
-\log\det(D_0(c)^*D_0(c))
        =\int_{\mathbb T}\log\det W{\,d} m_c-\log\det W(c).
$$

 One can see the identity directly from the analytic determinant of $[\,D_0\ \ L_0\,]$, where $L_0$ is any local analytic right inverse of $R$. The determinant is independent of the lift, and its squared modulus is $\det(D_0^*D_0)/\det W$. The logarithm is bounded harmonic by the two lower bounds. Use $D_0^*D_0=I$ on the boundary.

By $1-t\le-\log t$, then concavity of $\log\det$ at $W(c)$,

$$
\begin{aligned}
    \int_{\mathbb D} G_c\left\|D_0'\right\|_{\mathrm{HS}}^2{{\,d} A}
       &={\operatorname{Tr}}(I-D_0(c)^*D_0(c))\\
       &\le{\operatorname{Tr}}\left[W(c)^{-1}
                         \left(\int_{\mathbb T} W{\,d} m_c-W(c)\right)\right]\\
       &\le C_\kappa\int_{\mathbb T}\left\|R-R(c)\right\|_{\mathrm{HS}}^2{\,d} m_c\le C_\kappa' L .
 \end{aligned}
$$

 The matrix difference inside the trace is positive by expanding the variance. This proves the required local energy bound for both maps.

<a id="subsection-matrix-weights-on-moving-slices-the-observable-changes-by-a-small-amount"></a>

### (xii) The observable changes by a small amount

Let $\alpha(x,y)=T(x,e)$ on $H_1\oplus H$. For all $(x,y)$, put $v=\chi Ax-h y$. Then

$$
Ax=R(x,y)+\Theta v,\qquad
               {\left\|v\right\|}\le\sqrt{1+h^2}\,{\left\|(x,y)\right\|} .
$$

 By [(38.7.9)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form) with $a e$ in the second slot and by ${\left\|T\Theta\right\|}\le s$, we have

<a id="equation-matrix-weights-on-moving-slices-the-observable-changes-by-a-small"></a>

$$
\left|\alpha(x,y)-T(a e,R(x,y))\right|
       \le s{\left\|a e\right\|}({\left\|x\right\|}+{\left\|v\right\|})\le C_\kappa s{\left\|(x,y)\right\|} .
\tag{38.7.17}
$$

 Recall that $A a e=e$. In particular

$$
{\left\|\alpha D_0\right\|_{\infty}}\le C_\kappa s,\qquad
               |u-\alpha p_R e|\le C_\kappa s .
$$

 These inequalities hold throughout the disk and at almost every boundary point by the radial limits.

Apply [Lemma 38.7.3](#lemma-separate-gaps-at-the-ends-of-a-complex) to $R_0,D_0$ with functional $q\alpha$ and input $e/m_0$, using $p_{R_0}=m_0 p_R$. The local energy in [(38.7.4)](#equation-matrix-weights-on-moving-slices-separate-gaps-at-the-ends-of) is at most $C_\kappa L$. The exponent is

$$
\frac{\arccos d_0+\arccos d_2}{\pi}
        =1-\frac{\arcsin d_0+\arcsin d_2}{\pi}=\eta .
$$

 Replacing $\alpha p_R e$ by $u$ costs at most $2 C_\kappa s{\left\|q\right\|_{\infty}}$. This proves [(38.7.11)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-3). $\square$

The strict improvement for the stated range of $\kappa$ uses $\arcsin d_0+\arcsin d_2\ge1.04\kappa$ and $\arcsin\kappa\le\kappa/\sqrt{1-\kappa^2}$. The exponent still exceeds zero.

<a id="subsection-matrix-weights-on-moving-slices-arbitrary-integrable-analytic-weights"></a>

### (xiii) Arbitrary integrable analytic weights

Suppose a bounded boundary function $u$, with specified values inside, satisfies [(38.7.11)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-3) with constant $B$ in place of $C_\kappa s L^\eta$. We claim for $p\in H^1$

<a id="equation-matrix-weights-on-moving-slices-arbitrary-integrable-analytic-weights"></a>

$$
\left|\int_{\mathbb T} p u{{\,d} m}-p(0)u(0)\right|
                                    \le C B\left\|p\right\|_{H^1}.
\tag{38.7.18}
$$

 Assume $B>0$, the zero case following by a limit. At each center $c$, there is a bounded analytic $v_c$ with

$$
\int_{\mathbb T} |u-v_c|{\,d} m_c\le2B .
$$

 Indeed after moving $c$ to zero, the distance in $L^1$ to $H^1$ is the supremum of the absolute pairings against the unit ball in $H^\infty$ vanishing at zero. This follows from Hahn–Banach and Fourier coefficients. Use [(38.7.11)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-3) for these pairings and approximate an $H^1$ representative by polynomials.

Here is a short proof of the passage from those local choices to [(38.7.18)](#equation-matrix-weights-on-moving-slices-arbitrary-integrable-analytic-weights). First take $p$ polynomial of mean zero. For an integer $J<0$ choose $\rho>0$ so that $p$ varies by at most $2^J$ over distances at most $\rho$ in ${\overline{\mathbb D}}$. Use independent Haar variables $\xi_l$ and

$$
Z_0=0,\qquad Z_{l+1}=Z_l+
                 \min(\rho,(1-|Z_l|)/2)\xi_{l+1}.
$$

 This bounded martingale has a limit on ${\mathbb T}$, since the steps must tend to zero. Given any finite history ending at $c$, its terminal law is $m_c$ by the mean identity for powers and their conjugates. In particular the conditional expectation of a bounded analytic terminal function is its current value.

<a id="subsection-matrix-weights-on-moving-slices-controlling-the-increments"></a>

### (xiv) Controlling the increments

For $j\ge J$ stop at the first time $l_j$ when $|p(Z_l)|\ge2^j$, with value infinity if this does not happen. Then

$$
H_j=p(Z_{l_{j+1}})-p(Z_{l_j}),\qquad |H_j|\le5\cdot2^j .
$$

 At any finite first stop $l_j$, condition on its history ending at $c$. The conditional mean of $H_j v_c(Z_\infty)$ is zero. Indeed the product of the two analytic functions is a bounded martingale, so we can condition first at the second stop and use optional sampling for that product. Hence

$$
\left|{\mathbb E}\,H_j u(Z_\infty)\right|
                  \le10 B\,2^j{\mathbb P}(l_j<\infty) .
$$

 This bounds the original conditional integral at each history without any measurable choice of the $v_c$'s.

The sum of $2^j{\mathbb P}(l_j<\infty)$ is at most $2{\mathbb E}\sup_l|p(Z_l)|\le8\left\|p\right\|_{H^1}$, by Doob's $L^2$ inequality for the submartingale $|p(Z_l)|^{1/2}$. The increments telescope, and the initial term contributes at most $2^{J+1}\left\|u\right\|_{L^\infty({\mathbb T})}$. The terminal law is always Haar measure. Let $J\to-\infty$, then use density for mean-zero $H^1$ functions. For general $p$, subtract its constant term and use [(38.7.11)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-3) at zero with $q=1$. This proves [(38.7.18)](#equation-matrix-weights-on-moving-slices-arbitrary-integrable-analytic-weights). $\square$

In particular when $T(0)=0$ in [Lemma 38.7.4](#lemma-the-estimate-for-the-bilinear-form), we obtain

<a id="equation-matrix-weights-on-moving-slices-controlling-the-increments"></a>

$$
\left|\int_{\mathbb T} p\,T(ae,e){{\,d} m}\right|
                       \le C_\kappa s L^\eta\left\|p\right\|_{H^1}.
\tag{38.7.19}
$$

 We next construct a form satisfying that lemma.

<a id="subsection-matrix-weights-on-moving-slices-separating-a-scalar-test"></a>

### (xv) Separating a scalar test

For $a\in\mathcal A$ put $b(\zeta)=\sup_{w\in{\mathbb T}}|a(\zeta,w)|$. The letters $a,b$ are now independent of the maps in [Lemma 38.7.3](#lemma-separate-gaps-at-the-ends-of-a-complex) and [Lemma 38.7.4](#lemma-the-estimate-for-the-bilinear-form). Suppose a row measure $\nu$ satisfies

$$
\int a F G{\,d}\mu=\int d\nu\,G
                                   \quad (G\in\mathcal A^{m\times1}).
$$

 Our goal is

<a id="equation-matrix-weights-on-moving-slices-separating-a-scalar-test"></a>

$$
\left|\int a{\,d}\mu\right|
          \le C_\kappa L^\eta
                   \left(\left\|\nu\right\|_{{\mathrm{TV}}}+\int b t{\,d}\lambda\right).
\tag{38.7.20}
$$

 Disintegrate $d\nu=\xi\,\tau(d\zeta)\eta_\zeta(dw)$ using the variation and polar row $|\xi|=1$. For any disk algebra column $v(w)$, the measure

$$
\left(\int a F v{\,d}\mu_\zeta\right)d\lambda
         -\left(\int \xi v{\,d}\eta_\zeta\right)d\tau
$$

 annihilates all nonnegative powers of $\zeta$. By the F. and M. Riesz theorem it has a density in $H^1$ with zero constant term. Write $\lambda=Wm+\lambda_s,\ \tau=Em+\tau_s$. On the singular parts the two terms coincide for all $v$ simultaneously by separability. At each such point test with a slice inverse to get

<a id="equation-matrix-weights-on-moving-slices-separating-a-scalar-test-2"></a>

$$
\int\left|\int a{\,d}\mu_\zeta\right|{\,d}\lambda_s
                                \le\kappa^{-1}\tau_s({\mathbb T}).
\tag{38.7.21}
$$

 This uses only equality of the disintegrated functionals with respect to $\lambda_s+\tau_s$, so no measurable family of inverses is required. On null sets the unused conditional probabilities can be assigned arbitrarily.

<a id="subsection-matrix-weights-on-moving-slices-a-finite-series-in-the-second-variable"></a>

### (xvi) A finite series in the second variable

Take $s=1/8,\ \rho=s/8$, and a number $d>0$. Choose a scalar outer $p$ with

<a id="equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second"></a>

$$
|p|=P=2btW/s+E/\rho+d(1+W),
     \qquad
         \left\|p\right\|_{H^1}\le 2\int bt{\,d}\lambda/s+
                               \left\|\nu\right\|_{{\mathrm{TV}}}/\rho+2d .
\tag{38.7.22}
$$

 Here $1/p$ is bounded and $bW/P\le s\mathrm{e}^L/2$ by [(38.7.2)](#equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment) where $W>0$. Use zero for ratios with numerator $W=0$.

Write the Poisson smoothing in $w$ as a subscript $r$, $0<r<1$, with densities relative to Haar measure. Set

$$
\omega=(\mu_\zeta)_r,\qquad
    D^{(r)}=\frac Wp(a F\mu_\zeta)_r
                        -\frac Ep(\xi\eta_\zeta)_r .
$$

 For every disk algebra column $v(w)$, the pairing with $D^{(r)}$ is the analytic density from [§38.7(xv)](#subsection-matrix-weights-on-moving-slices-separating-a-scalar-test) for $v(r\,\cdot)$ divided by $p$. It is bounded and analytic in the first variable with value zero at zero.

Truncate the Fourier series of $D^{(r)}$ in $w$ to $|j|<n$, obtaining $D$. The same assertions hold for its pairings, by testing individual monomials. Choose $r$ close to one, then $n$ large, so that

<a id="equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second-2"></a>

$$
D=\frac Wp a F\,\omega+U,\qquad
                        \int |U|{{\,d} m}(w)\le2\rho .
\tag{38.7.23}
$$

 Indeed $E/P\le\rho$. Moving $a F$ through the Poisson integral costs at most $\rho/2$ by uniform continuity and $W/P\le1/d$. For fixed $r,d$ the discarded Fourier tail is uniformly small by geometric decay.

<a id="subsection-matrix-weights-on-moving-slices-the-norm-on-a-quotient"></a>

### (xvii) The norm on a quotient

On $H^2(\mathbb D_w)$ take the boundary norms

$$
\left\|f\right\|_\zeta^2=\int |f(w)|^2
                 \left(1+\omega(w)+\frac{|U(w)|}{2\rho}\right){{\,d} m}(w).
$$

 Their weights lie between one and a fixed finite constant for the given choices of $d,r,n$, and integrate to at most three. On $H=H^2/w^n H^2$ use the quotient norms, which are attained by the minimum norm representatives. In the first $n$ Taylor coordinates these are positive matrix norms. Their matrices are measurable, by taking the infimum over a countable dense set of functions in $w^n H^2$ and using polarization. They are bounded above and below for the fixed choices.

Use the analytic matrix factorization of [§34.4(v)](operator-ideals-and-matrix-errors.md#subsection-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm), to find a bounded analytic invertible $J(z)$ with bounded analytic inverse such that

$$
{\left\|J(\zeta)y\right\|}=\left\|y\right\|_{\zeta,\mathrm{quot}} .
$$

 Let $M_z(f)$ be multiplication by $f$ on the quotient conjugated by $J(z)$. On the boundary this representation is contractive on matrices by lifting inputs to minimum norm representatives. The same holds inside by the maximum principle applied with each matrix symbol fixed. All the assertions used for [(38.7.7)](#equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space) follow, including analyticity of $A$ since the Taylor coefficients of $F_z$ are analytic in $z$. Take

$$
e=J[1]/\sqrt3,\qquad {\left\|e\right\|_{\infty}}\le1 .
$$

 Square brackets denote a class modulo $w^n H^2$.

This finite quotient allows the matrix weight from [§38.7(vi)](#subsection-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space-of-functions) to have an ordinary determinant. Its size $n$ can increase without affecting the bounds in [Lemma 38.7.4](#lemma-the-estimate-for-the-bilinear-form).

<a id="subsection-matrix-weights-on-moving-slices-the-form-and-its-singular-values"></a>

### (xviii) The form and its singular values

On the boundary define, for $x\in H_1,\ y\in H$,

$$
T(x,y)=\int D(w) f(w)g(w){{\,d} m}(w),\qquad
                       [f]=J^{-1}x,\quad[g]=J^{-1}y ,
$$

 with the coordinate action on the column $f$ understood. This is independent of representatives: the product is in $H^1$, and its first $n$ Taylor coefficients suffice because $D$ has frequencies of absolute value $<n$. Before the two $J^{-1}$'s, the matrix entries are moments of $D$, bounded analytic with zero constant term. This remains true after the substitutions. The form satisfies [(38.7.8)](#equation-matrix-weights-on-moving-slices-a-bilinear-form-on-a-space-2) by commutativity of scalar multiplication and the boundary identity.

Use minimum norm representatives. By [(38.7.23)](#equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second-2) and Cauchy–Schwarz the part from $U$ has norm at most $2\rho$. The other part has value

$$
\frac Wp\int a(\zeta,rw)(F_\zeta f)(rw)g(rw)
                                             {\,d}\mu_\zeta(w).
$$

 Indeed this is the Poisson formula for the analytic product. Both maps $x\mapsto(F_\zeta f)(r\,\cdot)$ and $y\mapsto g(r\,\cdot)$ into $H_\zeta$ are contractive, by subharmonicity and the weight $\omega$. Multiplication by $a(\zeta,r\,\cdot)$ costs at most $b(\zeta)$ there. Consequently

<a id="equation-matrix-weights-on-moving-slices-the-form-and-its-singular-values"></a>

$$
\sigma_j(T)\le (W b/P)\sigma_j(\zeta)+2\rho .
\tag{38.7.24}
$$

 When $\sigma_j(T)>s$, [(38.7.22)](#equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second) implies $W>0$ and $\sigma_j(T)/s\le\sigma_j(\zeta)/t(\zeta)$. Thus [(38.7.10)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form-2) holds, independently of $n$.

<a id="subsection-matrix-weights-on-moving-slices-the-two-different-choices-of-lift"></a>

### (xix) The two different choices of lift

To check [(38.7.9)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form) take minimum norm representatives $f_1,f_2$ for $J^{-1}x_1,J^{-1}x_2$, where $x_i\in H_1$. For the other slot in $T(x_1,A x_2)$ use the specific representative $F_\zeta f_2$. This is permitted because the full form is independent of representatives. Its weighted norm is at most ${\left\|x_2\right\|}$. The part in [(38.7.23)](#equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second-2) containing $\omega$ now has the product

$$
a\,(F_\zeta f_1)(F_\zeta f_2).
$$

 It is symmetric. Only the two errors remain, so the skew norm is at most $4\rho\le s$. The analytic maximum principle proves [(38.7.9)](#equation-matrix-weights-on-moving-slices-the-estimate-for-the-bilinear-form) in the disk.

Finally use $x=A^*(A A^*)^{-1}e$ on the boundary. Take $f$ a minimum norm representative for $J^{-1}x$ and take $g=1/\sqrt3$ for $J^{-1}e$. We have $[F_\zeta f]=[1/\sqrt3]$. This equality is in the quotient. To recover the mass, set $v=F_\zeta f-1/\sqrt3\in w^n H^2$. Its weighted norm is at most $1/\kappa+1$. The extra term in [(38.7.23)](#equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second-2) is

$$
\frac{W}{p\sqrt3}\int a(\zeta,w)v(w)
                                                   \omega(w){{\,d} m}(w).
$$

 We next arrange that this term tends uniformly to zero for fixed $d,r$ as $n$ increases. This check is needed because $\omega$ itself was not truncated to $n$ coefficients. Only $D$ was truncated.

<a id="subsection-matrix-weights-on-moving-slices-recovering-the-conditional-mean"></a>

### (xx) Recovering the conditional mean

The extra term has absolute value at most

$$
\frac{{\left\|a\right\|_{\infty}}}{d\sqrt3}
            \frac{r^n}{\sqrt{1-r^2}}\,(1/\kappa+1)
$$

 by the Poisson formula and Cauchy–Schwarz on the Taylor series of $v$. Its ordinary Hardy norm is bounded by its weighted norm. Thus, writing $u=T(x,e)$,

<a id="equation-matrix-weights-on-moving-slices-recovering-the-conditional-mean"></a>

$$
\left|p u-\frac W3\int a(\zeta,w)\omega(w){{\,d} m}(w)\right|
           \le P\big(2\rho/\kappa+o_{n\to\infty}(1)\big) .
\tag{38.7.25}
$$

 The error from $U$ follows by the same Cauchy–Schwarz bound with $f,g$. All constants outside the vanishing term are independent of $d,r,n$.

Apply [(38.7.19)](#equation-matrix-weights-on-moving-slices-controlling-the-increments), using $T(0)=0$. Integrate [(38.7.25)](#equation-matrix-weights-on-moving-slices-recovering-the-conditional-mean) and pass to the limit $n\to\infty$, then $r\uparrow1$. Indeed the only contribution on the right of the comparison which still needs the limit in $r$ is

$$
\int a(\zeta,w)\omega(w){{\,d} m}(w)
                        =\int a(\zeta,rw){\,d}\mu_\zeta(w),
$$

 which converges uniformly by continuity. We obtain

$$
\left|\int_{\mathbb T} W(\zeta)
                       \int a(\zeta,w){\,d}\mu_\zeta(w){{\,d} m}(\zeta)\right|
                            \le C_\kappa L^\eta\left\|p\right\|_{H^1}.
$$

 Use [(38.7.21)](#equation-matrix-weights-on-moving-slices-separating-a-scalar-test-2) on the singular part and [(38.7.22)](#equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second) on the right, then let $d\downarrow0$. This proves [(38.7.20)](#equation-matrix-weights-on-moving-slices-separating-a-scalar-test). $\square$

The distinction between the two lifts in [§38.7(xix)](#subsection-matrix-weights-on-moving-slices-the-two-different-choices-of-lift) also affects the singular value argument. The summands of [(38.7.23)](#equation-matrix-weights-on-moving-slices-a-finite-series-in-the-second-2) separately need not define forms on the quotient. Minimum norm lifting is linear, so it does give the two operators used in [(38.7.24)](#equation-matrix-weights-on-moving-slices-the-form-and-its-singular-values).

<a id="subsection-matrix-weights-on-moving-slices-one-column-for-every-test"></a>

### (xxi) One column for every test

For each $a$ of norm at most one, extend the functional $G\mapsto\int a F G{\,d}\mu$ to continuous columns on the torus with the same norm. Use the representing measure $\nu$ in [(38.7.20)](#equation-matrix-weights-on-moving-slices-separating-a-scalar-test). With $K_L=C_\kappa L^\eta$, this gives

$$
\inf_{{\left\|G\right\|_{\infty}}\le K_L}{\operatorname{Re}}\int a(1-FG){\,d}\mu
                                      \le K_L T_\mu .
$$

 Take the closure of the indicated column ball in $L^2(\mu)^m$. It is convex and weakly compact. For each finite list of tests one element satisfies all their inequalities. Otherwise the compact convex set of tuples of real pairings is disjoint from the closed lower orthant with vertex $K_L T_\mu$ in every coordinate. Strict separation gives nonnegative weights summing to one. Their convex combination of tests contradicts the displayed bound.

Compactness gives one element satisfying every test. Rotating the tests gives absolute values. Approximate the element in $L^2(\mu)^m$ to within $\varepsilon$ by a column from the original ball. By Cauchy–Schwarz this costs at most $\varepsilon$ in each pairing, proving [(38.7.3)](#equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment-2).

Return to [Theorem 38.7.1](#theorem-matrix-weights-on-moving-slices) with $d$ the rank bound. Take $v=B_\kappa\log(2d)$, $L=d v$ and $t=\exp(-v)$ on the absolutely continuous part. Then $T_\mu\le\mathrm{e}^{-v}$ and

$$
1\le K_L\,\mathcal C_F(\mu)+K_L\mathrm{e}^{-v}
$$

 by [(38.7.3)](#equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment-2) with the constant test and $\varepsilon\downarrow0$. Choose $B_\kappa$ large enough that $L\ge1$ and $K_L\mathrm{e}^{-v}\le1/2$ for all $d\ge1$. This gives [(38.7.1)](#equation-matrix-weights-on-moving-slices). $\square$

<a id="subsection-matrix-weights-on-moving-slices-combining-the-two-directions"></a>

### (xxii) Combining the two directions

Suppose $\mu$ is a convex combination of two probabilities. For one, the conditional rank as in [§38.7(i)](#subsection-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment) is at most $d$. For the other, use the reverse coordinate order and rank at most $k$. Then

<a id="equation-matrix-weights-on-moving-slices-combining-the-two-directions"></a>

$$
\mathcal C_F(\mu)\ge c_\kappa
                          [d k\log^2(2d k)]^{-\eta} .
\tag{38.7.26}
$$

 Indeed choose $v=B_\kappa\log(2d k)$ and $L_1=d v$, $L_2=k v$. Use [(38.7.3)](#equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment-2) for the two measures separately, with threshold $\exp(-v)$. Set $Q_i=1-FG_i$, $K_i=C_\kappa L_i^\eta$, and $G=G_1+Q_1G_2$. Then

$$
1-FG=Q_1Q_2,\qquad {\left\|G\right\|_{\infty}}\le3K_1K_2 .
$$

 On either measure the other residual is an analytic test after division by its norm. Letting $\varepsilon\downarrow0$ in [(38.7.3)](#equation-matrix-weights-on-moving-slices-a-column-for-every-analytic-moment-2) gives

$$
1\le3K_1K_2\mathcal C_F(\mu)+2K_1K_2\mathrm{e}^{-v}.
$$

 Take $B_\kappa$ sufficiently large to get [(38.7.26)](#equation-matrix-weights-on-moving-slices-combining-the-two-directions).

<a id="open-problem-a-uniform-lower-bound-over-all-probabilities"></a>

#### Open problem 38.7.5. A uniform lower bound over all probabilities

 The infimum of $\mathcal C_F(\mu)$ over all probabilities equals the reciprocal of the minimum solution cost understood as an infimum. One direction follows by testing a solution. For the other, separate the real parts of $FG$ for ${\left\|G\right\|_{\infty}}\le1$ from the open set of continuous real functions strictly above any positive number smaller than the proposed infimum. Disjointness would give a separating probability, a contradiction. Use the minimum principle and divide by $FG$.

Neither [(38.7.1)](#equation-matrix-weights-on-moving-slices) nor [(38.7.26)](#equation-matrix-weights-on-moving-slices-combining-the-two-directions) gives a positive lower bound independent of the ranks. Thus the limiting case required by [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), recalled in [§7.2(xxiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-what-a-uniform-bound-would-prove), remains unproved.

<a id="section-extremal-evaluation-and-laurent-bands"></a>

## 38.8. Extremal evaluation and Laurent bands

Moving Laurent bands give extremal evaluation identities and estimates on large subspaces in the branch $s>1$. Under the non-strict bound, fractional projection estimates instead constrain concentration between two cutoffs. The hypotheses on the error and the available budget must be applied before moving the cutoffs.

<a id="proposition-an-extremal-evaluation-formula-with-moving-laurent-bandwidth"></a>

### Proposition 38.8.1. An extremal evaluation formula with moving Laurent bandwidth (conditional)

Assume $s=S_z>1$, put $r=1/s,\ d=\sqrt{1-r^2}$, and use the hypotheses of [Proposition 11.1.5](semigroup-curves-and-concentrated-measures.md#proposition-the-change-of-scale-at-the-arc-threshold). Thus $F$ are bidisk algebra rows with the same $m,\delta$ and $\delta\le |F|\le1$ on the closed bidisk, and unit vectors $x\in\mathcal H_\sigma$ satisfy

$$
\|M_F^*x\|\to0,\qquad \|U^*x\|\to r,\qquad U=M_z .
$$

 Write $u=(I-UU^*)x,\ d_x=\|u\|\to d$, and

$$
d\nu=|u|^2\,d\sigma/d_x^2,\quad d\tau=|x|^2\,d\sigma ,
 \qquad \alpha(l)=\|M_F^*U^l x\|.
$$

 Discard finitely many indices as needed. The probability $\nu$ belongs to $\mathcal P_z$, by the wandering property of $u$. We use any moving $N\ge1$ satisfying $\alpha(N)\to0$. Such $N$ may tend to infinity sufficiently slowly by [(11.1.12)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible-2). No upper bound on $N$ in terms of a convergence rate is assumed.

<a id="part-an-extremal-evaluation-formula-with-moving-a-common-function-at-the-moving-scale"></a>

#### (i) A common function at the moving scale

There are $r_j\to r,\ 0<r_j<1$, and functions $h\in z^{4N}\mathcal A$ bounded by one such that

<a id="equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving"></a>

$$
r_j-h=r_j z^{-N}F G_0,\qquad
  \|h x-(x-u)/r\|_2=o(1),\qquad
  \|x-u/(1-r_j h)\|_2=o(1),
\tag{38.8.1}
$$

 with the last two norms taken in $L^2(\sigma)$. The columns $G_0$ are analytic and can have arbitrarily slowly increasing supremum budgets. This uses the fixed ratio, not a budget growing with $\log N$. Indeed take $n=N,D=5N$ in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with slack tending to zero slowly, put $r_j=(s+\epsilon_j)^{-1}$ and $h=r_j z^{4N}H$. Then

$$
M_h^*x=r_j(x-M_{G_0}^*M_F^*U^N x)=r x+o(1).
$$

 By divisibility $hx\perp u$. Hence the pairing of $hx$ with $(x-u)/r$ tends to one, the first vector has norm at most one, and the second has norm tending to one. The norm identities follow, using the uniform bound on $(1-r_j h)^{-1}$.

In particular $\int(1-|h|^2)d\tau=o(1)$, also with $\nu$ in place of $\tau$ by [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving), and

<a id="equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving-2"></a>

$$
\left\|\tau-\frac{d_x^2}{|1-r_j h|^2}\nu
                              \right\|_{\rm TV}=o(1).
\tag{38.8.2}
$$

 The total variation norm here is the integral of the absolute density. Different sequences of choices in [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving), even at different permissible bandwidths, agree in $L^2(\nu)$ and $L^2(\tau)$ up to $o(1)$. This follows by subtracting the two formulas for $hx$, then using [(38.8.2)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving-2) and the two-sided bounds on its weight.

<a id="part-an-extremal-evaluation-formula-with-moving-the-evaluation-formula"></a>

#### (ii) The evaluation formula

Let $B_j\to\infty$ be a budget with $B_j\alpha(3N)\to0$. Such budgets exist by [(11.1.12)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible-2). In [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving) choose the slack so that $\|G_0\|_\infty=o(B_j)$ and $\|G_0\|_\infty\alpha(N)\to0$. For any vector function

$$
P(z,\lambda)=\sum_{k=-N}^N z^k p_k(\lambda),\qquad
   p_k\in A(\mathbb D)^{1\times q},\qquad
   \sup_{|z|=1,|\lambda|\le1}|P(z,\lambda)|\le1 ,
$$

 write $a(z)=P(z,r_j)$, and set

$$
R(z,w)=\frac{(1-r_j^2)a(z)}{1-r_j h(z,w)} .
$$

 Then, with the same $B_j$ for all $P$ and all finite lengths $q$,

<a id="equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula"></a>

$$
\boxed{\quad
 \inf_{\substack{G\in z^{-2N}\mathcal A^{m\times q}\\
               \|G\|_{L^2(\nu;{\rm HS})}\le B_j}}
             \|P(z,h)-FG\|_{L^2(\nu)}^2
       =d^2\int_{\mathbb T}|P(z,r)|^2\,dm(z)+o(1).\quad}
\tag{38.8.3}
$$

 The same formula holds with a supremum budget on the Hilbert–Schmidt norm. More precisely define $R_*=(1-r_j^2)a(z)x/u$ on $\{u\ne0\}$ and zero elsewhere. Uniformly over the displayed feasible set one has

<a id="equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula-2"></a>

$$
\|P(z,h)-FG\|_2^2=\|R_*\|_2^2+
                   \|P(z,h)-R_*-FG\|_2^2+o(1),
\tag{38.8.4}
$$

 and $\|R_*-R\|_2=o(1)$ by [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving) and the definition of $\nu$. The residual $R$ itself is feasible. In particular every asymptotically optimal residual is $R+o_{L^2(\nu)}(1)$.

For the exact lift note that

$$
D(z,\lambda)=
   \frac{P(z,\lambda)-(1-r_j^2)a(z)/(1-r_j\lambda)}
          {r_j-\lambda}
$$

 has the same Laurent support in $z$, is analytic in $\lambda$, and is bounded by $C_s$ by testing on the unit circle in $\lambda$. The zero in the numerator is exact. Thus $P(z,h)-R=F G_*$ with $G_*=r_j z^{-N}G_0 D(z,h)$, an outer product with $\|G_*\|_{\infty,{\rm HS}}=o(B_j)$ and lowest allowed exponent $-2N$.

For any $J\in z^{-2N}\mathcal A^{m\times q}$, the inner product linear in the first variable satisfies

$$
\langle FJ,R_*\rangle_\nu=
           \frac{1-r_j^2}{d_x^2}
            \langle F z^{3N} J a^* u,U^{3N} x\rangle_\sigma .
$$

 Indeed $\overline{x/u}|u|^2=\bar x u$ off the zero set, and the right integrand vanishes on that set as well. The analytic column $z^{3N}J a^*u$ has norm at most $d_x\|J\|_{L^2(\nu;{\rm HS})}$. Thus the inner product is at most $C_s\alpha(3N)\|J\|_2$ in modulus. Use $J=G_*-G$ and $\|R-R_*\|_2=o(1)$ in the cross term against $R_*$ to get [(38.8.4)](#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula-2). Replacing $R_*$ there by $R$ without a restriction on the residual norms would require control of a growing budget times the error in [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving), which has not been assumed.

Finally

$$
\frac{1-r_j^2}{|1-r_j h|^2}
       =\Re\frac{1+r_j h}{1-r_j h}+O_s(1-|h|^2).
$$

 When integrated against $|a|^2d\nu$, the real part contributes exactly $\int |a|^2dm$. Indeed $|a|^2$ has Laurent bandwidth $2N$, $h\in z^{4N}\mathcal A$, and $\nu\in\mathcal P_z$. The remaining integral tends to zero. Hence $\|R\|_2^2=d^2\int |a|^2dm+o(1)$, and the Cauchy estimate on a fixed compact subdisk replaces $r_j$ by $r$ in the latter integral uniformly in all the data. This proves [(38.8.3)](#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula).

<a id="part-an-extremal-evaluation-formula-with-moving-a-projected-annihilation-condition"></a>

#### (iii) A projected annihilation condition

Let $Y$ be any algebra matrix with $m$ rows and arbitrary finite column count. Suppose its conditional squared Hilbert–Schmidt norm given $z$ under $\nu$ is at most one. Define a vector density $b$ by pushing forward

$$
(F Y)\,\overline{x/u}\,d\nu=b(z)\,dm(z)
$$

 in the first coordinate, in the sense of testing against functions of $z$ only. The zero-set convention is as before. Then

<a id="equation-an-extremal-evaluation-formula-with-moving-laurent-a-projected-annihilation-condition"></a>

$$
\|P_{\le L} b\|_{L^2(dm)}\le \alpha(L)/d_x,\qquad L\ge0,
\tag{38.8.5}
$$

 where **all** negative frequencies and the indicated nonnegative ones are included. Indeed $b\in L^2$ by conditional Cauchy–Schwarz. Test $\int z^{-L} b(z)c(z)\,dm(z)$ with analytic polynomial columns $c$ of $H^2$ norm one. The value is $d_x^{-2}\langle FY c u,U^Lx\rangle_\sigma$, and $\|Y c u\|_\sigma\le d_x$. This proves [(38.8.5)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-projected-annihilation-condition).

For any fixed $C>0$, the same projection tends to zero at $L=\lceil C N\rceil$ by [(11.1.12)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible-2). In this assertion one may replace $\overline{x/u}$ by $1/(1-r_j\bar h)$ by [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving) and conditional Cauchy–Schwarz. For uniformly bounded $Y$, to compare with the probability $\tau$, first apply the assertion to $Y/(1-r_j h)$, which has a fixed conditional bound, and use [(38.8.2)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving-2) for an $L^1$ error **only**. This last argument alone would not control the $L^2$ projection of $\tau$. The $L^2$ assertion just proved concerns the bounded weight $d_x^2/|1-r_jh|^2$ against $\nu$.

These statements give a moving-scale extremal computation under $s>1$. The bandwidth condition $\alpha(N)\to0$ is essential in the proof. The allowed negative powers in [(38.8.3)](#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula) are part of the conclusion. They are not part of the original approximation problem for $1$, and allowing them here in a lower bound is legitimate. No contradiction to the existence of an extremal test has been obtained.

<a id="proposition-a-large-subspace-version-of-the-extremal-formula"></a>

### Proposition 38.8.2. A large subspace version of the extremal formula (conditional)

Continue [Proposition 38.8.1](#proposition-an-extremal-evaluation-formula-with-moving-laurent-bandwidth) with the same notation, $s>1$, moving $N$ with $\alpha(N)\to0$, budget $B_j\to\infty$ with $B_j\alpha(3N)\to0$, and choices in [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving). In this extension the budget on the approximating column is quadratic. The norm bound on the target becomes quadratic as well.

Put $E_N=\operatorname{span}\{z^k:-N\le k\le N\}$ in ordinary circle $L^2$. There are subspaces $L_j\subset E_N$ with

<a id="equation-a-large-subspace-version-of-the-extremal"></a>

$$
\operatorname{codim}_{E_N}L_j=o(2N+1)
\tag{38.8.6}
$$

 such that [(38.8.3)](#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula)–[(38.8.4)](#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula-2) hold simultaneously for every finite array of targets of the indicated Laurent bandwidth with

<a id="equation-a-large-subspace-version-of-the-extremal-2"></a>

$$
\int_{\mathbb T^2}|P(z,\lambda)|^2dm(z)dm(\lambda)\le1,
 \qquad P_i(\cdot,r_j)\in L_j \quad(1\le i\le q).
\tag{38.8.7}
$$

 For now take the $p_k$'s in the disk algebra. The bound is independent of their individual supremum norms and of $q$. Only the evaluation at $r_j$ is restricted. The result also holds for Hardy coefficients with the substitution defined by completion.

<a id="part-a-large-subspace-version-of-the-a-contractive-substitution-on-the-full-bandwidth"></a>

#### (i) A contractive substitution on the full bandwidth

One has, even without [(38.8.6)](#equation-a-large-subspace-version-of-the-extremal),

<a id="equation-a-large-subspace-version-of-the-extremal-a-contractive-substitution-on-the-full"></a>

$$
\|P(z,h)\|_{L^2(\nu)}
                      \le\|P\|_{L^2(dm\otimes dm)} .
\tag{38.8.8}
$$

 At $(z,w)$, give $\lambda$ Poisson law with center $h(z,w)$, using the point mass when the center is unimodular. All moments $z^a\lambda^b$ integrated against this joint law over $\nu$ agree with product Haar whenever $|a|\le2N$ and $b\in\mathbb Z$. For $b>0$ this uses $z^ah^b\in z\mathcal A$, for negative $b$ use conjugation, and at zero use the Haar marginal. Thus the joint integral of $|P(z,\lambda)|^2$ is its product Haar integral. Conditional Jensen gives [(38.8.8)](#equation-a-large-subspace-version-of-the-extremal-a-contractive-substitution-on-the-full), first for polynomials and then by approximation.

In particular $\|a\|_2\le(1-r_j^2)^{-1/2}$ by the one-variable evaluation bound, and the difference quotient $D(z,\lambda)$ in [Proposition 38.8.1(ii)](#part-an-extremal-evaluation-formula-with-moving-the-evaluation-formula) of Extremal targets satisfies $\|D\|_{L^2(dm\otimes dm)}\le C_s$ by its boundary formula. By [(38.8.8)](#equation-a-large-subspace-version-of-the-extremal-a-contractive-substitution-on-the-full), $\|G_*\|_{L^2(\nu;{\rm HS})}=o(B_j)$ with no additional loss. For Hardy coefficients, approximation in the product Hardy norm gives the same formula in the closures. The lifted column is strictly below budget for all sufficiently late indices. Approximation of that column by algebra columns within budget proves the assertion for the infimum taken over the algebra.

<a id="part-a-large-subspace-version-of-the-three-trace-estimates"></a>

#### (ii) Three trace estimates

For scalar $a\in E_N$ consider the following positive quadratic form:

<a id="equation-a-large-subspace-version-of-the-extremal-three-trace-estimates"></a>

$$
\begin{aligned}
 Q(a)={}&B_j^2\|M_F^*(z^{2N}a x)\|^2\\
        &+\int |a|^2 |x-u/(1-r_j h)|^2d\sigma
             +\int |a|^2 (1-|h|^2)d\nu .
 \end{aligned}
\tag{38.8.9}
$$

 All terms are defined since $z^{2N}a$ is analytic. On the orthonormal basis $z^k$, the first term is $B_j^2\alpha(2N+k)^2\le B_j^2\alpha(3N)^2$. Monotonicity follows by applying backward shifts to $M_F^* U^{3N} x$. On this basis the remaining terms are independent of $k$ and tend to zero by [(38.8.1)](#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving). Thus the normalized trace $\gamma_j=\operatorname{tr} Q/(2N+1)$ tends to zero. Use the spectral subspace for eigenvalues $\le\sqrt{\gamma_j}$ as $L_j$, taking all of $E_N$ if the trace is zero. This proves [(38.8.6)](#equation-a-large-subspace-version-of-the-extremal).

On [(38.8.7)](#equation-a-large-subspace-version-of-the-extremal-2), $\sum_i Q(a_i)\le C_s\sqrt{\gamma_j}$. The second term of [(38.8.9)](#equation-a-large-subspace-version-of-the-extremal-three-trace-estimates) proves $\|R-R_*\|_{L^2(\nu)}=o(1)$. The third justifies the same Poisson-kernel calculation for $\|R\|^2$ as in [(38.8.3)](#equation-an-extremal-evaluation-formula-with-moving-laurent-the-evaluation-formula). Finally, writing $J_i$ for the columns of an array of the allowed support, the exact pairing is now

$$
\langle FJ,R_*\rangle_\nu=
        \frac{1-r_j^2}{d_x^2}
        \sum_i \langle F z^{2N} J_i u, z^{2N} a_i x\rangle_\sigma .
$$

 By [(38.8.9)](#equation-a-large-subspace-version-of-the-extremal-three-trace-estimates) and Cauchy–Schwarz this is $o(1)$ for $\|J\|_{L^2(\nu;{\rm HS})}\le 2B_j$, including $J=G_*-G$. The evaluation change from $r_j$ to $r$ is uniform in $L^2(dm)$ by applying the disk Hardy derivative bound in the Hilbert space $E_N\otimes\mathbb C^q$. This proves the claimed uniformity.

<a id="part-a-large-subspace-version-of-the-consequence-for-the-number-of-almost-null-directions"></a>

#### (iii) Consequence for the number of almost null directions

Write $R_*[a]=(1-r_j^2)a x/u$ on the support of $\nu$ as before, and define $T a$ as the orthogonal projection of $z^{2N}R_*[a]$ onto $\mathcal H_\nu$. Then

<a id="equation-a-large-subspace-version-of-the-extremal-consequence-for-the-number-of-almost"></a>

$$
\sup_{\substack{a\in L_j\\ \|a\|_2=1}}
   \left|\|T a\|-d\right|\longrightarrow0,\qquad
 B_j\,\| M_F^* T|_{L_j}\|\longrightarrow0 .
\tag{38.8.10}
$$

 Here the last adjoint acts on $\mathcal H_\nu$. Indeed the projection changes the function by $o(1)$ in norm since $z^{2N} R[a]$ is analytic. Its norm calculation is the one above. For the second assertion in [(38.8.10)](#equation-a-large-subspace-version-of-the-extremal-consequence-for-the-number-of-almost), pair with an arbitrary unit algebra column $C$ for the $\nu$ norm, using the pairing above with $J=z^{-2N}C$. The estimate is $o(1/B_j)$ uniformly. Use density. Thus there is a subspace of dimension at least $(1-o(1))(2N+1)$ on which the adjoint norm is $o(1/B_j)$. It lies within $o(1)$, in the sense of this parametrization, of the analytic columns $z^{2N}(1-r_j^2)a/(1-r_j h)$.

The dimension estimate is absolute and does not supply a positive proportion of an ambient finite co-invariant test. In particular it does not contradict a bound for singular-value ratios with a logarithmic dependence on the dimension quotient. This is a consequence of $s>1$, not its exclusion.

<a id="proposition-fractional-estimates-for-the-projection-errors"></a>

### Proposition 38.8.3. Fractional estimates for the projection errors (conditional)

Assume the non-strict slice endpoint $s=S_z\le1$ for the fixed gap and row length. Conditional on this hypothesis we improve the dependence on the starting vector in [Proposition 36.1.1(ii)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-hypothesis). The improvement allows summation over stopping levels of arbitrary height. It uses the disk of values for the scalar lifts from [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2).

<a id="part-fractional-estimates-for-the-projection-errors-a-scalar-submean-estimate"></a>

#### (i) A scalar submean estimate

Fix $1/2<p<1$, and set $r=2p>1,\ r'=r/(r-1)$. With the principal argument for $-z$ off the positive $z$-axis, put

$$
W(z)=\Re((-z)^p),\qquad c_p=-\cos(\pi p)>0.
$$

 At $t\ge0$ take $W(t)=-c_p t^p$. This is continuous and subharmonic in the plane. Indeed it is harmonic off the ray and locally the maximum of the two harmonic continuations at each positive point, as the derivative in the upward normal direction on the upper side is $p t^{p-1}\sin(\pi p)>0$ and the lower derivative is its negative. The origin is removable. The function is globally Hölder of order $p$, by homogeneity and a Lipschitz bound on the annulus with radii $1/2$ and 2.

Let $a\in H^1$, $b\in\mathbb D$, $t\ge0$ and let $T$ be a nonnegative boundary function in $L^p$. Then

<a id="equation-fractional-estimates-for-the-projection-errors-a-scalar-submean-estimate"></a>

$$
\mathbb E_b T^p\ \le\
   t^p+C_p\left(|a(b)-t|^p+\mathbb E_b|a-T|^p\right).
\tag{38.8.11}
$$

 Here $\mathbb E_b$ is the average for normalized Poisson measure at $b$. Apply submean to $W(a)$ and use the Hölder estimate at $b$ and at the boundary. Radial passage follows from the Hardy bound and $p<1$. The sign of $\cos(\pi p)$ is essential.

<a id="part-fractional-estimates-for-the-projection-errors-the-projections"></a>

#### (ii) The projections

Use [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests), with first coordinate $z$ or second coordinate $w$ as the shift. Write $\sigma$ for the regular base probability, $x\leftrightarrow X$ for a unit vector, $A=A_F$, and $h=P_+(A^*X)$, with $\|h\|_2\to0$ on the sequence of tests. For the first coordinate, write

$$
\|u\|_\zeta^2=\int |u(\zeta,w)|^2\,d\sigma_\zeta^0(w),\qquad
   d\sigma=dm(\zeta)\,d\sigma_\zeta^0(w).
$$

 The fiber measures in this convention include the density of the first marginal. Thus $\|x\|_\zeta=\|X(\zeta)\|$ and a wandering function $v$ has $\|v\|_\zeta=\|v\|$ a.e. Use the exchanged convention for the other shift. Put $d_b=\|X(b)\|^2$ and let $V_b$ be the wandering function with constant Wold vector $X(b)$.

For each $0<\eta<1/10$ we can take algebra columns $G_b$ and $Q_b=FG_b$ of [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) with the following bounds, for some $K=K_\eta\ge1$:

<a id="equation-fractional-estimates-for-the-projection-errors-the-projections"></a>

$$
Q_b(b,w)=1,\quad \operatorname{dist}(Q_b,[0,1])\le\eta,\quad
                     \|G_b\|_\infty\le K.
\tag{38.8.12}
$$

 The middle bound holds on the whole closed bidisk. In fact start with $q=FG$, $\|q-1/2\|\le1/2+e$ as in [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2). Replace $q$ by

$$
P(q)=\frac{(q+\lambda)^\alpha-\lambda^\alpha}
                   {(1+\lambda)^\alpha-\lambda^\alpha}.
$$

 Take $0<\alpha<1$ small compared with $\eta$, then $\lambda>0$ sufficiently small at that exponent, and $0<e<\lambda/2$. The argument of the power is bounded by $\pi\alpha/2$, its modulus by $(1+e+\lambda)^\alpha$, and the subtracted number tends to zero for fixed $\alpha$. Use $P(q)/q$, analytic near the value disk, on the column. This preserves the two values at 0 and 1. Borel choices suffice, as in [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2).

Let $\eta\to0$ slowly enough that $K_\eta\|h\|_2\le\eta$. For $b\in\mathbb D$ write

$$
U_b^r=\mathbb E_b\big[\|X\|^r+(K_\eta/\eta)^r\|h\|^r\big],
 \qquad q_b=\mathbf1_{\{\Re Q_b\ge1/2\}} .
$$

 Then with constants depending only on $p$, uniformly in the center and in the tests,

<a id="equation-fractional-estimates-for-the-projection-errors-the-projections-2"></a>

$$
\boxed{\quad
 \mathbb E_b\left[
   \|q_b x-V_b\|_\zeta^r+\|(Q_b-q_b)x\|_\zeta^r\right]
                         \le C_p\eta^{p^2/r'} U_b^r .\quad}
\tag{38.8.13}
$$

 Also, for every wandering function $v$,

<a id="equation-fractional-estimates-for-the-projection-errors-the-projections-3"></a>

$$
\mathbb E_b\|(1-q_b)v\|_\zeta^2
                                  \le C\eta\|v\|^2.
\tag{38.8.14}
$$

 The main point is that $U_b$ is obtained from a power **below** two. For Brownian paths from 0 with exit point $\zeta$,

<a id="equation-fractional-estimates-for-the-projection-errors-the-projections-4"></a>

$$
\mathbb E\sup_{b\ \mathrm{on\ path}}U_b^2\le C_p
\tag{38.8.15}
$$

 by Doob's inequality with exponent $2/r>1$. The same estimate holds for the nontangential maximal function with a fixed aperture by the scalar maximal inequality. Neither bound has an entropy factor from the marginal.

<a id="part-fractional-estimates-for-the-projection-errors-proof"></a>

#### (iii) Proof

Write $B=A_{Q_b},\ Z=B X,\ L=X^* A-h^*$ on the boundary, so $L\in H^2$ and $L(0)=0$. Put $L_Q=L A_{G_b}$, $a=L_Q X\in H^1$. For any unit wandering vector $v$ the scalar inequality $|1-Q_b|^2\le\Re(1-Q_b)+C\eta$, together with $B(b)=I$ and the fiber pairing, gives

$$
\mathbb E_b\|(I-B)v\|^2\le C\eta .
$$

 This gives [(38.8.14)](#equation-fractional-estimates-for-the-projection-errors-the-projections-3). Also $\|(I-B)v\|\le3$ a.e. Put $r'=r/(r-1)>2$. From

$$
L_Q(b)-X(b)^*
       =\mathbb E_b\big[X^*(B-I)-h^* A_{G_b}\big]
$$

 and Hölder on each $v$,

$$
\|L_Q(b)-X(b)^*\|\le C_p\eta^{1/r'}U_b .
$$

 Thus $|a(b)-d_b|\le C_p\eta^{1/r'}U_b^2$ since $\|X(b)\|\le U_b$.

On the boundary let $T$ be the integral of $|x|^2$ times $\Re Q_b$ clipped to $[0,1]$, with fiber measure $\sigma_\zeta^0$. Let $J=\|Z\|^2$, the fiber integral of $|x|^2 |Q_b|^2$. We have

<a id="equation-fractional-estimates-for-the-projection-errors-proof"></a>

$$
\begin{aligned}
     |a-T|&\le C\eta \|X\|^2+K_\eta\|h\|\|X\|,\\
     J&\le T+C\eta\|X\|^2,\qquad
     \|(Q_b-q_b)x\|_\zeta^2
                 \le C(T-J+C'\eta\|X\|^2).
 \end{aligned}
\tag{38.8.16}
$$

 These are scalar estimates at values within $\eta$ of the interval, using $\min(t,1-t)^2\le t(1-t)$ there for $0\le t\le1$. In particular $\mathbb E_b |a-T|^p\le C\eta^p U_b^r$. Since $Z(b)=X(b)$, the convexity bound on its $r$-moment is in the opposite direction to the bound [(38.8.11)](#equation-fractional-estimates-for-the-projection-errors-a-scalar-submean-estimate) on $T^p$.

Put $T_+=T+C''\eta\|X\|^2$ with the constant large enough for both estimates in [(38.8.16)](#equation-fractional-estimates-for-the-projection-errors-proof), and $u=\eta^{p/r'}$. By [(38.8.11)](#equation-fractional-estimates-for-the-projection-errors-a-scalar-submean-estimate) and the elementary bound $(a+b)^p\le a^p+b^p$ for nonnegative scalars,

$$
d_b^p\le \mathbb E_b J^p\le \mathbb E_b T_+^p
                              \le d_b^p+C_p u U_b^r .
$$

 For $0\le J\le T_+$, $p(T_+-J)\le T_+^{1-p}(T_+^p-J^p)$. Raise to $p$ and use Hölder to get $\mathbb E_b (T_+-J)^p\le C_p u^p U_b^r$. This proves the second estimate in [(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2).

The first follows using uniform convexity in the following elementary form. For vectors $y,v$ in a Hilbert space,

$$
\|y\|^r-\|v\|^r-r\|v\|^{r-2}\Re\langle y-v,v\rangle
       \ \ge\ c_r(\|v\|+\|y\|)^{r-2}\|y-v\|^2 .
$$

 Use the real Hessian on the segment, with the zero cases by continuity. Put $v=X(b)$, $y=Z(\zeta)$ and take the Poisson mean. The linear term integrates to zero. Hölder with exponents $2/r,2/(2-r)$ now gives $\mathbb E_b\|Z-X(b)\|^r\le C_p u^{r/2} U_b^r$. The fiber pairing identifies that norm with $\|Q_b x-V_b\|_\zeta$. Use $r/2=p$ and the triangle inequality to finish [(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2).

No maximal estimate for the full second moments in [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar)–[(36.1.5)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2) is used here. In particular the proof never replaces a maximal operator acting on $L^1$ by a strong $L^1$ bound.

<a id="proposition-nonconcentration-at-all-projection-levels"></a>

### Proposition 38.8.4. Nonconcentration at all projection levels (conditional)

This is conditional on $S_z\le1$. We use [Proposition 38.8.3](#proposition-fractional-estimates-for-the-projection-errors) for a **single** sequence of test probabilities and vectors, including arbitrary marginals. The proof treats all absolute levels of the projection norm, without a uniform upper or lower density bound.

<a id="part-nonconcentration-at-all-projection-levels-result"></a>

#### (i) Result

Fix $m,\delta$ and suppose $s(m,\delta)\le1$. Let $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le|F|\le1$ on the closed bidisk, and let $\mu$ be any torus probability, both allowed to vary. Suppose

<a id="equation-nonconcentration-at-all-projection-levels-result"></a>

$$
\left|\int FG\,d\mu\right|
                   \le \rho\|G\|_{L^2(\mu)}\quad(G\in A^m),
                   \qquad \rho\longrightarrow0 .
\tag{38.8.17}
$$

 Disintegrate $\mu=d\mu_1(\zeta)\,d\mu_\zeta(w)$. Then

<a id="equation-nonconcentration-at-all-projection-levels-result-2"></a>

$$
\boxed{\ \int\sup_{\omega\in\mathbb T}
                  \mu_\zeta(\{\omega\})\,d\mu_1(\zeta)=o(1).\ }
\tag{38.8.18}
$$

 There is a stronger polynomial assertion. Suppose $F$ has degree at most $D$ in $w$, unrestricted in $z$, and assume $s(m,\delta/4)\le1$. For the $D+1$ equal angular cells $I_l$ with any fixed endpoint convention,

<a id="equation-nonconcentration-at-all-projection-levels-result-3"></a>

$$
\boxed{\ \int\max_l\mu_\zeta(I_l)\,d\mu_1(\zeta)
                                             =o(1).\ }
\tag{38.8.19}
$$

 This includes the largest moving arc of length at most $2\pi/(D+1)$, by covering with at most three cells. Both conclusions hold in the exchanged direction on **the same laws**, with the corresponding degree. The unrestricted estimate [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) implies [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result) by Cauchy–Schwarz.

We first prove the assertions for the law $\mu=|x|^2\sigma$ of [Proposition 38.8.3](#proposition-fractional-estimates-for-the-projection-errors), where the regular base $\sigma$ is equivalent to product Haar with bounded density and reciprocal for each test, $\|x\|_2=1$, $\|h\|_2=\|M_F^*x\|_2\to0$ on the analytic closure in that base. This implies [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result) by testing on $xG$. In particular one can take $x=1$ for regular laws satisfying [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result). We use $d_b=\|X(b)\|^2$ as there. Then $d_0=o(1)$ by the disk right inverse evaluated on the other coordinate at 0 and $A_F(0)^*X(0)=o(1)$ from [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) or [(38.8.12)](#equation-fractional-estimates-for-the-projection-errors-the-projections)–[(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2). For the latter alternative, $L_Q(0)=0$ and $\|L_Q(0)-X(0)^*\|\le C_p\eta^{1/r'}U_0$.

<a id="part-nonconcentration-at-all-projection-levels-passage-through-all-heights"></a>

#### (ii) Passage through all heights

Use planar Brownian motion from 0 up to exit at $\zeta$; the exit law is normalized Haar. The conditional exit law at any interior stopping point $b$ is Poisson at $b$. Write $M=\sup_b U_b$ along this path. By [(38.8.15)](#equation-fractional-estimates-for-the-projection-errors-the-projections-4), $\mathbb E M^2\le C_p$. Also $d_b\le U_b^2$ and $d_b\to m_\zeta=\|X(\zeta)\|^2$ almost surely along the path, by continuous harmonic extension in the interior and martingale convergence to the boundary variable $X(\zeta)$. The terminal mass is integrable with mean one. With a polynomial density for the base and $x=1$, $X$ is even a polynomial as in [Proposition 4.7.1](extremal-probabilities.md#proposition-rescaling-a-projection-level-without-changing-the-gap).

The following bound will be used for each fixed $t>0$. At each dyadic $a=2^k$, $k\in\mathbb Z$, let $b=b(a,t)$ be the first interior hit of $d_b=ta$, considering only levels strictly above $d_0$. Write $H$ for the event of a hit. As in [(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2) put

$$
R_b(\zeta)=\|q_b x-V_b\|_\zeta+
                                \|(Q_b-q_b)x\|_\zeta .
$$

 With $r=2p$, by [(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2), conditional expectation and the geometric sum on each path,

<a id="equation-nonconcentration-at-all-projection-levels-passage-through-all-heights"></a>

$$
\begin{aligned}
 \sum_a a^{1-p}\mathbb E[\mathbf1_H R_b^r]
    &\le C_p \eta^{p^2/r'}\,\mathbb E\sum_{a:\,ta\le M^2}
                                              a^{1-p} M^r\\
    &\le C_{p,t}\eta^{p^2/r'}\mathbb E M^2=o(1).
 \end{aligned}
\tag{38.8.20}
$$

 The constants can depend on $t$. A hit is a stopping event before exit, so no conditioning on the future terminal norm precedes the use of [(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2). Similarly $\sum_a a\,\mathbb P(H)\le C_t\mathbb E M^2$. For $0<t<t'$ and the two successive hits $b,b'$ at levels $ta,t'a$, [(38.8.14)](#equation-fractional-estimates-for-the-projection-errors-the-projections-3) gives

<a id="equation-nonconcentration-at-all-projection-levels-passage-through-all-heights-2"></a>

$$
\sum_a\mathbb E[\mathbf1_{H'}\|(1-q_{b'})V_b\|_\zeta^2]
                                   \le C_t\eta\mathbb E M^2 .
\tag{38.8.21}
$$

 Here $H'$ is the hit of the second level and both are above $d_0$. Apply [(38.8.14)](#equation-fractional-estimates-for-the-projection-errors-the-projections-3) conditionally at $b'$ with the already chosen wandering vector of norm $\sqrt{ta}$. All wandering functions and their evaluations in a fiber may be chosen jointly measurably by a countable orthonormal basis and the almost everywhere isometry of the fiber map on its countable span. This also justifies the conditional use for random centers.

<a id="part-nonconcentration-at-all-projection-levels-splitting-the-terminal-fiber"></a>

#### (iii) Splitting the terminal fiber

Fix $J\ge2$. On $\{a\le m_\zeta<2a\}$ omit the paths with $a/J\le d_0$. Their combined terminal mass is at most $2Jd_0$. For the remaining paths take $t=j/J$, $j=1,\ldots,2J$, at the levels $ta<m_\zeta$. There is at least one such level, and each is hit in order before exit by continuity. Fix $0<\gamma<1/8$. Apart from paths of total terminal mass $o(1)$ all the following conditions hold at the chosen levels:

$$
R_{b_j}(\zeta)\le\gamma\sqrt a,\qquad
       \|(1-q_{b_{j+1}})V_{b_j}\|_\zeta\le\gamma\sqrt a .
$$

 Indeed use $m_\zeta<2a$ in the estimate for the exceptional paths, then [(38.8.20)](#equation-nonconcentration-at-all-projection-levels-passage-through-all-heights)–[(38.8.21)](#equation-nonconcentration-at-all-projection-levels-passage-through-all-heights-2) and Markov for the fixed finite list of $t$'s. All limits here are along tests at fixed $J,\gamma$.

At such a terminal fiber let $\lambda_\zeta=|x|^2\sigma_\zeta^0$, of mass $m_\zeta$. Each selector $q_j=q_{b_j}$ now satisfies

$$
\left|\lambda_\zeta(q_j=1)-ja/J\right|\le4\gamma a,\qquad
       \lambda_\zeta(q_j=1,q_{j+1}=0)\le4\gamma^2 a .
$$

 Use the reverse triangle inequality for the norm of $q_j x$ in the first estimate, and insert $V_{b_j}$ in the second. Discard from this fiber the union of the latter exception sets and the sets $|Q_{b_j}-q_j|>1/8$, at total cost $C J\gamma^2 a$ by the bound on $R$. On what remains the selectors increase, and each fixed binary pattern has mass at most

<a id="equation-nonconcentration-at-all-projection-levels-splitting-the-terminal-fiber"></a>

$$
a/J+C\gamma a+C J\gamma^2 a .
\tag{38.8.22}
$$

 For the two extreme patterns use the first and last chosen level, whose distances to 0 and $m_\zeta$ are at most $a/J$. For an interior pattern take the corresponding adjacent difference. In particular any one atom has at most the bound [(38.8.22)](#equation-nonconcentration-at-all-projection-levels-splitting-the-terminal-fiber) plus the discarded mass.

For [(38.8.19)](#equation-nonconcentration-at-all-projection-levels-result-3) we arrange that a fixed number of subarcs per cell suffices to make every good point of each subarc have the same binary pattern. Indeed there is a fixed $c_\delta>0$ such that on $|w|\le1+c_\delta/(D+1)$, uniformly in $|z|\le1$, the row has norm between $\delta/2$ and 2. This follows by the polynomial growth bound and Cauchy's estimate as in [Proposition 11.6.6(ii)](semigroup-curves-and-concentrated-measures.md#part-concentrated-masses-at-a-scale-determined-finite-lists-of-bounded-inverse-columns). Apply [(38.8.12)](#equation-fractional-estimates-for-the-projection-errors-the-projections) to $F(z,(1+c_\delta/(D+1))w)/2$, then restrict the lifts back, absorbing the scaling in the columns. The resulting $Q_b$ are bounded by 2 throughout the enlarged disk, and their $w$-derivatives on the original disk by $C_\delta(D+1)$. On each of a fixed number $C'_\delta$ of subarcs of $I_l$, the oscillation of each $Q_b$ is below $1/2$. Good points on that subarc cannot have different selectors.

Integrate the resulting bounds and use $a\le m_\zeta$ on the layer with that value of $a$. The atom or cell maximum depends only on the exit point, so it is legitimate that the selectors also depend on the path. The limsup is at most $C_\delta(1/J+\gamma+J\gamma^2)$. Let $\gamma\downarrow0$, then $J\to\infty$.

<a id="part-nonconcentration-at-all-projection-levels-removing-regularity"></a>

#### (iv) Removing regularity

For [(38.8.19)](#equation-nonconcentration-at-all-projection-levels-result-3) use a shifted cell grid with all endpoints null for the second marginal, and compare with any grid by at most three adjacent cells. For a finite partition of this kind the formula

$$
\int\max_l\mu_\zeta(I_l)\,d\mu_1(\zeta)
     =\sup\int\sum_l a_l(\zeta)\mathbf1_{I_l}(w)\,d\mu
$$

 holds with the supremum over continuous functions into the probability simplex. Indeed the measurable maximizing selector can be approximated in first norm for the finite marginal, for instance by continuous extension on a compact set of large measure followed by projection to the simplex.

Convolve each $\mu$ by a strictly positive trigonometric approximate identity in both variables. For each fixed test [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result) persists up to an arbitrarily small addition to $\rho$. To see this, apply [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result) to the rotated columns, integrate over the rotation and use Cauchy–Schwarz. The difference of the two row values costs at most the root mean square of their uniform difference at this rotation, which tends to zero by continuity of that particular row. For the fixed partition and a fixed continuous near-maximizer the displayed integral converges, since the boundaries are null. Choose the smoothing separately in each test. This proves [(38.8.19)](#equation-nonconcentration-at-all-projection-levels-result-3) for arbitrary laws.

For [(38.8.18)](#equation-nonconcentration-at-all-projection-levels-result-2) with arbitrary rows, one additional point is necessary. A smooth measure has no conditional atoms. **We do not transfer the atom conclusion by weak convergence.** At each test instead choose the column families in [(38.8.12)](#equation-fractional-estimates-for-the-projection-errors-the-projections) before smoothing, with $\eta\to0$ slow enough for [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result). They may be chosen jointly equicontinuous in $w$ over all $b$, for this test. Start with slack, using $\eta/4$. For a single $u<1$ close enough to one replace $G_b$ by

$$
G_b(z,uw)/[F(b,w)G_b(b,uw)] .
$$

 The denominator is uniformly close to one by [(38.8.12)](#equation-fractional-estimates-for-the-projection-errors-the-projections) and $K_{\eta/4}\sup|F(z,w)-F(z,uw)|\to0$ as $u\uparrow1$ for this test. The new pairing differs uniformly from $Q_b(z,uw)$ by an arbitrarily small error. The column cost is at most $2K_{\eta/4}$, and Cauchy's estimate on the dilated columns and uniform continuity of $F$ give the required equicontinuity. Use the adjusted cost in [(38.8.13)](#equation-fractional-estimates-for-the-projection-errors-the-projections-2).

Choose a finite equal grid with null endpoints so fine that each $Q_b(\zeta,\cdot)$ oscillates by less than $1/2$ on its cells for all $\zeta,b$. The proof of [Proposition 38.8.4(iii)](#part-nonconcentration-at-all-projection-levels-splitting-the-terminal-fiber) applies to the maximum on this grid with one subarc per cell. Transfer this finite-grid estimate by smoothing as before. It bounds the largest atom, proving [(38.8.18)](#equation-nonconcentration-at-all-projection-levels-result-2). In fact it bounds a maximum at the chosen row-dependent scale. This scale need not be comparable to the reciprocal degree under the weaker hypothesis $s(m,\delta)\le1$ alone.

An arbitrary singular first marginal is permitted, as the formula with continuous selectors was in its own first norm. No passage from averaged errors at one radius to a supremum over all radii was used. The conclusions constrain possible laws of failure and do not give a uniform lower bound in [(38.8.17)](#equation-nonconcentration-at-all-projection-levels-result) for unrestricted laws.

<a id="proposition-distributions-between-two-arbitrary-moving-cutoffs"></a>

### Proposition 38.8.5. Distributions between two arbitrary moving cutoffs (conditional)

Assume $S_z(m,\delta)\le1$. Use the regular test notation [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests), [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), [(36.1.11)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space)–[(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3). Let $\|x\|\le1,\ \|M_F^*x\|\to0$, with the original bidisk bounds $\delta\le |F|\le1$. Let $E_R^w$ be the projection onto $w^R\mathcal H$, and similarly in $z$.

Take arbitrary integers $1\le R\le N$, allowed to move, and set

$$
y=(E_R^w-E_N^w)x,\qquad \lambda=|y|^2\sigma.
$$

 We may also apply any fixed number of Wold projections or their complements on either axis to $x$ before forming $y$, since these operators preserve approximate nullity. Let $I_i$ be the $R$ equal coarse arcs and $J_j$ the $N$ equal fine arcs of the $w$-circle, with arbitrary translations and no alignment assumption. Disintegrate $\lambda=d\lambda_1(z)d\lambda_z(w)$, and set $p_{ij}(z)=\lambda_z(I_i\cap J_j),\ p_i(z)=\lambda_z(I_i)$. This includes the zero law by convention.

<a id="part-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions"></a>

#### (i) Two simultaneous restrictions

We have

<a id="equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions"></a>

$$
\begin{aligned}
   &\int\sum_i\max_j p_{ij}(z)\,d\lambda_1(z)=o(1),
\end{aligned}
\tag{38.8.23}
$$

<a id="equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-2"></a>

$$
\begin{aligned}
   &\sup_{\kappa_i}\int\sum_{i,j}
       \min\big\{p_{ij}(z),p_i(z)(\kappa_i)_z(J_j^L)\big\}
                                d\lambda_1(z)=o(1).
\end{aligned}
\tag{38.8.24}
$$

 Here $L$ is any fixed nonnegative integer and $J_j^L$ is enlarged by that many neighbors on both sides. Each $dm(z)d(\kappa_i)_z\in\mathcal P_z$ can be chosen independently. The estimates hold uniformly in the four scales given by the two grid sizes and their two shifts. There is no degree condition on either variable.

In particular choose $(\kappa_i)_z$ uniformly distributed on $I_i$, independent of $z$, and take $L=1$. If $I_i$ meets $J_j$, the enlarged fine arc contains at least one fine length of $I_i$ since $N\ge R$. Thus

<a id="equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-3"></a>

$$
\int\sum_{i,j}\min\{p_{ij},(R/N)p_i\}\,d\lambda_1=o(1).
\tag{38.8.25}
$$

 Consequently for a point sampled with $\lambda$, the relative cell mass $p_{ij}/p_i$ tends to zero in measure while $(N/R)p_{ij}/p_i$ tends to infinity in measure. Precisely, the mass with the first ratio $\ge c>0$ is at most the first left side divided by $c$. The mass with the second ratio $\le M$ is at most $1+M$ times the third left side. Cells of zero mass are disregarded. One may also compare with the actual second marginal in each coarse arc, by taking $\kappa_i$ independent of $z$ and equal to that marginal normalized to a probability. When $\|y\|$ stays bounded below, this last statement forces the joint distribution of $z$ and the fine cell, conditional on the coarse cell, to separate in variation from conditional independence.

<a id="part-distributions-between-two-arbitrary-moving-cutoffs-proof"></a>

#### (ii) Proof

Take $r=e^{-1/N}$, $U(z,w)=F(z,rw)$. We claim

<a id="equation-distributions-between-two-arbitrary-moving-cutoffs-proof"></a>

$$
E_R^w y=y,\qquad \|M_U^*y\|=o(1).
\tag{38.8.26}
$$

 The first is exact. For the second, $y$ still has vanishing adjoint error for $F$, and $E_N^w y=0$. By [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), $\|E_{\lfloor cN\rfloor}^w y\|\to0$ at each fixed $0<c<1$ when $N\to\infty$; for bounded $N$, $\|y\|\to0$. Split $F$ at $k=\lfloor cN\rfloor$ by a smooth cutoff through degree $k$, supported through $2k$, of bounded norm. Its difference under dilation has norm $O(c)$ by Bernstein. The rest and its dilation are both divisible by $w^k$ with bounded norm and thus cost $o_c(1)$ on taking adjoints against $y$. Send $c\downarrow0$. This is also the low part of [(36.1.23)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row).

By [(38.8.26)](#equation-distributions-between-two-arbitrary-moving-cutoffs-proof) apply [(39.1.7)](localization-and-domination.md#equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate) with row $U$, vector $y$, and only the high projection and grid in $w$. Hence for uniform coarse translation, $\mathbb E\sum_i D_U(\lambda|_{\mathbb T\times I_i})=o(1)$. At every fixed tolerance, the normalized restrictions except for expected total mass $o(1)$ satisfy the threshold in [(13.2.60)](conditional-clusters-and-ambient-bounds.md#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion-3). Apply it, integrating separately against the normalized first marginal proportional to $p_i d\lambda_1$. This proves [(38.8.24)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-2) in expectation, with the supremum permitted after translation. For measurability one may work with the threshold for each individual restriction and the sum of $D_U$'s as a measurable majorant, then select a good translation. For [(38.8.23)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions) use [(38.8.19)](#equation-nonconcentration-at-all-projection-levels-result-3) with the substituted [(38.8.12)](#equation-fractional-estimates-for-the-projection-errors-the-projections) for $U$ as in [(13.2.58)](conditional-clusters-and-ambient-bounds.md#equation-conditional-separation-after-poisson-smoothing-conditional-conclusion): the derivative bound is $C\eta N$ by [(8.6.52)](delayed-division-and-powers.md#equation-changing-a-disk-map-at-the-scale-a-consequence-at-the-original-gap), so a whole fine cell has the same binary pattern on the good set of [(38.8.22)](#equation-nonconcentration-at-all-projection-levels-splitting-the-terminal-fiber). Use [(39.1.9)](localization-and-domination.md#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional) and the smoothing argument of [(38.8.19)](#equation-nonconcentration-at-all-projection-levels-result-3) on the resulting finite grid. This gives [(38.8.23)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions) for a good translation as well.

For clarity about translation in [(38.8.24)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-2), a fixed coarse arc $I_i$ is covered by at most two arcs $I'_k$ of the good grid. Split $p_{ij}$ into the intersection masses $b_{ikj}$ from those arcs. Bound $\min(\sum_k b_{ikj},v)$ by the sum of the corresponding minima. Fix $0<\alpha<1$. Whenever $\sum_j b_{ikj}<\alpha p_i$, estimate the contribution by this sum. Its total over all $i,k,j$ is at most $2\alpha$ on each fiber. Otherwise $p_i\le p'_k/\alpha$, and

$$
\min\{b_{ikj},p_i(\kappa_i)_z(J_j^L)\}
    \le\alpha^{-1}
          \min\{p'_{kj},p'_k(\kappa_i)_z(J_j^L)\}.
$$

 Each good arc meets at most two fixed arcs. Use [(38.8.24)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-2) on the good grid twice, allowing a different choice of kernel in each pass. The upper limit is at most $2\alpha$; send $\alpha\downarrow0$. For [(38.8.23)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions) the ordinary subadditivity of a maximum suffices.

<a id="part-distributions-between-two-arbitrary-moving-cutoffs-scope"></a>

#### (iii) Scope

The same proof works for the low projection $y=(1-E_N^w)x$ without coarse localization, taking just the whole circle for the coarse cell. The roles of the variables can be exchanged. The estimates sum over arbitrary numbers of angular cells with a single pair of frequency cutoffs. They do not sum the errors over arbitrary numbers of pairs of cutoffs. For example, the two mass inequalities [(38.8.23)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions) and [(38.8.25)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-3) by themselves allow about $\sqrt{N/R}$ equal occupied cells in a coarse arc. This counting observation makes no claim about [(38.8.24)](#equation-distributions-between-two-arbitrary-moving-cutoffs-two-simultaneous-restrictions-2) or the existence of a row with a singular test.

---

[Previous · Matrix quotients and derivative tests](matrix-quotients-and-derivative-tests.md) | [Next · Localization and domination](localization-and-domination.md)
