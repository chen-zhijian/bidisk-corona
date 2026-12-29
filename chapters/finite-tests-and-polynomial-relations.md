# Chapter 28. Finite tests and polynomial relations

[The bidisk corona problem](../README.md) · Volume VI. Finite models, jets and coverings

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/finite-models.html#chapter-finite-tests-and-polynomial-relations) · [PDF](../books/finite-models.pdf#page=4) · [LaTeX](../books/finite-models.tex) · [Bibliography](../references.md)

A finite set can carry independent interpolation conditions or the coefficients of one algebraic relation. Several of the following models recover the full problem by varying the order while holding the testing mechanism fixed. Approximate relations pose a different question about the cost of lifting an error to nearby analytic data.

- [§28.1 Sharp interpolation and finite sets](#section-sharp-interpolation-and-finite-sets)
- [§28.2 Algebraic relations on commuting matrices](#section-algebraic-relations-on-commuting-matrices)
- [§28.3 Polynomial nilpotent tests](#section-polynomial-nilpotent-tests)
- [§28.4 One perturbation of the Hardy shifts](#section-one-perturbation-of-the-hardy-shifts)
- [§28.5 A single sequence of moments](#section-a-single-sequence-of-moments)
- [§28.6 Approximate squares and cubes](#section-approximate-squares-and-cubes)
- [§28.7 Consecutive powers and triangle covers](#section-consecutive-powers-and-triangle-covers)
- [§28.8 Cuts for approximate powers](#section-cuts-for-approximate-powers)
- [§28.9 Finite disk tests and prescribed Taylor zeros](#section-finite-disk-tests-and-prescribed-taylor-zeros)

<a id="section-sharp-interpolation-and-finite-sets"></a>

## 28.1. Sharp interpolation and finite sets

For data prescribed on the $N$ vertical slices over $z^N=r$, compare a single bidisk extension with separate extensions along all disks. Under failure for two generators the supremum of the ratio equals $1/r$ for each $0<r<1$. The variant with fewer test disks has a different sharpness argument.

Let $0<r<1$. At all the vertical slices over the $N$ roots of $z^N=r$, prescribe scalar data holomorphic in $w$. There are two norms. One asks for a single bounded holomorphic extension to the bidisk. The other tests the same problem on every analytic disk, allowing different extensions on different disks. [§28.1(i)](#subsection-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-a-disk) gives the precise conventions.

<a id="theorem-a-sharp-ratio-under-failure-for-two-generators"></a>

#### Theorem 28.1.1. A sharp ratio under failure for two generators (conditional)

 If the two-generator bidisk corona theorem fails, the supremum of the ratio of these norms, over all $N$ and data, is

<a id="equation-sharp-interpolation-and-finite-sets"></a>

$$
\boxed{\quad 1/r .\quad}
\tag{28.1.1}
$$

 This holds for *each* $r$, even with polynomial data on the slices. The same supremum holds on the levels

$$
S(z)=r,\qquad S(z)=\exp(-(1+z)/(1-z))
$$

 of the singular function in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), with bounded analytic data. The number $1/r$ is the elementary upper bound using no disk tests beyond point evaluations. So any strict improvement at one radius, uniform in $N$, would settle the pair case.

<a id="theorem-sharpness-for-constant-coordinate-disk-tests"></a>

#### Theorem 28.1.2. Sharpness for constant-coordinate disk tests

 The ratio in [(28.1.1)](#equation-sharp-interpolation-and-finite-sets) is unconditionally sharp if the disk tests are restricted to constant $w$. A family of homogeneous polynomials realizes this loss in the limit. A single moving disk detects the full cost in that example.

**[Theorem 28.1.4](#theorem-a-test-for-every-row-length).** For any row length, failure of the equation in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) forces a nonclosed row ideal and a precise lower bound on the cost of expressing relations for shifted rows. [§28.1(xiii)](#subsection-sharp-interpolation-and-finite-sets-a-test-for-every-row-length) gives an equivalent criterion for the full problem.

None of the results proves the strict improvement or excludes the nonclosed ideal.

<a id="subsection-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-a-disk"></a>

### (i) What it means to extend along a disk

Write $A={A(\overline{\mathbb D}^2)}$ for the bidisk algebra and ${A({\overline{\mathbb D}})}$ for the disk algebra. Use ${H^\infty}$ on the indicated open domain for bounded holomorphic functions. All vector norms are Euclidean. Let $p=z^N$ or $p=S(z)$, and write $L=\{p=r\}$ in the bidisk. The data are bounded functions $h$ on $L$, holomorphic on each vertical disk. Put

<a id="equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along"></a>

$$
\begin{aligned}
     {d_{\rm all}}(h)&=\inf\{{\left\|H\right\|_{\infty}}:H\in{H^\infty}(\mathbb D^2),\ H|_L=h\},\\
     {d_{\rm disk}}(h)&=\sup_{\psi:{\mathbb D}\to\mathbb D^2}
        \inf\{{\left\|v\right\|_{\infty}}:v\in{H^\infty}({\mathbb D}),\
             v=h\circ\psi\ \text{on }\psi^{-1}(L)\}.
 \end{aligned}
\tag{28.1.2}
$$

 Here the maps $\psi=(Z,W)$ are holomorphic. On a disk in $L$ the whole function is prescribed. On a disk disjoint from $L$ the inner infimum is zero. Constant disks are allowed. Thus

$$
{\left\|h\right\|_{\infty}}\le{d_{\rm disk}}(h)\le{d_{\rm all}}(h).
$$

 Use the ratio for nonzero data only. Our proof also works with the following stronger test at tangencies. Given a global bounded analytic extension $H_0$, require

<a id="equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-2"></a>

$$
v-H_0\circ\psi\ \in\ (p\circ\psi-r){H^\infty}({\mathbb D}).
\tag{28.1.3}
$$

 The answer does not depend on the choice of $H_0$, by division on the bidisk as explained below. All lower-bound constructions pass even this stronger test.

**The singular function.** In half-plane coordinates $q=(1+z)/(1-z)$ its level points are $q_k=a+2\pi i k$ with $a=\log(1/r)$, $k\in\mathbb Z$. In both settings the zeros of $p-r$ are simple. Every bounded analytic function on the bidisk vanishing on $L$ is divisible in ${H^\infty}$ by $p-r$. Indeed $(p-r)/(1-rp)$ is a Blaschke product in $z$. Divide by finite subproducts first and use the disk maximum principle for each fixed $w$.

<a id="subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions"></a>

### (ii) The two elementary extensions

For clarity, the Blaschke assertion for $S$ follows from

$$
\frac{e^{-q}-e^{-a}}{1-e^{-q-a}}
                 =-\frac{\sinh((q-a)/2)}{\sinh((q+a)/2)} .
$$

 The product for $\sinh$ gives the half-plane Blaschke factors at $a+2\pi i k$, paired at opposite $k$. Equivalently, a singular inner factor could only be supported at $z=1$ by analytic continuation, and a nontrivial one there would force radial limit zero instead of $-r$.

**Finite grids.** Let $\rho=r^{1/N}$ and $D_N(v)=\sum_{k=0}^{N-1}v^k$. For $\xi^N=r$ the polynomials

$$
C_\xi(z)=
             \frac{D_N(z/\xi)D_N(z\bar\xi)}{N D_N(\rho^2)}
$$

 interpolate the coordinate vectors at these nodes. By Cauchy–Schwarz and root orthogonality,

$$
\sum_\xi |C_\xi(z)|\le
        \frac{(\sum_{k<N}\rho^{2k}\sum_{k<N}\rho^{-2k})^{1/2}}
                    {\sum_{k<N}\rho^{2k}}
                         =\rho^{-(N-1)}\le1/r .
$$

 The sum of $C_\xi(z)h(\xi,w)$ is the extension.

**The infinite level.** Use the functions from [§6.4(ii)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-the-levels-of-an-exponential),

$$
L_k(q)=\frac{(1-e^{-q}/r)(1-r e^{-q})}{1-r^2}
                          \frac{2a}{(q-q_k)(q+\bar q_k)} .
$$

 They interpolate the coordinate vectors. On $q=iy$, summing the moduli gives $1/r$, by the periodic Poisson identity

$$
\sum_{k\in\mathbb Z}\frac{2a}{a^2+(y-2\pi k)^2}
                         =\frac{1-r^2}{|1-r e^{-iy}|^2}.
$$

 The identity follows by Fourier coefficients. Test finite sums with arbitrary phases and apply the maximum principle on large semicircles. This gives $\sum_k|L_k|\le1/r$ inside. Local uniform convergence follows from the quadratic denominators. Thus ${d_{\rm all}}(h)\le{\left\|h\right\|_{\infty}}/r$ in both cases.

<a id="subsection-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions"></a>

### (iii) Distance from analytic boundary functions

For $b\in C(\mathbb T^2)$ put

<a id="equation-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions"></a>

$$
\begin{aligned}
   D(b)&=\operatorname{dist}_{C(\mathbb T^2)}(b,A),\\
   d(b)&=\sup_{Z,W}\operatorname{dist}_{C({\mathbb T})}
                        \big(b(Z,W),{A({\overline{\mathbb D}})}\big).
 \end{aligned}
\tag{28.1.4}
$$

 The tests here use finite Blaschke products $Z,W$, also allowing unimodular constants. All evaluations in [(28.1.4)](#equation-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions) are on the circles. Clearly $d(b)\le D(b)$.

<a id="theorem-distance-from-analytic-boundary-functions"></a>

#### Theorem 28.1.3.

 The following statements are equivalent.

1. There is a finite $C$ with $D(b)\le C d(b)$ for every $b\in C(\mathbb T^2)$.

2. For some $0<r<1$ the supremum of ${d_{\rm all}}(h)/{d_{\rm disk}}(h)$ on the finite grids with polynomial data is strictly less than $1/r$, using the stronger test [(28.1.3)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-2).

For the reverse implication it even suffices that the strict inequality holds with the ordinary test [(28.1.2)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along).

**Precision about the implication.** The implication from 1 to 2 will use a sufficiently small radius, depending on $C$. Failure of 1 gives the full supremum $1/r$ at every radius with either test. We prove this in [§28.1(v)](#subsection-sharp-interpolation-and-finite-sets-moving-a-norming-functional-to-a-level)–[§28.1(ix)](#subsection-sharp-interpolation-and-finite-sets-from-a-distance-bound-to-a-strict-gain).

The inequality in 1 would settle the two-generator problem. We prove this implication next. We make no claim that failure of 1 would supply a counterexample to the corona theorem. The class of all symbols $b$ is wider than the special class coming from a pair of generators.

<a id="subsection-sharp-interpolation-and-finite-sets-how-a-failure-would-give-boundary-symbols"></a>

### (iv) How a failure would give boundary symbols

Suppose $F=(f_1,f_2)\in A^2$ and $\delta\le |F|\le1$ on the closed bidisk. Take any solution $FY=1$ in $A^2$. Such a solution exists since characters of $A$ are evaluations, by polynomial density and the coordinate values. Define on $\mathbb T^2$

$$
p_F=F^*/|F|^2,\qquad J_F=(-f_2,f_1)^{\mathsf T},\qquad
 b_F=\det(p_F,Y).
$$

 Then $Y=p_F+J_F b_F$. Subtracting $J_F a$ for $a\in A$ gives other solutions. Hence by the maximum principle

<a id="equation-sharp-interpolation-and-finite-sets-how-a-failure-would-give-boundary"></a>

$$
{\mathsf M}(F):=\inf_{FG=1,\;G\in A^2}{\left\|G\right\|_{\infty}}
                                       \ \le\delta^{-1}+D(b_F).
\tag{28.1.5}
$$

In [(28.1.4)](#equation-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions), the row $F(Z,W)$ has a disk algebra solution $V$ of norm at most $K(\delta)$, by Carleson's disk theorem [[11]](../references.md#ref-carleson-corona). One can dilate a bounded solution slightly and divide by its new pairing, since the row is continuous on the closed disk. At each boundary point the difference of the columns $V$ and $p_{F(Z,W)}$ is a multiple of $J_{F(Z,W)}$, with coefficient bounded by $(K(\delta)+1/\delta)/\delta$. Since $\det(J_F,Y)=-1$, it follows that

$$
{\left\|b_F(Z,W)-\det(V,Y(Z,W))\right\|_{\infty}}
                        \le (K(\delta)+1/\delta)/\delta .
$$

 Thus $d(b_F)$ has a uniform bound.

If a bounded pair with a positive lower bound had no bounded analytic inverse on the open bidisk, its dilates with radii increasing to one would have ${\mathsf M}(F)\to\infty$ by normal families. Apply [(28.1.5)](#equation-sharp-interpolation-and-finite-sets-how-a-failure-would-give-boundary). The inequality in [Theorem 28.1.3](#theorem-distance-from-analytic-boundary-functions) would be impossible. This proves the stated corona implication.

<a id="subsection-sharp-interpolation-and-finite-sets-moving-a-norming-functional-to-a-level"></a>

### (v) Moving a norming functional to a level

Let $p=z^N$. Suppose $U\in A$, ${\left\|U\right\|_{\infty}}\le1$, and

$$
\operatorname{dist}_A(U,pA)\ge 1-\epsilon,\qquad
                                 0<\epsilon<1 .
$$

 Then for $0<r<1$,

<a id="equation-sharp-interpolation-and-finite-sets-moving-a-norming-functional-to-a"></a>

$$
\boxed{\quad \operatorname{dist}_A(U,(p-r)A)
                  \ge 1-\frac{1+r}{1-r}\sqrt{2\epsilon}.\quad}
\tag{28.1.6}
$$

 The estimate is useful uniformly for all $N$ at fixed $r$.

By Hahn–Banach and representation by a measure on $\mathbb T^2$, take a probability $\mu$ and unimodular measurable $v$ such that

$$
\int\bar v p H{\,d}\mu=0\quad(H\in A),\qquad
                     {\operatorname{Re}}\int\bar v U{\,d}\mu\ge 1-\epsilon .
$$

 In particular $\left\|U-v\right\|_{L^2(\mu)}\le\sqrt{2\epsilon}$. For $P_r(\xi)=(1-r^2)/|1-r\xi|^2$, $\xi\in{\mathbb T}$, the identity

$$
(p-r)P_r(p)=\frac{(1-r^2)p}{1-rp}
$$

 shows that $P_r(p)\bar v{\,d}\mu$ annihilates $(p-r)A$. Its norm $b=\int P_r(p){\,d}\mu$ is positive. To estimate its value on $U$ we use

$$
\left|\frac1b\int P_r(p)\bar v U{\,d}\mu-1\right|
   \le\left(\frac1b\int P_r(p)|U-v|^2{\,d}\mu\right)^{1/2}
   \le \frac{1+r}{1-r}\sqrt{2\epsilon}.
$$

 This proves [(28.1.6)](#equation-sharp-interpolation-and-finite-sets-moving-a-norming-functional-to-a). The same proof works with any continuous inner $p$ on the closed bidisk.

**Why the shift costs so little.** An almost norming functional changes only by a positive weight and normalization. The error estimate is independent of the degree. This is the step that retains the full $1/r$ in [(28.1.1)](#equation-sharp-interpolation-and-finite-sets).

<a id="subsection-sharp-interpolation-and-finite-sets-distance-and-the-minimum-extension-norm"></a>

### (vi) Distance and the minimum extension norm

For $U\in A$ the infimum of the norms of bounded holomorphic extensions from $\{z^N=r\}$ of $U|_L$ equals

<a id="equation-sharp-interpolation-and-finite-sets-distance-and-the-minimum-extension-norm"></a>

$$
\operatorname{dist}_A(U,(z^N-r)A).
\tag{28.1.7}
$$

 Every representative in this coset is an extension. Conversely, given a bounded analytic extension $H$, dilate both its variables by a factor $s<1$. At each of the finitely many nodes $\xi$, we have, uniformly for $|w|\le1$,

$$
H(s\xi,sw)-U(\xi,w)\longrightarrow0 .
$$

 Indeed compare with $H(\xi,sw)=U(\xi,sw)$ using Cauchy's estimate in the first variable on a compact subdisk, then uniform continuity of $U$. Correct these errors by the polynomials in [§28.1(ii)](#subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions), at a cost tending to zero. The difference from $U$ vanishes on the slices, so division by the polynomial gives a member of $A$. This proves [(28.1.7)](#equation-sharp-interpolation-and-finite-sets-distance-and-the-minimum-extension-norm).

**A useful form of the construction.** If $b$ is a trigonometric polynomial in $z$ and a polynomial in $w$, choose $N\ge1$ so that

$$
U=z^N b
$$

 has no negative powers. This is an identity on the torus. The resulting $U$ is an analytic polynomial on the bidisk. Since multiplication by $z^N$ preserves the norm on $\mathbb T^2$,

<a id="equation-sharp-interpolation-and-finite-sets-distance-and-the-minimum-extension-norm-2"></a>

$$
{\left\|U\right\|_{\infty}}={\left\|b\right\|_{\infty}},\qquad
                 \operatorname{dist}_A(U,z^N A)=D(b).
\tag{28.1.8}
$$

 Thus a nearly extremal distance for $b$ becomes a nearly extremal interpolation problem at every fixed $r$, by [(28.1.6)](#equation-sharp-interpolation-and-finite-sets-moving-a-norming-functional-to-a)–[(28.1.7)](#equation-sharp-interpolation-and-finite-sets-distance-and-the-minimum-extension-norm). We next verify that the disk tests on its data can have a much smaller cost.

<a id="subsection-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol"></a>

### (vii) Preparing a polynomial symbol

Assume there is no constant in [Theorem 28.1.3](#theorem-distance-from-analytic-boundary-functions), assertion 1. There are symbols $b_j\in C(\mathbb T^2)$ with

$$
D(b_j)=1,\qquad d(b_j)\longrightarrow0 .
$$

 By subtracting a near-best element of $A$ arrange ${\left\|b_j\right\|_{\infty}}\le1+1/j$, without changing either distance. We can then require $b_j$ to be trigonometric polynomials in $z$, analytic polynomials in $w$, with

<a id="equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol"></a>

$$
{\left\|b_j\right\|_{\infty}}\le1,\qquad
                 D(b_j)\to1,\quad d(b_j)\to0 .
\tag{28.1.9}
$$

 Indeed for each fixed $z\in{\mathbb T}$, the function of $w$ is within $d(b_j)+1/j$ of an analytic polynomial by [(28.1.4)](#equation-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions). Use a finite cover in $z$ by continuity, increasing the error by $1/j$. A continuous partition of unity and uniform trigonometric approximation of the finitely many weights give a polynomial of the claimed type differing from $b_j$ by at most $d(b_j)+3/j$. Divide by the larger of one and its norm. Both distances are Lipschitz with constant one, proving [(28.1.9)](#equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol).

Use [(28.1.8)](#equation-sharp-interpolation-and-finite-sets-distance-and-the-minimum-extension-norm-2) with $p_j=z^{N_j}$ and $U_j=p_j b_j$. Fix $0<r<1$ and prescribe

$$
h_j=\frac{1}{r}U_j\big|_{\{p_j=r\}} .
$$

 These are polynomials on the slices. By [(28.1.6)](#equation-sharp-interpolation-and-finite-sets-moving-a-norming-functional-to-a)–[(28.1.9)](#equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol),

<a id="equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol-2"></a>

$$
{d_{\rm all}}(h_j)\longrightarrow1/r.
\tag{28.1.10}
$$

 The opposite inequality in [(28.1.10)](#equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol-2) also follows directly from the extension $U_j/r$. Only the norms along the disks remain to be checked.

<a id="subsection-sharp-interpolation-and-finite-sets-exact-extension-on-an-arbitrary-disk"></a>

### (viii) Exact extension on an arbitrary disk

Write $b,p,U,h$ for one member of this construction. Take finite Blaschke products $Z,W$, put $\psi=(Z,W)$, and take $a\in{A({\overline{\mathbb D}})}$ with ${\left\|b(Z,W)-a\right\|_{\infty}}\le d(b)+\eta=:\tau$ on ${\mathbb T}$. In particular ${\left\|a\right\|_{\infty}}\le1+\tau$. The disk algebra function

$$
e=U\circ\psi-(p\circ\psi)a
$$

 has norm at most $\tau$ by its boundary values. Hence

<a id="equation-sharp-interpolation-and-finite-sets-exact-extension-on-an-arbitrary-disk"></a>

$$
v=a+e/r,\qquad U\circ\psi=r v+(p\circ\psi-r)a,\qquad
                    {\left\|v\right\|_{\infty}}\le1+(1+1/r)\tau .
\tag{28.1.11}
$$

 This gives both [(28.1.2)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along) and [(28.1.3)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-2) for these maps.

Every disk map into the open bidisk is a locally uniform limit of such pairs of finite Blaschke products. For a scalar disk map $H$, put $c=H(0)$ and take the Schur step $(H-c)/(z(1-\bar c H))$, a Schur function by Schwarz's lemma. Iterate, stopping if a unimodular constant is reached. Otherwise replace the function after $k$ steps by any unimodular constant and undo the steps, using $u\mapsto(c+zu)/(1+\bar c zu)$. The resulting finite Blaschke product agrees with $H$ through degree $k-1$, which gives local convergence. Constants at termination are harmless.

Take normal limits for $a,v$ in [(28.1.11)](#equation-sharp-interpolation-and-finite-sets-exact-extension-on-an-arbitrary-disk). This proves [(28.1.11)](#equation-sharp-interpolation-and-finite-sets-exact-extension-on-an-arbitrary-disk) with bounded analytic functions for any $\psi$, including disks contained in the level. Let $\eta$ tend to zero. By [(28.1.9)](#equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol),

$$
{d_{\rm disk}}(h_j)\le1+o(1)
$$

 for either convention. With [(28.1.10)](#equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol-2) and [§28.1(ii)](#subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions) we get [(28.1.1)](#equation-sharp-interpolation-and-finite-sets) for finite grids. In particular any strict improvement at any one radius implies assertion 1 of [Theorem 28.1.3](#theorem-distance-from-analytic-boundary-functions).

<a id="subsection-sharp-interpolation-and-finite-sets-from-a-distance-bound-to-a-strict-gain"></a>

### (ix) From a distance bound to a strict gain

Suppose $D(b)\le C d(b)$ for all the symbols in [(28.1.4)](#equation-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions). Take $p=z^N$ and polynomial data $h$ with ${d_{\rm disk}}(h)\le1$, even under the ordinary test [(28.1.2)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along). By [§28.1(ii)](#subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions) there is a polynomial $H$ extending $h$ with ${\left\|H\right\|_{\infty}}\le1/r$. Put

$$
U=rH,\qquad b=\bar p U\quad\text{on }\mathbb T^2.
$$

 We claim

<a id="equation-sharp-interpolation-and-finite-sets-from-a-distance-bound-to-a"></a>

$$
d(b)\le 2r/(1-r),\qquad
              {d_{\rm all}}(h)\le 1+(1+1/r)D(b).
\tag{28.1.12}
$$

First take a test $(Z,W)$ in [(28.1.4)](#equation-sharp-interpolation-and-finite-sets-distance-from-analytic-boundary-functions). Approximate by $(sZ,sW)$ with $s\uparrow1$, $s^N>r$, avoiding the finitely many $s$'s giving a multiple zero of $s^N Z^N-r$ in ${\mathbb D}$. There are no zeros for constant $Z$. Otherwise use the finite set of critical values of the rational function $Z^N$. By [(28.1.2)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along) choose $v$ of norm at most $1+\eta$ interpolating $h$ along this disk. Then

$$
g=\frac{U(sZ,sW)-r v}{s^N Z^N-r}
$$

 is analytic and bounded by $(1+r(1+\eta))/(s^N-r)$. Use simplicity for removability, then the maximum principle on circles tending to the boundary. Take normal limits with $s\uparrow1,\ \eta\downarrow0$. Thus $U(Z,W)=r v+(Z^N-r)g$, with ${\left\|v\right\|_{\infty}}\le1$ and ${\left\|g\right\|_{\infty}}\le(1+r)/(1-r)$. On ${\mathbb T}$ the difference of $b(Z,W)$ and the boundary values of $g$ is at most $r(1+{\left\|g\right\|_{\infty}})$ almost everywhere. Since $b(Z,W)$ is continuous, Poisson averaging and dilation of $g$ give the same bound for distance to ${A({\overline{\mathbb D}})}$.

<a id="subsection-sharp-interpolation-and-finite-sets-what-would-suffice-at-one-radius"></a>

### (x) What would suffice at one radius

For the second inequality in [(28.1.12)](#equation-sharp-interpolation-and-finite-sets-from-a-distance-bound-to-a), take $a\in A$ with ${\left\|b-a\right\|_{\infty}}\le D(b)+\epsilon$. Then

$$
{\left\|a\right\|_{\infty}}\le 1+D(b)+\epsilon,\qquad
              {\left\|U-pa\right\|_{\infty}}\le D(b)+\epsilon .
$$

 The function $a+(U-pa)/r$ interpolates $h$. Let $\epsilon\downarrow0$, proving [(28.1.12)](#equation-sharp-interpolation-and-finite-sets-from-a-distance-bound-to-a). Thus for either test and every $N$,

$$
r{d_{\rm all}}(h)\le r+\frac{2Cr(1+r)}{1-r} .
$$

 Take $r$ small enough to make the right side less than one. Homogeneity proves assertion 2, and shows that [Theorem 28.1.3](#theorem-distance-from-analytic-boundary-functions) also holds using [(28.1.2)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along) in place of [(28.1.3)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-2). $\square$

**The exact quantifiers.** If the two-entry corona theorem fails, [§28.1(iv)](#subsection-sharp-interpolation-and-finite-sets-how-a-failure-would-give-boundary-symbols) rules out a finite $C$. Given any fixed $0<r<1$, the construction in [§28.1(vii)](#subsection-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol) gives data with extension cost tending to $1/r$ and disk costs tending to one. One may renormalize by the disk cost to make it exactly one. At a fixed $N$ there is always a strict improvement by [§28.1(ii)](#subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions). A strict improvement independent of $N$ at even one radius is the issue.

The disk condition in this claim includes all analytic parametrizations and their multiple contacts with the slices. In the construction one can read [(28.1.11)](#equation-sharp-interpolation-and-finite-sets-exact-extension-on-an-arbitrary-disk) as a stronger statement about $U_j$ itself. Simultaneously for every $\psi$ one has

$$
U_j\circ\psi=(p_j\circ\psi)a_\psi+e_\psi,\qquad
       {\left\|a_\psi\right\|_{\infty}}\le1+o(1),\qquad
                        {\left\|e_\psi\right\|_{\infty}}=o(1).
$$

 Nevertheless the distance to $p_j A$ tends to one. The bounds in the two little-oh terms are uniform in $\psi$.

<a id="subsection-sharp-interpolation-and-finite-sets-placing-a-finite-grid-on-the-infinite-level"></a>

### (xi) Placing a finite grid on the infinite level

Let $p_N(z)=z^N$ and write

$$
q(z)=\frac{1+z}{1-z},\qquad
        T_N(z)=\exp(-q(z)/N),\qquad S=(T_N)^N .
$$

 Given data $h$ at $p_N=r$, prescribe

$$
\widetilde h(z,w)=h(T_N(z),w)
                                          \qquad(S(z)=r).
$$

 Their disk cost cannot increase, by composition with $(T_N,{\operatorname{id}})$, also in [(28.1.3)](#equation-sharp-interpolation-and-finite-sets-what-it-means-to-extend-along-2). Their global cost is unchanged.

One inequality for the global cost follows by the same composition. For the reverse, take an extension $G$ on the bidisk and write it in the variables $(q,w)$. Average

$$
\frac{1}{k}\sum_{j=0}^{k-1} G(q+2\pi i Nj,w).
$$

 Every term gives the prescribed data. The difference of the average and its translate by $2\pi i N$ tends to zero in norm by telescoping. A normal limit is periodic and has norm at most ${\left\|G\right\|_{\infty}}$. It descends to the punctured first disk in $u=\exp(-q/N)$, with the second variable unchanged. The function extends across $u=0$ by boundedness, for example by the Cauchy integral on a fixed $u$-circle. Every root of $u^N=r$ arises, so this is an extension of $h$. Taking infima proves equality of the global costs.

This transfers [(28.1.10)](#equation-sharp-interpolation-and-finite-sets-preparing-a-polynomial-symbol-2)–[(28.1.11)](#equation-sharp-interpolation-and-finite-sets-exact-extension-on-an-arbitrary-disk) to the singular generator. The upper bound in [§28.1(ii)](#subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions) completes [Theorem 28.1.1](#theorem-a-sharp-ratio-under-failure-for-two-generators). $\square$

In particular the singular-level test is meaningful at any one radius. There is no requirement to solve a family of equations with a bound uniform in the radius.

<a id="subsection-sharp-interpolation-and-finite-sets-constant-second-coordinates-miss-the-loss"></a>

### (xii) Constant second coordinates miss the loss

Set $H_N=\sum_{k=1}^N 1/k$ and

$$
P_N(z,w)=\sum_{k=1}^N\frac{z^{N-k}w^{k-1}}{k}.
$$

 Use its values on $z^N=r$ as the data $h$. The polynomial has norm $H_N$. Its restriction to the diagonal is $H_N z^{N-1}$. Any extension to the bidisk restricted to that disk must interpolate these values at the $N$ nodes. Average its rotations by the $N$-th roots of unity with the character selecting powers congruent to $N-1$. This preserves the data and does not increase the norm. Division by $z^{N-1}$ preserves the norm and leaves the constant value $H_N$ at every node. Therefore

<a id="equation-sharp-interpolation-and-finite-sets-constant-second-coordinates-miss-the-loss"></a>

$$
{d_{\rm all}}(h)={d_{\rm disk}}(h)=H_N .
\tag{28.1.13}
$$

For fixed $w\in{\mathbb T}$, put

$$
V_w(z)=P_N(z,w)
                 -\sum_{k=1}^N\frac{z^{N-1+k}\bar w^{k+1}}{k}
                 +r\sum_{k=1}^N\frac{z^{k-1}\bar w^{k+1}}{k}.
$$

 This agrees on the nodes. On the unit circle the first two terms combine to

$$
z^{N-1}\bar w
               \sum_{k=1}^N\frac{(w/z)^k-(z/w)^k}{k}.
$$

 This has absolute bound $C$, uniformly in $N$. For $w/z=e^{i\theta}$, $|\theta|\le\pi$, bound the sines by $k|\theta|$ through $1/|\theta|$ and use summation by parts with the geometric sum bound $C/|\theta|$ afterwards. At $\theta=0$ the sum is zero. Hence ${\left\|V_w\right\|_{\infty}}\le C+r H_N$.

For interior $w$, average these polynomials in the boundary parameter against harmonic measure at $w$. The interpolation is preserved because the data are analytic in $w$. Thus constant-$w$ tests cost at most $C+rH_N$, and the ratio tends to $1/r$ by [(28.1.13)](#equation-sharp-interpolation-and-finite-sets-constant-second-coordinates-miss-the-loss) and [§28.1(ii)](#subsection-sharp-interpolation-and-finite-sets-the-two-elementary-extensions). [§28.1(xi)](#subsection-sharp-interpolation-and-finite-sets-placing-a-finite-grid-on-the-infinite-level) transfers this example to the infinite level as well. $\square$

<a id="subsection-sharp-interpolation-and-finite-sets-a-test-for-every-row-length"></a>

### (xiii) A test for every row length

In this part let ${\mathcal A}={H^\infty}(\mathbb D^2)$, with $F\in\mathcal A^m$ and $\delta\le |F|\le1$ throughout. Put $I=F\mathcal A^m$. For a row $R$ of length $l$, write

$$
\kappa_2(R)=
     \sup_{\substack{v\in\mathcal A^l,\ Rv=0\\ {\left\|v\right\|_{\infty}}\le1}}
     \ \inf_{\substack{U\in{\mathcal A}\otimes\bigwedge^2\mathbb C^l\\
                                   \iota_R U=v}}{\left\|U\right\|_{\infty}} .
$$

 Use the Euclidean norm in the standard exterior basis. Contraction means $\iota_R(a\wedge b)=(Ra)b-(Rb)a$. An empty infimum is $+\infty$. If $RY=1$, the choice $Y\wedge v$ gives $\kappa_2(R)\le{\left\|Y\right\|_{\infty}}$.

<a id="theorem-a-test-for-every-row-length"></a>

#### Theorem 28.1.4.

 For a fixed $F$, the ideal $I$ is norm closed if and only if $1\in I$. For the singular function $S=S(z)$ of [§28.1](#section-sharp-interpolation-and-finite-sets), write $R_\beta=(S-\beta,F)$. For sufficiently small $0<|\beta|<r_0(m,\delta)$, we have

<a id="equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length"></a>

$$
\kappa_2(R_\beta)\le C(m,\delta)/|\beta|.
\tag{28.1.14}
$$

 If $R_0$ is solvable, the costs $\kappa_2(R_\beta)$ stay bounded as $\beta\to0$. Otherwise,

<a id="equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length-2"></a>

$$
\boxed{\ |\beta|\kappa_2(R_\beta)
                                           \ge1\ }
\tag{28.1.15}
$$

 for every nonzero $\beta$. In this last case the lower bound comes from relations whose first component tends uniformly to zero at each fixed shift.

**Consequence.** The full bidisk problem is equivalent to the assertion that for each such $F$ there is some nonzero $\beta$ with $|\beta|\kappa_2(R_\beta)<1$. No prescribed dependence of the shift on the data is needed. [§28.1(xiv)](#subsection-sharp-interpolation-and-finite-sets-two-elementary-solution-operators)–[§28.1(xviii)](#subsection-sharp-interpolation-and-finite-sets-why-this-tests-the-full-problem) give the proof, including the rescaling.

<a id="subsection-sharp-interpolation-and-finite-sets-two-elementary-solution-operators"></a>

### (xiv) Two elementary solution operators

For the disk coordinate $z$, put $d(z)=1-|z|$. Choose a bounded column $b$, smooth in $z$, analytic in $w$, with

<a id="equation-sharp-interpolation-and-finite-sets-two-elementary-solution-operators"></a>

$$
Fb=1,\qquad
              |b|+d(z)|{\partial_{\bar z}} b|\le C(m,\delta).
\tag{28.1.16}
$$

 Indeed solve at each fixed first coordinate by Carleson's theorem in the second. The same column has pairing within $1/8$ of one on a first-coordinate disk of radius $c d(z)$, by Cauchy's estimate. Choose the first applicable column from a countable subcover by smaller disks. Smooth in the first coordinate at radius $c'(1-|z|^2)$ and divide by the pairing. For small $c'$ the pairing remains within $1/4$ of one. Differentiating the smoothing kernel gives [(28.1.16)](#equation-sharp-interpolation-and-finite-sets-two-elementary-solution-operators). In the half-plane coordinate $q=(1+z)/(1-z)$ the same construction gives $|b|+({\operatorname{Re}} q)|\partial_{\bar q} b|\le C$.

For a density $v$, analytic in $w$, use the kernels

$$
\begin{aligned}
    K_{{\mathbb D}}(z,s)&=\frac{1}{\pi(z-s)}
                  \left(\frac{1-|s|^2}{1-\bar s z}\right)^2,\\
    K_{{\mathbb H}}(q,s)&=\frac{1}{\pi(q-s)}
                  \left(\frac{2{\operatorname{Re}} s}{q+\bar s}\right)^2,
                         \qquad{\mathbb H}=\{q:{\operatorname{Re}} q>0\}.
 \end{aligned}
$$

 Integration against $v(s,w){\,d} A(s)$, with planar area, solves the barred equation in the first variable. The holomorphic factors equal one at $s$, so this holds distributionally by the Cauchy kernel identity. On an input layer $h\le d(s)\le2h$ or $h\le{\operatorname{Re}} s\le2h$, respectively, the integral of the absolute kernel is at most $C h$, uniformly in the output point. Indeed at distance $u$ from that point the absolute kernel is bounded by $C u^{-1}\min(1,h^2/u^2)$. Integrate in polar coordinates. The constructions preserve holomorphy in $w$.

<a id="subsection-sharp-interpolation-and-finite-sets-a-bounded-sequence-approaching-one"></a>

### (xv) A bounded sequence approaching one

Use $\partial$ in this paragraph for the barred derivative in the first variable in either chart. Suppose $W$ is a bounded column holomorphic in $w$, $FW$ is holomorphic, and the layer estimates give a bounded solution $B$ of

$$
\partial B=b\wedge\partial W .
$$

 Then $F\partial W=0$, so $W-\iota_F B$ is analytic and has pairing $FW$. This uses $\iota_F^2=0$ and [(28.1.16)](#equation-sharp-interpolation-and-finite-sets-two-elementary-solution-operators). The identities are also valid for distributional derivatives in the constructions below, since the barred derivatives there are locally bounded functions.

Choose $\theta_n$ smooth, between zero and one, equal to one when $d(z)\ge2/n$ and zero when $d(z)\le1/n$, with $|\nabla\theta_n|\le Cn$, $n\ge4$. Use the disk kernel to solve

$$
{\partial_{\bar z}} U_n=b\,{\partial_{\bar z}}\theta_n,\qquad E_n=\theta_n-FU_n .
$$

 The layer bound gives ${\left\|U_n\right\|_{\infty}}\le C$. On every compact subdisk, $U_n\to0$ uniformly in $w$. Indeed the kernel there is $O(n^{-2})$ on the layer for large $n$, and the area of the layer is $O(1/n)$. Thus $E_n$ is bounded analytic, uniformly bounded in $n$, and tends to one locally uniformly.

In fact $E_n=F W_n$ for $W_n=\theta_n b-U_n$ and ${\partial_{\bar z}} W_n=\theta_n{\partial_{\bar z}} b$. This uses only finitely many dyadic layers for each $n$. The correction just proved gives $E_n\in I$, with column cost at most $C(1+\log n)$.

If $I$ is norm closed, the open mapping theorem for $F:\mathcal A^m\to I$ bounds the costs of all $E_n$ by a single constant. Normal limits of the columns solve $FG=1$. The converse follows because $1\in I$ implies $I={\mathcal A}$. This proves the first part of [Theorem 28.1.4](#theorem-a-test-for-every-row-length).

<a id="subsection-sharp-interpolation-and-finite-sets-a-direct-construction-of-the-multiplier"></a>

### (xvi) A direct construction of the multiplier

Here we use $S_t=e^{-tq}$, $t>0$, so $S_1=S$. The following construction gives the identities from the singular-generator argument directly for $p=z$ and the globally bounded-below $F$ used here. Choose $\theta$ smooth in ${\operatorname{Re}} q$, zero on ${\operatorname{Re}} q\le1$ and one on ${\operatorname{Re}} q\ge2$, between zero and one. Use the half-plane kernel, writing $\partial=\partial_{\bar q}$, to solve

$$
\partial U=b\partial\theta,\qquad
           \partial V=b\partial((1-\theta)/S).
$$

 Both norms are bounded by $C(m,\delta)$, since the derivatives are supported on a single layer. Put

$$
E=\theta-FU,\quad L=(1-\theta)/S-FV,\quad B=U+SV .
$$

 The three expressions are analytic and uniformly bounded. Direct addition gives $1-E=S L+F B$.

For each $0<t\le1$, put $W=S_t(\theta b-U)$. Then $FW=S_t E$ and $\partial W=S_t\theta\partial b$. On $2^j\le{\operatorname{Re}} q\le 2^{j+1}$, $j\ge0$, the integral cost of $b\wedge\partial W$ is bounded by $C e^{-t2^j}$. The sum is at most $C'(1+\log(1/t))$, by separating the indices at $2^j=1/t$. Correct the column as in [§28.1(xv)](#subsection-sharp-interpolation-and-finite-sets-a-bounded-sequence-approaching-one). We have proved

<a id="equation-sharp-interpolation-and-finite-sets-a-direct-construction-of-the-multiplier"></a>

$$
\begin{aligned}
          1-E&=S L+F B,\qquad
          S_t E=F G_t,\\
          {\left\|G_t\right\|_{\infty}}&\le C(m,\delta)(1+\log(1/t)) .
 \end{aligned}
\tag{28.1.17}
$$

 Only existence of bounded $G_t$ for individual $t$ is needed for the lower bound. In particular $S E=F G_1$. These identities imply $E^2-E\in I$ and $1\in (S,F)$ if and only if $E\in I$, by multiplication by $E$.

<a id="subsection-sharp-interpolation-and-finite-sets-a-specific-sequence-of-relations"></a>

### (xvii) A specific sequence of relations

For $\beta\ne0$, [(28.1.17)](#equation-sharp-interpolation-and-finite-sets-a-direct-construction-of-the-multiplier) gives

$$
(S-\beta)(L-E/\beta)+F(B+G_1/\beta)=1-\beta L .
$$

 For $|\beta|$ sufficiently small division by the right side proves [(28.1.14)](#equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length) by the wedge construction in [§28.1(xiii)](#subsection-sharp-interpolation-and-finite-sets-a-test-for-every-row-length). If $R_0$ itself has a bounded solution, keep that column and divide by its pairing with $R_\beta$, giving a bound independent of small $\beta$.

Now suppose $R_0$ is unsolvable. Write

$$
d_t=\inf\{{\left\|Y\right\|_{\infty}}: F Y=S_t E\}.
$$

 We have $d_t\to\infty$ as $t\downarrow0$, or a normal limit would solve $FY=E$. Choose $Y_t$ of norm at most $d_t+1$. For fixed nonzero $\beta$ consider

$$
v_t=\binom{S_t E}{\beta Y_t-S_t G_1}.
$$

 Then $R_\beta v_t=0$, with ${\left\|v_t\right\|_{\infty}}\le|\beta|(d_t+1)+C$. If $\iota_{R_\beta}U=v_t$, inspection of the first component shows

$$
S_t E=-\sum_{i=1}^m f_i U_{0i}
$$

 where the added coordinate is indexed by 0. Thus ${\left\|U\right\|_{\infty}}\ge d_t$. Taking ratios gives

$$
\kappa_2(R_\beta)\ge
              \lim_{t\downarrow0}\frac{d_t}{|\beta|(d_t+1)+C}
                               =\frac1{|\beta|}.
$$

 After dividing $v_t$ by the denominator its first component tends to zero uniformly. This proves [(28.1.15)](#equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length-2) with the asserted relations.

In particular the lower bound has no constant loss depending on the row length or the initial corona lower bound. It concerns the norms in the first paragraph of [Theorem 28.1.4](#theorem-a-test-for-every-row-length).

<a id="subsection-sharp-interpolation-and-finite-sets-why-this-tests-the-full-problem"></a>

### (xviii) Why this tests the full problem

For completeness we include the rescaling from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). Take $r_k=2^{-2^k}$ for $k\ge1$, $a_k=(1-r_k)/(1+r_k)$, and $\phi_k(u)=(a_k+u)/(1+a_k u)$. Set $d_0=1$, $d_k=\sqrt{r_k r_{k+1}}$ and $v=(1-z)/(1+z)$. Define

$$
Y_k(z)=\frac{v}{v+d_k}-\frac{v}{v+d_{k-1}},\qquad
             P(z)=\sum_{k\ge1}Y_k(z)^2\phi_k^{-1}(z).
$$

 For $0<a<b$ the reciprocal of the difference with $d_k=a,d_{k-1}=b$ has real part ${\operatorname{Re}}(v+a+b+ab/v)/(b-a)\ge1$. Thus $|Y_k|^2\le{\operatorname{Re}} Y_k$ and $\sum |Y_k|^2\le1$ by telescoping. The tails tend to zero locally uniformly. The function $P$ maps the disk into itself. At $z=a_k$ we have $v=r_k$ and $Y_k(a_k)\to1$. Normal families and the maximum principle give $Y_k\circ\phi_k\to1$ on compact sets. The other terms are negligible by the square sum, giving

$$
P\circ\phi_k\longrightarrow{\operatorname{id}},\qquad
                    S\circ\phi_k\longrightarrow0 .
$$

 For the second limit use $q(\phi_k(u))=q(u)/r_k$.

Let $F_0$ be any normalized row of positive lower bound on the bidisk and put $F(z,w)=F_0(P(z),w)$. If the strict inequality following [(28.1.15)](#equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length-2) holds for this row, $R_0$ has a solution. Substitute $(\phi_k(z),w)$ and take normal limits to solve $F_0 G=1$. Conversely a solution for every row gives the required strict inequality by [(28.1.14)](#equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length) and the bounded-cost conclusion when the shift tends to zero. This completes [Theorem 28.1.4](#theorem-a-test-for-every-row-length). $\square$

**The remaining step.** A uniform strict improvement in [Theorem 28.1.1](#theorem-a-sharp-ratio-under-failure-for-two-generators) would settle the pair case. For the full problem the strict inequality after [(28.1.15)](#equation-sharp-interpolation-and-finite-sets-a-test-for-every-row-length-2) suffices separately for each row. Neither strict inequality has been proved here.

<a id="section-algebraic-relations-on-commuting-matrices"></a>

## 28.2. Algebraic relations on commuting matrices

Suppose every entry except the last satisfies an approximate polynomial relation modulo the last one. Degree, the two bounds on the coefficient vector and the commutation of the auxiliary matrices enter the estimate. Small errors must be measured in operator norm.

Consider a bounded analytic row $A_1(t),\ldots,A_m(t)$ of commuting operators, with one complex disk parameter $t$. At each $t$ assume the equation

$$
\sum_i A_i(t)D_i=I
$$

 has bounded solutions commuting with the row. The bound is uniform in $t$. Can we choose bounded *analytic* solutions, with a norm bound independent of the size of the matrices?

**A sufficient condition.** For two operators $A,B$ this is possible if they satisfy a polynomial relation of bounded degree with bounded scalar analytic coefficients whose vector of values stays away from zero. The relation can have a sufficiently small error in operator norm. For example, the conclusion holds if the minimal polynomial of $A(t)B(t)$ has uniformly bounded degree. A relative version for arbitrarily many generators is [Theorem 28.2.1](#theorem-a-polynomial-modulo-the-last-entry).

**Powers with no bound on their ratio.** Suppose $X,Y$ are commuting analytic contractions with $XY=tI$. For the row $X^N,Y^M$ the pointwise commuting assumption suffices for *all* positive integers $N,M$, with an analytic bound depending only on the pointwise one. [§28.2(ix)](#subsection-algebraic-relations-on-commuting-matrices-two-powers-with-arbitrary-positive-exponents) proves this by working on a smaller disk set by $\min(N,M)$.

**Scope.** [§29.10(xii)](commuting-matrices.md#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils) gives a matrix test equivalent to uniform bidisk estimates. Its rows have the pointwise commuting solutions above. The results here give extra hypotheses under which that test succeeds. No such extra hypothesis has been established for general data. [§28.2(x)](#subsection-algebraic-relations-on-commuting-matrices-what-a-failure-must-avoid) gives a necessary condition on any sequence violating the two-entry bidisk estimate.

<a id="subsection-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry"></a>

### (i) A polynomial modulo the last entry

Let $E$ be a complex Hilbert space, and ${\mathcal B}(E)$ the algebra of bounded operators. All analytic maps into this algebra use the operator norm. We use the same notation for scalar functions and their multiples of $I$. Take $m\ge2$ and

$$
A_1,\ldots,A_{m-1},A_m=B\ \in H^\infty({\mathbb D},{\mathcal B}(E)),
                  \qquad {\left\|A_i\right\|_{\infty}}\le1 .
$$

 Assume that the entries commute at each point and that for each $t\in{\mathbb D}$ there are operators $D_i$ of norm at most $K\ge1$ with

<a id="equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry"></a>

$$
\sum_{i=1}^m A_i(t)D_i=I,\qquad D_i A_j(t)=A_j(t)D_i
                              \quad(1\le i,j\le m).
\tag{28.2.1}
$$

 No continuity in the choice of $D_i$ is needed.

<a id="theorem-a-polynomial-modulo-the-last-entry"></a>

#### Theorem 28.2.1.

 Fix an integer $d\ge1$ and $L\ge1$. For $1\le i<m$ assume there are polynomials

<a id="equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-2"></a>

$$
p_i(t,s)=\sum_{k=0}^d c_{ik}(t)s^k,\qquad
              L^{-1}\le |c_i(t)|\le L
\tag{28.2.2}
$$

 with scalar analytic coefficient vectors (Euclidean norm) and analytic $Q_i:{\mathbb D}\to{\mathcal B}(E)$ bounded by $L$. Require the $Q_i$ to commute pointwise with one another and with all $A_j$. If

<a id="equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-3"></a>

$$
{\left\|p_i(t,A_i(t))-B(t)Q_i(t)\right\|_{\infty}}\le\epsilon
                                  \qquad(1\le i<m),
\tag{28.2.3}
$$

 where $\epsilon>0$ is sufficiently small in terms of $m,d,K,L$, then there are holomorphic $G_i$ with

<a id="equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-4"></a>

$$
\sum_{i=1}^m A_iG_i=I,\qquad
                       \max_i{\left\|G_i\right\|_{\infty}}\le C(m,d,K,L).
\tag{28.2.4}
$$

 The proof will arrange that the $G_i(t)$ commute with the $A_j(t)$ on the local sets used before the final gluing. No commutation of the global solution is required or asserted.

<a id="subsection-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once"></a>

### (ii) Solving all the equations at once

Suppose at a point $t$ the tuple $C_i^0$ is given by $C_i^0=A_i^{k_i}$ for $i<m$, $C_m^0=B$, where $0\le k_i\le d$. There exist $U_i$, commuting with every $C_j^0$, such that

<a id="equation-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once"></a>

$$
\sum_i U_i C_i^0=I,\qquad {\left\|U_i\right\|}\le K_1
\tag{28.2.5}
$$

 with $K_1$ depending only on $K,m,d$. If any power is zero use the identity entry. Otherwise expand $(\sum_i A_i D_i)^{md}$, retaining the order of all $D_i$. Every word includes one of the desired powers of the $A_i$'s or a factor $B$. Move that factor to the right and sum the remaining products. This proves [(28.2.5)](#equation-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once).

Let $C_i$ be any commuting tuple satisfying

$$
{\left\|C_i-C_i^0\right\|}\le\tau ,
$$

 where $3mK_1\tau\le1/2$. If operators $W_i$ satisfy $C_j W_i=C_i W_j$ for every $i,j$, there is a unique $R$ such that

<a id="equation-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once-2"></a>

$$
C_iR=W_i\quad(1\le i\le m),\qquad
                      {\left\|R\right\|}\le 2mK_1\max_i{\left\|W_i\right\|}.
\tag{28.2.6}
$$

 Indeed $\sum_i U_i C_i$ is within $1/2$ of $I$, proving uniqueness. Try $R_0=\sum_i U_i W_i$. For each $j$,

$$
C_j R_0-W_j
    =\sum_i(C_j U_i-U_i C_j)W_i
                        +\left(\sum_i U_i C_i-I\right)W_j .
$$

 The error is at most $3mK_1\tau\max_i{\left\|W_i\right\|}$, and the residual tuple still satisfies the compatibility equations. Iteration proves existence and the bound in [(28.2.6)](#equation-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once-2).

If $C_i,W_i$ are analytic on a region and the hypotheses hold pointwise, $R$ is analytic there. Freeze $U_i$ at any point. Nearby use $(\sum U_i C_i)^{-1}\sum U_i W_i$. Also $R$ commutes with each operator commuting with the $C_i,W_i$, by applying uniqueness to the commutator.

<a id="subsection-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a-polynomial"></a>

### (iii) Including an operator error in a polynomial

Fix one nonzero coefficient vector $c^*$ as in [(28.2.2)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-2) and write $p_c(s)=\sum_{k=0}^d c_k s^k$. Let $k$ be the order of $p_{c^*}$ at zero. For $c$ close enough to $c^*$ and $|e|<r$ with $r>0$ small there is a factorization

<a id="equation-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a"></a>

$$
p_c(s)-e=D_{c,e}(s) H_{c,e}(s),\qquad
                 D_{c^*,0}(s)=s^k,\quad H_{c^*,0}(0)\ne0.
\tag{28.2.7}
$$

 The coefficients are holomorphic in $c,e$. Choose a small circle centered at zero enclosing just the $k$ zeros counted with multiplicity. It still encloses $k$ zeros after perturbation. Take $D$ to be the monic product over these zeros, using 1 if $k=0$. Their power sums are given by contour integrals of the logarithmic derivative times powers of $s$, so the assertion follows from Newton's identities and monic division. The top degree of $p_c$ may drop.

**Substitution.** Use the norm-convergent Taylor series in $e$ for an operator $E_0$ of norm at most $r/2$. All coefficients so obtained commute with $E_0$ and with operators commuting with it. The product identity still holds in their commutative algebra. For every contraction $T$ commuting with $E_0$, we can ensure

<a id="equation-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a-2"></a>

$$
\begin{aligned}
       &{\left\|D_{c,E_0}(T)-T^k\right\|}\le\tau,\qquad
              H_{c,E_0}(0)\text{ invertible},\\
       &{\left\|H_{c,E_0}(0)^{-1}\right\|}+
          \sum_{\ell=0}^d{\left\|[s^\ell]H_{c,E_0}(s)\right\|}\le C_{c^*}.
 \end{aligned}
\tag{28.2.8}
$$

 Here $\tau$ is from [§28.2(ii)](#subsection-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once). First shrink the coefficient neighborhood to control the finitely many coefficients at $e=0$. Then take ${\left\|E_0\right\|}$ sufficiently small using the Cauchy bounds for the Taylor series on a fixed smaller circle in $e$. Use a geometric series for the inverse at zero. These choices do not depend on the operator space.

<a id="subsection-algebraic-relations-on-commuting-matrices-a-common-operator-replaces-all-the-quotients"></a>

### (iv) A common operator replaces all the quotients

Fix reference vectors $c_i^*$ for $i<m$, and work where the $c_i(t)$ are in the neighborhoods just obtained. Put $E_i=p_i(t,A_i)-BQ_i$. For small enough $\epsilon$ we may use [(28.2.7)](#equation-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a)–[(28.2.8)](#equation-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a-2) for $c_i(t)$ and $E_i(t)$. Suppress the parameters in writing $D_i^{\rm pol}, H_i^{\rm pol}$ for these polynomials, and set

$$
C_i=D_i^{\rm pol}(A_i),\qquad H_i=H_i^{\rm pol}(A_i)
                     \quad(i<m),\qquad C_m=B .
$$

 All operators in these definitions commute and are analytic. The factorization gives

<a id="equation-algebraic-relations-on-commuting-matrices-a-common-operator-replaces-all-the"></a>

$$
C_i H_i=B Q_i.
\tag{28.2.9}
$$

 Take

$$
W_m=\prod_{j<m}H_j,\qquad
             W_i=Q_i\prod_{\substack{j<m\\j\ne i}}H_j
                                                       \quad(i<m).
$$

 For every $i,j$ the equality $C_j W_i=C_i W_j$ follows from [(28.2.9)](#equation-algebraic-relations-on-commuting-matrices-a-common-operator-replaces-all-the). For two indices below $m$, both expressions have the factor $B Q_i Q_j$ times the remaining $H$'s. [§28.2(ii)](#subsection-algebraic-relations-on-commuting-matrices-solving-all-the-equations-at-once) gives a bounded analytic $R$ satisfying $BR=W_m$, and commuting with the original tuple.

Write $H_i=H_i^{\rm pol}(0)+A_i V_i$ by polynomial division at zero. Subtracting the constant product one factor at a time gives

$$
BR=W_m=H_*+\sum_{i<m} A_i T_i,\qquad
                       H_*=\prod_{i<m} H_i^{\rm pol}(0).
$$

 All $T_i$ are bounded analytic and [(28.2.8)](#equation-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a-2) bounds $H_*^{-1}$. Thus $G_m=R H_*^{-1}$, $G_i=-T_i H_*^{-1}$ give [(28.2.4)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-4) locally, commuting with the row.

The coefficient vectors lie in a fixed compact set. Take a finite cover by these neighborhoods and decrease $\epsilon$ to the minimum of the finitely many positive thresholds. We have obtained uniformly bounded analytic solutions on every inverse image of a member of this cover.

<a id="subsection-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic-column"></a>

### (v) From local choices to an analytic column

We detail why the gluing has a bound independent of $E$. The argument works whenever the local sets are obtained by a fixed finite open cover of the compact range closure of a bounded analytic vector $c(t)$ of fixed finite length. In our application this vector collects all the coefficients in [(28.2.2)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-2).

Use the disk partition lemma in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[§6.5(v)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-interpolation-on-a-finite-joint-level-set) for $c$, after a fixed rescaling. Take the allowed oscillation smaller than a Lebesgue number of the cover. It supplies a smooth locally finite partition $1=\sum_\lambda\omega_\lambda$, with each support in a local set, and a density $\sigma$ satisfying

<a id="equation-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic"></a>

$$
\sum_\lambda|{\partial_{\bar t}}\omega_\lambda|\le \sigma,\quad
      \sigma(t)\le C/(1-|t|),\qquad
             \int_{S(I)}\sigma{\,d} A\le C |I| .
\tag{28.2.10}
$$

 Here $S(I)$ lies above an arc $I$ up to depth $|I|$ in the disk, and $dA$ is ordinary area. The constants use just the cover, the bound and the length of $c$. The lemma uses stopping boxes where a bounded analytic vector changes by a fixed amount. Their packing estimate follows by the disk square integral estimate. The derivative bound is obtained by smoothing the partition on the scale of the boxes.

For this density use the kernel of Jones [[23]](../references.md#ref-jones), Section 9. It has

<a id="equation-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic-2"></a>

$$
{\partial_{\bar t}} K(t,v)=\delta_v,\qquad
            \sup_t\int_{\mathbb D} |K(t,v)|\sigma(v){\,d} A(v)\le C'.
\tag{28.2.11}
$$

 Consequently the integral solves ${\partial_{\bar t}} V=b$ with a uniform bound for any norm-continuous operator function with ${\left\|b(v)\right\|}\le C_0\sigma(v)$. This follows by the norm bound and testing the distribution identity against linear functionals. The integral is strongly measurable, since the input has separable range and the kernel is scalar.

<a id="subsection-algebraic-relations-on-commuting-matrices-a-correction-that-respects-multiplication"></a>

### (vi) A correction that respects multiplication

Let $G^\lambda$ be the local solution associated with a label. Write

$$
a_i=\sum_\lambda\omega_\lambda G_i^\lambda,\qquad
                   b_i={\partial_{\bar t}} a_i .
$$

 These functions are smooth and bounded in norm by $C$ and $C\sigma$, respectively. We have $\sum A_i a_i=I$, $\sum A_i b_i=0$. Every $a_i$ commutes with each $A_j$ at that point.

Apply [(28.2.11)](#equation-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic-2) to obtain skew-symmetric entries $V_{ij}$ with uniform bounds satisfying

$$
{\partial_{\bar t}} V_{ij}=a_i b_j-a_j b_i.
$$

 Products here are in the displayed order. Set

$$
G_j=a_j-\sum_i A_i V_{ij}.
$$

 Then $\sum_j A_j G_j=I$ by commutation of the $A_i$'s and skew symmetry. Also

$$
{\partial_{\bar t}} G_j=b_j-\left(\sum_i A_i a_i\right)b_j
                                  +a_j\sum_i A_i b_i=0 .
$$

 Thus the entries have bounded holomorphic representatives. One can convolve on compact subdisks and use the disk mean formula for the convolutions to pass from the distribution identity to a norm-holomorphic function. This proves [Theorem 28.2.1](#theorem-a-polynomial-modulo-the-last-entry). $\square$

**Why commutation was used only locally.** The bounded solution of the scalar differential equation in [(28.2.11)](#equation-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic-2) integrates values at different parameters. It need not commute with the row at the evaluation point. Both calculations here put the new operators $V_{ij}$ on the right throughout. In particular no commutativity across parameters, or across the different local columns, was used.

The proof also gives the same result with a collection of local coefficient choices on a fixed finite cover in the space of scalar parameters, provided the local solutions come with the indicated commutation. We use precisely that observation below.

<a id="subsection-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries"></a>

### (vii) A relation in both entries

Let $A,B$ be analytic contractions satisfying [(28.2.1)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry) for $m=2$. Write

<a id="equation-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries"></a>

$$
P_t(x,y)=\sum_{a+b\le d}c_{ab}(t)x^a y^b,\qquad
         L^{-1}\le |c(t)|\le L
\tag{28.2.12}
$$

 with $c$ holomorphic on the disk.

<a id="theorem-a-relation-in-both-entries"></a>

#### Theorem 28.2.2.

 If ${\left\|P_t(A(t),B(t))\right\|_{\infty}}\le\epsilon(d,K,L)$ for a sufficiently small positive threshold, then there is a bounded analytic solution of $AG_1+BG_2=I$ of norm at most $C(d,K,L)$.

**Proof.** At a reference coefficient vector choose $\alpha$ of modulus one so that $P(s,\alpha s)$ is not the zero polynomial. Such a choice exists since the homogeneous terms on the line give ordinary polynomials in $\alpha$. In a neighborhood of this vector the restricted coefficient vector is bounded away from zero. Use the new tuple

$$
A,\quad B'=(B-\alpha A)/2 .
$$

 It still consists of commuting contractions. If [(28.2.1)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry) used $D_1,D_2$, use $D_1+\alpha D_2, 2D_2$ for the new row. Now

$$
P_t(A,B)=P_t(A,\alpha A)-B'Q(t)
$$

 for an operator polynomial $Q$ in $A,B$ with bounded holomorphic coefficients. This follows by subtracting powers of $B$ and $\alpha A$. The proof in [§28.2(iii)](#subsection-algebraic-relations-on-commuting-matrices-including-an-operator-error-in-a-polynomial)–[§28.2(iv)](#subsection-algebraic-relations-on-commuting-matrices-a-common-operator-replaces-all-the-quotients) gives a bounded analytic local column for $A,B'$, commuting with the row. Substitution of $B'$ gives the same conclusion for $A,B$. A finite cover of the coefficient range and [§28.2(v)](#subsection-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic-column)–[§28.2(vi)](#subsection-algebraic-relations-on-commuting-matrices-a-correction-that-respects-multiplication) complete the proof. $\square$

For a *fixed* scalar polynomial $P\ne0$ one may work on any open subset of the disk where the error is small. A single reference vector suffices, so there is a local analytic column commuting with $A,B$ on the entire subset.

<a id="subsection-algebraic-relations-on-commuting-matrices-an-algebraic-product"></a>

### (viii) An algebraic product

Suppose $A(t),B(t)$ are finite matrices as in [§28.2(vii)](#subsection-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries) and at each $t$ the minimal polynomial of

$$
T(t)=A(t)B(t)
$$

 has degree at most $d$. Then the uniform analytic conclusion of [Theorem 28.2.2](#theorem-a-relation-in-both-entries) holds with a bound depending only on $K,d$.

**Proof.** Let $q$ be the maximum of these degrees. Where the columns obtained by listing the entries of $I,T,\ldots,T^{q-1}$ are linearly independent, there is a unique relation

<a id="equation-algebraic-relations-on-commuting-matrices-an-algebraic-product"></a>

$$
T^q+\sum_{j=0}^{q-1} a_j(t)T^j=0 .
\tag{28.2.13}
$$

 This set is nonempty, and its complement is discrete by using any one minor nonzero at some point. Solving by nonvanishing minors gives holomorphic coefficients on the set. The polynomial in [(28.2.13)](#equation-algebraic-relations-on-commuting-matrices-an-algebraic-product) is the monic minimal polynomial there. Its roots are eigenvalues of $T$ and therefore have modulus at most one. Hence $|a_j|\le\binom qj$ and all the singularities are removable. Equation [(28.2.13)](#equation-algebraic-relations-on-commuting-matrices-an-algebraic-product) holds throughout by continuity. Apply [(28.2.12)](#equation-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries) with $P_t(x,y)=(xy)^q+\sum a_j(t)(xy)^j$. The top coefficient 1 gives the lower bound in [(28.2.12)](#equation-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries). $\square$

This also works for any fixed scalar polynomial of $A,B$ in place of $T$, provided it is nonconstant as a polynomial. In that case scale it by its coefficient sum to bound its operator norm. In the relation obtained by substitution a top homogeneous term stays nonzero, independently of the lower coefficients in [(28.2.13)](#equation-algebraic-relations-on-commuting-matrices-an-algebraic-product). The bound may depend on that polynomial.

**Distinction.** The degree in this consequence counts repeated roots in the minimal polynomial. Bounding just the number of distinct eigenvalues would not justify [(28.2.13)](#equation-algebraic-relations-on-commuting-matrices-an-algebraic-product) with this $d$. The sizes of the matrices themselves were unrestricted.

<a id="subsection-algebraic-relations-on-commuting-matrices-two-powers-with-arbitrary-positive-exponents"></a>

### (ix) Two powers with arbitrary positive exponents

Suppose $X(t),Y(t)$ are analytic contractions on $E$ with $XY=YX=tI$. Let $N,M\ge1$ be integers. Assume [(28.2.1)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry) for the row

$$
A=X^N,\qquad B=Y^M .
$$

<a id="theorem-two-powers-with-arbitrary-positive-exponents"></a>

#### Theorem 28.2.3.

 There are analytic solutions $A G_1+B G_2=I$ with norms bounded by a constant depending only on $K$. In particular this constant is independent of $N/M$.

**Proof.** Interchanging the two entries if needed, suppose $N\ge M$. Put $\theta(t)=t^M$. The two identities used are

<a id="equation-algebraic-relations-on-commuting-matrices-two-powers-with-arbitrary-positive-exponents"></a>

$$
AB=\theta X^{N-M},\qquad B X^M=\theta I .
\tag{28.2.14}
$$

 Take the polynomial relation $P(x,y)=xy$ in the sense of coefficients independent of $t$. On $\{|\theta|<a\}$ the error has norm at most $a$. Choose $0<a<1$ small in terms of $K$. The last assertion in [§28.2(vii)](#subsection-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries) gives analytic solutions of uniform norm there commuting with the row.

On $\{|\theta|>a/2\}$ use $G_1=0,\ G_2=X^M/\theta$, bounded by $2/a$, again commuting. Glue by [§28.2(v)](#subsection-algebraic-relations-on-commuting-matrices-from-local-choices-to-an-analytic-column)–[§28.2(vi)](#subsection-algebraic-relations-on-commuting-matrices-a-correction-that-respects-multiplication) with the scalar parameter $\theta$ of norm one. This proves the assertion. $\square$

**More generally.** Let $\theta$ be any scalar analytic function of norm at most one with $\theta I=A U+B V$, where $U,V$ are bounded analytic and commute with the row at each point. On $\{|\theta|<a\}$ it suffices to verify the error bound in [Theorem 28.2.2](#theorem-a-relation-in-both-entries), with parameters satisfying [(28.2.12)](#equation-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries) on the full disk. Cover the compact parameter range of $(\theta,c)$ by patches inside $|\theta|<a$ as in [§28.2(vii)](#subsection-algebraic-relations-on-commuting-matrices-a-relation-in-both-entries) and the patch $|\theta|>a/2$. Use $(U,V)/\theta$ on the latter. The gluing gives the uniform conclusion, now allowing dependence also on $a,{\left\|U\right\|_{\infty}},{\left\|V\right\|_{\infty}}$.

<a id="subsection-algebraic-relations-on-commuting-matrices-what-a-failure-must-avoid"></a>

### (x) What a failure must avoid

For a polynomial row $F=(f,g)$ with $\delta\le |F|\le1$ on the bidisk, use the pairs

$$
X(t)=V(I-P+tP),\qquad Y(t)=(P+t(I-P))V^*
$$

 of [§29.10(xii)](commuting-matrices.md#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils). Here $V$ is unitary and $P$ is an orthogonal projection, in arbitrary finite dimension. These pencils have $XY=YX=tI$. For $A=f(X,Y), B=g(X,Y)$ the entries are contractions. The annulus calculation there gives [(28.2.1)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry) with $K=K(\delta)$. A uniform bound for analytic solutions of [(28.2.4)](#equation-algebraic-relations-on-commuting-matrices-a-polynomial-modulo-the-last-entry-4) would imply the $H^2$ estimate of that section by multiplying by the given right side. That estimate for all these rows would solve the two-generator bidisk problem.

Consequently if the two-generator estimate fails, there are polynomial rows with fixed $\delta$ and choices of the matrices for which the best $H^2$ bounds tend to infinity. In particular for every fixed $d,L$ the following must hold for all sufficiently late terms, with $\epsilon=\epsilon(d,K,L)>0$:

<a id="equation-algebraic-relations-on-commuting-matrices-what-a-failure-must-avoid"></a>

$$
\boxed{\displaystyle\quad
    \inf_{\text{\rm(28.2.12)}}\ \sup_{\{t:\,|\det A(t)|<1/2\}}
                        {\left\|P_t(A(t),B(t))\right\|} \ \ge\ \epsilon .\quad}
\tag{28.2.15}
$$

 Indeed $\theta=\det A$ has the lift $U=\operatorname{adj} A$, $V=0$ in the observation in [§28.2(ix)](#subsection-algebraic-relations-on-commuting-matrices-two-powers-with-arbitrary-positive-exponents). The adjugate commutes with both entries by Cayley–Hamilton and has norm at most one by the singular value decomposition. Use the same argument with $\det B$. Also both the matrix sizes and the maximum minimal polynomial degrees of the products must tend to infinity by [§28.2(viii)](#subsection-algebraic-relations-on-commuting-matrices-an-algebraic-product).

The parameter-dependent polynomials in [(28.2.15)](#equation-algebraic-relations-on-commuting-matrices-what-a-failure-must-avoid) may be chosen afresh at each term of the sequence. No relation of bounded degree with the required error is known here for arbitrary bidisk rows. In particular [Theorem 28.2.3](#theorem-two-powers-with-arbitrary-positive-exponents) does not give such a relation for arbitrary polynomials in the two pencils.

<a id="section-polynomial-nilpotent-tests"></a>

## 28.3. Polynomial nilpotent tests

Polynomial similarities of a finite nilpotent shift can be required to have a unitary equivalence on the circle. The test retains a variable dimension. A uniform bound for similarities of bounded order would control only part of the model.

For a bounded holomorphic row $F=(f_1,\ldots,f_m)$ on ${\mathbb D^2}$, let ${\mathfrak M}(F)$ be the least uniform Euclidean norm of a holomorphic solution to $FG=1$. Use $+\infty$ if there is none. For an analytic matrix $X(t)$ similar to a nilpotent shift define

$$
B_X(t)=\big(f_1(t,X(t)),\ldots,f_m(t,X(t))\big),\qquad
 d_X(F)=\inf_{B_XY=I}\sup_{t\in{\mathbb D}}\left\|Y(t)\right\|_{{\mathrm{op}}},
$$

 using analytic block columns $Y$. The entries of $Y$ are free to be noncommuting. All substitutions in the second variable are finite Taylor sums.

<a id="theorem-polynomial-nilpotent-tests"></a>

#### Theorem 28.3.1.

 Write $J_n$ for the nilpotent forward shift of order $n$. Use all polynomial matrices of the form

$$
X=A J_n A^{-1},\qquad
   A,\ A^{-1}\ \text{polynomial},\qquad
   X(\zeta)\ \text{unitarily equivalent to }J_n\quad(\zeta\in{\mathbb T}).
$$

 Then

<a id="equation-polynomial-nilpotent-tests"></a>

$$
\boxed{\qquad{\mathfrak M}(F)=\sup_X d_X(F).\qquad}
\tag{28.3.1}
$$

 For each fixed $t$, the row $B_X(t)$ admits a commuting right inverse of uniformly bounded norm under the usual pointwise lower bound on $F$. The missing step is a uniform analytic choice.

[Theorem 28.3.2](#theorem-one-subspace-for-the-variation) uses two copies of $J_n$. This change permits strong restrictions on how $X(t)$ can vary and gives a concrete construction from a single scalar polynomial.

<a id="subsection-polynomial-nilpotent-tests-one-subspace-for-the-variation"></a>

### (i) One subspace for the variation

Let $\omega(n)\ge1$ tend to infinity at any prescribed rate. Put $S=J_n\oplus J_n$. Test only matrices $X$ satisfying the following conditions.

- $X=A S A^{-1}$ with $A,A^{-1}$ polynomial of degree at most $k\le\omega(n)$, and $X(1)=S$.

- $X=\Theta^* S\Theta$ on ${\mathbb T}$ for an inner matrix polynomial $\Theta$ of degree at most $k$. In particular every power of $X$ has degree at most $k$.

- There is an orthogonal projection $P$ of rank at most $\omega(n)$, independent of $t$, such that for all $t$

  <a id="equation-polynomial-nilpotent-tests-one-subspace-for-the-variation"></a>

  $$
  \begin{aligned}
   X(t)-S&=P(X(t)-S)P,\\
   (I-P)\big(X(t)^j-S^j\big)(I-P)&=0\qquad(j\ge0).
   \end{aligned}
  \tag{28.3.2}
  $$

- One can also require ${\left\|A\right\|_{\infty}}+{\left\|A^{-1}\right\|_{\infty}}\le\omega(n)$.

<a id="theorem-one-subspace-for-the-variation"></a>

#### Theorem 28.3.2.

 Even on this class, with $d_X(F)$ computed in size $2n$,

<a id="equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-2"></a>

$$
\boxed{\qquad {\mathfrak M}(F)=
                   \limsup_{n\to\infty}\sup_X d_X(F).\qquad}
\tag{28.3.3}
$$

 In fact the limit exists. The exact tests used in the proof come from the single congruence

<a id="equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-3"></a>

$$
v\equiv c(t,w)u\pmod{t^k}
\tag{28.3.4}
$$

 on pairs of Hardy functions, with $c$ a scalar polynomial and $w$ truncated modulo $w^n$.

The projection controls differences of all scalar functional calculi of $X(t),S$ in the second line of [(28.3.2)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation). Neither the rank of the projection nor $k$ is required to stay bounded as the family of weights changes.

<a id="subsection-polynomial-nilpotent-tests-uniform-bounds-without-analytic-dependence"></a>

### (ii) Uniform bounds without analytic dependence

All matrix functions $X$ above are contractions in the disk, by the boundary condition and the maximum principle. They are nilpotent, even if their norm is one. The matrix $H^\infty$ calculus in one disk at a nilpotent contraction $T$ of order at most $n$ is contractive at every matrix size. Indeed

$$
x\longmapsto\big((I-TT^*)^{1/2}T^{*j}x\big)_{0\le j<n}
$$

 is an isometry by telescoping. It intertwines $T^*$ with the backward shift, and the forward shift is a compression of the Hardy shift. Applying this to operator-valued Taylor polynomials and then dilations proves the claim.

If $FG=1$ on ${\mathbb D^2}$, evaluation at $(t,X(t))$ therefore produces an analytic right inverse of norm at most ${\left\|G\right\|_{\infty}}$. Thus $d_X(F)\le{\mathfrak M}(F)$. Conversely suppose only that $0<\delta\le |F|\le1$. For each fixed $t$, solve the scalar disk problem in $w$ for $F(t,w)$ by the disk corona theorem, then substitute $X(t)$. This yields commuting right inverses, uniformly bounded by a constant depending only on $m,\delta$. This procedure makes no assertion of analyticity in $t$.

<a id="criterion-a-lower-bound-criterion"></a>

#### Criterion 28.3.3. A lower bound criterion

 For bounded holomorphic matrix data $B_X$ on the disk, $d_X(F)$ also equals the Hardy space division cost

$$
\sup_{\left\|h\right\|_2=1}\inf_{B_X u=h}\left\|u\right\|_2
$$

 in the corresponding vector-valued Hardy spaces. This follows from the disk Toeplitz corona theorem. For clarity, the proofs of [(28.3.1)](#equation-polynomial-nilpotent-tests) and [(28.3.3)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-2) only need that a bounded analytic right inverse supplies Hardy space division. [§28.3(x)](#subsection-polynomial-nilpotent-tests-converting-hardy-division-to-a-multiplier) gives a direct proof of the converse as well.

<a id="subsection-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered"></a>

### (iii) The lower bound to be recovered

Write $m_2$ for normalized Haar measure on ${\mathbb T^2}$. For a strictly positive continuous weight $W$ define

$$
\mathfrak b_W(F)=\inf_{\substack{F u=1\\ u\in H^2({\mathbb D^2})^m}}
             \left(\frac{\int W|u|^2{\,d} m_2}
                         {\int W{\,d} m_2}\right)^{1/2}.
$$

 For every bounded holomorphic row,

<a id="equation-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered"></a>

$$
{\mathfrak M}(F)=\sup_W\mathfrak b_W(F).
\tag{28.3.5}
$$

 Here is a proof. Normalize the weights to have integral one. If the right side is strictly below $L$, then for any finite list of such weights, including 1, there is one solution with all its weighted squared norms less than $L^2$. Otherwise the upward closed convex set of attainable upper bounds for the squared norms is disjoint from the open box of coordinates below $L^2$. A separating functional has nonnegative coefficients. Normalizing their sum to one contradicts the assumption for a convex combination.

The corresponding closed constraints have the finite intersection property in a weakly compact Hardy ball. A common solution has modulus at most $L$ almost everywhere by testing against continuous densities. The same bound holds on the bidisk. This proves [(28.3.5)](#equation-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered) since a bounded solution also works for every weight.

Uniform relative approximation of weights suffices in [(28.3.5)](#equation-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered). In particular one can use weights $1+|c|^2$ for scalar analytic polynomials $c$. Indeed rescale $W$ so $W>1$, uniformly approximate $\sqrt{W-1}$ by a trigonometric polynomial, and multiply that polynomial by a monomial to put all its frequencies in the positive quadrant. This preserves its modulus on the torus.

<a id="subsection-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-factor"></a>

### (iv) One mixed polynomial and its matrix factor

The logarithm of an arbitrary $W$ gives a second class of weights sufficient in [(28.3.5)](#equation-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered). Approximate $\tfrac12\log W$ by ${\operatorname{Re}}(g(t,w)+q(\bar t,w))$, with analytic polynomials $g,q$ and only strictly positive powers of each variable in $q$. This follows by grouping the Fourier terms in a real trigonometric polynomial. Approximate $\exp q$ by a polynomial $C$ in $q$, with $C(s,0)=1$ and no zeros on ${\overline{\mathbb D}^{\,2}}$. With $a=\exp g$ the desired weights are

<a id="equation-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix"></a>

$$
|a(t,w) C(\bar t,w)|^2 .
\tag{28.3.6}
$$

 For a fixed weight of this form let $D(\zeta)=C(\bar\zeta,J_n)$. It is an invertible triangular matrix of determinant one. The norms of $D,D^{-1}$ are bounded independently of $n$, by the scalar bounds for $C,1/C$ and the shift calculus.

There is a polynomial $A$ with polynomial inverse and

<a id="equation-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-2"></a>

$$
A^* A=D^*D\qquad\text{on }{\mathbb T} .
\tag{28.3.7}
$$

 Indeed factor the positive matrix weight on the right as in [§28.3(v)](#subsection-polynomial-nilpotent-tests-a-factor-and-its-bounded-analytic-inverse). The resulting $A,A^{-1}$ are bounded analytic. Since $A=(A^{-1})^* D^*D$ on the boundary, the degree of $A$ is at most the Laurent degree of $D^*D$. The determinant has modulus one on the circle and bounded analytic reciprocal, so it is constant. The adjugate formula gives a polynomial inverse.

Now $U=A D^{-1}$ is unitary on ${\mathbb T}$, and $D$ commutes with $J_n$. Consequently the polynomial $X=A J_n A^{-1}$ equals $U J_n U^*$ on ${\mathbb T}$, as required.

<a id="subsection-polynomial-nilpotent-tests-a-factor-and-its-bounded-analytic-inverse"></a>

### (v) A factor and its bounded analytic inverse

Here are details of the factorization used in [(28.3.7)](#equation-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-2), avoiding any choice of polynomial matrix factor convention. Given $0<\lambda I\le W_0\le\Lambda I$ on the circle, minimize $\int u^*W_0 u$ over analytic Hardy columns with a prescribed constant coefficient. A unique minimizer exists by orthogonal projection. Put the minimizers for the standard basis in a matrix $J$, so $J(0)=I$.

The variational equation says $W_0 J$ has no strictly positive Fourier indices. Then $J^*W_0J$ is coanalytic in $L^1$ by the same property of $J^*$. It is self-adjoint and hence a constant $D_0$. The lower bound for $W_0$ and the prescribed means imply $D_0\ge\lambda I$. Thus $V=J D_0^{-1/2}$ satisfies

$$
V^* W_0 V=I,\qquad
            V^{-1}=V^*W_0\quad\text{almost everywhere}.
$$

 The first equality gives boundedness of $V$, and the second gives boundedness of the boundary inverse. Moreover $V^* W_0$ has no negative frequencies by the variational equation. Both matrices are therefore bounded analytic and their products are the identity by the boundary equalities. Taking $A=V^{-1}$ proves the assertion.

**Uniformity.** In the application to [(28.3.7)](#equation-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-2), the norms of $A,A^{-1}$ are bounded by those of $D,D^{-1}$ respectively, by their boundary singular values. This control is independent of the size $n$ for each fixed weight. Dependence on the weight will disappear after taking the limit for that weight.

<a id="subsection-polynomial-nilpotent-tests-passing-through-a-taylor-truncation"></a>

### (vi) Passing through a Taylor truncation

Identify $\mathbb C^n$ with the polynomials of degree $<n$ in $w$, and let $P_n$ keep precisely these coefficients in an analytic function of $w$. For the matrices of [§28.3(iv)](#subsection-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-factor), suppose $d_X(F)<L$ along a sequence $n\to\infty$. Apply analytic division to the target

$$
A(t)a(t,J_n)e_0.
$$

 Multiplying the resulting solution by $A^{-1}$ on each block gives columns $u_n(t,w)$ of degree $<n$ in $w$. They satisfy

<a id="equation-polynomial-nilpotent-tests-passing-through-a-taylor-truncation"></a>

$$
P_n(F u_n)=P_n a,\qquad
  \left\|P_n(C u_n)\right\|_2 \le L\left\|P_n(C a)\right\|_2 .
\tag{28.3.8}
$$

 Here $C=C(\bar t,w)$ on the boundary. Indeed $A$ transports the equation by similarity and [(28.3.7)](#equation-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-2) identifies the norm of $A$ on each column with the norm after applying the truncated multiplication by $C$.

Uniform boundedness of $D^{-1}$ gives a bounded sequence in ordinary bidisk Hardy space. Its weak limit along a subsequence satisfies $Fu=a$. The functions $P_n(Cu_n)$ converge weakly along that subsequence to $Cu$ in $L^2({\mathbb T^2})$. This follows by testing first against finitely many $w$ coefficients. Thus

$$
\left\|Cu\right\|_2\le L\left\|Ca\right\|_2 .
$$

 Divide by $a$, which has a bounded analytic inverse. This gives $\mathfrak b_{|a C|^2}(F)\le L$. Applying [(28.3.5)](#equation-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered) and the approximation in [§28.3(iv)](#subsection-polynomial-nilpotent-tests-one-mixed-polynomial-and-its-matrix-factor) proves [(28.3.1)](#equation-polynomial-nilpotent-tests) with the upper bound already shown in [§28.3(ii)](#subsection-polynomial-nilpotent-tests-uniform-bounds-without-analytic-dependence). $\square$

In particular arbitrarily large orders are enough. Every fixed weight supplies its own sequence of matrices, and a uniform estimate on that sequence suffices for that weight.

<a id="subsection-polynomial-nilpotent-tests-an-inner-polynomial-from-a-scalar-congruence"></a>

### (vii) An inner polynomial from a scalar congruence

Write $J=J_n,\ S=J\oplus J$. Take a scalar analytic polynomial $c(t,w)$ and an integer $k\ge1$ with $k\ge\deg_t c$. Define

$$
C(t)=c(t,J),\qquad
   D(t)=\begin{pmatrix}I&0\\ C(t)&t^k I\end{pmatrix},\qquad
   M=D H^2({\mathbb D};\mathbb C^{2n}).
$$

 This is the space in [(28.3.4)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-3). It contains the entire subspace $t^k H^2({\mathbb D};\mathbb C^{2n})$, and is closed. It is invariant under $t$ and $S$ since $D$ commutes with both.

There is a $2n$-square inner matrix polynomial $\Theta$ of degree at most $k$ generating $M$ isometrically. Indeed choose an orthonormal basis of $M\ominus tM$. All basis elements have degree at most $k$. Their shifts are mutually orthogonal and span $M$ by iteration, since $\bigcap_j t^j M=0$. The matrix with these columns is isometric pointwise on the circle by taking the Fourier coefficients of its Gram matrix. Its range there contains the values of $t^k I$ almost everywhere because those columns are in $M$. Hence it is square and unitary on the entire circle.

Write $D=\Theta A$. Both $A,A^{-1}$ are analytic polynomials of degree at most $k$. For $A$, use $\Theta^*D$ on the boundary and the fact that the columns of $D$ lie in $M$. For the inverse, the columns of $\Theta$ lie in $M$, and on ${\mathbb T}$ one has

$$
A^{-1}=D^{-1}\Theta,\qquad
            D^{-1}=\begin{pmatrix}I&0\\ -t^{-k}C&t^{-k}I\end{pmatrix}.
$$

 This bounds the positive Fourier degrees since $D^{-1}$ has only nonpositive frequencies. The norms of $A,A^{-1}$ are at most $1+{\left\|c\right\|_{\infty}}$ each, by the two block formulas.

<a id="subsection-polynomial-nilpotent-tests-only-two-ends-of-the-shift-enter"></a>

### (viii) Only two ends of the shift enter

Choose the basis so $\Theta(1)=I$. Then

$$
X=A S A^{-1}=\Theta^* S\Theta\quad\text{on }{\mathbb T} ,
        \qquad X(1)=S .
$$

 The boundary formula also applies to every power, proving the degree bound. To obtain [(28.3.2)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation), let $d=\deg_w c$, with $d=0$ for constant or zero dependence. For $j\ge1$,

<a id="equation-polynomial-nilpotent-tests-only-two-ends-of-the-shift"></a>

$$
X^j-A^{-*}S^j A^*
      = A^{-*}[D^*D,S^j]A^{-1}
      = A^{-*}[D^*,S^j]\Theta .
\tag{28.3.9}
$$

 Here $A^{-*}=(A^{-1})^*$, the commutator means $[L,M]=LM-ML$, and the identity uses $D^*D=A^*A$. The subtracted term on the left is coanalytic on ${\mathbb T}$.

Only the upper right block of $[D^*,S^j]$ can be nonzero. Its summands are scalar multiples of $[J^{*\ell},J^j]$, $1\le\ell\le d$. This matrix is zero except in the first $d$ columns or the last $d$ rows. Indeed on a basis vector $e_a$ with $a\ge d$, the terms cancel unless the forward shift overflows and the final index after both shifts lies in the last $d$ positions. For $j=1$ both its rows and its columns are confined to the union of the first and last $d$ positions.

Let $E_1,E_2$ be those two ends together in the first and second blocks respectively. Use all coefficient matrices of $A^{-1}$ and $\Theta$ to define

$$
\mathcal E=\sum_{r=0}^k
                \big((A^{-1})_r^* E_1+\Theta_r^* E_2\big).
$$

 Its dimension is at most $4d(k+1)$.

<a id="subsection-polynomial-nilpotent-tests-letting-the-two-truncations-grow"></a>

### (ix) Letting the two truncations grow

Take $P$ to be projection onto $\mathcal E$. By [(28.3.9)](#equation-polynomial-nilpotent-tests-only-two-ends-of-the-shift) every strictly positive Fourier coefficient of $X^j$ vanishes after compression on both sides to $\mathcal E^\perp$. For $j=1$ it is supported on $\mathcal E$ on each side separately. The same is true for $X(t)^j-X(1)^j$, proving [(28.3.2)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation).

Multiplication by $\Theta$ identifies the disk vector Hardy space with $M$. It intertwines $X$ with $S$ and hence $B_X$ with the restriction of $F(t,S)$. This also holds for general bounded analytic data, by the finite Taylor sums in $w$. Thus if $d_X(F)<L$ we can solve on $M$ with bound $L$.

Fix $c$, let $k,n\to\infty$, and use the target $(1,P_n c)\in M$. Write the two solution components as columns of functions $u,v$ of degree $<n$ in $w$. They satisfy

<a id="equation-polynomial-nilpotent-tests-letting-the-two-truncations-grow"></a>

$$
\begin{gathered}
      P_n(Fu)=1,\qquad v=P_n(cu)\bmod t^k,\\
      \left\|u\right\|_2^2+\left\|v\right\|_2^2\le L^2(1+\left\|P_n c\right\|_2^2).
 \end{gathered}
\tag{28.3.10}
$$

 A weak limit $u_0,v_0$ therefore satisfies $Fu_0=1$ and $v_0=cu_0$, by testing individual coefficients. Thus $\mathfrak b_{1+|c|^2}(F)\le L$.

For this fixed $c$, choose $k=k(n)\uparrow\infty$ slowly enough that $4d(k+1), k\le\omega(n)$ eventually. The norm condition on $A,A^{-1}$ holds eventually too. The argument works on every subsequence with the bound $L$. Consequently the liminf of the size-wise suprema is at least $\mathfrak b_{1+|c|^2}(F)$ for every $c$. [§28.3(iii)](#subsection-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered) proves [(28.3.3)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-2). $\square$

<a id="subsection-polynomial-nilpotent-tests-converting-hardy-division-to-a-multiplier"></a>

### (x) Converting Hardy division to a multiplier

Here is the elementary kernel proof of the assertion in [§28.3(ii)](#subsection-polynomial-nilpotent-tests-uniform-bounds-without-analytic-dependence). Write $B=B_X$ and let $T_B$ be multiplication by $B$. Hardy division with bound $L>0$ implies $T_B T_B^*\ge L^{-2} I$ by duality. Set $\lambda=1/L$. Testing on finite sums of disk reproducing kernels shows that

<a id="equation-polynomial-nilpotent-tests-converting-hardy-division-to-a-multiplier"></a>

$$
\frac{B(s)B(t)^*-\lambda^2 I}{1-s\bar t}
                          =Q(s)Q(t)^*
\tag{28.3.11}
$$

 for maps from some Hilbert space. Indeed any positive kernel has this factorization by taking the completion of its formal kernel vectors after factoring out the null space.

Rearrange [(28.3.11)](#equation-polynomial-nilpotent-tests-converting-hardy-division-to-a-multiplier) as equality of the two Gram matrices for the following assignment, where $x$ runs through the output space of $B(t)$.

$$
\binom{B(t)^*x}{\bar t Q(t)^*x}
                 \ \longmapsto\ \binom{\lambda x}{Q(t)^*x}.
$$

 It extends by zero off the closed span of the displayed inputs to a contraction $\left(\begin{smallmatrix}a&b\\ c&d\end{smallmatrix}\right)$. Eliminating the second output and taking adjoints gives

$$
B(t)Z(t)=\lambda I,\qquad
       Z(t)=a^*+t c^*(I-t d^*)^{-1} b^* .
$$

 To see that $Z$ is contractive, let $y=(I-t d^*)^{-1}b^*x$. The adjoint block contraction takes $(x,ty)$ to $(Z(t)x,y)$. Comparing squared norms gives the assertion. Now $Z/\lambda$ is the required analytic right inverse. The other implication follows by multiplication. $\square$

This disk argument has no dimension dependence. The cost to be estimated in [Theorem 28.3.2](#theorem-one-subspace-for-the-variation) is already present in [(28.3.10)](#equation-polynomial-nilpotent-tests-letting-the-two-truncations-grow).

<a id="subsection-polynomial-nilpotent-tests-what-one-fixed-order-costs"></a>

### (xi) What one fixed order costs

Suppose $\delta\le |F|\le1$. For the concrete matrices of [§28.3(vii)](#subsection-polynomial-nilpotent-tests-an-inner-polynomial-from-a-scalar-congruence) one always has

<a id="equation-polynomial-nilpotent-tests-what-one-fixed-order-costs"></a>

$$
d_X(F)\le (1+K)\,{\mathfrak M}\big((t^k,F)\big),
                   \qquad K=K_{H^2({\mathbb D^2})}(F),
\tag{28.3.12}
$$

 where $K$ denotes ordinary bidisk Hardy division. To see this, take a scalar bounded analytic solution $t^k a+F b=1$. For $x\in M$, evaluated multiplication by $b(t,S)$ gives a candidate in $M^m$ with remaining right side $t^k a(t,S)x$. Solve for $a(t,S)x$ in the whole ambient Hardy space with bound $K$, then multiply the answer by $t^k$ to put it in $M^m$.

Here ordinary division on each truncated $w$ block follows by lifting to the bidisk with the same norm, solving there, then truncating. Bounded analytic multipliers evaluated at $S$ preserve $M$ by the defining congruence and have the usual norm bound. This proves [(28.3.12)](#equation-polynomial-nilpotent-tests-what-one-fixed-order-costs) by [§28.3(x)](#subsection-polynomial-nilpotent-tests-converting-hardy-division-to-a-multiplier).

By Trent's bidisk $H^2$ corona theorem [[47]](../references.md#ref-trent-hardy), $K$ is bounded in terms of $\delta$. The estimate for a finite Blaschke product in [Theorem 33.1.2](size-and-rank-in-finite-tests.md#theorem-a-generator-of-arbitrary-finite-degree), therefore gives

<a id="equation-polynomial-nilpotent-tests-what-one-fixed-order-costs-2"></a>

$$
d_X(F)\le C(1+\log(1+k))^\alpha,\qquad
                          0<\alpha<1 ,
\tag{28.3.13}
$$

 with parameters depending only on $m,\delta$. This bound is independent of $n$, the coefficients of $c$, its degree in $w$, and the condition number of the similarity $A$. It concerns the matrices produced by [(28.3.4)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-3). A bound independent of $k$ on these matrices would give the full theorem.

<a id="subsection-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate"></a>

### (xii) An equivalent bilinear estimate

For a pair $F=(f,g)$ satisfying $\delta\le|F|\le1$, write $H=H^2({\mathbb D^2})$. There is another way to express the obstruction in [(28.3.10)](#equation-polynomial-nilpotent-tests-letting-the-two-truncations-grow), without matrix polynomials. Let $\mathcal B(F)$ be the smallest constant such that for any $a,b\in H^2({\mathbb D^2};\mathbb C^2)$ one can write

<a id="equation-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate"></a>

$$
\begin{aligned}
        \det(a,b)&=(Fa)u+(Fb)v,\qquad u,v\in H,\\
        \left\|u\right\|_2&\le\mathcal B(F)\left\|b\right\|_2,\qquad
        \left\|v\right\|_2\le\mathcal B(F)\left\|a\right\|_2 .
 \end{aligned}
\tag{28.3.14}
$$

 The equality holds in $H^1$. Then

<a id="equation-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate-2"></a>

$$
\boxed{\quad \mathcal B(F)\le{\mathfrak M}(F)
                 \le K(1+\mathcal B(F)).\quad}
\tag{28.3.15}
$$

 Indeed a bounded solution $Z$ gives $u=\det(Z,b)$ and $v=\det(a,Z)$ by the two-dimensional determinant identity.

Conversely, for any scalar polynomial $c$, solve $Fa=1$ and $Fb=c$ in $H$ with bounds $K$ and $K\left\|c\right\|_2$. Set $G=(-g,f)^{\mathsf T}$, so $b-ca=G\det(a,b)$. Write $\det(a,b)=u+cv$ as in [(28.3.14)](#equation-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate). Put

$$
Y=a+Gv,\qquad cY=b-Gu .
$$

 These two columns satisfy $FY=1$ and

$$
\left\|Y\right\|_2^2+\left\|cY\right\|_2^2
             \le K^2(1+\mathcal B(F))^2(1+\left\|c\right\|_2^2).
$$

 Apply [(28.3.5)](#equation-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered) with the weights of [§28.3(iii)](#subsection-polynomial-nilpotent-tests-the-lower-bound-to-be-recovered). This proves [(28.3.15)](#equation-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate-2). Only pairs of right sides $1,c$ are needed in this direction. $\square$

<a id="subsection-polynomial-nilpotent-tests-the-part-of-a-hankel-form-seen-by-two-columns"></a>

### (xiii) The part of a Hankel form seen by two columns

Let $\ell$ be any linear combination of finitely many Taylor coefficient functionals in the two variables, and let $H_\ell x\in H^*$ denote the functional $y\mapsto\ell(xy)$. Then [(28.3.14)](#equation-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate) is equivalent, with the same constant $B$, to

<a id="equation-polynomial-nilpotent-tests-the-part-of-a-hankel-form"></a>

$$
\boxed{\quad
   |\ell(\det(a,b))|
       \le B\big(\left\|b\right\|_2{\left\|H_\ell(Fa)\right\|}+
                       \left\|a\right\|_2{\left\|H_\ell(Fb)\right\|}\big).\quad}
\tag{28.3.16}
$$

 Necessity is immediate. To prove sufficiency, first match any finite list of Taylor coefficients in [(28.3.14)](#equation-polynomial-nilpotent-tests-an-equivalent-bilinear-estimate). The two norm balls for $u,v$ are weakly compact. Their image in the coefficient space is compact, convex and balanced. Its support function in the direction $\ell$ is exactly the right side of [(28.3.16)](#equation-polynomial-nilpotent-tests-the-part-of-a-hankel-form). Separation gives the required coefficients. Weak compactness, or the finite intersection property, gives the full identity.

Equivalently, in the ring ${\mathbb C}[t,w]/(t^k,w^n)$ give the monomials the orthonormal norm and write $[x]$ for the coefficient of $t^{k-1}w^{n-1}$. In [(28.3.16)](#equation-polynomial-nilpotent-tests-the-part-of-a-hankel-form) one may use

$$
\ell(x)=[c x],\qquad
       {\left\|H_\ell(Fa)\right\|}=\left\|c F a\right\|_2,\qquad
       {\left\|H_\ell(Fb)\right\|}=\left\|c F b\right\|_2
$$

 with every product truncated. This follows by reversing the two coefficient lists in the bilinear pairing. Every finite functional occurs on a sufficiently large rectangle, and inputs can be truncated without increasing their norms.

A pointwise estimate would use the untruncated products. The two truncated norms can be much smaller. A dimension-independent estimate in [(28.3.16)](#equation-polynomial-nilpotent-tests-the-part-of-a-hankel-form) is still needed, even for pairs. For arbitrary row lengths the remaining question is the uniform bound in [(28.3.3)](#equation-polynomial-nilpotent-tests-one-subspace-for-the-variation-2).

<a id="section-one-perturbation-of-the-hardy-shifts"></a>

## 28.4. One perturbation of the Hardy shifts

A single perturbation of the two Hardy shifts and a fixed substitution suffice. The singular values of the perturbations and of the indicated commutator can obey any prescribed positive upper sequence tending to zero. Commutativity of the perturbed isometries is exact.

Let ${\mathcal H}=H^2(\mathbb D^2)$ and $S_1,S_2$ be multiplication by $z,w$. For a bounded holomorphic row $F$ of any finite length write

$$
{\mathfrak M}(F)=\inf_{FY=1}{\left\|Y\right\|_{\infty}},\qquad
   h(z,w)=\exp\left(-\frac{1+zw}{1-zw}\right).
$$

 Use analytic columns, Euclidean norms and $+\infty$ for an empty infimum. For an operator $T$ on an infinite dimensional domain set

$$
\gamma(T)=\inf_{{\left\|x\right\|}=1}{\left\|Tx\right\|},\qquad
    {\gamma_{\mathrm{ess}}}(T)=\sup_{\dim E<\infty}
                      \inf_{\substack{x\perp E\\{\left\|x\right\|}=1}}{\left\|Tx\right\|}.
$$

<a id="theorem-one-perturbation-of-the-hardy-shifts"></a>

#### Theorem 28.4.1.

 Prescribe any sequence $\epsilon_j>0$ decreasing to zero. There are commuting pure isometries $R_1,R_2$ on ${\mathcal H}$ and one holomorphic self-map $\Xi$ of the bidisk with

<a id="equation-one-perturbation-of-the-hardy-shifts"></a>

$$
s_j(R_i-S_i)\le\epsilon_j,\qquad
      s_j([R_1^*,R_2])\le\epsilon_j\qquad (j\ge1).
\tag{28.4.1}
$$

 Here $s_j$ are decreasing singular values. For every $F$, take either $G=F\circ\Xi$ or $G=(h,F\circ\Xi)$. With the Hardy space calculus specified in [§28.4(i)](#subsection-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its-quotient),

<a id="equation-one-perturbation-of-the-hardy-shifts-2"></a>

$$
\boxed{\qquad
           \gamma(G(R)^*)={\gamma_{\mathrm{ess}}}(G(R)^*)=1/{\mathfrak M}(F).
              \qquad}
\tag{28.4.2}
$$

 The formula includes $1/\infty=0$. Ordinary Hardy division gives a positive lower bound for $G(S)^*$ under a joint pointwise lower bound. Whether that positivity persists at $R$ for all such rows is exactly the corona question.

<a id="subsection-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its-quotient"></a>

### (i) A scalar invariant subspace and its quotient

We construct a set $\Lambda$ on the two rays

$$
\{(ix,-iy):0<x,y<1\},\qquad {q_*}=(i,-i),
$$

 with ${q_*}$ its only accumulation point in ${\overline{\mathbb D}^{\,2}}$. Both coordinates and their product have strictly increasing moduli in the same enumeration. Put

$$
{\mathcal M}=\{u\in{\mathcal H}:u|_\Lambda=0\},\qquad
  {\mathcal Q}={\mathcal H}\ominus{\mathcal M} .
$$

 Then $R_i=U(S_i|_{{\mathcal M}})U^*$ for a single unitary $U:{\mathcal M}\to{\mathcal H}$. For any $g\in{H^\infty({\mathbb D^2})}$ we put $g(R)=U(M_g|_{{\mathcal M}})U^*$. This is also the strong limit obtained by radial dilation and analytic polynomial approximation, since this holds for ordinary Hardy multiplication and passes to the restriction. Thus [(28.4.2)](#equation-one-perturbation-of-the-hardy-shifts-2) uses the usual calculus of this pair.

The space ${\mathcal M}$ contains three inner functions $B_1(z),B_2(w),B_3(zw)$, with simple zeros in the respective disk variables. The three Blaschke sums can be made arbitrarily small. In particular ${\mathcal M}$ is infinite dimensional. The quotient ${\mathcal Q}$ is also infinite dimensional. If $T_i=P_{{\mathcal Q}}S_i|_{{\mathcal Q}}$, the construction also gives

<a id="equation-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its"></a>

$$
s_j(T_i-({q_*})_i I)\le\epsilon_j,\qquad
 s_j([S_i,P_{{\mathcal M}}])\le\epsilon_j.
\tag{28.4.3}
$$

 These properties refer to the coordinate shifts. The corresponding differences for a general bounded holomorphic symbol need not be compact. [§28.4(ix)](#subsection-one-perturbation-of-the-hardy-shifts-the-singular-generator-can-have-a-large-commutator) gives an example with the singular generator $h$.

[§28.4(x)](#subsection-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order)–[§28.4(xiii)](#subsection-one-perturbation-of-the-hardy-shifts-why-the-row-bound-alone-is-insufficient) give a separate finite determinant argument and a limitation of an attempted row-to-column estimate.

<a id="subsection-one-perturbation-of-the-hardy-shifts-a-countable-collection-of-finite-sets"></a>

### (ii) A countable collection of finite sets

For an invariant subspace $L\subset{\mathcal H}$ write

$$
K_L(A)=\sup_{0\ne u\in L}\inf_{\substack{A Y=u\\Y\in L^m}}
                        \frac{\left\|Y\right\|_2}{\left\|u\right\|_2}
             =\gamma((M_A|_{L^m})^*)^{-1}.
$$

 The last equality follows by Hilbert space duality, including infinite cost. For a finite set $E$ write $L_E$ for its vanishing subspace.

We use the following consequence of [Theorem 28.5.1](#theorem-a-single-sequence-of-moments) and [(28.5.17)](#equation-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small) there. There are a fixed self-map $\Phi$ and countably many finite sets $E$ in $(-1/4,0)^2$, strictly ordered in both coordinates, with

<a id="equation-one-perturbation-of-the-hardy-shifts-a-countable-collection-of-finite-sets"></a>

$$
\sup_E K_{L_E}(F\circ\Phi)={\mathfrak M}(F)
\tag{28.4.4}
$$

 for every bounded analytic row.

In detail, for each length $n$ use the samples $(-lt,g(-lt))$, $1\le l\le n$, from [§28.5(xvii)](#subsection-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small-samples) and let $t$ tend to zero through a countable sequence. Their divided differences converge to the prescribed Taylor tests. Equation [(28.5.17)](#equation-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small) there gives the lower bound after taking the supremum by the first identity of [(28.5.1)](#equation-a-single-sequence-of-moments) there. The upper bound follows by pullback of bounded solutions. This is the only input from the moment construction.

List the finite sets as $E_j$ with each repeated infinitely often. Let $d_j=|E_j|$ and $N_j=\sum_{l=1}^j d_l$, $N_0=0$. The next construction places the $j$-th set near ${q_*}$ and keeps the various quotient spaces almost orthogonal.

<a id="subsection-one-perturbation-of-the-hardy-shifts-hardy-unitaries-and-localization"></a>

### (iii) Hardy unitaries and localization

For real $0<r<1$ use

$$
a_r(z)=\frac{r+z}{1+rz},\qquad
    A_r(z,w)=(i a_r(z),-i a_r(w)).
$$

 Let $V_r$ be the weighted composition unitary taking the vanishing subspace at $E$ onto the one at $A_r E$. Explicitly,

$$
(V_r u)(x)=
       \prod_{i=1}^2 \frac{\sqrt{1-r^2}}{1-\overline{r({q_*})_i}x_i}
                 \ u(A_r^{-1}x).
$$

 This follows by the circle change of variables in each coordinate, with the inverse given by the reverse change. Thus $V_r^* M_g V_r=M_{g\circ A_r}$.

For a fixed finite-dimensional $D\subset{\mathcal H}$,

<a id="equation-one-perturbation-of-the-hardy-shifts-hardy-unitaries-and-localization"></a>

$$
V_r\longrightarrow0\ \text{weakly},\qquad
  {\left\|(S_i-({q_*})_i I)V_r|_D\right\|}\longrightarrow0 .
\tag{28.4.5}
$$

 For the first assertion, start with a polynomial and test at an interior point, then use the uniform operator bound and density. For the second, pull back and use dominated convergence on the torus, since $A_r\to{q_*}$ almost everywhere there. Strong convergence is uniform on a finite-dimensional unit ball.

Choose $r_j\uparrow1$ recursively. Put

$$
\Lambda_j=A_{r_j} E_j,\quad
   \mathcal Q_j=V_{r_j}({\mathcal H}\ominus L_{E_j}),\quad
   \Lambda=\bigcup_j\Lambda_j,\quad V_j=V_{r_j}.
$$

 Take $r_j$ large enough to have the ordering in [§28.4(i)](#subsection-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its-quotient) and to make each Blaschke sum on this block at most $\eta 2^{-j}$, for any preassigned $\eta>0$. The exact extra separation conditions follow in [§28.4(iv)](#subsection-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear).

<a id="subsection-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear"></a>

### (iv) Making the other blocks disappear

Shrink the prescribed bounds, if needed, so $\epsilon_1\le1$. Put $\rho_j=(1-r_j)/(1+r_j)$ and $\theta_j=2^{-j-8}\epsilon_{8N_j}$. By [(28.4.5)](#equation-one-perturbation-of-the-hardy-shifts-hardy-unitaries-and-localization) we can additionally require

<a id="equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear"></a>

$$
\begin{gathered}
    {\left\|(S_i-({q_*})_i I)|_{\mathcal Q_j}\right\|}\le\theta_j,\qquad
    {\left\|P_{\mathcal Q_l}|_{\mathcal Q_j}\right\|}\le 2^{-j-l-4}\quad(l<j),\\
            \rho_j/\rho_{j-1}\le 2^{-j}\quad(j>1).
 \end{gathered}
\tag{28.4.6}
$$

 The following extra condition will permit the use of all blocks at once. Let $b_l$ be a finite Blaschke product with zeros at the first coordinates of $\Lambda_l$. For $l<j$ require

<a id="equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear-2"></a>

$$
1-|b_l(i r_j)|\le 2^{-j-l},\qquad
     1-|b_j(i r_l)|\le 2^{-j-l}.
\tag{28.4.7}
$$

 The first estimate holds for all large $r_j$ by continuity at $i$. The second follows since each of the finitely many new zeros tends to $i$ and its pseudohyperbolic distance from any fixed point tends to one. All conditions at step $j$ are finite in number.

Let $b^{(j)}$ be the Blaschke product of all blocks except $j$, multiplied by a unimodular constant to be positive at $i r_j$. By [(28.4.7)](#equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear-2) it has value tending to one there. Consequently the functions $B_j=b^{(j)}\circ(A_{r_j})_1$ satisfy

<a id="equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear-3"></a>

$$
B_j x\longrightarrow x\quad(x\in{\mathcal H}).
\tag{28.4.8}
$$

 Indeed they are contractions and $\left\|B_j-1\right\|_2^2\le 2(1-B_j(0))$. First multiply by polynomials and then use density. In particular $V_j(B_j x)\in{\mathcal M}$ whenever $x\in L_{E_j}$.

<a id="subsection-one-perturbation-of-the-hardy-shifts-one-more-rescaling-gives-a-single-space"></a>

### (v) One more rescaling gives a single space

Set

$$
\ell(z,w)=(-iz+iw)/2,\qquad s=(1-\ell)/(1+\ell),\qquad
    a_j'=\sqrt{\rho_j\rho_{j+1}},\qquad a_0'>a_1'.
$$

 Define

$$
Y_j=\frac{s}{s+a_j'}-\frac{s}{s+a_{j-1}'},\qquad
       \Psi(x)=\sum_{j\ge1}Y_j(x)^2 A_{r_j}^{-1}(x),\qquad
       \Xi=\Phi\circ\Psi .
$$

 As in the rescaling argument of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), ${\operatorname{Re}}(1/Y_j)\ge1$ by expanding the reciprocal and using ${\operatorname{Re}} s>0$. Therefore $\sum|Y_j|^2\le\sum{\operatorname{Re}} Y_j\le1$ by telescoping. The tails tend to zero locally uniformly. This gives a self-map of the open bidisk.

On each compact set, $s\circ A_{r_j}$ has modulus comparable to $\rho_j$. Indeed

$$
1-\ell(A_{r_j}(z,w))
       =\frac{1-r_j}{2}
           \left(\frac{1-z}{1+r_j z}+\frac{1-w}{1+r_j w}\right)
$$

 and the limiting functions inside parentheses have strictly positive real parts. Hence by [(28.4.6)](#equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear), $Y_j\circ A_{r_j}\to1$ locally uniformly, and the other coefficients have total modulus tending to zero. Thus

<a id="equation-one-perturbation-of-the-hardy-shifts-one-more-rescaling-gives-a-single"></a>

$$
\Xi\circ A_{r_j}\longrightarrow\Phi,\qquad
                 h\circ A_{r_j}\longrightarrow0 .
\tag{28.4.9}
$$

 For the second assertion the product of the transformed coordinates is $u=a_{r_j}(z)a_{r_j}(w)$. On compact sets $1-|u|^2\gtrsim1-r_j$ while $|1-u|\lesssim1-r_j$. These bounds give divergence of ${\operatorname{Re}}((1+u)/(1-u))$ to positive infinity.

<a id="subsection-one-perturbation-of-the-hardy-shifts-the-same-obstruction-escapes-every-finite-subspace"></a>

### (vi) The same obstruction escapes every finite subspace

Write $A_G=M_G|_{\mathcal M^m}$, using the actual length of $G$ in this notation. A bounded solution for $F$ pulls back by $\Xi$, with a zero first entry in the augmented case. Hence

$$
1/{\mathfrak M}(F)\le\gamma(A_G^*)\le{\gamma_{\mathrm{ess}}}(A_G^*).
$$

 Fix one finite set $E$ in [(28.4.4)](#equation-one-perturbation-of-the-hardy-shifts-a-countable-collection-of-finite-sets), and use the subsequence with $E_j=E$. Take any unit vector $x\in L_E$. By [(28.4.8)](#equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear-3), $x_j=V_j(B_j x)$ belongs to ${\mathcal M}$ and differs from $V_jx$ by a norm-null sequence. Thus $x_j\to0$ weakly, with norms tending to one. Such a sequence bounds ${\gamma_{\mathrm{ess}}}$ from above by the liminf of the output norms, by removing any finite-dimensional projection.

Since ${\mathcal M}\subset V_j L_E$, compression and change of variables give

$$
\begin{aligned}
    {\gamma_{\mathrm{ess}}}(A_G^*)
     &\le \liminf_j{\left\|A_G^* x_j\right\|}\\
     &\le \liminf_j{\left\|P_{L_E^{m}} M_{G\circ A_{r_j}}^* x\right\|}
       ={\left\|(M_{F\circ\Phi}|_{L_E^{m_0}})^* x\right\|},
 \end{aligned}
$$

 where $m_0$ is the length of $F$ and $m$ that of $G$. In the last step, locally uniform convergence in [(28.4.9)](#equation-one-perturbation-of-the-hardy-shifts-one-more-rescaling-gives-a-single) and uniform boundedness imply strong convergence of the adjoint multipliers. Check this first on reproducing kernels. An extra zero component in the limit makes no contribution.

Take the infimum over $x$, then over $E$, and apply [(28.4.4)](#equation-one-perturbation-of-the-hardy-shifts-a-countable-collection-of-finite-sets). This proves [(28.4.2)](#equation-one-perturbation-of-the-hardy-shifts-2) after the unitary identification of [§28.4(viii)](#subsection-one-perturbation-of-the-hardy-shifts-comparing-both-isometries-with-the-original-shifts). In particular, failure for any fixed row would already be witnessed by an orthonormal sequence up to arbitrarily small errors. No finite-dimensional correction can remove it.

<a id="subsection-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient"></a>

### (vii) Bounding the entire quotient

The closed span of the spaces $\mathcal Q_j$ is exactly ${\mathcal Q}$, by the definition of the vanishing conditions. For $x_l\in\mathcal Q_l$, the bounds [(28.4.6)](#equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear) imply

$$
\tfrac12\sum_l\left\|x_l\right\|^2\le\left\|\sum_l x_l\right\|^2
                                      \le2\sum_l\left\|x_l\right\|^2 .
$$

 Indeed bound the cross terms by the indicated off-diagonal matrix, whose row and column sums are smaller than $1/2$. Thus every vector in ${\mathcal Q}$ has this expansion.

Set $D_i=S_i-({q_*})_i I$. By [(28.4.6)](#equation-one-perturbation-of-the-hardy-shifts-making-the-other-blocks-disappear) and Cauchy–Schwarz, discarding blocks $l\ge j$ in $D_i|_{{\mathcal Q}}$ costs at most

$$
\left(2\sum_{l\ge j}\theta_l^2\right)^{1/2}
                     \le 2^{-7}\epsilon_{8N_j}.
$$

 The retained operator has rank at most $N_{j-1}$. In particular $D_i P_{{\mathcal Q}}$ is compact and

<a id="equation-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient"></a>

$$
s_a(D_i P_{{\mathcal Q}})\le 2^{-7}\epsilon_{8a}
                                      \qquad(a\ge1).
\tag{28.4.10}
$$

 Indeed use the block containing $a$. This argument uses finite-rank approximations in the displayed expansion. No orthogonality between the different blocks is assumed.

Compressing [(28.4.10)](#equation-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient) gives the first assertion in [(28.4.3)](#equation-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its). The off-diagonal block $C_i=P_{{\mathcal M}}S_i|_{{\mathcal Q}}$ satisfies the same bound and controls the commutator in [(28.4.3)](#equation-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its) by invariance. For $V_i=S_i|_{{\mathcal M}}$, the lower right block of the double commutation relation of $S_1,S_2$, in the decomposition ${\mathcal Q}\oplus{\mathcal M}$, gives

<a id="equation-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient-2"></a>

$$
[V_1^*,V_2]= C_2 C_1^* .
\tag{28.4.11}
$$

 This proves the commutator estimate of [(28.4.1)](#equation-one-perturbation-of-the-hardy-shifts).

<a id="subsection-one-perturbation-of-the-hardy-shifts-comparing-both-isometries-with-the-original-shifts"></a>

### (viii) Comparing both isometries with the original shifts

There is an orthonormal sequence $e_j$ in ${\mathcal M}$ with

$$
{\left\|D_i e_j\right\|}\le 2^{-j-8}\epsilon_{8j}\quad(i=1,2).
$$

 Indeed multiply normalized Hardy kernels at $r{q_*}$ by the inner function $B_1(z)\in{\mathcal M}$. The resulting unit vectors tend weakly to zero, and the norms after $D_i$ tend to zero by Poisson concentration. At each step remove the projection on the already chosen vectors and normalize. Since $D_i^*=-\overline{({q_*})_i} S_i^* D_i$, the same estimate holds with $D_i^*$.

Put $E=\overline{{\operatorname{span}}}\{e_j\}$. The tail estimate as in [§28.4(vii)](#subsection-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient) gives

$$
s_a(D_i P_E),\ s_a(D_i^* P_E)\le 2^{-7}\epsilon_{8a}.
$$

 Choose a unitary $U:{\mathcal M}\to{\mathcal H}$ which fixes ${\mathcal M}\ominus E$ and maps $E$ unitarily onto $E\oplus{\mathcal Q}$. If $I_0$ is inclusion, $W=U-I_0$ has norm at most two, vanishes on ${\mathcal M}\ominus E$, and has image in $E\oplus{\mathcal Q}$. Therefore

$$
U V_i-S_i U
           = W P_E D_i|_{{\mathcal M}}-D_i(P_E+P_{{\mathcal Q}})W .
$$

 This is a sum of three operators, each with $a$-th singular value at most $2^{-6}\epsilon_{8a}$. Approximate each by rank at most $a-1$ and add. For $3a-2\le j\le3a$ the resulting error is at most $3\cdot2^{-6}\epsilon_{8a}\le\epsilon_j$. This proves [(28.4.1)](#equation-one-perturbation-of-the-hardy-shifts) for $R_i=U V_i U^*$. The restrictions are pure because the ambient shifts are. The proof of [Theorem 28.4.1](#theorem-one-perturbation-of-the-hardy-shifts) is complete. $\square$

<a id="subsection-one-perturbation-of-the-hardy-shifts-the-singular-generator-can-have-a-large-commutator"></a>

### (ix) The singular generator can have a large commutator

The pair $R$ can be made arbitrarily close to the ordinary shifts even in trace norm. Still, the calculus at a singular inner function sees a different behavior. In the same construction,

<a id="equation-one-perturbation-of-the-hardy-shifts-the-singular-generator-can-have-a"></a>

$$
\left\|[M_h,P_{{\mathcal M}}]\right\|_{\mathrm{ess}}=1 .
\tag{28.4.12}
$$

 The essential norm is the distance to the compact operators. Indeed take normalized kernels $k_j$ at any one point of $\Lambda_j$. They lie in ${\mathcal Q}$ and tend weakly to zero. Use a subsequence on which the same finite pattern $E$ is repeated. On it ${\left\|P_{\mathcal Q_j} M_h k_j\right\|}\to0$ by [(28.4.9)](#equation-one-perturbation-of-the-hardy-shifts-one-more-rescaling-gives-a-single) and finite dimensionality after pullback.

To control the other blocks, for such normalized kernels we have

$$
{\left\|P_{{\mathcal M}}M_h k_j\right\|}\ge
   {\left\|P_{b^{(j)} V_j L_E} M_h k_j\right\|}.
$$

 After pullback the subspace is $B_j L_E$. For a fixed $y\in{\mathcal H}$, the inner functions $B_j$ satisfy $B_j\to1$ in $H^2$. In fact for a fixed bounded $y$, the difference between $(h\circ A_{r_j})y$ and $B_j(h\circ A_{r_j})y$ has norm at most ${\left\|y\right\|_{\infty}}\left\|1-B_j\right\|_2$. Use the fixed normalized kernel from $E$ as $y$, up to a unimodular scalar. The part of $(h\circ A_{r_j})y$ orthogonal to $L_E$ tends to zero as just shown. The remaining part, multiplied by $B_j$, belongs to $B_j L_E$. This proves [(28.4.12)](#equation-one-perturbation-of-the-hardy-shifts-the-singular-generator-can-have-a), since $M_h$ is isometric.

In contrast every bidisk algebra symbol gives a compact commutator in [(28.4.3)](#equation-one-perturbation-of-the-hardy-shifts-a-scalar-invariant-subspace-and-its), by uniform polynomial approximation. The equality [(28.4.12)](#equation-one-perturbation-of-the-hardy-shifts-the-singular-generator-can-have-a) rules out a direct passage to bounded analytic symbols by compactness alone.

<a id="subsection-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order"></a>

### (x) Commuting contractions in either order

For commuting square contraction matrices $A,B$, set

$$
H=AA^*+BB^*,\quad L=A^*A+B^*B,\quad
  \Delta=I-H+AB(AB)^*,\quad D_A=I-A^*A,\quad D_B=I-B^*B .
$$

 There is an exact determinant identity

<a id="equation-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order"></a>

$$
\boxed{\quad
        \det(I-\Delta)=
         \det(I-D_A^{1/2} D_B D_A^{1/2}).\quad}
\tag{28.4.13}
$$

 To verify it suppose $A$ invertible. The determinant on the right equals

$$
\begin{aligned}
  &\det(A^*A+B^*B-A^*A B^*B)\\
  &\quad=|\det A|^2
      \det\big(I+((A^*A)^{-1}-I)B^*B\big)\\
  &\quad=|\det A|^2
      \det\big(I-BB^*+A^{-1}BB^*A^{-*}\big)\\
  &\quad=\det(AA^*+BB^*-AB(AB)^*).
 \end{aligned}
$$

 Use $\det(I+PQ)=\det(I+QP)$ and commutation of $A,B$. For singular $A$ approximate it by $(1-r)A+rI$ along small positive $r$ giving invertibility.

If $d=\det(I-\Delta)$, all factors on the right of [(28.4.13)](#equation-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order) lie in $[0,1]$. Their product is at most their minimum. It follows that

<a id="equation-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order-2"></a>

$$
{\left\|D_B^{1/2}D_A^{1/2}\right\|}\le \sqrt{1-d},\qquad
                   L\ge (1-\sqrt{1-d}) I .
\tag{28.4.14}
$$

 For the last inequality the norm of $D_A+D_B$ is at most $1+{\left\|D_B^{1/2}D_A^{1/2}\right\|}$. Use the Gram matrix of the row $(D_A^{1/2},D_B^{1/2})$.

<a id="subsection-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues"></a>

### (xi) Counting only positive defect eigenvalues

Assume $H\ge c^2 I$, $c>0$. Then $I-\Delta\ge H/2$, because $AB(AB)^*$ is dominated separately by $AA^*$ and $BB^*$. If $\Delta$ has at most $r$ strictly positive eigenvalues, [(28.4.13)](#equation-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order)–[(28.4.14)](#equation-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order-2) give

<a id="equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues"></a>

$$
\boxed{\qquad
                L\ \ge\ \tfrac12(c^2/2)^r I .
                    \qquad}
\tag{28.4.15}
$$

 Indeed the other eigenvalues of $I-\Delta$ are at least one. In the rank-one case this gives $L\ge c^2 I/4$. More generally a bound on ${\operatorname{Tr}}\Delta_+$ suffices by $\log(1-x)\ge-2x/c^2$ for $0\le x\le 1-c^2/2$.

**Coordinate application.** If $Q$ is any finite-dimensional subspace of ${\mathcal H}$ invariant under both backward shifts and $A,B$ are the coordinate compressions, then

<a id="equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues-2"></a>

$$
\Delta=(P_Q 1)(P_Q 1)^*.
\tag{28.4.16}
$$

 Indeed, in the full Hardy space, subtracting the projections onto $z{\mathcal H}$ and $w{\mathcal H}$ from the identity and adding the projection onto $zw{\mathcal H}$ leaves projection onto constants. This equality compresses to $Q$ because the adjoints leave $Q$ invariant. Formula [(28.4.15)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues) applies to this entire class, regardless of dimension.

The same reasoning works for both coordinates replaced by disk automorphisms, since the ambient shifts under this change are simultaneously unitarily equivalent to themselves. In the reverse direction, applying [(28.4.15)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues) to the adjoint pair requires control on the positive part of its own defect.

<a id="subsection-one-perturbation-of-the-hardy-shifts-the-value-of-one-orthogonal-projection"></a>

### (xii) The value of one orthogonal projection

For ${\mathcal N}={\mathcal H}\ominus Q$ in [(28.4.16)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues-2), let $V_i=S_i|_{{\mathcal N}}$ and $X=[V_1^*,V_2]$. Then

<a id="equation-one-perturbation-of-the-hardy-shifts-the-value-of-one-orthogonal-projection"></a>

$$
\boxed{\quad\det(I-X^* X)=\left\|P_{{\mathcal N}}1\right\|^2.\quad}
\tag{28.4.17}
$$

 The determinant on the left uses only the finite-dimensional range of $X^*X$. To see the identity, set $C_i=P_{{\mathcal N}}S_i|_Q$. The isometries on the full space give $C_1^*C_1=D_A,\ C_2^*C_2=D_B$. By [(28.4.11)](#equation-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient-2) one has $X=C_2 C_1^*$. The nonzero eigenvalues of $X^*X$ are those of $D_A^{1/2}D_B D_A^{1/2}$, with multiplicities. Now use [(28.4.13)](#equation-one-perturbation-of-the-hardy-shifts-commuting-contractions-in-either-order) and [(28.4.16)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues-2).

In particular if $P_{{\mathcal N}}1\ne0$,

$$
\left\|X\right\|_{S_2}^2\le-\log\left\|P_{{\mathcal N}}1\right\|^2 ,
$$

 with unnormalized Hilbert–Schmidt norm. If ${\mathcal N}$ contains an inner scalar function $b$ the right side can be replaced by $-2\log|b(0)|$ when $b(0)\ne0$. The small singular values in [(28.4.1)](#equation-one-perturbation-of-the-hardy-shifts) require the more precise block control in [§28.4(vii)](#subsection-one-perturbation-of-the-hardy-shifts-bounding-the-entire-quotient) and [§28.4(viii)](#subsection-one-perturbation-of-the-hardy-shifts-comparing-both-isometries-with-the-original-shifts).

**Related work.** The determinant viewpoint is motivated by the principal submodule formula of Luo, Yang and Zu, *Hilbert–Schmidt submodules of the Hardy space over the bidisk* [[29]](../references.md#ref-luo-yang-zu). The computation above is a finite-dimensional argument for any finite-codimensional invariant subspace. It uses neither a generator of the subspace nor a factorization theorem for submodules.

<a id="subsection-one-perturbation-of-the-hardy-shifts-why-the-row-bound-alone-is-insufficient"></a>

### (xiii) Why the row bound alone is insufficient

Fix $b>1$ and $1<a<\sqrt b$. On the orthonormal grid $e_{ij}$, $0\le i,j<n$, take the commuting backward shifts $J_1^*,J_2^*$ in the two indices. Let $D e_{ij}=b^{-\max(i,j)} e_{ij}$ and

$$
X=D J_1^*D^{-1},\quad Y=D J_2^*D^{-1},\qquad
       A=(X-a I)/(b+a),\quad B=(Y-a I)/(b+a).
$$

 The weights of $X,Y$ are at most $b$, so $A,B$ are commuting contractions with a single joint eigenvalue.

Their row satisfies

$$
AA^*+BB^*\ge ((a-1)/(b+a))^2 I.
$$

 In the region $i\ge j$, the component of $Y^*$ going into that region depends only on inputs in the same region, with weights one. Thus the projection of $(Y^*-a I)u$ there has norm at least $a-1$ times the norm of the corresponding part of $u$. In $j>i$ use $X^*$ in the same way. Adding the squared estimates proves the bound.

For the column use

$$
x=\sum_{i,j<n} a^{i+j}b^{-\max(i,j)}e_{ij}.
$$

 The equation $Xx=ax$ holds except on $i=n-1$, and $Yx=ax$ except on $j=n-1$. Each error has norm at most $a\sqrt n(a^2/b)^{n-1}$, whereas ${\left\|x\right\|}\ge1$. Thus the column lower bound tends to zero exponentially.

The example concerns general commuting contractions. In particular the affine scalar pair in the construction has a common zero on the bidisk after normalizing $X,Y$ by $b$. It gives no counterexample to the corona theorem.

<a id="subsection-one-perturbation-of-the-hardy-shifts-positive-masses-and-a-finite-column-bound"></a>

### (xiv) Positive masses and a finite column bound

For the sets $E$ from [(28.4.4)](#equation-one-perturbation-of-the-hardy-shifts-a-countable-collection-of-finite-sets) take $Q={\mathcal H}\ominus L_E$. For $F=(f,g)$ with $\delta\le|F|\le1$ let $A,B$ be the compressions of multiplication by $f,g$ to $Q$. Then $H\ge c_\delta^2 I$ by ordinary Hardy division, which descends to the quotient. See Trent's bidisk $H^2$ theorem [[47]](../references.md#ref-trent-hardy). For this pair, [(28.4.16)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues-2) need no longer hold. For example if $f=g=1/2$, the defect is $9I/16$, but the column has a uniform lower bound. Thus merely inserting the rank in [(28.4.15)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues) can lose a large factor.

Here is a precise version using positive point masses. Let $x_l$ be the points of $E$, $k_l$ their Hardy kernels, and take any $d_l>0$. The bound $L\ge c^2 I$ is equivalent to

<a id="equation-one-perturbation-of-the-hardy-shifts-positive-masses-and-a-finite-column"></a>

$$
\left|\sum_l d_l\det(u(x_l),v(x_l))\right|
       \le c^{-1}\left\|u\right\|_2
                 \left\|\sum_l d_l\overline{(Fv)(x_l)}\, k_l\right\|_2
\tag{28.4.18}
$$

 for all analytic Hardy columns $u,v$ of length two with $F u|_E=0$. Indeed on $E$ write $u=(-g,f)^{\mathsf T} y$. The determinant there is $-y F v$. Since the values of $Fv$ are arbitrary by polynomial interpolation, taking the supremum on the right in dual form gives precisely the quotient norm of $y$. The least norm of a lift of $u|_E$ is the column norm of $(-B,A)^{\mathsf T}$ on the quotient vector with values $y$.

Uniformity of [(28.4.18)](#equation-one-perturbation-of-the-hardy-shifts-positive-masses-and-a-finite-column) for all the sets $E$ and normalized pairs is equivalent to the pair problem by the finite lifting argument in [§28.5(xiv)](#subsection-a-single-sequence-of-moments-a-finite-complex-for-any-row-length)–[§28.5(xvii)](#subsection-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small-samples) and [(28.4.4)](#equation-one-perturbation-of-the-hardy-shifts-a-countable-collection-of-finite-sets). Neither [(28.4.15)](#equation-one-perturbation-of-the-hardy-shifts-counting-only-positive-defect-eigenvalues) nor the construction of $R$ establishes this uniform estimate.

<a id="section-a-single-sequence-of-moments"></a>

## 28.5. A single sequence of moments

One positive summable sequence supplies the coefficients of a formal power series by taking moments. Conditions on composition with that series use only finitely many coefficients at each order. The formulation requires no common disk of convergence of the series.

For a bounded holomorphic row $F$ of any finite length put

$$
{\mathfrak M}(F)=\inf_{FY=1}{\left\|Y\right\|_{\infty}},\qquad
   K_L(F)=\sup_{0\ne u\in L}\ \inf_{\substack{FY=u\\Y\in L^m}}
                      \frac{\left\|Y\right\|_2}{\left\|u\right\|_2}.
$$

 Use holomorphic columns, Euclidean norms and $+\infty$ for an empty infimum. Here $L$ is a closed invariant subspace of $H^2(\mathbb D^2)$. Write $H^2$ for this Hardy space.

<a id="theorem-a-single-sequence-of-moments"></a>

#### Theorem 28.5.1.

 For any $0<\eta<1$ there are positive rational numbers $b_k$, $k\ge1$, with $\sum b_k<\eta$ and all moments finite. Form the formal power series

$$
\gamma(x)=\sum_{r\ge1}\left(\sum_{k\ge1} b_k k^{r-1}\right)x^r ,
 \qquad L_n=\{u\in H^2:u(x,\gamma(x))=0\bmod x^n\}.
$$

 There is a single holomorphic self-map $\Phi$ of the bidisk such that, with $h(z,w)=\exp(-(1+zw)/(1-zw))$,

<a id="equation-a-single-sequence-of-moments"></a>

$$
\boxed{\displaystyle
     {\mathfrak M}(F)=\limsup_{n\to\infty} K_{L_n}(F\circ\Phi)
           =\limsup_{n\to\infty} K_{L_n}\big((h,F\circ\Phi)\big) .}
\tag{28.5.1}
$$

 This holds for every bounded holomorphic row, even if the cost is infinite. For real Taylor coefficients of $F$, one also has ${\mathfrak M}(F)=\limsup_n K_{L_n}(F)$.

Each $L_n$ has codimension $n$. [§28.5(xiv)](#subsection-a-single-sequence-of-moments-a-finite-complex-for-any-row-length) gives the finite matrix inequality left to prove. Even its two-entry version remains unresolved here.

<a id="subsection-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients"></a>

### (i) An inverse matrix of Taylor coefficients

Let $J=J_n$ be the forward shift on $e_0,\ldots,e_{n-1}$ with $Je_{n-1}=0$, and form

<a id="equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients"></a>

$$
B=\gamma(J),\qquad K=\sum_{j=0}^{n-1}B^j B^{*j},
         \qquad P=K^{-1}.
\tag{28.5.2}
$$

 All evaluations of analytic functions at $J,B$ below use finite Taylor sums. These matrices can have large entries. The relevant inner product is $v^*P u$.

<a id="theorem-an-inverse-matrix-of-taylor-coefficients"></a>

#### Theorem 28.5.2.

 The uniform bidisk corona problem for pairs is equivalent to the following assertion. For $0<\delta\le1$ there is $c_\delta>0$ so that, whenever $\delta\le |F|\le1$ and $F=(f_1,f_2)$, one has, for all $n$,

<a id="equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients-2"></a>

$$
\boxed{\displaystyle
   \sum_{j=1}^2 f_j(J,B)^* P f_j(J,B)\ \ge\ c_\delta^2 P .}
\tag{28.5.3}
$$

 One may restrict $F$ in [(28.5.3)](#equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients-2) to $F_0\circ\Phi$ with $\delta\le |F_0|\le1$. Equivalently one may test just real polynomials with the displayed pointwise bounds, allowing the constant to depend on $\delta$.

The inequality with the other order and the original Gram matrix,

$$
\sum_j f_j(J,B) K f_j(J,B)^*
                        \ \ge\ C_\delta^{-2} K ,
$$

 follows from ordinary Hardy space division on the bidisk. This is the row estimate. The column estimate [(28.5.3)](#equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients-2) involves the inverse Gram matrix. [§28.5(xiv)](#subsection-a-single-sequence-of-moments-a-finite-complex-for-any-row-length)–[§28.5(xvi)](#subsection-a-single-sequence-of-moments-a-positive-matrix-of-order) give the proof and the version for any finite number of entries.

An alternative in [§28.5(xvii)](#subsection-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small-samples) uses values at ordered points of one smooth real curve with slope at most $\eta$. No derivative data are needed in that formulation.

<a id="subsection-a-single-sequence-of-moments-the-part-of-the-problem-encoded-in-the-moments"></a>

### (ii) The part of the problem encoded in the moments

Write $m_2$ for normalized Haar measure on ${\mathbb T^2}$. For $P>0$ continuous on ${\mathbb T^2}$ and a nonzero analytic polynomial $q$ define

$$
\mathfrak b_{P,q}(F)=\inf_{\substack{FY=q\\Y\in(H^2)^m}}
             \left(\frac{\int P |Y|^2{\,d} m_2}{\int P |q|^2{\,d} m_2}\right)^{1/2}.
$$

 Call $P$ symmetric if $P(\bar z,\bar w)=P(z,w)$. The main construction, proved in [§28.5(iv)](#subsection-a-single-sequence-of-moments-a-weight-with-all-zeros-near-the-origin-in-one)–[§28.5(xi)](#subsection-a-single-sequence-of-moments-the-same-coefficients-for-every-row), is

<a id="equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded"></a>

$$
\boxed{\qquad
     \limsup_n K_{L_n}(F)\ \ge\ \mathfrak b_{P,q}(F)
     \quad\text{for all symmetric }P,\ q,\ F .\qquad}
\tag{28.5.4}
$$

 The coefficients of $F$ and $q$ may be complex. In the other direction, $K_{L_n}(F)\le{\mathfrak M}(F)$, by multiplying a bounded solution by the target. Each jet condition is a finite set of continuous linear equations and is preserved by scalar bounded analytic multipliers.

**Unrestricted weights.** For every bounded holomorphic row one has

<a id="equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded-2"></a>

$$
\sup_{P>0}\mathfrak b_{P,1}(F)={\mathfrak M}(F).
\tag{28.5.5}
$$

 Here is a short separation proof. Normalize the weights to have integral one. If the left side is less than $C$, take any finite list $P_i$, including 1, of these weights. The vectors $(\int P_i|Y|^2)_i$ for $FY=1$, enlarged coordinatewise upwards, form a convex set. It meets the open box $\prod_i(-\infty,C^2)$. Otherwise a separating hyperplane with nonnegative coefficients, normalized to sum to one, contradicts the strict bound for the corresponding convex combination of the $P_i$.

<a id="subsection-a-single-sequence-of-moments-the-role-of-joint-reflection"></a>

### (iii) The role of joint reflection

The intersections given by the box argument yield closed constraints $\int P_i|Y|^2\le C^2$ with the finite intersection property in a weakly compact $H^2$ ball. There is one solution meeting every constraint. Testing by positive continuous densities gives $|Y|\le C$ almost everywhere on ${\mathbb T^2}$, hence throughout the bidisk. This proves [(28.5.5)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded-2).

For $A^\#(z,w)=\overline{A(\bar z,\bar w)}$, if $F^\#=F$ we may use only symmetric $P$ in [(28.5.5)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded-2). Indeed, solve with weight $S=(P+P^\#)/2$ and replace $Y$ by $(Y+Y^\#)/2$. This keeps the equation, and the squared norm with weight $P$ of the new column is at most that of $Y$ with weight $S$. Thus [(28.5.4)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded) gives the real assertion of [Theorem 28.5.1](#theorem-a-single-sequence-of-moments).

For general $F$, the inequality $P\le 2S$ gives

<a id="equation-a-single-sequence-of-moments-the-role-of-joint-reflection"></a>

$$
{\mathfrak M}(F)/\sqrt2\ \le\ \limsup_n K_{L_n}(F)
                       \ \le\ {\mathfrak M}(F).
\tag{28.5.6}
$$

 [§28.5(xii)](#subsection-a-single-sequence-of-moments-a-rescaling-at-two-different-angles) will obtain [(28.5.1)](#equation-a-single-sequence-of-moments) exactly by applying the rescaling of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) at a boundary point different from its reflection. The polynomial target $q$ in [(28.5.4)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded) separates the two points.

**Proof plan for [(28.5.4)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded).** The construction first approximates a weight by the modulus squared of a holomorphic factor whose zero set has one local branch at the origin. A small deformation turns this into a smooth branch. Long Taylor restrictions on such branches force division by the original factor in the weak limit. The coefficients of the smooth branch can be prescribed as moments by adding a finite positive measure far out on the positive integers. This last step is responsible for the particular series in [Theorem 28.5.1](#theorem-a-single-sequence-of-moments).

<a id="subsection-a-single-sequence-of-moments-a-weight-with-all-zeros-near-the-origin-in-one"></a>

### (iv) A weight with all zeros near the origin in one variable

Fix a real polynomial $H$ with $H(0)=0$ and set $v=w-H(z)$. Choose $0<r<1$ with $|H(z)|<1/8$ for $|z|\le r$. For symmetric $P$ and arbitrarily small $\alpha>0$, we will arrange

<a id="equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near"></a>

$$
e^{-\alpha}P\le |a p|^2\le e^\alpha P\quad\text{on }{\mathbb T^2} ,
 \qquad p=z^J C(1/z,v)+\tau v^2,
\tag{28.5.7}
$$

 where $a$ is an analytic unit on a neighborhood of ${\overline{\mathbb D}^{\,2}}$, $C(Z,0)=1$, and $C$ is a real polynomial. The odd integer $J$ may be taken arbitrarily large after $C$ is fixed. Take $0<\tau$ small after choosing $J$.

First approximate $\tfrac12\log P$ uniformly by

$$
{\operatorname{Re}}\{g(z,w)+R(1/z,w-H(z))\},
       \qquad R(Z,0)=0 .
$$

 Indeed symmetric real trigonometric polynomials have real Fourier coefficients. Collect mixed terms as real parts of $z^{-l}w^b$, $l,b>0$. Substitute $w=v+H(z)$. Terms with nonnegative powers of $z$ go into $g$. Pure negative powers of $z$ may be reflected. All other terms go into $R$, giving real polynomial coefficients throughout.

Put $a=\exp g$. Approximate $\exp R(Z,v)$ by a Taylor polynomial in $R$, uniformly on

$$
|Z|\le1/r,\qquad |v|\le 2+\max_{{\overline{\mathbb D}}}|H| .
$$

 Choose the error small enough to give a polynomial $C$ without zeros on this compact set and to leave room in [(28.5.7)](#equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near) for the last perturbation. This proves [(28.5.7)](#equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near).

<a id="subsection-a-single-sequence-of-moments-why-a-local-equation-controls-every-sheet"></a>

### (v) Why a local equation controls every sheet

Write $d=\deg_Z C$. Require $J-d\ge3$ and $J>2d$. For fixed $|w|\le1$, the polynomial $p(\cdot,w)$ has exactly $J$ roots in $|z|<r$ and no others in ${\overline{\mathbb D}}$, counted with multiplicity. On $r\le|z|\le1$ the first term is bounded away from zero, and its winding number on $|z|=r$ is $J$. To see the latter, contract the second argument of $C$ to zero. Choose $\tau$ uniformly small. The same conclusions hold with $v$, instead of $w$, held fixed in $|v|\le1/2$.

Near the origin in $(z,v)$ coordinates use $z=t^2$ and $v=t^J y$. After division by $t^{2J}$ the equation is

$$
C(t^{-2},t^J y)+\tau y^2=0 .
$$

 It is analytic at zero since every term of $C-1$ contains $v$ and $J>2d$. The two simple roots at zero give two analytic solutions for $y$. The change $t\mapsto-t$ interchanges the two determinations of $v$, since $J$ is odd. The local curve therefore has one irreducible branch. There are only two sheets over small nonzero $z$ near the origin, by the order two of $p(0,v)$.

Suppose a holomorphic $u$ on ${\mathbb D^2}$ vanishes on this branch. Then $p$ divides $u$ locally. At $v=0$ all $J$ roots coincide at zero. Thus for sufficiently small $v$ it divides $u(z,H(z)+v)$ at all the roots in $|z|<r$, where the divisor in these coordinates is $p(z,H(z)+v)$.

<a id="subsection-a-single-sequence-of-moments-division-on-the-bidisk-and-in-hardy-space"></a>

### (vi) Division on the bidisk and in Hardy space

This divisibility persists for $|v|<1/2$. For $|z|<r$, form the Cauchy integral in $\zeta$ over $|\zeta|=r$ of

$$
\frac{u(\zeta,H(\zeta)+v)}
            {p(\zeta,H(\zeta)+v)(\zeta-z)}
            \,\frac{{\,d}\zeta}{2\pi i}.
$$

 It is holomorphic in $z,v$. After multiplication by $p(z,H(z)+v)$ it agrees with $u(z,H(z)+v)$ for small $v$, hence throughout the indicated range.

In particular the quotient is holomorphic on $|z|<r$, $|w|<1/4$, since there $|v|<1/2$. Apply the same Cauchy integral argument with $w$ fixed and variable in ${\mathbb D}$, using the circle $|\zeta|=r$ again. Together with the absence of roots in $r\le|z|<1$, this gives $u/p$ holomorphic on ${\mathbb D^2}$.

Finally, if $u\in H^2$, the lower bound on $|p|$ on $r\le|z|\le1,\ |w|\le1$ gives

<a id="equation-a-single-sequence-of-moments-division-on-the-bidisk-and-in"></a>

$$
u/p\in H^2.
\tag{28.5.8}
$$

 Indeed the integral means on circles in $z$ of radii larger than $r$ suffice to bound the Hardy norm.

**Why the polynomial $H$ is free.** The argument only needs $H$ small on the inner disk $|z|\le r$. Its values near $|z|=1$ can be very large. This allows use of an arbitrarily long Taylor polynomial from the previous stage in the construction of the measure. Choosing the compact set for the exponential approximation before choosing $J$ is important.

<a id="subsection-a-single-sequence-of-moments-long-taylor-conditions-under-a-degeneration"></a>

### (vii) Long Taylor conditions under a degeneration

Fix an integer $s\ge1$. Increase the odd $J$ in [(28.5.7)](#equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near) so $J-d>2(s+1)$ as well. For integers $T\to\infty$ put

$$
p_T=p-\tau T^{-(s+1)}(v-T^{-s}z).
$$

 At the origin its derivative in $w$ is nonzero. Let $w=\phi_T(z)$ be the analytic germ there with $p_T(z,\phi_T(z))=0,\ \phi_T(0)=0$. Write $L(\phi,n)$ for the space specified by the first $n$ Taylor conditions along an arbitrary such germ or formal series.

<a id="lemma-long-taylor-conditions-under-a-degeneration"></a>

#### Lemma 28.5.3.

 If $T_j,n_j\to\infty$, $u_j\in L(\phi_{T_j},n_j)$ are bounded in $H^2$ and converge weakly to $u$, then $u\in pH^2$.

**Proof.** The convergence is locally uniform. On a small circle $|v|=r_0$ and for $|z|$ sufficiently small, $p_T$ has no zeros for all large $T$, and it has two zeros inside in the variable $v$. The same holds for $p$. Form the product of $u_j(z,H(z)+v)$ over the two roots of $p_{T_j}$, with multiplicities. These products are holomorphic in $z$ on one fixed disk and converge there locally uniformly to the analogous product for $p,u$. For example the sums of the values and of their squares are contour integrals against $(\partial_v p_T)/p_T$ divided by $2\pi i$.

One root gives the prescribed germ, so the product vanishes to order at least $n_j$ at zero. The limiting product is identically zero. On the parametrization in [§28.5(v)](#subsection-a-single-sequence-of-moments-why-a-local-equation-controls-every-sheet) the two factors are exchanged by $t\mapsto-t$, so $u$ vanishes on the branch. Now use [(28.5.8)](#equation-a-single-sequence-of-moments-division-on-the-bidisk-and-in). $\square$

<a id="subsection-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling"></a>

### (viii) A fixed positive measure after rescaling

Let $D(z)=\sum_{k\in E}\beta_k z/(1-kz)$, where $E$ is a finite subset of the positive integers and $\beta_k>0$. The empty sum is allowed. In [(28.5.7)](#equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near) take for $H$ the Taylor polynomial of $D$ through degree $s+1$. Write

$$
\psi_T(t)=T^{s+1}\big(\phi_T(t/T)-H(t/T)\big).
$$

 The equation becomes

$$
\psi_T=t+\psi_T^2+
   \tau^{-1} T^{2(s+1)}(t/T)^J
                        C(T/t,T^{-(s+1)}\psi_T).
$$

 The last term is polynomial in $t,\psi_T$ with coefficients tending to zero. By the analytic implicit function theorem or recursion, the Taylor coefficients of $\psi_T$ tend to those of $\psi=t+\psi^2,\ \psi(0)=0$. The same holds for

<a id="equation-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling"></a>

$$
T^{s+1}\big(\phi_T(t/T)-D(t/T)\big)
\tag{28.5.9}
$$

 because the first omitted Taylor term of $D$ has degree at least $s+2$.

The limiting series has the moment representation

<a id="equation-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling-2"></a>

$$
\frac{1-\sqrt{1-4t}}2
  =\int_0^4 \frac{t}{1-xt}\,
                \frac{1}{2\pi}\sqrt{\frac{4-x}{x}}\,{\,d} x .
\tag{28.5.10}
$$

 Indeed the substitution $x=4u$ and the beta integral give moment $j$ equal to $\binom{2j}{j}/(j+1)$. These are the coefficients of $t^{j+1}$ on the left. Only strict positivity of the density on an interval and finiteness of its moments are used in the next step.

<a id="subsection-a-single-sequence-of-moments-matching-an-arbitrary-finite-number-of-moments"></a>

### (ix) Matching an arbitrary finite number of moments

Fix $n\ge2$, with $T$ still free. The vector of coefficients of $t^1,\ldots,t^n$ in [(28.5.10)](#equation-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling-2) lies in the interior of the positive cone generated by

$$
u(x)=(1,x,\ldots,x^{n-1}),\quad 0<x<4 .
$$

 Indeed every nonzero linear functional nonnegative on the curve has strictly positive integral in [(28.5.10)](#equation-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling-2). Compactness of the set of such functionals of norm one gives interior in the closed cone. A small simplex around the vector can be approximated by points of the cone while still enclosing it.

Consequently a fixed finite list $x_i\in(0,4)$ suffices to contain a neighborhood of the vector in its positive cone. This remains true with a smaller neighborhood for small changes in the $x_i$, by using the same combinations for the vertices of the simplex. Take $k_i=\lfloor T x_i\rfloor$ and use the vector of [(28.5.9)](#equation-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling) for large $T$. We obtain nonnegative $c_i$ with $\sum c_i\to1$ and

<a id="equation-a-single-sequence-of-moments-matching-an-arbitrary-finite-number-of"></a>

$$
\phi_T(z)=D(z)+T^{-s}\sum_i c_i
                       \frac{z}{1-k_i z}\pmod{z^{n+1}} .
\tag{28.5.11}
$$

 In fact $u(k_i/T)$ are the moment vectors in the scaled variable. The nodes $k_i$ tend to infinity. The changes of all coefficients through degree $s$ tend to zero since they are $O_s(T^{-1})$ or smaller.

For a strict open condition on finitely many coefficients, one may approximate the new positive masses by positive rationals, and fill any finitely many gaps in the support with arbitrarily small positive rational masses. We will make this change only after fixing the integer $n$ and verifying an open condition for the exact coefficients.

<a id="subsection-a-single-sequence-of-moments-keeping-an-open-condition-for-a-family-of-rows"></a>

### (x) Keeping an open condition for a family of rows

In each finite length use the compact metrizable space of rows ${\left\|F\right\|_{\infty}}\le1$ with compact-open convergence. The function $F\mapsto\mathfrak b_{P,q}(F)$ is lower semicontinuous. Indeed a uniform cost bound gives a bounded sequence of solutions in ordinary $H^2$, and a weak limit solves the limiting equation, with the same weighted bound.

Fix a compact set $\mathcal E$ of such rows on which $\mathfrak b_{P,q}(F)>C_0$ for one symmetric $P$, one $q$ and $C_0>0$. In [(28.5.7)](#equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near) take $\alpha>0$ so small that $\mathfrak b_{P,q}> e^\alpha C_0$ on $\mathcal E$. This is possible by compactness. For any initial $D,s$ as above, construct $p,p_T,\phi_T$ by [§28.5(iv)](#subsection-a-single-sequence-of-moments-a-weight-with-all-zeros-near-the-origin-in-one)–[§28.5(viii)](#subsection-a-single-sequence-of-moments-a-fixed-positive-measure-after-rescaling). Then

<a id="equation-a-single-sequence-of-moments-keeping-an-open-condition-for-a"></a>

$$
K_{L(\phi_T,n)}(F)> C_0\quad(F\in\mathcal E)
\tag{28.5.12}
$$

 for all sufficiently large $n,T$.

Otherwise take $n_j,T_j\to\infty$ and counterexamples $F_j\to F\in\mathcal E$. Use the convergent targets $u_j=a p_{T_j}q$ belonging to the prescribed spaces. There are columns $Y_j$ there with

$$
F_jY_j=u_j,\qquad \left\|Y_j\right\|_2\le (C_0+1/j)\left\|u_j\right\|_2 .
$$

 Pass to a weak limit. [Lemma 28.5.3](#lemma-long-taylor-conditions-under-a-degeneration) on each component gives $Y=p a V$ with $V\in(H^2)^m$, using invertibility of $a$. Thus $FV=q$ and $\left\|paV\right\|_2\le C_0\left\|paq\right\|_2$. By [(28.5.7)](#equation-a-single-sequence-of-moments-a-weight-with-all-zeros-near), $\mathfrak b_{P,q}(F)\le e^\alpha C_0$, a contradiction. Importantly one can fix $n$ large and then send $T$ arbitrarily far out in [(28.5.11)](#equation-a-single-sequence-of-moments-matching-an-arbitrary-finite-number-of).

<a id="subsection-a-single-sequence-of-moments-the-same-coefficients-for-every-row"></a>

### (xi) The same coefficients for every row

For fixed $n$, $K_{L(\phi,n)}(F)$ is lower semicontinuous jointly in $F$ and the first $n-1$ coefficients of $\phi$. Indeed the jet map to $\mathbb C^n$ depends continuously in norm on the coefficients and has a fixed right inverse using polynomials in $z$ alone. Any target in the limiting kernel can therefore be approximated in norm by targets in the varying kernels. Bounded solutions pass to a weak limit as before. Compactness of $\mathcal E$ now makes [(28.5.12)](#equation-a-single-sequence-of-moments-keeping-an-open-condition-for-a) an open condition on the finite coefficient list.

Use countable dense lists of symmetric positive weights and nonzero polynomials $q$, all positive rational thresholds $C_0$, and all row lengths. For each, exhaust the open set $\{\mathfrak b_{P,q}>C_0\}$ by compact subsets. Enumerate these tasks with repetitions so each occurs infinitely often.

At stage $j$, start with the finite measure already chosen. Take $s\ge j$ large enough to include all earlier coefficient conditions. Choose a new $n$ larger than all previous ones by [§28.5(x)](#subsection-a-single-sequence-of-moments-keeping-an-open-condition-for-a-family-of-rows), then $T$ by [§28.5(ix)](#subsection-a-single-sequence-of-moments-matching-an-arbitrary-finite-number-of-moments). Impose [(28.5.12)](#equation-a-single-sequence-of-moments-keeping-an-open-condition-for-a) and choose positive rational masses, filling every gap up to the new largest node. Never alter a mass already chosen. Require all changes through degree $s$ to be less than $\eta 2^{-j-1}$ and small enough to stay inside all previous open conditions. More precisely, after each step reserve a closed coefficient box around the current vector inside the new open condition. At each later step $\ell>j$ spend less than $2^{j-\ell-1}$ of its radius in the indicated coordinates.

This gives finite moments of all orders and total mass less than $\eta$. Every reserved condition survives. This proves [(28.5.4)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded) for the lists. Approximation of $P,q$ extends it to all $P,q$ by weak compactness of bounded solutions. Scaling handles any bounded $F$.

<a id="subsection-a-single-sequence-of-moments-a-rescaling-at-two-different-angles"></a>

### (xii) A rescaling at two different angles

Here are the maps in [(28.5.1)](#equation-a-single-sequence-of-moments). Put $A_r(x)=(r+x)/(1+rx)$. Choose $r_j\uparrow1$ so that $\rho_j=(1-r_j)/(1+r_j)$ satisfies $\rho_{j+1}/\rho_j\to0$. Write

$$
U_j(z,w)=(iA_{r_j}(z),-iA_{r_j}(w)),\qquad q_*=(i,-i).
$$

 Then $U_j\to q_*$ locally uniformly and $h\circ U_j\to0$. Indeed on compact sets $|1-A_{r_j}(z)A_{r_j}(w)|=O(1-r_j)$ and $1-|A_{r_j}(z)A_{r_j}(w)|^2\gtrsim1-r_j$. These bounds give divergence of the real part in the exponent before the minus sign.

Write $s=(1+iz)/(1-iz)$ and let $d_j=\sqrt{\rho_j\rho_{j+1}}$, $d_0>d_1$. With

$$
Y_j=\frac{s}{s+d_j}-\frac{s}{s+d_{j-1}},
      \qquad
     \Phi(x)=\sum_{j\ge1}Y_j(x)^2 U_j^{-1}(x)
$$

 we have ${\operatorname{Re}}(1/Y_j)\ge1$, since its numerator after division is $s+d_j+d_{j-1}+d_jd_{j-1}/s$ and the denominator is $d_{j-1}-d_j$. Consequently $\sum |Y_j|^2\le\sum{\operatorname{Re}} Y_j\le1$, with locally uniform tail control by telescoping. This gives a self-map of the open bidisk.

Since $s(U_j(x))=\rho_j(1-z)/(1+z)$, $Y_j\circ U_j\to1$ locally uniformly. The sum of the absolute values of the other coefficients tends to zero there. We conclude that

<a id="equation-a-single-sequence-of-moments-a-rescaling-at-two-different-angles"></a>

$$
\Phi\circ U_j\longrightarrow{\mathrm{id}} .
\tag{28.5.13}
$$

<a id="subsection-a-single-sequence-of-moments-a-linear-polynomial-separates-the-two-limits"></a>

### (xiii) A linear polynomial separates the two limits

Let $G$ be either row in [(28.5.1)](#equation-a-single-sequence-of-moments), and suppose $\limsup_n K_{L_n}(G)<C<\infty$. Take any positive continuous probability density $P$ on ${\mathbb T^2}$. Let $P_j$ be its pushforward density by $U_j$. This is again continuous and strictly positive, since $U_j$ acts by circle diffeomorphisms.

Take $q(z,w)=(1-iz)/2$, so $q(q_*)=1$ and $q(\overline{q_*})=0$. By [(28.5.4)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded) with $S_j=P_j+P_j^\#$ there exist $Y_j$ with $G Y_j=q$ and

<a id="equation-a-single-sequence-of-moments-a-linear-polynomial-separates-the-two"></a>

$$
\int |Y_j\circ U_j|^2 P{\,d} m_2
 \le\int |Y_j|^2 S_j{\,d} m_2
 \le C^2\int |q|^2 S_j{\,d} m_2\longrightarrow C^2,
\tag{28.5.14}
$$

 where the last limit concerns the rightmost expression. Indeed $U_j\to q_*$ almost everywhere on ${\mathbb T^2}$. For each fixed $j$ the automorphisms induce bounded composition on $H^2$, by the bounded boundary change of density and polynomial approximation.

The columns in the first integral are bounded in $H^2$. Pass to a weak limit. By [(28.5.13)](#equation-a-single-sequence-of-moments-a-rescaling-at-two-different-angles) and $h\circ U_j\to0$, the coordinates corresponding to $F$ give a solution of $FV=1$ of weighted norm at most $C$. Thus [(28.5.5)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded-2) gives ${\mathfrak M}(F)\le C$. The reverse bounds follow by composing a bounded solution with $\Phi$ and, if needed, adding a zero first component. This proves [(28.5.1)](#equation-a-single-sequence-of-moments). $\square$

The point $q_*$ is chosen on $zw=1$ so that the singular entry disappears, while reflection takes it to another point. This is how a single real moment sequence gives the exact complex cost after one fixed rescaling.

<a id="subsection-a-single-sequence-of-moments-a-finite-complex-for-any-row-length"></a>

### (xiv) A finite complex for any row length

Let $R_n:H^2\to\mathbb C^n$ extract the coefficients through degree $n-1$ of $u(x,\gamma(x))$. Then $R_n(z^a w^b)=B^b e_a$ for $a<n$, and zero for $a\ge n$, with $B$ as in [(28.5.2)](#equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients). Summing outer products over the monomial basis gives $R_nR_n^*=K$. Thus the quotient norm of $d$ is

$$
|d|_P^2=d^*P d .
$$

 In fact $R_n^*P d$ is its least norm lift. Multiplication by any bounded holomorphic $f$ acts on the quotient as $f(J,B)$.

For a row $F$, let $D_j$ denote Koszul contraction by the row on degree $j$ exterior powers of $\mathbb C^m$, acting on functions or on the jet quotient. Explicitly,

$$
D_j(v_1\wedge\cdots\wedge v_j)
      =\sum_{\ell=1}^j(-1)^{\ell-1}(Fv_\ell)
                    v_1\wedge\cdots\widehat v_\ell\cdots\wedge v_j .
$$

 Thus $D_1=F$, $D_1D_2=0$, and the quotient operators use the commuting matrices $f_i(J,B)$. Use standard orthonormal exterior bases and sum the squared $P$-norms of the components.

Define $E_n(F)$ to be the smallest constant for the following finite problem, allowing $+\infty$:

<a id="equation-a-single-sequence-of-moments-a-finite-complex-for-any-row"></a>

$$
D_1 u=0\quad\Longrightarrow\quad
     \exists v\quad D_2v=u,\quad |v|_P\le E_n(F)|u|_P .
\tag{28.5.15}
$$

 For a row with $F(0)\ne0$, one entry is a unit in the truncated polynomial algebra, so each finite problem is solvable. Uniformity in $n$ is the issue.

<a id="subsection-a-single-sequence-of-moments-how-the-second-differential-enters"></a>

### (xv) How the second differential enters

For any $\delta\le |F|\le1$ we have

<a id="equation-a-single-sequence-of-moments-how-the-second-differential-enters"></a>

$$
E_n(F)\le{\mathfrak M}(F),\qquad
    K_{L_n}(F)\le K_{H^2}(F)(1+E_n(F)).
\tag{28.5.16}
$$

 For the first bound, a bounded analytic solution $Z$ gives $v=Z\wedge u$ in the quotient. Wedging has norm at most ${\left\|Z\right\|_{\infty}}$, by applying it to least norm lifts. The identity $D_2(Z\wedge u)=(FZ)u-ZD_1u$ proves the claim.

For the second, solve $F Y=x\in L_n$ first in ordinary Hardy space. The image $u$ of $Y$ in the quotient satisfies $D_1u=0$. Choose $v$ as in [(28.5.15)](#equation-a-single-sequence-of-moments-a-finite-complex-for-any-row), and let $V$ be its least norm lift. Then $Y-D_2V\in L_n^m$ still solves the equation and has norm at most $(1+E_n(F))\left\|Y\right\|_2$, since ${\left\|D_2\right\|}\le1$ on the Hardy spaces. This proves [(28.5.16)](#equation-a-single-sequence-of-moments-how-the-second-differential-enters).

Here we use the ordinary Hardy bound $K_{H^2}(F)\le C_\delta$. See Trent's bidisk $H^2$ corona theorem [[47]](../references.md#ref-trent-hardy). The separate [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses)–[§22.1(x)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families), also gives the Hardy bound by a boundary argument.

Combining [(28.5.6)](#equation-a-single-sequence-of-moments-the-role-of-joint-reflection) and [(28.5.16)](#equation-a-single-sequence-of-moments-how-the-second-differential-enters), a uniform bound in [(28.5.15)](#equation-a-single-sequence-of-moments-a-finite-complex-for-any-row) over all normalized rows of length $m$ and all $n$ is equivalent to the uniform corona assertion for that same length. By [(28.5.1)](#equation-a-single-sequence-of-moments) it suffices to use the rows $F\circ\Phi$. One may alternatively use $(h,F\circ\Phi)$ since the upper norm is then at most $\sqrt2$ and the inequality in [(28.5.16)](#equation-a-single-sequence-of-moments-how-the-second-differential-enters) uses $1+\sqrt2 E_n$ in place of $1+E_n$.

<a id="subsection-a-single-sequence-of-moments-a-positive-matrix-of-order"></a>

### (xvi) A positive matrix of order $n$

When $m=2$, the map $D_2$ is

$$
d\ \longmapsto\
        \begin{pmatrix}-f_2(J,B)d\\ f_1(J,B)d\end{pmatrix}.
$$

 It maps onto the kernel of $D_1$ and is injective, since some $f_j(J,B)$ is invertible. Thus [(28.5.15)](#equation-a-single-sequence-of-moments-a-finite-complex-for-any-row) with $E_n\le 1/c$ is exactly [(28.5.3)](#equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients-2). This proves the first two assertions of [Theorem 28.5.2](#theorem-an-inverse-matrix-of-taylor-coefficients). For comparison, ordinary Hardy division for a lift of an arbitrary target descends to the quotient with the same bound. Duality in that quotient gives the row inequality stated in [§28.5(i)](#subsection-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients).

**Restricting the coefficients.** Here is a reduction valid at every row length. We may assume $F(0)=(a,0,\ldots,0)$, $a>0$, after a constant unitary. Set

$$
b(z)=((1-iz)/2)^d,\qquad
  Q_r(z,w)=F\big(b(z)A_{-r}(-iz),b(z)w\big),
  \qquad W_r=Q_r+Q_r^\#-F(0).
$$

 At each $z$ one of $|b(z)|,|b^\#(z)|$ is at most $2^{-d/2}$. The corresponding term differs from $F(0)$ by at most $2\cdot 2^{-d/2}$, by Schwarz's lemma applied on radial disks. Taking $d$ large gives $\delta/2\le|W_r|\le2$ and $W_r^\#=W_r$.

A uniform bound for normalized real polynomial data gives one for $W_r$ by dilation, uniform polynomial approximation on ${\overline{\mathbb D}^{\,2}}$, normalization and normal limits. The constants may use a smaller fixed lower bound, for instance $\delta/8$. Finally $W_r(iA_r(z),w)\to F(z,w)$ locally uniformly as $r\uparrow1$. Another normal limit proves the assertion. For real polynomial rows [(28.5.4)](#equation-a-single-sequence-of-moments-the-part-of-the-problem-encoded) and [§28.5(iii)](#subsection-a-single-sequence-of-moments-the-role-of-joint-reflection) give the needed cost from [(28.5.16)](#equation-a-single-sequence-of-moments-how-the-second-differential-enters) directly. $\square$

<a id="subsection-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small-samples"></a>

### (xvii) One increasing curve and arbitrarily small samples

On $-1<x\le0$ set

$$
g(x)=\sum_{k\ge1} b_k\frac{x}{1-kx}.
$$

 This function is smooth from the left at zero and satisfies $g(0)=0$. More explicitly, for $j\ge1$,

$$
g^{(j)}(x)=j!\sum_k \frac{b_k k^{j-1}}{(1-kx)^{j+1}}>0,
            \qquad 0<g'(x)<\eta .
$$

 The convergence up to zero follows from the finite moments. Its Taylor series there is $\gamma$, of radius zero since the support of the positive masses is unbounded. It also extends to a Pick function on the upper half-plane, as each real fractional linear summand preserves that half-plane and the series converges locally uniformly.

Fix $n$ and use points $x_l=-l t$, $1\le l\le n$, where $0<t<1/n$. Write $E=\{(x_l,g(x_l))\}$ and let $L_E$ consist of the functions vanishing at $E$. Then

<a id="equation-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small"></a>

$$
K_{L_n}(F)\le\liminf_{t\downarrow0}K_{L_E}(F).
\tag{28.5.17}
$$

 Indeed, take the successive divided differences of $u(x,g(x))$ at the first $j+1$ points, $0\le j<n$. These functionals converge in operator norm to the components of $R_n$. For fixed $n$, Taylor remainders are uniform on the Hardy unit ball by interior Cauchy estimates and the derivative bounds for $g$. The limiting map is surjective, so any target in its kernel has norm-convergent approximations in the varying kernels. Bounded solutions along a minimizing subsequence pass to a weak limit. This proves [(28.5.17)](#equation-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small).

<a id="subsection-a-single-sequence-of-moments-what-remains-for-ordered-real-points"></a>

### (xviii) What remains for ordered real points

In the formulation using distinct points, replace $K$ in [(28.5.2)](#equation-a-single-sequence-of-moments-an-inverse-matrix-of-taylor-coefficients) by

$$
K_{lr}=\frac{1}{(1-x_l x_r)(1-g(x_l)g(x_r))}.
$$

 Replace $f_i(J,B)$ by the diagonal matrix $A_i={\operatorname{diag}}(f_i(x_l,g(x_l)))$. Evaluation is onto by univariate interpolation, and the Gram matrix of the evaluation functionals is $K$. Thus the same quotient and lifting arguments apply.

For example, a full proof for pairs would follow from

<a id="equation-a-single-sequence-of-moments-what-remains-for-ordered-real-points"></a>

$$
\sum_i A_i^* K^{-1} A_i\ge c_\delta^2 K^{-1}
\tag{28.5.18}
$$

 for $\delta\le|F|\le1$, all $n$ and arbitrarily small $t>0$ for each fixed $F,n$. Necessity follows by wedging with a bounded solution. Sufficiency follows by [(28.5.17)](#equation-a-single-sequence-of-moments-one-increasing-curve-and-arbitrarily-small), [(28.5.16)](#equation-a-single-sequence-of-moments-how-the-second-differential-enters) for the value quotient, and [(28.5.6)](#equation-a-single-sequence-of-moments-the-role-of-joint-reflection). In [(28.5.18)](#equation-a-single-sequence-of-moments-what-remains-for-ordered-real-points) all first coordinates and all second coordinates have the same strict ordering, and all the sample points may lie in any prescribed neighborhood of the origin. The corresponding criterion for longer rows is [(28.5.15)](#equation-a-single-sequence-of-moments-a-finite-complex-for-any-row) with these substitutions.

**Why a pointwise approximation is insufficient.** For fixed $F,n$, every diagonal entry of $A_i$ tends to $f_i(0,0)$. But $K$ tends to a rank-one matrix. After passing to divided differences, the action converges to the full triangular matrix $f_i(J,B)$, retaining its higher Taylor coefficients. Replacing each diagonal matrix by its limit before measuring the error in the quotient norm would discard precisely these terms.

The construction proves equivalences and an exact recovery of the cost. The unresolved step is a dimension-independent bound in [(28.5.15)](#equation-a-single-sequence-of-moments-a-finite-complex-for-any-row), or [(28.5.18)](#equation-a-single-sequence-of-moments-what-remains-for-ordered-real-points) in the two-entry case.

<a id="section-approximate-squares-and-cubes"></a>

## 28.6. Approximate squares and cubes

The scalar modulus compares distance from the algebra with simultaneous errors for the square and the cube. The distinction between boundary distance and distance on the closed bidisk is retained in the reduction to the two-entry problem.

Let $K=\overline{\mathbb D}^2$ and $A={A(\overline{\mathbb D}^2)}$, the algebra of functions continuous on $K$ and holomorphic in $\mathbb D^2$. For a continuous function $v$ set

$$
\Delta(v)=\operatorname{dist}_{C(K)}(v,A),\quad
  \Delta_\partial(v)=\operatorname{dist}_{C(\mathbb T^2)}(v|_{\mathbb T^2},A|_{\mathbb T^2}).
$$

 Define the following modulus for $0<t\le 1$

$$
{\mathcal R}(t)=\sup\left\{\Delta_\partial(v):
     v\in C(K),\ {\left\|v\right\|_{\infty}}\le1,\
                \Delta(v^2),\,\Delta(v^3)\le t\right\}.
$$

 Here the two small errors are measured on the entire closed bidisk. We prove the implication

<a id="equation-approximate-squares-and-cubes"></a>

$$
\boxed{\qquad\int_0^1{\mathcal R}(t)\,\frac{dt}{t}<\infty
             \quad\Longrightarrow\quad
       \text{the bidisk corona theorem for pairs.}\qquad}
\tag{28.6.1}
$$

 For instance, any bound $C(1+\log(1/t))^{-1-\gamma}$ with $\gamma>0$ would suffice. [§28.6(vi)](#subsection-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-pair-theorem) gives a restricted modulus for which the implication is an equivalence.

**Key calculation.** A holomorphic family of solutions for constant shifts of a row gives a trace-free matrix $B$. Its square is scalar. Its entries are combinations of the two generators with controlled coefficients. These two facts give the square and the cube estimates, respectively.

**Scope.** The finiteness of the integral in [(28.6.1)](#equation-approximate-squares-and-cubes) is open in this argument. [§28.6(xv)](#subsection-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-enters) treats analytic shifts for arbitrary row lengths, with an extra constant for lifting relations. [§28.6(xix)](#subsection-approximate-squares-and-cubes-which-conclusions-would-settle-the-problem) explains the connection to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). No solution of the general corona problem is claimed.

<a id="subsection-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a-pair"></a>

### (i) A jointly holomorphic solution for a pair

For a row $F\in A^m$ write

$$
M(F)=\inf\{{\left\|Y\right\|_{\infty}}:Y\in A^m,\ FY=1\}.
$$

 Rows multiply columns without conjugation. Norms on vectors are Euclidean and matrix norms are operator norms. The characters of $A$ are evaluations on $K$, by polynomial density and the coordinate values. Hence $M(F)$ is finite if $|F|>0$ on $K$. Its value is unchanged if one uses bounded analytic solutions on the open bidisk. Indeed dilate such a solution by $s<1$, then divide by its pairing with $F$, which tends uniformly to one as $s\uparrow1$.

<a id="lemma-a-jointly-holomorphic-solution-for-a-pair"></a>

#### Lemma 28.6.1.

 Let $m=2$, $0<\delta\le1$ and $\delta\le |F|\le2$ on $K$. Suppose

<a id="equation-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a"></a>

$$
0<r\le\delta/8,\qquad
          \sup_{|\lambda|_\infty\le r} M(F+\lambda)\le M_0 .
\tag{28.6.2}
$$

 Here $|\lambda|_\infty$ denotes the maximum coordinate modulus of a constant row. There is a holomorphic map $Y:\{|\lambda|_\infty<r\}\to A^2$ satisfying

<a id="equation-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a-2"></a>

$$
(F+\lambda)Y(\lambda)=1,\qquad
       \sup_{|\lambda|_\infty\le r/2}{\left\|Y(\lambda)\right\|_{\infty}}
                                             \le C_\delta M_0.
\tag{28.6.3}
$$

 One may prescribe $Y(0)$ to be any solution of norm at most $C_0 M_0$, increasing the constant in [(28.6.3)](#equation-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a-2) by a factor depending on $C_0$.

**The scalar class.** Write $F_\lambda=F+\lambda$, $J_\lambda=(-f_2-\lambda_2, f_1+\lambda_1)^{\mathsf T}$, and

$$
p=F^*/|F|^2,\qquad
               p_\lambda=\frac p{1+\lambda p}\in C(K)^2 .
$$

 Then $F_\lambda p_\lambda=1$ and ${\left\|p_\lambda\right\|_{\infty}}\le2/\delta$. For any algebra solution $Z$ at $\lambda$, we have

$$
Z=p_\lambda+J_\lambda b_\lambda,\qquad
                   b_\lambda=\det(p_\lambda,Z).
$$

 The determinant here has the indicated columns.

<a id="subsection-approximate-squares-and-cubes-lifting-the-taylor-coefficients-separately"></a>

### (ii) Lifting the Taylor coefficients separately

Two solutions differ by $J_\lambda a$ for $a\in A$. Indeed the scalar $a$ is their determinant, taken in the appropriate order. Thus

$$
u(\lambda)=[b_\lambda]\in{\mathcal X}=C(K)/A
$$

 is independent of the solution and ${\left\|u(\lambda)\right\|}\le2M_0/\delta$. It is holomorphic. Locally one may use a fixed column $Z_0$ solving at a point $\lambda_0$ and divide it by $1+(\lambda-\lambda_0)Z_0$ via a geometric series in $A$.

The Taylor coefficients $u_\alpha$ at zero satisfy ${\left\|u_\alpha\right\|}\le(2M_0/\delta)\, r^{-|\alpha|}$. Choose continuous representatives $b_\alpha$ bounded by twice these bounds. At zero, if a column has been prescribed, take its determinant with $p$ as $b_0$. Now

$$
b(\lambda)=\sum_{\alpha\ge0} b_\alpha\lambda^\alpha,
       \qquad Y(\lambda)=p_\lambda+J_\lambda b(\lambda).
$$

 The series is normally convergent in $C(K)$, with norm at most $C_\delta(1+C_0)M_0$ on the smaller polydisk. Since $b(\lambda)$ represents $u(\lambda)$, the column $Y(\lambda)$ lies in $A^2$. Holomorphy there follows by closedness. This proves [(28.6.3)](#equation-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a-2), using $M_0\ge1/2$. $\square$

**Analytic shifts.** For $V\in A^2$ with ${\left\|V\right\|_{\infty}}\le r/4$, evaluate $Y(\lambda)(x)$ at $\lambda=V(x)$. This gives a column $Y_V\in A^2$ solving the perturbed equation, and Cauchy's estimate gives

$$
{\left\|Y_V-Y(0)\right\|_{\infty}}\le C_\delta(1+C_0)M_0{\left\|V\right\|_{\infty}}/r .
$$

 Prescribing a near-minimizer at zero bounds $M(F+V)-M(F)$ from above. For the reverse inequality take a near-minimizer $Z$ at $V$. Write $Z-Y_V=J_V a$, where ${\left\|a\right\|_{\infty}}\le C_\delta M_0$ by the pointwise lower bound on $|J_V|$. Use $Y(0)+J_0a$ at zero. This proves

<a id="equation-approximate-squares-and-cubes-lifting-the-taylor-coefficients-separately"></a>

$$
|M(F+V)-M(F)|\le C_\delta M_0{\left\|V\right\|_{\infty}}/r .
\tag{28.6.4}
$$

 The algebra-valued substitution is justified by the uniformly convergent Taylor series on the smaller polydisk.

<a id="subsection-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors"></a>

### (iii) The two simultaneous approximation errors

Suppose $\delta\le |F|\le2$ on $K$, $m=2$, and [(28.6.2)](#equation-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a) holds with $M_0=2M$, where $M=M(F)$ is sufficiently large in terms of $\delta$. Constants in [§28.6(iii)](#subsection-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors)–[§28.6(ix)](#subsection-approximate-squares-and-cubes-one-symbol-for-a-growing-range-of-powers) can depend on $\delta$. For continuous $u$ on $K$ set

$$
{\mathsf d}(u)=\sup_{\psi}\operatorname{dist}_{C({\mathbb T})}
                \big((u\circ\psi)|_{{\mathbb T}},{A({\overline{\mathbb D}})}|_{\mathbb T}\big),
$$

 over pairs $\psi$ of disk algebra functions with values in $K$ on the closed disk. Constants are allowed.

<a id="proposition-the-two-simultaneous-approximation-errors"></a>

#### Proposition 28.6.2.

 There are a function $v\in C(K)$ and $P_0,Q_0\in A$ such that

<a id="equation-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors"></a>

$$
\begin{aligned}
  &{\left\|v\right\|_{\infty}}\le1/2,\qquad \Delta_\partial(v)\ge c r,\\
  &\boxed{\quad{\left\|v^2-P_0\right\|_{\infty}}\le C r/M,\qquad
          {\left\|v^3-Q_0\right\|_{\infty}}\le C/M,\quad}\\
  &{\mathsf d}(v)+\max_{i=1,2}\Delta(f_i v)\le C r/M .
\end{aligned}
\tag{28.6.5}
$$

 In particular ${\left\|Q_0^2-P_0^3\right\|_{\infty}}\le C'/M$. All powers $v^j$, $j\ge2$, have distance at most $C'/M$ from $A$, with the same constant. For large $M$ this follows by taking powers of $P_0$ and using $Q_0$ once for odd $j$. The approximation errors form a bounded geometric sum since ${\left\|P_0\right\|_{\infty}}\le1/2$.

**Starting point.** Choose a solution $Y_*$ with ${\left\|Y_*\right\|_{\infty}}\le2M$. Rotate its entries to form a row $L=(-Y_{*,2},Y_{*,1})/M$. For rows $u,w$ of length two write $u\wedge w=u_1 w_2-u_2 w_1$. Then

<a id="equation-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors-2"></a>

$$
F\wedge L=1/M,\qquad h=L p,\qquad R=L-hF,\qquad
          {\left\|h\right\|_{\infty}}\le2/\delta,\quad{\left\|R\right\|_{\infty}}\le1/(\delta M).
\tag{28.6.6}
$$

 The last inequality is the formula for the norm of the orthogonal component of $L$ relative to $F$.

<a id="subsection-approximate-squares-and-cubes-why-the-distance-is-large"></a>

### (iv) Why the distance is large

For $a\in A$ the row $L-a F$ has determinant $1/M$ with $F$. Rotating its entries back and multiplying by $M$ gives an algebra solution. Hence ${\left\|L-aF\right\|_{\infty}}\ge1$. By the maximum principle for this row and [(28.6.6)](#equation-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors-2),

<a id="equation-approximate-squares-and-cubes-why-the-distance-is-large"></a>

$$
1\le 2\left\|h-a\right\|_{C(\mathbb T^2)}+1/(\delta M),\qquad
                             \Delta_\partial(h)\ge1/4 .
\tag{28.6.7}
$$

 Here and below a norm marked by a set is restricted to that set.

We also have ${\mathsf d}(h)\le C/M$. For a disk $\psi$ in the definition, $F\circ\psi$ has a disk algebra solution $Z$ of norm at most $C(\delta)$ by Carleson's theorem [[11]](../references.md#ref-carleson-corona). As in [§28.6(i)](#subsection-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a-pair), use a dilation and division to obtain a continuous solution on the closed disk. The analytic function $(L\circ\psi)Z$ differs from $h\circ\psi$ by $(R\circ\psi)Z$ on the whole disk. This gives the assertion and also gives the same error for maps into the open bidisk when bounded analytic approximants are used throughout the open disk.

**Differentiating the shifted solutions.** Prescribe $Y(0)=Y_*$ in [Lemma 28.6.1](#lemma-a-jointly-holomorphic-solution-for-a-pair). For $L(\lambda)=(-Y_2(\lambda),Y_1(\lambda))/M$,

$$
(F+\lambda)\wedge L(\lambda)=1/M .
$$

 Use $L=L(0)$ and denote the first and second derivative rows at zero by $L_i,L_{ij}$, respectively. Let $D$ be the matrix with rows $L_1,L_2$. Cauchy's estimates give

$$
{\left\|D\right\|_{\infty}}\le C/r,\qquad {\left\|L_{ij}\right\|_{\infty}}\le C/r^2 .
$$

 With $e_i$ the coordinate rows, differentiation yields

<a id="equation-approximate-squares-and-cubes-why-the-distance-is-large-2"></a>

$$
e_i\wedge L+F\wedge L_i=0,\qquad
   e_i\wedge L_j+e_j\wedge L_i+F\wedge L_{ij}=0 .
\tag{28.6.8}
$$

 These identities hold in $A$. We use no derivative of a minimizing column.

<a id="subsection-approximate-squares-and-cubes-using-both-orders-of-differentiation"></a>

### (v) Using both orders of differentiation

The first identity in [(28.6.8)](#equation-approximate-squares-and-cubes-why-the-distance-is-large-2), entry by entry, gives

$$
L=F{\operatorname{adj}} D,\qquad T=\tfrac12{\operatorname{tr}} D,\qquad
                B=T I-D,\qquad {\operatorname{adj}} D=T I+B.
$$

 The trace of $B$ is zero. Put $u=h-T$. Then

<a id="equation-approximate-squares-and-cubes-using-both-orders-of-differentiation"></a>

$$
FB=uF+R,\qquad
        B^2=P I,\qquad
            P=(D_{11}-D_{22})^2/4+D_{12}D_{21}.
\tag{28.6.9}
$$

 Multiplying again by $B$ gives

$$
(P-u^2)F=uR+RB,\qquad
             {\left\|P-u^2\right\|_{\infty}}\le C/(M r).
$$

 This proves the square estimate before normalization.

By the second identity in [(28.6.8)](#equation-approximate-squares-and-cubes-why-the-distance-is-large-2), the three expressions $2D_{12},-2D_{21},D_{22}-D_{11}$ equal $-F\wedge L_{ij}$ for $(i,j)=(1,1),(2,2),(1,2)$, respectively. Each is $F$ times an algebra column of norm at most $C/r^2$. Using this for one factor of each term in $P$, we get

$$
P=F C_1,\qquad {\left\|C_1\right\|_{\infty}}\le C/r^3.
$$

 With $Q=FB C_1$, it follows that

$$
Q-u^3=R C_1+u(P-u^2),\qquad
                         {\left\|Q-u^3\right\|_{\infty}}\le C/(M r^3).
$$

 Taking $v=c_0 r u,\ P_0=(c_0r)^2P,\ Q_0=(c_0r)^3Q$ with $c_0>0$ sufficiently small gives the bounds on the powers and on ${\left\|v\right\|_{\infty}}$. Since $T\in A$, [(28.6.7)](#equation-approximate-squares-and-cubes-why-the-distance-is-large) gives the lower bound on $\Delta_\partial(v)$. Equation [(28.6.9)](#equation-approximate-squares-and-cubes-using-both-orders-of-differentiation) bounds the two products $f_i v$ modulo $A$, and the disk estimate follows from that for $h$. This proves [Proposition 28.6.2](#proposition-the-two-simultaneous-approximation-errors). $\square$

**An exact identity.** Taking determinants in the product of the matrix with rows $F,FB$ and the matrix with columns $C_1,BC_1$ gives $P^3-Q^2=M^{-1}\det(C_1,BC_1)$. No choice of a branch of a square root occurs in the calculation.

<a id="subsection-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-pair-theorem"></a>

### (vi) From a scalar modulus to the pair theorem

Define $\mathcal R_\delta(t)$ by the same supremum as ${\mathcal R}(t)$, requiring in addition that some $F\in A^2$ with $\delta\le |F|\le 2$ on $K$ satisfy

<a id="equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the"></a>

$$
{\mathsf d}(v)+\max_i\Delta(f_i v)\le t .
\tag{28.6.10}
$$

 The constants in [Proposition 28.6.2](#proposition-the-two-simultaneous-approximation-errors) can be fixed so that whenever its hypotheses hold,

<a id="equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-2"></a>

$$
c r\le\mathcal R_\delta(C/M)
                            \le{\mathcal R}(C/M).
\tag{28.6.11}
$$

<a id="theorem-from-a-scalar-modulus-to-the-pair-theorem"></a>

#### Theorem 28.6.3.

 The uniform bidisk corona estimate for pairs is equivalent to

<a id="equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-3"></a>

$$
\int_0^1\mathcal R_\delta(t)\,\frac{dt}{t}<\infty
                                 \quad\text{for every }\delta>0,
\tag{28.6.12}
$$

 where it suffices to test $0<\delta\le1$. The uniform estimate means that all rows of length two and norm at most one bounded below by $\delta$ admit bounded analytic solution columns of norm at most $C(\delta)$.

**Necessity.** A uniform estimate gives the same on the closed bidisk in $A$, with an arbitrarily small loss, by [§28.6(i)](#subsection-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a-pair) and scaling. If $F Y=1$ then $v=\sum_i Y_i f_i v$. Approximate the two products by algebra functions. This gives $\Delta(v)\le C(\delta)t$, so even the restricted modulus with the condition on the powers deleted is $O_\delta(t)$.

**Sufficiency.** If the pair estimate fails, for some fixed $\delta>0$ there are starting rows $F_0\in A^2$ with

$$
2\delta\le |F_0|\le1,\qquad M(F_0)\ \text{arbitrarily large}.
$$

 Indeed uniform estimates for closed bidisk data give estimates on the open bidisk by dilation and normal families. Arbitrarily large costs on the open bidisk imply arbitrarily large costs of some dilations by the same argument.

Use [(28.6.12)](#equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-3) at $\delta$. We now change each starting row only by constant rows. This ensures a compact family at each fixed starting row, even if the starting rows have unbounded degrees.

<a id="subsection-approximate-squares-and-cubes-choosing-the-shifts-by-their-cost"></a>

### (vii) Choosing the shifts by their cost

For large $x$ use the decreasing radius

$$
r(x)=\frac2c\mathcal R_\delta(C/x)+1/x ,
$$

 where $c,C$ are the constants of [(28.6.11)](#equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-2), decreased and increased as needed. By monotonicity and [(28.6.12)](#equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-3),

<a id="equation-approximate-squares-and-cubes-choosing-the-shifts-by-their-cost"></a>

$$
\sum_{j=0}^{\infty} r(2^j x)\ \longrightarrow 0
                                              \quad(x\to\infty).
\tag{28.6.13}
$$

 Indeed the terms for $j\ge1$ involving the modulus are bounded in sum by $2/(c\log2)$ times its integral from zero to $C/x$ with measure $dt/t$. The first term tends to zero by monotonicity and integrability.

Choose $M(F_0)$ large enough that the sum is less than $\delta/8$. Whenever the current row is $F$ of cost $M$, try all constant shifts $|\lambda|_\infty\le r(M)$. If one has $M(F+\lambda)>2M$, move to that row and repeat. The sum of all displacements, including any next trial, is bounded in maximum coordinate norm by [(28.6.13)](#equation-approximate-squares-and-cubes-choosing-the-shifts-by-their-cost) at $x=M(F_0)$. Thus $\delta\le|F|\le2$ throughout. The process terminates because $M$ is bounded on this compact set of shifts of the fixed starting row. For the latter fact, a column at each shift remains a solution after division by its pairing with all sufficiently nearby rows, with a bounded norm there.

At termination [Proposition 28.6.2](#proposition-the-two-simultaneous-approximation-errors) applies with $r=r(M)$. But [(28.6.11)](#equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-2) would give

$$
c\,r(M)\le \mathcal R_\delta(C/M)<c\,r(M),
$$

 a contradiction. This proves [(28.6.12)](#equation-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-3) implies the pair theorem. Since $\mathcal R_\delta\le{\mathcal R}$, it proves [(28.6.1)](#equation-approximate-squares-and-cubes) as well. $\square$

**What the argument needs.** The actual cost of an individual shift can grow very rapidly. Summability over the successive doublings is the reason for the integral in [(28.6.1)](#equation-approximate-squares-and-cubes). Merely knowing ${\mathcal R}(t)\to0$ does not give [(28.6.13)](#equation-approximate-squares-and-cubes-choosing-the-shifts-by-their-cost) by this calculation.

<a id="subsection-approximate-squares-and-cubes-a-formulation-using-only-two-analytic-inputs"></a>

### (viii) A formulation using only two analytic inputs

For $0<s<1$ define

<a id="equation-approximate-squares-and-cubes-a-formulation-using-only-two-analytic"></a>

$$
{\mathcal E}(s)=\sup_{\substack{P,Q\in A,\ {\left\|P\right\|_{\infty}},{\left\|Q\right\|_{\infty}}\le1\\
                                {\left\|Q^2-P^3\right\|_{\infty}}\le s}}
                       \Delta_\partial\left(
                    \frac{\bar P Q}{|P|^2+s^{2/3}}\right).
\tag{28.6.14}
$$

 Thus the input is an analytic map into a neighborhood of the plane curve $y^2=x^3$. The expression in parentheses is continuous everywhere on $K$. For small $t,s>0$, with absolute constants,

<a id="equation-approximate-squares-and-cubes-a-formulation-using-only-two-analytic-2"></a>

$$
\begin{aligned}
     {\mathcal R}(t)&\le C t^{1/6}+C{\mathcal E}(Ct),\\
     {\mathcal E}(s)&\le C{\mathcal R}(C s^{1/3}).
\end{aligned}
\tag{28.6.15}
$$

 Consequently [(28.6.1)](#equation-approximate-squares-and-cubes) can equivalently use ${\mathcal E}$ as its hypothesis.

**Proof of the comparison.** Put $\tau=s^{1/3}$ and $u=\bar P Q/(|P|^2+\tau^2)$. We have $|Q|\le |P|^{3/2}+\tau^{3/2}$, so ${\left\|u\right\|_{\infty}}\le2$. On $|P|\le\tau$, $|u|\le2\sqrt\tau$. On $|P|>\tau$, write $u=(Q/P)\,b$ with $b=|P|^2/(|P|^2+\tau^2)$. Then

$$
|(Q/P)^2-P|\le\tau^3/|P|^2,\qquad
           |1-b|\le \tau^2/|P|^2,\qquad |Q/P|\le2\sqrt{|P|}.
$$

 These inequalities give $|u^2-P|\le C\tau$ on both sets. Also $|Pu-Q|\le C\tau^{3/2}$. Hence $|u^3-Q|\le C\tau$, giving the second estimate by scaling.

For the first one take $v$ as in [§28.6](#section-approximate-squares-and-cubes) and choose analytic approximants to its powers with errors at most $2t$. Use $v'=v/2$ and divide the approximants by 4 and 8 to obtain $P,Q$ of norm at most one and defect at most $s=Ct$. When $|P|\le\tau$, both $v'$ and $u$ are $O(\sqrt\tau)$. Otherwise $|Pv'-Q|\le Ct$ gives $|v'-Q/P|\le Ct/\tau$, and $|Q/P-u|\le2\sqrt\tau$. This proves the first estimate. A power change of variable preserves finiteness of the integral at zero. $\square$

<a id="subsection-approximate-squares-and-cubes-one-symbol-for-a-growing-range-of-powers"></a>

### (ix) One symbol for a growing range of powers

The centering by $T$ in [(28.6.9)](#equation-approximate-squares-and-cubes-using-both-orders-of-differentiation) gives an approximate square and cube. There is also information before centering.

<a id="theorem-one-symbol-for-a-growing-range-of-powers"></a>

#### Theorem 28.6.4. (conditional)

 If the pair estimate fails, there are a fixed $\delta>0$, rows $F\in A^2$ with $\delta\le|F|\le2$, and continuous $h$ on $K$ along a sequence $M=M(F)\to\infty$, such that

<a id="equation-approximate-squares-and-cubes-one-symbol-for-a-growing-range"></a>

$$
\begin{aligned}
     &{\left\|h\right\|_{\infty}}\le1,\qquad \Delta_\partial(h)\ge1-C/M,
                 \qquad {\mathsf d}(h)\le C/M,\\
     &\max_i\Delta(f_i h^j)
             \ \le\ \frac{C}{M}
                    \big[C\mathcal L(M)\big]^{j-1}\quad(j\ge1),\\
     &\mathcal L(x)=(1+\log x)(1+\log(1+\log x))^2 .
 \end{aligned}
\tag{28.6.16}
$$

 In particular the errors are at most $M^{-1+b+o(1)}$ uniformly for $1\le j\le b\log M/\log\log M$ with any fixed $0<b<1$. At the same rows, [Proposition 28.6.2](#proposition-the-two-simultaneous-approximation-errors) applies with $r=1/\mathcal L(M)$.

**Choice of rows.** Repeat the shift procedure in [§28.6(vii)](#subsection-approximate-squares-and-cubes-choosing-the-shifts-by-their-cost) using the last radius. The convergence in [(28.6.13)](#equation-approximate-squares-and-cubes-choosing-the-shifts-by-their-cost) holds by the integral test, so we get rows satisfying [(28.6.2)](#equation-approximate-squares-and-cubes-a-jointly-holomorphic-solution-for-a) with $M_0=2M$. The construction controls constant shifts only, and [Lemma 28.6.1](#lemma-a-jointly-holomorphic-solution-for-a-pair) supplies a joint solution.

**Centering the initial column.** Start with $h_0=Lp$ from [(28.6.6)](#equation-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors-2). Its distance $D=\Delta_\partial(h_0)$ lies between $1/4$ and $2/\delta$. Choose $a\in A$ with $\left\|h_0-a\right\|_{C(\mathbb T^2)}\le D+1/M$. Then ${\left\|a\right\|_{\infty}}\le 4/\delta+1$ by the maximum principle. We need an upper bound for $h_0-a$ on all of $K$, even though this last choice was made on $\mathbb T^2$. This follows from the disk estimate in [§28.6(iv)](#subsection-approximate-squares-and-cubes-why-the-distance-is-large).

<a id="subsection-approximate-squares-and-cubes-the-matrix-produces-all-powers"></a>

### (x) The matrix produces all powers

Indeed on a disk $\psi(t)=(\phi_z(t),\phi_w(t))$ through $(z,w)\in\mathbb D^2$, with both $\phi$'s disk automorphisms taking zero to the indicated points, $h_0\circ\psi$ is within $C/M$ of an analytic function on the closed disk. Apply the maximum principle after subtracting $a\circ\psi$ and use continuity. It follows that

$$
{\left\|h_0-a\right\|_{\infty}}\le D+C_2/M .
$$

 Put $d=D+C_2/M$, $h=(h_0-a)/d$. The first line of [(28.6.16)](#equation-approximate-squares-and-cubes-one-symbol-for-a-growing-range) holds by construction. With $D_1={\operatorname{adj}} D_{\rm mat}$, where $D_{\rm mat}$ is the matrix denoted by $D$ in [§28.6(iv)](#subsection-approximate-squares-and-cubes-why-the-distance-is-large), let $H=(D_1-a I)/d$. Then

$$
H\in A^{2\times2},\qquad {\left\|H\right\|_{\infty}}\le C/r,\qquad
          FH=hF+R/d .
$$

 By expanding the difference successively,

$$
F H^j-h^j F
          =\sum_{\ell=0}^{j-1} h^{j-1-\ell}(R/d)\,H^\ell .
$$

 The norm is at most $(C/M)(C'/r)^{j-1}$ by a geometric sum with $C'/r\ge2$. Since $FH^j$ is analytic, this proves [(28.6.16)](#equation-approximate-squares-and-cubes-one-symbol-for-a-growing-range). Taking logarithms gives the stated growing range. $\square$

**A finite list is enough.** It would suffice, for each $\delta$, to find $k<\infty$ and $\eta>0$ such that for every $F$ as here and ${\left\|h\right\|_{\infty}}\le1,\ \Delta_\partial(h)\ge1-\eta$, one has

$$
\max\left\{{\mathsf d}(h),\
                  \max_{i,\ 1\le j\le k}\Delta(f_i h^j)\right\}
                          \ge\eta .
$$

 Conversely, a uniform bound for $M(F)$ gives this statement with $k=1$, as in [§28.6(vi)](#subsection-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-pair-theorem). The question with finitely many powers is a different sufficient condition from [(28.6.1)](#equation-approximate-squares-and-cubes).

The matrix argument works directly on the closed bidisk. The related constrained disk argument appears in [§38.1](power-tests-and-norming-laws.md#section-powers-and-measures).

<a id="subsection-approximate-squares-and-cubes-when-opposite-signs-cannot-occur"></a>

### (xi) When opposite signs cannot occur

The square estimate has a geometric consequence which needs no estimate on the cube.

<a id="theorem-when-opposite-signs-cannot-occur"></a>

#### Theorem 28.6.5.

 Let $v\in C(K)$, ${\left\|v\right\|_{\infty}}\le1$, $P\in A$, and ${\left\|v^2-P\right\|_{\infty}}\le t$ with $0<t<1/32$. For $x\in\mathbb D^2$ with $|P(x)|>2t$, choose the square root $H(x)$ of $P(x)$ closest to $v(x)$. If $H$ is constant on each fiber $P^{-1}(y)\cap\mathbb D^2$ with $|y|>2t$, then

<a id="equation-approximate-squares-and-cubes-when-opposite-signs-cannot-occur"></a>

$$
\boxed{\quad
                 \Delta(v)\le C\sqrt t\,(1+\log(1/t)).
                          \quad}
\tag{28.6.17}
$$

 In particular connectedness of every such fiber suffices. The estimate applies in any polydisk of fixed finite dimension.

**Why the sign is well defined.** For $a^2=P(x)$,

$$
|v(x)-a|\,|v(x)+a|\le t,\qquad
       \max\{|v(x)-a|,|v(x)+a|\}\ge\sqrt{|P(x)|}.
$$

 Thus one of the distances is at most $t/\sqrt{|P(x)|}$ and the other is larger. The chosen root is locally a holomorphic branch. On each connected component of a fiber it is constant.

**Passage to one variable.** The constant case of $P$ follows immediately from the preceding inequalities or the smallness of $v$. Otherwise $\Omega=P(\mathbb D^2)$ is a bounded plane domain by the open mapping theorem. Under the hypothesis, $H=h\circ P$ for a holomorphic square root $h$ on $\Omega\cap\{|y|>2t\}$. Indeed the restriction of $P$ is an open surjection there, so $h$ is continuous, and locally it is one of the two analytic square roots. There is no requirement that $\Omega$ be simply connected.

<a id="subsection-approximate-squares-and-cubes-an-approximation-on-an-ordinary-disk"></a>

### (xii) An approximation on an ordinary disk

By uniformization $\Omega$ has a holomorphic universal cover $\pi:{\mathbb D}\to\Omega$. The cover cannot be the plane or sphere since $\Omega$ is bounded. Lift $P$ to $\phi:\mathbb D^2\to{\mathbb D}$, possible by simple connectivity of the bidisk. We have $\pi\circ\phi=P$ and ${\left\|\pi\right\|_{\infty}}\le2$.

Take a smooth cutoff $\chi$ equal to zero on $[0,3]$ and one on $[4,\infty)$, with values in $[0,1]$. The smooth disk function

$$
U=\chi(|\pi|/t)\,h(\pi)
$$

 is defined by zero where the cutoff vanishes. We have

$$
{\left\|v-U\circ\phi\right\|_{\infty}}\le C\sqrt t
$$

 on the open bidisk. This follows from the sign estimate on $|P|\ge4t$ and the bounds for both terms elsewhere.

<a id="lemma-wirtinger-derivatives-on-the-transition-support"></a>

#### Lemma 28.6.6. Wirtinger derivatives on the transition support

 Write $\partial,{\bar\partial}$ for the scalar Wirtinger derivatives on the disk and $g={\bar\partial} U$. They give, on the support of $g$ and its derivatives,

$$
3t\le|\pi|\le4t,\quad |g|\le C|\pi'|/\sqrt t,\qquad
                      |\partial g|\le C|\pi'|^2/t^{3/2}.
$$

 Use $|h'(\pi)|=1/(2\sqrt{|\pi|})$ and $\partial\overline{\pi'}=0$. Let $L=\log(5/t^2)$ and put

$$
\Phi=L^{-1}\log\frac{t^2+|\pi|^2}{t^2}\in[0,1],\qquad
       \partial{\bar\partial}\Phi=
                 \frac{t^2|\pi'|^2}{L(t^2+|\pi|^2)^2}.
$$

 It follows everywhere that

<a id="equation-approximate-squares-and-cubes-an-approximation-on-an-ordinary-disk"></a>

$$
|g|^2\le C t L\,\partial{\bar\partial}\Phi,\qquad
       |\partial g|\le C\sqrt t L\,\partial{\bar\partial}\Phi .
\tag{28.6.18}
$$

 [§28.6(xiii)](#subsection-approximate-squares-and-cubes-controlling-the-boundary-and-the-interior) proves the needed disk estimate. It yields a bounded analytic $G$ with ${\left\|U-G\right\|_{\infty}}\le C\sqrt t L$. Thus $G\circ\phi$ approximates $v$ with this order of error. Dilation into the open bidisk and continuity of $v$ up to the boundary then give [(28.6.17)](#equation-approximate-squares-and-cubes-when-opposite-signs-cannot-occur).

<a id="subsection-approximate-squares-and-cubes-controlling-the-boundary-and-the-interior"></a>

### (xiii) Controlling the boundary and the interior

First dilate $U,\Phi$ slightly, so they are smooth on the closed disk. Inequalities [(28.6.18)](#equation-approximate-squares-and-cubes-an-approximation-on-an-ordinary-disk) are preserved under this change, with $g$ the barred derivative of the dilated function. Write $\ell=\log(1/|z|^2)$, use area divided by $\pi$ and arc length divided by $2\pi$. By the Green formula, for $a\in H^2$,

$$
\int_{\mathbb D} (|a|^2+|a'|^2+|a|^2\partial{\bar\partial}\Phi)\ell\,dA
                                                    \le C\left\|a\right\|_2^2.
$$

 For the last term use $\partial{\bar\partial}(\mathrm e^\Phi|a|^2)=  \mathrm e^\Phi(|a'+a\partial\Phi|^2+|a|^2\partial{\bar\partial}\Phi)$. The other terms use radial means and the formula for $|a|^2$. One may first use smaller disks and pass to the limit.

For an analytic polynomial $b$, Stokes and integration by parts using $\partial\ell=-1/z$ give

$$
\int_{\mathbb T} z b U\,dm=\int_{\mathbb D} b g\,dA
                         =\int_{\mathbb D}\partial(z b g)\ell\,dA.
$$

 Factor $b=a_1a_2$ with $\left\|a_1\right\|_2\left\|a_2\right\|_2=\left\|b\right\|_1$, using the square root of the outer factor and assigning any inner factor to $a_1$. The terms with $g$ are bounded by $C\sqrt{t L}\left\|b\right\|_1$ by Cauchy–Schwarz and the estimate above applied to the two factors. The term with $\partial g$ is bounded by $C\sqrt t L\left\|b\right\|_1$ using [(28.6.18)](#equation-approximate-squares-and-cubes-an-approximation-on-an-ordinary-disk).

Hahn–Banach supplies an $L^\infty$ function on the circle with these same pairings and norm at most $C\sqrt t L$. Subtract it from the boundary values of $U$. The result has no negative coefficients, so its Poisson extension is a bounded holomorphic function $G$. The harmonic extension of the subtracted term has the stated small norm. The difference between $U$ and the harmonic extension of its own values is bounded by $C\sqrt t L$ by the Green formula at each point, since $|\partial{\bar\partial} U|\le C\sqrt t L\,\partial{\bar\partial}\Phi$ and $0\le\Phi\le1$. This proves the disk estimate. Remove dilation by a normal limit. $\square$

<a id="subsection-approximate-squares-and-cubes-how-much-variation-a-fiber-must-carry"></a>

### (xiv) How much variation a fiber must carry

More generally, let $\pi_0:\mathbb D^2\to\Omega$ be a holomorphic surjection onto a bounded plane domain with connected fibers. Suppose $a$ is holomorphic on $\Omega$ and

$$
|v^2-a\circ\pi_0|\le t\quad\text{on }\mathbb D^2.
$$

 Then [(28.6.17)](#equation-approximate-squares-and-cubes-when-opposite-signs-cannot-occur) still holds. Indeed the sign is constant on each fiber of $\pi_0$ over $|a|>2t$. It gives a holomorphic square root of $a$ on this portion of $\Omega$. Use a universal covering of $\Omega$, lift $\pi_0$, and use $a$ composed with the covering map in [(28.6.18)](#equation-approximate-squares-and-cubes-an-approximation-on-an-ordinary-disk). This proof also works with a Riemann surface having a disk as its universal cover.

**Application to a hypothetical failure.** For the rows of [Theorem 28.6.4](#theorem-one-symbol-for-a-growing-range-of-powers), take $v,P_0$ from [Proposition 28.6.2](#proposition-the-two-simultaneous-approximation-errors) and $r=1/\mathcal L(M)$. There is a fixed $c_1>0$ such that for all sufficiently large $M$,

<a id="equation-approximate-squares-and-cubes-how-much-variation-a-fiber-must"></a>

$$
\inf_{\pi_0,a}{\left\|v^2-a\circ\pi_0\right\|_{\infty}}
                   \ \ge\ \frac{c_1 r^2}{(1+\log(1/r))^2}.
\tag{28.6.19}
$$

 Indeed, taking $t$ equal to the right side, [(28.6.17)](#equation-approximate-squares-and-cubes-when-opposite-signs-cannot-occur) would give less than $cr$ for small enough $c_1$, contrary to [(28.6.5)](#equation-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors). The square $P_0$ has distance at least half this bound from all such factorizations by [(28.6.5)](#equation-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors).

Also, there are two points $x,x'\in\mathbb D^2$ with

$$
P_0(x)=P_0(x')=y,\qquad
       |y|>2t,\qquad |v(x)-v(x')|\ge\sqrt{|y|}.
$$

 Indeed apply [Theorem 28.6.5](#theorem-when-opposite-signs-cannot-occur) with the same $t$. Its sign condition has to fail since $C r/M<t$ at large $M$. At points with opposite signs the two errors are at most $t/\sqrt{|y|}$ each. Thus the displayed separation follows.

**Limitation.** A holomorphic square can have disconnected fibers. For example $P_0=z^2$ has opposite choices for $v=z$. The more general factorization deals with that example using $\pi_0=z$. The existence of a suitable factorization at the scale of [(28.6.19)](#equation-approximate-squares-and-cubes-how-much-variation-a-fiber-must) has not been proved in general.

<a id="subsection-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-enters"></a>

### (xv) How the cost of lifting relations enters

Here $A$ may denote the bidisk algebra or ${H^\infty}(\mathbb D^2)$. For a solvable row $R\in A^m$, $m\ge2$, define

$$
\kappa_2(R)=
    \sup_{\substack{v\in A^m,\ Rv=0\\ {\left\|v\right\|_{\infty}}\le1}}
         \inf_{\substack{Z\in A\otimes\bigwedge^2\mathbb C^m\\
                                \iota_R Z=v}}{\left\|Z\right\|_{\infty}} ,
$$

 where $\iota_R(a\wedge b)=(Ra)b-(Rb)a$, with Euclidean exterior norms. Thus ${\left\|\iota_R\right\|}\le{\left\|R\right\|_{\infty}}$ and $\kappa_2(R)\le M(R)$, by taking $Z=Y\wedge v$ when $RY=1$. For two entries and $|R|\ge\delta$, one has $\kappa_2(R)\le1/\delta$ by division in the one-dimensional kernel, as in [§28.6(ii)](#subsection-approximate-squares-and-cubes-lifting-the-taylor-coefficients-separately).

<a id="theorem-how-the-cost-of-lifting-relations-enters"></a>

#### Theorem 28.6.7.

 For a row $F\in A^m$ suppose that

<a id="equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations"></a>

$$
M(F+\lambda)\le M_0,\qquad \kappa_2(F+\lambda)\le K_0
                                      \quad(|\lambda|_\infty\le r)
\tag{28.6.20}
$$

 where $M_0<\infty,\ K_0\ge1,\ 0<r\le1$. Put $s=\min\{r,c_m/K_0\}$. There is a holomorphic solution $Y(\lambda)\in A^m$ of $(F+\lambda)Y(\lambda)=1$ on $|\lambda|_\infty<s$ with

<a id="equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-2"></a>

$$
\sup_{|\lambda|_\infty\le s/2}{\left\|Y(\lambda)\right\|_{\infty}}
                                                   \le C_m M_0.
\tag{28.6.21}
$$

 For $V\in A^m$, the bound $M(F+V)-M(F)\le C_m M_0{\left\|V\right\|_{\infty}}/s$ holds on ${\left\|V\right\|_{\infty}}\le s/4$. If also $\kappa_3(F)\le K_0$, then

<a id="equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-3"></a>

$$
|M(F+V)-M(F)|\le C_m M_0{\left\|V\right\|_{\infty}}/s
                          \qquad({\left\|V\right\|_{\infty}}\le s/4).
\tag{28.6.22}
$$

 All constants here depend only on $m$. For pairs, [Lemma 28.6.1](#lemma-a-jointly-holomorphic-solution-for-a-pair) obtains a joint solution throughout the original parameter polydisk. Define $\kappa_3$ by lifting relations of degree two to degree three, using contraction on exterior powers, and take zero for $m=2$.

<a id="subsection-approximate-squares-and-cubes-a-bounded-projection-in-parameter-space"></a>

### (xvi) A bounded projection in parameter space

Use parameters $\lambda=st$, $t\in\mathbb D^m$, and $R(t)=F+st$. For continuous functions on the open polydisk with values in any of our Banach spaces put

$$
\left\|U\right\|_*=\sup_{t\in\mathbb D^m}\omega(t){\left\|U(t)\right\|},\qquad
              \omega(t)=\prod_{j=1}^m(1-|t_j|^2)^{1/2}.
$$

 With normalized area in each variable, the Bergman projection

$$
\mathcal P U(t)=
              \int_{\mathbb D^m} U(u)
                   \prod_{j=1}^m(1-t_j\bar u_j)^{-2}\,dV(u)
$$

 satisfies $\left\|\mathcal P U\right\|_*\le C_m\left\|U\right\|_*$. Indeed angular integration in one disk gives

$$
\int_{\mathbb D}\frac{(1-|u|^2)^{-1/2}}{|1-t\bar u|^2}\,dA(u)
       =\int_0^1\frac{(1-x)^{-1/2}}{1-|t|^2 x}\,dx
       \le C(1-|t|^2)^{-1/2}.
$$

 For the last inequality substitute $1-x=y^2$, separating $|t|<1/2$ if necessary. The integral is holomorphic in $t$ and fixes holomorphic $U$, first by the power series on dilates and then by dominated convergence using $1/\omega$.

**An initial finite bound.** A joint solution with some finite norm exists. In the algebra of $A$-valued functions continuous on $\overline{\mathbb D}^m$ and holomorphic inside, characters evaluate at a parameter and then at a character of $A$. This follows from the restrictions to the constant algebra and the parameter coordinates, since polynomials with coefficients in $A$ are dense by dilation. By [(28.6.20)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations) the entries of $R$ cannot vanish at a single such character. The maximal ideal theorem gives the assertion.

Let $W$ be the infimum of $\left\|Y\right\|_*$ over holomorphic solutions on $\mathbb D^m$. It is finite by this argument. Take any such solution with $\left\|Y\right\|_*\le W+M_0$.

<a id="subsection-approximate-squares-and-cubes-paying-only-for-the-change-in-the-row"></a>

### (xvii) Paying only for the change in the row

Choose a continuous solution $V_0(t)$ on $\overline{\mathbb D}^m$ with norm at most $2M_0$. At each point take a solution of norm at most $3M_0/2$, divide by its pairing with the nearby rows and use a finite partition of unity. The difference $D=V_0-Y$ is a relation for $R(t)$. There is a continuous two-vector $Z(t)$ on $\mathbb D^m$ with

<a id="equation-approximate-squares-and-cubes-paying-only-for-the-change-in"></a>

$$
\iota_{R(t)}Z(t)=D(t),\qquad
             \left\|Z\right\|_*\le C K_0(M_0+W).
\tag{28.6.23}
$$

 To see this, at $t_0$ choose a lift $Z_0$ of norm at most $2K_0{\left\|D(t_0)\right\|}$, using zero when $D(t_0)=0$. In a neighborhood use

$$
Z_0+Y(t)\wedge\big(D(t)-\iota_{R(t)}Z_0\big).
$$

 It is an exact lift, because the expression in parentheses is a relation. The correction vanishes at $t_0$. Continuity gives the asserted weighted bound on a small neighborhood with a common numerical constant. A locally finite partition of unity gives [(28.6.23)](#equation-approximate-squares-and-cubes-paying-only-for-the-change-in).

Now $Y_1=Y+\iota_R\mathcal P Z$ is a holomorphic solution. Since $\mathcal P$ fixes $Y$,

$$
Y_1=\mathcal P V_0+
              (\iota_R\mathcal P-\mathcal P\iota_R)Z .
$$

 The commutator of the constant part $\iota_F$ vanishes. Multiplication by $\iota_{st}$ has weighted operator norm at most $s\sqrt m$, hence

$$
W\le\left\|Y_1\right\|_*
             \le C_m M_0+C_m s K_0(M_0+W).
$$

 Choose $c_m$ in the definition of $s$ so that $C_m s K_0\le1/2$. This bounds $W$ and $\left\|Y_1\right\|_*$ by $C'_m M_0$. The weight is bounded below on $|t|_\infty\le1/2$, proving [(28.6.21)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-2) after rescaling.

<a id="subsection-approximate-squares-and-cubes-analytic-shifts-and-powers-of-the-row"></a>

### (xviii) Analytic shifts and powers of the row

Substitute $\lambda=V$ as in [§28.6(ii)](#subsection-approximate-squares-and-cubes-lifting-the-taylor-coefficients-separately). By [(28.6.21)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-2) and Cauchy's estimate, the resulting solution $Y_V$ satisfies

$$
{\left\|Y_V-Y(0)\right\|_{\infty}}\le C_m M_0{\left\|V\right\|_{\infty}}/s.
$$

 A near-minimizing column $Z_0$ at zero has $Z_0-Y(0)=\iota_F B$ for some $B$ of norm at most $C_m K_0 M_0$. The column $Y_V+\iota_{F+V} B$ solves the perturbed equation, and its difference from $Z_0$ has norm at most $C'_m M_0{\left\|V\right\|_{\infty}}/s$.

For the reverse estimate assume $\kappa_3(F)\le K_0$. Recall that $\iota_F$ acts by the alternating sum applying $F$ to each factor and deleting that factor. Thus $\iota_F^2=0$, $\iota_V\iota_F=-\iota_F\iota_V$. The norm of contraction is at most the norm of the row, by unitary change of coordinates.

**A relation on a moving row.** Write $\eta={\left\|V\right\|_{\infty}}$, and take any $D\in\ker(F+V)$ with norm one. There is a lift $B$ with $\iota_{F+V} B=D$ and ${\left\|B\right\|_{\infty}}\le2\kappa_2(F+V)$, finite by [(28.6.21)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-2) and substitution. The relation $\iota_F B$ has a lift $B_1$ at $F$ of norm at most $2K_0(1+\eta{\left\|B\right\|_{\infty}})$. Now $B-B_1=\iota_F C_1$, with ${\left\|C_1\right\|_{\infty}}\le2K_0({\left\|B\right\|_{\infty}}+{\left\|B_1\right\|_{\infty}})$. Consequently

$$
D=\iota_{F+V}(B_1-\iota_V C_1).
$$

 For $\eta K_0\le1/4$ this lift has norm at most $3K_0+5K_0\eta{\left\|B\right\|_{\infty}}$. Take a supremum and reduce $c_m$ so that $10K_0\eta\le1/2$. It follows that $\kappa_2(F+V)\le6K_0$. Transfer a near-minimizer at $V$ back to zero exactly as in the forward direction. This proves [(28.6.22)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-3). $\square$

**Powers.** A separate consequence of [(28.6.21)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-2) follows by expanding $Y(\lambda)=\sum Y_\alpha\lambda^\alpha$. Writing $A_j=\sum_{|\alpha|=j}Y_\alpha F^\alpha$ gives

$$
FA_0=1,\qquad FA_j=-FA_{j-1},\qquad
                    {\left\|Y_\alpha\right\|_{\infty}}\le C_m M_0(2/s)^{|\alpha|}.
$$

 Thus $1=(-1)^{k-1}F A_{k-1}$ is a combination of degree $k$ monomials in the entries with the indicated coefficient bounds, before collecting equal monomials.

<a id="subsection-approximate-squares-and-cubes-which-conclusions-would-settle-the-problem"></a>

### (xix) Which conclusions would settle the problem?

For the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), one may use the fixed inner function $S(z)=\exp(-(1+z)/(1-z))$. There is a disk self-map $P$ and a sequence of automorphisms $\phi_k$ with

$$
S\circ\phi_k\to0,\qquad
                      P\circ\phi_k\to\operatorname{id}
$$

 locally uniformly. Here is a short proof. Take $r_k=2^{-2^k}$, $d_0=1,\ d_k=\sqrt{r_k r_{k+1}}$, $a_k=(1-r_k)/(1+r_k)$, $\phi_k(u)=(a_k+u)/(1+a_k u)$, and $q=(1+z)/(1-z)$. With $v=1/q$ put

$$
X_k=\frac v{v+d_k}-\frac v{v+d_{k-1}},\qquad
             P(z)=\sum_k X_k(z)^2\phi_k^{-1}(z).
$$

 Since ${\operatorname{Re}}(1/X_k)\ge1$ by expansion of the reciprocal, $\sum_k|X_k|^2\le\sum_k{\operatorname{Re}} X_k\le1$ by telescoping. The tails tend to zero on compact sets. At $a_k$ we have $v=r_k,\ X_k\to1$. The maximum principle and normal families give $X_k\circ\phi_k\to1$ locally uniformly, and the square sum handles the other terms. Also $q(\phi_k(u))=q(u)/r_k$, proving the first limit.

If a row $F$ with positive lower bound has no bounded analytic solution, then $(S(z),F(P(z),w))$ has none. A solution there could be pulled back by $\phi_k$ in $z$ and a normal limit would solve the original equation. Thus it suffices to treat the augmented rows of this form for each length.

For the original length two, [(28.6.1)](#equation-approximate-squares-and-cubes) would exclude such failure. For the original length three, the extra hypothesis on $\kappa_3$ in [(28.6.22)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-3) is automatic after enlarging $K_0$ to at least $1/\inf |F|$. Indeed contraction on the top exterior power multiplies the pointwise norm by $|F|$, and exactness follows by wedging with any solution. The needed bounds on the lower degrees are still missing. Neither [(28.6.1)](#equation-approximate-squares-and-cubes) nor [(28.6.21)](#equation-approximate-squares-and-cubes-how-the-cost-of-lifting-relations-2) supplies a proof for arbitrary lengths.

<a id="section-consecutive-powers-and-triangle-covers"></a>

## 28.7. Consecutive powers and triangle covers

The error $h=a^{k+1}-b^k$ enters a regularized quotient. For $k=2$ and zero-free $h$, the estimate allows the modulus of $h$ to approach zero without a prescribed rate. The other cases require the additional covering or zero-set conditions stated below.

Suppose $a,b$ are bounded by one and holomorphic on the bidisk. For an integer $k\ge2$ put

$$
h=a^{k+1}-b^k,\qquad {\left\|h\right\|_{\infty}}\le s,\quad 0<s<1/2,\qquad
 u_s=\frac{\bar a b}{|a|^2+s^{2/(k+1)}} .
$$

 Write $\Delta$ for uniform distance on the open bidisk to bounded holomorphic functions.

<a id="theorem-a-zero-free-factor-and-two-consecutive-powers"></a>

#### Theorem 28.7.1. A zero-free factor and two consecutive powers

 When $k=2$ and $h$ has no zeros,

<a id="equation-consecutive-powers-and-triangle-covers"></a>

$$
\boxed{\quad \Delta(u_s)\le C s^{1/6}\log(e/s).\quad}
\tag{28.7.1}
$$

 This allows the modulus of the nonvanishing function $h$ to approach zero arbitrarily fast.

<a id="theorem-the-estimate-for-an-exact-high-power"></a>

#### Theorem 28.7.2. The estimate for an exact high power

 Suppose $d>k(k+1)$ is an integer and put $\eta=1/d$. If $a,b$ have no common zeros and $h$ is the $d$-th power of a holomorphic function, then

<a id="equation-consecutive-powers-and-triangle-covers-2"></a>

$$
\Delta(u_s)\le C_{k,d}s^\eta .
\tag{28.7.2}
$$

 A more general monodromy hypothesis suffices. In particular one may allow a finite group of branch changes. For $k=2$ one can take $d=7$, giving a bound of order $s^{1/7}$.

The bounds apply to a restricted part of the scalar approximation problem for corona pairs. [§28.7(xii)](#subsection-consecutive-powers-and-triangle-covers-the-restriction-on-a-possible-obstruction) states what remains.

<a id="subsection-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized"></a>

### (i) Why the quotient is regularized

Write $r=s^{1/[k(k+1)]}$. Directly from the equation for $h$,

$$
|b|\le |a|^{1+1/k}+r^{k+1}.
$$

 In particular $|u_s|\le C_k r$ on $|a|\le 2r^k$. On $|a|\ge r^k$,

<a id="equation-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized"></a>

$$
{\left|{\frac{b}{a}}\right|}\le2|a|^{1/k},\qquad
   {\left|u_s-{\frac{b}{a}}\right|}\le 2 |a|^{1/k}\frac{r^{2k}}{|a|^2}
                                                        \le2r.
\tag{28.7.3}
$$

 If $h$ vanishes identically then $b/a$, off the zero set of $a$, extends holomorphically by boundedness. This and [(28.7.3)](#equation-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized) give an $O_k(r)$ estimate, with the identically zero case immediate.

**Transfer to continuous functions.** Let $|v|\le1$ and suppose ${\left\|v^k-a\right\|_{\infty}},{\left\|v^{k+1}-b\right\|_{\infty}}\le t$, with $a,b$ bounded by one. Then ${\left\|h\right\|_{\infty}}\le (2k+1)t$ by telescoping. Take $s=(2k+1)t<1/2$. Where $|a|\le 2r^k$, also $|v|\le C_k r$. Else

$$
{\left|v-{\frac{b}{a}}\right|}\le 2t/|a|\le C_k r .
$$

 It follows that

<a id="equation-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized-2"></a>

$$
{\left\|v-u_s\right\|_{\infty}}\le C_k r .
\tag{28.7.4}
$$

 If $v$ extends continuously to the closed bidisk and is uniformly approximated on the open bidisk by a bounded holomorphic function to within $L$, the distance to the bidisk algebra on the closed bidisk is at most $L$. Indeed dilate both functions and use uniform continuity of $v$.

<a id="subsection-consecutive-powers-and-triangle-covers-an-explicit-integral"></a>

### (ii) An explicit integral

Use ${\bar\partial}=\partial_{\bar z}$ and normalized area ${{\,d} A}$ on the disk. If $0<\alpha\le1$ and a smooth function $g$ satisfies

$$
|g(z)|\le M(1-|z|^2)^{-1-\alpha},
$$

 there is a solution of ${\bar\partial} U=g$ satisfying

<a id="equation-consecutive-powers-and-triangle-covers-an-explicit-integral"></a>

$$
|U(z)|\le \frac{C M}{\alpha}
                                    (1-|z|^2)^{-\alpha}.
\tag{28.7.5}
$$

 Take

$$
U(z)=\int_{\mathbb D}\frac{g(\xi)}{z-\xi}
                  \left(\frac{1-|\xi|^2}{1-\bar\xi z}\right)^3
                   {{\,d} A}(\xi).
$$

 The extra factor is holomorphic in $z$ and equals one at $z=\xi$. Splitting off a compact neighborhood of each point gives the equation by the Cauchy kernel identity.

For the absolute estimate set $y=(z-\xi)/(1-\bar z\xi)$. Using the disk automorphism Jacobian, the majorant for $|U(z)|/M$ becomes

$$
(1-|z|^2)^{-\alpha}
     \int_{\mathbb D}\frac{(1-|y|^2)^{2-\alpha}}
            {|y|\,|1-\bar z y|^{4-2\alpha}}{{\,d} A}(y) .
$$

 The angular mean of $|1-Re^{it}|^{-b}$ is at most $C(1-R)^{1-b}$ uniformly for $2\le b\le4$ and $0\le R<1$. For $R\ge1/2$ integrate $C(1-R+|t|)^{-b}$ on $[-\pi,\pi]$, and for smaller $R$ use a constant. Thus the remaining integral is at most

$$
C\int_0^1 (1-u)^{-1+\alpha}{\,d} u=C/\alpha .
$$

 This proves [(28.7.5)](#equation-consecutive-powers-and-triangle-covers-an-explicit-integral), including absolute convergence.

<a id="subsection-consecutive-powers-and-triangle-covers-lifting-to-a-punctured-elliptic-curve"></a>

### (iii) Lifting to a punctured elliptic curve

For [Theorem 28.7.1](#theorem-a-zero-free-factor-and-two-consecutive-powers) choose a holomorphic sixth root $c$ of $h$, possible by simple connectivity and nonvanishing. Then

$$
x=a/c^2,\qquad y=b/c^3,\qquad x^3-y^2=1 .
$$

 The smooth affine curve $E$ in this equation is a torus with a single point $O$ deleted. Indeed its compactification is a double cover of the $x$-sphere branched at the three cube roots of one and at infinity, of genus one by Riemann–Hurwitz. At $O$, $x$ has a pole of order two and $y$ of order three. The differential $\omega=dx/y$ extends without zeros or poles. This follows at finite branch points from $3x^2 dx=2y\,dy$ and at $O$ from the pole orders.

By uniformization $E$ has universal cover $\psi:{\mathbb D}\to E$. Indeed the fundamental group is free on two generators, excluding a sphere or plane cover. In the plane any freely acting group of holomorphic automorphisms consists of translations. Lift $(x,y)$ from the bidisk to a holomorphic map $\varphi:\mathbb D^2\to{\mathbb D}$ with $\psi\circ\varphi=(x,y)$.

Use $X,Y$ for the two coordinates on this disk cover and write $\psi^*\omega=e(z){\,d} z$. The function $e$ is holomorphic and never zero. We need two metric estimates,

<a id="equation-consecutive-powers-and-triangle-covers-lifting-to-a-punctured-elliptic-curve"></a>

$$
\begin{aligned}
  (1-|z|^2)|e(z)|&\asymp 1 &&(|X(z)|\le 2),\\
  \frac{1}{(1-|z|^2)|e(z)|}&\le C(1+|X(z)|^{1/2})
                                    &&(z\in{\mathbb D}).
 \end{aligned}
\tag{28.7.6}
$$

<a id="subsection-consecutive-powers-and-triangle-covers-a-bound-at-every-possible-scale"></a>

### (iv) A bound at every possible scale

The product $(1-|z|^2)|e(z)|$ is invariant under covering transformations. It descends to a positive continuous function on $E$, proving the first part of [(28.7.6)](#equation-consecutive-powers-and-triangle-covers-lifting-to-a-punctured-elliptic-curve) by compactness. Near $O$, in a local coordinate $t$ vanishing there, $\omega=g(t){\,d} t$ with $|g(t)|\asymp1$. The coordinate disk of radius $|t|/2$ centered at $t$ lifts to ${\mathbb D}$ with center $z$. Schwarz–Pick applied to the lift gives

$$
(1-|z|^2)|e(z)|\ge c_1|t|.
$$

 Since $|x|\asymp|t|^{-2}$, this proves [(28.7.6)](#equation-consecutive-powers-and-triangle-covers-lifting-to-a-punctured-elliptic-curve) throughout.

Let $\chi$ be a smooth cutoff, zero on $[0,1]$ and one on $[2,\infty)$, with $0\le\chi\le1$. On the cover set

$$
W=\chi(|X|)\frac{Y}{X}
$$

 with value zero near the zeros of $X$. The derivative ${\bar\partial} W$ is supported on $1\le|X|\le 2$. There $|Y|$ is bounded and $X'=Y e$. It follows that for $0<\alpha\le1$,

$$
|e^\alpha{\bar\partial} W|\le C(1-|z|^2)^{-1-\alpha} .
$$

 Use any holomorphic power on the simply connected disk. Solve ${\bar\partial} U=e^\alpha{\bar\partial} W$ by [(28.7.5)](#equation-consecutive-powers-and-triangle-covers-an-explicit-integral). The function $G=W-e^{-\alpha}U$ is holomorphic and [(28.7.6)](#equation-consecutive-powers-and-triangle-covers-lifting-to-a-punctured-elliptic-curve) yields

<a id="equation-consecutive-powers-and-triangle-covers-a-bound-at-every-possible-scale"></a>

$$
|G-W|\le \frac C\alpha(1+|X|^{1/2})^\alpha .
\tag{28.7.7}
$$

 Here $e^{-\alpha}$ denotes the reciprocal power of the function $e(z)$. The function $G$ on the cover is allowed to grow near the missing point.

<a id="subsection-consecutive-powers-and-triangle-covers-no-lower-bound-on-the-defect"></a>

### (v) No lower bound on the defect

Define the holomorphic function $g=c\,(G\circ\varphi)$. This uses only the lifted input, with no choice of branches as the point varies. Here $r=s^{1/6}$. At each point of the bidisk, [(28.7.7)](#equation-consecutive-powers-and-triangle-covers-a-bound-at-every-possible-scale) gives

$$
\begin{aligned}
  {\left|g-c\,(W\circ\varphi)\right|}
    &\le\frac C\alpha\,|c|\big(1+|a|^{1/2}/|c|\big)^\alpha\\
    &\le\frac{2C}{\alpha}|c|^{1-\alpha}
     \le\frac{2C}{\alpha}r^{1-\alpha}.
 \end{aligned}
$$

 Choose $\alpha=1/\log(e/r)$. The last quantity is at most $C' r\log(e/r)$. We check the cutoff against $u_s$.

Where $|a|\ge2r^2$, we have $|x|\ge2$, so $c\,(W\circ\varphi)=b/a$. Estimate [(28.7.3)](#equation-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized) applies. Where $|a|<2r^2$, we already have $|u_s|\le C r$. If the cutoff is nonzero there, $|x|\ge1$ and

$$
|c\,(W\circ\varphi)|
                   \le |c|\frac{|y|}{|x|}
                   \le 2 |c| |x|^{1/2}
                   = 2 |a|^{1/2}\le C r .
$$

 This proves [(28.7.1)](#equation-consecutive-powers-and-triangle-covers), and also proves boundedness of $g$. $\square$

**Why use a weight?** The same $G$ works for the full range of nonzero values of $c$. The estimate for ${\bar\partial} W$ on a compact part of the curve by itself does not give a uniform bounded correction on its entire universal cover. The differential in [(28.7.6)](#equation-consecutive-powers-and-triangle-covers-lifting-to-a-punctured-elliptic-curve) supplies the weight which can then be absorbed by $c$.

<a id="subsection-consecutive-powers-and-triangle-covers-three-prescribed-local-degrees"></a>

### (vi) Three prescribed local degrees

For [Theorem 28.7.2](#theorem-the-estimate-for-an-exact-high-power) use the holomorphic map to the Riemann sphere

$$
\pi:{\mathbb D}\longrightarrow\mathbb P^1,\qquad
             \text{local degrees }(k+1,k,d)
                         \text{ over }(0,1,\infty).
$$

 There is no other branching. Recall its construction. A hyperbolic triangle with angles $\pi_{\rm num}/(k+1),\pi_{\rm num}/k,\pi_{\rm num}/d$ exists since $1/(k+1)+1/k+1/d<1$, where $\pi_{\rm num}$ denotes the circle constant. Reflections in its sides tile the disk. The orientation-preserving subgroup has compact quotient a sphere with three cone points. See Long and Thistlethwaite, pp. 1–2 [[28]](../references.md#ref-long-thistlethwaite). Choosing the three quotient values as indicated gives the map. Equivalently reflect a conformal map of the first triangle to a half-plane. The local powers at the vertices are exactly the stated degrees.

For $z$ away from preimages of the three special values put

$$
L(z)=\frac{|\pi(z)|}{(1-|z|^2)|\pi'(z)|}.
$$

 It is invariant under the orientation-preserving group, since $\pi\circ\gamma=\pi$ and disk automorphisms preserve the hyperbolic metric. Writing $\lambda=\pi(z)$, we have

<a id="equation-consecutive-powers-and-triangle-covers-three-prescribed-local-degrees"></a>

$$
L(z)\asymp_{k,d}
  \begin{cases}
    |\lambda|^{1/(k+1)} & \lambda\ \text{near }0,\\
    |\lambda-1|^{1/k-1} & \lambda\ \text{near }1,\\
    |\lambda|^{-1/d} & \lambda\ \text{near }\infty .
  \end{cases}
\tag{28.7.8}
$$

 These follow by taking local coordinates at the vertices. Off those neighborhoods $L$ is bounded by compactness.

<a id="subsection-consecutive-powers-and-triangle-covers-the-zeros-needed-over-one"></a>

### (vii) The zeros needed over one

The ratio $\pi/\pi'$ has a pole of order $k-1$ at each preimage of one. The factor $b/a$ will cancel one order. We must supply the other $k-2$ orders. Put

$$
A_0=1-\frac1{k+1}-\frac1k-\frac1d,\qquad
    \nu=\frac{k-2}{k A_0},\qquad 0\le\nu<1 .
$$

 The last inequality is precisely $1/d<1/[k(k+1)]$. Use the holomorphic factor on the disk

<a id="equation-consecutive-powers-and-triangle-covers-the-zeros-needed-over-one"></a>

$$
D=(\pi')^\nu\,\pi^{-\nu k/(k+1)}
               (\pi-1)^{(k-2)/k-\nu(k-1)/k}.
\tag{28.7.9}
$$

 To justify the rational powers, first take the product raised to a common denominator. The order of the formal product in [(28.7.9)](#equation-consecutive-powers-and-triangle-covers-the-zeros-needed-over-one) is zero over zero, and $k-2$ over one. At each pole of $\pi$ the order is

$$
-(d+1)\nu+\frac{dk\nu}{k+1}
             +\frac{d(k-1)\nu}{k}-\frac{d(k-2)}{k}
            =d\left(A_0\nu-\frac{k-2}{k}\right)=0 .
$$

 There are no other zeros or poles. A holomorphic root therefore exists, by continuing the root along paths in the simply connected disk, with integral local orders at the zeros.

Under covering transformations the modulus of the product transforms as the $\nu$-th power of a differential. Thus

<a id="equation-consecutive-powers-and-triangle-covers-the-zeros-needed-over-one-2"></a>

$$
(1-|z|^2)^\nu |D(z)|
          \asymp_{k,d}\min\big(1,|\pi(z)-1|^{(k-2)/k}\big) .
\tag{28.7.10}
$$

 This follows again by compactness and the computed orders. For $k=2$ use $D=1$ and the right side equal to one.

<a id="subsection-consecutive-powers-and-triangle-covers-canceling-the-leading-term-at-every-pole"></a>

### (viii) Canceling the leading term at every pole

Keep the cutoff of [§28.7(iv)](#subsection-consecutive-powers-and-triangle-covers-a-bound-at-every-possible-scale) with its transition moved to $2\le|\lambda|\le4$. Thus it vanishes for $|\lambda|\le2$ and equals one for $|\lambda|\ge4$. Off the poles of $\pi$, set

$$
J(z)=\chi(|\pi(z)|)\frac{\pi'(z)}{\pi(z)} .
$$

 Take its ordinary barred derivative there and extend that derivative by zero near the poles. The resulting smooth function $f$ is supported on $2\le|\pi|\le4$, where $(1-|z|^2)|\pi'(z)|$ is bounded. The derivative hits only the cutoff. Thus [(28.7.10)](#equation-consecutive-powers-and-triangle-covers-the-zeros-needed-over-one-2) yields

$$
|f|\le C_{k,d}(1-|z|^2)^{-2},\qquad
    |f/D|\le C_{k,d}(1-|z|^2)^{-2+\nu} .
$$

 Use zero for $f/D$ near zeros of $D$. Apply [(28.7.5)](#equation-consecutive-powers-and-triangle-covers-an-explicit-integral) with $\alpha=1-\nu$ to solve ${\bar\partial} V=f/D$ and put $U=DV$. Thus ${\bar\partial} U=f$ and

$$
|U(z)|\le\frac{C_{k,d}}{1-|z|^2}
             \min\big(1,|\pi(z)-1|^{(k-2)/k}\big) .
$$

 Then $H=J-U$ is meromorphic on the disk. At every pole of $\pi$ it has precisely the principal part of $\pi'/\pi$, since $U$ is holomorphic nearby.

We will use the function

$$
B(z)=\frac{\pi(z)}{\pi'(z)} H(z).
$$

 It is holomorphic off the fibers over the three special values, and has a removable singularity of value one at each pole of $\pi$. Directly,

<a id="equation-consecutive-powers-and-triangle-covers-canceling-the-leading-term-at-every"></a>

$$
|B(z)-\chi(|\pi(z)|)|\le C_{k,d} L(z)
             \min\big(1,|\pi(z)-1|^{(k-2)/k}\big).
\tag{28.7.11}
$$

 No invariance of $B$ has been imposed. The estimate is uniform at every lift of a given point. The two remaining types of branch values will be controlled by the factors in the input.

<a id="subsection-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches"></a>

### (ix) Uniformity over all inverse branches

Suppose $a,b,h$ are not identically zero. Work on $\Omega=\mathbb D^2\setminus\{abh=0\}$, where

$$
\lambda=\frac{a^{k+1}}h,\qquad
    \lambda-1=\frac{b^k}h,\qquad
    {\left|{\frac{b}{a}}\right|}=|h|^\beta
       \frac{|\lambda-1|^{1/k}}{|\lambda|^{1/(k+1)}},\qquad
                     \beta=\frac1{k(k+1)} .
$$

 Use any local holomorphic lift $\varphi$ through $\pi$ and put $G_\varphi=(b/a) B(\varphi)$. We claim

<a id="equation-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches"></a>

$$
|G_\varphi-u_s|\le C_{k,d}s^\eta.
\tag{28.7.12}
$$

 Indeed [(28.7.8)](#equation-consecutive-powers-and-triangle-covers-three-prescribed-local-degrees) and [(28.7.11)](#equation-consecutive-powers-and-triangle-covers-canceling-the-leading-term-at-every) show that where $|\lambda|\le 4$, $|G_\varphi|\le C_{k,d}|h|^\beta$. The powers cancel at zero. At one the net power of $|\lambda-1|$ is $1/k+(1/k-1)+(k-2)/k=0$. Also $|a|\le 4^{1/(k+1)}r^k$ there, so $|u_s|\le C_k r$.

For $|\lambda|>4$, [(28.7.8)](#equation-consecutive-powers-and-triangle-covers-three-prescribed-local-degrees) and [(28.7.11)](#equation-consecutive-powers-and-triangle-covers-canceling-the-leading-term-at-every) imply

$$
\begin{aligned}
    |G_\varphi-b/a|
       &\le C_{k,d}|h|^\beta |\lambda|^{\beta-1/d}\\
       &= C_{k,d}|h|^{1/d}|a|^{(k+1)(\beta-1/d)}
          \le C_{k,d}s^{1/d}.
 \end{aligned}
$$

 If $|a|\ge r^k$, [(28.7.3)](#equation-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized) finishes the proof. Otherwise $|b/a|\le C_k|a|^{1/k}$ by $|h|<|a|^{k+1}/4$, so both $b/a$ and $u_s$ are $O_k(r)$. Since $r\le s^\eta$, [(28.7.12)](#equation-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches) follows.

The estimate is independent of the local lift. The remaining issue is making one holomorphic choice on the full domain.

<a id="subsection-consecutive-powers-and-triangle-covers-removing-the-branch-changes"></a>

### (x) Removing the branch changes

Assume first that $a,b$ have no common zeros and $h=c^d$ holomorphically. On the whole bidisk, $\lambda=a^{k+1}/h$ is a holomorphic map to the sphere. Near any point mapping to a special value, its corresponding local coordinate has the specified root. Explicitly,

$$
\begin{array}{c|c|c}
    \text{value} &\text{coordinate}&\text{local root}\\ \hline
    0 &\lambda & a/h^{1/(k+1)}\\
    1 &\lambda-1 & b/h^{1/k}\\
    \infty &1/\lambda &c/a^{(k+1)/d}
 \end{array}
$$

 Each denominator is a power of a nonvanishing function on the chosen neighborhood.

Since $\pi$ is in local coordinates a power of the corresponding order, every local inverse branch along the input continues across that neighborhood. More precisely, a small target disk about the special value has disjoint lifted disks with these power maps. In one such lifted disk, match the root on the last column by a constant root of unity at a regular point and use it throughout the neighborhood. Off the three values there is the ordinary covering property. Simple connectivity and analytic continuation give a global lift on $\mathbb D^2$.

Thus $G_\varphi$ from [§28.7(ix)](#subsection-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches) is single-valued and bounded on $\Omega$. It extends holomorphically across the deleted analytic set by the removable singularities theorem. The bound [(28.7.12)](#equation-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches) persists by continuity and proves [(28.7.2)](#equation-consecutive-powers-and-triangle-covers-2). If $a$ or $b$ vanishes identically then $u_s=0$. The case $h\equiv0$ was covered in [§28.7(i)](#subsection-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized). $\square$

**Local variant.** It suffices that $\lambda$ be a holomorphic sphere-valued map on the bidisk with these local roots, regardless of how the three roots are obtained.

<a id="subsection-consecutive-powers-and-triangle-covers-an-invariant-mean-suffices"></a>

### (xi) An invariant mean suffices

For arbitrary nontrivial $a,b,h$ use the open connected set $\Omega$ from [§28.7(ix)](#subsection-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches). Choose a local lift of $\lambda$ at one point. Continuing it around loops produces a subgroup $\Gamma$ of the orientation-preserving triangle group, well defined up to conjugation. This follows from the regular covering off the three special values.

<a id="proposition-an-invariant-mean-suffices"></a>

#### Proposition 28.7.3.

 The conclusion [(28.7.2)](#equation-consecutive-powers-and-triangle-covers-2) holds whenever $\Gamma$ admits a right-invariant mean. In particular it holds when the image is finite or cyclic. There is no restriction here on common zeros of $a,b$.

On a simply connected patch choose a continuation $\varphi$ of the initial lift and define

$$
g(x)=\mathfrak m_\gamma
             \left[\frac{b(x)}{a(x)} B(\gamma\varphi(x))\right],
                          \qquad\gamma\in\Gamma.
$$

 Here $\mathfrak m$ is a positive norm-one functional on bounded functions of $\gamma$, invariant under right translations and taking one to one. Different choices of continuation differ by an element of $\Gamma$, giving the same function by invariance. For finite groups use ordinary averaging. For an infinite cyclic group take a weak-star cluster point of means on symmetric intervals.

All functions being averaged are uniformly bounded by [(28.7.12)](#equation-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches) and [§28.7(i)](#subsection-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized). The mean is holomorphic, since on smaller polydisks their Taylor series converge uniformly in the index by the Cauchy estimates. The mean preserves [(28.7.12)](#equation-consecutive-powers-and-triangle-covers-uniformity-over-all-inverse-branches). Extend by boundedness as in [§28.7(x)](#subsection-consecutive-powers-and-triangle-covers-removing-the-branch-changes). $\square$

This argument needs no bounds on the number of lifted patches. It leaves open the case in which the image has no invariant mean. Uniform small differences between branches alone do not produce a single-valued holomorphic choice by this argument.

<a id="subsection-consecutive-powers-and-triangle-covers-the-restriction-on-a-possible-obstruction"></a>

### (xii) The restriction on a possible obstruction

For the square and cube criterion use $k=2,\ d=7$. Suppose $|v|\le1$ on the closed bidisk, $v$ is continuous and $v^2,v^3$ admit holomorphic approximants $a,b$ bounded by one with errors at most $t<1/10$. If the monodromy in [§28.7(xi)](#subsection-consecutive-powers-and-triangle-covers-an-invariant-mean-suffices) has an invariant mean, then

<a id="equation-consecutive-powers-and-triangle-covers-the-restriction-on-a-possible-obstruction"></a>

$$
\operatorname{dist}_{C({\overline{{\mathbb D}}^{\,2}})}(v,A(\mathbb D^2))\le C t^{1/7} .
\tag{28.7.13}
$$

 Here $A(\mathbb D^2)$ is the bidisk algebra. This follows by [(28.7.4)](#equation-consecutive-powers-and-triangle-covers-why-the-quotient-is-regularized-2) and [(28.7.2)](#equation-consecutive-powers-and-triangle-covers-2) with $s=5t$, and then radial approximation. When $a^3-b^2$ is zero-free the bound improves to $C t^{1/6}\log(e/t)$ by [(28.7.1)](#equation-consecutive-powers-and-triangle-covers). If approximants initially have norms at most $1+t$, dividing them by $(1+t)^2,(1+t)^3$ preserves the ratio $\lambda$ and increases the errors by only a constant factor.

The argument in [§28.6(iii)](#subsection-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors)–[§28.6(vi)](#subsection-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-pair-theorem) shows that an integrable modulus for the approximation distance, with measure ${\,d} t/t$ near zero, would give the uniform corona theorem for pairs. Both bounds here are integrable in that sense.

Consequently, if that corona theorem fails, the unbounded ratios of the approximation distance to $t^{1/7}$ in the restricted criterion must eventually avoid all the cases just treated. In particular every sufficiently accurate choice of approximants for such a sequence must have nonamenable monodromy in the stated triangle covering, when the error is bounded by a fixed constant times $t$. The argument does not exclude that possibility. It supplies no conclusion for general rows in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="section-cuts-for-approximate-powers"></a>

## 28.8. Cuts for approximate powers

When the zeros lie on a union of whole coordinate slices, cuts may be chosen using one variable at a time. The indicated discrete sets need not have a separation bound, and no upper bound on the multiplicities is imposed.

Let $a,b$ be holomorphic on ${\mathbb D^2}$, bounded by one. Fix an integer $k\ge2$. Put

$$
h=a^{k+1}-b^k,\qquad 0<{\left\|h\right\|_{\infty}}\le s<1/2,\qquad
 \beta=\frac1{k(k+1)},\qquad r=s^\beta .
$$

 Use $\Delta$ for uniform distance on the open bidisk to ${H^\infty(\mathbb D^2)}$.

<a id="theorem-cuts-for-approximate-powers"></a>

#### Theorem 28.8.1.

 Suppose the zero set of $h$ is a union of coordinate slices

$$
(Z\times{\mathbb D})\ \cup\ ({\mathbb D}\times W),
$$

 where $Z,W$ are discrete in the disk. Either can be empty. There is no separation or multiplicity requirement. Then

<a id="equation-cuts-for-approximate-powers"></a>

$$
\boxed{\quad
  \Delta\left(\frac{\bar a b}{|a|^2+s^{2/(k+1)}}\right)
                    \le C_k r\log({\mathrm{e}}/r).\quad}
\tag{28.8.1}
$$

 No condition on common zeros of $a,b$ is needed here. [Theorem 28.8.2](#theorem-a-condition-for-moving-zeros) in [§28.8(iv)](#subsection-cuts-for-approximate-powers-a-condition-for-moving-zeros) permits some moving zeros.

**What changes.** An inverse on a covering disk gives local holomorphic approximants. Their values need not agree after continuation. When the changes of branch come from one coordinate, we can cut that disk and estimate the entire correction at once. The number of branch changes may be unbounded.

**Corona application.** For $k=2$ this gives an integrable modulus for the indicated part of the square and cube test for corona pairs. [§28.8(xvi)](#subsection-cuts-for-approximate-powers-what-a-failure-for-pairs-would-require) spells out the remaining restriction. The full bidisk corona assertion is unresolved here.

<a id="subsection-cuts-for-approximate-powers-an-error-that-decreases-near-the-zeros"></a>

### (i) An error that decreases near the zeros

The parameter in the denominator of [(28.8.1)](#equation-cuts-for-approximate-powers) is fixed. For the proof it is important to let it vary first. Use

$$
v=\frac{\bar a b}{|a|^2+|h|^{2/(k+1)}} ,
$$

 with value zero at common zeros. Write $q=|h|^\beta$, so $q^k=|h|^{1/(k+1)}$. At every point,

$$
|b|\le |a|^{1+1/k}+q^{k+1}.
$$

 Consequently $|v|\le C_k q$ where $|a|\le2q^k$. On $|a|>q^k$,

<a id="equation-cuts-for-approximate-powers-an-error-that-decreases-near-the"></a>

$$
\left|\frac ba\right|\le2|a|^{1/k},\qquad
     \left|v-\frac ba\right|
         \le 2|a|^{1/k}\frac{q^{2k}}{|a|^2}\le2q .
\tag{28.8.2}
$$

 In particular $v$ is continuous, including at common zeros, and is bounded by an absolute constant. The same reasoning with any upper bound $R\ge q$ in the denominator gives

<a id="equation-cuts-for-approximate-powers-an-error-that-decreases-near-the-2"></a>

$$
\left|v-\frac{\bar a b}{|a|^2+R^{2k}}\right|
                              \le C_k R .
\tag{28.8.3}
$$

 We will use $R=r$ only after the patching argument.

**Plan.** [§28.8(ii)](#subsection-cuts-for-approximate-powers-a-differential-on-the-affine-curve) and [§28.8(iii)](#subsection-cuts-for-approximate-powers-an-estimate-for-every-branch) construct branches with error $C_k r\log({\mathrm{e}}/r)(|h|/s)^{\beta/2}$. [§28.8(iv)](#subsection-cuts-for-approximate-powers-a-condition-for-moving-zeros)–[§28.8(vi)](#subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once) give the cost of the cuts in the first disk. [§28.8(viii)](#subsection-cuts-for-approximate-powers-a-branch-defined-by-the-two-given-functions)–[§28.8(xiii)](#subsection-cuts-for-approximate-powers-the-linear-disk-correction) supply local substitutes at the cuts and join the branches. [§28.8(xiv)](#subsection-cuts-for-approximate-powers-two-commuting-groups-of-continuations) treats the two possible directions of continuation.

When $h\equiv0$, $b/a$ extends across $\{a=0\}$ by boundedness, since $|b/a|=|a|^{1/k}$ off that set. The zero pair is immediate. Thus [(28.8.3)](#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the-2) deals separately with the exact identity.

<a id="subsection-cuts-for-approximate-powers-a-differential-on-the-affine-curve"></a>

### (ii) A differential on the affine curve

Consider

<a id="equation-cuts-for-approximate-powers-a-differential-on-the-affine-curve"></a>

$$
X^{k+1}-Y^k=1 .
\tag{28.8.4}
$$

 It is a smooth connected curve. Projection to $X$ gives a cyclic cover of degree $k$, totally ramified at each of the $k+1$ roots of unity. Continuation around one such point cycles all sheets. There is one point at infinity on the smooth compactification, since $k,k+1$ are coprime. Near it use a parameter $t$ with

$$
X=t^{-k},\qquad
      Y=t^{-(k+1)}(1-t^{k(k+1)})^{1/k}.
$$

 Changing $t$ by $k$-th roots of unity accounts for all sheets. Riemann–Hurwitz gives genus $k(k-1)/2$. The affine curve has universal cover ${\mathbb D}$ by uniformization. In fact the fundamental group is free of rank $k(k-1)$, whereas a fixed-point-free group of automorphisms of the plane acts by translations. Compactness excludes the sphere as cover.

On the covering disk use the same letters for the coordinates. Write $\omega=dX/Y^{k-1}=e(z)\,dz$, with $dX/Y^{k-1}=k\,dY/((k+1)X^k)$ near $Y=0$. Thus $e$ is holomorphic and never zero. Set $m=k(k-1)-1$. Then

<a id="equation-cuts-for-approximate-powers-a-differential-on-the-affine-curve-2"></a>

$$
\begin{aligned}
 (1-|z|^2)|e(z)|&\asymp_k 1 \qquad (|X|\le 4),\\
 ((1-|z|^2)|e(z)|)^{-1}
                   &\le C_k(1+|X|^{1/k})^m .
 \end{aligned}
\tag{28.8.5}
$$

 The quantity in the first line descends by invariance under covering transformations. Use compactness on $|X|\le4$. At infinity $\omega$ has order $m-1$ in $t$. Lift a coordinate disk of radius $|t|/2$ through $z$ and use Schwarz–Pick. This gives $(1-|z|^2)|e(z)|\ge c_k |t|^m$, proving [(28.8.5)](#equation-cuts-for-approximate-powers-a-differential-on-the-affine-curve-2).

<a id="subsection-cuts-for-approximate-powers-an-estimate-for-every-branch"></a>

### (iii) An estimate for every branch

Take a smooth cutoff $\chi$ on $[0,\infty)$, zero up to 1 and one from 2 onwards. Put $W_0=\chi(|X|)Y/X$, extended by zero. For $0<\alpha\le1$, take a holomorphic power of $e$. By [(28.8.5)](#equation-cuts-for-approximate-powers-a-differential-on-the-affine-curve-2) and $X'=Y^{k-1} e$,

$$
|e^\alpha{\bar\partial} W_0|\le C_k(1-|z|^2)^{-1-\alpha}.
$$

 The disk bound in [§28.8(xi)](#subsection-cuts-for-approximate-powers-an-elementary-disk-integral) below gives ${\bar\partial} U=e^\alpha{\bar\partial} W_0$ with $|U|\le (C_k/\alpha)(1-|z|^2)^{-\alpha}$. Then $G=W_0-e^{-\alpha}U$ is holomorphic, with

$$
|G-W_0|\le(C_k/\alpha)(1+|X|^{1/k})^{m\alpha}.
$$

Where $h\ne0$, locally take $c^{k(k+1)}=h$ and lift $(a/c^k,b/c^{k+1})$ through [(28.8.4)](#equation-cuts-for-approximate-powers-a-differential-on-the-affine-curve) to a disk map $\varphi$. A branch $g=cG(\varphi)$ continues along every path avoiding $\{h=0\}$. Put $L=2+\log(1/r)$ and choose $\alpha=1/(mL)$. At each lift,

$$
|g-cW_0(\varphi)|\le C_k L q^{1-1/L}
                   \le C_k L r\,(|h|/s)^{\beta/2}.
$$

 Indeed $q=|c|$, $q+|a|^{1/k}\le2$, $r^{-1/L}\le{\mathrm{e}}$ and $1-1/L\ge1/2$. By [(28.8.2)](#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the), $cW_0(\varphi)$ differs from $v$ by at most $C_k q$, also in the cutoff region. Hence

<a id="equation-cuts-for-approximate-powers-an-estimate-for-every-branch"></a>

$$
\boxed{\quad |g-v|\le
                 C_k L r\,(|h|/s)^{\beta/2}.\quad}
\tag{28.8.6}
$$

 The last factor in [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch) permits many cuts near a cluster. The estimate is unchanged for all continuations of the pair $(c,\varphi)$.

<a id="subsection-cuts-for-approximate-powers-a-condition-for-moving-zeros"></a>

### (iv) A condition for moving zeros

Use angles in $\mathbb R/\mathbb Z$, dyadic arcs $I$ of normalized length $|I|$, and $d(z)=1-|z|$. Put

$$
W_I=\{z:\ \arg(z)/(2\pi)\in I,\ |I|/2<d(z)\le |I|\},
   \qquad z_I=(1-3|I|/4)\exp(2\pi i\,\mathrm{mid}(I)).
$$

 Assign the origin to the root and use half-open intervals. Use the open $d$-scale enlargements $U_I=\{z:{\operatorname{dist}}(z,W_I)< |I|/100\}$. Fix $R_0<1$ large enough that the pseudohyperbolic disk $D_I=\{\rho(z,z_I)<R_0\}$ contains $\overline{U_I}$ in a concentric pseudohyperbolic disk of a fixed smaller radius. This is possible by $1-\rho(z,x)^2=(1-|z|^2)(1-|x|^2)/|1-\bar x z|^2$.

Define $H(z)=\sup_{w\in{\mathbb D}}|h(z,w)|/s$, $M_I=\sup_{D_I}H$, $m_I=\log(1/M_I)$. For a set $E\subset{\mathbb D}$ mark $J$ when $W_J\cap E\ne\varnothing$. Write $100I$ for the concentric arc of length $\min(100|I|,1)$.

<a id="theorem-a-condition-for-moving-zeros"></a>

#### Theorem 28.8.2.

 Suppose all zeros of $h$ project in the first coordinate into $E$ and, for some $A\ge1,\ p\ge0$, every $I$ satisfies

<a id="equation-cuts-for-approximate-powers-a-condition-for-moving-zeros"></a>

$$
\sum_{\substack{J\ {\rm marked},\ |J|\le 8|I|\\
                                   J\cap 100I\ne\varnothing}}
         |J|\ \le\ A(1+m_I)^p |I|.
\tag{28.8.7}
$$

 Then [(28.8.1)](#equation-cuts-for-approximate-powers) holds with constant $C_{k,p} A$. One may interchange coordinates. Only the boxes hit by the projection occur in [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros). For example a fixed number of Stolz regions of fixed aperture meets this condition with $p=0$, since at each scale only a bounded number of arcs are marked.

<a id="subsection-cuts-for-approximate-powers-arbitrarily-many-coordinate-slices"></a>

### (v) Arbitrarily many coordinate slices

Suppose $E=Z$ and $h(x,\cdot)=0$ for $x\in Z$. Then [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros) holds with absolute $A$ and $p=1$, even in the presence of additional zeros. For each marked $J$ select $x_J\in W_J\cap Z$. These points are distinct. At each $z\in D_I$, $d(z)\asymp |I|$ and $|z-z_I|\le C|I|$ with constants fixed by $R_0$. For $J$ occurring in [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros),

$$
-\log\rho(z,x_J)
       \ \ge\ \tfrac12(1-\rho(z,x_J)^2)
       \ \ge\ c |J|/|I| .
$$

 For fixed $w$, divide $h(\cdot,w)/s$ by the Blaschke product for any finite subset of the selected zeros. The quotient remains bounded by one, by successive applications of Schwarz's lemma at each zero. Take the supremum in $z,w$ on $D_I\times{\mathbb D}$ and then all finite subsets to get [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros).

**The closed cuts.** For each marked $J$ remove $\overline W_J$ and the radial segment at its left endpoint from depth $|J|$ to the unit circle. Denote the union inside the disk by $C$. Each closed piece connects to the exterior of the disk. This family is locally finite in ${\mathbb D}$. Thus $C$ is relatively closed, and every component of ${\mathbb D}\setminus C$ is simply connected. Indeed any simple closed polygon there has all the cuts outside its interior, by connectedness to the exterior. Its interior is therefore in the same component. Polygonal approximation and splitting at crossings give simple connectivity.

Under the hypothesis of [Theorem 28.8.2](#theorem-a-condition-for-moving-zeros) every zero lies over a cut. More generally the argument below works if on every component times ${\mathbb D}$ we have a holomorphic function satisfying [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch), regardless of how it is obtained.

<a id="subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once"></a>

### (vi) Charging a shared edge only once

Call $J$ active if $U_J\cap C\ne\varnothing$. For each $\tau>0$ we claim

<a id="equation-cuts-for-approximate-powers-charging-a-shared-edge-only-once"></a>

$$
\sum_{\substack{J\subset I\\ J\ {\rm active}}}
                 M_J^\tau |J|\le C_{p,\tau} A |I|.
\tag{28.8.8}
$$

 First count the active descendants of one $K$, temporarily ignoring the weight. A cut coming from a marked $B$ with $|B|\le 8|K|$ can meet $U_J$, $J\subset K$, only if $B$ meets $100K$. This follows from the angular width of $U_J$, or is automatic when $100K={\mathbb T}$. The box $\overline W_B$ meets only boundedly many such enlargements of comparable size. Its radial edge meets a bounded number at each scale $|J|\le 4|B|$, and larger scales have no incidence. Summing the geometric series costs $O(|B|)$. Use [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros) at $K$.

For $|B|>8|K|$ the boxes themselves are out of reach. All radial edges involved are at points of the grid of mesh $|K|$, so only boundedly many distinct rays can meet the enlargements. Their total cost, counting the union, is $O(|K|)$. Thus the unweighted sum for $K$ is at most $C A (1+m_K)^p |K|$.

For each integer $j\ge0$, select the maximal dyadic subarcs $K\subset I$ for which $m_K<j+1$. They are disjoint and cover all the indices under consideration with $j\le m_J<j+1$ by ancestry. Use the preceding count on these $K$'s and multiply by $\exp(-\tau j)$. Summing $C A |I|\sum_{j\ge0}(2+j)^p\exp(-\tau j)$ proves [(28.8.8)](#equation-cuts-for-approximate-powers-charging-a-shared-edge-only-once). No monotonicity of $m_J$ was used. $\square$

<a id="subsection-cuts-for-approximate-powers-a-density-for-the-correction"></a>

### (vii) A density for the correction

Use ordinary planar area $dA_0$ in this section. The sets $U_J$ have bounded overlap and $d(z)\asymp|J|$ on $U_J$. Consequently the density

$$
\sigma(z)=\sum_{J\ {\rm active}}
                  M_J^\tau\,\mathbf{1}_{U_J}(z)/|J|
$$

 satisfies

<a id="equation-cuts-for-approximate-powers-a-density-for-the-correction"></a>

$$
d(z)\sigma(z)\le C,\qquad
   \int_{Q_I}\sigma{\,d} A_0\le C_{p,\tau} A |I|,
   \qquad Q_I=\{z:\arg(z)/(2\pi)\in I,\ d(z)\le |I|\}.
\tag{28.8.9}
$$

 Here $I$ may be any arc. In fact an enlargement meeting $Q_I$ has $|J|\le 3|I|$ and angle in a fixed enlargement of $I$. Cover the possible indices by the descendants of a bounded number of dyadic intervals of length comparable to $|I|$, using the root if necessary. Each $U_J$ contributes at most $C M_J^\tau |J|$. This proves [(28.8.9)](#equation-cuts-for-approximate-powers-a-density-for-the-correction) by [(28.8.8)](#equation-cuts-for-approximate-powers-charging-a-shared-edge-only-once).

**A partition.** There are smooth nonnegative functions $\theta_J$, supported in $U_J$, with sum one and $|\nabla\theta_J|\le C/|J|$. For example convolve the indicators of the $|J|/300$ neighborhoods of the boxes with a smooth probability kernel supported at radius $|J|/600$. Divide by the sum, which is at least one since the original boxes cover the disk. Overlapping indices have comparable lengths.

Both parts of [(28.8.9)](#equation-cuts-for-approximate-powers-a-density-for-the-correction) are needed. The first controls the singularity in the disk integral of [§28.8(xiii)](#subsection-cuts-for-approximate-powers-the-linear-disk-correction). The second controls the contribution from points away from it. The bound is uniform even when a zero slice has very high multiplicity or when many marked boxes share the same ray.

<a id="subsection-cuts-for-approximate-powers-a-branch-defined-by-the-two-given-functions"></a>

### (viii) A branch defined by the two given functions

We first need a disk version with no restriction on zeros. On a disk assume $a,b$ satisfy the same bounds and $|h|\le S$, $0<S\le s$. Write $R=S^\beta,\ t=R^k,\ N=\log({\mathrm{e}}/t^2)$. We claim that $v$ on this disk has distance at most $C_k R\log({\mathrm{e}}/R)$ from bounded holomorphic functions.

Use a conformal disk coordinate. On $|a|>2t$, $x=h/a^{k+1}$ has modulus $<1/2$, so

$$
Y=\frac ba(1-x)^{-1/k},\qquad Y^k=a
$$

 is holomorphic, using the power with value one at $x=0$. There $|Y-b/a|\le C_k |a|^{1/k}|x|\le C_k R$. Let $U=\chi_1(|a|/t)Y$ with a smooth cutoff zero through 2 and one from 3 on. Extend by zero and use [(28.8.2)](#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the) to obtain $|U-v|\le C_k R$.

For $g={\bar\partial} U$ and

$$
\Phi=N^{-1}\log(1+|a|^2/t^2),\qquad
          \partial{\bar\partial}\Phi=\frac{t^2|a'|^2}
                                  {N(t^2+|a|^2)^2},
$$

 one has $0\le\Phi\le1$ and

<a id="equation-cuts-for-approximate-powers-a-branch-defined-by-the-two"></a>

$$
|g|^2\le C_k R^2 N\,\partial{\bar\partial}\Phi,\qquad
        |\partial g|\le C_k R N\,\partial{\bar\partial}\Phi .
\tag{28.8.10}
$$

 Indeed both derivatives are supported where $2t\le|a|\le3t$. Use $|Y|\le C_k R,\ |Y'|\le C_k R |a'|/t$, and $\partial\overline{a'}=0$. This is the point where taking an exact root on the transition region is useful.

<a id="subsection-cuts-for-approximate-powers-boundary-and-interior-estimates"></a>

### (ix) Boundary and interior estimates

Dilate $U,\Phi$ slightly so they are smooth up to the circle. The inequalities [(28.8.10)](#equation-cuts-for-approximate-powers-a-branch-defined-by-the-two) persist with $g$ the new barred derivative. Put $\ell=\log(1/|z|^2)$, take area $dA=dA_0/\pi$ and normalized arc length $dm$. By Green's identity, for $a_1\in H^2$,

$$
\int_{\mathbb D} (|a_1'|^2+|a_1|^2+|a_1|^2\partial{\bar\partial}\Phi)
                     \ell{{\,d} A} \le C\left\|a_1\right\|_2^2 .
$$

 Use radial means for the middle term and Green's identity for $|a_1|^2$ and $\partial{\bar\partial}(\mathrm{e}^\Phi |a_1|^2) =\mathrm{e}^\Phi(|a_1'+a_1\partial\Phi|^2+|a_1|^2\partial{\bar\partial}\Phi)$. One may first use dilates of $a_1$.

For any analytic polynomial $B$, Stokes' formula and $\partial\ell=-1/z$ give

$$
\int_{\mathbb T} z B U{{\,d} m} = \int_{\mathbb D} B g {{\,d} A}
                      = \int_{\mathbb D} \partial(z B g)\ell{{\,d} A} .
$$

 Factor $B=a_1 a_2$ with $\left\|a_1\right\|_2\left\|a_2\right\|_2=\left\|B\right\|_1$ by taking a square root of the outer factor and attaching the inner factor to $a_1$. Cauchy–Schwarz and [(28.8.10)](#equation-cuts-for-approximate-powers-a-branch-defined-by-the-two) bound the terms involving $g$ by $C_k R\sqrt N\left\|B\right\|_1$, and the term involving $\partial g$ by $C_k R N\left\|B\right\|_1$.

Hahn–Banach gives a boundary function of norm at most $C_k R N$ with these pairings. Subtract it from $U|_{\mathbb T}$ to obtain the trace of a bounded analytic function. Its Poisson extension differs from the harmonic extension of $U|_{\mathbb T}$ by at most $C_k R N$. By [(28.8.10)](#equation-cuts-for-approximate-powers-a-branch-defined-by-the-two) and Green's identity at each center, that harmonic extension differs from $U$ by at most $C_k R N$. Pass to a normal limit on undoing the dilation. Since $N\le C_k\log({\mathrm{e}}/R)$, this proves the claim. $\square$

<a id="subsection-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box"></a>

### (x) An approximant on each enlarged box

For each $J$ we have $|h|\le s M_J$ on $D_J\times{\mathbb D}$. Apply the disk result separately in each variable on this product, using $S=sM_J$. In both directions the resulting error is at most

<a id="equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box"></a>

$$
C_k r L M_J^{\beta/2}.
\tag{28.8.11}
$$

 Indeed $R=r M_J^\beta$ and $M_J^{\beta/2}\log(1/M_J)$ is bounded in terms of $k$.

Use a conformal coordinate $x$ mapping $D_J$ onto the unit disk, taking $z_J$ to zero. The image of $U_J$ is inside $|x|\le r_0$ for an absolute $r_0<1$. Choose $r_0<r_1<1$ fixed. At each point $\xi$ of $|x|=r_1$ take an approximant $b_\xi(w)$ holomorphic on ${\mathbb D}$ with error at most twice [(28.8.11)](#equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box). These can be chosen piecewise constant in $\xi$ by allowing a further factor of two. Indeed Cauchy's estimate gives uniform continuity of $a,b$ in $\xi$ uniformly in $w$, and the continuous function defining $v$ is uniformly continuous on the compact range of possible inputs, including the origin by [§28.8(i)](#subsection-cuts-for-approximate-powers-an-error-that-decreases-near-the-zeros).

Set

$$
G_J(x,w)=\frac1{2\pi i}
              \int_{|\xi|=r_1}\frac{b_\xi(w)}{\xi-x}{\,d}\xi .
$$

 This is holomorphic for $|x|<r_1,\ w\in{\mathbb D}$. For each fixed $w$, use a horizontal approximant from [(28.8.11)](#equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box) in the same Cauchy formula and compare on the circle. The kernel has bounded $L^1$ norm on $|x|\le r_0$. Consequently

<a id="equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box-2"></a>

$$
|G_J-v|\le C_k r L M_J^{\beta/2}
                        \quad\text{on }U_J\times{\mathbb D} .
\tag{28.8.12}
$$

 The cost is independent of the location of the box.

<a id="subsection-cuts-for-approximate-powers-an-elementary-disk-integral"></a>

### (xi) An elementary disk integral

Here is the bound used in [§28.8(iii)](#subsection-cuts-for-approximate-powers-an-estimate-for-every-branch). For a smooth function $f$ with $|f|\le M(1-|z|^2)^{-1-\alpha}$, $0<\alpha\le1$, the equation ${\bar\partial} U=f$ on the disk has a solution with

$$
|U(z)|\le\frac{C M}{\alpha}(1-|z|^2)^{-\alpha}.
$$

 Use the integral

$$
U(z)=\int_{\mathbb D}\frac{f(\xi)}{z-\xi}
        \left(\frac{1-|\xi|^2}{1-\bar\xi z}\right)^3{{\,d} A}(\xi),
                            \qquad dA=dA_0/\pi .
$$

 The factor in parentheses is holomorphic in $z$ and equals one on the diagonal. Thus the disk Cauchy kernel gives the required equation, first locally near the diagonal and then using holomorphy of the remainder.

For absolute convergence and the bound use $y=(z-\xi)/(1-\bar z\xi)$. Substitution gives

$$
|U(z)|\le M(1-|z|^2)^{-\alpha}
      \int_{\mathbb D} \frac{(1-|y|^2)^{2-\alpha}}
                    {|y|\,|1-\bar z y|^{4-2\alpha}}{{\,d} A}(y).
$$

 The angular mean of $|1-Re^{it}|^{-b}$, with $2\le b\le4$, is at most $C(1-R)^{1-b}$. For $R\ge1/2$ integrate using $|1-Re^{it}|\ge c(1-R+|t|)$ on $|t|\le\pi$. For smaller $R$ the bound is direct. The radial integral is consequently at most

$$
C\int_0^1(1-u)^{-1+\alpha}{\,d} u=C/\alpha .
$$

 This proves the claimed weighted bound. $\square$

<a id="subsection-cuts-for-approximate-powers-the-only-error-is-over-the-cuts"></a>

### (xii) The only error is over the cuts

For a component $\mathcal O$ of ${\mathbb D}\setminus C$, $h$ is zero-free on the simply connected domain $\mathcal O\times{\mathbb D}$. Use a single branch from [§28.8(iii)](#subsection-cuts-for-approximate-powers-an-estimate-for-every-branch) throughout that product, denoted by $G_{\mathcal O}$. For every inactive $J$, let $G_J$ be its component's branch on $U_J\times{\mathbb D}$. For active $J$ use [(28.8.12)](#equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box-2). Put

$$
V(z,w)=\sum_J\theta_J(z)G_J(z,w).
$$

 This locally finite sum is smooth in $z$ and holomorphic in $w$. We have

<a id="equation-cuts-for-approximate-powers-the-only-error-is-over-the"></a>

$$
|V-v|\le C_k r L,\qquad
                |{\partial_{\bar z}} V|\le C_k r L\,\sigma(z),
\tag{28.8.13}
$$

 where $\tau=\beta/2$ in [§28.8(vi)](#subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once).

For the derivative, if there is an inactive index at $z$, all inactive terms there come from the same branch. Subtract that branch from every term paired with ${\partial_{\bar z}}\theta_J$, since the derivatives sum to zero. On the support of each remaining term the branch error is at most $C_k r L M_J^\tau$ by [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch), because $H(z)\le M_J$. Use [(28.8.12)](#equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box-2) for $G_J$. If every index there is active, simply subtract the number $v(z,w)$ from the terms paired with ${\partial_{\bar z}}\theta_J$ and use [(28.8.12)](#equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box-2). We never differentiate $v$.

By [(28.8.9)](#equation-cuts-for-approximate-powers-a-density-for-the-correction) and the linear disk formula in [§28.8(xiii)](#subsection-cuts-for-approximate-powers-the-linear-disk-correction), solve ${\partial_{\bar z}} T={\partial_{\bar z}} V$ with ${\left\|T\right\|_{\infty}}\le C_{k,p} A r L$, retaining holomorphy in $w$. The difference $V-T$ is jointly holomorphic. Thus [(28.8.13)](#equation-cuts-for-approximate-powers-the-only-error-is-over-the) followed by [(28.8.3)](#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the-2) gives [(28.8.1)](#equation-cuts-for-approximate-powers) with the asserted constant. $\square$

The argument used [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch) on the good components and [(28.8.12)](#equation-cuts-for-approximate-powers-an-approximant-on-each-enlarged-box-2) on the cuts. The number of components is immaterial.

<a id="subsection-cuts-for-approximate-powers-the-linear-disk-correction"></a>

### (xiii) The linear disk correction

For completeness let $\sigma\ge0$ satisfy [(28.8.9)](#equation-cuts-for-approximate-powers-a-density-for-the-correction) with both bounds at most $B\ge1$. Use ordinary area, $d\lambda=\sigma dA_0$, and

$$
H_\xi(z)=\int_{|x|\ge|\xi|}
                      \frac{1+\bar x z}{1-\bar x z}{\,d}\lambda(x).
$$

 For $|f(z,w)|\le M\sigma(z)$, holomorphic in $w$, use the exponential kernel of P. W. Jones as in the disk argument of [§6.1(i)](structured-data-and-the-singular-reduction.md#subsection-structured-rows-on-the-polydisk-and-a-bounded-linear-solution-with-parameters),

$$
T(z,w)=\frac1\pi\int_{\mathbb D}
       \frac{f(\xi,w)(1-|\xi|^2)}{(z-\xi)(1-\bar\xi z)}
       \exp\left(\frac{H_\xi(\xi)-H_\xi(z)}{B}\right){\,d} A_0(\xi).
$$

 The factor multiplying $1/(z-\xi)$ apart from $f$ is holomorphic in $z$ and equals one at $z=\xi$. Thus ${\partial_{\bar z}} T=f$.

To prove the absolute bound, write $P_z(x)=(1-|z|^2 |x|^2)/|1-\bar x z|^2$. We have ${\operatorname{Re}} H_\xi(\xi)\le C B$. Indeed on the integration region the numerator of $P_\xi(x)$ is at most $4(1-|\xi|)$. Sum [(28.8.9)](#equation-cuts-for-approximate-powers-a-density-for-the-correction) over boxes of doubling lengths centered at the angle of $\xi$, starting at $1-|\xi|$, using the lower bound of order the box length on the denominator before squaring, on successive annuli. For $|\xi|\le1/2$ use the total mass bound.

On $|z-\xi|<d(z)/2$, [(28.8.9)](#equation-cuts-for-approximate-powers-a-density-for-the-correction) gives a contribution at most $C M B$ by direct integration of $1/|z-\xi|$. Outside this disk, $|1-\bar\xi z|\le |z-\xi|+2d(z)\le5|z-\xi|$. We finish the estimate in [§28.8(xiv)](#subsection-cuts-for-approximate-powers-two-commuting-groups-of-continuations).

<a id="subsection-cuts-for-approximate-powers-two-commuting-groups-of-continuations"></a>

### (xiv) Two commuting groups of continuations

The remaining part of the absolute integral is at most

$$
C M \int_{\mathbb D} P_z(\xi)\exp\left(
       -B^{-1}\int_{|x|\ge|\xi|}P_z(x){\,d}\lambda(x)\right)
                       {\,d}\lambda(\xi)\le C M B.
$$

 Integrate the radial derivative of the exponential of the negative tail. The tail is absolutely continuous for fixed $z$. The integral formula is linear with a fixed kernel. It preserves holomorphy in $w$ by dominated convergence or Morera's theorem. The distributional equation follows by the Cauchy kernel identity locally, with locally uniform convergence of the part away from the diagonal. This completes the proof of the disk formula.

**Continuation.** Now take $h$ as in [Theorem 28.8.1](#theorem-cuts-for-approximate-powers). On $\Omega=({\mathbb D}\setminus Z)\times({\mathbb D}\setminus W)$ fix a germ of $(c,\varphi)$ from [§28.8(iii)](#subsection-cuts-for-approximate-powers-an-estimate-for-every-branch). Continuation along a loop gives a new germ

<a id="equation-cuts-for-approximate-powers-two-commuting-groups-of-continuations"></a>

$$
(\omega c,\ \gamma\circ\varphi),\qquad
       \omega^{k(k+1)}=1,\qquad \gamma\in{\rm Aut}({\mathbb D}).
\tag{28.8.14}
$$

 In fact $\gamma$ lifts the automorphism $(X,Y)\mapsto(\omega^{-k}X,\omega^{-(k+1)}Y)$ of the curve. Such a lift is fixed uniquely by the endpoint over the base point, by covering space uniqueness. It is an automorphism by lifting the inverse. Even for a constant map use the action on the full curve to specify the lift.

Composition of changes in [(28.8.14)](#equation-cuts-for-approximate-powers-two-commuting-groups-of-continuations) follows the loop product in one of its two ordering conventions. Projection of this group of pairs onto the $\gamma$ coordinate is injective, because $\omega^k=\omega^{k+1}=1$ forces $\omega=1$. The subgroups for the two coordinate directions commute elementwise, by the product formula for $\pi_1(\Omega)$.

<a id="subsection-cuts-for-approximate-powers-when-a-single-coordinate-suffices"></a>

### (xv) When a single coordinate suffices

If both subgroups have a nonidentity element, the generated group is abelian. Indeed the centralizer in ${\rm Aut}({\mathbb D})$ of any nonidentity element is abelian. With an interior fixed point, conjugate to a rotation. With one boundary fixed point, use translations of the upper half-plane. With two, conjugate to a positive dilation, whose commuting maps preserve the attracting and repelling points separately. Each subgroup lies in the centralizer of a nonidentity element of the other.

In the abelian case average [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch) over continuations. For clarity, the group is countable, since the punctures are discrete and loops in the two open disks with points removed can be approximated by polygonal loops. List generators $\gamma_1,\gamma_2,\ldots$, repeating the identity as needed. On the universal cover of $\Omega$ average the branches obtained by $\prod_{i\le n}\gamma_i^{j_i}$ for $0\le j_i<n$. The uniform bound in [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch) gives a normal family. Continuing the average by a fixed generator changes it in supremum norm by $O_k(1/n)$, by cancellation of two shifted sums. A normal limit therefore descends to $\Omega$. It extends by boundedness across the missing coordinate slices and satisfies [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch) by continuity.

Otherwise one subgroup is trivial. Interchange variables so that it is the second. Cut the first disk for $E=Z$ using [§28.8(v)](#subsection-cuts-for-approximate-powers-arbitrarily-many-coordinate-slices). On each good component $\mathcal O$, a single branch is defined on $\mathcal O\times({\mathbb D}\setminus W)$, since the first factor is simply connected and continuation in the other is trivial. Extend across $\mathcal O\times W$ by boundedness. Estimate [(28.8.6)](#equation-cuts-for-approximate-powers-an-estimate-for-every-branch) persists. Use [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros) from [§28.8(v)](#subsection-cuts-for-approximate-powers-arbitrarily-many-coordinate-slices) and apply [§28.8(vi)](#subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once)–[§28.8(xiii)](#subsection-cuts-for-approximate-powers-the-linear-disk-correction). This proves [Theorem 28.8.1](#theorem-cuts-for-approximate-powers) in all cases. $\square$

<a id="subsection-cuts-for-approximate-powers-what-a-failure-for-pairs-would-require"></a>

### (xvi) What a failure for pairs would require

For a continuous $u$ on the closed bidisk with ${\left\|u\right\|_{\infty}}\le1$, suppose $a,b$ are in the bidisk algebra, bounded by one, and

$$
{\left\|u^2-a\right\|_{\infty}},\ {\left\|u^3-b\right\|_{\infty}}\le t,\qquad 0<t<1/10.
$$

 Then ${\left\|a^3-b^2\right\|_{\infty}}\le 5t$ by telescoping. If the hypotheses on zeros in [Theorem 28.8.1](#theorem-cuts-for-approximate-powers) or [Theorem 28.8.2](#theorem-a-condition-for-moving-zeros) hold at $s=5t,\ k=2$, we have

<a id="equation-cuts-for-approximate-powers-what-a-failure-for-pairs-would"></a>

$$
\boxed{\quad{\operatorname{dist}}(u,{A(\mathbb D^2)})
          \le C_p A\,t^{1/6}\log({\mathrm{e}}/t).\quad}
\tag{28.8.15}
$$

 Use $A=p=1$ for [Theorem 28.8.1](#theorem-cuts-for-approximate-powers). Indeed on $|a|\le 2s^{1/3}$ both $u$ and the regularized quotient are $O(s^{1/6})$. Else $|a u-b|\le2t$ and [(28.8.2)](#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the)–[(28.8.3)](#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the-2) give the comparison. Dilate the bounded holomorphic approximant slightly. Uniform continuity of $u$ gives the closed bidisk assertion after taking the infimum.

**The connection to the full problem.** [§28.6(iii)](#subsection-approximate-squares-and-cubes-the-two-simultaneous-approximation-errors)–[§28.6(vi)](#subsection-approximate-squares-and-cubes-from-a-scalar-modulus-to-the-pair-theorem) reduce the corona theorem for pairs to an integrable bound in this approximation problem, with measure $dt/t$. To specify the consequence without assuming that reduction, [§28.8(xvii)](#subsection-cuts-for-approximate-powers-choosing-a-stable-perturbation) and [§28.8(xviii)](#subsection-cuts-for-approximate-powers-getting-the-square-and-cube) give the main steps directly.

If uniform estimates fail for pairs, there are examples with distance at least $c/\log^2({\mathrm{e}}/t)$ along a sequence $t\downarrow0$. By [(28.8.15)](#equation-cuts-for-approximate-powers-what-a-failure-for-pairs-would), at these scales every permitted pair of approximants must violate the hypothesis of [Theorem 28.8.1](#theorem-cuts-for-approximate-powers). In [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros), for any fixed $p$, the required $A$ must grow at least as fast as $c_p t^{-1/6}/\log^3({\mathrm{e}}/t)$ in either orientation.

<a id="subsection-cuts-for-approximate-powers-choosing-a-stable-perturbation"></a>

### (xvii) Choosing a stable perturbation

For a nonvanishing pair $F\in A(\mathbb D^2)^{1\times 2}$, write $M(F)$ for the least column norm as an infimum in $FY=1$. Use the Euclidean norm. This is finite by the maximal ideal theorem and polynomial density. It equals the infimum for bounded holomorphic columns, by dilation and division by the resulting pairing, which tends uniformly to one.

Failure of a uniform estimate gives such pairs with $2\delta\le |F|\le1$ and arbitrarily large costs, for some $\delta>0$. One can use dilations and normal families here. Starting at large cost, change the pair by a constant row of maximum coordinate modulus at most $d=1/\log^2({\mathrm{e}} M(F))$ whenever this more than doubles the cost. The sum of the allowed steps is bounded by $\sum_{j\ge0}1/\log^2({\mathrm{e}} 2^j M_{\rm start})$, tending to zero. Thus $\delta\le |F|\le2$ throughout. The process terminates since for each starting pair the costs on this compact set of shifts are locally bounded by division by a nearby pairing. Write $M=M(F)$ at termination.

For $F_\lambda=F+\lambda,\ |\lambda|_\infty<d$, use $p=F^*/|F|^2,\ p_\lambda=p/(1+\lambda p)$ and $J_\lambda=(-F_{\lambda,2},F_{\lambda,1})^{\mathsf T}$. Solutions have the form $p_\lambda+J_\lambda b_\lambda$. The class of $b_\lambda$ in $C(\overline{{\mathbb D}}^2)/{A(\mathbb D^2)}$ is well defined, since two solutions differ by $J_\lambda$ times an algebra element, obtained by a determinant. Its norm is $O_\delta(M)$ by taking solutions of norm at most $3M$ using stability. The class is holomorphic by local division of a fixed solution by its new pairing. Lift its Taylor coefficients individually within twice their norms. The resulting series converges on the half polydisk by Cauchy's bounds, giving a holomorphic family of algebra solutions $Y_\lambda$ of norm $O_\delta(M)$.

<a id="subsection-cuts-for-approximate-powers-getting-the-square-and-cube"></a>

### (xviii) Getting the square and cube

Use $L_\lambda=(-Y_{\lambda,2},Y_{\lambda,1})/M$, $L=L_0$. Thus $F_\lambda\wedge L_\lambda=1/M$, using the determinant of rows. Write

$$
h_0=L p,\quad R=L-h_0 F,\quad
       {\left\|R\right\|_{\infty}}\le 1/(\delta M),\qquad
       {\operatorname{dist}}(h_0,{A(\mathbb D^2)})\ge 1/4
$$

 for large $M$. Indeed $|R|=1/(M|F|)$ by orthogonal projection, and $M(L-aF)$ rotates to a solution for every $a\in{A(\mathbb D^2)}$, so ${\left\|L-aF\right\|_{\infty}}\ge1$.

Let $D$ have rows $\partial_{\lambda_i}L_\lambda|_0$, $T=\tfrac12\operatorname{tr}D$, $B=TI-D$. Differentiating the determinant once gives $L=F\,{\rm adj}\,D$. Thus, with $v_0=h_0-T$,

$$
FB=v_0F+R,\qquad B^2=P I,\qquad
         P=B_{11}^2+B_{12}B_{21}.
$$

 Differentiating twice expresses $2D_{12},-2D_{21},D_{22}-D_{11}$ as $-F\wedge\partial_{\lambda_i}\partial_{\lambda_j}L_\lambda|_0$ for $11,22,12$, respectively. Hence $P=FC_1$ with ${\left\|C_1\right\|_{\infty}}\le C_\delta d^{-3}$ by using one such factor and ${\left\|D\right\|_{\infty}}\le C_\delta/d$. Now $(P-v_0^2)F=v_0R+RB$, and $FBC_1-v_0^3=RC_1+v_0(P-v_0^2)$.

Take $u=c_\delta d v_0$ for small fixed $c_\delta>0$. Then $u$ has norm at most $1/2$ and distance at least $c_\delta d/4$. Its square and cube are approximated by $(c_\delta d)^2P,(c_\delta d)^3FBC_1$ with errors $t=C_\delta/M$. The approximants have norm at most one for large $M$. This proves the assertion in [§28.8(xvi)](#subsection-cuts-for-approximate-powers-what-a-failure-for-pairs-would-require).

<a id="subsection-cuts-for-approximate-powers-a-moving-zero-and-an-uncovered-case"></a>

### (xix) A moving zero and an uncovered case

**A moving zero.** For $0<\lambda<1$ let $a=\lambda,\ b=\lambda^{3/2}(1+(z-w/2)/4)$. Then $a^3-b^2$ vanishes exactly on $z=w/2$ in the bidisk. Its projection to the first disk lies in $|z|<1/2$, so [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros) needs only a bounded number of marked boxes, independently of $\lambda$. Use small $\lambda$ for the size assumptions. This illustrates the geometry of [Theorem 28.8.2](#theorem-a-condition-for-moving-zeros).

**Why some zeros are still difficult.** Replace $w/2$ by $w$. The projection of the diagonal onto either disk is the whole disk. Every dyadic box is marked, so [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros) fails already at the root for either choice of coordinate. The example itself has a constant $a$ and poses no approximation difficulty. It shows that [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros) cannot follow from smallness of the defect alone.

For general $a,b$ we lack a bound for cuts depending on both variables or another way to select the approximants. [Theorem 28.8.1](#theorem-cuts-for-approximate-powers) deals with a product complement by the two commuting continuation groups. [Theorem 28.8.2](#theorem-a-condition-for-moving-zeros) deals with one projection by [(28.8.7)](#equation-cuts-for-approximate-powers-a-condition-for-moving-zeros). Neither argument presently covers an unrestricted moving zero set. The deduction from approximate powers in [§28.8(xvi)](#subsection-cuts-for-approximate-powers-what-a-failure-for-pairs-would-require) also uses two generators.

**Dependencies.** The covering construction adapts [§28.7](#section-consecutive-powers-and-triangle-covers). The disk correction is included in full to specify the required uniformity. The application develops [§28.6](#section-approximate-squares-and-cubes).

<a id="section-finite-disk-tests-and-prescribed-taylor-zeros"></a>

## 28.9. Finite disk tests and prescribed Taylor zeros

Taylor gaps in a disk algebra encode missing powers of a numerical semigroup. The full test requires lower bounds for the indicated projections at both orders, with a solution estimate independent of the semigroup parameter.

<a id="subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice"></a>

### (i) Two families of averages suffice

Here is a one-variable version of the full question. The unknown is a bounded disk function in each component. All the constraints on its Taylor coefficients are exact zeros. For $N\ge2$ put

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice"></a>

$$
\begin{aligned}
  \Lambda_N&=N\mathbb Z_{\ge0}+(N+1)\mathbb Z_{\ge0}
     =\bigcup_{d\ge0}[Nd,(N+1)d]\cap\mathbb Z,\\
  A_N&=\{h\in{H^\infty}({\mathbb D}): \widehat h(k)=0\ \text{for }k\notin\Lambda_N\}.
 \end{aligned}
\tag{28.9.1}
$$

 Thus $A_N$ is a closed algebra. Every integer from $c_N=N(N-1)$ onwards belongs to $\Lambda_N$.

For $l=N,N+1$, $0\le b<1$ and $t\in{\mathbb D}$ define

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-2"></a>

$$
\mathcal P_{l,b}h(t)=
   \frac{\displaystyle\sum_{\xi^l=1}|1-b\xi|^{-2}h(\xi t)}
        {\displaystyle\sum_{\xi^l=1}|1-b\xi|^{-2}},\qquad
 \mathcal P_{l,1}h(t)=h(t).
\tag{28.9.2}
$$

 These are convex averages. Apply them entrywise to a row.

<a id="theorem-two-families-of-averages-suffice"></a>

#### Theorem 28.9.1.

 The full bidisk corona theorem is equivalent to the following assertion for all $m$ and $\delta>0$. Let $f\in A_N^m$ be a row with entries of norm at most one, satisfying

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3"></a>

$$
\max_j |\mathcal P_{l,b}f_j(t)|\ge\delta
       \quad (l=N,N+1,\ 0\le b\le1,\ t\in{\mathbb D}).
\tag{28.9.3}
$$

 Then $fG=1$ for a column $G\in A_N^m$ of norm at most $C(m,\delta)$, independent of $N$.

The case $b=1$ by itself is insufficient, even for two entries. [§28.9(vii)](#subsection-finite-disk-tests-and-prescribed-taylor-a-hidden-common-zero-costs-exponentially) gives examples, one for each family in [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3). The reduction will use a fixed proportion of the first $N^2$ Taylor coefficients. The rest of the construction only needs the ordinary disk theorem.

<a id="subsection-finite-disk-tests-and-prescribed-taylor-why-uniform-bounds-may-be-used"></a>

### (ii) Why uniform bounds may be used

First we record that a qualitative positive answer for all finite rows on the bidisk implies estimates depending only on the number of entries and the pointwise lower bound. We give the argument to keep track of what the one-variable theorem assumes.

Given any sequence of normalized rows $F_k$ on the bidisk with a common lower bound $\delta>0$ and a fixed number of entries, list them with infinite repetitions as $R_j$. Use the disk functions $\psi_j$ and automorphisms $A_j$ of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). With weights in the first coordinate, form a row with one extra entry:

$$
H(x)=\sum_j\psi_j(z)^2 R_j(A_j^{-1}(x)),\qquad
 h(z)=1-\sum_j\psi_j(z)^2 .
$$

 The series converge locally uniformly. If $|h(z)|<\epsilon$, then $\sum_j|\psi_j(z)|^2>1-\epsilon$. Since $\sum_j|\psi_j(z)|\le1$, some $|\psi_j(z)|>1-\epsilon$. Consequently

$$
\max_i |H_i(x)|\ge (1-\epsilon)^2\delta-\epsilon^2.
$$

 Choose $\epsilon$ small. The row $(h,H)$ has a positive lower bound and hence a bounded solution under the qualitative hypothesis. For each $k$, along the indices with $R_j=F_k$,

$$
(h,H)\circ A_j\longrightarrow (0,F_k)
$$

 locally uniformly, by the weight estimates of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). A normal limit of the composed solution columns gives a solution for $F_k$ with the same norm bound, independent of $k$. Applying this to a hypothetical sequence with unbounded solution costs proves the claim. $\square$

**The link with [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** We may therefore replace the bidisk hypothesis of [§28.9(i)](#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice) by qualitative solvability for all the rows in [(6.4.1)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary). Conversely, in order to prove that hypothesis from the disk assertion, it suffices to recover bounded solutions for an arbitrary normalized bidisk row. No search for bounds on the singular generator is needed in the passage between the two statements.

<a id="subsection-finite-disk-tests-and-prescribed-taylor-separating-the-two-radii"></a>

### (iii) Separating the two radii

Write $\mathcal R_N P(t)=P(t^N,t^{N+1})$. For a polynomial $P$ of total degree at most $D$, with $1\le D\le N/2$, we have

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-separating-the-two-radii"></a>

$$
\begin{aligned}
 \big|\mathcal P_{N,b}\mathcal R_N P(t)
       -P(t^N,b t^{N+1})\big|&\le C(D/N){\left\|P\right\|_{\infty}},\\
 \big|\mathcal P_{N+1,b}\mathcal R_N P(t)
       -P(b t^N,t^{N+1})\big|&\le C(D/N){\left\|P\right\|_{\infty}}.
\end{aligned}
\tag{28.9.4}
$$

 All constants in this section are absolute. For the first estimate, fix $z=t^N$, set $p(y)=P(z,y)$ and $y=t^{N+1}$. The root average on $y^j$, $0\le j\le D$, is multiplication by

$$
\frac{b^j+b^{l-j}}{1+b^l},\qquad l=N.
$$

 This follows by summing the Poisson series $\sum_{k\in\mathbb Z} b^{|k|}\xi^k$ over the roots, first with the factor $\xi^j$ and then without it. For $0<b<1$ the error is exactly

$$
\frac{b^l}{1+b^l}\big(p(y/b)-p(by)\big).
$$

 If a polynomial of degree at most $D$ has norm $M$ on the disk, it has norm at most $R^D M$ on $R{\mathbb D}$, $R\ge1$, by reversal. Cauchy's estimate at radius $R/D$ about points of $R{\mathbb D}$ bounds its derivative there by ${\mathrm e} D R^{D-1}M$. Thus the error is bounded by

$$
2{\mathrm e} D (1-b)b^{l-D} M\le C(D/l)M .
$$

 The endpoints follow by continuity. For the other average, $\xi^N=\xi^{-1}$ when $\xi^{N+1}=1$, and the weights are unchanged by inversion. Apply the same argument in the first variable. $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-recovering-a-polynomial-on-the-bidisk"></a>

### (iv) Recovering a polynomial on the bidisk

A second useful inequality for $D\le N/(2\pi{\mathrm e})$ is

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk"></a>

$$
{\left\|P\right\|_{\infty}}\le 2{\left\|\mathcal R_N P\right\|_{\infty}}.
\tag{28.9.5}
$$

 Indeed, for each $|z|=1$ the $N$ choices $t^N=z$ give $N$ equally spaced values of $t^{N+1}$. The derivative estimate above on the unit disk bounds the sampling error by $\pi{\mathrm e} (D/N){\left\|P\right\|_{\infty}}$. Take a maximum on the distinguished boundary.

**The lower bound.** Let $0<R\le1$. Suppose a polynomial row $P$ as above satisfies ${\left\|P\right\|_{\infty}}\le M$ and

$$
\max_j |\mathcal P_{l,b} \mathcal R_N P_j(t)|\ge u>0
       \quad(l=N,N+1,\ 0\le b\le1,\ |t|<R).
$$

 Then

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk-2"></a>

$$
\max_j |P_j(z,w)|\ge u-C M D/N
           \quad (|z|<R^N,\ |w|<R^{N+1}).
\tag{28.9.6}
$$

 For $|w|\le |z|^{(N+1)/N}$ and $z\ne0$, choose an $N$-th root $t$ of $z$ for which the argument of $t^{N+1}$ is within $\pi/N$ of the argument of $w$, with any choice for $w=0$. Let $b=|w|/|t|^{N+1}$. The difference $|w-bt^{N+1}|$ is at most $\pi/N$, so the derivative estimate and the first part of [(28.9.4)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-separating-the-two-radii) give [(28.9.6)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk-2). In the complementary case use an $(N+1)$-st root of $w$, $b=|z|/|t|^N$, and the second part of [(28.9.4)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-separating-the-two-radii). At the origin both averages evaluate $P(0,0)$.

**Truncation convention.** Below we use the multiplier $V_L=2\mathcal F_{2L}-\mathcal F_L$ for $L\ge1$, where $\mathcal F_j$ has multiplier $(1-|k|/j)_+$. The Fejér kernels are nonnegative of integral one, so $\|V_L\|\le3$. It preserves every coefficient through degree $L$ and kills all terms from degree $2L$ on. We use it also on simultaneous rotations on the bidisk, where the degree is the total degree.

<a id="subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk"></a>

### (v) From a disk assertion to the bidisk

Assume the assertion [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3) with its conclusion. Take an arbitrary normalized bidisk row $F$ with lower bound $\delta>0$. We first produce rows to which the assertion applies. Choose a small fixed $\alpha>0$ and a large fixed $a>0$, in that order, depending on $\delta$. For $N$ large set

$$
L=\lfloor\alpha N\rfloor,\qquad r=\mathrm e^{-a/N},\qquad
     P=V_L F,\qquad f_N(t)=F(r t^N,r t^{N+1}).
$$

 Each entry of $f_N$ is in the unit ball of $A_N$. Also ${\left\|P\right\|_{\infty}}\le3$, and we have

${\left\|(F-P)(r\,\cdot)\right\|_{\infty}}\le4r^{L+1}$ by the order of vanishing under simultaneous dilations. Use [(28.9.4)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-separating-the-two-radii) on $P(r\,\cdot)$. Since [(28.9.2)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-2) is contractive, for $l=N$ we have

$$
\left|\mathcal P_{N,b} f_N(t)-F(r t^N,b r t^{N+1})\right|
             \le C\alpha+8\mathrm e^{-a\alpha}.
$$

 For $l=N+1$ the other comparison is $F(b r t^N,r t^{N+1})$. With the stated choices the errors are below $\delta/2$. Thus there are solutions $G_N\in A_N^m$ with a common bound.

**Lifting the solutions.** Set $K=\lfloor N^2/100\rfloor$. Each exponent $k<2K$ in $\Lambda_N$ has a unique expression $k=Nd+j$, $0\le j\le d$, since $d<N$. Replace $t^k$ in $V_K G_N$ by $z^{d-j}w^j$. The resulting polynomial column $H_N$ has total degree at most $N/50$, so [(28.9.5)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk) gives ${\left\|H_N\right\|_{\infty}}\le6{\left\|G_N\right\|_{\infty}}$. The restriction of $F(r\,\cdot)H_N-1$ has all coefficients through $K$ zero. By the same uniqueness, every fixed Taylor coefficient of this bidisk difference is zero for all sufficiently large $N$. Since $r\to1$, a normal limit of $H_N$ solves $F H=1$. $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-from-a-bidisk-theorem-to-the-disk-assertion"></a>

### (vi) From a bidisk theorem to the disk assertion

Assume the full bidisk theorem, with uniform bounds as justified in [§28.9(i)](#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice). Take a row $f$ satisfying [(28.9.1)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice)–[(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3). For large $N$ set

$$
K=\lfloor\alpha N^2\rfloor,\qquad R=\mathrm e^{-a/N^2},
$$

 where $\alpha>0$ will be small in terms of $\delta$, and then $a>0$ large. Lift $V_K f$ as in [§28.9(v)](#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk) to a polynomial row $P$, so that $\mathcal R_N P=V_K f$. Its degree is at most $2\alpha N$, and [(28.9.5)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk) gives ${\left\|P\right\|_{\infty}}\le6$. For $|t|\le R$,

$$
|f(t)-V_K f(t)|\le 4R^{K+1}\le4\mathrm e^{-a\alpha}.
$$

 All the averages have error at most this much. By [(28.9.6)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk-2), the row $P(R^N z,R^{N+1}w)$ has lower bound at least $\delta-C\alpha-4\mathrm e^{-a\alpha}\ge\delta/2$ on the bidisk. It therefore has a bounded solution $H$ of norm controlled by $m,\delta$. Set $h=\mathcal R_N H$. Then

$$
(V_K f)(Rt)h(t)=1.
$$

We recover the first $K$ coefficients of $h(t/R)$ by the polynomial $g(t)=(V_K h)(t/R)\in A_N^m$. Its norm is at most $3R^{-2K}{\left\|H\right\|_{\infty}}\le3\mathrm e^{2a\alpha}{\left\|H\right\|_{\infty}}$, by polynomial reversal. Thus $e=1-fg\in A_N$ vanishes through $K$. Choose $p=\lceil1/\alpha\rceil$, so $p(K+1)\ge c_N$. By the ordinary disk theorem at $b=1$, choose a bounded disk column $B$ with $fB=1$. Now

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-from-a-bidisk-theorem-to-the"></a>

$$
G=g\sum_{j=0}^{p-1}e^j+e^p B
\tag{28.9.7}
$$

 belongs to $A_N^m$ by [(28.9.1)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice) and solves the equation with a uniform bound. For the finitely many smaller $N$, take $g$ constant of norm at most $1/\delta$ solving $f(0)g=1$ and use $p=N$, since $e$ vanishes to order at least $N$. This proves the equivalence. $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-a-hidden-common-zero-costs-exponentially"></a>

### (vii) A hidden common zero costs exponentially

Consider the row

$$
f(t)=\tfrac12 (t^N,t^{N+1}-1/2).
$$

 For $l=N$, the first coordinate stays fixed in the average [(28.9.2)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-2) and $t^{N+1}$ is multiplied by a real number between 0 and 1. If $|t|^N\ge1/4$, the first entry of the average has modulus at least $1/8$. Otherwise use the second. Thus the lower bound $1/8$ holds throughout the first family, including $b=1$. The other family detects a common zero by taking $l=N+1,\ b=0,\ t^{N+1}=1/2$.

Let $fG=1$ with $G\in A_N^2$. At the exponents $j(N+1)$ for $0\le j<N$, the term $t^N G_1$ has zero coefficient. For $j=0$ this is immediate. Otherwise the predecessor is $j(N+1)-N=(j-1)N+j$, which lies in the gap following the interval for $d=j-1$ in [(28.9.1)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice). Comparing coefficients yields

$$
\widehat G_2(0)=-4,\qquad
      \widehat G_2(j(N+1))=2\widehat G_2((j-1)(N+1))
                   \quad (1\le j<N).
$$

 In particular ${\left\|G\right\|_{\infty}}\ge 2^{N+1}$. The two-variable row $(z,w-1/2)/2$ vanishes at $(0,1/2)$.

**Interchanging the roles.** For $(t^N-1/2,t^{N+1})/2$, the family $l=N+1$ alone has lower bound at least $1/16$: if $|t|^{N+1}<1/8$, then $|t|^N<(1/8)^{2/3}=1/4$. The family $l=N$ gives a zero at $b=0,\ t^N=1/2$. At the exponents $jN$ for $0\le j\le N$, no term from $t^{N+1}G_2$ contributes, since $jN-(N+1)=(j-2)N+N-1$ is outside $\Lambda_N$. The same recurrence gives ${\left\|G\right\|_{\infty}}\ge 2^{N+2}$. These are counterexamples to dropping either group of tests. They satisfy neither the full hypothesis [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3) nor the bidisk hypothesis. $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-one-finite-functional-for-two-entries"></a>

### (viii) One finite functional for two entries

The one-variable assertion has a useful dual form for two generators. Let $d=c_N-1=N^2-N-1$. For every integer $k$ one has

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries"></a>

$$
k\notin\Lambda_N \quad\Longleftrightarrow\quad
                        d-k\in\Lambda_N .
\tag{28.9.8}
$$

 Indeed write $k=Nq+j,\ 0\le j<N$, allowing negative $q$. Membership is equivalent to $q\ge j$, whereas $d-k=N(N-2-q)+(N-1-j)$ belongs precisely when $q<j$.

Let $H^1_{\Lambda_N}$ be the subspace of $L^1({\mathbb T})$ supported in $\Lambda_N$ in the Fourier sense. For a bounded disk function $u$,

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-2"></a>

$$
\operatorname{dist}_{{H^\infty}({\mathbb D})}(u,A_N)
    =\sup_{\substack{a\in H^1_{\Lambda_N}\\ \left\|a\right\|_1\le1}}
                   \left|\widehat{au}(d)\right|.
\tag{28.9.9}
$$

 In fact the annihilator of $A_N$ in $L^1({\mathbb T})$ is $t^{-d}H^1_{\Lambda_N}$ by [(28.9.8)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries), first testing monomials and then using radial dilations. Conversely, the annihilator of this $L^1$ subspace in $L^\infty({\mathbb T})$ is exactly $A_N$, identified with boundary functions. Hahn–Banach gives [(28.9.9)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-2) by extending the restriction of $u$ to the annihilator with its norm preserved.

**The datum to test.** For a two-entry row $f$ as in [§28.9(i)](#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice), take an ordinary disk solution $h$ of norm at most $C(\delta)$ and any $A_N$ solution $G^0$, possibly very large, supplied by the last construction in [§28.9(v)](#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk) with $p=N$. Put $J=(-f_2,f_1)^{\mathsf T}$. There is a unique $u\in{H^\infty}({\mathbb D})$ with

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-3"></a>

$$
G^0-h=J u .
\tag{28.9.10}
$$

 For this, divide locally by a nonzero component and use the lower bound at $b=1$. At each point one of the divisions has denominator at least $\delta$ in modulus.

<a id="subsection-finite-disk-tests-and-prescribed-taylor-what-the-disk-corona-theorem-controls"></a>

### (ix) What the disk corona theorem controls

Every $A_N$ solution is $h+J(u+v)$ with $v\in A_N$. Indeed if two such solutions differ by $Jv$, then $v=G^0_1(Jv)_2-G^0_2(Jv)_1\in A_N$. The converse is immediate. Since $\delta |s|\le |Js|\le |s|$, equation [(28.9.9)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-2) shows that for two entries the outstanding estimate is precisely

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-what-the-disk-corona-theorem-controls"></a>

$$
|\widehat{au}(d)|\le C(\delta)\left\|a\right\|_1
                   \qquad (a\in H^1_{\Lambda_N})
\tag{28.9.11}
$$

 under [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3), independently of $N$. Changing $G^0$ leaves this functional unaltered because $d$ is a gap. By Fejér approximation one may test just polynomials in $A_N$.

**A bound on a subspace.** Equation [(28.9.10)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-3) gives

$$
\widehat{a f_1 u}(d)=-\widehat{a h_2}(d),\qquad
       \widehat{a f_2 u}(d)= \widehat{a h_1}(d)
            \quad (a\in H^1_{\Lambda_N}).
$$

 Consequently [(28.9.11)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-what-the-disk-corona-theorem-controls) follows from the corresponding uniform division estimate in the disk space $H^1_{\Lambda_N}$:

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-what-the-disk-corona-theorem-controls-2"></a>

$$
f_1 b_1+f_2 b_2=a,\qquad
        \left\|b_1\right\|_1+\left\|b_2\right\|_1\le C(\delta)\left\|a\right\|_1,\qquad
                  b_1,b_2\in H^1_{\Lambda_N}.
\tag{28.9.12}
$$

 Conversely any uniformly bounded solution gives [(28.9.12)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-what-the-disk-corona-theorem-controls-2) by multiplication. In particular this is an exact $H^1$ reformulation for two entries.

As a check on the role of the norm, in the first example of [§28.9(vii)](#subsection-finite-disk-tests-and-prescribed-taylor-a-hidden-common-zero-costs-exponentially) the test $a=1$ already gives exponential size if $G^0$ is used in [(28.9.10)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-3). The coefficient of $G^0_2$ at $(N-1)(N+1)=d+N$ equals $-2^{N+1}$, whereas $h_2$ has a bound independent of $N$. Since $f_1=t^N/2$, we get $|\widehat u(d)|\ge 2^{N+2}-2{\left\|h\right\|_{\infty}}$. The example fails one family of [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3), as required. $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-bounded-solutions-on-every-coordinate-level"></a>

### (x) Bounded solutions on every coordinate level

We now prove a bound within a factor $1+\log N$ of the desired conclusion of [§28.9(i)](#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice). This part uses only the disk theorem. Write

$$
Z=t^N,\qquad W=t^{N+1}.
$$

 Throughout this section assume [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3) and the normalization of [§28.9(i)](#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice). All constants may depend on $m,\delta$.

<a id="lemma-level-lemma"></a>

#### Lemma 28.9.2. Level lemma

 For every $u\in{\mathbb D}$ there is a column $B_u$ in $A_N^m$ such that

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level"></a>

$$
{\left\|B_u\right\|_{\infty}}\le C,\qquad 1-f B_u\in(Z-u) A_N .
\tag{28.9.13}
$$

 The same assertion holds with $W$ in place of $Z$. There is no assumed analytic dependence of the column on $u$.

**Division for $u\ne0$.** A function in $A_N$ vanishing whenever $Z=u$ is divisible by $Z-u$ in $A_N$. Indeed the quotient extends holomorphically across every root, and has norm at most $(1-|u|)^{-1}$ times that of the numerator, by the maximum principle. At zero, the geometric series of $1/(Z-u)$ contains only powers of $Z$. The same proof works for $Z^l-u$, $l\ge1$, or with $W$.

**The levels near the circle.** Take $\alpha,a,K,R,P$ as in the first paragraph of the proof in [§28.9(vi)](#subsection-finite-disk-tests-and-prescribed-taylor-from-a-bidisk-theorem-to-the-disk-assertion). We use only the polynomial approximation and its lower bound, established before invoking any bidisk theorem. As before we may suppose $N$ large, since [(28.9.7)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-from-a-bidisk-theorem-to-the) with $p=N$ deals with bounded $N$. On $Z=u\ne0$ the points $W$ are the $N$ roots of $W^N=u^{N+1}$, with common modulus $s=|u|^{(N+1)/N}$. When $|u|\ge R^N$, solve numerically at the individual points by inverting a largest entry. [§10.1(i)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument) interpolates these values by a bounded column in $W$, with norm at most $\delta^{-1}s^{1-N}\le\delta^{-1}\mathrm e^{a}$. The interpolation formula and its norm proof there work at every radius below one, as is also clear directly from the two geometric sums.

<a id="subsection-finite-disk-tests-and-prescribed-taylor-the-inner-levels-and-the-multiple-root"></a>

### (xi) The inner levels and the multiple root

Suppose $0<|u|<R^N$, so $0<s<R^{N+1}$. The row $P(u,R^{N+1}y)$ on the disk in $y$ has lower bound $\delta/2$ and bounded norm. Take a bounded disk solution $H(y)$ with the corresponding uniform bound. Set

$$
L=\lfloor\alpha N/2\rfloor,\qquad
        B(W)=(V_L H)(W/R^{N+1}).
$$

 By polynomial reversal ${\left\|B\right\|_{\infty}}\le C R^{-2L(N+1)}\le C'$. For $Z=u$ we have $|W|=s,\ |t|=s^{1/(N+1)}$, hence

$$
\begin{aligned}
 |f(t)-P(u,W)|&\le 4s^{(K+1)/(N+1)},\\
 |B(W)-H(W/R^{N+1})|&\le C(s/R^{N+1})^{L+1}.
\end{aligned}
$$

 The two bounds follow from vanishing of the respective initial Taylor coefficients. Since $K+1\ge\alpha N^2$ and $L+1\ge\alpha N/2$, we get

$$
|1-f(t)B(W)|\le C s^{\alpha N/2}
                            \quad\text{on }Z=u.
$$

 Write $e=1-fB$ on the disk. Replacing $B$ by $B(1+e+\cdots+e^{p-1})$ with $p=\lceil2/\alpha\rceil$ leaves a bounded column in $A_N^m$ and a residual bounded by $C s^N$ on the level. Solve for that residual pointwise, and interpolate in $W$ exactly as in [§28.9(x)](#subsection-finite-disk-tests-and-prescribed-taylor-bounded-solutions-on-every-coordinate-level). The cost is at most $C\delta^{-1}s^N s^{1-N}\le C'$. Addition of this correction proves [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) for $u\ne0$.

Pass to $u=0$ by normal families, taking limits also of $(1-fB_u)/(Z-u)$, uniformly bounded for $|u|<1/2$. The Taylor conditions are preserved in both limits. For a level of $W$, use the $N+1$ roots of $Z^{N+1}=u^N$ and $s=|u|^{N/(N+1)}$. The interpolation cost is now $s^{-N}$. Use $R^N$ in $B$ and $(K+1)/N$ in the first error exponent. This gives all the same uniform estimates, including the limit at zero. $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows"></a>

### (xii) A logarithmic bound for all finite rows

Under [(28.9.3)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3) there exists a solution in $A_N^m$ satisfying

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite"></a>

$$
fG=1,\qquad
               {\left\|G\right\|_{\infty}}\le C(m,\delta)(1+\log N).
\tag{28.9.14}
$$

 In fact [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) alone, with its uniform bound for one coordinate, suffices in addition to the ordinary disk lower bound. To see this take $Z=t^N$ and use $l\ge1$ for the scale index.

**The contour argument.** For $p=Z^l$, solve on all the levels $Z^l=\beta$ with $0<|\beta|\le1/2$, using the columns $B_u$ of [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) at $u^l=\beta$. The linear combination from [§10.1(i)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument) with interpolation polynomials in $Z$ lies in $A_N^m$ and has norm at most $C/|\beta|$. The division argument in [§28.9(x)](#subsection-finite-disk-tests-and-prescribed-taylor-bounded-solutions-on-every-coordinate-level) gives $(1-fV_\beta)/(\beta-p)\in A_N$ with norm at most $C'/|\beta|$, including after the modification by $(p/\beta)^8$ on the outer circle.

Thus [(10.1.3)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-from-circle-interpolation-to-the-delayed)–[(10.1.4)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-from-circle-interpolation-to-the-delayed-2) apply in $A_N$, a Banach algebra in which multiplication by $p$ is isometric. They give, with uniform bounds,

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite-2"></a>

$$
E_l=1-Z^{8l}U_l,\qquad fV_l= Z^{2l} E_l,
           \qquad U_l\in A_N,\quad V_l\in A_N^m .
\tag{28.9.15}
$$

 At the first scale put $1-fB_0=Zb$ using [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level), with ${\left\|b\right\|_{\infty}}\le1+m{\left\|B_0\right\|_{\infty}}$. Then $G_1=E_1(1+Zb)B_0+b^2 V_1$ satisfies $fG_1=E_1$. Use [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm), with $Z$ in place of $z$, to obtain a lift of $E_{2l}-E_l$ of uniformly bounded norm at each step. Consequently $fG_l=E_l$, ${\left\|G_l\right\|_{\infty}}\le C(1+\log l)$ for dyadic $l$.

Take the first such $l$ with $8lN\ge c_N$. By [(28.9.1)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice) the product $Z^{8l}U_l B$ belongs to $A_N^m$ for any ordinary bounded disk solution $B$. Adding it to $G_l$ proves [(28.9.14)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite). $\square$

<a id="subsection-finite-disk-tests-and-prescribed-taylor-an-estimate-for-shifted-right-sides"></a>

### (xiii) An estimate for shifted right sides

The same argument pays only for the scales between the shift and the last missing coefficient. For $q$ a positive integer there is a solution in $A_N^m$ with

<a id="equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides"></a>

$$
fG=Z^q,\qquad {\left\|G\right\|_{\infty}}\le C(m,\delta)
                   \left(1+{\log^{+}}\frac{N}{q}\right).
\tag{28.9.16}
$$

 Indeed if $qN\ge c_N$, multiply an ordinary disk solution by $Z^q$. For $q=1$ multiply [(28.9.14)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite) by $Z$. Otherwise take the largest dyadic $l$ with $2l\le q$. A bounded lift of $Z^q E_l$ is $Z^{q-2l}V_l$ by [(28.9.15)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite-2). Add the successive lifts of $Z^q(E_{2j}-E_j)$ starting at $j=l$, stopping as soon as $(q+8j)N\ge c_N$ at the current index $j$. The remaining multiple $Z^{q+8j}U_j$ is treated by the ordinary disk solution as before. This gives [(28.9.16)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides), also valid with $W$ throughout.

**What remains for the disk approach.** For each fixed $\epsilon>0$ the cost of division in [(28.9.16)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) is uniformly bounded when $q\ge\epsilon N$. The desired unshifted bound is [(28.9.14)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite) with the logarithm removed. For two entries the same missing bound occurs in [(28.9.11)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-what-the-disk-corona-theorem-controls). Passing to the full bidisk by the lifting argument of [§28.9(v)](#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk) needs a bound independent of $N$, even though the restrictions themselves have a uniform disk corona bound.

Finally [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) is automatic for restrictions $f(t)=F(t^N,t^{N+1})$ of normalized bidisk corona data, without any prior radial dilations. Indeed solve on the slice $z=u$ by the disk theorem in $w$ and use $w=W$, with divisibility following as in [§28.9(x)](#subsection-finite-disk-tests-and-prescribed-taylor-bounded-solutions-on-every-coordinate-level). The limiting argument at $u=0$ applies as well. Thus another sufficient and necessary test for the full problem is uniform solvability in $A_N$ whenever the ordinary lower bound and [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) for one coordinate hold with fixed constants. Sufficiency follows by lifting these restrictions as in [§28.9(v)](#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk). We prove necessity in [§28.9(xiv)](#subsection-finite-disk-tests-and-prescribed-taylor-a-single-coordinate-family-is-enough).

<a id="subsection-finite-disk-tests-and-prescribed-taylor-a-single-coordinate-family-is-enough"></a>

### (xiv) A single coordinate family is enough

Suppose the full bidisk theorem holds. Take normalized $f\in A_N^m$ with the ordinary disk lower bound and [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) with a fixed constant $M$. We prove uniform solvability for this class. Fix a small absolute $\alpha>0$, say $1/200$, and set $K=\lfloor\alpha N^2\rfloor$, $R=\mathrm e^{-a/N^2}$, with $a$ large in terms of $M,m$. We may assume $N$ sufficiently large.

Lift $V_K f$ and $V_K B_u$ to bounded polynomial rows and columns $P,Q_u$ on the bidisk as before. The polynomial

$$
D_u(w)=1-P(u,w)Q_u(u,w)
$$

 has degree at most $4\alpha N$, with norm at most a common $C$. For $0<|u|<R^N$ and $s=|u|^{(N+1)/N}$, [(28.9.13)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-bounded-solutions-on-every-coordinate-level) and the approximation at order $K$ show

$$
|D_u(W)|\le C s^{\alpha N/2}\qquad (W^N=u^{N+1}).
$$

 Apply the sampling argument of [(28.9.5)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk) to $D_u(s\,\cdot)$. It gives the same bound with $2C$ throughout $s{\mathbb D}$. It is important to extend the estimate beyond this disk when $s$ is small. Set $L=\lfloor\alpha N/8\rfloor$. The polynomial $V_L D_u$ has norm at most $6C s^{\alpha N/2}$ on $s{\mathbb D}$. Polynomial reversal therefore gives

$$
{\left\|V_L D_u\right\|_{\infty}}\le6C s^{\alpha N/2-2L}\le 6C\mathrm e^{-a\alpha/4}.
$$

 On $|w|\le R^{N+1}$ the remainder has modulus at most $4C R^{(N+1)(L+1)}\le4C\mathrm e^{-a\alpha/8}$. Choose $a$ so their sum is below $1/2$. This gives a uniform lower bound on $P(u,w)$ there since ${\left\|Q_u\right\|_{\infty}}\le6M$. The bound on $P$ extends to $u=0$ by continuity. Now use the assumed bidisk theorem and the remainder of the lifting proof in [§28.9(v)](#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk), ending with [(28.9.7)](#equation-finite-disk-tests-and-prescribed-taylor-zeros-from-a-bidisk-theorem-to-the). This proves necessity. $\square$

---

[Previous · Mixed splitting and changes of cone](mixed-splitting-and-changes-of-cone.md) | [Next · Commuting matrices](commuting-matrices.md)
