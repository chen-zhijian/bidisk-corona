# Chapter 9. Curves, graphs and singular inner functions

[The bidisk corona problem](../README.md) · Volume II. Singular generators, ideals and delayed equations

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/singular-generators.html#chapter-curves-graphs-and-singular-inner-functions) · [PDF](../books/singular-generators.pdf#page=243) · [LaTeX](../books/singular-generators.tex) · [Bibliography](../references.md)

Two kinds of graph occur here. On a single graph one may try to lift a disk inverse with a controlled error. On a union of disjoint graphs the subspace of functions vanishing on the union can itself test the full inverse cost. The number and arrangement of the graphs, and whether the unknown belongs to the subspace or to a quotient, are part of each assertion.

- [§9.1 An atomic singular inner function](#section-an-atomic-singular-inner-function)
- [§9.2 The singular quotient and a Laurent graph norm](#section-the-singular-quotient-and-a-laurent-graph-norm)
- [§9.3 Two fixed inner functions](#section-two-fixed-inner-functions)
- [§9.4 Disjoint analytic graphs](#section-disjoint-analytic-graphs)
- [§9.5 Moving levels and stable reflections](#section-moving-levels-and-stable-reflections)
- [§9.6 Sharp slice coefficients on graphs](#section-sharp-slice-coefficients-on-graphs)
- [§9.7 Growing unions of graphs and ordered sheets](#section-growing-unions-of-graphs-and-ordered-sheets)

<a id="section-an-atomic-singular-inner-function"></a>

## 9.1. An atomic singular inner function

After a change to a half-plane coordinate, an exponential common to all entries leaves a family of holomorphic perturbations with prescribed growth. Solvability for this family already implies the fixed-length corona assertion. The lifting question for the transverse directions is made explicit.

Fix the number of generators $m\ge2$ and any $0<\eta<1/10$. The coordinate $z$ ranges over ${\mathbb D}$ throughout. Write the second coordinate as $w\in{\mathbb D}$ or $q=(1+w)/(1-w)\in{\mathbb H}={\{q\in{\mathbb C}:{\operatorname{Re}} q>0\}}$. Use Euclidean vector norms. Call a bounded holomorphic row a corona row if its norm has a positive lower bound. Set $S(w)=\exp(-(1+w)/(1-w))$.

<a id="theorem-an-atomic-singular-inner-function"></a>

#### Theorem 9.1.1.

 The following two assertions are equivalent.

- Every $m$-entry corona row on the bidisk has a bounded holomorphic right inverse.

- The same holds for corona rows of the special form

  <a id="equation-an-atomic-singular-inner-function"></a>

  $$
  \boxed{\quad U_j(z,q)=\exp(-q)+h_j(z,q),
                           \qquad 1\le j\le m,\quad}
  \tag{9.1.1}
  $$

   where $h_j$ is holomorphic on ${\mathbb D}\times{\mathbb C}$ and

  <a id="equation-an-atomic-singular-inner-function-2"></a>

  $$
  |h_j(z,q)|\le\eta\exp\big(\eta\max(0,-{\operatorname{Re}} q)\big).
  \tag{9.1.2}
  $$

Thus every entry can be within $\eta$ of the same prescribed function of one coordinate. The bound in the other half-plane also separates the exponential types. The test is qualitative at fixed $m,\eta$.

The proof combines the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) with a uniform deformation of disk corona rows. The deformation takes place in ${H^\infty}(\mathbb D_z)^m$. This keeps the dependence on the first variable holomorphic while the second boundary variable varies.

There is a finite version with a single leading monomial $w^N$. For two generators it gives a concrete lifting problem for projections commuting with rank-one perturbations of truncated shifts. These are reductions. The general lifting estimate remains to be proved.

<a id="subsection-an-atomic-singular-inner-function-a-single-high-power-of-one-variable"></a>

### (i) A single high power of one variable

Write $M(F)$ for the infimum of the uniform norms of analytic solution columns for $FG=1$, allowing $+\infty$.

<a id="theorem-a-single-high-power-of-one-variable"></a>

#### Theorem 9.1.2.

 Suppose $\delta\le |F|\le1$ on $\mathbb D^2$, where $F$ has $m$ entries of degree at most $n\ge1$ in $w$ with coefficients in $A={H^\infty}(\mathbb D_z)$. There is a row $U$ with

<a id="equation-an-atomic-singular-inner-function-a-single-high-power-of-one"></a>

$$
\begin{aligned}
   &U_j=w^N+h_j,\qquad \deg_w h_j\le \eta N,\qquad
                             {\left\|h_j\right\|_{\infty}}\le\eta,\\
   &n\le N\le C n,\qquad |U|\ge1/C,\qquad
        U-c F\in w^n{H^\infty}(\mathbb D^2)^m,\quad 1/C\le c\le1,              \\
   &C^{-1} M(F)\le M(U)\le C M(F).
 \end{aligned}
\tag{9.1.3}
$$

 Here $C=C(m,\delta,\eta)$. The leading degree $N$ can be taken to be a fixed integer multiple of $n$ for given $m,\delta,\eta$.

For [Theorem 9.1.1](#theorem-an-atomic-singular-inner-function) the construction starting from $\delta\le |F|\le1$ also gives $U$ with $|U|\ge1/C$ and

<a id="equation-an-atomic-singular-inner-function-a-single-high-power-of-one-2"></a>

$$
U(z,R_k q)\longrightarrow c F\big(z,(q-1)/(q+1)\big)
                       \quad\text{locally uniformly},
\tag{9.1.4}
$$

 where $R_k\to\infty,\ c\ge1/C$. The number $c$ and the lower bound can be chosen independently of $F$ in this class. We can require that $c$ be independent of how small we make the type in [(9.1.2)](#equation-an-atomic-singular-inner-function-2) with the height $\eta$ fixed.

**An immediate use.** A uniform estimate on the special rows of [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one) implies the same estimate up to a change of constants on general rows. Indeed, first dilate a general row radially in $w$ and then approximate by its Taylor polynomials in $w$, uniformly also in $z$ by Cauchy's bound. Preserve a lower bound $\delta/2$. Take normal limits of solutions. A variant of the construction below proves this implication without using any previous power estimates.

<a id="subsection-an-atomic-singular-inner-function-why-loops-of-rows-can-be-filled-uniformly"></a>

### (ii) Why loops of rows can be filled uniformly

For a commutative unital complex Banach algebra $B$, put $\operatorname{Um}_m(B)=\{b\in B^m:bB^m=B\}$, with columns understood in the product. We use the two algebras

$$
D=\ell^\infty(\mathbb N,A),\qquad C({\mathbb T},D).
$$

 A bounded sequence of disk rows belongs to $\operatorname{Um}_m(D)$ exactly when it has a common positive pointwise lower bound, by the estimates in Carleson's disk theorem. For $C({\mathbb T},D)$ the same statement holds for continuous loops of such rows. One can choose local inverse columns by dividing a fixed inverse by its pairing with a nearby row, then glue with a continuous partition of unity on ${\mathbb T}$.

<a id="lemma-why-loops-of-rows-can-be-filled-uniformly"></a>

#### Lemma 9.1.3.

 For $m\ge2$, both sets $\operatorname{Um}_m(D)$ and $\operatorname{Um}_m(C({\mathbb T},D))$ are path connected.

**Proof.** We use two theorems.

1. By Brudnyi, Theorem 2.1 [[5]](../references.md#ref-brudnyi-projective), the maximal ideal space $X$ of $D={H^\infty}({\mathbb D}\times\mathbb N)$ satisfies

   <a id="equation-an-atomic-singular-inner-function-why-loops-of-rows-can-be"></a>

   $$
   \dim X=2,\qquad\check H^2(X,\mathbb Z)=0.
   \tag{9.1.5}
   $$

2. By Novodvorskii's theorem, the Gelfand transform induces a bijection on path components from $\operatorname{Um}_m(B)$ to $\operatorname{Um}_m(C(M(B)))$. See Nica, discussion following Theorem 6.1 [[31]](../references.md#ref-nica).

The maximal ideal space of $C({\mathbb T},D)$ is ${\mathbb T}\times X$. Indeed restrictions to $C({\mathbb T})$ and the constants in $D$ give a point in this product, and finite sums of products of the two types are dense by partitions of unity.

The target for the corresponding continuous maps can be taken to be $S^{2m-1}$ by radial retraction. The space $X$ has dimension at most two. For ${\mathbb T}\times X$ one also needs the vanishing of a possible three-dimensional obstruction when $m=2$.

<a id="subsection-an-atomic-singular-inner-function-the-cohomology-calculation"></a>

### (iii) The cohomology calculation

Here are details that also cover the lack of metrizability of $X$. Write $Y={\mathbb T}$ or a point, and consider $f:X\times Y\to S^{2m-1}$. The map $x\mapsto f(x,\cdot)$ into $C(Y,\mathbb C^m)$ is continuous. Take a finite open cover of $X$ of order at most three on each member of which this map oscillates by less than $1/8$. Let $L$ be its nerve and $p:X\to |L|$ the map from a subordinate partition of unity. Choose a sample point in each member.

At the vertices of $L$ take the corresponding sample maps. Interpolate affinely over each simplex and normalize to norm one. This is well defined, since a point in the common intersection provides a comparison unit vector at each $y\in Y$. The resulting $g:|L|\times Y\to S^{2m-1}$ satisfies $g\circ(p\times1)\simeq f$, by normalized segments.

The complex $|L|\times Y$ has dimension at most three. A map from it to $S^d$, $d>3$, is null by cellular approximation. For $d=3$ it is null if the pullback of the degree-three generator vanishes. This is the elementary top-dimensional case of the Hopf classification theorem. One can collapse the two-skeleton in the map, read off the degrees on the three-cells and change them by the coboundary of a two-cochain through homotopies on the two-cells. All degrees zero permits the final contraction relative to the two-skeleton.

For $Y$ a point there is no such obstruction. For $Y={\mathbb T}$ the class for $g$ belongs to

$$
H^3(|L|\times{\mathbb T},\mathbb Z)\simeq
                          H^2(|L|,\mathbb Z),
$$

 naturally by the product formula with the circle. By [(9.1.5)](#equation-an-atomic-singular-inner-function-why-loops-of-rows-can-be) and the definition of Čech cohomology as a direct limit, it dies on a finite refinement. Refine again to order at most three. For the new nerve $L'$ the refinement map $r:L'\to L$ gives a null map $g\circ(|r|\times1)$. The new partition map composed with $|r|$ is homotopic to $p$ by straight segments in simplices, since the active members contain the point in question. This proves the lemma. $\square$

<a id="subsection-an-atomic-singular-inner-function-extracting-quantitative-information"></a>

### (iv) Extracting quantitative information

Put ${\mathbf e}=(1,\ldots,1)$. In the following assertions all norms on rows of functions are uniform in $z\in{\mathbb D}$. For $0<d<B$ define

$$
{\cal V}(d,B)=\{V\in A^m:d\le |V(z)|\le B
                                                 \text{ on }{\mathbb D}\}.
$$

<a id="lemma-extracting-quantitative-information"></a>

#### Lemma 9.1.4.

 There is $C=C(m,d,B)$ such that every $V\in{\cal V}(d,B)$ can be joined to ${\mathbf e}$ by a $C$-Lipschitz path on $[0,1]$ in ${\cal V}(1/C,C)$. Given also $L$, every $L$-Lipschitz loop on the boundary of the unit square in ${\cal V}(d,B)$ extends over the square to a $C'$-Lipschitz map in ${\cal V}(1/C',C')$, where $C'=C'(m,d,B,L)$.

**Proof.** If the path assertion fails, take one failing row for each integer bound tending to infinity. They form one row in $\operatorname{Um}_m(D)$. [Lemma 9.1.3](#lemma-why-loops-of-rows-can-be-filled-uniformly) gives a path to the constant sequence ${\mathbf e}$. Its range has a common positive lower bound and a finite upper bound by compactness. Piecewise linear interpolation on a sufficiently fine finite mesh preserves half the lower bound and gives a Lipschitz path. Its components contradict the choice.

For the second assertion take a sequence of failing loops. The common Lipschitz bound makes them a single continuous loop in the uniform sequence norm, hence an element of $\operatorname{Um}_m(C({\mathbb T},D))$. A path to the constant loop gives a continuous filling with values in $\operatorname{Um}_m(D)$ by identifying the top of the cylinder to a point. The resulting compact image again has a common positive lower bound.

To make this filling Lipschitz, approximate uniformly by piecewise affine interpolation on a fine triangulation. Use the approximation on a copy of the square scaled by $1/2$ about the center. In the remaining annulus interpolate along rays between the approximate and true boundary maps. These are uniformly close, so half the original lower bound is retained. The ray projection is Lipschitz on the annulus. This gives a common finite bound on all components, a contradiction. $\square$

<a id="subsection-an-atomic-singular-inner-function-from-a-long-curve-to-a-constant"></a>

### (v) From a long curve to a constant

Let $Y$ be the real line or a circle of circumference at least two, with its length metric. Suppose $V:Y\to{\cal V}(d,B)$ is $L$-Lipschitz. We will use constants depending only on $m,d,B,L$, independent of the length of $Y$.

**Consequence of [Lemma 9.1.4](#lemma-extracting-quantitative-information).** There exists a map

$$
W:Y\times[0,1]\longrightarrow{\cal V}(1/C,C)
$$

 with Lipschitz constant at most $C$, $W(y,0)=V(y)$, and $W(y,1)={\mathbf e}$. Indeed tile $Y$ by intervals of lengths between one and two. At every endpoint use the first part of [Lemma 9.1.4](#lemma-extracting-quantitative-information) to prescribe a vertical path. The four sides of each rectangle now have uniform bounds. After rescaling to a square the boundary loop is uniformly Lipschitz in Euclidean distance because boundary arcs have length at most twice the chord for the shorter arc. Fill each rectangle by [Lemma 9.1.4](#lemma-extracting-quantitative-information). The sides agree and subdividing line segments proves the global bound.

**A family of inverse columns.** There are also uniformly bounded Lipschitz $A$-valued columns $u(y,t)$ with

<a id="equation-an-atomic-singular-inner-function-from-a-long-curve-to-a"></a>

$$
W(y,t)u(y,t)=1,
\tag{9.1.6}
$$

 constant on the top edge, where we can use $u_*=(1,0,\ldots,0)^t$. To see this, make a finer rectangular grid with both side lengths between $s/2$ and $s$. At each vertex take a disk corona inverse column of norm $\le K$, with $K$ independent of the vertex, choosing $u_*$ at the top. For a vertex $v$ divide its column $u_v$ by $W(y,t)u_v$ on each incident rectangle. The denominator is within $1/2$ of one for sufficiently small fixed $s$, by the Lipschitz estimate above.

Take a convex combination of these exact local inverses with the four bilinear vertex weights. The columns agree along common sides. The local estimates give a common Lipschitz constant, and the top edge has the specified value. No analytic selection with respect to the parameters is used.

<a id="subsection-an-atomic-singular-inner-function-consecutive-transverse-directions"></a>

### (vi) Consecutive transverse directions

<a id="lemma-consecutive-transverse-directions"></a>

#### Lemma 9.1.5.

 Under the hypotheses on $V$ in [§9.1(v)](#subsection-an-atomic-singular-inner-function-from-a-long-curve-to-a-constant) there is a list of Lipschitz maps into $A^m$

<a id="equation-an-atomic-singular-inner-function-consecutive-transverse-directions"></a>

$$
A_0=V,\ A_1,\ldots,A_l={\mathbf e},\qquad
          |A_{j-1}(y,z)\wedge A_j(y,z)|\ge b>0 .
\tag{9.1.7}
$$

 The wedge norm is Euclidean. The length, the norms and Lipschitz bounds and $1/b$ are bounded solely in terms of $m,d,B,L$.

**Proof.** At $t_j=j/k$ write $W_j=W(\cdot,t_j),\ u_j=u(\cdot,t_j)$. Start with the constant unit row $D_k=(0,1,0,\ldots,0)$. Recursively define

$$
D_j=D_{j+1}-(D_{j+1}u_j)W_j.
$$

 Then $D_j u_j=0$ by [(9.1.6)](#equation-an-atomic-singular-inner-function-from-a-long-curve-to-a), also at $j=k$. Hence

$$
|D_j-D_{j+1}|\le (C_1/k)|D_{j+1}|
$$

 pointwise. Choose $k\ge2C_1$ fixed. The row norms $|D_j|$ are bounded above and below by positive constants, and their Lipschitz constants are bounded by the finite recursion.

For the contraction of $W_j\wedge D_j$ against the column $u_j$, the result is $D_j$. Thus

$$
|W_j\wedge D_j|\ge |D_j|/{\left\|u\right\|_{\infty}}.
$$

 Since ${\left\|W_j-W_{j+1}\right\|_{\infty}}\le C/k$, the same estimate with a factor $1/2$ holds for $W_{j+1}\wedge D_j$ if $k$ was chosen still larger. The displayed bounds on $D_j$ continue to hold. Interleave $D_j$ between $W_j$ and $W_{j+1}$ to obtain [(9.1.7)](#equation-an-atomic-singular-inner-function-consecutive-transverse-directions). $\square$

For a pair, the simpler choice $D_j=(-u_{j,2},u_{j,1})$ has determinant one with $W_j$. The construction above needs no choice of a basis of the kernels in higher dimensions.

<a id="subsection-an-atomic-singular-inner-function-recovering-a-prescribed-row-at-infinity"></a>

### (vii) Recovering a prescribed row at infinity

Let $F$ satisfy $\delta\le |F|\le1$. We record the one-coordinate form of the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). Set $M_j=j+1$ and choose $L_j\to\infty$ so the intervals $[a_j,b_j]=[L_j/M_j,L_j M_j]$ are disjoint and increasing, with $a_j\ge2^j$. On ${\mathbb H}$ put

$$
Y_j(u)=\frac{u}{u+a_j}-\frac{u}{u+b_j},\qquad
 \Phi(u)=\sum_j(1-1/M_j)Y_j(u)^2\,\frac{u-L_j}{u+L_j}.
$$

 We have $|Y_j|^2\le{\operatorname{Re}} Y_j$ since ${\operatorname{Re}}(1/Y_j)={\operatorname{Re}}(u+a_j+b_j+a_jb_j/u)/(b_j-a_j)\ge1$. The real part of $u/(u+a)$ decreases with $a>0$, as is seen by differentiating for ${\operatorname{Re}} u>0$. Hence $\sum_j|Y_j|^2\le1$. The series defining $\Phi$ converges locally uniformly by $|Y_j(u)|\le |u|/a_j$, and $\Phi({\mathbb H})\subset{\mathbb D}$. As $Y_j(L_j q)\to1$ on compact subsets of ${\mathbb H}$, all other weights together tend to zero there. Thus

$$
\Phi(L_j q)\longrightarrow(q-1)/(q+1).
$$

 Put $G(z,q)=F(z,\Phi(q))$.

For smoothing use

$$
K(t)=c_0(\sin(t/4)/(t/4))^4,\qquad
                  \int_{\mathbb R}K(t)\,dt=1 .
$$

 It has finite absolute first moment, is nonnegative on the line and satisfies $|K(u+iv)|\le C(1+|u|)^{-4}\exp(|v|)$. This follows from the exponential formula away from the origin and the removable singularity there.

Choose a large constant $a$ depending only on $\delta,m$. The row

<a id="equation-an-atomic-singular-inner-function-recovering-a-prescribed-row-at-infinity"></a>

$$
B(z,q)=\int_\mathbb R K(t)G(z,q+a+it)\,dt
\tag{9.1.8}
$$

 lies within $C/a$ of $G(z,q+a)$ on ${\operatorname{Re}} q\ge0$ by Cauchy's estimate. It satisfies $\delta/2\le |B|\le1$ there for our choice of $a$, and $B(z,L_j q)\to F(z,(q-1)/(q+1))$ locally uniformly by first restricting to bounded $t$ and then bounding the tail.

<a id="subsection-an-atomic-singular-inner-function-constructing-the-higher-frequencies"></a>

### (viii) Constructing the higher frequencies

The integral in [(9.1.8)](#equation-an-atomic-singular-inner-function-recovering-a-prescribed-row-at-infinity) agrees with the entire extension in $q$

$$
\int_{\mathbb R}K(t+iq)G(z,a+it)\,dt
$$

 on the imaginary axis by translation. The identity theorem applies since [(9.1.8)](#equation-an-atomic-singular-inner-function-recovering-a-prescribed-row-at-infinity) is analytic for ${\operatorname{Re}} q>-a$. Thus $|B|\le C\exp((-{\operatorname{Re}} q)_+)$ everywhere. Here and below the subscript $+$ denotes the positive part. These statements also hold in the norm of $A^m$ by uniform bounds and Cauchy's formula. In particular $y\mapsto B(\cdot,iy)$ is uniformly Lipschitz. Take this as $V(y)$ in [Lemma 9.1.5](#lemma-consecutive-transverse-directions) on the line.

For each $A_j$ in [(9.1.7)](#equation-an-atomic-singular-inner-function-consecutive-transverse-directions) with $j\ge1$, form

$$
P_j(z,q)=\int_{\mathbb R} D K\big(D(t+iq)\big)A_j(t,z)\,dt .
$$

 These functions are entire in $q$, with norm at most $C_0\exp(D|{\operatorname{Re}} q|)$. On $q=iy$ the error from $A_j(y)$ is at most $C/D$ by the first moment. Use $P_l={\mathbf e}$ exactly. Choose $D\ge1$ sufficiently large depending on the bounds in [(9.1.7)](#equation-an-atomic-singular-inner-function-consecutive-transverse-directions) and put $P_0=B$. Then on the imaginary axis

<a id="equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies"></a>

$$
|P_{j-1}\wedge P_j|\ge b/2,\qquad
                    c_0'\le |P_j|\le C_0 .
\tag{9.1.9}
$$

 We increase $C_0$ as needed before proceeding.

Start with $H_0=B$ and put

<a id="equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-2"></a>

$$
H_j=H_{j-1}+M'_j\exp(-\lambda_j q)P_j,
                       \qquad j=1,\ldots,l.
\tag{9.1.10}
$$

 Fix the amplitudes first. Choose $M'_j\ge1$ so large that

$$
C_0\Big(1+C_0\sum_{s<j}M'_s\Big)
                          \le b M'_j/4 .
$$

 Then for any positive frequencies,

<a id="equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-3"></a>

$$
|H_{j-1}\wedge P_j|\ge b/4\quad(q=iy),
\tag{9.1.11}
$$

 by [(9.1.9)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies) at the first step and domination by the last summand at subsequent steps. Increasing $M'_l$ further is allowed.

<a id="subsection-an-atomic-singular-inner-function-preserving-the-lower-bound"></a>

### (ix) Preserving the lower bound

Suppose $H_{j-1}$ has been constructed and has lower bound $d>0$ on the closed right half-plane. Put

$$
T_j=\exp(-D q)P_j .
$$

 It is bounded by $C_0$ there. The rows $H_{j-1}$ and $T_j$ have bounded first derivatives there, with bounds depending only on the previous choices and $D,C_0$. Indeed each extends with controlled norm to ${\operatorname{Re}} q\ge-1$. By [(9.1.11)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-3), on $0\le{\operatorname{Re}} q\le r_j$ for sufficiently small fixed $r_j>0$,

$$
|H_{j-1}\wedge T_j|\ge b/8.
$$

 Thus $|H_{j-1}+s T_j|\ge b/(8C_0)$ for every scalar $s$ there. This includes $s=M'_j\exp(-(\lambda_j-D)q)$. On ${\operatorname{Re}} q\ge r_j$ choose $\lambda_j>D+1$ large enough that

$$
M'_j C_0\exp(-(\lambda_j-D)r_j)\le d/2 .
$$

 The new lower bound is at least $\min(d/2,b/(8C_0))$. The upper bound follows from [(9.1.10)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-2).

After the penultimate step, the global bound has the form

$$
|H_{l-1}(z,q)|\le B_1\exp(D_1(-{\operatorname{Re}} q)_+).
$$

 Here $B_1,D_1$ depend only on the fixed parameters. Take $M'_l\ge B_1/\eta$, then take $\lambda_l\ge D_1/\eta$ also satisfying the bounds above. Set

$$
U(z,q)=(M'_l)^{-1} H_l(z,q/\lambda_l),\qquad
                  c=(M'_l)^{-1},\qquad R_k=\lambda_l L_k .
$$

 This gives [(9.1.1)](#equation-an-atomic-singular-inner-function), [(9.1.2)](#equation-an-atomic-singular-inner-function-2) and the required lower bound. All additions in [(9.1.10)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-2) tend uniformly to zero as ${\operatorname{Re}} q\to+\infty$, so [(9.1.8)](#equation-an-atomic-singular-inner-function-recovering-a-prescribed-row-at-infinity) gives [(9.1.4)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one-2).

Given $U Y=1$, take a normal limit of $Y(z,R_k q)$ and multiply it by $c$ to solve for $F$ in these coordinates. The reverse implication holds by restriction to [(9.1.1)](#equation-an-atomic-singular-inner-function). This proves [Theorem 9.1.1](#theorem-an-atomic-singular-inner-function). $\square$

<a id="subsection-an-atomic-singular-inner-function-the-finite-construction"></a>

### (x) The finite construction

Apply [Lemma 9.1.5](#lemma-consecutive-transverse-directions) to the circle of circumference $2\pi n$ with $V(y)=F(\cdot,\exp(iy/n))$. Its Lipschitz bound is uniform by Bernstein's inequality for polynomials, applied to scalar norming functionals. Write $\theta=y/n$. Approximate $A_j(n\theta)$ by a Laurent polynomial $P_j(z,\exp(i\theta))$ in the circle variable with coefficients in $A$, using frequencies from $-D n$ to $D n$. For this, convolve with the square of a Fejér kernel of order $\lfloor D n/2\rfloor$, normalized to integral one. For order $s$ the normalized kernel is bounded by $Cs(1+s|\theta|)^{-4}$ on $[-\pi,\pi]$ by the formula with sines, so its first absolute moment is $O(1/s)$. Since the Lipschitz constants are at most $C n$, a fixed integer $D$ gives [(9.1.9)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies) on $|w|=1$ with $P_0=F$ and $P_l={\mathbf e}$.

Start with $H_0=F$ and replace [(9.1.10)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-2) by

<a id="equation-an-atomic-singular-inner-function-the-finite-construction"></a>

$$
H_j=H_{j-1}+M'_j w^{J_j}P_j .
\tag{9.1.12}
$$

 The same choices of amplitudes give [(9.1.11)](#equation-an-atomic-singular-inner-function-constructing-the-higher-frequencies-3) on $|w|=1$. Put $T_j=w^{D n}P_j$, a polynomial of degree at most $2D n$ with uniform bound $C_0$. Suppose $H_{j-1}$ has upper and lower bounds independent of $n$ and degree at most $B' n$. Both it and $T_j$ have $w$-derivatives bounded by $C n$ on ${\overline{\mathbb D}}$ by Bernstein. As before, in a collar $1-|w|\le r_j/n$,

$$
|H_{j-1}\wedge T_j|\ge b/8
$$

 for a sufficiently small fixed $r_j>0$. For the rest of the disk take $J_j=(D+L'_j)n$, with $L'_j$ a positive integer large enough to make $M'_j C_0\exp(-L'_j r_j)$ less than half the previous lower bound. Thus [(9.1.12)](#equation-an-atomic-singular-inner-function-the-finite-construction) preserves uniform lower and upper bounds, and all additions are divisible by $w^n$. Finally take $M'_l$ large and $N=J_l$ large compared with $\deg_w H_{l-1}$, so $U=H_l/M'_l$ has the claimed form [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one).

<a id="subsection-an-atomic-singular-inner-function-transferring-estimates"></a>

### (xi) Transferring estimates

We first give the qualitative implication for estimates without any appeal to a power theorem. For fixed $F$ one may make all additions divisible by any prescribed $w^k$. In the collar proof take the frequencies successively larger, retaining the earlier choice of amplitudes and the same lower and upper bounds. Increase the last frequency also to ensure the degree gap. The resulting $U$ tend to $cF$ on compact sets by the uniform bound and divisibility. Uniform solution bounds for the test class therefore pass to $F$ by normal families, as in [Theorem 9.1.1](#theorem-an-atomic-singular-inner-function).

**Comparison with $N\le C n$.** Here use equation [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) in [§23.7(x)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords). In the present notation it says that, given a bounded corona row $B$ with fixed bounds and ${\left\|\partial_w B\right\|_{\infty}}\le K n$, there is an analytic column $V_B$ with

<a id="equation-an-atomic-singular-inner-function-transferring-estimates"></a>

$$
B V_B=w^n,\qquad{\left\|V_B\right\|_{\infty}}\le C_K .
\tag{9.1.13}
$$

 The constant also depends on the row bounds and $m$. This follows there by disk inverses on caps of radius comparable to $1/n$, followed by a bounded number of changes of exponent.

Both $B=cF$ and $B=U$ satisfy these hypotheses by Bernstein. Write $B'$ for the other row in the pair. Given $B'Y=1$, form

$$
h=w^{-n}(B'-B)Y .
$$

 This is holomorphic, with norm at most $C{\left\|Y\right\|_{\infty}}$ by [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one) and the disk monomial estimate. Then

$$
B(Y+V_B h)=1 .
$$

 Taking infima in both orders and using $M(cF)=M(F)/c$ proves the comparison in [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one). For finiteness for each fixed polynomial row one can take a disk inverse at $w=0$, correct it successively through order $n-1$ using that inverse and then use [(9.1.13)](#equation-an-atomic-singular-inner-function-transferring-estimates). $\square$

The analytic $z$-coefficients of the new rows need not be polynomials. For the implication on uniform bounds one may dilate in $z$ and approximate them by polynomials with an arbitrarily small loss in the inequalities.

<a id="subsection-an-atomic-singular-inner-function-a-fixed-space-for-a-moving-quotient"></a>

### (xii) A fixed space for a moving quotient

Let $(f,g)$ be any corona pair from [(9.1.1)](#equation-an-atomic-singular-inner-function) or [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one). In disk coordinates write $\phi=S$ or $w^N$, and put

$$
p=fg,\quad \Theta=\phi^2,\quad K=H^2\ominus\Theta H^2,
           \qquad \gamma=2\eta+\eta^2<1 .
$$

 All Hilbert spaces here are in the variable $w$. Let $M_a$ denote multiplication by $a=a(z,\cdot)$ on $H^2$. Since ${\left\|p-\Theta\right\|_{\infty}}\le\gamma$,

<a id="equation-an-atomic-singular-inner-function-a-fixed-space-for-a-moving"></a>

$$
L_z=M_\Theta^* M_p,\qquad R_z=I-M_p L_z^{-1}M_\Theta^*
\tag{9.1.14}
$$

 are well defined and analytic in $z$, with ${\left\|L_z^{-1}\right\|}\le (1-\gamma)^{-1}$. Local operator analyticity follows from uniform Cauchy estimates in $z$. Direct multiplication shows

$$
R_z|_K=I,\qquad \operatorname{ran}R_z=K,\qquad
                    \ker R_z=pH^2 .
$$

 Thus $\rho_z(a)=R_z M_a|_K$ is a unital representation on the fixed space $K$, because $pH^2$ is invariant under $M_a$.

**The shift.** Writing $P_K$ for orthogonal projection, put

$$
T_z=\rho_z(w),\qquad T_{\rm ref}=P_K M_w|_K .
$$

 Here the second operator is the reference compression. For $u\in K$, the vector $M_\Theta^* M_w u$ is the constant $\langle u,v\rangle$, where $v=M_w^*\Theta\in K$ and the inner product is linear in the first variable. Indeed all strictly positive Fourier coefficients vanish by orthogonality. Decomposing $wu$ gives

<a id="equation-an-atomic-singular-inner-function-a-fixed-space-for-a-moving-2"></a>

$$
T_z u=T_{\rm ref}u+\langle u,v\rangle R_z\Theta,
                    \qquad {\left\|R_z\Theta\right\|}\le \gamma{\left\|R_z\right\|}.
\tag{9.1.15}
$$

 For $\Theta=w^{2N}$ the reference compression is the truncated shift on powers $1,w,\ldots,w^{2N-1}$. Only its last column is changed. In this case $L_z 1=1$, since $p-w^{2N}$ has degree below $2N$. Thus $R_z\Theta=w^{2N}-p$.

<a id="subsection-an-atomic-singular-inner-function-the-projection-that-must-be-lifted"></a>

### (xiii) The projection that must be lifted

At each $z$ use the disk corona theorem in $w$ to write $f a+g b=1$, with uniform bounds in terms of the row bounds. The choices can be made locally analytic in $z$ by dividing by the pairing with the new row. Put

<a id="equation-an-atomic-singular-inner-function-the-projection-that-must-be-lifted"></a>

$$
e=g b=1-fa,\qquad P(z)=\rho_z(e).
\tag{9.1.16}
$$

 Two choices of $e$ differ by a multiple of $p$ in ${H^\infty}(\mathbb D_w)$, since $f,g$ generate the unit ideal there. Thus $P$ is a well-defined bounded analytic operator function. It is idempotent by $e^2-e=-pab$. It commutes with $T_z$, and its commutator with the reference shift has rank at most two by [(9.1.15)](#equation-an-atomic-singular-inner-function-a-fixed-space-for-a-moving-2). In the quotient it projects onto $gH^2/pH^2$ along $fH^2/pH^2$.

<a id="proposition-the-projection-that-must-be-lifted"></a>

#### Proposition 9.1.6.

 The pair has a bounded analytic inverse column exactly when there is $E\in{H^\infty}(\mathbb D^2)$ with

<a id="equation-an-atomic-singular-inner-function-the-projection-that-must-be-lifted-2"></a>

$$
\rho_z(E)=P(z)\qquad(z\in{\mathbb D}).
\tag{9.1.17}
$$

 If ${\left\|E\right\|_{\infty}}\le C$, the solution entries have norms at most $(1+C)/(1-\eta)$.

**Proof.** Necessity follows by using a global solution in [(9.1.16)](#equation-an-atomic-singular-inner-function-the-projection-that-must-be-lifted). Conversely $\ker\rho_z=p{H^\infty}(\mathbb D_w)$. Indeed $\rho_z(h)=0$ implies $h\in pH^2$ by applying to the class of $1$, represented by $R_z 1$. The quotient is bounded because $p$ has boundary modulus at least $(1-\eta)^2$ almost everywhere and an $H^2$ function with bounded boundary values is bounded. The converse is immediate.

It follows that $E/g$ and $(1-E)/f$ are analytic in $w$ at each $z$ and have the stated bounds by the same boundary argument. They are jointly analytic. For example the first quotient, as a vector of $H^2$, equals

$$
(M_\phi^*M_g)^{-1}M_\phi^* E(z,\cdot),
$$

 analytic in $z$ by the $\eta$ bound on $g-\phi$. The two quotients in reverse order solve the equation. $\square$

<a id="subsection-an-atomic-singular-inner-function-an-equivalent-problem-with-hankel-operators"></a>

### (xiv) An equivalent problem with Hankel operators

Put $H_-^2=L^2({\mathbb T})\ominus H^2$, with projections $P_-,P_+$. For a bounded symbol $\sigma$ on ${\mathbb T}$ write $H_\sigma=P_-M_\sigma|_{H^2}$ and for analytic $p$ write $K_p=P_+M_p|_{H_-^2}$, using multiplication on $L^2$. The local choices from [(9.1.16)](#equation-an-atomic-singular-inner-function-the-projection-that-must-be-lifted) give

<a id="equation-an-atomic-singular-inner-function-an-equivalent-problem-with-hankel-operators"></a>

$$
H(z)=H_{e/p},\qquad H K_p H=H,\qquad
                 H M_g=H_{1/f},\qquad H M_f=0 .
\tag{9.1.18}
$$

 In particular $H$ is a bounded analytic operator function. The first definition is independent of the choice by divisibility. Local analyticity follows using the lower bound on boundary moduli to invert $p$ in $L^\infty({\mathbb T})$.

For the second identity, given $u\in H^2$, observe that

$$
pHu=eu-pP_+((e/p)u)\in H^2 .
$$

 So $HK_pHu=P_-(eHu)=H_{e^2/p}u=Hu$. The last two identities follow from $e=1-fa=gb$. Thus the ranges are closed, with an analytic generalized inverse in the indicated identity. In particular $K_pH$ is an idempotent.

**Equivalent lifting condition.** There must exist a bounded holomorphic map $\sigma:\mathbb D_z\to L^\infty(\mathbb T_w)$ with $H_{\sigma(z)}=H(z)$. Indeed [(9.1.17)](#equation-an-atomic-singular-inner-function-the-projection-that-must-be-lifted-2) gives $\sigma=E/p$. Conversely $\sigma-e/p$ has zero negative Fourier coefficients at every $z$, as seen by applying its Hankel operator to 1. Thus $E=p\sigma$ has values in the closed subspace of boundary values of ${H^\infty}(\mathbb D_w)$ and is holomorphic into that subspace. This gives a bounded analytic $E$ on the bidisk satisfying [(9.1.17)](#equation-an-atomic-singular-inner-function-the-projection-that-must-be-lifted-2).

For the polynomial test each $H(z)$ has rank $N$. In fact its kernel is $fH^2$, since $e/p=b/f$ and $b$ is invertible modulo $f$, with inverse $g$. The codimension is $N$ by [(9.1.14)](#equation-an-atomic-singular-inner-function-a-fixed-space-for-a-moving) with $f,\phi$ in place of $p,\Theta$. In this case all poles of the rational principal part lie at the $N$ roots of $f$ counted with multiplicities.

<a id="subsection-an-atomic-singular-inner-function-the-importance-of-the-special-identities"></a>

### (xv) The importance of the special identities

A uniform analytic selection of symbols fails for general bounded analytic families of Hankel operators. For $n\ge1$ define

$$
b(z,w)=\sum_{k=1}^n \frac{z^k w^{-k}}{k},
                         \qquad H(z)=H_{b(z,\cdot)} .
$$

 The matrix in the bases $w^j$, $w^{-i-1}$ with $i,j\ge0$ has absolute values at most $1/(i+j+1)$. This has uniformly bounded operator norm. For instance the Schur test with weights $(i+1)^{-1/2}$ follows by splitting the sum at $j=i$.

If a bounded analytic symbol family $\sigma$ gives these Hankel operators, it agrees with $b$ in every negative $w$-frequency. Average $\sigma(\exp(it)z,\exp(it)w)$ in $t$. For each $z$ this can be defined weak-star in $L^\infty$ by pairing with $L^1$ and uses only rotations and integration. It has norm at most ${\left\|\sigma\right\|_{\infty}}$. The difference from $b$ is constant in $w$. Indeed, a $w^j$ coefficient with $j>0$ is analytic in $z$, so multiplication by $\exp(ijt)$ in the average kills it. The constant is independent of $z$. At $z=0$ its modulus is at most ${\left\|\sigma\right\|_{\infty}}$. Taking real $z\uparrow1,\ w=1$ in the resulting continuous trigonometric polynomial proves

$$
2{\left\|\sigma\right\|_{\infty}}\ge \sum_{k=1}^n 1/k .
$$

Even a uniform lower bound on the nonzero singular values does not suffice. Add $C w^{-n}$ to $b$, where $C$ exceeds the common Hankel bound by one. On the first $n$ coordinates this adds $C$ times the reversing unitary. Its minimum singular value is now at least one and the remaining coordinates are killed. The averaging argument is unchanged, since the added term averages to zero.

These examples do not supply pairs from [(9.1.1)](#equation-an-atomic-singular-inner-function) or [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one). For the corona problem one has to exploit the extra relations in [(9.1.18)](#equation-an-atomic-singular-inner-function-an-equivalent-problem-with-hankel-operators) or other features of the data.

<a id="subsection-an-atomic-singular-inner-function-when-the-kernel-is-fixed"></a>

### (xvi) When the kernel is fixed

Here is a case in which the generalized inverse identity by itself gives an analytic selection. It also explains why the strengthened example in [§9.1(xv)](#subsection-an-atomic-singular-inner-function-the-importance-of-the-special-identities) cannot satisfy all the uniform bounds in [(9.1.18)](#equation-an-atomic-singular-inner-function-an-equivalent-problem-with-hankel-operators).

<a id="theorem-when-the-kernel-is-fixed"></a>

#### Theorem 9.1.7.

 Let $H(z):H^2\to H_-^2$ be a bounded analytic family of Hankel operators. Suppose

<a id="equation-an-atomic-singular-inner-function-when-the-kernel-is-fixed"></a>

$$
H K_p H=H,\qquad p\in{H^\infty}(\mathbb D^2),\qquad
                \ker H(z)=\theta H^2\quad\text{for every }z,
\tag{9.1.19}
$$

 for a fixed nonconstant inner function $\theta$ of $w$. Then $H=H_\sigma$ for a bounded analytic map $\sigma:\mathbb D_z\to L^\infty(\mathbb T_w)$, with norm bounded solely in terms of ${\left\|H\right\|_{\infty}},{\left\|p\right\|_{\infty}}$.

Put $J=H^2\ominus\theta H^2$, $S_J=P_J M_w|_J$. At each $z$ the range of $H$ equals $\bar\theta J$. Indeed it is closed since $HK_p$ is a projection onto it. By symmetry of the Hankel matrix in the two standard bases, the orthogonal complement of the range is the image of $\ker H$ under the antiunitary $v\mapsto \bar w\bar v$. This image is $\bar\theta H_-^2$. The orthogonal complement in $H_-^2$ is exactly $\bar\theta J$, by multiplication by $\theta$.

The map $D=\theta H|_J:J\to J$ is therefore invertible and

<a id="equation-an-atomic-singular-inner-function-when-the-kernel-is-fixed-2"></a>

$$
D^{-1}=P_J P_+ M_{p\bar\theta}|_J=:B.
\tag{9.1.20}
$$

 This is [(9.1.19)](#equation-an-atomic-singular-inner-function-when-the-kernel-is-fixed) on the range, using the kernel to drop any component in $\theta H^2$. Also $D$ commutes with $S_J$. Indeed $H M_w=P_-M_w H$ by the Hankel property, and $\theta P_-(\bar\theta\, w u)=P_J(w u)$ for $u\in J$. It follows that $B$ commutes with $S_J$ as well.

The next observation uses the scalar symbol $p$ of the generalized inverse. A general operator inverse would not identify an analytic function of the two variables.

<a id="subsection-an-atomic-singular-inner-function-extracting-the-scalar-equation"></a>

### (xvii) Extracting the scalar equation

For $v\in J$ we have $S_Jv=wv-\ell(v)\theta$, where $\ell(v)=\langle v,M_w^*\theta\rangle$. Expanding [(9.1.20)](#equation-an-atomic-singular-inner-function-when-the-kernel-is-fixed-2) gives

<a id="equation-an-atomic-singular-inner-function-extracting-the-scalar-equation"></a>

$$
0=(B S_J-S_J B)v
       =\widehat{p\bar\theta v}(-1)\,P_J1-\ell(v)P_Jp .
\tag{9.1.21}
$$

 In fact commuting $w$ past $P_+$ contributes just the coefficient of order $-1$, and $P_J M_w P_J=P_J M_w$ on $H^2$. Since $\theta$ is nonconstant, $\ell\ne0$ and $P_J1\ne0$. Hence $P_Jp=c(z)P_J1$, so

<a id="equation-an-atomic-singular-inner-function-extracting-the-scalar-equation-2"></a>

$$
p=c(z)+\theta g .
\tag{9.1.22}
$$

 Here $c$ is analytic by taking the coefficient along the fixed vector $P_J1$. The quotient $g$ initially lies in $H^2$ at each $z$, hence is bounded for that $z$ by the boundary estimate. Since $\inf_{\mathbb D}|\theta|=0$, taking a sequence with $\theta\to0$ gives $|c(z)|\le{\left\|p\right\|_{\infty}}$. For this infimum, a bounded analytic reciprocal of an inner function would itself have norm one and force constancy. Thus ${\left\|g\right\|_{\infty}}\le2{\left\|p\right\|_{\infty}}$, and $g$ is jointly analytic by $g(z,\cdot)=M_\theta^*(p-c)$. Formula [(9.1.20)](#equation-an-atomic-singular-inner-function-when-the-kernel-is-fixed-2) becomes

$$
B=P_J M_g|_J ,
$$

 as $\bar\theta v\in H_-^2$ for $v\in J$.

For a normalized Szegő kernel $k_\lambda$ put $u=D P_J k_\lambda$. Then $P_J(gu)=P_J k_\lambda$. Consequently $k_\lambda=gu+\theta v$ with $\left\|u\right\|_2\le{\left\|H\right\|_{\infty}},\ \left\|v\right\|_2\le1+{\left\|g\right\|_{\infty}}{\left\|H\right\|_{\infty}}$. Evaluate at $\lambda$ and divide by the norm of evaluation to obtain

<a id="equation-an-atomic-singular-inner-function-extracting-the-scalar-equation-3"></a>

$$
1\le |g(z,\lambda)|{\left\|H\right\|_{\infty}}
              +|\theta(\lambda)|(1+{\left\|g\right\|_{\infty}}{\left\|H\right\|_{\infty}}).
\tag{9.1.23}
$$

 This is a uniform corona lower bound.

<a id="subsection-an-atomic-singular-inner-function-producing-the-analytic-symbol"></a>

### (xviii) Producing the analytic symbol

The pair $(g,\theta)$ in [(9.1.23)](#equation-an-atomic-singular-inner-function-extracting-the-scalar-equation-3) has one entry depending only on $w$. We include the deduction from the disk tools of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). After normalization let $\max(|g|,|\theta|)\ge d>0$, keeping $\theta$ unchanged and replacing $d$ by a smaller constant if needed.

Take a smooth partition in $w$ with oscillation of $\theta$ less than $d/4$ on every support, with sum of absolute gradients bounded by an admissible density as in [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2). On a support meeting $|\theta|<d/2$ use the column $(1/g,0)^t$. On all other supports use $(0,1/\theta)^t$. The partition average $a$ is bounded, holomorphic in $z$ and smooth in $w$. It solves $(g,\theta)a=1$. Its ${\partial_{\bar w}}$-derivative is controlled by a constant times the same density. Thus

$$
{\partial_{\bar w}} a=(-\theta,g)^t h,\qquad
                     h=a_1{\partial_{\bar w}} a_2-a_2{\partial_{\bar w}} a_1.
$$

 The bounded linear disk construction [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized), for data dominated by the fixed admissible density, gives ${\partial_{\bar w}} V=h$ with a uniform bound and holomorphic dependence on $z$. Hence $a-(-\theta,g)^t V$ gives bounded analytic coefficients. Undoing any normalization we have

$$
g u+\theta v=1 .
$$

 The constants depend only on the bounds in [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives).

Since compression to $J$ is a representation of analytic multipliers, $P_J M_u|_J=B^{-1}=D$. Now take $\sigma=\bar\theta u$ on the $w$-circle. For $x\in H^2$, $P_-(\bar\theta u x)=\bar\theta P_J(u x)$. This is $H x$ by [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) and the kernel in [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). The map $z\mapsto\sigma(z,\cdot)$ is bounded and holomorphic in $L^\infty$, as required. $\square$

For a general pair from [(9.1.1)](#equation-an-atomic-singular-inner-function) or [(9.1.3)](#equation-an-atomic-singular-inner-function-a-single-high-power-of-one) the kernel in [(9.1.18)](#equation-an-atomic-singular-inner-function-an-equivalent-problem-with-hankel-operators) is $f(z,\cdot)H^2$. This subspace varies with $z$. The argument using one fixed disk partition in the last step does not apply to such a family.

<a id="section-the-singular-quotient-and-a-laurent-graph-norm"></a>

## 9.2. The singular quotient and a Laurent graph norm

The upper invariant subspace in this quotient depends on a trigonometric weight. The lower one is a scalar inner multiple of the Hardy space. The compressed coordinates are invertible, so Laurent polynomials can be used to compare the test norm with a graph norm.

<a id="lemma-the-singular-inner-quotient-and-a-laurent-graph-norm"></a>

### Lemma 9.2.1. The singular inner quotient and a Laurent graph norm

We identify the exact worst cost in a family suggested by [Criterion 3.4.3](finite-budgets-and-relaxed-moments.md#criterion-one-delayed-logarithm-suffices-for-the-quarter-test) and compute the limiting norm of finite Laurent tests. This uses the quotient by a scalar inner multiple of a variable subspace. [Proposition 7.7.1](right-sides-and-the-small-exponent-limit.md#proposition-the-fixed-rescaling-and-radial-inverse-costs) uses different data and hypotheses.

<a id="part-the-singular-inner-quotient-and-a-invariant-subspaces-of-a-fixed-type"></a>

#### (i) Invariant subspaces of a fixed type

Let $F$ be any row as in [Criterion 3.4.3](finite-budgets-and-relaxed-moments.md#criterion-one-delayed-logarithm-suffices-for-the-quarter-test) and $M_F$ its algebra inverse cost. Use $H^2=H^2(\mathbb T^2,m_2)$, $P_+$ the orthogonal projection onto it, $P_-=I-P_+$. Fix a real trigonometric polynomial $0<q<C$, $N>\deg q$ in both coordinates, $P=(zw)^N$, and write

$$
G_b=\exp(-bP/(1-P)),\quad
 \theta=\exp(-\tfrac C2(1+P)/(1-P)),\quad
 \mathcal K=G_q H^2\ominus\theta H^2.
$$

 Here $b=q,C-q$; $|G_b|^2=e^b$ and $G_q G_{C-q}=e^{C/2}\theta$ by [(3.4.17)](finite-budgets-and-relaxed-moments.md#equation-one-delayed-logarithm-suffices-for-the-quarter-a-limit-check)–[(3.4.18)](finite-budgets-and-relaxed-moments.md#equation-one-delayed-logarithm-suffices-for-the-quarter-a-limit-check-2). Both ranges in the difference are closed invariant subspaces, nested in the stated order by the product identity. Write $T_u$ for compression of analytic multiplication to $\mathcal K$. This represents the quotient, hence is multiplicative and completely contractive. The coordinate compressions $Z,W$ are invertible, since

$$
T_z^{-1}=T_{\bar z(1-e^{C/2}\theta)},\qquad
 T_w^{-1}=T_{\bar w(1-e^{C/2}\theta)} .
$$

 The displayed symbols are analytic by their delays. In the ambient $H^2\ominus\theta H^2$, $\mathcal K$ is also the range of $T_{G_q}$ and the kernel of $T_{G_{C-q}}$ for the ambient compressions. For the kernel, $G_{C-q}x=\theta y$ implies $x=e^{-C/2}G_q y$.

The reciprocal lower norm $L(q,C,N)=(\inf_{\|x\|=1,x\in\mathcal K}\|T_F^*x\|)^{-1}$ satisfies

<a id="equation-the-singular-inner-quotient-and-a-laurent-invariant-subspaces-of-a-fixed-type"></a>

$$
M_F=\sup_{q,C,N} L(q,C,N).
\tag{9.2.1}
$$

 One may require $N$ arbitrarily large after $F,q,C$. The upper bound follows by compressing algebra inverses. For the reverse, first work on $X=G_q H^2$ with multiplication $R_F$. The vector $x=G_q/\|G_q\|_2$ has

$$
\|R_F^*x\|=\sup_{J\in A^m,\ \|J\|_{2,\rho}\le1}
                      |\int FJ\rho\,dm_2|,\quad
                    \rho=e^q/\int e^qdm_2.
$$

 This follows by the unitary from the weighted analytic closure. Choose $q$ by approximating the log of a strictly positive Poisson smoothing of a norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) and adding a constant. [Criterion 3.4.3(iii)](finite-budgets-and-relaxed-moments.md#part-one-delayed-logarithm-suffices-for-the-precise-equivalence-at-a-fixed-uniform-budget) gives a bound $\lambda_F+\epsilon$, $\lambda_F=1/M_F$, after making the smoothing and relative uniform approximation sufficiently close. Indeed a uniform density ratio within $\kappa$ of 1 costs at most $(\lambda_F+\epsilon/2+\kappa)/\sqrt{1-\kappa}$ by Cauchy–Schwarz. The bound is independent of $N,C$.

Let $y=P_{\theta H^2}x$. For fixed $q,C$, as $N\to\infty$,

<a id="equation-the-singular-inner-quotient-and-a-laurent-invariant-subspaces-of-a-fixed-type-2"></a>

$$
\|y\|\longrightarrow
         e^{-C/2}\|P_+e^q\|_2/\|e^{q/2}\|_2 .
\tag{9.2.2}
$$

 Indeed $\bar\theta G_q=e^{-C/2} e^q\overline{G_{C-q}}$ on the torus. For every fixed $v\in L^2$, $P_+(v\overline{G_{C-q}})\to P_+v$ by the delay in $G_{C-q}-1$, first for polynomials and then by its uniform bound for fixed $C$. Now take $C$ large and then $N$ large. Since $\mathcal K$ is coinvariant in $X$, $x-y$ has compressed row adjoint norm at most $\lambda_F+\epsilon+\|y\|$, and norm tending to 1 in this order of choices. This proves [(9.2.1)](#equation-the-singular-inner-quotient-and-a-laurent-invariant-subspaces-of-a-fixed-type). In the smaller scalar submodule $\theta H^2$ alone the ordinary Haar lower bound holds by unitary equivalence.

<a id="part-the-singular-inner-quotient-and-a-laurent-tests-and-their-limiting-metric"></a>

#### (ii) Laurent tests and their limiting metric

For each fixed Laurent polynomial $v$, put $v_\pm=P_\pm v$. For sufficiently large $N$, $v-e^{C/2}\theta v_-$ is analytic. It acts as $v(Z,W)$ in the quotient by multiplying through by a common positive delay and using invertibility. Set

$$
X_v=P_{\mathcal K}G_q(v-e^{C/2}\theta v_-).
$$

 For $\tau=e^{q-C}\in(0,1)$,

<a id="equation-the-singular-inner-quotient-and-a-laurent-laurent-tests-and-their-limiting-metric"></a>

$$
\boxed{\ \lim_{N\to\infty} e^{-C}\|X_v\|^2
 =\int\tau(1-\tau)|v|^2dm_2+\|P_-((1-\tau)v)\|_2^2 .\ }
\tag{9.2.3}
$$

 To check projection, multiplication by $\bar\theta$ identifies the orthogonal complement of $\theta H^2$ inside the ambient boundary $L^2$ with the negative space $P_-L^2$. Thus the norm before squaring equals

$$
\|P_-(\bar\theta G_q v)-e^{C/2} v_-\|_2,
$$

 because $P_-(G_qv_-)=v_-$ for $N$ large. The squared norm of the first term is $\int e^q|v|^2-\|P_+(\bar\theta G_q v)\|_2^2$; the projection converges to $e^{-C/2}P_+(e^q v)$ as in [(9.2.2)](#equation-the-singular-inner-quotient-and-a-laurent-invariant-subspaces-of-a-fixed-type-2). The cross term uses weak convergence $\bar\theta G_q v\rightharpoonup e^{-C/2}e^q v$ by the same delay. Thus the scaled limit is

$$
\int\tau|v|^2-\|P_+(\tau v)\|_2^2
       -2\Re\langle\tau v,v_-\rangle+\|v_-\|_2^2,
$$

 equal to [(9.2.3)](#equation-the-singular-inner-quotient-and-a-laurent-laurent-tests-and-their-limiting-metric). In particular $v=1$ reproduces [(9.2.2)](#equation-the-singular-inner-quotient-and-a-laurent-invariant-subspaces-of-a-fixed-type-2). Polarization gives all fixed finite Gram matrices, and for an analytic polynomial $f$ the exact action is $T_f X_v=X_{fv}$.

<a id="part-the-singular-inner-quotient-and-a-an-independent-test-of-the-resulting-metric"></a>

#### (iii) An independent test of the resulting metric

Write $u=(1-\tau)v,\ \beta=\tau/(1-\tau)$. The completion for the right side of [(9.2.3)](#equation-the-singular-inner-quotient-and-a-laurent-laurent-tests-and-their-limiting-metric) becomes all $L^2$ with norm

<a id="equation-the-singular-inner-quotient-and-a-laurent-an-independent-test-of-the-resulting"></a>

$$
\|u\|_\beta^2=\int\beta|u|^2+\|P_-u\|_2^2.
\tag{9.2.4}
$$

 Here the subscript denotes the **sum** norm. Analytic multiplication preserves the analytic space and acts by contraction on its ordinary quotient for a Schur multiplier. Therefore its norm in [(9.2.4)](#equation-the-singular-inner-quotient-and-a-laurent-an-independent-test-of-the-resulting) is at most its supremum, also for matrices. The supremum over positive continuous $\beta$ of the reciprocal lower norms of the row adjoints for [(9.2.4)](#equation-the-singular-inner-quotient-and-a-laurent-an-independent-test-of-the-resulting) is again $M_F$. To see this directly suppose all these costs are below $K$. For every positive continuous probability density $\rho$ take $\beta=t\rho$ and target 1. There are exact measurable solutions $FY_t=1$ with

$$
\int\rho|Y_t|^2+t^{-1}\|P_-Y_t\|_2^2\le K^2
$$

 by the Hilbert space minimum norm formula. As $t\downarrow0$ take a weak limit to obtain an analytic solution of weighted cost at most $K$. Apply the same smoothed bound from [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) as in [Lemma 9.2.1(i)](#part-the-singular-inner-quotient-and-a-invariant-subspaces-of-a-fixed-type), valid on the analytic closure, to conclude $M_F\le K$. The other direction follows by multiplication by inverses. Restricting $\beta$ to the form in [(9.2.3)](#equation-the-singular-inner-quotient-and-a-laurent-laurent-tests-and-their-limiting-metric) has the same supremum by uniform approximation of $\log(\beta/(1+\beta))$ and addition of $C$ to define $q$. Strict positivity is retained at each fixed approximation.

This last argument avoids a possible incorrect inference from Gram convergence. Motion of adjoints out of the span of fixed Laurent tests is not controlled by [(9.2.3)](#equation-the-singular-inner-quotient-and-a-laurent-laurent-tests-and-their-limiting-metric) alone. In this comparison, the positive weight and the cost of the negative projection suggest testing characteristic functions in place of arbitrary weights. The latter passage requires control of moving columns, even at fixed $F$.

<a id="section-two-fixed-inner-functions"></a>

## 9.3. Two fixed inner functions

A different construction fixes both inner functions and makes one substitution in the row. The original cost is recovered as the reciprocal of an essential lower bound for the adjoint. A zero lower bound is permitted and corresponds to infinite cost.

Write $H={H^2({\mathbb D^2})}$. Fix the singular function from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices),

$$
h=\exp\left(-\frac{1+zw}{1-zw}\right).
$$

 For a bounded holomorphic row $F$, write ${\mathfrak M}(F)$ for the infimum of the uniform Euclidean norms of holomorphic solutions of $FG=1$, with the value $+\infty$ allowed. For a bounded operator $T$ on an infinite-dimensional domain write

$$
{\gamma_{\rm ess}}(T)=\sup_{\dim E<\infty}
            \inf_{x\perp E,\,{\left\|x\right\|}=1}{\left\|Tx\right\|}.
$$

<a id="theorem-two-fixed-inner-functions"></a>

#### Theorem 9.3.1.

 There are a fixed scalar inner function $b$ and one holomorphic self-map $\Phi$ of ${\mathbb D^2}$ with the following property. Put

$$
{\mathcal I}={\overline{h H+b H}},\qquad {\mathcal Q}={\mathcal I}\ominus h H,\qquad
          T_g=P_{{\mathcal Q}} M_g|_{{\mathcal Q}}.
$$

 Simultaneously for every finite bounded holomorphic row $F$, with $A=(h,F\circ\Phi)$,

<a id="equation-two-fixed-inner-functions"></a>

$$
\boxed{\displaystyle
 {\mathfrak M}(F)=\frac1{{\gamma_{\rm ess}}\big((M_A|_{\mathcal I^{m+1}})^*\big)}
       =\frac1{{\gamma_{\rm ess}}\big(T_{F\circ\Phi}^*\big)} .}
\tag{9.3.1}
$$

 Here $m$ is the length of $F$, the restricted row has target ${\mathcal I}$, and $1/0=+\infty$. The difference $b-h$ is smooth on the closed bidisk, flat on $zw=1$, and can be made arbitrarily small in any prescribed finite collection of smooth norms without changing either space.

<a id="subsection-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel-operator"></a>

### (i) One smooth symbol for a Hankel operator

There is $U\in{H^\infty({\mathbb D^2})}$, smooth on the closed bidisk, such that $h\bar U$ on the torus is the boundary value of a bounded analytic $B$. Put

$$
H_{\bar U}q=(1-P_H)(\bar U q),\qquad
    {\mathcal R}={\overline{H_{\bar U}H}}\subset L^2({\mathbb T^2})\ominus H .
$$

 Multiplication by $h$ takes ${\mathcal R}$ unitarily onto ${\mathcal Q}$. It intertwines the operators induced by multiplication modulo $H$ with the $T_g$ in [(9.3.1)](#equation-two-fixed-inner-functions). In particular the same test can be made on the completion of $H$ for the seminorm

<a id="equation-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel"></a>

$$
\left\|H_{\bar U}q\right\|_2^2
            =\left\|Uq\right\|_2^2-\left\|M_U^*q\right\|_2^2
\tag{9.3.2}
$$

 after dividing out its kernel. This uses the full orthogonal complement of $H$ in $L^2$.

**Regularity.** Each of $U,B,b-h$ extends holomorphically across the boundary off $zw=1$. Every derivative vanishes on $zw=1$, in the sense of continuous extension from inside. For every $0<\nu<1/2$ its Taylor coefficients satisfy

<a id="equation-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel-2"></a>

$$
|{\widehat{f}}(k,l)|\le C_\nu
                         \exp\big(-c_\nu (k+l)^\nu\big).
\tag{9.3.3}
$$

 The endpoint with exponent $1/2$ would force a flat function there to vanish identically.

**What remains.** Equation [(9.3.1)](#equation-two-fixed-inner-functions) reduces the full problem to a uniform lower bound on either space for rows with prescribed pointwise bounds. Smoothness in [(9.3.3)](#equation-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel-2) does not provide that bound. We give the construction and all limit arguments below.

<a id="subsection-two-fixed-inner-functions-why-the-singularity-matters"></a>

### (ii) Why the singularity matters

We first approximate an arbitrary positive torus weight by the squared modulus of a holomorphic factor. Its zero set lies inside the bidisk over each interior point of the second disk. We modify the factor slightly so that one of its branches reaches $(1,1)$. All its branches connect near the origin.

If a function lies in the closed sum of the modified principal submodule and a singular inner submodule, its restriction to this branch retains a one-variable singular factor. Under suitable automorphisms the mass of that factor tends to infinity. Every bounded sequence of such functions then has weak limits divisible by the modified polynomial. This gives the weighted estimate once a suitable target belongs to the sum.

**Fitting all tests into one pair.** We put each branch at a different point of $zw=1$. One bounded analytic product $D$ enforces the restriction on every branch and supplies targets for all of them. One also has an analytic reflection of $D$ relative to a small power of $h$. To get smoothness we multiply by a cyclic function of $zw$, preserving the closed submodule. Finally

<a id="equation-two-fixed-inner-functions-why-the-singularity-matters"></a>

$$
{\mathcal I}={\overline{hH+BH}},\qquad B=h\bar U\quad\text{on }{\mathbb T^2},
       \qquad b=\frac{h+\epsilon B}{1+\epsilon U}.
\tag{9.3.4}
$$

 The last operation preserves the sum and gives inner functions for small positive $\epsilon$.

The construction first chooses a countable list of polynomials and targets. Subsequent choices use only this list, independently of any corona row. [§9.3(iii)](#subsection-two-fixed-inner-functions-recovering-the-uniform-norm)–[§9.3(xviii)](#subsection-two-fixed-inner-functions-exact-costs-on-the-two-spaces) prove [(9.3.1)](#equation-two-fixed-inner-functions) for ${\overline{hH+DH}}$. [§9.3(xix)](#subsection-two-fixed-inner-functions-keeping-the-same-submodule)–[§9.3(xxiii)](#subsection-two-fixed-inner-functions-one-quadratic-form) prove [(9.3.2)](#equation-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel)–[(9.3.4)](#equation-two-fixed-inner-functions-why-the-singularity-matters) and give a direct form of the missing inequality.

<a id="subsection-two-fixed-inner-functions-recovering-the-uniform-norm"></a>

### (iii) Recovering the uniform norm

Use normalized Haar measure on ${\mathbb T^2}$. For strictly positive continuous $W$ define

$$
C(F,W)=\inf_{\substack{G\in H^m\\FG=1}}
             \left(\frac{\int W|G|^2}{\int W}\right)^{1/2}.
$$

 We will use

<a id="equation-two-fixed-inner-functions-recovering-the-uniform-norm"></a>

$$
{\mathfrak M}(F)=\sup_W C(F,W).
\tag{9.3.5}
$$

 A bounded solution gives the upper bound on the right. Conversely let $L$ exceed the right side when finite. For each finite list of weights, normalized to integral one, there is a single solution with all the weighted squared norms below $L^2$.

Indeed the set of vectors majorizing the squared norm vectors of solutions is convex. If disjoint from the open box of vectors with all coordinates below $L^2$, separation gives nonnegative coefficients which we normalize to sum to one. The corresponding convex combination of the weights contradicts the definition of $L$. Include the constant one in every list. Weak compactness of the closed Hardy ball of radius $L$ and weak closedness of all the constraints with non-strict inequalities give a common solution. Then $|G|\le L$ almost everywhere, hence throughout the bidisk by Poisson extension. This proves [(9.3.5)](#equation-two-fixed-inner-functions-recovering-the-uniform-norm).

It suffices to use a countable uniformly dense list of positive weights, since uniform approximation to a fixed positive weight gives relative approximation. The same observation lets us replace each member by a sequence of approximations with relative error tending to zero. We choose such approximations next.

<a id="subsection-two-fixed-inner-functions-all-zeros-in-one-small-disk"></a>

### (iv) All zeros in one small disk

For any such $W$ and any $\alpha>0$, choose an analytic unit $a$ on a neighborhood of the closed bidisk and a polynomial $p_0$ satisfying

<a id="equation-two-fixed-inner-functions-all-zeros-in-one-small-disk"></a>

$$
\mathrm e^{-\alpha} W\le |a p_0|^2\le \mathrm e^\alpha W
       \quad\text{on }{\mathbb T^2},\qquad p_0(z,0)=z^J,\quad J\ge1 .
\tag{9.3.6}
$$

 We require that $p_0$ be monic of degree $J$ in $z$, with all roots of modulus less than $1/2$ for $|w|\le1$.

To see this, approximate $\tfrac12\log W$ uniformly by

$$
{\operatorname{Re}}(g(z,w)+R(1/z,w))
$$

 using trigonometric polynomials. The analytic polynomial $g$ takes all terms with exponents of the same weak sign, after reflection. Each monomial of the polynomial $R(Z,w)$ contains both variables with positive degrees. Choose $a=\exp g$ and approximate $\exp R(Z,w)$ by a Taylor polynomial $C$ in $R$, uniformly on $|Z|\le2, |w|\le1$. Make the error small enough that $C$ has no zeros there and that [(9.3.6)](#equation-two-fixed-inner-functions-all-zeros-in-one-small-disk) holds for

$$
p_0=z^J C(1/z,w),\qquad J>\deg_Z C .
$$

 The leading coefficient in $z$ is one and $p_0(z,0)=z^J$. The zero location follows directly from nonvanishing of $C$.

For each approximating pair $a,p_0$ we use a second sequence of polynomials. This step creates a boundary point at which divisibility can be detected by $h$.

<a id="subsection-two-fixed-inner-functions-connecting-the-roots-to-one-boundary-point"></a>

### (v) Connecting the roots to one boundary point

Take positive integers $k$, put $\varphi(w)=w((1+w)/2)^k$, and set

<a id="equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary"></a>

$$
p(z,w)=p_0(z,w)(z-\varphi(w))+\eta w(1-w)^2 .
\tag{9.3.7}
$$

 Choose $\eta>0$ sufficiently small and tending to zero as $k\to\infty$. For all $|w|<1$, every root in $z$ is in the disk. Indeed on $|z|=1$ we have $|p_0|\ge c>0$ and

$$
|z-\varphi(w)|\ge1-|(1+w)/2|\ge |1-w|^2/8
                          \qquad (|w|\le1).
$$

 The last inequality follows by squaring the modulus inside the middle expression and using $|w|\le1$. Take $\eta<c/8$ and apply Rouché's theorem. The same argument works at all boundary $w\ne1$. The only torus zero of $p$ is $(1,1)$.

The polynomial is monic in $z$ of degree $d_0=J+1$. We have $p(z,0)=z^{d_0}$, $p_w(0,0)=\eta$. Thus all roots near zero lie on one smooth graph $w=\gamma(z)$, with a zero of exact order $d_0$ at the origin. Indeed write $p=z^{d_0}+w u(z,w)$ with $u(0,0)=\eta$. At $(1,1)$ there is a simple root

<a id="equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary-2"></a>

$$
z=\psi(w),\qquad \psi(1)=1,\qquad
                 \psi'(1)=\varphi'(1)=1+k/2
\tag{9.3.8}
$$

 by [(9.3.7)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary) and $p_0(1,1)\ne0$. For $w$ in the disk close to 1 this is an interior root.

<a id="subsection-two-fixed-inner-functions-why-this-branch-suffices"></a>

### (vi) Why this branch suffices

Suppose a holomorphic $y$ on ${\mathbb D^2}$ vanishes on an open part of [(9.3.8)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary-2) inside the bidisk. Then $y/p$ is holomorphic on ${\mathbb D^2}$.

Indeed the discriminant of $p$ in $z$ is a nonzero polynomial in $w$. Near $w=0$, all roots are close to zero and are simple for small nonzero $w$ since $\gamma'(z)\ne0$ for small nonzero $z$. Choose a path avoiding the finitely many discriminant zeros, going from the given part of the branch to such a small $w$. Along the path all roots stay in the disk. Continuation gives vanishing on an open subset of the graph $w=\gamma(z)$, hence on the whole local graph by the identity theorem. Thus $y$ vanishes at every root for small nonzero $w$.

Continue all the roots from there along paths in the punctured disk with the discriminant zeros removed. This proves divisibility at all simple fibers. Near any other fiber choose a circle $|\zeta|=r<1$ enclosing all roots, also for nearby $w$. On $|z|<r$ the Cauchy integral

$$
\frac1{2\pi i}\int_{|\zeta|=r}
           \frac{y(\zeta,w)}{p(\zeta,w)(\zeta-z)}{\,d}\zeta
$$

 gives the desired extension by agreement on simple fibers. This proves the claim. $\square$

For later use, as $k\to\infty$ the polynomials [(9.3.7)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary) converge to $z p_0$ locally uniformly and in $H$. This follows by dominated convergence since $|(1+w)/2|<1$ almost everywhere on the circle.

<a id="subsection-two-fixed-inner-functions-what-survives-closure-in-hardy-norm"></a>

### (vii) What survives closure in Hardy norm

Use the notation

$$
x(t)=\frac{1+t}{1-t},\quad H_s(t)=\exp(-s x(t)),\quad
 T_r(z)=\frac{r+z}{1+rz}\quad (s>0,\ 0<r<1).
$$

 Thus $h=H_1(zw)$. Fix $p$ in [(9.3.7)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary). Use a small disk $w(\xi)=1-\ell+\ell\xi$, $\xi\in{\mathbb D}$, with $\ell>0$ small enough that [(9.3.8)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary-2) applies on a neighborhood of the closed disk. Put $\Gamma(\xi)=(\psi(w(\xi)),w(\xi))$. For any $y\in H$,

<a id="equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm"></a>

$$
{\left\|(1-\xi)^2 y(\Gamma(\xi))\right\|_{\infty}}
                                      \le C_p\left\|y\right\|_2 .
\tag{9.3.9}
$$

 In fact $|y(z,w)|\le\left\|y\right\|_2((1-|z|^2)(1-|w|^2))^{-1/2}$. Here $1-|w(\xi)|^2\ge\ell(1-\ell)|1-\xi|^2$. For the first factor one can use Schwarz–Pick on a slightly larger internally tangent disk, as detailed in [§9.3(viii)](#subsection-two-fixed-inner-functions-how-the-mass-increases).

Suppose

$$
y\in{\overline{\,H_s(T_r(z)T_r(w))H+pH\,}}.
$$

 We claim that the function in [(9.3.9)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm) belongs to $H_\lambda(\xi) H^\infty({\mathbb D})$ with quotient norm at most $C_p\left\|y\right\|_2$, where

<a id="equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm-2"></a>

$$
\lambda=\frac{s(1+r)}
                   {(1-r)\ell(1+\psi'(1))}.
\tag{9.3.10}
$$

 Consequently, for a fixed $p$, if $s/(1-r)\to\infty$ then every weak Hardy limit of such $y$'s is divisible by $p$ as a holomorphic function.

<a id="subsection-two-fixed-inner-functions-how-the-mass-increases"></a>

### (viii) How the mass increases

Choose $\ell$ so that the formula for $\psi$ also works on the disk of radius $2\ell$ centered at $1-2\ell$, with $2\ell<1$. Then

$$
\xi'\longmapsto\psi(1-2\ell+2\ell\xi')
$$

 is a disk self-map. Schwarz–Pick bounds one minus its squared modulus below by a fixed positive multiple of $1-|\xi'|^2$. Take $\xi'=(1+\xi)/2$. This proves the remaining bound in [(9.3.9)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm).

On $\Gamma$ write $L(\xi)=T_r(\psi(w(\xi)))T_r(w(\xi))$. This self-map satisfies $L(1)=1$ and

$$
L'(1)=\frac{1-r}{1+r}\ell(1+\psi'(1)).
$$

 The positive harmonic function ${\operatorname{Re}} x(L(\xi))$ has a Poisson atom of mass $1/L'(1)$ at 1. Indeed multiplying its value at real $t\uparrow1$ by $(1-t)/(1+t)$ extracts this atom from the Poisson integral by bounded convergence, and the Taylor expansion gives the value. Consequently ${\operatorname{Re}} x(L)\ge{\operatorname{Re}} x(\xi)/L'(1)$, so $H_s(L)/H_\lambda$ is bounded by one.

On the algebraic sum the term with $p$ vanishes on $\Gamma$. Hence [(9.3.9)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm) applied to the other coefficient shows that the restriction in [(9.3.9)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm) is a bounded multiple of $H_\lambda$. Its quotient norm is the norm of the restriction itself by inner multiplication. This proves [(9.3.10)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm-2) also on the closed sum by continuity. Point evaluations pass to weak limits, and $H_\lambda$ tends to zero on compact subsets when $\lambda\to\infty$. [§9.3(v)](#subsection-two-fixed-inner-functions-connecting-the-roots-to-one-boundary-point) proves the final assertion. $\square$

<a id="subsection-two-fixed-inner-functions-making-a-polynomial-reflect-analytically"></a>

### (ix) Making a polynomial reflect analytically

For a fixed budget $s>0$ and an integer $d\ge1$, we need a bounded analytic $Q$, continuous on the closed disk with $Q(1)=1$, such that

<a id="equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically"></a>

$$
H_s\bar Q=t^d V\quad\text{on }{\mathbb T},\qquad
                                   V\in{H^\infty({\mathbb D})} .
\tag{9.3.11}
$$

 It will be useful that before division by $t^d$ the right side is a finite Laplace transform evaluated at $x(t)$, with a finite complex measure on $[0,s]$.

Take

$$
Q(t)=1+\int_0^s H_u(t)\rho(u){\,d} u,\qquad
        H_s\bar Q=H_s+\int_0^s H_{s-u}{\overline{\rho(u)}}{\,d} u
                  \quad\text{on }{\mathbb T}.
$$

 Choose $\rho$ smooth and compactly supported in the open interval. The first integral tends to zero as $t\to1$ in the closed disk by integration by parts. For $0\le k<d$ the coefficient of $t^k$ in $H_v(t)$ is $\mathrm e^{-v}$ times a polynomial of degree $k$ with leading coefficient $(-2)^k/k!$. This follows from $x=1+2t/(1-t)$. Thus the $d$ coefficient functionals on the test densities in the second integral are linearly independent, so we can cancel the first $d$ coefficients of $H_s$. Bounded analytic division by $t^d$ now gives [(9.3.11)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically).

If $P$ is a polynomial of degree at most $d$ in each variable, define $P^\natural(z,w)=(zw)^d{\overline{P(1/\bar z,1/\bar w)}}$. It follows from [(9.3.11)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically) that on the torus

<a id="equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically-2"></a>

$$
H_s(zw){\overline{P(z,w)Q(zw)}}
                       =P^\natural(z,w)V(zw).
\tag{9.3.12}
$$

 This explains the need for the zero of order $d$.

<a id="subsection-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction"></a>

### (x) A factor with a prescribed restriction

Fix $p,a$ from [(9.3.6)](#equation-two-fixed-inner-functions-all-zeros-in-one-small-disk)–[(9.3.7)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary) and $d\ge1$ at least the degree of $p$ in each variable. Given $\zeta\in{\mathbb T}$, set $q=(\zeta,\bar\zeta)$, and write

<a id="equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction"></a>

$$
\begin{aligned}
   A_r(z,w)&=(\zeta T_r(z),\bar\zeta T_r(w)),\\
   C_r(z,w)&=(1-r\bar\zeta z)^d(1-r\zeta w)^d,\\
   P_r&=C_r(p\circ A_r^{-1}).
 \end{aligned}
\tag{9.3.13}
$$

 The last expression is a polynomial of degrees at most $d,d$, with coefficients bounded independently of $r$. Take [(9.3.11)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically) with budget $s$. For $m_0>2d$ an integer and $0<2\tau<s$, define

<a id="equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction-2"></a>

$$
\begin{aligned}
  L(y)&=\int_0^1\mathrm e^{-v y}{\,d} v,\qquad
  E(t)=H_\tau(t)L(\tau x(t)/m_0)^{m_0},\\
  D_r&=E(zw)+e P_r Q(zw),\qquad e>0 .
 \end{aligned}
\tag{9.3.14}
$$

 Here $E$ is the transform of a probability on $[\tau,2\tau]$, so $H_s\bar E$ also has a probability transform on $[0,s]$. Moreover $|E(t)|\le C_{\tau,m_0}|1-t|^{m_0}$ on the closed disk, using $L(y)=(1-\mathrm e^{-y})/y$ and the bound one. Hence $D_r$ is continuous there in both coordinates. Its reflection $H_s(zw){\overline{D_r}}$ is bounded analytic by [(9.3.12)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically-2). At any point of $zw=1$ other than $q$, the value of $D_r$ is nonzero by [(9.3.7)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary), [(9.3.11)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically) and [(9.3.13)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction).

<a id="subsection-two-fixed-inner-functions-removing-the-normalizing-factor"></a>

### (xi) Removing the normalizing factor

Hold all parameters in [§9.3(x)](#subsection-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction) except $r$ fixed. By [(9.3.13)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction) we have

$$
C_r\circ A_r
                  =\frac{(1-r^2)^{2d}}{(1+rz)^d(1+rw)^d}.
$$

 Choose $0<\rho<1$ and set

$$
J_\rho(z,w)=\left(\frac{1+z}{1+\rho z}
                         \frac{1+w}{1+\rho w}\right)^{m_0}.
$$

 Then

<a id="equation-two-fixed-inner-functions-removing-the-normalizing-factor"></a>

$$
\frac{D_r\circ A_r}{e\,C_r\circ A_r}\,a J_\rho
                        \ \longrightarrow\ p a J_\rho
                                    \qquad\text{in }H.
\tag{9.3.15}
$$

 For the second term in [(9.3.14)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction-2) this follows by dominated convergence and $Q(1)=1$, since $T_r\to1$ almost everywhere. For the first use

$$
1-T_r(z)T_r(w)
            =\frac{(1-r^2)(1-zw)}{(1+rz)(1+rw)}.
$$

 By the decay of $E$ in [§9.3(x)](#subsection-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction) and the uniform bound on $|1+z|/|1+rz|$, the first contribution is bounded in supremum norm by $C(1-r^2)^{m_0-2d}$ for fixed $\rho$. This proves [(9.3.15)](#equation-two-fixed-inner-functions-removing-the-normalizing-factor). Also $p a J_\rho\to p a$ in $H$ as $\rho\uparrow1$ by dominated convergence.

One may multiply the left side of [(9.3.15)](#equation-two-fixed-inner-functions-removing-the-normalizing-factor) by $(D_{\rm old}\circ A_r)/D_{\rm old}(q)$ for any fixed bounded analytic $D_{\rm old}$ continuous and nonzero at $q$. The limit is unchanged by boundedness and almost everywhere convergence to one of this ratio.

<a id="subsection-two-fixed-inner-functions-choosing-the-parameters-recursively"></a>

### (xii) Choosing the parameters recursively

Enumerate the countable collection of all pairs $p,a$ above as $p_j,a_j$, repeating each infinitely often. Use distinct $\zeta_j\in{\mathbb T}$ and $q_j=(\zeta_j,\bar\zeta_j)$. Take $s_j=2^{-j-1}$, so $\sum s_j=1/2$. We now choose one factor [(9.3.14)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction-2) per index, writing $D_j$ for the final $D_{r_j}$, $A_j$ for $A_{r_j}$. Let $D_{<j}=\prod_{i<j}D_i$, nonzero at $q_j$ by [§9.3(x)](#subsection-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction).

At step $j$ choose $\tau_j,e_j>0$ sufficiently small. The following bounds can be imposed with any desired positive $\delta_j\le 2^{-j-3}$, uniformly in $r$:

<a id="equation-two-fixed-inner-functions-choosing-the-parameters-recursively"></a>

$$
\left\|D_r-1\right\|_2\le\delta_j,\qquad
                           {\left\|D_r\right\|_{\infty}}\le1+\delta_j .
\tag{9.3.16}
$$

 Indeed $E(zw)$ tends boundedly to one almost everywhere as $\tau_j\downarrow0$, and the perturbation can be made arbitrarily small in uniform norm by [(9.3.13)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction).

We make one additional choice to control analytic continuation later. On $|z|,|w|\le2$ bound both $P_r,P_r^\natural$ uniformly by $K_j\ge1$. Bound the total variations of the two measures for $Q,H_{s_j}\bar Q$ in [§9.3(ix)](#subsection-two-fixed-inner-functions-making-a-polynomial-reflect-analytically) by $K'_j\ge1$. Require

<a id="equation-two-fixed-inner-functions-choosing-the-parameters-recursively-2"></a>

$$
2^{d}e_j K_j K'_j\le\delta_j .
\tag{9.3.17}
$$

 All these choices precede $r_j$. The size of $\delta_j$ needed by earlier indices is specified in [§9.3(xiii)](#subsection-two-fixed-inner-functions-how-later-factors-affect-earlier-tests).

<a id="subsection-two-fixed-inner-functions-how-later-factors-affect-earlier-tests"></a>

### (xiii) How later factors affect earlier tests

First choose $\rho_j<1$ close enough to one for $\left\|p_j a_j(J_{\rho_j}-1)\right\|_2<1/j$. Now use [(9.3.15)](#equation-two-fixed-inner-functions-removing-the-normalizing-factor) with $D_{\rm old}=D_{<j}$ to choose $r_j$ sufficiently close to one that

<a id="equation-two-fixed-inner-functions-how-later-factors-affect-earlier-tests"></a>

$$
V_j=\frac{a_j J_{\rho_j}}
            {e_j(C_{r_j}\circ A_j)D_{<j}(q_j)},\qquad
  \left\|V_j\big((D_{<j}D_j)\circ A_j\big)-p_j a_j\right\|_2<2/j .
\tag{9.3.18}
$$

 Each $V_j$ has finite supremum norm. Require also $\tau_j/(1-r_j)>j$ and, writing $t_j=(1-r_j^2)/(1+r_j^2)$, require $t_{j+1}/t_j\to0$, for instance by imposing $t_j<2^{-j}t_{j-1}$ at $j>1$.

Composition by a fixed $A_i$ is bounded on $H$ by the change of boundary variables. Thus for all $i<j$ we can and do take $\delta_j$ so small that

$$
2{\left\|V_i\right\|_{\infty}}\left\|q\mapsto q\circ A_i\right\|_{H\to H}
                          \delta_j<2^{-j}.
$$

 This uses only earlier choices. Since $\prod(1+\delta_j)<2$, [(9.3.16)](#equation-two-fixed-inner-functions-choosing-the-parameters-recursively) gives convergence in $H$ and locally uniformly to a bounded function $D=\prod_j D_j$. Telescoping gives

<a id="equation-two-fixed-inner-functions-how-later-factors-affect-earlier-tests-2"></a>

$$
v_j=V_j(D\circ A_j),\qquad
                     \left\|v_j-p_j a_j\right\|_2<2/j+2^{-j}.
\tag{9.3.19}
$$

 For the restriction argument $D/D_j$ means the bounded product of all remaining factors. Its existence follows from the same convergence estimates.

<a id="subsection-two-fixed-inner-functions-one-rescaling-map-and-the-hardy-unitaries"></a>

### (xiv) One rescaling map and the Hardy unitaries

Use $l(z,w)=(1-zw)/(1+zw)$, $c_j=\sqrt{t_j t_{j+1}}$ and $c_0>c_1$. Set

$$
L_j=\frac l{l+c_j}-\frac l{l+c_{j-1}},\qquad
                      \Phi=\sum_{j\ge1} L_j^2 A_j^{-1}.
$$

 For $a=c_j<b=c_{j-1}$ one has

$$
{\operatorname{Re}}(1/L_j)={\operatorname{Re}}(l+a+b+ab/l)/(b-a)\ge1 .
$$

 Thus $\sum |L_j|^2\le\sum{\operatorname{Re}} L_j\le1$ by telescoping, with locally uniform control of tails. This gives a holomorphic self-map of the open bidisk. An explicit calculation gives

$$
\frac{l\circ A_j}{t_j}
              \ \longrightarrow\ \frac{1-zw}{(1+z)(1+w)}
$$

 locally uniformly. This limit has positive real part, being the half sum of $(1-z)/(1+z)$ and its counterpart in $w$. Hence $L_j\circ A_j\to1$, and

<a id="equation-two-fixed-inner-functions-one-rescaling-map-and-the-hardy"></a>

$$
\Phi\circ A_j\to{\mathrm{id}},\qquad h\circ A_j\to0
                                      \quad\text{locally uniformly}.
\tag{9.3.20}
$$

Use the Hardy unitaries

$$
\mathcal W_j g=\frac{1-r_j^2}{(1+r_j z)(1+r_j w)}\,g\circ A_j .
$$

 The two circle Jacobians give isometry, and using the inverse automorphism gives surjectivity. They intertwine multiplication by $g$ with multiplication by $g\circ A_j$. For each fixed $u\in H$, $\mathcal W_j u\rightharpoonup0$. For polynomials this follows from local uniform convergence to zero, and density gives it for $H$.

<a id="subsection-two-fixed-inner-functions-targets-and-limits-on-each-branch"></a>

### (xv) Targets and limits on each branch

For now let ${\mathcal I}={\overline{hH+DH}}$, ${\mathcal Q}={\mathcal I}\ominus hH$. Fix any one pair $p,a$ from our list and use only indices where $p_j=p,\ a_j=a$. Then

<a id="equation-two-fixed-inner-functions-targets-and-limits-on-each-branch"></a>

$$
u_j=\mathcal W_j^{-1} v_j\in{\mathcal I},\qquad
   \mathcal W_j u_j\to p a,\qquad u_j\rightharpoonup0 .
\tag{9.3.21}
$$

 Indeed $u_j=D\mathcal W_j^{-1}V_j$, the norm convergence is [(9.3.19)](#equation-two-fixed-inner-functions-how-later-factors-affect-earlier-tests-2), and weak convergence follows by pairing $v_j$ with $\mathcal W_j u$ for fixed $u$ as in [§9.3(xiv)](#subsection-two-fixed-inner-functions-one-rescaling-map-and-the-hardy-unitaries).

**Divisibility of limits.** For any $y_j\in{\mathcal I}$ with $\mathcal W_j y_j$ weakly convergent in $H$, the limit is divisible by $p$ as a holomorphic function. In fact

<a id="equation-two-fixed-inner-functions-targets-and-limits-on-each-branch-2"></a>

$$
\mathcal W_j{\mathcal I}\ \subset\
       {\overline{\, H_{\tau_j}(T_{r_j}(z)T_{r_j}(w))H+pH\,}}.
\tag{9.3.22}
$$

 For $h$ this follows by factoring $H_1$ and using $\tau_j<1$. For $D$ it follows by retaining $D_j$ in [(9.3.14)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction-2), where the second summand after composition contains $p$ by [(9.3.13)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction), and the first contains $H_{\tau_j}$. All remaining factors are bounded. Thus [(9.3.22)](#equation-two-fixed-inner-functions-targets-and-limits-on-each-branch-2) holds by continuity. Now $\tau_j/(1-r_j)\to\infty$, so [(9.3.9)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm)–[(9.3.10)](#equation-two-fixed-inner-functions-what-survives-closure-in-hardy-norm-2) prove the assertion.

In particular ${\mathcal Q}$ is infinite dimensional. Otherwise $P_{{\mathcal Q}}u_j\to0$ in norm. After applying $\mathcal W_j$, the component in $hH$ tends to zero at each point by [(9.3.20)](#equation-two-fixed-inner-functions-one-rescaling-map-and-the-hardy) and boundedness of its coefficients after division by the inner $h$. This contradicts [(9.3.21)](#equation-two-fixed-inner-functions-targets-and-limits-on-each-branch).

<a id="subsection-two-fixed-inner-functions-discarding-any-finite-dimensional-error"></a>

### (xvi) Discarding any finite-dimensional error

In ${\mathcal I}$ and ${\mathcal Q}$ let

$$
R_1=M_{(h,F\circ\Phi)}|_{\mathcal I^{m+1}},\qquad
                             R_2=T_{F\circ\Phi}.
$$

 Fix either row $R$. If $0<c<{\gamma_{\rm ess}}(R^*)$, there is a finite-dimensional subspace $E$ of the target such that $P_{E^\perp}R$ has a bounded linear right inverse of norm at most $1/c$, as a map onto $E^\perp$. Indeed its product with its adjoint is at least $c^2 I$, so use the adjoint times the inverse of that product.

Use [(9.3.21)](#equation-two-fixed-inner-functions-targets-and-limits-on-each-branch) for a fixed $p,a$ and write $d_j=u_j$ for the first row, $d_j=P_{{\mathcal Q}}u_j$ for the second. Apply the right inverse to $P_{E^\perp}d_j$. The resulting columns are weakly null, their norms are at most $\left\|u_j\right\|_2/c$, and the errors in the original equation lie in $E$ and hence tend to zero in norm. In both cases we obtain columns $Y_j\in\mathcal I^m$ and functions $g_j\in H$ satisfying

<a id="equation-two-fixed-inner-functions-discarding-any-finite-dimensional-error"></a>

$$
(F\circ\Phi)Y_j=u_j+h g_j+o_H(1),\quad
            \left\|Y_j\right\|_2\le\left\|u_j\right\|_2/c,\quad \sup_j\left\|g_j\right\|_2<\infty .
\tag{9.3.23}
$$

 In the first case absorb the first entry into $g_j$. In the second, the component of $(F\circ\Phi)Y_j-u_j$ orthogonal to ${\mathcal Q}$ lies in $hH$, with uniformly bounded norm since the columns are bounded. Division by the inner $h$ preserves that norm.

<a id="subsection-two-fixed-inner-functions-from-the-branch-to-the-weight"></a>

### (xvii) From the branch to the weight

Pass to a weakly convergent subsequence of $\mathcal W_j Y_j$. By [(9.3.20)](#equation-two-fixed-inner-functions-one-rescaling-map-and-the-hardy)–[(9.3.23)](#equation-two-fixed-inner-functions-discarding-any-finite-dimensional-error) and point evaluation, the limit $Y$ satisfies

<a id="equation-two-fixed-inner-functions-from-the-branch-to-the-weight"></a>

$$
F Y=p a,\qquad \left\|Y\right\|_2\le\left\|p a\right\|_2/c,\qquad
                   Y/p\text{ holomorphic on }{\mathbb D^2} .
\tag{9.3.24}
$$

 This holds for every $p$ in the list.

Now hold $p_0,a$ fixed in [(9.3.6)](#equation-two-fixed-inner-functions-all-zeros-in-one-small-disk) and let $k\to\infty$ in [(9.3.7)](#equation-two-fixed-inner-functions-connecting-the-roots-to-one-boundary). Take another weak limit, $Y_0$, using $p a\to z p_0 a$ in $H$. Thus

$$
F Y_0=z p_0 a,\qquad
                     \left\|Y_0\right\|_2\le\left\|p_0 a\right\|_2/c.
$$

 Also $Y_0/(z p_0)$ is holomorphic. To see this, on any compact subdisk in $w$ choose $r<1$ sufficiently near one that all roots of $z p_0$ lie strictly inside $|z|=r$. On this circle $p\to z p_0$ uniformly, and the columns in [(9.3.24)](#equation-two-fixed-inner-functions-from-the-branch-to-the-weight) converge locally uniformly along the weakly convergent subsequence by the Hardy point bounds. The Cauchy integral of the quotient on that circle thus gives the desired extension, as in [§9.3(v)](#subsection-two-fixed-inner-functions-connecting-the-roots-to-one-boundary-point).

Consequently $G=Y_0/(z p_0 a)\in H^m$. Indeed the denominator is bounded away from zero on $|z|\ge3/4,\ |w|\le1$, which controls all the necessary Hardy integral means. Then $FG=1$ and

$$
\left\|p_0 a G\right\|_2\le\left\|p_0 a\right\|_2/c.
$$

 By [(9.3.6)](#equation-two-fixed-inner-functions-all-zeros-in-one-small-disk) and [(9.3.5)](#equation-two-fixed-inner-functions-recovering-the-uniform-norm) this proves ${\mathfrak M}(F)\le 1/c$.

<a id="subsection-two-fixed-inner-functions-exact-costs-on-the-two-spaces"></a>

### (xviii) Exact costs on the two spaces

A bounded analytic column $G$ with $FG=1$ gives a right inverse of the first row by multiplying by $(0,G\circ\Phi)$. Both ${\mathcal I}$ and $hH$ are invariant under every bounded analytic multiplier, so multiplication on their quotient is multiplicative and contractive also for columns. Thus $T_{G\circ\Phi}$ is a right inverse of the second row. Either inverse has norm at most ${\left\|G\right\|_{\infty}}$. Together with [§9.3(xvi)](#subsection-two-fixed-inner-functions-discarding-any-finite-dimensional-error) this proves [(9.3.1)](#equation-two-fixed-inner-functions) with ${\mathcal I}={\overline{hH+DH}}$. In fact both essential minimum moduli agree with their unrestricted minimum moduli.

**What is needed from the product.** Put $s_*=\sum s_j=1/2$. There is a bounded analytic function $D^{\natural}$ with boundary values

<a id="equation-two-fixed-inner-functions-exact-costs-on-the-two-spaces"></a>

$$
D^{\natural}=H_{s_*}(zw)\bar D.
\tag{9.3.25}
$$

 Indeed form the reflected finite products using [(9.3.12)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically-2) and [(9.3.14)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction-2). They are bounded analytic and have uniform bound at most two by [(9.3.16)](#equation-two-fixed-inner-functions-choosing-the-parameters-recursively) on the torus. Their boundary values converge in $L^2$ to [(9.3.25)](#equation-two-fixed-inner-functions-exact-costs-on-the-two-spaces) by the $H$ convergence of the original products and bounded convergence of the singular factors on the torus. Thus [(9.3.25)](#equation-two-fixed-inner-functions-exact-costs-on-the-two-spaces) holds.

The last steps replace $D$ by a smoother function $B$ generating the same closed principal submodule. They also make the corresponding reflection with $H_1$ smooth. We give details because the smallness of the final perturbation uses boundary regularity near the whole set $zw=1$.

<a id="subsection-two-fixed-inner-functions-keeping-the-same-submodule"></a>

### (xix) Keeping the same submodule

Take positive numbers $\lambda_n=c/(n\log^2(n+1))$, $n\ge1$, with the constant chosen so $\sum\lambda_n=1/2$. Put

$$
W_*(t)=\prod_{n\ge1} L(\lambda_n x(t)).
$$

 This product converges locally uniformly for $t\ne1$ by summability and the Taylor expansion at zero. It is bounded by one in the disk. Reflection of the probability on $[0,\lambda_n]$ about its midpoint gives

<a id="equation-two-fixed-inner-functions-keeping-the-same-submodule"></a>

$$
H_{1/2}{\overline{W_*}}=W_*\quad\text{on }{\mathbb T}
                                  \text{ almost everywhere}.
\tag{9.3.26}
$$

We verify that $W_*$ is cyclic in the disk Hardy space. Each factor is cyclic by

$$
\lambda_n(1+t)L(\lambda_n x(t))
                          =(1-t)(1-H_{\lambda_n}(t)).
$$

 Both factors on the right are cyclic since for a nonconstant inner $v=t$ or $H_{\lambda_n}$, $(1-v)/(1-r v)\to1$ in disk Hardy norm by bounded convergence. Products of bounded cyclic functions are cyclic by approximating first the last factor and then one. Every tail of $W_*$ therefore lies in the closed submodule generated by $W_*$, by cyclicity of the omitted finite product. The tails converge to one in Hardy norm by bounded convergence. This proves cyclicity.

Substitution of $zw$ preserves the disk Hardy norm, so $W_*(zw)H$ is dense in $H$. Now put

$$
B=W_*(zw)D,\qquad U=W_*(zw)D^{\natural} .
$$

 Then $U=h\bar B$ and $B=h\bar U$ on the torus by [(9.3.25)](#equation-two-fixed-inner-functions-exact-costs-on-the-two-spaces)–[(9.3.26)](#equation-two-fixed-inner-functions-keeping-the-same-submodule), and ${\overline{BH}}={\overline{DH}}$. $\square$

<a id="subsection-two-fixed-inner-functions-bounds-for-the-two-products"></a>

### (xx) Bounds for the two products

Write $t=zw,\ x=x(t)$, $a_x=\max(0,-{\operatorname{Re}} x)$. We first work in $|z|,|w|<2,\ |t|>1/2,\ t\ne1$. The two products $D,D^{\natural}$ continue holomorphically there with

<a id="equation-two-fixed-inner-functions-bounds-for-the-two-products"></a>

$$
|D|+|D^{\natural}|\le C\mathrm e^{s_* a_x}.
\tag{9.3.27}
$$

 For $D$, each main term in [(9.3.14)](#equation-two-fixed-inner-functions-a-factor-with-a-prescribed-restriction-2) is a probability transform on $[0,s_j]$, bounded by $\mathrm e^{s_j a_x}$. The perturbation is bounded by $\delta_j\mathrm e^{s_j a_x}$ by [(9.3.17)](#equation-two-fixed-inner-functions-choosing-the-parameters-recursively-2). The reflected product uses the same argument for the main term. For the other term [(9.3.12)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically-2) introduces division by $t^d$, where the degree $d=d_j$ may grow. On this region $1/|t|^{d_j}\le2^{d_j}$, which is the reason for the extra factor in [(9.3.17)](#equation-two-fixed-inner-functions-choosing-the-parameters-recursively-2). Thus the same estimates apply. The products converge uniformly on compact sets by $\sum(s_j+\delta_j)<\infty$, since a probability transform differs from one by at most $s_j |x|\exp(s_j|x|)$.

On $|t|\le1/2$, the reflected one-variable factor $V$ in [(9.3.11)](#equation-two-fixed-inner-functions-making-a-polynomial-reflect-analytically) has norm at most $K'_j$ by inner division. On $1/2<|t|<1$ the preceding argument already applies. Hence there is continuation across every boundary point off $t=1$, including points with $t=0$. The estimate [(9.3.27)](#equation-two-fixed-inner-functions-bounds-for-the-two-products) concerns the neighborhood of $t=1$.

<a id="subsection-two-fixed-inner-functions-controlling-all-derivatives"></a>

### (xxi) Controlling all derivatives

For every $0<\alpha<1$,

<a id="equation-two-fixed-inner-functions-controlling-all-derivatives"></a>

$$
|W_*(t)|\le C_\alpha
                  \exp\big(\tfrac12 a_x-c_\alpha |x|^\alpha\big).
\tag{9.3.28}
$$

 Indeed $|L(\lambda x)|\le\mathrm e^{\lambda a_x} \min(1,2/(\lambda |x|))$. For large $|x|$ at least $c_\alpha |x|^\alpha$ indices have $\lambda_n |x|\ge4$ since $\lambda_n\ge c'_\alpha n^{-1/\alpha}$. Use the second bound for those indices.

For any point of the closed bidisk with $0<r=|1-zw|$ small, use a complex polydisk of radius $\kappa r^{2-\alpha}$ around that point. There $|x|\gtrsim r^{-1}$ and $a_x\le C\kappa r^{-\alpha}$ by the derivative of $x(t)$ and nonnegative real part at the center. Choosing $\kappa>0$ sufficiently small, [(9.3.27)](#equation-two-fixed-inner-functions-bounds-for-the-two-products)–[(9.3.28)](#equation-two-fixed-inner-functions-controlling-all-derivatives) give on the polydisk

<a id="equation-two-fixed-inner-functions-controlling-all-derivatives-2"></a>

$$
|U|+|B|+|hU|\le C\exp(-c r^{-\alpha}).
\tag{9.3.29}
$$

 By Cauchy estimates every derivative tends to zero at $zw=1$.

For small real $\epsilon>0$ define $b$ by [(9.3.4)](#equation-two-fixed-inner-functions-why-the-singularity-matters). Since $B=h\bar U$ on the torus, $b$ is inner and the denominator is an analytic unit. The numerator shows ${\overline{hH+bH}}={\overline{hH+BH}}$. The formula

$$
b-h=\epsilon(B-hU)/(1+\epsilon U)
$$

 gives [(9.3.29)](#equation-two-fixed-inner-functions-controlling-all-derivatives-2) also for $(b-h)/\epsilon$, uniformly for small $\epsilon$. On the rest of the closed bidisk use compactness and continuation, reducing the neighborhood if necessary. This gives all the asserted smallness in smooth norms.

<a id="subsection-two-fixed-inner-functions-why-the-square-root-is-the-endpoint"></a>

### (xxii) Why the square root is the endpoint

For $f=U,B,b-h$, estimates [(9.3.29)](#equation-two-fixed-inner-functions-controlling-all-derivatives-2) and Cauchy's formula give, for an angular derivative of order $n\ge1$ in either coordinate on the torus,

$$
{\left\|\partial_\theta^n f\right\|_{\infty}}
   \le C^{n+1} n!\left(1+\sup_{0<r<1}
                  r^{-(2-\alpha)n}\mathrm e^{-c r^{-\alpha}}\right)
   \le C_1^{n+1} n^{2n/\alpha}.
$$

 Indeed the complex angular variable can vary by a fixed small multiple of the polydisk radius, and the last supremum is estimated by maximizing in $r^{-\alpha}$. Integrate by parts at the larger index $N=\max(k,l)$, choosing $n=\lfloor c_1 N^{\alpha/2}\rfloor$ with $c_1$ small. This proves [(9.3.3)](#equation-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel-2).

Conversely a coefficient bound $C\mathrm e^{-c\sqrt{k+l}}$ gives angular derivative bounds $C_2^{n+1}(n!)^2$ by summation, or by grouping $k+l$ between successive squares. Fix $w$ on the unit circle. If $f$ is flat at $zw=1$, Taylor's estimate along $z=\bar w\mathrm e^{i\theta}$ gives

$$
|f(z,w)|\le C_2^{n+1} n! |\theta|^n
                \le C_3\exp(-c_3/|\theta|)
$$

 for small $\theta$, by choosing $n$ of order $1/|\theta|$ with a small constant. This violates integrability of the boundary logarithm of a nonzero bounded holomorphic disk function, which follows from Jensen's formula and Fatou's lemma. Thus $f(\cdot,w)=0$ for all such $w$, proving the endpoint assertion.

<a id="subsection-two-fixed-inner-functions-one-quadratic-form"></a>

### (xxiii) One quadratic form

Since $h\bar U=B$,

$$
h H_{\bar U}q=Bq-hP_H(\bar Uq)=P_{{\mathcal Q}}Bq .
$$

 Here the second summand removes the orthogonal projection of $Bq$ on $hH$. This proves that multiplication by $h$ identifies ${\mathcal R}$ unitarily with ${\mathcal Q}$. Also $H_{\bar U}(gq)=(1-P_H)gH_{\bar U}q$ for $g\in{H^\infty({\mathbb D^2})}$. Thus it gives the stated intertwining, and [(9.3.2)](#equation-two-fixed-inner-functions-one-smooth-symbol-for-a-hankel) follows by orthogonality. This completes the proof of the two forms of the theorem. $\square$

Define $N(q)={\left\|H_{\bar U}q\right\|}$. For a fixed $F$, put $f=F\circ\Phi$. An entirely scalar formulation of [(9.3.1)](#equation-two-fixed-inner-functions) asks for the least constant $K$ such that for all polynomials $q$,

<a id="equation-two-fixed-inner-functions-one-quadratic-form"></a>

$$
\inf_{Y_n}\limsup_n\left(\sum_i N(Y_{n,i})^2\right)^{1/2}
                  \le K N(q),\qquad N(fY_n-q)\to0 .
\tag{9.3.30}
$$

 Here the infimum is over polynomial columns satisfying the limit condition. That least constant is ${\mathfrak M}(F)$. Indeed bounded approximating solutions have weak cluster points in the completed space, giving exact solutions there. Conversely approximate exact solutions in the completion by polynomials, using bounded multiplier action. Polynomial targets are dense, so the same least constant applies on the completion by the same weak limit argument. This is the ordinary minimum modulus formula of [§9.3(xviii)](#subsection-two-fixed-inner-functions-exact-costs-on-the-two-spaces) on ${\mathcal Q}$.

Uniform control of [(9.3.30)](#equation-two-fixed-inner-functions-one-quadratic-form) for $\delta\le|F|\le1$ would settle the full problem. The construction fixes both the symbol and the rescaling, but it leaves this uniform division estimate open.

<a id="section-disjoint-analytic-graphs"></a>

## 9.4. Disjoint analytic graphs

The graphs can be disjoint even above the closed disk and have high order of contact with constant graphs as the parameter tends to zero. In this model the row itself is unchanged. A maximum over finite graph collections at each scale recovers the cost in the limit.

Write $H={H^2(\mathbb D^2)}$. For a closed invariant subspace ${\mathcal I}\subset H$ and a bounded holomorphic row $F$ of length $m$, define

$$
{K_{{\mathcal I}}}(F)=\sup_{0\ne u\in{\mathcal I}}
             \ \inf_{\substack{FY=u\\Y\in\mathcal I^m}}
                           \frac{\left\|Y\right\|_2}{\left\|u\right\|_2}.
$$

 Write ${\mathfrak M}(F)$ for the least uniform Euclidean norm of a holomorphic solution of $FG=1$, allowing infinity in both definitions.

<a id="theorem-disjoint-analytic-graphs"></a>

#### Theorem 9.4.1.

 There is one explicit holomorphic function $g$ near zero with the following property. Use the graphs

$$
\Gamma_a=\{(z,w): z=a/(1-g(a)w),\quad w\in{\mathbb D}\}.
$$

 They are pairwise disjoint even over the closed disk for all sufficiently small distinct $a$. For a finite parameter set $S$, let $\mathcal I_S$ consist of the functions vanishing on these graphs. For the finite collections ${\mathcal S_n}$ below,

<a id="equation-disjoint-analytic-graphs"></a>

$$
\boxed{\displaystyle
        {\mathfrak M}(F)=\lim_{n\to\infty}\ \max_{S\in{\mathcal S_n}} K_{\mathcal I_S}(F).}
\tag{9.4.1}
$$

 This holds for each $F$ itself, simultaneously for all finite lengths. The parameters in a test all have the same modulus $r_n\to0$. One may prescribe arbitrarily high finite order of contact of $a/(1-g(a)w)$ with $a$ at zero.

Only a choice between two halves of consecutive blocks of a circular grid is used. The choice is fixed outside a shrinking arc. Any prescribed divergent block half-length up to $\sqrt n$ suffices. [§9.4(xi)](#subsection-disjoint-analytic-graphs-how-much-freedom-is-still-needed) gives a bound with a remaining dependence on the number of changes.

<a id="subsection-disjoint-analytic-graphs-the-graphs-and-their-ideals"></a>

### (i) The graphs and their ideals

Take $\rho=1/8$, fix any positive integer $p$, and use

$$
g(a)=\frac18\left(\frac a\rho\right)^p
                   \exp\left(-\frac{\rho+a}{\rho-a}\right)
                               \quad(|a|<\rho).
$$

 Then $|g|\le1/8$ and $g(a)=O(a^p)$. Put $\varphi_a(w)=a/(1-g(a)w)$. As $a\to0$, $\partial_a\varphi_a(w)\to1$ uniformly on $|w|\le1$. Choose a fixed $r_0\in(0,\rho/4)$ so that the deviation is at most $1/2$ on $|a|\le r_0$. Integration on the segment joining two parameters gives

<a id="equation-disjoint-analytic-graphs-the-graphs-and-their-ideals"></a>

$$
\tfrac12 |a-a'|\le|\varphi_a(w)-\varphi_{a'}(w)|
                     \le\tfrac32|a-a'|.
\tag{9.4.2}
$$

 Also $\varphi_a(w)=a+O(|a|^{p+1})$, uniformly up to the circle.

For a finite set of such parameters put

$$
P_S(z,w)=\prod_{a\in S}\big(z-a-g(a)zw\big).
$$

 We have the exact equality

<a id="equation-disjoint-analytic-graphs-the-graphs-and-their-ideals-2"></a>

$$
\mathcal I_S=P_S H .
\tag{9.4.3}
$$

 Indeed vanishing on each graph implies holomorphic divisibility by $z-\varphi_a(w)$ by subtraction at $\varphi_a(w)$. The other graphs are disjoint, and $1-g(a)w$ is a unit. On $1/2\le|z|\le1,\ |w|\le1$ the product has a positive lower bound for fixed $S$. The integral means there bound the Hardy norm of the quotient. Conversely multiples vanish, and vanishing is a closed condition by point evaluations.

In particular one can impose the conditions using distinct points in every vertical fiber. No coincident points or derivatives are used in [(9.4.3)](#equation-disjoint-analytic-graphs-the-graphs-and-their-ideals-2).

<a id="subsection-disjoint-analytic-graphs-a-choice-in-a-shrinking-arc"></a>

### (ii) A choice in a shrinking arc

Take even $n\to\infty$. Choose integers $1\le b=b_n\le\sqrt n$ with $b_n\to\infty$ as slowly as desired. Set

$$
s=\frac1{\log(3+b)},\qquad r=r_n=r_0 s,\qquad
           \theta_j=2\pi j/n\quad(0\le j<n).
$$

 Use the $2bn$ points of the grid

$$
a_{j,h}= r \exp\left(i\theta_j+
                          \frac{\pi i h}{bn}\right),
                         \qquad 0\le h<2b .
$$

 Block $j$ contains its first half $0\le h<b$ and its second half $b\le h<2b$.

**Default set.** Take the first half in every even block and the second half in every odd block. This set is denoted by $S^0$. Every test in ${\mathcal S_n}$ takes exactly one half in each block.

**Allowed changes.** Only in blocks with $0\le\theta_j\le s$ may the selected half be switched. There is the further limit

<a id="equation-disjoint-analytic-graphs-a-choice-in-a-shrinking-arc"></a>

$$
J\le n/\sqrt b
\tag{9.4.4}
$$

 on the number $J$ of switched blocks. Thus all parameter sets have $bn$ elements and they agree with $S^0$ except on a fraction tending to zero. Switched parameters move by just $\pi/n$ in angle if paired with their original partners.

The proof of [(9.4.1)](#equation-disjoint-analytic-graphs) has two parts. First we show that these binary choices approximate arbitrary analytic polynomials in the two variables $\bar z,w$, with zero constant term, as logarithms of products on the torus. We then transfer this density to the division norms in [(9.4.1)](#equation-disjoint-analytic-graphs). The proof of density also works if the logarithms are required to converge with any fixed finite number of derivatives.

<a id="subsection-disjoint-analytic-graphs-all-the-taylor-coefficients-together"></a>

### (iii) All the Taylor coefficients together

Use $x=\bar z,\ y=w$ on the torus. For $R=2$ let $\mathcal A_R$ be the bidisk algebra on $|x|,|y|\le R$ with the uniform norm, and let $\mathcal A_R^0$ denote its subspace vanishing at the origin. Set

$$
V(a)=\log(1-a x-g(a)y)
                     =\sum_{k\ge1} v_k a^k\quad(|a|<\rho) .
$$

 The series of the logarithm at 1 fixes the branch. This is a holomorphic function with values in $\mathcal A_R^0$.

<a id="lemma-all-the-taylor-coefficients-together"></a>

#### Lemma 9.4.2.

 The complex linear span of $v_k,\ k\ge1$, is dense in $\mathcal A_R^0$.

**Proof.** Let a bounded complex linear functional $\Lambda$ on $\mathcal A_R^0$ annihilate every $v_k$. Then

$$
U(a,c)=\Lambda\big(\log(1-a x-c y)\big)
$$

 is holomorphic on $|a|+|c|<1/2$, and $U(a,g(a))=0$ for $|a|<\rho$. Every $c$ with $0<|c|<1/8$ is a cluster value of $g$ at $\rho$. Indeed choose $t$ with ${\operatorname{Re}} t>0,\ \exp(-t)=8c$. Use

$$
t_j=t+2\pi i j,\qquad a_j=\rho(t_j-1)/(t_j+1).
$$

 Then $a_j\to\rho$ within the disk and $g(a_j)\to c$. Thus $U(\rho,c)=0$ for the whole small disk. In a bidisk about $(\rho,0)$ we may divide $U$ by $a-\rho$. The quotient vanishes on the same graph where it is defined, so the same cluster argument applies again.

<a id="subsection-disjoint-analytic-graphs-from-a-local-identity-to-density"></a>

### (iv) From a local identity to density

To make the iteration precise, use a fixed product $\{|a-\rho|<\epsilon,\ |c|<1/6\}$ inside the domain of $U$. When $U(\rho,c)=0$ for $|c|<1/8$, it vanishes on that entire vertical slice by holomorphy. The quotient by $a-\rho$ is holomorphic on the same product. On points $(a,g(a))$ with $|a|<\rho,\ |a-\rho|<\epsilon$ it vanishes. Repeating shows that every $a$-derivative of $U$ vanishes along the slice. Hence $U$ vanishes in the product and then on $|a|+|c|<1/2$.

For $i+j>0$ the coefficient of $a^i c^j$ at the origin is

$$
-\frac1{i+j}\binom{i+j}{i}
                             \Lambda(x^i y^j).
$$

 All these values are zero. Polynomial density and Hahn–Banach prove the lemma. $\square$

**Why a small neighborhood suffices.** The coefficients $v_k$ come entirely from the germ at zero, where the graphs are uniformly close to the vertical disks $z=a$. The larger parameter domain is used only for the uniqueness argument. No graphs near the singularity at $a=\rho$ are used in the tests.

We now have arbitrary complex linear combinations of Taylor coefficients. A product over a set $S$ permits only sums of the actual values $V(a)$, each with coefficient one. The block rule must produce both signs and both real dimensions of every desired coefficient.

<a id="subsection-disjoint-analytic-graphs-one-short-arc-gives-both-phases"></a>

### (v) One short arc gives both phases

Write ${L_r}(t)=V(r e^{it})$ with $r=r_0 s$ from [§9.4(ii)](#subsection-disjoint-analytic-graphs-a-choice-in-a-shrinking-arc). For each fixed nonnegative integer $j$ we have

$$
L_r^{(j)}(0)=\sum_{k\ge1}(ik)^j r^k v_k .
$$

 All fixed derivatives are bounded uniformly in $t,r$ in $\mathcal A_R^0$ by Cauchy's estimates in the parameter.

Fix a target $T=\sum_{k=1}^D c_k v_k$ with arbitrary $c_k\in{\mathbb C}$. Interpolate a polynomial $Q_r$ of degree at most $2D$ on the $2D+1$ points $0,\pm i,\dots,\pm iD$ by

$$
Q_r(0)=0,\qquad Q_r(ik)=c_k r^{-k},\quad
     Q_r(-ik)=\overline{c_k} r^{-k}\qquad (1\le k\le D).
$$

 Uniqueness gives real coefficients $d_j$ in $Q_r(u)=\sum_{j=1}^{2D}d_j u^j$, with $|d_j|\le C_T r^{-D}$ since the nodes are fixed. Now

<a id="equation-disjoint-analytic-graphs-one-short-arc-gives-both-phases"></a>

$$
\left\|\sum_{j=1}^{2D}d_j L_r^{(j)}(0)-T\right\|_{\mathcal A_R}
              \le C_T r^{-D}\sum_{k>D}k^{2D} r^k\left\|v_k\right\|_{\mathcal A_R}
              \le C'_T r .
\tag{9.4.5}
$$

 The last inequality uses geometric bounds for the coefficients on a parameter circle larger than $r_0$.

Thus a linear combination of positive-order derivatives with real coefficients suffices. The coefficients may grow as a fixed power of $1/s$. This growth can be accommodated even when $b_n$ tends to infinity very slowly.

<a id="subsection-disjoint-analytic-graphs-how-much-one-change-contributes"></a>

### (vi) How much one change contributes

Set $t=s^{D+2}/(8D)$. For $1\le j\le2D$ use the forward differences

$$
L_r^{(j)}(0)= t^{1-j}
      \sum_{\ell=0}^{j-1}(-1)^{j-1-\ell}
                      \binom{j-1}{\ell}L_r'(\ell t)+O_D(t).
$$

 This follows by integrating $L_r^{(j)}$ over a cube of side $t$, then using the next derivative bound. Together with [(9.4.5)](#equation-disjoint-analytic-graphs-one-short-arc-gives-both-phases), it gives real $\lambda_\ell$ with

<a id="equation-disjoint-analytic-graphs-how-much-one-change-contributes"></a>

$$
\left\|T-\sum_{\ell=0}^{2D-1}\lambda_\ell L_r'(\ell t)\right\|
       \to0,\qquad |\lambda_\ell|\le C_T s^{-A_D}
\tag{9.4.6}
$$

 for some finite $A_D$. The derivative arguments lie in $[0,s/2]$. All function norms here are on the closed bidisk of radius $R$.

For $S$ in the prescribed collection define

$$
U_S=\sum_{a\in S}V(a).
$$

 The default set is invariant under multiplication by $e^{4\pi i/n}$. Thus

<a id="equation-disjoint-analytic-graphs-how-much-one-change-contributes-2"></a>

$$
{\left\|U_{S^0}\right\|}\le bn \sum_{k\ge n/2} r^k{\left\|v_k\right\|}
                                 \longrightarrow 0.
\tag{9.4.7}
$$

 Switching the choice in block $j$ adds

<a id="equation-disjoint-analytic-graphs-how-much-one-change-contributes-3"></a>

$$
\begin{aligned}
   \Delta_j
     &=(-1)^j\sum_{h=0}^{b-1}
       \left[{L_r}\left(\theta_j+\frac{\pi h}{bn}+\frac\pi n\right)
                  -{L_r}\left(\theta_j+\frac{\pi h}{bn}\right)\right]\\
     &=(-1)^j\frac{\pi b}n\,L_r'(\theta_j)+O(b/n^2).
 \end{aligned}
\tag{9.4.8}
$$

 The error follows from the uniform second derivative bound. Different changes add exactly.

<a id="subsection-disjoint-analytic-graphs-approximating-each-real-coefficient"></a>

### (vii) Approximating each real coefficient

For each nonzero $\lambda_\ell$ take the integer nearest to

$$
\frac{n|\lambda_\ell|}{\pi b}
$$

 as the number of blocks to switch. Use successive blocks of the required parity starting at the first $\theta_j\ge\ell t$. Their angles lie within

<a id="equation-disjoint-analytic-graphs-approximating-each-real-coefficient"></a>

$$
C_T(s^{-A_D}/b+1/n)
\tag{9.4.9}
$$

 of $\ell t$. Since $s^{-1}=\log(3+b)$, this is $o(t)$. Eventually the groups are disjoint and inside $[0,s]$. Their total size is at most $C_T(1+n s^{-A_D}/b)$, which is below $n/\sqrt b$ for large $n$. This verifies [(9.4.4)](#equation-disjoint-analytic-graphs-a-choice-in-a-shrinking-arc).

The rounding contributes $O_T(b/n)$ to the error in [(9.4.6)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes). Replacing $L_r'(\ell t)$ by the derivatives at the chosen blocks has error

$$
O_T\big((s^{-A_D}+b/n)(s^{-A_D}/b+1/n)\big)=o(1)
$$

 by [(9.4.9)](#equation-disjoint-analytic-graphs-approximating-each-real-coefficient). The remainders in [(9.4.8)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes-3) sum to $O(b/n)$. Combining [(9.4.6)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes)–[(9.4.8)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes-3) gives $U_S\to T$.

<a id="lemma-approximating-each-real-coefficient"></a>

#### Lemma 9.4.3.

 For every $U\in\mathcal A_R^0$,

<a id="equation-disjoint-analytic-graphs-approximating-each-real-coefficient-2"></a>

$$
\lim_{n\to\infty}\min_{S\in{\mathcal S_n}}\left\|U_S-U\right\|_{\mathcal A_R}=0.
\tag{9.4.10}
$$

 Indeed approximate $U$ first by a finite combination as in [Lemma 9.4.2](#lemma-all-the-taylor-coefficients-together), then use the preceding construction for all sufficiently large even $n$. $\square$

Convergence on the radius $R=2$ bidisk implies convergence of every fixed finite number of derivatives on the unit torus. The membership rule has no dependence on $U$ or on the row $F$.

<a id="subsection-disjoint-analytic-graphs-a-weighted-hardy-norm"></a>

### (viii) A weighted Hardy norm

For a continuous positive weight $W$ on ${\mathbb T^2}$, use $K_W(F)$ for the same division cost as in [§9.4](#section-disjoint-analytic-graphs), on $H$ with norm $\left\|u\right\|_W^2=\int_{{\mathbb T^2}}|u|^2W$ in normalized Haar measure. By [(9.4.3)](#equation-disjoint-analytic-graphs-the-graphs-and-their-ideals-2), multiplication by $P_S$ gives

<a id="equation-disjoint-analytic-graphs-a-weighted-hardy-norm"></a>

$$
K_{\mathcal I_S}(F)=K_{|P_S|^2}(F),\qquad
             |P_S(z,w)|^2=\exp\big(2{\operatorname{Re}} U_S(\bar z,w)\big)
                             \quad (|z|=|w|=1).
\tag{9.4.11}
$$

 The factorization uses $z-a-g(a)zw=z(1-a\bar z-g(a)w)$ on the torus. Multiplication by an analytic unit and its inverse on $H$ also gives

$$
K_{|u|^2W}(F)=K_W(F)
                     \quad(u,1/u\in{H^\infty({\mathbb D^2})}).
$$

 If $e^{-\epsilon}W\le W'\le e^\epsilon W$, the costs differ by factors of at most $e^\epsilon$ by direct norm comparison. These statements also hold for infinite costs.

Any $\log W$ is uniformly approximated by a real trigonometric polynomial. Split its terms as

$$
2{\operatorname{Re}}\big(A(z,w)+U(\bar z,w)\big),
$$

 where $A,U$ are analytic polynomials and $U(0,0)=0$. Terms with the same weak sign go into $A$, after reflection if necessary. Use [(9.4.10)](#equation-disjoint-analytic-graphs-approximating-each-real-coefficient-2) for $U$ and the unit $e^A$. It follows that

<a id="equation-disjoint-analytic-graphs-a-weighted-hardy-norm-2"></a>

$$
\liminf_n\ \max_{S\in{\mathcal S_n}} K_{\mathcal I_S}(F)\ge K_W(F)
\tag{9.4.12}
$$

 for every $W$. In passing from a weight to an analytic unit times that weight, it is important here that $K_W$ allows all analytic right sides.

<a id="subsection-disjoint-analytic-graphs-one-solution-for-all-weights"></a>

### (ix) One solution for all weights

We recall the identity

<a id="equation-disjoint-analytic-graphs-one-solution-for-all-weights"></a>

$$
{\mathfrak M}(F)=\sup_{W>0} K_W(F)
\tag{9.4.13}
$$

 using positive continuous weights. A uniform solution acts by multiplication on each weighted space. In the other direction let $M<\infty$ majorize the right side. For each probability weight there exists $G\in H^m$ solving $FG=1$ with weighted norm at most $M$, by Hilbert space minimization.

For each finite list of probability weights including Haar measure, take the vectors of squared costs of all such solutions of $FG=1$ in $H^m$, allowing arbitrary norms, and their coordinatewise majorants. This is a convex closed set in a finite-dimensional real space. Closedness follows from weak compactness in the Haar ball for bounded costs, and weak lower semicontinuity. If the vector with all entries $M^2$ were outside this set, strict separation would give a nonnegative linear combination, after normalization a single probability weight contradicting its bound.

Hence a single $G$ works on every finite list. Weak compactness in the Haar ball gives one solution for all lists. Its boundary norm is at most $M$ almost everywhere by testing against continuous positive probability densities. Poisson extension gives the same bound inside. This proves [(9.4.13)](#equation-disjoint-analytic-graphs-one-solution-for-all-weights).

Every bounded analytic inverse acts by multiplication on $\mathcal I_S$, giving $K_{\mathcal I_S}(F)\le{\mathfrak M}(F)$. Now [(9.4.12)](#equation-disjoint-analytic-graphs-a-weighted-hardy-norm-2) and [(9.4.13)](#equation-disjoint-analytic-graphs-one-solution-for-all-weights) give [(9.4.1)](#equation-disjoint-analytic-graphs), including the case when the maximum tends to infinity. $\square$

The right side of [(9.4.1)](#equation-disjoint-analytic-graphs) can also be replaced by a limsup along one sequence $S_n$ independent of $F$. Choose the $U_{S_n}$ to approximate a dense sequence of polynomials, revisiting each polynomial with errors tending to zero. This is possible by [(9.4.10)](#equation-disjoint-analytic-graphs-approximating-each-real-coefficient-2), with arbitrary default choices in the gaps.

<a id="subsection-disjoint-analytic-graphs-keeping-the-singular-generator-fixed"></a>

### (x) Keeping the singular generator fixed

Use $h(z,w)=\exp(-(1+zw)/(1-zw))$. There is a fixed holomorphic self-map $\Phi$ of ${\mathbb D^2}$ with

<a id="equation-disjoint-analytic-graphs-keeping-the-singular-generator-fixed"></a>

$$
{\mathfrak M}(F)={\mathfrak M}\big((h,F\circ\Phi)\big)
              =\lim_n\max_{S\in{\mathcal S_n}} K_{\mathcal I_S}
                              \big((h,F\circ\Phi)\big).
\tag{9.4.14}
$$

 Here is the rescaling argument for completeness. Put $t_j=2^{-j^2}$ for $j\ge0$, $r_j'=(1-t_j)/(1+t_j)$, and $A_j(z,w)=((z+r_j')/(1+r_j'z),(w+r_j')/(1+r_j'w))$. Write $l=(1-zw)/(1+zw)$, $c_j=\sqrt{t_jt_{j+1}}$, and set

$$
L_j=\frac l{l+c_j}-\frac l{l+c_{j-1}},\qquad
                     \Phi=\sum_{j\ge1} L_j^2 A_j^{-1} .
$$

 For $a=c_j<b=c_{j-1}$, ${\operatorname{Re}}(1/L_j)={\operatorname{Re}}(l+a+b+ab/l)/(b-a)>1$. Thus $\sum |L_j|^2\le\sum{\operatorname{Re}} L_j\le1$ by telescoping, with locally uniform tail control by the same calculation. This gives a self-map into the open bidisk.

Direct substitution gives $l\circ A_j/t_j\to 2(1-zw)/((1+z)(1+w))$, a function with positive real part. It follows that $L_j\circ A_j\to1$, since $c_j/t_j\to0$ and $c_{j-1}/t_j\to\infty$. Thus $\Phi\circ A_j\to{\mathrm{id}}$ and $h\circ A_j\to0$ locally uniformly. Composing a bounded inverse of the augmented row with $A_j$ and taking a normal limit gives an inverse of $F$ with no larger norm. The opposite inequality follows by composition with $\Phi$. Apply [(9.4.1)](#equation-disjoint-analytic-graphs) to obtain [(9.4.14)](#equation-disjoint-analytic-graphs-keeping-the-singular-generator-fixed).

<a id="subsection-disjoint-analytic-graphs-how-much-freedom-is-still-needed"></a>

### (xi) How much freedom is still needed?

For $W_S=|P_S|^2$ and $0<\delta\le |F|\le1$ the estimate in [Theorem 15.2.1](fourier-support-and-analytic-square-functions.md#theorem-a-hilbertschmidt-identity-for-the-mixed-energy)–[Theorem 15.2.2](fourier-support-and-analytic-square-functions.md#theorem-division-on-a-weighted-hardy-space), uses the energy

$$
E(W_S)=\sum_{k,l\ge1}kl\,|{\widehat{\log W_S}}(k,-l)|^2.
$$

 In [(9.4.11)](#equation-disjoint-analytic-graphs-a-weighted-hardy-norm) write $[x^ky^l]U_S$ for Taylor coefficients. For $k,l\ge1$ their moduli are precisely the absolute Fourier coefficients in this sum. They are bounded by $2^{-k-l}\left\|U_S\right\|_{\mathcal A_2}$. In fact we can subtract the terms on the axes. With

$$
U^\circ=U(x,y)-U(x,0)-U(0,y)+U(0,0)
$$

 we have ${\left\|V(a)^\circ\right\|}=O(|a|^{p+1})$, by the series of the logarithm, since each surviving term has a factor $a g(a)$. Its angular derivative satisfies the same bound, by the Taylor series. Equations [(9.4.7)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes-2)–[(9.4.8)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes-3) now imply

$$
\sqrt{E(W_S)}\le C\left\|U_S^\circ\right\|_{\mathcal A_2}
                  \le C_p\big(1+r^{p+1} b J/n\big).
$$

 Consequently, with constants depending on $p,m,\delta$ and $0<\alpha<1$,

<a id="equation-disjoint-analytic-graphs-how-much-freedom-is-still-needed"></a>

$$
\boxed{\displaystyle
     K_{\mathcal I_S}(F)\le C
            \big(1+\log(1+r^{p+1}bJ/n)\big)^\alpha .}
\tag{9.4.15}
$$

 This is uniform when $r^{p+1}bJ/n$ stays bounded. But $J\le n/\sqrt b$ still permits this parameter to grow. For the default set, [(9.4.7)](#equation-disjoint-analytic-graphs-how-much-one-change-contributes-2) already shows directly that its cost tends to $K_H(F)$. Replacing $S$ by all its complementary halves negates $U_S$ up to a term tending to zero by the same rotational symmetry.

<a id="subsection-disjoint-analytic-graphs-the-norm-on-the-union-of-graphs"></a>

### (xii) The norm on the union of graphs

Let $\mathcal U_S$ consist of tuples of functions on the disk, one per graph, obtained by restricting $H$, with the least $H$-norm of an extension. Its kernel, with $a,b\in S$, is

<a id="equation-disjoint-analytic-graphs-the-norm-on-the-union-of"></a>

$$
\mathcal K_{ab}(w,t)=
      \frac1{(1-w\bar t)(1-\varphi_a(w)\overline{\varphi_b(t)})}.
\tag{9.4.16}
$$

 Indeed it is the restriction of the bidisk Hardy kernel. The space is isometric to $H/\mathcal I_S$. As a set it consists of all tuples in $H^2(\mathbb D_w)^{\,|S|}$. Restriction is bounded on each graph by Cauchy–Schwarz in the $z$-coefficients since the graphs lie in $|z|<1/2$. For surjectivity, extend by Lagrange interpolation in $z$ at the points $\varphi_a(w)$. All denominators are bounded away from zero for fixed $S$ by [(9.4.2)](#equation-disjoint-analytic-graphs-the-graphs-and-their-ideals). The comparison constants here may depend on $S$.

For $m=2$ the following single inequality, uniformly over the tests, would suffice:

<a id="equation-disjoint-analytic-graphs-the-norm-on-the-union-of-2"></a>

$$
\left\|u\right\|_{\mathcal U_S}\le C_\delta\left(
          \left\|f_1 u\right\|_{\mathcal U_S}^2+\left\|f_2 u\right\|_{\mathcal U_S}^2
                                       \right)^{1/2}.
\tag{9.4.17}
$$

 Here $f_i$ acts by its restriction on each graph. The analogous statement for arbitrary lengths uses one exterior power, as explained in [§9.4(xiii)](#subsection-disjoint-analytic-graphs-why-the-second-differential-is-enough).

A pointwise lower bound already gives [(9.4.17)](#equation-disjoint-analytic-graphs-the-norm-on-the-union-of-2) in the ordinary direct sum of disk Hardy norms. This argument leaves the dependence on $S$ in the norm comparison with [(9.4.16)](#equation-disjoint-analytic-graphs-the-norm-on-the-union-of). The graphs remain disjoint, but the distances between adjacent ones tend to zero.

<a id="subsection-disjoint-analytic-graphs-why-the-second-differential-is-enough"></a>

### (xiii) Why the second differential is enough

Use Euclidean exterior norms. On the quotient let $D_1=F$, $D_2(e_i\wedge e_j)=f_i e_j-f_j e_i$. Let $E_S(F)$ be the least bound for

<a id="equation-disjoint-analytic-graphs-why-the-second-differential-is-enough"></a>

$$
D_1u=0\quad\Longrightarrow\quad
      D_2 v=u,\qquad \left\|v\right\|_{\mathcal U_S}\le E_S(F)\left\|u\right\|_{\mathcal U_S}.
\tag{9.4.18}
$$

 This is a problem on [(9.4.16)](#equation-disjoint-analytic-graphs-the-norm-on-the-union-of) with vector-valued entries. For $0<\delta\le |F|\le1$,

<a id="equation-disjoint-analytic-graphs-why-the-second-differential-is-enough-2"></a>

$$
E_S(F)\le{\mathfrak M}(F),\qquad
          K_{\mathcal I_S}(F)\le K_H(F)(1+E_S(F)).
\tag{9.4.19}
$$

 Indeed a bounded inverse $G$ sends $u$ to $G\wedge u$ with the required identity and cost, by using a least norm lift into $H$. Conversely solve $FY=x\in\mathcal I_S$ first in $H$, with cost $K_H(F)$. The restriction $u$ of $Y$ satisfies $D_1u=0$. Choose $v$ by [(9.4.18)](#equation-disjoint-analytic-graphs-why-the-second-differential-is-enough) and let $V$ be its least norm lift. Then $Y-D_2V$ belongs to $\mathcal I_S^m$, still solves the equation, and has the indicated bound since ${\left\|D_2\right\|}\le1$ on the ambient Hardy spaces. For $m=2$ every cycle is $(-f_2 u,f_1 u)$ graphwise with $u$ analytic by local division and in the tuple space by the lower bound. Thus [(9.4.18)](#equation-disjoint-analytic-graphs-why-the-second-differential-is-enough) is exactly [(9.4.17)](#equation-disjoint-analytic-graphs-the-norm-on-the-union-of-2).

The ordinary estimate $K_H(F)\le C_\delta$ follows, for example, from [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses)–[§22.1(x)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families). Hence [(9.4.1)](#equation-disjoint-analytic-graphs), [(9.4.19)](#equation-disjoint-analytic-graphs-why-the-second-differential-is-enough-2) reduce the uniform corona theorem to a uniform estimate in [(9.4.18)](#equation-disjoint-analytic-graphs-why-the-second-differential-is-enough). [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) also allows [(9.4.14)](#equation-disjoint-analytic-graphs-keeping-the-singular-generator-fixed), with the harmless adjustment for row norm $\sqrt 2$. No uniform estimate for [(9.4.18)](#equation-disjoint-analytic-graphs-why-the-second-differential-is-enough) is proved here.

<a id="section-moving-levels-and-stable-reflections"></a>

## 9.5. Moving levels and stable reflections

For the reflection of a polynomial that has no zeros on the closed bidisk, [Proposition 9.5.5](#proposition-uniform-inversion-on-levels-of-stable-reflections-of-bounded-bidegree) controls level inversion at bounded bidegree. The sharper estimate in [Lemma 9.5.6](#lemma-sharp-stable-reflection-costs-assuming-the-non-strict-endpoint) assumes the non-strict slice bound. Fixing a bidegree is different from requiring the polynomial to have exactly those degrees.

<a id="proposition-uniform-division-on-moving-levels"></a>

### Proposition 9.5.1. Uniform division on moving levels

This is a character version of a power test, using the disk corona theorem and scalar disk interpolation. This gives a class of two-variable inner functions substantially larger than the monomials in [Lemma 11.6.3](semigroup-curves-and-concentrated-measures.md#lemma-a-bounded-conditional-inverse-for-every-monomial). No endpoint bound $S_z\le1$ is assumed.

Let $A=A(\mathbb D^2)$ and fix $m,\delta$ for $F\in A^{1\times m},\ \delta\le |F|\le1$ on the closed bidisk. Every uniform bound below is over **all** these parent rows. Write $\beta_c(u)=(c-u)/(1-\bar c u)$ for $|c|<1$. Allow a nonempty family $\mathscr P$ of scalar Schur functions in $A$. Consider the following requirement, separately for each $0<a<1$:

<a id="equation-uniform-division-on-moving-levels"></a>

$$
F G+\beta_c(P)Y=1,\qquad \|G\|_\infty,\|Y\|_\infty\le K_a
       \quad(P\in\mathscr P,\quad a\le |c|<1).
\tag{9.5.1}
$$

 Columns and the last coefficient can be taken in the algebra. For each fixed instance a bounded analytic identity can be dilated and corrected by uniform continuity of the data, with at most a factor two in the budget.

<a id="part-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers"></a>

#### (i) A character test including arbitrary powers

Condition [(9.5.1)](#equation-uniform-division-on-moving-levels) is equivalent to the following test. For any sequences $F_j,P_j$ and **any** integers $n_j\ge1$, every character $\chi$ of $\ell^\infty(A)$ that annihilates the entries of $(F_j)$ satisfies

<a id="equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers"></a>

$$
|\chi((P_j^{n_j}))|\in\{0,1\}.
\tag{9.5.2}
$$

 An equivalent condition is uniform inversion of $P^n-\lambda$ modulo $F$ on every compact annulus of levels in the open punctured disk, for all $n\ge1$. Here inverse modulo $F$ means an identity as in [(9.5.1)](#equation-uniform-division-on-moving-levels) with the displayed function in place of $\beta_c(P)$, bounding **both** coefficients.

First consider [(9.5.1)](#equation-uniform-division-on-moving-levels) **for the family of all powers**

$$
\mathscr P^{\rm pow}
                  =\{P^n:P\in\mathscr P,\ n\ge1\}.
$$

 Then [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers) is equivalent to this strengthened requirement. Indeed if $\chi((P_j^{n_j}))=\lambda$ in the open punctured disk, apply the strengthened identity at that fixed level.

Conversely [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers) gives a uniform inverse modulo $F$ for $P^n-\lambda$ on **every** compact annulus in the open punctured disk. Otherwise choose a sequence with budgets diverging. The ideal generated in $\ell^\infty(A)$ by the parent entries and $(P_j^{n_j}-\lambda_j)$ is proper, and a character killing it contradicts [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers). The scalar sequence $(\lambda_j)$ has character value in the same closed annulus, by compactness or by inversion off it. For $|c|\ge a$ choose $l=\lceil1/(-\log |c|)\rceil$ when $|c|>e^{-1}$, otherwise $l=1$. Now $\min(a,e^{-2})\le|c|^l\le e^{-1}$ and

<a id="equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers-2"></a>

$$
u^l-c^l=\beta_c(u)D_{l,c}(u),
                     \qquad \|D_{l,c}\|_{A(\mathbb D)}\le2 .
\tag{9.5.3}
$$

 The quotient is analytic after removing $u=c$ and the boundary estimate follows from unimodularity. Apply the annulus result to $P^{nl}-c^l$. This proves [(9.5.1)](#equation-uniform-division-on-moving-levels) simultaneously for the whole power family. No limit of a resolvent with $|c|\uparrow1$ has been taken.

In fact [(9.5.1)](#equation-uniform-division-on-moving-levels) alone, with no power closure, already implies [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers). If $P_j^{n_j}$ has character value $\lambda$ of interior nonzero modulus, the functions $H_j=\beta_\lambda(P_j^{n_j})$ factor into the products of $\beta_b(P_j)$ over all $n_j$-th roots $b$ of $\lambda$, up to unimodular constants. These roots have separation products

$$
\prod_{d\ne b}\rho(b,d)=
   \frac{n_j |b|^{n_j-1}(1-|b|^2)}{1-|\lambda|^2}
        \ge |\lambda| ,
$$

 where the other roots are $d$. We used the finite geometric sum bound in the last inequality. All have modulus at least $|\lambda|$. The interpolation lemma below combines the uniform inverses from [(9.5.1)](#equation-uniform-division-on-moving-levels) into an inverse for $H_j$, a contradiction. This finishes the equivalence. Varying powers are important in this argument.

<a id="part-uniform-division-on-moving-levels-the-interpolation-lemma"></a>

#### (ii) The interpolation lemma

For a finite set of points $b_i\in\mathbb D$ with separation products at least $\gamma>0$, use scalar disk algebra functions $l_i$ with $l_i(b_j)=\delta_{ij}$ and $\sup_{\mathbb D}\sum_i |l_i|\le C_\gamma$. Here is a construction using the classical Carleson interpolation theorem with uniform bound depending only on the separation product. Interpolate all choices of signs, project onto the first sign coordinates by averaging and use Bessel's inequality in the signs. The resulting functions interpolate the individual labels and have sum of squares bounded by the squared interpolation constant. Square each function. To use disk algebra before averaging, take radial dilations of the finite list of interpolants and correct the finitely many value errors with the ordinary Lagrange polynomials. Arbitrarily small cost suffices for the fixed list. Empty products are one.

If $FG_i+\beta_{b_i}(P)Y_i=1$ with bounds $K$, put $B=\prod_i\beta_{b_i}$, $G=\sum_i l_i(P)G_i$. Then

<a id="equation-uniform-division-on-moving-levels-the-interpolation-lemma"></a>

$$
1-FG=B(P)\left[
     \left(\frac{1-\sum_i l_i}{B}\right)(P)
      +\sum_i\left(\frac{l_i}{\prod_{j\ne i}\beta_{b_j}}\right)(P) Y_i
                    \right].
\tag{9.5.4}
$$

 All the displayed one-variable quotients are in the disk algebra. The sum of the moduli of the quotients in the second term is at most $C_\gamma$ by the boundary bound and subharmonicity. Thus both coefficients cost at most $1+(1+K)C_\gamma$. For a bounded number of such products multiply the identities modulo $F$. In detail if $1-FG=BY,\ 1-FH=CZ$ then $1-F(G+BY H)=BC YZ$. This handles repetitions in different groups, including a factor with a multiple zero.

<a id="part-uniform-division-on-moving-levels-closure-and-examples"></a>

#### (iii) Closure and examples

The families $P=z,w$ satisfy [(9.5.1)](#equation-uniform-division-on-moving-levels) even with $a=0$. For instance choose a disk inverse $G_c(w)$ of $F(c,w)$; dividing $1-FG_c$ by $\beta_c(z)$ preserves its supremum norm on the torus. The same holds after disk automorphisms of either input, which may vary freely between members. By [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers) a product of a **fixed** number of families satisfying [(9.5.1)](#equation-uniform-division-on-moving-levels) again satisfies it, also with arbitrary independent positive powers and unimodular factors. Thus $zw$ has [(9.5.1)](#equation-uniform-division-on-moving-levels). At zero and all sufficiently small levels the same conclusion holds for $zw$ by multiplying the two identities at zero and using a geometric series for the perturbation $zw-c$.

Let $\mathscr B$ be any family of nonconstant finite Blaschke products such that

<a id="equation-uniform-division-on-moving-levels-closure-and-examples"></a>

$$
b_j^{n_j}\circ\phi_j\ \text{has no constant limit of modulus
  strictly between zero and one},\qquad
   b_j\in\mathscr B,\ n_j\ge1,\ \phi_j\in{\rm Aut}(\mathbb D).
\tag{9.5.5}
$$

 Limits mean locally uniform convergence in the open disk. Then $b(z)$ and $b(w)$ satisfy [(9.5.1)](#equation-uniform-division-on-moving-levels) uniformly in this family. More generally the same is true of

$$
b(P)
$$

 if $P$ has [(9.5.1)](#equation-uniform-division-on-moving-levels) and $b(0)=0$, or without this latter condition if $P$ has [(9.5.1)](#equation-uniform-division-on-moving-levels) down to $a=0$.

Indeed fix a compact annulus of levels $\lambda$ in the open punctured disk. The finite Blaschke products $U=\beta_\lambda(b^n)$ uniformly have no zero constant rescaled limit by [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples), passing to a convergent subsequence of levels. Consequently there exist $R<1,\epsilon>0$ independent of $U$ so that every disk $D(x,R)$ in the pseudohyperbolic metric contains $y$ with $|U(y)|\ge\epsilon$. Otherwise take the radii to one, the thresholds to zero, and move the centers to zero. The scalar argument of [§6.1(x)](structured-data-and-the-singular-reduction.md#subsection-structured-rows-on-the-polydisk-and-which-factors-leave-the-whole-problem), [(6.1.12)](structured-data-and-the-singular-reduction.md#equation-structured-rows-on-the-polydisk-and-ball-the-disk-condition-and-uniform-bounds) gives a bounded number of interpolating groups with a common separation product. Explicitly, writing the zeros with multiplicity,

$$
\sum_\alpha(1-\rho(x,\alpha)^2)
      \le \frac{1+R}{1-R}\sum_\alpha(1-\rho(y,\alpha)^2)
      \le 2\frac{1+R}{1-R}\log(1/\epsilon).
$$

 Color the zeros so that any two in one group are at least $1/2$ apart, using the uniform bound on the number of neighbors. In each color sum $-\log t\le C(1-t^2)$ for the remaining distances. If $b(0)=0$ every zero has modulus at least $|\lambda|$, by Schwarz's lemma. Now [(9.5.4)](#equation-uniform-division-on-moving-levels-the-interpolation-lemma) proves uniform division modulo $F$ for $U(P)$ and hence also $b(P)^n-\lambda$, as $|\lambda|$ is bounded away from one. Apply [(9.5.3)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers-2). These rules iterate at any fixed finite depth.

The converse for $b(z)$ holds under failure of uniform division. If [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) fails, pass to a subsequence with interior nonzero limit $\lambda$. By [(9.5.1)](#equation-uniform-division-on-moving-levels) for the power family one has uniform division for $\beta_\lambda(b_j^{n_j})$ in the last entry. Compose in the first variable with $\phi_j$, using a parent precomposed with $\phi_j^{-1}$ so that the parent after composition is an arbitrary fixed admissible row. Montel limits give a common inverse bound on that row, a contradiction. Only a finite parent length is used here.

<a id="part-uniform-division-on-moving-levels-arbitrary-numbers-of-zeros"></a>

#### (iv) Arbitrary numbers of zeros

A sufficient condition for [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) is the following geometric condition, with no dependence on the total degree. For every source automorphism, among the transformed zeros of each member, some angular interval of length at least $\eta>0$ contains no zero of modulus at least $r_0<1$. Both constants must be uniform. Indeed if a subsequence converges to a constant of modulus $0<c<1$, all the transformed zeros $\alpha$ escape every compact subdisk, counted with multiplicity including the power. The measures

$$
\sum_\alpha\log(1/|\alpha|)\,
                                        \delta_{\alpha/|\alpha|}
$$

 have mass tending to $\log(1/c)$. For $u$ in a fixed compact subdisk,

$$
\frac{\log(1/\rho(u,\alpha))}{\log(1/|\alpha|)}
       =\frac{1-|u|^2}{|u-\alpha/|\alpha||^2}+o(1)
$$

 uniformly as $|\alpha|\to1$, by the disk automorphism formula. Thus each weak limit has constant Poisson integral and must be $\log(1/c)$ times Haar. A subsequence of the empty arcs misses the same smaller open arc, a contradiction.

For example, allow all the zeros in a fixed hyperbolic neighborhood of the hyperbolic convex hull of a uniformly porous closed boundary set. Both the set and multiplicities can vary. Here porosity means every boundary arc contains a subarc of length at least a fixed fraction of that arc missing the set. Every image of the set under a disk automorphism has a gap of uniformly positive length. For an automorphism taking $a$ to zero, apply porosity on an arc of length $1-|a|$ in radians centered at $a/|a|$, with arbitrary center if $a=0$. The boundary derivative is at least $c_0/(1-|a|)$ there for an absolute $c_0>0$. The image of the hull lies on the far side of the geodesic joining the endpoints of a fixed-size subgap. Over the middle third of this gap, points sufficiently near the unit circle are outside the fixed neighborhood of this half-plane, uniformly by rotation. To see this last fact directly, a sequence of points tending to a middle boundary point and another at bounded hyperbolic distance have the same Euclidean limit, which is impossible in the closed far half-plane. This proves the angular condition. It includes a bounded number of hyperbolic geodesics with arbitrary endpoints and all zeros on or uniformly close to them, by taking the finite endpoint set. A single zero can be treated by any geodesic through it.

The geometric restriction cannot just be omitted in [(9.5.1)](#equation-uniform-division-on-moving-levels) under failure. Take $b_j=\beta_a(u^{N_j})$ for $0<a<1$ and $N_j\to\infty$. These are products of an increasing number of automorphisms and converge to $a$ locally uniformly. Even $P_j=w b_j(z)$ cannot have [(9.5.1)](#equation-uniform-division-on-moving-levels) under failure. For any fixed parent, precompose its second variable by the inverse of automorphisms $\psi_j$ tending locally uniformly to 1. Compose the identities back by $\psi_j$, so $P_j(z,\psi_j(w))\to a$, and take normal limits at level $a$.

<a id="part-uniform-division-on-moving-levels-conditional-inverses-for-the-actual-laws"></a>

#### (v) Conditional inverses for the actual laws

Suppose now that $P$ ranges over algebra inner functions satisfying [(9.5.1)](#equation-uniform-division-on-moving-levels) with $P(0,0)=0$. For every origin probability $\nu$ and every parent, there is a column $Y$ in the analytic closure in $L^2(\nu)$ with

<a id="equation-uniform-division-on-moving-levels-conditional-inverses-for-the-actual-laws"></a>

$$
\mathbb E_\nu[FY\mid P]=1,\qquad
              \mathbb E_\nu[|Y|^2\mid P]\le C^2 .
\tag{9.5.6}
$$

 The constant depends only on the parent class and the single bound $K_{\delta/4}$. No number of atoms or regularity of the law enters. Indeed $P_*\nu$ is Haar, $M_P$ is an isometry, and $1\in\ker M_P^*$. On its pure part use the notation of [Lemma 11.6.3](semigroup-curves-and-concentrated-measures.md#lemma-a-bounded-conditional-inverse-for-every-monomial), $L(t)=e^* A_F(t)$ with $e=1$. At $|t|\le\delta/4$ one has $\|L(t)\|\ge\delta/2$ by the value at zero and the geometric sum for the higher Taylor coefficients. At $\delta/4\le|t|<1$ apply [(9.5.1)](#equation-uniform-division-on-moving-levels) with $c=t$ in the pure-part homomorphism and evaluate at $t$. This gives $\|L(t)\|\ge1/K_{\delta/4}$. The Hilbert-row disk corona theorem solves $L D=1$ with uniform column bound. The Wold image of $D$ has exactly the two conditional properties in [(9.5.6)](#equation-uniform-division-on-moving-levels-conditional-inverses-for-the-actual-laws), by comparison of Fourier coefficients.

Consequently [(11.6.17)](semigroup-curves-and-concentrated-measures.md#equation-a-bounded-conditional-inverse-for-every-monomial-quantitative-separation-from-single-variable-profiles)–[(11.6.20)](semigroup-curves-and-concentrated-measures.md#equation-a-bounded-conditional-inverse-for-every-monomial-quantitative-separation-from-single-variable-profiles-4) there hold for this whole class of inner functions with the new common constant. In particular approximate null vectors of norm one under origin laws stay a fixed positive distance from **all** measurable profiles of any one of these functions, even if the function and the orders of its factors depend on the law. The argument does not exclude approximation by long sums of distinct profiles.

<a id="proposition-disk-rows-of-unbounded-length-as-auxiliary-generators"></a>

### Proposition 9.5.2. Disk rows of unbounded length as auxiliary generators (conditional)

The parent $F\in A(\mathbb D^2)^{1\times m}$ satisfies $\delta\le|F|\le1$ on the entire closed bidisk throughout. The length of a disk row $b$ below can vary through **all finite integers**. The class $F$ and the family of auxiliary rows are chosen independently.

<a id="part-disk-rows-of-unbounded-length-as-exact-finiteness-criterion"></a>

#### (i) Exact finiteness criterion

Let $\mathscr B$ be a nonempty family of disk algebra rows with $\|b\|_\infty\le1$ in Euclidean norm. Write

$$
r=\lim_{R\uparrow1}\ \inf_{b\in\mathscr B,\ x\in\mathbb D}
            \sup_{u\in D(x,R)} |b(u)|,\qquad
 D(x,R)=\{u:\rho(u,x)<R\}
$$

 using disk pseudohyperbolic distance. This is a monotone limit. For $p=z,w,zw$, denote by $\mathcal S$ the infimum of constants $s$ such that for some finite $K$ one has

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion"></a>

$$
FG+b(p)Y=1,\qquad
         \|G\|_\infty\le K,\quad \|Y\|_\infty\le s
\tag{9.5.7}
$$

 with algebra columns for every $F,b$ as above. If $r>0$, then $\mathcal S<\infty$, **without** assuming the non-strict endpoint. More precisely, under failure of uniform division by the parents alone,

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2"></a>

$$
\mathcal S\ge1/r,\qquad
      \mathcal S<\infty\ \Longleftrightarrow\ r>0,\qquad
       S_z\le1\ \Longrightarrow\ \mathcal S=1/r.
\tag{9.5.8}
$$

 Use $1/0=+\infty$. The scalar finiteness criterion for $b(zw)$ is in [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate) and [(6.1.12)](structured-data-and-the-singular-reduction.md#equation-structured-rows-on-the-polydisk-and-ball-the-disk-condition-and-uniform-bounds). For the sharp formula at fixed length compare [§2.7(xi)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-a-sharp-coefficient-cost) and [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4).

The unconditional upper bound has this quantitative form. If

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-3"></a>

$$
0<R<1,\quad 0<\epsilon<1,\qquad
    \sup_{D(x,R)} |b|\ge\epsilon\quad\text{for all }x,b,
\tag{9.5.9}
$$

 then $K,s$ can depend only on $m,\delta,R,\epsilon$. It also holds for $p=P$ in any family of Schur functions satisfying [(9.5.1)](#equation-uniform-division-on-moving-levels) down to $a=0$, with additional dependence on that one level bound. The proof uses a product of disk interpolation factors whose modulus is dominated by a constant times $|b|$.

<a id="part-disk-rows-of-unbounded-length-as-a-product-of-interpolation-factors-dominated-by-the-row"></a>

#### (ii) A product of interpolation factors dominated by the row

For each $b$ satisfying [(9.5.9)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-3) there is a finite Blaschke product $B$, possibly constant, with

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-a-product-of-interpolation-factors-dominated"></a>

$$
|B(u)|\le C_{R,\epsilon}|b(u)|
\tag{9.5.10}
$$

 on the disk. Its zeros with multiplicity split into a bounded number of finite sets with separation products bounded below, all bounds independent of the length and degrees.

First $|b|\ge\epsilon$ on the boundary. Indeed as $x$ tends to a boundary point the disk $D(x,R)$ converges to it in Euclidean diameter. Thus the region $|b|\le\epsilon/2$ is compact in the disk for each row. Take a maximal $1/4$-separated set of centers $x_i$ in this region. It is finite and the closed disks of radius $1/4$ cover the region. One has

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-a-product-of-interpolation-factors-dominated-2"></a>

$$
\sup_{a\in\mathbb D}\sum_i(1-\rho(a,x_i)^2)
                                      \le C_{R,\epsilon}.
\tag{9.5.11}
$$

 To verify this choose $R_1\in(\max(R,1/4),1)$. At each $x_i$ there is a point $y_i$ within radius $R$ with $|b(y_i)|\ge 3\epsilon/4$. Move $x_i$ to zero. The two values differ by at least $\epsilon/4$. The derivative submean estimate on the segment gives $\int_{D(x_i,R_1)}|b'|^2 dA\ge c(R,R_1,\epsilon)>0$ by conformal invariance, also in vector norm. These enlarged disks have bounded overlap by separation, using the invariant area $dA/(1-|u|^2)^2$. On each enlarged disk the quantity $1-\rho(a,u)^2$ is comparable to $1-\rho(a,x_i)^2$ by the disk automorphism formula. Finally

$$
\int_{\mathbb D}(1-\rho(a,u)^2)|b'(u)|^2\,dA(u)
       \le\int_{\mathbb D}\log(1/\rho(a,u)^2)|b'(u)|^2\,dA(u)
       \le1
$$

 by Green's formula after the change moving $a$ to zero, with normalized area. This proves [(9.5.11)](#equation-disk-rows-of-unbounded-length-as-auxiliary-a-product-of-interpolation-factors-dominated-2).

At each center take the scalar contraction $q_i(u)=b(u)b(y_i)^*/|b(y_i)|$. Include in $B$ all its zeros in $D(x_i,R_1)$, repeated according to multiplicity and repeated again if selected by another disk. There are boundedly many per center. In fact the pseudohyperbolic distances to $y_i$ are at most $(R+R_1)/(1+R R_1)<1$, and the product is at least $|q_i(y_i)|$ by division by the corresponding finite Blaschke product $B_i$. The quotient $q_i/B_i$ is Schur, zero-free on $D(x_i,R_1)$ and bounded below at $y_i$. Harnack's inequality for the negative logarithm of its modulus bounds it below uniformly on the closed radius $1/4$ disk. There $|B|\le|B_i|\le C |q_i|\le C |b|$. Use $|b|\ge\epsilon/2$ off the covered region. This proves [(9.5.10)](#equation-disk-rows-of-unbounded-length-as-auxiliary-a-product-of-interpolation-factors-dominated). By bounded multiplicity per center and the same distance comparison, the zeros satisfy [(9.5.11)](#equation-disk-rows-of-unbounded-length-as-auxiliary-a-product-of-interpolation-factors-dominated-2) with another constant. Coloring at distance $1/2$ as in [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) gives the required separation products.

<a id="part-disk-rows-of-unbounded-length-as-disk-ideal-membership-with-uniform-hilbert-bounds"></a>

#### (iii) Disk ideal membership with uniform Hilbert bounds

For completeness the weaker fourth-power form of the disk ideal estimate needed here has a short direct proof. If $B,b$ are contractions as above with $|B|\le C|b|$, then

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-disk-ideal-membership-with-uniform-hilbert"></a>

$$
b H=B^4,\qquad \|H\|_\infty\le C'(C)
\tag{9.5.12}
$$

 for a bounded analytic column in the disk. This is a special case, with a nonoptimal exponent, of the circle of results on Wolff's ideal theorem. See for background Holloway and Trent, pp. 1–2 [[21]](../references.md#ref-holloway-trent). We spell out why the bound needed here does not grow with length.

First dilate the data and append to $b$ a small constant to avoid zeros, so $\|b\|_\infty\le2$. Work with these smooth data, writing

$$
q=b^*/|b|^2,\qquad
 \Omega=B^4\big(q(\bar\partial q)^{\mathsf T}
                     -(\bar\partial q)q^{\mathsf T}\big).
$$

 This is a skew symmetric matrix, $\Omega b^{\mathsf T}=-B^4\bar\partial q$. With the Hilbert–Schmidt norm one has

<a id="equation-disk-rows-of-unbounded-length-as-auxiliary-disk-ideal-membership-with-uniform-hilbert-2"></a>

$$
\|\Omega\|\le C_1|b'|,\qquad
 \|\partial\Omega\|\le C_1\big(|b'|^2+|B'||b'|\big).
\tag{9.5.13}
$$

 Indeed the first derivatives of $q$ cost at most $C_2|b'|/|b|^2$, the mixed derivative at most $C_2|b'|^2/|b|^3$, by analyticity. Each rank-one product has Hilbert–Schmidt norm the product of Euclidean norms.

Let $U_0$ be a smooth skew symmetric solution of $\bar\partial U_0=\Omega$ on the closed disk, for instance by the Cauchy transform of a smooth extension with compact support. Its boundary distance to analytic matrices in $L^\infty$ with Hilbert–Schmidt norm is at most $C_3(C)$. To verify this test against an analytic matrix polynomial $g$ with zero constant and boundary first norm one, using the bilinear entrywise pairing. Factor $g=u v$ with scalar $u$, matrix $v$, both of Hardy second norm one. This uses the scalar outer factor with $|u|^2=\|g\|$ and the disk Smirnov maximum principle, or first use $|u|^2=\|g\|+\eta$ and let $\eta$ decrease. By Green the pairing is bounded by the integral of

$$
\|g'\|\|\Omega\|+\|g\|\|\partial\Omega\|
$$

 against $\log(1/|t|^2)dA$. The estimate [(9.5.13)](#equation-disk-rows-of-unbounded-length-as-auxiliary-disk-ideal-membership-with-uniform-hilbert-2), Cauchy–Schwarz and

$$
\int |b'|^2 \|x\|^2\log(1/|t|^2)dA\le16\|x\|_{H^2}^2
$$

 give the required bound, and the same for $B'$. The last inequality follows by differentiating the tensor product $b\otimes x$ and using Green for the factors. Use $x=u,v$ and $g'=u'v+u v'$. By Hahn–Banach there is a bounded boundary matrix of this norm inducing the same functional on the test polynomials. Its difference from $U_0$ has no negative frequencies. Take the analytic extension of the difference and subtract it from $U_0$ with the corresponding sign so as to get $U$ with $\bar\partial U=\Omega$ and the desired boundary bound. Apply skew symmetrization, a contraction. Then $H=B^4 q+U b^{\mathsf T}$ is analytic, $bH=B^4$, and its boundary norm is at most a constant depending only on $C$. For each fixed regularization it is bounded in the open disk, so the boundary estimate holds throughout. Drop the extra entry by a normal limit as the appended constant tends to zero and the dilation tends to one. This proves [(9.5.12)](#equation-disk-rows-of-unbounded-length-as-auxiliary-disk-ideal-membership-with-uniform-hilbert) for each row with the same bound.

By [(9.5.4)](#equation-uniform-division-on-moving-levels-the-interpolation-lemma) and the uniform level hypothesis, $B(p)$ has an inverse modulo $F$ with both coefficient bounds uniform. The same holds for its fourth power by multiplication. Insert [(9.5.12)](#equation-disk-rows-of-unbounded-length-as-auxiliary-disk-ideal-membership-with-uniform-hilbert) at $p$ to obtain [(9.5.7)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion), first with bounded analytic coefficients and then in the algebra by simultaneous dilation and scalar correction. This proves the unconditional upper bound.

<a id="part-disk-rows-of-unbounded-length-as-the-lower-bound-and-the-conditional-sharp-formula"></a>

#### (iv) The lower bound and the conditional sharp formula

Assume failure of uniform division at the parent length and gap. For $p=z,w,zw$, choose $R_j\uparrow1,\ b_j\in\mathscr B$, $x_j\in\mathbb D$ with $\sup_{D(x_j,R_j)}|b_j|\le r+o(1)$. Choose a bidisk automorphism $\Phi_j$ with $p(\Phi_j(0))=x_j$. By Schwarz–Pick on radial disks, $p(\Phi_j(z,w))$ lies in $D(x_j,R_j)$ whenever $\max(|z|,|w|)<R_j$. If $s r<1$ is feasible in [(9.5.7)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion), take an arbitrary fixed parent, use it precomposed by $\Phi_j^{-1}$ and compose the identity back. Extract normal limits of the **fixed** length columns $G_j\circ\Phi_j$. No compactness of $Y_j\circ\Phi_j$ is asserted. The scalar residual for the limit column has norm at most $s r$ on the entire open bidisk, giving a uniform inverse by a geometric series and dilation. This contradiction proves the lower bound and the finiteness criterion.

Finally assume $S_z\le1$ as well. The Hilbert-space test [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors) applies to the family $b(p)$ of variable lengths since it uses a fixed pair at the minimax step, with pointwise combined squared column norms. The norming tests can be taken with regular measures by smoothing. For detail, in a strict violation of the Hilbert operator bound at parameters $L,s$, approximate the witness $x$ in the analytic closure by a polynomial. For convolution by a torus approximate identity (positive with a small Haar part), norms of this polynomial converge. The adjoint norm of the combined row on the polynomial has limsup bounded by its original adjoint norm. Indeed pair it with a column of unit smoothed norm, rotate that column back inside the average and use Cauchy–Schwarz on the averaged squared norms. The rotation errors of the fixed polynomial and the fixed combined row have mean square tending to zero in supremum norm. The violation therefore persists, separately for every instance.

For any regular unit witnesses with $\|M_F^*x\|\to0$, write $X$ for the Wold function in the $p$ direction, $\lambda=\log(1/|t|^2)\|X'(t)\|^2dA(t)$. By [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3),[(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) the total mass is $1-o(1)$ and

$$
\|M_{b(p)}^* x\|^2=\int |b(t)|^2d\lambda(t)+o(1).
$$

 The estimates there are uniform over finite Hilbert rows. For any $\epsilon>0$, fix $R$ so that $\sup_{D(t,R)}|b|\ge r-\epsilon$ for every $b,t$. Where $|b(t)|<r-2\epsilon$, the oscillation on this disk is at least $\epsilon$. This set has $\lambda$-mass $o(1)$ by [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) and [§2.7(xiii)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-seeing-only-constant-limits). The packing proof uses the vector derivative squared as in [(9.5.11)](#equation-disk-rows-of-unbounded-length-as-auxiliary-a-product-of-interpolation-factors-dominated-2), with no dimension loss. Thus the liminf of the adjoint norms is at least $r$, on letting $\epsilon\downarrow0$ after taking the sequence limit. This gives the last assertion of [(9.5.8)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2).

The criterion identifies when an auxiliary disk row of even very large length suffices. Under failure there is no deduction that the original parent admits such a row in its uniformly bounded ideal. That missing condition is essential.

<a id="proposition-two-variable-inner-functions-from-products-and-automorphisms"></a>

### Proposition 9.5.3. Two-variable inner functions from products and automorphisms

Fix the parent length and gap, with the conventions of [Proposition 9.5.1](#proposition-uniform-division-on-moving-levels). We call the estimate [(9.5.1)](#equation-uniform-division-on-moving-levels) *full* when it holds with $a=0$. The function $\beta_c(v)=(c-v)/(1-\bar c v)$ may be multiplied by a unimodular constant. The cost $\mathcal S$ refers to the last coefficient in [(2.7.1)](duality-and-the-slice-norm.md#equation-constant-disk-limits-which-coefficient-is-controlled). All products and compositions below have bounded expression size, except where arbitrary powers or Blaschke products are specifically allowed. All parameters may vary with the instance.

<a id="part-two-variable-inner-functions-from-products-a-basic-class-without-the-endpoint-hypothesis"></a>

#### (i) A basic class, without the endpoint hypothesis

Start with $z,w$, take products of a fixed number of entries, and apply arbitrary disk automorphisms to individual outputs at any step. Then for every fixed bound on the number of operations **and input occurrences** the resulting class satisfies full [(9.5.1)](#equation-uniform-division-on-moving-levels).

Indeed the starting variables have the property by disk division. Automorphisms preserve it by composition. For a product apply [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers) to get all levels bounded away from zero. At zero multiply the zero-level identities for the factors. If $FG+P Y=1$ there with budget $K\ge1$, the perturbed right side after replacing $P$ by $P-c$ is $1-cY$, invertible at cost two for $|c|\le1/(2K)$. One can then pass to $\beta_c(P)$ with another factor at most two. A fixed finite union of families causes no difficulty. A unimodular constant as an additional factor is harmless. Constant unimodular outputs alone can be treated by scalar division.

In particular this applies to all

<a id="equation-two-variable-inner-functions-from-products-and-a-basic-class-without-the-endpoint"></a>

$$
P(z,w)=\tau\,\frac{\widetilde Q(z,w)}{Q(z,w)},\qquad
   \widetilde Q=zw\,\overline{Q(1/\bar z,1/\bar w)},
\tag{9.5.14}
$$

 where $|\tau|=1$, $Q$ has bidegree at most $(1,1)$ and no zeros on the closed bidisk. There is no lower bound required on the minimum modulus of $Q$.

To verify this write $Q=q(z)-w r(z)$. The affine polynomial $q$ is nonvanishing on the closed disk and $f=r/q$ maps it strictly inside the unit disk. If $f$ is constant the quotient in [(9.5.14)](#equation-two-variable-inner-functions-from-products-and-a-basic-class-without-the-endpoint) is a product of two disk automorphisms, since $Q=q(z)(1-fw)$. If $f$ is nonconstant its disk image is a Euclidean disk with closure inside the unit disk. It is a pseudohyperbolic disk. For example rotate its diameter on the line through 0 to the real axis and move the hyperbolic midpoint of its endpoints to zero. An automorphism $\psi$ therefore centers this disk at zero, and for some automorphism $\phi$, $\psi\circ f\circ\phi=\lambda z,\ 0<\lambda<1$.

Here are the details of this change on the denominator. For $\omega(w)=e^{i\theta}(w-b)/(1-\bar b w)$, substitution and clearing the $w$-denominator changes the ratio $f$ to

$$
\frac{\bar b+e^{i\theta} f}{1+e^{i\theta} b f}.
$$

 These are all disk automorphisms of $f$. Do the same for $\phi$ in $z$, clearing its denominator as well. The resulting multiaffine polynomial $q_1(z)-w r_1(z)$ has $r_1(z)=\lambda z q_1(z)$, so $q_1$ is a nonzero constant. On the circle $u\,\overline{(1-\bar b u)}=u-b$, hence reflection of the cleared polynomial is the cleared reflection times a phase, by doing the two variables successively. Thus the transformed quotient is a phase times $\beta_\lambda(zw)$. This proves the claimed uniformity even for degenerating sequences in [(9.5.14)](#equation-two-variable-inner-functions-from-products-and-a-basic-class-without-the-endpoint).

<a id="part-two-variable-inner-functions-from-products-the-sharper-calculation-under-the-non-strict-endpoint"></a>

#### (ii) The sharper calculation under the non-strict endpoint

**Conditional consequence.** For the rest of this argument assume $S_z\le1$. For statements about sharp cost one may assume also failure of full division, since otherwise all such costs are zero. Work with arbitrary sequences of admissible $F$, probabilities $\sigma$ with densities positive and bounded above and below individually, and vectors in the analytic closure with

$$
\|x\|\le1,\qquad\|M_F^*x\|\to0 .
$$

 These regular probabilities suffice for the upper bounds by [Proposition 36.1.1(iii)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-radii-identity) and [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors). For an algebra inner function $P$ put $T=M_P^*$. A nonconstant $P$ gives a pure isometry $T^*$ by equivalence with the Hardy norm and point evaluations in the open bidisk. Define two tests on a family, uniformly in the member,

<a id="equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non"></a>

$$
\begin{aligned}
 &\sup_{n\ge1}(\|T^n x\|^2-\|T^{2n}x\|^2)=o(1),
\end{aligned}
\tag{9.5.15}
$$

<a id="equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2"></a>

$$
\begin{aligned}
 &\|x\|^2-\|Tx\|^2=o(1).
\end{aligned}
\tag{9.5.16}
$$

 They are both true for the coordinates by [§2.7(ix)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-a-single-octave). Each test separately passes to bounded products by telescoping. For [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non), for instance, successively double one exponent at a time, applying the test to the vector after all the other adjoint powers. These vectors are bounded and have vanishing adjoint error, by commutation. Moreover [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) passes to the family of **all positive powers** by restricting the supremum. This last assertion is not made for [(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2).

For [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) alone, uniformly in $c\in\mathbb D$,

<a id="equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-3"></a>

$$
\|M_{\beta_c(P)}^*x\|^2
    =|c|^2\|x\|^2+(1-|c|^2)\|Tx\|^2+o(1).
\tag{9.5.17}
$$

 Indeed in the Wold model $x\leftrightarrow X$ the loss in squared norm is $(1-|c|^2)\|X(c)\|^2$. Apply [(2.7.18)](duality-and-the-slice-norm.md#equation-constant-disk-limits-no-loss-at-moving-centers) to the series with the constant coefficient removed. For completeness, for $N=(1-|c|^2)^{-1}$ the normalized contribution of $1\le k<\eta N$ has norm at most $\sqrt\eta$ by counting terms, and that of $k>L N$ has norm at most $e^{-L/2}$ by geometric summation. The interval $\eta N\le k\le L N$ of positive integers meets boundedly many dyadic octaves for fixed $\eta,L$. Its normalized contribution tends uniformly to zero by [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) and Cauchy-Schwarz. Let the two outside errors tend to zero. Thus only the constant coefficient remains, of squared norm $\|x\|^2-\|Tx\|^2$. This argument also works with an additional unitary summand by ignoring it in the loss.

Consequently, for $0<a<1$, any family satisfying [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) has

$$
\mathcal S(\{\beta_c(P): |c|\ge a\})\le 1/a.
$$

 For a nonempty family of nonconstant $P$, if all positive powers are included, equality holds under failure. Fix one such $P$ and let the exponent tend to infinity in a proposed identity at $c=a$ with last coefficient norm strictly below $1/a$, uniformly bounded first coefficient, and arbitrary fixed parent. Normal limits give a residual of norm strictly below one with a uniform budget. This would imply uniform division. For [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) and [(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2) together the bound is one down to $a=0$, and is sharp under failure by the same residual principle.

Conversely suppose the last coefficient cost for **all** $\beta_c(P)$ is at most one. This implies [(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2), and implies [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) by [§2.7(v)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-the-part-seen-by-the-backward-shift)–[§2.7(ix)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-a-single-octave). To clarify the scope of that implication, for each $\epsilon>0$ these identities give [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) with $p=P$, by a scalar fractional transform of the residual. They give [(2.7.8)](duality-and-the-slice-norm.md#equation-constant-disk-limits-a-small-residual-on-a-kernel) directly. In the Wold model the proof of [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) uses only the algebra identity at each center, the norm bound, and purity. It therefore gives vanishing derivative energy on every uniformly Carleson packed collection of boxes for this $P$, including one annulus. Integration on an annulus of depth comparable to $1/n$ yields [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non). The argument applies to varying $P$ without a common wandering dimension. Unimodular constants satisfy the two tests directly.

It follows that [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) and [(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2) jointly pass through arbitrary automorphisms, using composition and the all-center cost. Thus **every family in [Proposition 9.5.3(i)](#part-two-variable-inner-functions-from-products-a-basic-class-without-the-endpoint-hypothesis)** has

<a id="equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-4"></a>

$$
\mathcal S(\{\beta_c(P):c\in\mathbb D\})\le1.
\tag{9.5.18}
$$

 No bidegree, law or parameter is fixed in the estimate beyond the bound on the expression size. Under failure and $S_z\le1$ the cost is exactly one. The full conclusions [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2)–[(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) for nonconstant members follow as in Frequency projections. For [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) the uniform operator gap follows from full [(9.5.1)](#equation-uniform-division-on-moving-levels) at the point in the shift model. In particular, the mixed Green term has the same necessary lower bound with the new gap. For [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) and the normality conclusion of [Proposition 36.1.2](normal-actions-at-the-slice-threshold.md#proposition-scalar-localization-on-the-limiting-null-space), the Carleson packing input is the preceding extension of [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces). All the multiplier commutations are unchanged. The conclusions hold on the same limiting null space for all these choices, since the definition of that space uses just $F,\sigma$.

<a id="part-two-variable-inner-functions-from-products-unbounded-degree-at-the-last-step"></a>

#### (iii) Unbounded degree at the last step

Take any nonconstant inner family with [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non) and [(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2), and finite Blaschke products $b$ satisfying [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) as a family. Then **$b(P)$ satisfies [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non)**. To see this use [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) for $u=b^n$ and $u^2$ in the $P$ model. Their squared norm difference is

$$
\int_{\mathbb D}|u|^2(1-|u|^2)\log(1/|v|^2)
              \|X'(v)\|^2\,dA(v)+o(1).
$$

 The energy of $\epsilon\le|u|\le1-\epsilon$ tends to zero by the packing argument following [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4), since [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) excludes all constant limits in that band. Off the band the integrand factor is at most $2\epsilon$, so the claim follows. If also no rescaled $b$ tends to zero locally uniformly, [(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2) follows by the same argument for $b$ against the constant 1. Thus unbounded degree with these two qualifications can occur at intermediate steps. With [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) alone the final output can still be used in fixed products and arbitrary powers for the $1/a$ bound in [(9.5.17)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-3). This includes families whose powers have locally zero limits.

These tests do not give a bound at zero for arbitrary powers, and do not imply the non-strict endpoint. No classification of higher bidegree rational inner functions by [Proposition 9.5.3(i)](#part-two-variable-inner-functions-from-products-a-basic-class-without-the-endpoint-hypothesis) is assumed.

<a id="proposition-selecting-a-regular-boundary-scale-without-an-endpoint-hypothesis"></a>

### Proposition 9.5.4. Selecting a regular boundary scale without an endpoint hypothesis

All parents $F\in A(\mathbb D^2)^{1\times m}$ satisfy $\delta\le|F|\le1$ on the closed bidisk with $m,\delta$ fixed. The result uses the disk corona theorem for finite rows with the bound independent of length. It does **not** assume $S_z\le1$. Regular probabilities on the distinguished boundary have densities bounded above and below by positive constants individually. Let $H_\sigma$ be the analytic closure and write $M_g$ for multiplication there.

<a id="part-selecting-a-regular-boundary-scale-without-statement"></a>

#### (i) Statement

Allow auxiliary algebra rows $J_j$, bounded in Euclidean supremum norm, and any sets $E_j\subset\widehat{\mathbb C}$ of at most $L$ points. Both the entries and the points may depend on the parent. Suppose the inverse budgets for $(F_j,J_j)$ tend to infinity. Then on a subsequence there are disk automorphisms $Z_j$, a point $\zeta\in\mathbb T$, regular probabilities $\sigma_j$, and analytic unit vectors $y_j$ such that

<a id="equation-selecting-a-regular-boundary-scale-without-an-statement"></a>

$$
\begin{aligned}
 &\|M_{F_j}^*y_j\|+\|M_{J_j}^*y_j\|\longrightarrow0,\\
 &\int |Z_j(z)-\zeta|^2 |y_j|^2\,d\sigma_j\longrightarrow0,\\
 &\liminf_j\min_{b\in E_j}
                \operatorname{dist}_{\rm sph}(Z_j(b),\zeta)>0 .
\end{aligned}
\tag{9.5.19}
$$

 Here the automorphism acts on the Riemann sphere as a fractional linear map. The last line is vacuous for empty sets. The statement is symmetric in the coordinates. If $J$ is empty this is a necessary condition on failure for the original problem. The bound $L$ is fixed, while no separation or distance to the circle is assumed for $E_j$.

We use a consequence of uniform separation as in [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors). There exist regular $\sigma_j$ and analytic unit vectors $x_j$ such that

$$
\|M_{F_j}^*x_j\|+\|M_{J_j}^*x_j\|=o(1).
$$

 Indeed a uniform lower bound on the combined adjoint would give a bounded Hilbert solution for 1 for every regular measure, then an algebra solution of bounded supremum norm. The passage to arbitrary measures is by convolution, rotation and correction by a fixed algebra inverse of the parent, as spelled out after [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4). The forward implication follows immediately by taking adjoints. This reasoning applies separately to each row, with constants independent of the length of the extra row.

<a id="part-selecting-a-regular-boundary-scale-without-analytic-selection-of-a-scale"></a>

#### (ii) Analytic selection of a scale

Suppress the sequence index. Fold every point of $E$ outside the closed disk into it by $b\mapsto1/\bar b$, including $\infty\mapsto0$. Include 0 as well. Write $A$ for this list of length at most $L+1$, padded with zeros to fixed length. Folding commutes with disk automorphisms. We construct charts $Z_i$ and scalar analytic weights $\xi_i$ with

<a id="equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale"></a>

$$
D_i(z)=\prod_{b\in A}(1-\overline{Z_i(b)}Z_i(z)),\qquad
 c_L\ \le\ \sum_i|\xi_i(z)D_i(z)|^2,\qquad
                \sum_i|\xi_i(z)|^2\le C_L
\tag{9.5.20}
$$

 for $z\in\mathbb D$. Use $Z_0(z)=z,\xi_0=1$. For each nonzero $b\in A$ let $\omega=b/|b|$ and use all dyadic $t=2^{-k}$, $k\ge1,\ t\ge1-|b|$. Put

$$
a=(1-t)\omega,\qquad Z_i(z)=\frac{a-z}{1-\bar a z},\qquad
             \xi_i(z)=\frac{t(1-\bar b z)}{(1-\bar a z)^2}.
$$

 For $u=|1-\bar b z|$, the denominator before squaring is at least $t$ in modulus and at least $u-t$, hence at least $(t+u)/3$. The squared weights are summable by the two geometric series about $u$, proving the upper bound.

For the lower bound put $d=\min_{b\in A}|1-\bar b z|$. If $d\ge1/4$, the first chart suffices. Otherwise choose a minimizer $b$ and $d\le t\le2d$. Then $|z-\omega|\le2d,\ |z-a|\le4d,\ |1-\bar a z|\le4d$. Consequently $|\xi_i|\ge1/16$. For every $b'\in A$,

$$
|1-\overline{Z_i(b')}Z_i(z)|
    =\frac{(1-|a|^2)|1-\bar b' z|}
             {|1-\bar b'a|\,|1-\bar a z|}\ge1/20
$$

 since $|1-\bar b'a|\le |1-\bar b' z|+4d$. This proves [(9.5.20)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale).

The disk corona theorem applied to the row $(\xi_iD_i)_i$ implies

<a id="equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale-2"></a>

$$
\sum_i\|M_{\xi_iD_i}^*x\|^2\ge c'_L\|x\|^2 .
\tag{9.5.21}
$$

 Here are details if the list is infinite. For $0<r<1$ replace the symbols by $(\xi_iD_i)(rz)$, using finitely many entries covering $|v|\le r$ with the same lower bound from the preceding construction. The upper bound follows from [(9.5.20)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale) and $|D_i|\le2^{L+1}$. The disk corona inverse can be taken in the algebra at twice the cost by dilation and correction for this finite list. Taking adjoints gives [(9.5.21)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale-2) for the dilations, including any extra entries. For fixed data and $x$, the row of dilated boundary functions tends to the original row in pointwise $\ell^2$ off the finitely many boundary points of $A$, by the two geometric estimates. Dominated convergence against $|x|^2d\sigma$, followed by orthogonal projection, gives [(9.5.21)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale-2).

Set $v_i=M_{\xi_i}^*x$. The sum of their squared norms is at most $C_L\|x\|^2$, by the boundary estimate and projection. For any analytic row $G$,

$$
\sum_i\|M_G^*v_i\|^2\le C_L\|M_G^*x\|^2,\qquad
     \sum_i\|M_{D_i}^*v_i\|^2\ge c'_L\|x\|^2 .
$$

 The first bound uses adjoint commutation, the second uses [(9.5.21)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale-2). Apply these to the original sequence. Indices where the combined adjoint error of $v_i$ exceeds $\epsilon_j\|v_i\|$ have total squared mass $o(1)$ for $\epsilon_j\downarrow0$ sufficiently slowly. They contribute $o(1)$ to the last sum by boundedness of $D_i$. Thus one can select a chart for each $j$ and a normalized vector $v_j$ with both adjoint errors tending to zero and $\|M_{D_j}^*v_j\|\ge c''_L>0$, where $D_j$ uses the selected $Z_j$. Pass to a subsequence on which the folded chart parameters $Z_j(b_{j,l})$ converge to $\alpha_l\in\overline{\mathbb D}$ for every list position $l$.

<a id="part-selecting-a-regular-boundary-scale-without-a-boundary-spectral-argument"></a>

#### (iii) A boundary spectral argument

Take the Banach space $\mathcal X$ of bounded sequences of analytic vectors with the two adjoint errors tending to zero, modulo norm-null sequences. The quotient norm is the limsup. It is a Banach space because the error maps are uniformly bounded. Every uniformly bounded scalar algebra sequence acts by its multiplier adjoint on this space. Write $T$ for the contraction induced by $M_{Z_j}^*$. The selected vectors give

<a id="equation-selecting-a-regular-boundary-scale-without-an-a-boundary-spectral-argument"></a>

$$
p(T)\ne0,\qquad p(s)=\prod_l(1-\alpha_l s).
\tag{9.5.22}
$$

 The spectrum of $T$ lies in $\mathbb T$. Indeed for $|u|<1$ one can solve

$$
F_jG_j+\beta_{\bar u}(Z_j)Y_j=1
$$

 with both coefficients bounded by a universal constant for this parent class, by division on a coordinate slice. The induced inverse of $\beta_u(T)$ has norm bounded by that constant. Hence

<a id="equation-selecting-a-regular-boundary-scale-without-an-a-boundary-spectral-argument-2"></a>

$$
\|(T-uI)^{-1}\|\le C/(1-|u|)\qquad(|u|<1).
\tag{9.5.23}
$$

 This uses the bidisk gap on the parent before and after recentring. The extra row did not enter the inverse.

By [(9.5.23)](#equation-selecting-a-regular-boundary-scale-without-an-a-boundary-spectral-argument-2) the Taylor coefficients of the resolvent at zero give $\|T^{-n}\|\le C_1 n$ for $n\ge1$, by Cauchy's formula on radius $1-1/n$ for $n\ge2$. We claim the spectrum contains a point outside the zeros of $p$. Otherwise it is finite. For clarity, the elementary finite-spectrum argument is included. For any $C^3$ function $f$ on the circle the series $\Phi(f)=\sum_{n\in\mathbb Z}\widehat f(n)T^n$ is absolutely convergent with norm at most $C_2\|f\|_{C^3}$, by three integrations by parts. If $f$ is smooth and vanishes near the spectrum, it is $(sI-T)h(s)$ in the operator-valued calculus, with $h(s)=f(s)(sI-T)^{-1}$ extended by zero. The same series with operator coefficients on the right converges absolutely and cancels, giving $\Phi(f)=0$. Apply this to $p(s)^4$ cut off within distance $\eta$ of the finite spectrum, using smooth cutoffs with derivatives of order $k$ bounded by $C_k\eta^{-k}$. They converge after multiplication by $p^4$ to $p^4$ in $C^3$, since $p^4$ vanishes to order at least four. Thus $p(T)^4=0$. Decomposing by the relatively prime factors of this polynomial gives generalized eigenspaces for finitely many unimodular roots (the other factors are invertible). On each, power boundedness of $T$ kills the nilpotent part by the binomial formula. This would imply $p(T)=0$, contrary to [(9.5.22)](#equation-selecting-a-regular-boundary-scale-without-an-a-boundary-spectral-argument).

Choose $\bar\zeta$ in the spectrum with $p(\bar\zeta)\ne0$. It is a boundary spectral point and hence an approximate eigenvalue. For example invert at exterior points tending to it, and normalize approximate maximizing vectors for the diverging resolvents. A diagonal choice in the quotient gives a subsequence of analytic unit vectors $y_j$ with both adjoint errors tending to zero and $\|(M_{Z_j}^*-\bar\zeta)y_j\|\to0$. Explicitly represent unit quotient vectors with defects tending to zero, and choose from each sequence a sufficiently late component of norm at least $1/2$, with all errors small before normalization. Since $|Z_j|=1$ on the circle, the convergence of the pairing with $y_j$ implies the second line of [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement). The last line follows from $p(\bar\zeta)\ne0$, the finite list and folding. This proves [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement).

The result selects one regular scale from a given finite set of exceptions. It does not by itself control a growing family of exceptions or give an estimate uniform in $L$.

<a id="proposition-uniform-inversion-on-levels-of-stable-reflections-of-bounded-bidegree"></a>

### Proposition 9.5.5. Uniform inversion on levels of stable reflections of bounded bidegree

It uses no endpoint assumption. Maintain the parent row $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le|F|\le1$ on the whole closed bidisk. For fixed nonnegative integers $d,e$ let $Q$ range over polynomials of bidegree at most $(d,e)$ nonvanishing on the **closed** bidisk. Use reflection with the stated bidegree even if the actual degrees are smaller. Write

$$
P=\frac{\widetilde Q}{Q},\qquad
 \widetilde Q=z^d w^e\overline{Q(1/\bar z,1/\bar w)},\qquad
 \beta_c(v)=\frac{c-v}{1-\bar c v}.
$$

 Then for all disk automorphisms $\psi$ there are algebra solutions

<a id="equation-uniform-inversion-on-levels-of-stable-reflections"></a>

$$
FG+\psi(P)Y=1,\qquad
    \|G\|_\infty,\ \|Y\|_\infty\le C(m,\delta,d,e).
\tag{9.5.24}
$$

 In particular, no bound on the condition number of $Q$ is required. Since $Q-\bar c\widetilde Q$ is again stable and its reflection is $\widetilde Q-cQ$, it suffices to treat $P$ at zero level. For $e=0$ this is disk division modulo a product of $d$ automorphisms as in [Proposition 9.5.3(i)](#part-two-variable-inner-functions-from-products-a-basic-class-without-the-endpoint-hypothesis). We assume $e\ge1$.

The inputs are [Proposition 9.5.1](#proposition-uniform-division-on-moving-levels), [Proposition 9.5.2](#proposition-disk-rows-of-unbounded-length-as-auxiliary-generators) and [Proposition 9.5.4](#proposition-selecting-a-regular-boundary-scale-without-an-endpoint-hypothesis). The first two inputs use disk interpolation and disk corona. The third gives localization without postulating physical concentration of an arbitrarily selected adjoint vector.

<a id="part-uniform-inversion-on-levels-of-stable-a-symmetric-product-bound"></a>

#### (i) A symmetric product bound

Consider a multiset $b_1(z),\ldots,b_e(z)$ in the closed disk for $|z|\le1$, unimodular on the circle, given by a monic polynomial in the root variable with rational coefficients analytic on the closed disk. Assume the coefficients have a common denominator and numerators of degrees at most $d$, including that denominator. No analytic labeling is needed. For all $\gamma\in\mathbb D$ the functions

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound"></a>

$$
R_\gamma(z,w)=
                      \prod_{k=1}^e\beta_\gamma(w b_k(z))
\tag{9.5.25}
$$

 admit inverses modulo $F$ with **both** budgets bounded by a constant depending only on $m,\delta,d,e$. Symmetry and nonvanishing of the denominator show that these are algebra inner functions. The same uniform conclusion holds for a bounded number of products of [(9.5.25)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound) by multiplying identities modulo $F$.

Here is the power argument establishing the bound. For any $\alpha\in\mathbb D$,

$$
D_\alpha(z)=\prod_k\beta_\alpha(b_k(z))
$$

 is a finite Blaschke product of degree at most $d$, including unimodular constants. Indeed the numerator after clearing the common denominator has degree at most $d$, and the denominator is nonzero throughout the closed disk. The same degree conclusion holds after precomposing by any disk automorphism.

Fix $0<|\lambda|<1$. We claim that

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound-2"></a>

$$
h_{n,\lambda}(z)=\prod_k(b_k(z)^n-\lambda),
                        \qquad n\ge1
\tag{9.5.26}
$$

 has no zero local uniform limit after arbitrary precompositions. Suppose this fails, absorbing the precomposition into the multisets, and take $|z|\le1/2$. Some $v=b_k(z)$ has $|v^n-\lambda|=o(1)$ uniformly in the sense of the minimum. Then some $n$-th root $\alpha$ of $\lambda$ satisfies $\rho(v,\alpha)=o(1)$, for disk pseudohyperbolic distance. In fact one can write $v=\alpha\exp(\log(v^n/\lambda)/n)$ using the branch of log near 1, and $1-|\alpha|\ge(1-|\lambda|)/n$. Thus $|D_\alpha(z)|=o(1)$.

By Schwarz-Pick, such a root has $|D_\alpha(0)|\le3/4$ for all sufficiently late instances. The list of these candidates has bounded size, uniformly in $n$. Indeed some $b_k(0)$ has distance at most $(3/4)^{1/e}$ from $\alpha$. A fixed pseudohyperbolic disk around any such $\alpha$ has Euclidean diameter at most $C_e(1-|\alpha|)$ for this radius. Equivalently, $\rho(u,\alpha)\le r<1$ implies $|u-\alpha|\le 2r(1-|\alpha|)/(1-r)$. Also $1-|\alpha|\le\log(1/|\lambda|)/n$. Distinct roots have mutual Euclidean distance at least $c_\lambda/n$, so each $b_k(0)$ allows boundedly many. Multiplying $D_\alpha$ over the candidate list would give finite Blaschke products of bounded degree tending uniformly to zero on the half disk. Passing to limits of their individual disk factors gives a contradiction. This proves the claim.

By [(9.5.8)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2), applied to [(9.5.26)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound-2) divided by $2^e$, these disk functions are uniformly invertible modulo $F$. Indeed if the quantity $r$ of [(9.5.8)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2) were zero one could recenter disks of radii tending to one to get the excluded limit. Equivalently apply just the scalar packing and interpolation argument there. We use this conclusion only for fixed $\lambda$.

If the budgets for [(9.5.25)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound) were unbounded, choose a sequence with budgets tending to infinity. As in [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers), take a character $\chi$ on $\ell^\infty(A(\mathbb D^2))$ killing the parent entries and $(R_{\gamma_j})$. We pass first to subsequences on which the scalar parameters used below converge. Such a character cannot be supported at a single index, since each individual parent has an inverse. Thus it takes the ordinary limit on convergent scalar sequences.

For **any** positive integers $n_j$, applying $\chi$ to the coefficients of $\prod_k(X-b_{j,k}^{n_j})$ gives a monic polynomial all of whose roots have modulus zero or one. Roots outside the unit disk are excluded by pointwise bounded inverses at every fixed $|X|>1$. Interior nonzero roots are excluded by [(9.5.26)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound-2). Also $|\chi((w^{n_j}))|\in\{0,1\}$ by [(9.5.2)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers). Thus the same root conclusion holds for the polynomial with roots $w^{n_j}b_{j,k}^{n_j}$, by homogeneity of its coefficients. For $n_j=1$, zero is excluded too, since $w$ and $\prod b_{j,k}$ are uniformly invertible modulo $F$, by the coordinate inverse and the bounded degree disk factorization.

If $\gamma_j\to0$, [(9.5.25)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound) differs in norm by $o(1)$ from $(-w)^e\prod b_{j,k}$, which is impossible. Otherwise pass to a subsequence with $|\gamma_j|$ bounded below and choose $n_j$ as in [(9.5.3)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers-2) so that $\gamma_j^{n_j}$ tends, on a further subsequence, to a point in the open punctured disk. The identity

$$
\prod_k\big((w b_{j,k})^{n_j}-\gamma_j^{n_j}\big)
   = R_{\gamma_j}\prod_k D_{n_j,\gamma_j}(w b_{j,k})
$$

 uses the disk polynomial quotient of [(9.5.3)](#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers-2), of norm at most two. The last product is symmetric, analytic and uniformly bounded. After application of $\chi$ the left side is nonzero and the right side is zero. This proves the symmetric product bound.

<a id="part-uniform-inversion-on-levels-of-stable-boundary-levels-and-a-finite-exceptional-set"></a>

#### (ii) Boundary levels and a finite exceptional set

Use $q(z)=Q(z,0)$. For $|z|=1$ factor

$$
Q(z,w)=q(z)\prod_{i=1}^e(1-a_i(z)w),\qquad |a_i(z)|<1 .
$$

 In fact the reciprocal-root multiset is defined throughout the closed disk, allowing zeros in the list. With $\tau(z)=(-1)^e z^d\overline{q(1/\bar z)}/q(z)$, on $|z|=1$ we have

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional"></a>

$$
P(z,w)=\tau(z)\prod_i\beta_{\overline{a_i(z)}}(w).
\tag{9.5.27}
$$

 In particular $P(z,0)$ has modulus strictly below one on the closed disk by the maximum principle. For $t\in\{1,-1\}$ define

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-2"></a>

$$
\frac{tQ(z,w)-\widetilde Q(z,w)}
        {tQ(z,0)-\widetilde Q(z,0)}
                    =\prod_k(1-b_{t,k}(z)w).
\tag{9.5.28}
$$

 The denominator does not vanish. For $|z|=1$ these are the reciprocals of the boundary level points of the degree $e$ Blaschke product [(9.5.27)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional), all distinct by strict angular monotonicity and nonvanishing angular derivative. For $|z|<1$ there are no roots with $|w|<1$, by the maximum principle. Consequently [(9.5.28)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-2) gives multisets as in [Proposition 9.5.5(i)](#part-uniform-inversion-on-levels-of-stable-a-symmetric-product-bound).

We will apply [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement) with a list of at most $L(d,e)$ points. The following details explain the list and the uniformity after recentring. The roots $a_i,b_{t,k}$ are defined by monic equations over $\mathbb C(z)$ of bounded degrees. For these equations include all coefficient poles and the zeros and poles of discriminants of their square-free parts. Include the poles of the latter coefficients as well. Repeated factors of an equation are allowed. The square-free part can be computed by dividing by the gcd with its derivative over $\mathbb C(z)$ and making the result monic. The number of rational operations and the degrees of the resulting numerators and denominators are bounded in terms of $d,e$, since the degrees in the root variable decrease in the Euclidean algorithm and the input degrees are bounded. Away from this finite list the distinct roots have analytic labels on any simply connected disk there, by the simple root theorem and continuation. Multiplicities are locally constant by the original equation. Include the reflected list under $z\mapsto1/\bar z$ to label also $a_i^\sharp(z)=\overline{a_i(1/\bar z)}$ near a circle arc.

For the following functions of these local branches,

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-3"></a>

$$
\tau,\quad b_{t,k},\quad 1-a_i^\sharp b_{t,k},
\tag{9.5.29}
$$

 include all zeros and poles of every **nonzero** coefficient of their monic equations, including zeros and poles at infinity. Use the polynomial having all the indicated values as its roots, for each of the three types and each $t$ where relevant. The last polynomial is obtained by multiplying over all pairs $(i,k)$, so its coefficients are separately symmetric in the two lists. Their degrees as rational functions of $z$ are bounded in terms of $d,e$, by the elementary symmetric polynomial theorem, with only boundedly many terms of bounded degree. No root type has an identically vanishing constant coefficient because on the unit circle every value in [(9.5.29)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-3) is nonzero. Include $\infty$ too. This finishes the original exceptional list.

Write $Z=Z_j(z)$ for the charts of [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement). On a fixed sufficiently small disk about the limiting circle point $\zeta$, all the equations now admit the stated local labels and coefficient bounds **relative to their values at** $\zeta$. In fact each nonzero rational coefficient in [(9.5.29)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-3) is composed with $Z_j^{-1}$. Its finite zeros and poles stay a fixed distance from $\zeta$, and their total number with multiplicities is bounded. Factoring the rational function gives uniform upper and lower comparison with its value there. Reflection is compatible with the change of chart.

Here is an elementary justification of relative derivative control for any branch $v$ in [(9.5.29)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-3). In its equation $\sum_{k=0}^l c_k(Z)v^k=0$ two terms must have comparable modulus, within a factor $l$, by considering the largest term. Thus $|v|$ lies in one of boundedly many intervals with bounded endpoint ratio, centered geometrically at

$$
(|c_p(\zeta)|/|c_q(\zeta)|)^{1/(q-p)},\qquad p<q,
$$

 using the coefficient comparisons for the nonzero terms. A connected component of their union still has bounded endpoint ratio. By continuity the modulus stays in a single such component. Cauchy's estimate on a smaller disk now gives

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-4"></a>

$$
|v(Z)-v(\zeta)|\le C |Z-\zeta|\,|v(\zeta)| .
\tag{9.5.30}
$$

 The constant may depend on the positive separation in [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement), which need only hold on this particular subsequence. No assumption of a uniformly simple root or of a fixed lower bound for $1-|a_i|$ is made.

<a id="part-uniform-inversion-on-levels-of-stable-matching-a-moving-zero-locally"></a>

#### (iii) Matching a moving zero locally

Suppose [(9.5.24)](#equation-uniform-inversion-on-levels-of-stable-reflections) fails at zero level. Apply [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement) with $J=P$ and the preceding lists. In the chart variable write $a_i,b_{t,k},P$ also for the corresponding composed functions. At $Z=\zeta$ choose for each $i$ a sign $t_i$ and a branch $b_i=b_{t_i,k_i}$ such that

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally"></a>

$$
|1-\overline{a_i(\zeta)} b_i(\zeta)|
                              \le 5(1-|a_i(\zeta)|).
\tag{9.5.31}
$$

 Indeed write $r=|a_i(\zeta)|$. The arc about the direction of $\overline{a_i(\zeta)}$ with angular half-width $2\arctan(2(1-r)/(1+r))\le4(1-r)$ has Poisson mass $2\arctan(2)/\pi>1/2$ at that zero. This follows by integrating the Poisson kernel using $\tan(\theta/2)$. If the zero is 0 choose any direction. The argument of its Blaschke factor increases by more than $\pi$ on the arc. Every other factor has nonnegative argument increase, so the slice takes at least one of the values $1,-1$ there. That level point is $1/b_i(\zeta)$, giving [(9.5.31)](#equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally). Selections may repeat.

Set $\gamma_i=\overline{a_i(\zeta)}b_i(\zeta)\in\mathbb D$. By [(9.5.30)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-4) applied to the last type of [(9.5.29)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-3), and by [(9.5.31)](#equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally), on a fixed arc about $\zeta$ we have

$$
|\overline{a_i(Z)}b_i(Z)-\gamma_i|
                        \le C |Z-\zeta|(1-|\gamma_i|).
$$

 For $|b|=1$, $\beta_{\gamma}(w b)=b\beta_{\gamma/b}(w)$. Also for $u,v\in\mathbb D,\ |w|\le1$,

$$
|\beta_u(w)-\beta_v(w)|
                       \le 2|u-v|/(1-|v|),
$$

 by putting over the denominator $1-\bar v w$ and using $|\beta_u|\le1$. Consequently on a fixed arc and uniformly in $w$ on the closed disk,

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally-2"></a>

$$
\left|\prod_i\beta_{\gamma_i}(w b_i(Z))-\theta P(Z,w)\right|
                     \le C_1|Z-\zeta|,
       \qquad \theta=\frac{\prod_i b_i(\zeta)}{\tau(\zeta)} .
\tag{9.5.32}
$$

 This uses [(9.5.30)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-4) on $b_i,\tau$ and telescoping products of contractions. Each selected factor is analytic and contractive for $Z$ on the inside of the fixed neighborhood and $|w|<1$, by [(9.5.28)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-2). The estimate [(9.5.32)](#equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally-2) itself is needed only on the circle in $Z$.

<a id="part-uniform-inversion-on-levels-of-stable-restoring-the-other-branches"></a>

#### (iv) Restoring the other branches

Form the global symmetric product

$$
H=\prod_{i=1}^e\prod_{k=1}^e
                         \beta_{\gamma_i}(w b_{t_i,k}(Z)).
$$

 By [Proposition 9.5.5(i)](#part-uniform-inversion-on-levels-of-stable-a-symmetric-product-bound) it is uniformly invertible modulo the parent. On the local neighborhood remove from each inner product the one labeled factor used in [(9.5.32)](#equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally-2). The remaining product $V$ is analytic and bounded by one on the local inside, continuous up to the boundary for each fixed instance. We need an algebra multiplier uniformly close to $V$ on the concentrating part.

Choose a smooth cutoff $\chi_0$ of the chart variable equal to one about $\zeta$, supported in the fixed neighborhood. On the disk put

$$
U(Z,w)=\frac1\pi\int_{\mathbb D}
       \frac{(\bar\partial\chi_0)(s)V(s,w)}{Z-s}\,dx_s\,dy_s,
 \qquad  L=\chi_0 V-U+U(\zeta,w).
$$

 The cutoff products are defined by zero outside the neighborhood. The Cauchy transform is continuous on the closed bidisk, analytic in $w$, bounded by a constant depending only on the cutoff, and solves the indicated $\bar\partial$ equation in $Z$. Continuity follows by the uniform local integrability of the kernel and continuity away from the diagonal. Near $\zeta$, $U$ is uniformly Lipschitz in $Z$ since the support of the derivative is separated. Thus $L$ is in the bidisk algebra, uniformly bounded, and $|V-L|\le C_2|Z-\zeta|$ near $\zeta$. Composing with the chart returns an algebra function in the original variables. We have proved

<a id="equation-uniform-inversion-on-levels-of-stable-reflections-restoring-the-other-branches"></a>

$$
|H-\theta P L|\le C_3|Z-\zeta|
                                     \quad\text{on }\mathbb T^2
\tag{9.5.33}
$$

 by [(9.5.32)](#equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally-2) locally and boundedness off a smaller arc.

For the vectors $y_j$ of [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement), multiplication adjoints are compressions of conjugate multipliers. Hence [(9.5.33)](#equation-uniform-inversion-on-levels-of-stable-reflections-restoring-the-other-branches) gives

$$
\|M_H^*y_j\|\le \|L\|_\infty \|M_P^*y_j\|
          + C_3\|(Z_j-\zeta)y_j\|_{L^2(\sigma_j)}\longrightarrow0.
$$

 But $\|M_F^*y_j\|\to0$ also. Taking adjoints in the bounded identities for $F,H$ contradicts $\|y_j\|=1$. This proves [(9.5.24)](#equation-uniform-inversion-on-levels-of-stable-reflections).

<a id="part-uniform-inversion-on-levels-of-stable-consequences-and-limits-of-the-argument"></a>

#### (v) Consequences and limits of the argument

By [(9.5.1)](#equation-uniform-division-on-moving-levels)–[(9.5.6)](#equation-uniform-division-on-moving-levels-conditional-inverses-for-the-actual-laws) all the nonzero level power conclusions and the origin-law conditional inverse for $P(0,0)=0$ apply. The constant is independent of the parent coefficients, the auxiliary coefficients and the measure. It can depend on both degrees $d,e$. The proof does not assert that its cost at zero is one under $S_z\le1$. In particular it does not give unrestricted approximation, strictness at the endpoint, or a uniform bound as the two degrees grow.

<a id="lemma-sharp-stable-reflection-costs-assuming-the-non-strict-endpoint"></a>

### Lemma 9.5.6. Sharp stable reflection costs assuming the non-strict endpoint (conditional)

Work with the same $m,\delta,d,e,F,Q,P$ as [Proposition 9.5.5](#proposition-uniform-inversion-on-levels-of-stable-reflections-of-bounded-bidegree). Assume $S_z\le1$ for the parent class. Then

<a id="equation-sharp-stable-reflection-costs-assuming-the-non"></a>

$$
\mathcal S(\{\psi(P):Q\text{ as there},\
                     \psi\in{\rm Aut}(\mathbb D)\})\le1,
\tag{9.5.34}
$$

 with equality if uniform division by the parents fails. Here $\mathcal S$ is the limiting cost of the auxiliary coefficient with uniform finite primary budget for each fixed slack. The proof uses [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) and the packing argument after [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) for the disk coordinates, and the arguments [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non)–[(9.5.17)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-3). No normality statement for the whole scalar multiplier algebra is required.

Work throughout with regular probabilities $\sigma_j$ and singular sequences $x_j$, meaning bounded analytic vectors with $\|M_{F_j}^*x_j\|\to0$. Dimensions in this argument are fixed unless indicated. For an inner function $P$ put

$$
h_P(x)=\bar P x-M_P^*x,\qquad
        d_P(x)=\|h_P(x)\|^2=\|x\|^2-\|M_P^*x\|^2 .
$$

 The two expressions concern physical $L^2$ and the analytic closure, respectively. By the criterion of [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors) and the passage to regular probabilities after [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4), it suffices to show $d_P(x)\to0$ on all such sequences. We absorb $\psi$ in the stable denominator as in [(9.5.24)](#equation-uniform-inversion-on-levels-of-stable-reflections). The case $e=0$ follows from [(9.5.18)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-4).

<a id="part-sharp-stable-reflection-costs-assuming-the-a-matrix-realization-of-the-boundary-roots"></a>

#### (i) A matrix realization of the boundary roots

Use the roots $b_k=b_{t,k}$ from [(9.5.28)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-2) for one fixed sign. There is a rational matrix $B$ of size $e$, analytic on the closed disk and unitary on the circle, with characteristic polynomial $\prod_k(X-b_k(z))$. For clarity, a construction is given here. Let $C(z)$ be the matrix of multiplication by the root variable on the monomial basis modulo this monic polynomial. For $|z|=1$ evaluation at the roots gives an invertible Vandermonde matrix $V=(b_k^l)_{k,0\le l<e}$, and $VC=\operatorname{diag}(b_k)V$. Hence $G=V^*V$ is positive definite and $C^*GC=G$ there. The entries of $G$ on the circle are rational without circle poles, by the power sums for positive and negative exponents, using the unimodular roots.

One can write $G=S^*S$ there with $S,S^{-1}$ rational and analytic on the closed disk. First obtain a rational factor free of poles and determinant zeros on the circle by triangular elimination. A positive scalar rational pivot on the circle has the form $|s|^2$ with $s$ rational, by pairing the divisor under reflection in the circle, including 0 and infinity. Indeed reflection fixes the rational function after conjugation, the total multiplicities on either side balance separately, and the remaining scalar ratio on the circle is positive. Taking the first row $s,\,G_{1,2:e}/\bar s$ on the circle leaves the positive Schur complement. Continue inductively. Clear interior poles of the resulting factor by scalar Blaschke factors on the left. At any remaining interior determinant zero $a$, rotate the rows by a constant unitary to make one row vanish there, then divide that row by $\beta_a$. This removes one determinant zero without adding poles or changing the boundary Gram matrix. The process is finite. Now $B=S C S^{-1}$ has the asserted properties, and is contractive on the closed disk. No uniform bound on $S$ or its inverse is used.

<a id="part-sharp-stable-reflection-costs-assuming-the-powers-of-the-matrix-on-singular-vectors"></a>

#### (ii) Powers of the matrix on singular vectors

For $v=(v_1,\ldots,v_e)$ a singular sequence componentwise, we prove for $T_B=M_{B(z)}^*$

<a id="equation-sharp-stable-reflection-costs-assuming-the-non-powers-of-the-matrix-on-singular"></a>

$$
\|v\|^2-\|T_B v\|^2=o(1),\qquad
  \sup_{n\ge1}(\|T_B^n v\|^2-\|T_B^{2n}v\|^2)=o(1).
\tag{9.5.35}
$$

 In the Wold model for the scalar coordinate $z$, write $X$ for the function of $v$. By [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) applied to the fixed number of scalar entries, for every matrix disk contraction $A(z)$ of size $e$,

$$
\|M_A^*v\|^2
    =\int_{\mathbb D}\|(A(u)^*\otimes I)X'(u)\|^2
                    \log(1/|u|^2)\,dA(u)+o(1).
$$

 The measure $\|X'(u)\|^2\log(1/|u|^2)dA(u)$ has total mass $\|v\|^2+o(1)$. For any bounded fixed list of scalar disk functions, it is concentrated to within $o(1)$ on the inverse image of any fixed neighborhood of their simultaneous rescaled constant limits, as proved after [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4). One may use all possible limits over the given family, or pass to subsequences and use subsequential limits for the sequence itself. In the latter case the packing contradiction first discards a finite prefix.

Take any sequence $n\ge1$. For bounded $n$ we can take it constant on a subsequence. In a simultaneous constant limit of the entries of $B$, the matrix limit is unitary, since its determinant is a limit of degree at most $d$ disk Blaschke products by [(9.5.28)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-2), and is constant. For $n\to\infty$ write $n=e l+r,\ 0\le r<e$, with $r$ fixed on a subsequence. Use the entries of $B,B^l$. At any simultaneous constant limit $U,C_0$, $U$ is again unitary and the contraction $C_0$ has all eigenvalues in $\{0\}\cup\mathbb T$. Indeed an eigenvalue $0<|\lambda|<1$ would give a zero rescaled limit of $\det(B^l-\lambda I)$, excluded by [(9.5.26)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound-2). The unimodular eigenspaces of a contraction reduce it, by equality in the norm inequality. On their orthogonal complement the remaining operator is nilpotent of order at most $e$. Thus $C_0^e$ is unitary on one summand and zero on the other. As $U$ commutes with $C_0$, it preserves this splitting. In particular $C_0^e U^r$ and its square have adjoints of identical norm on each vector. This explains why the exponent $l$ is used, since information on the spectrum of a single power would not remove its possible nilpotent part.

The limits just described enforce the two norm comparisons in [(9.5.35)](#equation-sharp-stable-reflection-costs-assuming-the-non-powers-of-the-matrix-on-singular) by continuity of the finite matrix products and the energy concentration, using $B^n=(B^l)^e B^r$. More explicitly, on any sufficiently small fixed neighborhood of the compact set of constant limits the differences of the relevant positive matrices are arbitrarily small in operator norm. Its complement has energy $o(1)$. First take the sequence limit and then the neighborhood tolerance to zero. This proves [(9.5.35)](#equation-sharp-stable-reflection-costs-assuming-the-non-powers-of-the-matrix-on-singular).

<a id="part-sharp-stable-reflection-costs-assuming-the-from-matrix-powers-to-the-symmetric-product"></a>

#### (iii) From matrix powers to the symmetric product

The matrix $W=w B(z)$ is inner on the bidisk. Its multiplier is an isometry. The two comparisons [(9.5.35)](#equation-sharp-stable-reflection-costs-assuming-the-non-powers-of-the-matrix-on-singular) hold for $T_W$, by telescoping with the scalar powers in $w$ as in [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non)–[(9.5.16)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-2). Indeed all intermediate vectors are still singular componentwise, by commutation with the parent adjoints. The Wold proof of [(9.5.17)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-3) works for this isometry, so uniformly in $\gamma\in\mathbb D$,

<a id="equation-sharp-stable-reflection-costs-assuming-the-non-from-matrix-powers-to-the-symmetric"></a>

$$
\|M_{\beta_\gamma(W)}^*v\|^2
                                      =\|v\|^2+o(1).
\tag{9.5.36}
$$

 The rational functional calculus uses a scalar parameter and commuting polynomials in the one matrix $W$.

The same conclusion holds for the scalar determinant

$$
\det\beta_\gamma(W)
                       =\prod_k\beta_\gamma(w b_k(z)).
$$

 Here is a direct justification of taking the determinant. Tensor a scalar singular vector with the unit alternating tensor in $(\mathbb C^e)^{\otimes e}$. Apply the multiplier adjoint matrix on one tensor factor at a time, each time on the same analytic Hilbert space and leaving the other finite factors unchanged. At each step the squared norm changes by $o(1)$ by [(9.5.36)](#equation-sharp-stable-reflection-costs-assuming-the-non-from-matrix-powers-to-the-symmetric) and all components are still singular. The scalar multiplier adjoints of the entries commute. The alternating tensor is therefore carried into itself times the determinant of the transposed adjoint matrix of entries, which is the adjoint of the determinant multiplier. This proves $d_{R_\gamma}(x)=o(1)$ for [(9.5.25)](#equation-uniform-inversion-on-levels-of-stable-reflections-a-symmetric-product-bound) from [(9.5.28)](#equation-uniform-inversion-on-levels-of-stable-reflections-boundary-levels-and-a-finite-exceptional-2). It follows for the product $H$ in [(9.5.33)](#equation-uniform-inversion-on-levels-of-stable-reflections-restoring-the-other-branches) by boundedly many successive applications.

<a id="part-sharp-stable-reflection-costs-assuming-the-selecting-a-scale-with-positive-loss"></a>

#### (iv) Selecting a scale with positive loss

We give the adaptation of [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement) needed here. Suppose $\|x_j\|=1,\ \|M_{F_j}^*x_j\|\to0,\ d_{P_j}(x_j)\ge c>0$. For any lists of at most $L$ points there exist a subsequence, charts $Z_j$, a regular point $\zeta$ as in [(9.5.19)](#equation-selecting-a-regular-boundary-scale-without-an-statement), and singular unit vectors $y_j$ physically concentrated at $Z_j=\zeta$ as there, with

<a id="equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss"></a>

$$
d_{P_j}(y_j)\ge c'>0.
\tag{9.5.37}
$$

 This assertion works for arbitrary scalar algebra inner $P_j$.

Use the charts and weights of [(9.5.20)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale). Write $A_i=\xi_i D_i$, and note that in fact $\sum_i|A_i|\le C_L$ by the same two geometric series. For each instance take a finite initial list so large that

$$
\sum_i\int |A_i|^2 |h_P(x)|^2\,d\sigma
                                            \ge c_L c/2 .
$$

 Indeed the lower bound in [(9.5.20)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale) holds on the circle off finitely many points by the same argument, and the probability is regular.

Every signed sum $s=\sum_i\varepsilon_i A_i$, $\varepsilon_i=\pm1$, has norm uniformly bounded. There is a scalar disk Blaschke product $\Theta$ with zeros among 0 and the chart centers $a_i$, with bounded multiplicity per chart, for which $\Theta\bar s$ on the circle extends to a uniformly bounded disk algebra function. To see this, each $A_i$ for $i\ne0$ has denominator $(1-\bar a_i z)^{L+3}$ and numerator of degree at most $L+2$, allowing common factors, and $A_0$ is polynomial of degree at most $L+1$. Clear the reflected poles separately by corresponding Blaschke factors. The analytic extension has the same boundary norm.

These products have no constant rescaled limits of modulus less than one. First, the zeros are on a bounded number of hyperbolic geodesics so the angular argument of [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples) excludes nonzero interior constants. Second, the zeros satisfy

$$
\sup_{u\in\mathbb D}\sum_\alpha
                        (1-\rho(u,\alpha)^2)\le C'_L .
$$

 Indeed for a radial chain of depths $t=2^{-k}$ each term is bounded by $4\min((1-|u|)/t,t/(1-|u|))$, using the disk formula and $|1-\bar\alpha u|\ge\max(t,1-|u|)$. Equivalently the chains split into a bounded number of uniformly interpolating groups by coloring as in [(9.5.5)](#equation-uniform-division-on-moving-levels-closure-and-examples). For a direct exclusion of a local zero limit, after any recentering there are at most $C''_L$ zeros of modulus below $3/4$. Some point of the half disk stays a uniform distance from all these zeros by the area bound. At that point all pseudohyperbolic distances are bounded below, so the sum of their negative logarithms is bounded by the displayed estimate. Thus a locally uniform zero limit is impossible.

It follows from [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) and the packing argument that $\|\bar\Theta x-M_\Theta^*x\|=o(1)$. The same holds for $M_P^*x$, another singular sequence. Multiplying by $\Theta\bar s$ and projecting shows

$$
\|M_s^*x-\bar s x\|
       +\|M_s^*M_P^*x-\bar s M_P^*x\|=o(1)
$$

 uniformly in the signs. By commutation, $h_P(M_s^*x)=\bar s h_P(x)+o(1)$. Taking expectations of squared norms for independent signs gives

<a id="equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss-2"></a>

$$
\sum_i d_P(M_{A_i}^*x)
              =\sum_i\int |A_i|^2|h_P(x)|^2\,d\sigma+o(1)
              \ge c_L c/2+o(1).
\tag{9.5.38}
$$

 All sums here are finite with no uniform cardinality assumption. A bounded squared sum of the main terms follows from [(9.5.20)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale), so the norm errors give the stated squared errors.

Select $v$ as the normalization of $M_{\xi_i}^* x$ on one chart as in [(9.5.21)](#equation-selecting-a-regular-boundary-scale-without-an-analytic-selection-of-a-scale-2), now using [(9.5.38)](#equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss-2) in the last sum. More precisely the total squared norms are bounded and the sum of their squared parent errors is $o(1)$. The components with relative error above a sufficiently slowly decreasing threshold have total squared norm $o(1)$. Their contribution to [(9.5.38)](#equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss-2) is $o(1)$ since $\|D_i\|$ is uniformly bounded. Thus the normalized selection is singular and has $d_P(M_{D_i}^*v)$ bounded below.

Pass to a subsequence on which the folded chart parameters converge as in [(9.5.22)](#equation-selecting-a-regular-boundary-scale-without-an-a-boundary-spectral-argument). Write $Z$ for the selected chart, $D(z)=p_j(Z(z))$ for its corresponding polynomial expression, and $p_j\to p$ uniformly on the circle. Take weak limits

$$
Z_*(|v|^2\sigma)\to\mu,\qquad
               Z_*(|h_P(v)|^2\sigma)\to\nu.
$$

 For each fixed analytic polynomial $q$, and also for $q=p_j$, one has

$$
M_{q(Z)}^*v=\overline{q(Z)}v+o(1),\qquad
   h_P(M_{q(Z)}^*v)=\overline{q(Z)}h_P(v)+o(1).
$$

 This follows from [(9.5.18)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-4) for the automorphism, iterating a fixed number of times or applying it to its bounded powers, on $v$ and $M_P^*v$. Thus $\int|p|^2d\nu>0$, and $\nu\le\mu$ by the contraction $h_P$ tested on these vectors for fixed $q$. Every nonnegative continuous test on the circle is uniformly approximable by such $|q|^2$ by approximating its square root with a Laurent polynomial and shifting by a monomial.

Choose $\eta>0$ sufficiently small that $\int|p|^2d(\nu-\eta\mu)>0$. The support of the positive part of this signed measure contains some $\zeta$ with $p(\zeta)\ne0$. In every neighborhood there is a nonnegative continuous function $f$ supported there with $\int f\,d\nu>\eta\int f\,d\mu$, by regularity. Its $\mu$-integral is positive. For shrinking neighborhoods, approximate $f$ by $|q|^2$ as above with errors arbitrarily small relative to that integral and to the strict margin. For each fixed choice take sufficiently late members and normalize $M_{q(Z)}^*v$. Diagonal selection gives singular unit vectors physically concentrating at $\zeta$ with loss at least $\eta/2$. The limit of the physical squared distance for each polynomial is $\int |s-\zeta|^2|q|^2d\mu/\int|q|^2d\mu$, which can be made arbitrarily small by the choices just specified. Since $p(\zeta)\ne0$, the point is separated from the exceptional list after recentering. This proves [(9.5.37)](#equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss).

<a id="part-sharp-stable-reflection-costs-assuming-the-conclusion"></a>

#### (v) Conclusion

Apply [(9.5.37)](#equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss) with the exceptional lists for the stable reflections. Make $H,L,\theta$ as in [(9.5.32)](#equation-uniform-inversion-on-levels-of-stable-reflections-matching-a-moving-zero-locally-2)–[(9.5.33)](#equation-uniform-inversion-on-levels-of-stable-reflections-restoring-the-other-branches). All estimates in those steps use only the separated regular point and physical concentration. In addition $M_P^*y$ is physically concentrated there in the unnormalized sense. Indeed $M_Z^*y-\bar\zeta y=o(1)$ by projection, so the same relation holds with $y$ replaced by $M_P^*y$, by commutation. Expanding the squared physical distance using the pairing proves the assertion. Since $|L|\le1+C|Z-\zeta|$ on the torus by its approximation to $V$,

$$
\|M_H^*y\|\le \|M_L^*M_P^*y\|+o(1)
                   \le \|M_P^*y\|+o(1).
$$

 The left side tends to one by [Lemma 9.5.6(iii)](#part-sharp-stable-reflection-costs-assuming-the-from-matrix-powers-to-the-symmetric-product). This contradicts [(9.5.37)](#equation-sharp-stable-reflection-costs-assuming-the-non-selecting-a-scale-with-positive-loss) and proves [(9.5.34)](#equation-sharp-stable-reflection-costs-assuming-the-non).

Consequently [(9.5.15)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non)–[(9.5.18)](#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non-4) and [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2)–[(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) extend to these bounded bidegree reflections, and bounded expression sizes formed from them, under the hypothesis stated in each result. In particular the moving projection and all-radii estimates now apply in these Wold models as well. The proof uses bounded $d,e$ in several places. It does not establish $S_z\le1$ or exclude failure at equality.

<a id="proposition-scalar-factors-at-all-projection-heights"></a>

### Proposition 9.5.7. Scalar factors at all projection heights (conditional)

Assume for pairs $S_z\le1$ at the prescribed parent gap $\delta$ and $d>0$ in [(8.6.18)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2). The latter says that even [(8.6.16)](delayed-division-and-powers.md#equation-two-nearby-sets-of-roots-and-inverse-quantifiers) fails. It is **not** a consequence established here of failure of uniform inversion. The conclusions constrain this possibly smaller class of obstructions.

Use a norming sequence [(8.6.20)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4), denoting the two densities by $\sigma\in Z_1^+,\ \tau\in W_1^+$. Thus the first has strictly positive $z$ frequencies and the second strictly positive $w$ frequencies. Use normalized Haar on all circles. We have $\|\sigma\|_1=1,\ \|\sigma-\tau\|_1\to0,\ \int B\sigma\to d$. The one-sided inverses in [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual) may be adjusted to $V\in Z^2$, $U\in W^2$, with $FV=FU=1$, so that

$$
B'=\det(U,V),\qquad \|B'\|_\infty\le d+o(1),\qquad
                   \big\|B'\sigma-d|\sigma|\big\|_1=o(1).
$$

 Their norms may grow sufficiently slowly. Indeed take [(8.6.22)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-saturation-and-the-original-gap), writing $B'=B-b-c$ as in [(8.6.18)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2). Replace the old columns by $V-Jb,U+Jc$ in the notation of that argument. Below $L\ge1$ bounds the new column norms and $K\ge1$ bounds the slice columns. Choose both slowly enough that $LK\|\sigma-\tau\|_1\to0$. We can and do take $K$ slowly enough for products with the first-norm phase error to vanish as needed. No common upper bound on the adjusted one-sided inverses is being assumed.

<a id="part-scalar-factors-at-all-projection-heights-a-quadratic-upgrade"></a>

#### (i) A quadratic upgrade

For $\mu=(|\sigma|+|\tau|)dm_2/(1+\|\tau\|_1)$ there is $\rho\to0$ such that

<a id="equation-scalar-factors-at-all-projection-heights-a-quadratic-upgrade"></a>

$$
\left|\int FG\,d\mu\right|
                   \le\rho\|G\|_{L^2(\mu)}\qquad(G\in A^2).
\tag{9.5.39}
$$

 In fact $B'FG=\det(G,V)+\det(U,G)$. Against $\sigma$ the first term vanishes and in the second term one can subtract $\tau$. With $m=d\mu/dm_2$, the error is bounded by $L\|G\|_{L^2(\mu)}(\int|\sigma-\tau|^2/m)^{1/2}$. Take $L^2\|\sigma-\tau\|_1=o(1)$. Also $|B'\sigma-dm|\le C m$ and its first norm tends to zero, so the same weighted Cauchy inequality proves [(9.5.39)](#equation-scalar-factors-at-all-projection-heights-a-quadratic-upgrade). Use zero quotients at zero density. This part does not need $S_z\le1$. The use of **both** densities in $m$ avoids any uniform integrability assumption on the budgeted columns.

<a id="part-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate"></a>

#### (ii) Pointwise factorization in the physical coordinate

Write $S(b,w)=P_b^z\sigma(w)$ for $b\in\mathbb D$, where $P_b$ is Poisson probability. This is analytic in $b$ for a.e. $w$. Choose $u,v\in H^2_z(L^2_w)$ with

$$
\sigma=uv,\qquad |u|^2=|v|^2=|\sigma|\text{ on the boundary},
               \qquad |v(b,w)|\le |u(b,w)| .
$$

 Use the outer square root of the outer part of each section for $u$, placing the inner part in $v$, so $S=uv$ also inside. The outer integral with positive value at zero is measurable, with both factors zero for a zero section. Fubini gives the stated Hardy membership. This uses only the physical product torus.

Fix $1/2<p<1,\ r=2p$. Let $Q_b=FG_b$ be as in [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections): $Q_b(b,w)=1$, the distance from $[0,1]$ is at most $\eta\to0$ throughout, and $\|G_b\|_\infty\le K$. Use Borel choices. Put $q_b=\mathbf1_{\{\Re Q_b\ge1/2\}}$, and let $\mathbb E_b$ denote expectation on the $z$-circle for Poisson at $b$. Write $\|\cdot\|$ for $L^2_w$ in the next estimates.

There exist $e\ge0$ on the $z$-circle with $\int e=o(1)$, and $\gamma\downarrow0$, such that, with

$$
n(\zeta)=\int|\sigma(\zeta,w)|\,dm(w),\quad
 D_b^r=\mathbb E_b[n^p+(e/\gamma)^p],\qquad \int e/\gamma\le1,
$$

 one has for $Y=u,v$

<a id="equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate"></a>

$$
\boxed{\quad \mathbb E_b\big[\|q_bY-Y(b)\|^r+
                         \|(Q_b-q_b)Y\|^r\big]\le o(1)D_b^r .\quad}
\tag{9.5.40}
$$

 All $o(1)$ are uniform in the center. In particular $\|u(b)\|,\|v(b)\|\le D_b$ and, on planar Brownian paths from zero to the circle,

<a id="equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate-2"></a>

$$
\mathbb E\sup_{b\ \mathrm{on\ path}}D_b^2\le C_p.
\tag{9.5.41}
$$

 These follow by submean and Doob's inequality with exponent $2/r>1$. Here $Y(b)$ is the actual function of $w$, independent of the first coordinate. This is stronger than identifying a constant vector in a possibly varying Wold frame.

<a id="part-scalar-factors-at-all-projection-heights-proof-of-the-fractional-estimate"></a>

#### (iii) Proof of the fractional estimate

We give the argument for $Q=Q_b$ and $Q=Q_b^2$ simultaneously, allowing $2K$ for the column $G$ with $Q=FG$. Write $B' Q=A+C$, $A=\det(G,V),\ C=\det(U,G)$. Define an analytic scalar function of $t$ by

$$
j(t)=d^{-1}\int S(t,w) A(t,w)\,dm(w).
$$

 It lies in $H^1$, by Fubini and the uniform bound at each test. Its boundary differs from $T(\zeta)=\int|\sigma Q|(\zeta,w)\,dm(w)$ by at most $e(\zeta)$, where one may take a constant depending on $d$ times

$$
\int \big(\big|B'\sigma-d|\sigma|\big|+(LK+1)|\sigma-\tau|
                                  +\eta|\sigma|\big)(\zeta,w)\,dm(w).
$$

 In fact $C$ is analytic in $w$ and $\tau$ annihilates it on almost all the $z$ sections. Also $|Q|-Q=O(\eta)$.

We claim

<a id="equation-scalar-factors-at-all-projection-heights-proof-of-the-fractional-estimate"></a>

$$
|j(b)|\le (1+o(1))N_b+
     C_d(\mathbb E_b e^p)^{1/p},\qquad N_b=\int|S(b,w)|\,dm(w).
\tag{9.5.42}
$$

 The fixed function $H(w)=P_b^z B'(w)-A(b,w)$ is analytic in $w$ and bounded by $d+o(1)+2LK$. To see the analyticity use any individual algebra inverse $G_0$ of the parent. Then $B'=\det(G_0,V)+\det(U,G_0)$, and the disk columns $G_0(b,\cdot),G(b,\cdot)$ differ by $J(b,\cdot)$ times a disk algebra scalar. Their difference paired by determinant with $V(b,\cdot)$ thus gives a disk algebra scalar, since $F(b,\cdot)V(b,\cdot)=1$. The other term remains analytic in $w$ on averaging. No norm estimate on $G_0$ is used. Now $\int S(t,w)H(w)\,dm(w)$ is analytic in $t$ with boundary modulus at most $C_d e$, by subtracting $\tau$. Apply submean of its $p$-power at $b$. This proves [(9.5.42)](#equation-scalar-factors-at-all-projection-heights-proof-of-the-fractional-estimate). Using an ordinary first power at this step would lose [(9.5.41)](#equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate-2).

The continuous subharmonic function $W(z)=\Re((-z)^p)$, cut on the positive ray as in [(38.8.11)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-a-scalar-submean-estimate), obeys $W(t)=-c_p t^p$ for $t\ge0$ and $W(z)\ge-c_p|z|^p$ everywhere, $c_p=-\cos(\pi p)>0$. Its Hölder estimate and submean therefore give

$$
\mathbb E_b T^p\le |j(b)|^p+C_p\mathbb E_b e^p
                          \le N_b^p+o(1)D_b^r .
$$

 This uses no sign assumption on $j(b)$. Take $\gamma\to0$ slowly enough as above. Consequently

$$
\|u(b)\|^r\le\mathbb E_b\|Q u\|^r
       \le (1+O(\eta))\mathbb E_b T^p\le N_b^p+o(1)D_b^r
       \le\|u(b)\|^r+o(1)D_b^r.
$$

 Here $N_b\le\|u(b)\|\|v(b)\|\le\|u(b)\|^2$. These inequalities show also that the difference between $\|u(b)\|^r$ and $\|v(b)\|^r$ is $o(1)D_b^r$. For instance divide by $D_b^r$ and use compactness of the normalized scalar norms in $[0,1]$. The same chain up to $o(1)D_b^r$ now holds for $v$.

For $Y=u,v$ the conditional mean of $QY$ is $Y(b)$. Uniform convexity of $L^r(L^2_w)$, uniformly in the probability law, proves $\mathbb E_b\|QY-Y(b)\|^r=o(1)D_b^r$. Indeed the midpoint with the mean has norm at least that of the mean, and both endpoint norms agree up to $o(D_b)$. This applies to both powers. Subtraction controls $(Q_b^2-Q_b)Y$, and $|Q_b-q_b|\le2|Q_b^2-Q_b|$. This proves [(9.5.40)](#equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate).

<a id="part-scalar-factors-at-all-projection-heights-first-norm-recovery-on-one-or-two-circles"></a>

#### (iv) First norm recovery on one or two circles

For $Y=u,v$, with the same notation,

$$
\mathbb E_b\|q_bY-Y(b)\|^2
   +\mathbb E_b\|(Q_b-q_b)Y\|^2
             \le o(1)\mathbb E_b n+C_d\mathbb E_b e.
$$

 Indeed repeat [(9.5.42)](#equation-scalar-factors-at-all-projection-heights-proof-of-the-fractional-estimate) using the ordinary mean, and use $\mathbb E_b T\le\Re j(b)+\mathbb E_b e$ instead of the fractional estimate. The Hilbert identity gives the first assertion for $QY-Y(b)$. For $v$ use $\|v(b)\|^2\ge 2N_b-\|u(b)\|^2$. As before use both powers. In particular

<a id="equation-scalar-factors-at-all-projection-heights-first-norm-recovery-on-one-or"></a>

$$
\mathbb E_b\int |q_b(\zeta,w)\sigma(\zeta,w)-S(b,w)|\,dm(w)
                     \le o(1)\mathbb E_b n_* ,
\tag{9.5.43}
$$

 where $n_*=n+e/\gamma$ has integral at most two. Use $q_b^2=q_b$ and Cauchy–Schwarz. The estimate holds with $Q_b$ in place of $q_b$ as well.

Exchange $z,w$, use $\tau$ in place of $\sigma$ and switch the sign of the determinant and the density as needed. Equivalently use the same determinant and reverse the two terms in its expansion. The phase error for $\tau$ is still small. Denote the filters by $R_c$, with indicator $r_c$. Let $b,c$ have independent laws in the open disk such that each average of the Poisson probabilities is Haar. Given them, sample $\zeta,w$ independently with those Poisson laws. All the following errors are uniform in these two laws. Write $S(b,c)=P_b^z P_c^w\sigma$ and $S(\zeta,c)=P_c^w\sigma(\zeta)$. Then

<a id="equation-scalar-factors-at-all-projection-heights-first-norm-recovery-on-one-or-2"></a>

$$
\boxed{\quad \mathbb E |q_b r_c\sigma-S(b,c)|=o(1),\quad
 \mathbb E \big|q_b r_c|\sigma|-|S(b,c)|\big|=o(1).\quad}
\tag{9.5.44}
$$

 In the second formula the outer absolute value is the absolute difference of the two nonnegative quantities. To prove this, [(9.5.43)](#equation-scalar-factors-at-all-projection-heights-first-norm-recovery-on-one-or) in both directions yields, in first norm for this joint law,

$$
q_b r_c\sigma
       = R_c(\zeta,w) S(b,w)+o(1)
       = Q_b(\zeta,w) S(\zeta,c)+o(1).
$$

 Replacement of $\tau$ by $\sigma$ costs $o(1)$ by the marginals. Average both expressions over $\zeta$, holding $b,c,w$ fixed. The latter has mean $S(b,c)$, because $S(\cdot,c)$ is analytic in $z$ and $Q_b(b,w)=1$. Thus $R_c(b,w)S(b,w)=S(b,c)+o(1)$ in first norm. Since $R_c$ lies within $\eta$ of $[0,1]$, averaging the absolute value of the first expression over $\zeta$ differs from $|R_c(b,w)S(b,w)|$ by at most $2\eta|S(b,w)|$. Consequently $f(\zeta)=Q_b(\zeta,w)S(\zeta,c)$ has $\mathbb E[\mathbb E_b|f|-|f(b)|]=o(1)$, with the outer expectation in $b,c,w$. For scalar $H^1$ functions,

$$
\mathbb E_b|f-f(b)|
            \le 2\sqrt{2\mathbb E_b|f|\,
                             (\mathbb E_b|f|-|f(b)|)} .
$$

 Factor into two $H^2$ functions of equal boundary modulus. Each conditional variance is at most $2(\mathbb E_b|f|-|f(b)|)$, by Cauchy–Schwarz and the product of the two values. Use the product difference and Cauchy–Schwarz. This proves the first identity, and the second follows from it. No choice of $b$ based on the sampled $w$ is implicit here.

<a id="part-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate"></a>

#### (v) A physical all-scale derivative estimate

Let $dA=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)$. Under the same hypotheses, for either $Y=u,v$ we have

<a id="equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate"></a>

$$
\boxed{\quad
  \int_{\mathbb D}\ell(b)
       \frac{(\int |Y'(b,w)|\,|u(b,w)|\,dm(w))^2}
                    {\|u(b)\|^2}\,dA(b)=o(1),\qquad
  \int_{\mathbb D}\ell(b)
       \frac{\|\partial_b S(b,\cdot)\|_{L^1_w}^2}
                    {\|u(b)\|^2}\,dA(b)=o(1).\quad}
\tag{9.5.45}
$$

 Use zero quotients at zeros. The second estimate follows from the first by the product rule and $|v|\le|u|$. Absolute values are **inside** the first integral in $w$. Thus the phase in this pairing may change arbitrarily with $b,w$. The statement for $\tau$ with the variables reversed holds as well.

Here is the stopping proof. The small parameter in [(9.5.40)](#equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate) is taken to zero with the sequence before the fixed stopping thresholds below go to zero. For every start $b$, [(9.5.40)](#equation-scalar-factors-at-all-projection-heights-pointwise-factorization-in-the-physical-coordinate) gives

<a id="equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-2"></a>

$$
\mathbb E_b \int |Y(\zeta,w)-Y(b,w)|\,|u(b,w)|\,dm(w)
                           \le o(1) D_b^2.
\tag{9.5.46}
$$

 For the part with $q_bY-Y(b)$ use Hölder. For $(1-q_b)Y$ use Hölder in $\zeta$ with exponents $r,r'$ after Cauchy in $w$. The first norm is at most $D_b$ and the second is $\le C\eta^{1/r'}\|u(b)\|$. Indeed at each $w$, $\mathbb E_b(1-q_b)\le2\eta$ by the mean value of $\Re Q_b$ and its upper bound $1+\eta$, and $r'>2$.

Use planar Brownian motion $B_t$ with generator $\Delta/2$ from zero until exit at time $T$. The occupation formula is $\mathbb E\int_0^T f(B_t)dt=\tfrac12\int\ell f\,dA$. Set

$$
M_t=\max(1,\sup_{s\le t}D_{B_s}),\qquad
                           \mathbb E M_T^2\le C_p .
$$

 Interior paths are continuous. The terminal values of the Hardy functions are their limits as martingales. We use two elementary bounds. First, for $0<\kappa<1$,

<a id="equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-3"></a>

$$
\mathbb E\int_0^T
    \mathbf1_{\{\|Y(B_t)\|\le\kappa M_t\}}\|Y'(B_t)\|^2dt
                         \le C_p\kappa .
\tag{9.5.47}
$$

 In fact $H=(\|Y\|^2+\epsilon^2)^{1/2}$ has $\Delta H\ge\|Y'\|^2/H$. The increasing drift $A_t=\tfrac12\int_0^t\Delta H(B_s)ds$ has bounded second moment uniformly for $\epsilon\le1$. Stop first in a compact subdisk. The second moment of $H(B_t)$ is bounded at stopping by submean, and the second moment of the martingale term is bounded by $C\mathbb E\int_0^T\|Y'(B_s)\|^2ds\le C$ using $|\nabla H|\le C\|Y'\|$ and Green. Pass by monotone convergence. Thus the left side of [(9.5.47)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-3) is bounded by $2\mathbb E[(\kappa M_T+\epsilon)A_T]$. Let $\epsilon\downarrow0$.

Second, from any interior stop $b$ to any later stop or exit,

<a id="equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-4"></a>

$$
\mathbb E_{\mathrm{path},b}\int
     \int |u(b,w)|
       \frac{|Y'(B_t,w)|^2}{|Y(B_t,w)-Y(b,w)|}\,dm(w)\,dt
                          \le o(1)D_b^2.
\tag{9.5.48}
$$

 Use the same Laplacian inequality on the scalar difference, multiplied by $|u(b,w)|$ and integrated. Bound the expected terminal value by the exit expectation in [(9.5.46)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-2) by submean. One may extend the integral to exit, apply Green at $b$, and pass to zero regularization by Fatou. This also proves the bound for random starts by the strong Markov property. Denominators at isolated zeros are harmless, with zero assigned on identically vanishing sections.

Fix $0<\lambda<\kappa$. Start at zero and begin again when $M_t$ doubles its value $R$ at the last start $b$, or when either $\|u(B_t)-u(b)\|$ or $\|Y(B_t)-Y(b)\|$ first reaches $\lambda R$. Include the segment up to exit. Then

<a id="equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-5"></a>

$$
\mathbb E\sum_{\rm starts}R^2
                                    \le C_p(1+\lambda^{-2}).
\tag{9.5.49}
$$

 Charge a completed interval to its left endpoint. For doubling intervals the charged $R$'s grow geometrically. For the other intervals sum the second moments of the martingale increments of $u,Y$, using orthogonality. The final interval costs at most $M_T^2$. Truncating at any finite count proves the bound and also rules out infinitely many starts, since $R\ge1$.

On a segment the contribution where $\|u(B_t)\|\le\kappa M_t$ is covered by [(9.5.47)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-3), since $\|Y\|\le\|u\|$ and the quotient in [(9.5.45)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate) is at most $\|Y'\|^2$. Else replace $|u(B_t,w)|$ by $|u(b,w)|$ in the numerator. In the squared estimate this costs at most $2(\lambda/\kappa)^2\|Y'(B_t)\|^2$ in addition to twice the frozen term. For the frozen term, Cauchy–Schwarz gives

$$
\left(\int|u(b,w)|\,|Y'(B_t,w)|\,dm(w)\right)^2
 \le \lambda R^2\int |u(b,w)|
    \frac{|Y'(B_t,w)|^2}{|Y(B_t,w)-Y(b,w)|}\,dm(w),
$$

 because $\|u(b)\|\le R$. Divide by $\kappa^2R^2$, use [(9.5.48)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-4), and sum by [(9.5.49)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-5). At fixed $\kappa,\lambda$ the total expected frozen term tends to zero. The limsup of the original quantity is at most $C_p(\kappa+(\lambda/\kappa)^2)$. Let $\lambda\downarrow0$ and then $\kappa\downarrow0$. This proves [(9.5.45)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate) on the entire disk.

This argument gives no bound for transporting the denominator through a $w$-dependent change of the $z$-scale. Strong concentration on a small moving subset in $w$ can still carry the full scalar derivative energy $\int\ell\|u'\|^2dA$.

<a id="part-scalar-factors-at-all-projection-heights-normalization-by-the-actual-first-norm"></a>

#### (vi) Normalization by the actual first norm

In fact

<a id="equation-scalar-factors-at-all-projection-heights-normalization-by-the-actual-first-norm"></a>

$$
\boxed{\quad \int_{\mathbb D}\ell(b)
             \frac{\|\partial_b S(b,\cdot)\|_1^2}{N_b}\,dA(b)
                                     =o(1).\quad}
\tag{9.5.50}
$$

 Here $N_b=\int|S(b,w)|dm(w)$. To justify division at low heights put $N_\epsilon=\int (|S|^2+\epsilon^2)^{1/2}dm(w)$ and $J_\epsilon=\int |S'|^2/(|S|^2+\epsilon^2)^{1/2}dm(w)$. For convenience one can first take trigonometric polynomial $\sigma,\tau$ in [(8.6.20)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4) by sufficiently accurate approximation for each test. More generally the following calculation is valid by integrating the scalar inequalities first, with distributional derivatives if necessary. One has

$$
\Delta N_\epsilon\ge J_\epsilon,\qquad
 |\nabla N_\epsilon|^2\le N_\epsilon J_\epsilon,\qquad
 \Delta\sqrt{N_\epsilon}\ge J_\epsilon/(4\sqrt{N_\epsilon}).
$$

 For a direct smooth justification, truncate the $w$ integral to sections with $\|\sigma(\cdot,w)\|_{H^1_z}\le L_0$ and add $\epsilon$ times the omitted measure to $N_\epsilon$. This bounds the derivatives on compact disks. Use the same inequalities and let $L_0\to\infty$.

Green bounds $\int\ell J_\epsilon\,dA$ by $4(1+\epsilon)$. Thus the gradient of $\sqrt{N_\epsilon}$ has bounded squared occupation integral. Its drift has bounded second moment by the argument for [(9.5.47)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate-3), using $N_b\le\|u(b)\|^2$. On the path where $N_b\le\kappa^2 M_t^2,\ b=B_t$, one has $\sqrt{N_\epsilon(b)}\le\kappa M_t+\sqrt\epsilon$. Consequently, after the two limits above, the expected occupation integral of $J_0$ on this part is $O(\kappa)$. The integrand of [(9.5.50)](#equation-scalar-factors-at-all-projection-heights-normalization-by-the-actual-first-norm) before weighting is bounded by $J_0$. On the complementary part, [Proposition 9.5.7(iii)](#part-scalar-factors-at-all-projection-heights-proof-of-the-fractional-estimate) gives $\|u(b)\|^2-N_b=o(1)D_b^2$, so $\|u(b)\|^2\le2N_b$ eventually at fixed $\kappa$. Use [(9.5.45)](#equation-scalar-factors-at-all-projection-heights-a-physical-all-scale-derivative-estimate) and then send $\kappa$ to zero.

<a id="part-scalar-factors-at-all-projection-heights-a-necessary-loss-of-every-higher-conditional-moment"></a>

#### (vii) A necessary loss of every higher conditional moment

Use the **original** uniformly bounded determinant $B$, and let $H(b,w)=P_b^z B(w)$ be its harmonic extension. Set

$$
d\lambda_b(w)=|S(b,w)|\,dm(w)/N_b,\qquad
       d\Lambda(b)=\ell(b)N_b\,dA(b).
$$

 Ignore zero fibers. Then for every fixed $p_0>2$,

<a id="equation-scalar-factors-at-all-projection-heights-a-necessary-loss-of-every-higher"></a>

$$
\boxed{\quad
  \int\|\bar\partial_b H\|_{L^2(\lambda_b)}^2\,d\Lambda\le C_\delta,
 \qquad
  \int\|\bar\partial_b H\|_{L^{p_0}(\lambda_b)}^2\,d\Lambda
                                 \longrightarrow\infty.\quad}
\tag{9.5.51}
$$

 The first estimate follows already from boundedness. For each $w$, $\ell|\bar\partial H|^2dA$ is Carleson uniformly, by applying Green to $|H|^2$ at disk centers. On a tent of width $h\le1/4$ take the center at depth $h$ under its midpoint. The Green function there is at least a constant times $\ell/h$, and the remaining large tents use the center zero bound. Use the scalar embedding on $u(\cdot,w)$, with $|S|\le|u|^2$, and integrate in $w$.

For the second estimate the exact identity is

$$
\int B\sigma\,dm_2=\int_{\mathbb D}\ell(b)
            \int \bar\partial_b H(b,w) S'(b,w)\,dm(w)\,dA(b).
$$

 Use Green on $HS$ in the $z$ disk, since $S(0,w)=0$. Absolute convergence follows from the first bound and $\int\ell J_0\,dA\le4$. Pass to the boundary by the $H^1$ convergence of $S$ in product first norm and the bounded a.e. convergence of $H$. The left side tends to $d>0$. But $S'/S$ has norm tending to zero in $L^2(\Lambda;L^1(\lambda_b))$ by [(9.5.50)](#equation-scalar-factors-at-all-projection-heights-normalization-by-the-actual-first-norm), and bounded in $L^2(\Lambda;L^2(\lambda_b))$ by the estimate for $J_0$. Use ordinary interpolation on each fiber and then Hölder on the disk. The norm tends to zero with the inner exponent replaced by any fixed $q<2,\ q\ge1$. Taking the exponent conjugate to $p_0$ gives the divergence. This also works for any other uniformly bounded choice of the original one-sided inverses by [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual), and applies in the other direction to $\tau$ after interchanging the variables.

Hence any proof of a uniform bound at even one higher exponent in [(9.5.51)](#equation-scalar-factors-at-all-projection-heights-a-necessary-loss-of-every-higher) for such sequences would exclude $d>0$ under the non-strict endpoint. No such bound follows here from the parent gap.

<a id="proposition-an-auxiliary-row-on-large-product-disks"></a>

### Proposition 9.5.8. An auxiliary row on large product disks (conditional)

We use [Proposition 19.1.1](adaptive-disk-observations.md#proposition-an-auxiliary-disk-and-finite-lists-of-observations), [Proposition 25.1.1](stopped-histories-and-physical-laws.md#proposition-splitting-a-given-singular-test-along-an-adaptive-list) and [Proposition 9.5.2](#proposition-disk-rows-of-unbounded-length-as-auxiliary-generators). In particular [(19.1.1)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row)–[(19.1.3)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists), [(25.1.1)](stopped-histories-and-physical-laws.md#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model)–[(25.1.4)](stopped-histories-and-physical-laws.md#equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations) and [(9.5.8)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2) are inputs. We extend the sharp auxiliary coefficient criterion from disk rows to a class of bidisk rows. The parent and auxiliary families are chosen independently.

<a id="part-an-auxiliary-row-on-large-product-form-of-approximation"></a>

#### (i) Form of approximation

Let $\mathscr J$ be a nonempty family of bidisk algebra rows $J$ with $\sup|J|\le1$ and arbitrary finite lengths. Identify a row with its transpose when it is used as an output vector. Assume that at each fixed accuracy $\epsilon>0$, every $J$ has a uniform approximation to within $\epsilon$ by a sum of products

<a id="equation-an-auxiliary-row-on-large-product-disks-form-of-approximation"></a>

$$
T_l(p_l)\cdots T_1(p_1)v,\qquad p_i=z\ \text{or }w.
\tag{9.5.52}
$$

 Use a bounded number of terms and factors, and bounded norms of the disk algebra matrices $T_i$ and input vectors $v$. The bounds may depend on $\epsilon$, while the dimensions of the finite Hilbert spaces may vary arbitrarily. Constants can be incorporated by constant matrices. In particular no degree bound on a disk function occurring in [(9.5.52)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation) is imposed.

Write $D(x,R)=\{u:\rho(u,x)<R\}$ and set

<a id="equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-2"></a>

$$
r=\lim_{R\uparrow1}\inf_{\substack{J\in\mathscr J\\ x,y\in\mathbb D}}
         \ \sup_{D(x,R)\times D(y,R)} |J| .
\tag{9.5.53}
$$

 Use a fixed length $m$ and gap $\delta$ for the **whole parent row** $F$, with $\delta\le|F|\le1$ on the closed bidisk. Let $\mathcal S$ be the infimum of $s$ for which some $K<\infty$ works, independently of $F,J$, in the algebra equation

<a id="equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-3"></a>

$$
FG+JY=1,\qquad \|G\|_\infty\le K,\qquad
                                      \|Y\|_\infty\le s.
\tag{9.5.54}
$$

 Then $r>0$ implies $\mathcal S<\infty$ unconditionally. Under failure of uniform division for the parents,

<a id="equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-4"></a>

$$
\boxed{\quad
  \mathcal S\ge1/r,\qquad \mathcal S<\infty\ \Longleftrightarrow\
    r>0,\qquad S_z\le1\ \Longrightarrow\ \mathcal S=1/r .
       \quad}
\tag{9.5.55}
$$

 Use $1/0=\infty$. The lower bound holds without [(9.5.52)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation), under the stated failure assumption. As usual an infimum at a sharp coefficient means the existence of a finite primary budget at each fixed **positive** slack.

<a id="part-an-auxiliary-row-on-large-product-freezing-finitely-many-disk-observations"></a>

#### (ii) Freezing finitely many disk observations

For fixed accuracy, rescale [(9.5.52)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation) so the matrices and starting vectors are contractions, with bounded outside scalar factors. Freeze each product in order. Given the preceding frozen vector $v_{i-1}$, the next disk observation is $b_i(p_i)=T_i(p_i)v_{i-1}$. Its label $v_i$ is some value of $b_i$ in the open disk. Collect all the differences $b_i-v_i$, by variable, into two rows $B(z),C(w)$. Thus their joint norm is bounded by a constant depending only on the fixed accuracy. Use zero rows for absent groups. If $J^0$ is the final constant sum, then

<a id="equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations"></a>

$$
J=J^0+E+[B,C]L,\qquad
      \|E\|_\infty\le\epsilon,\qquad \|L\|_\infty\le C_\epsilon .
\tag{9.5.56}
$$

 This follows by telescoping with the remaining matrices after each difference. Transposes preserve Euclidean operator norms also between different Hilbert dimensions. In particular

<a id="equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations-2"></a>

$$
\|M_J^*u-(J^0)^*\otimes u\|
       \le\epsilon\|u\|+C_\epsilon\|M_{[B,C]}^*u\|
\tag{9.5.57}
$$

 on **every** analytic Hilbert space in the weighted tests. No cost per entry of $J$ is involved.

Suppose first that [(9.5.54)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-3) has no common finite budget. Choose a sequence with joint costs diverging. For this fixed approximation accuracy take all the observations above by [(19.1.3)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists), applied to the initial row $[F,J]$, so the costs for $[F,J,B(z),C(w)]$ still diverge. The number of observations is fixed before the sequence limit. Branch lengths can be padded by zero or identity steps. Both rows $B,C$ must individually admit arbitrarily large disks of small norm along that same sequence. More precisely there are $R_j\uparrow1,\ x_j,y_j\in\mathbb D$ with

<a id="equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations-3"></a>

$$
\sup_{D(x_j,R_j)}|B|+\sup_{D(y_j,R_j)}|C|=o(1).
\tag{9.5.58}
$$

 Otherwise some subsequence and one of the two rows have a fixed positive lower bound for the supremum on every disk of a fixed radius $R<1$. The quantitative unconditional part of [(9.5.8)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2) gives a uniform inverse already for the parent and that disk row, after a fixed rescaling. To get simultaneous disks use the individual conclusions for each fixed radius and tolerance and then diagonalize.

Also $\limsup |J^0|\le 2\epsilon$. Otherwise [(9.5.56)](#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations) gives a uniform inverse of $J$ on the product $\{|B|<a\}\times\{|C|<a\}$ for a sufficiently small fixed $a>0$, by using $(J^0)^*/(J(J^0)^*)$. Apply [(19.1.2)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk) twice, first in $w$ with $z$ restricted and then in $z$ with $w$ unrestricted, yielding a uniform inverse for $[J,B,C]$. This contradicts the selected divergence. On [(9.5.58)](#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations-3) the norm of $J$ is therefore at most $3\epsilon+o(1)$ by [(9.5.56)](#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations). This shows $r\le3\epsilon$ at every accuracy, proving unconditional finiteness for $r>0$.

<a id="part-an-auxiliary-row-on-large-product-the-two-sharp-inequalities"></a>

#### (iii) The two sharp inequalities

For the lower bound choose radii $R_j\uparrow1$ and $J_j,x_j,y_j$ such that the supremum in [(9.5.53)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-2) is at most $r+o(1)$. Recenter by independent disk automorphisms in the two variables and use any **fixed** parent precomposed by the inverse change. In [(9.5.54)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-3) return to the centered coordinates and take a normal limit of the fixed-length columns $G$. The residual $1-FG$ for that bounded analytic column has norm at most $sr$ on the entire open bidisk. No convergence of the varying auxiliary columns is used. If $sr<1$, Neumann inversion and passage by dilation to algebra solutions give a uniform inverse of every parent, contrary to failure.

Now assume $S_z\le1$ and $r>0$. By the Hilbert criterion used in [(9.5.8)](#equation-disk-rows-of-unbounded-length-as-auxiliary-exact-finiteness-criterion-2), including the smoothing there, it suffices to show

<a id="equation-an-auxiliary-row-on-large-product-disks-the-two-sharp-inequalities"></a>

$$
\liminf\|M_J^*u\|\ge r
     \quad\text{if }\|u\|=1,\quad \|M_F^*u\|\to0
\tag{9.5.59}
$$

 on regular weighted tests. Suppose a subsequence has adjoint norms at most $r-\xi$, $\xi>0$. Take fixed $0<\epsilon<\xi/4$ in [(9.5.52)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation). For these observations the splitting [(25.1.1)](stopped-histories-and-physical-laws.md#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model)–[(25.1.4)](stopped-histories-and-physical-laws.md#equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations) supplies vectors on all leaves, preserving total squared norm and the squared norm after applying $M_J^*$ up to $o(1)$. This uses the forward intertwining for rows of arbitrary finite length. The sum of squared parent errors is $o(1)$, and the summed squared errors for the observation rows are $O_\epsilon(\eta^2)+o(1)$ at splitting tolerance $\eta$. First fix the number of observations by $\epsilon$, then take $\eta$ to zero slowly along a subsequence. Consequently there is a normalized leaf $v$ with

<a id="equation-an-auxiliary-row-on-large-product-disks-the-two-sharp-inequalities-2"></a>

$$
\|M_F^*v\|+\|M_{[B,C]}^*v\|\to0,\qquad
                        \|M_J^*v\|\le r-\xi/2.
\tag{9.5.60}
$$

 Indeed discard leaves where the relative squared errors exceed a slowly decreasing threshold. The lost total squared mass tends to zero. On the remaining leaves use the weighted average of the squared $J$-norms. Here $B,C$ refer to the observation rows of the chosen leaf.

By [(9.5.57)](#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations-2), $|J^0|\le r-\xi/2+\epsilon+o(1)$. On the other hand [(9.5.60)](#equation-an-auxiliary-row-on-large-product-disks-the-two-sharp-inequalities-2) precludes a common inverse for the parent together with either observation row, also on every subsequence. Thus [(9.5.58)](#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations-3) holds for these labels, and [(9.5.56)](#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations) gives $r\le r-\xi/2+2\epsilon$, a contradiction. This proves [(9.5.59)](#equation-an-auxiliary-row-on-large-product-disks-the-two-sharp-inequalities) and completes [(9.5.55)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-4). The argument also gives, for every such singular test,

$$
\liminf\|M_J^*u\|\ \ge\
 \lim_{R\uparrow1}\inf_{\substack{J\in\mathscr J\\x,y\in\mathbb D}}
                \sup_{D(x,R)\times D(y,R)}|J|.
$$

 For rows of varying dimension the right side is defined by norms on disks and does not require compactness in any fixed coefficient space.

A failure of uniform parent division would therefore forbid a class [(9.5.52)](#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation) with $r>0$ lying in the parent ideals with uniform coefficient bounds. This does not yet produce such a class.

<a id="section-sharp-slice-coefficients-on-graphs"></a>

## 9.6. Sharp slice coefficients on graphs

The first estimates for scaled graphs isolate the cost of a projection and use the non-strict slice bound for sharp constants. For finite products of graph factors, [Proposition 9.6.7](#proposition-sharp-residual-and-weighted-coefficients-on-finite-unions-of-graphs) expresses the conclusion in terms of the slice coefficient itself, without assuming its value. The last two results treat roots and the cost of their low coefficients.

<a id="proposition-one-nilpotent-contraction-and-a-scaled-power"></a>

### Proposition 9.6.1. One nilpotent contraction and a scaled power

For a row $F$ in the bidisk algebra, of the original fixed length and with $\delta\le |F|\le1$ on the full closed bidisk, write $b_K^z(F)=\sup_{\nu\in\mathcal P_z}b_K(F,\nu)$ and let $K(F)$ be the infimum of uniform inverse norms. The following tests keep the row fixed. In particular the lower gap is **not** being assumed only on the disk graph.

<a id="part-one-nilpotent-contraction-and-a-scaled-the-reduction"></a>

#### (i) The reduction

For $h\ge1,\ 0<\eta<1$, use every finite nilpotent matrix $T$ with

$$
\|T\|\le1,\qquad \|T^h\|\le\eta,\qquad
     W=T^h/\eta,\qquad
     p_T(y)=(\|y\|^2-\|T^*y\|^2)^{1/2}.
$$

 Define

$$
\begin{aligned}
   D_{h,\eta,K}(F)&=\sup_{T,\ \|y\|\le1}
               (p_T(y)-K\|F(T,W)^*y\|),\\
   c_{h,\eta}(F)&=\inf_{T,\ \|y\|=1}\|F(T,W)^*y\| .
 \end{aligned}
$$

 For **any prescribed** sequence $0<\eta_h<1$ tending to zero,

<a id="equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction"></a>

$$
\boxed{\quad
      b_K^z(F)=\lim_{h\to\infty}D_{h,\eta_h,K}(F),\qquad
      1/K(F)=\lim_{h\to\infty}c_{h,\eta_h}(F).\quad}
\tag{9.6.1}
$$

 The left sides are respectively an upper bound and a lower bound at every $h,\eta$. The same formulas hold taking the supremum of both error expressions over any nonempty family of parent rows, or the infimum of both lower bounds over any such family. In particular the unrestricted version of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) is equivalent to the vanishing, as $K\to\infty$, of the supremum of $D_{h,\eta_h,K}$ over $F,h$. Full bounded division asks for a positive **uniform** lower bound for $c_{h,\eta_h}$.

Here is a quantitative version. For each $h$ compare with $Z=J_h\otimes I_E$, the ordinary forward shift with $h$ slots and finite multiplicity, and any block lower triangular Toeplitz contraction $B$ in those slots. Denote the analogous supremum and infimum by $D^0_{h,K},c_h^0$, using $Z,B$ instead of $T,W$. They agree for polynomial rows with $R_{h,K},C_h^{-1}$ of [Proposition 11.4.5](semigroup-curves-and-concentrated-measures.md#proposition-a-finite-rectangle-for-the-original-weighted-test), by [(11.4.34)](semigroup-curves-and-concentrated-measures.md#equation-a-finite-rectangle-for-the-original-weighted-a-finite-positive-matrix), [(11.4.38)](semigroup-curves-and-concentrated-measures.md#equation-a-finite-rectangle-for-the-original-weighted-a-rational-inner-realization-of-every)–[(11.4.39)](semigroup-curves-and-concentrated-measures.md#equation-a-finite-rectangle-for-the-original-weighted-a-rational-inner-realization-of-every-2). For $0<\eta<1$ we have

<a id="equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction-2"></a>

$$
\begin{aligned}
    D^0_{h,K}-(1+K)\eta&\le D_{h,\eta,K}\le D^0_{h,K}+K\eta,\\
    c_h^0-\eta&\le c_{h,\eta}
                         \le c_h^0+\eta.
 \end{aligned}
\tag{9.6.2}
$$

 In particular no factor depending on the matrix dimension, degree of the data or $h$ enters.

<a id="part-one-nilpotent-contraction-and-a-scaled-the-upper-comparison-for-errors"></a>

#### (ii) The upper comparison for errors

For clarity we give the needed finite-matrix dilation argument. For commuting contractions $T,W$ with $T$ nilpotent set $D_X=(I-XX^*)^{1/2}$ for $X=T,W$. There is a unitary $U$ on two copies of the matrix space sending

$$
(D_T y,D_W T^*y)\longmapsto(D_T W^*y,D_W y)
$$

 for all $y$. Both squared norms are $\|y\|^2-\|(TW)^*y\|^2$; extend the isometry of the spans. Use the isometric embedding $\mathcal J y=\sum_{k\ge0}z^k D_T T^{*k}y$. The adjoints of $T,W$ intertwine under this embedding with the adjoints of multiplication by $z,S(z)$, respectively, where

$$
S(z)=U_{11}^*+z U_{21}^*(I-z U_{22}^*)^{-1}U_{12}^* .
$$

 Indeed write $x_k=D_T T^{*k}y,\ b_k=D_W T^{*k}y$. Then $b_k=U_{21}x_k+U_{22}b_{k+1}$, and $D_T W^* T^{*k}y=U_{11}x_k+U_{12}b_{k+1}$. Substitute recursively using nilpotence. The symbol is contractive and boundary unitary a.e. by applying $U^*$ to $(a,z b)$, where $b=(I-zU_{22}^*)^{-1} U_{12}^*a$; the output is $(S(z)a,b)$. On the circle exclude the finite set of singular denominators. Matrix algebra functions have their ordinary uniform bounds in this model, by boundary unitary calculus and polynomial approximation.

The length of the first slot of $\mathcal J y$ is $p_T(y)$. For a unit vector in that direction use the joint spectral probability of $z,S(z)$ on the boundary at this constant vector. It belongs to $\mathcal P_z$, by analyticity, and computes the squared norm of every column applied to this vector. Pairing the residual of any budget $K$ column with $\mathcal J y$ therefore proves $D_{h,\eta,K}\le b_K^z(F)$. The case $p_T(y)=0$ needs no measure. Applying any algebra inverse gives $c_{h,\eta}\ge 1/K(F)$. Moreover the part of $\mathcal J y$ after the first $h$ slots has norm $\|T^{*h}y\|\le\eta\|y\|$. Truncating this part leaves the first slot unchanged. The compressed second coordinate is a Toeplitz contraction, and the initial slots are invariant for both adjoints. This gives the right side of the first line in [(9.6.2)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction-2). For a unit vector and the second line, normalize the truncation. It has inner product at least $\sqrt{1-\eta^2}$ with the original vector, so its part orthogonal to the latter has length at most $\eta$. Its adjoint norm is at most the original one plus $\eta$.

<a id="part-one-nilpotent-contraction-and-a-scaled-the-converse-comparison-with-no-scale-loss"></a>

#### (iii) The converse comparison, with no scale loss

For any of the finite tests $Z,B$ above, use the same dilation argument now for $Z,B$. The test vector becomes a polynomial $y$ of degree below $h$, with its first-slot norm preserved. We may replace the symbol $S$ by an analytic contraction $C$ with a fixed nilpotence order for this one test, up to an arbitrarily small error in the adjoint test. In detail take $C(z)=S(z)\otimes J_q$ and $y\otimes a_q$ where $a_q$ has all coordinates $1/\sqrt q$. The first-slot norm is unchanged, and $J_q^{*k}a_q-a_q\to0$ for each fixed $k$. Use polynomial approximation of $F$, then $q\to\infty$. Contractivity of the calculus follows fiberwise from the ordinary disk contraction inequality, or by the same finite dilation on compressions. Suppress the tensor factor. We now have $C^q=0,\ S_1=M_z,\ S_2=M_C$, and $S_1^{*h}y=0$.

Use the closed subspace

$$
\mathcal N=\ker(S_1^h-\eta S_2)^*,\qquad P=P_{\mathcal N}.
$$

 It is invariant under both adjoints. On compressing to it, $T=P S_1|_{\mathcal N}$ and $W=P S_2|_{\mathcal N}$ are commuting contractions, and $T^h=\eta W$. Thus $T^{hq}=0$ and $\mathcal N$ is contained in the first $hq$ slots, so these matrices are finite. Furthermore

<a id="equation-one-nilpotent-contraction-and-a-scaled-power-the-converse-comparison-with-no-scale"></a>

$$
\|(I-P)y\|\le\eta\|y\|
\tag{9.6.3}
$$

 by testing against $(S_1^h-\eta S_2)f$ for $f\ne0$. This vector is at distance at most $\eta\|f\|$ from $S_1^h f$ of norm $\|f\|$, which is perpendicular to $y$. The sine of the angle between the two lines is at most $\eta$, by projecting $S_1^h f$ onto the test line. Thus the normalized test vector pairs with $y$ by at most $\eta\|y\|$.

The first-slot norm and adjoint norm at $P y$ now differ from those at $y$ by at most $\eta\|y\|$ each. Use the first slot for $p_T(P y)$ by adjoint invariance. For the second line of [(9.6.2)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction-2) normalize $P y$ when $\|y\|=1$. Its part orthogonal to $y$ then has length $\|(I-P)y\|\le\eta$, so its adjoint norm is at most the old one plus $\eta$. Take the original arbitrary approximation slack to zero.

The old tests have monotone limits $D^0_{h,K}\uparrow b_K^z$ and $c_h^0\downarrow 1/K(F)$. Indeed the same dilation with $Z=J_h$ and $Z^{*h}=0$ realizes each test in the first $h$ slots and hence in every larger truncation. The reverse approximation follows from [(11.4.17)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement)–[(11.4.19)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement-3) by grouping powers of $t$ modulo $M$ and padding the last slot when necessary. The extra positions in the last slot have higher time index and cannot enter the adjoint on the given vector. This proves [(9.6.1)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction) including the family assertion, since monotone limits commute with the indicated common suprema or infima and the error in [(9.6.2)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction-2) is uniform at each fixed $K$.

<a id="part-one-nilpotent-contraction-and-a-scaled-a-direct-first-variation-and-a-threshold"></a>

#### (iv) A direct first variation and a threshold

There is another proof of the fixed-$h$ approximation as $\eta\to0$. Write $E_j$ for injection into slot $j$ of the forward shift $Z$. With any Toeplitz contraction $B$ as above take

<a id="equation-one-nilpotent-contraction-and-a-scaled-power-a-direct-first-variation-and-a"></a>

$$
T_\eta=Z+\eta B E_0 E_{h-1}^*,\qquad
      \lim_{\eta\downarrow0} T_\eta^h/\eta
          =\sum_{i=0}^{h-1} Z^i B E_0 E_{h-1}^* Z^{h-1-i}
          =B .
\tag{9.6.4}
$$

 The summands are $B E_i E_i^*$. Dividing $T_\eta$ by $\max(1,\|T_\eta\|,\|T_\eta^h/\eta\|^{1/h})$ preserves the limits for fixed $h$. For nilpotence use the auxiliary $J_q$ tensor factor on $B$ as in [Proposition 9.6.1(iii)](#part-one-nilpotent-contraction-and-a-scaled-the-converse-comparison-with-no-scale-loss). A product of $hq$ terms must either use at least $q$ perturbations or contain $h$ consecutive $Z$'s. This argument by itself does not give the uniform errors in [(9.6.2)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction-2).

Finally write $c(\eta)=\inf_{F,h} c_{h,\eta}(F)$ for any fixed parent class. The comparison gives

<a id="equation-one-nilpotent-contraction-and-a-scaled-power-a-direct-first-variation-and-a-2"></a>

$$
\begin{aligned}
    &\text{if the class has no uniform inverse bound,}\qquad
              c(\eta)\le \eta,\\
    &\text{if }c(\eta)>\eta
            \text{ at any one }\eta,\quad
      \inf_F 1/K(F)\ge c(\eta)-\eta>0 .
 \end{aligned}
\tag{9.6.5}
$$

 [Proposition 9.6.2](#proposition-a-disk-lift-with-one-loss-on-a-scaled-power) gives a dimension-free lower bound of order $\eta$ using an explicit lift from the disk. The constants in these two bounds matter.

<a id="proposition-a-disk-lift-with-one-loss-on-a-scaled-power"></a>

### Proposition 9.6.2. A disk lift with one loss on a scaled power graph

Use [Proposition 9.6.1](#proposition-one-nilpotent-contraction-and-a-scaled-power) and $0<\eta<1,\ h\ge1,\ \rho=\eta^{1/h}$. The graph $(z,w)=(\rho t,t^h)$ has defining equation $z^h=\eta w$ in the closed bidisk. We give a linear extension operator from the disk algebra to the bidisk algebra, with bounds uniform over $h$, also for matrix-valued data. The reciprocal loss is necessary for the extension of arbitrary data. It remains to improve the cost for solutions of the corona equation with the gap on a parent row.

<a id="part-a-disk-lift-with-one-loss-a-positive-kernel-with-an-exact-cancellation"></a>

#### (i) A positive kernel with an exact cancellation

For $0\le j\le h$ put

$$
p_j=\frac{\rho^j-\eta^2\rho^{-j}}{1-\eta^2},\qquad
       P(z)=\sum_{|k|<h}p_{|k|}z^k .
$$

 Extend $p_j$ by zero after $h$. The sequence is convex and decreasing from one to zero, by $p_j=\sinh((h-j)\log(1/\rho))/\sinh(h\log(1/\rho))$ in the displayed range. Hence $P\ge0$ on the circle: it is the sum of the normalized Fejér kernels of orders $k+1$, with coefficients $(k+1)(p_k-2p_{k+1}+p_{k+2})$ for $0\le k<h$, using kernel coefficients $(1-|j|/(k+1))_+$. Its mean is one. We use the identity

<a id="equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact"></a>

$$
p_j+\eta^{-1}p_{h-j}=\rho^{-j}
                                  \quad(0\le j<h).
\tag{9.6.6}
$$

For $g$ in the disk algebra and $|z|=|w|=1$, define

$$
C(z)=\sum_{j<h,\ j\ge0}p_j g_j z^j,\qquad
    Q(z,w)=\frac1h\sum_{u^h=w} P(z\bar u)g(u),
                \qquad g_j=[t^j]g .
$$

 Then $\|C\|_\infty,\|Q\|_\infty\le\|g\|_\infty$ by positivity and by the absence of nonzero multiples of $h$ in the support of $P$. The first expression is a convolution on the circle. The second has powers of $z$ from $1-h$ to $h-1$. Its $w$-frequencies are nonnegative and the constant term in $w$ is $C(z)$, by averaging monomials and then by uniform approximation. Thus

<a id="equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact-2"></a>

$$
\begin{aligned}
       H(z,w)&=z^h(Q(z,w)-C(z))/w,\\
       \mathcal L_{\eta,h}g&=C+\eta^{-1}H,\\
       \|\mathcal L_{\eta,h}g\|_\infty
                &\le (1+2/\eta)\|g\|_\infty,\qquad
       (\mathcal L_{\eta,h}g)(\rho t,t^h)=g(t).
 \end{aligned}
\tag{9.6.7}
$$

 Indeed $H$ is analytic in both variables, a polynomial in $z$ of degrees from 1 through $2h-1$. For $g(t)=t^{lh+j}$, $l\ge0,\ 0\le j<h$, the two possible terms in $Q$ are $p_j z^j w^l$ and $p_{h-j}z^{j-h} w^{l+1}$, with the second zero at $j=0$. For $l=0$ the first term is $C$, and otherwise $C=0$. In either case restriction of the lift to the graph gives $\rho^j(p_j+\eta^{-1}p_{h-j})t^{lh+j}$, as required. All estimates used ordinary norm convexity and hold for any finite matrix size.

For arbitrary data take $g(t)=t^{h-1}$. The coefficient $[z^{h-1}w^0]$ of **every** extension is $\rho^{1-h}$. Consequently no bound $o(\eta^{-1})$ uniform over $h$ can hold for all disk data, even allowing nonlinear choices. This computation alone says nothing about optimal solutions for the restricted parent row.

<a id="part-a-disk-lift-with-one-loss-the-threshold-for-the-parent-problem"></a>

#### (ii) The threshold for the parent problem

For a parent $F$ let $L_{h,\eta}(F)$ be the infimum of the uniform algebra norms of columns $G$ with $FG=1$ on the graph. Write $D=D(m,\delta)$ for a disk algebra corona bound. The disk theorem on $(\rho t,t^h)$ and [(9.6.7)](#equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact-2) give

<a id="equation-a-disk-lift-with-one-loss-on-the-threshold-for-the-parent-problem"></a>

$$
\frac1{D(1+2/\eta)}
          \le \frac1{L_{h,\eta}(F)}
          \le c_{h,\eta}(F).
\tag{9.6.8}
$$

 For the second inequality any $T$ in [(9.6.1)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-reduction) satisfies $F(T,T^h/\eta)G(T,T^h/\eta)=I$ by evaluating the disk identity formally at the nilpotent $T/\rho$. Its norm need not be at most one. Formal Taylor calculus is sufficient because only a finite number of coefficients occur. The norm of the column so substituted is at most the bidisk norm by the two-contraction calculation of that argument.

Put $L(\eta)=\sup_{F,h}L_{h,\eta}(F)$ with any fixed nonempty class of parent rows. Then

<a id="equation-a-disk-lift-with-one-loss-on-the-threshold-for-the-parent-problem-2"></a>

$$
\boxed{\quad\sup_F K(F)<\infty
         \quad\Longleftrightarrow\quad
         \eta L(\eta)<1\text{ for some }0<\eta<1 .\quad}
\tag{9.6.9}
$$

 Use [(9.6.5)](#equation-one-nilpotent-contraction-and-a-scaled-power-a-direct-first-variation-and-a-2) and [(9.6.8)](#equation-a-disk-lift-with-one-loss-on-the-threshold-for-the-parent-problem) in the difficult direction. Quantitatively the uniform inverse cost is then at most $L(\eta)/(1-\eta L(\eta))$. Conversely one can restrict every bidisk solution. In case of failure one must therefore have

$$
1\le\eta L(\eta)\le (2+\eta)D
                  \quad\text{at every }0<\eta<1 .
$$

 The estimates are simultaneous in degrees, data and matrix sizes. Nothing in [(9.6.7)](#equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact-2) gives the strict inequality in [(9.6.9)](#equation-a-disk-lift-with-one-loss-on-the-threshold-for-the-parent-problem-2). For example an arbitrary bounded disk inverse is not known to avoid the expensive coefficients of the lift.

<a id="part-a-disk-lift-with-one-loss-a-smaller-correction-is-sufficient"></a>

#### (iii) A smaller correction is sufficient

The leading loss in [(9.6.7)](#equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact-2) can be limited to the $z$-powers below $h$. Suppose $g$ is a disk inverse of the restricted row of norm $\le M$, and write

$$
g(t)=\sum_{j=0}^{h-1}t^j b_j(t^h),\qquad
     H_-(z,w)=\sum_{j=1}^{h-1} p_{h-j} z^j b_j(w).
$$

 The $b_j$ are in the disk algebra by finite rotation averages, removal of the power $t^j$ and passage to $t^h$. The monomial calculation gives

<a id="equation-a-disk-lift-with-one-loss-on-a-smaller-correction-is-sufficient"></a>

$$
H= H_-+z^h H_+,\qquad
     H_+=\sum_{j=0}^{h-1}p_j z^j\,\frac{b_j(w)-b_j(0)}{w}.
\tag{9.6.10}
$$

 One may replace $\eta^{-1}z^h H_+$ by $w H_+$ on the graph. Even if $H_+$ is not estimated separately, its norm is at most $2M+\|H_-\|_\infty$ by [(9.6.7)](#equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact-2) for $H$. It follows that the graph inverse cost is at most

<a id="equation-a-disk-lift-with-one-loss-on-a-smaller-correction-is-sufficient-2"></a>

$$
3M+(1+\eta^{-1})\|H_-\|_\infty .
\tag{9.6.11}
$$

 Thus a **uniform** choice, for some fixed $\eta$, with $3\eta M+(1+\eta)\|H_-\|_\infty$ bounded strictly below one suffices for full division. This last test is sufficient only. The expression $H_-$ uses a one-sided cut at the end of a block, for which no small bound has been proved here.

<a id="part-a-disk-lift-with-one-loss-finite-checks"></a>

#### (iv) Finite checks

Checked [(9.6.6)](#equation-a-disk-lift-with-one-loss-on-a-positive-kernel-with-an-exact) and positivity on a 2333-point circle grid for $h=1,2,3,8,27,129$ and $\eta=0.001,0.13,0.4,0.92,0.9999999$. Also tested [(9.6.3)](#equation-one-nilpotent-contraction-and-a-scaled-power-the-converse-comparison-with-no-scale) and [(9.6.4)](#equation-one-nilpotent-contraction-and-a-scaled-power-a-direct-first-variation-and-a) with 50 random contractive polynomials of degrees below $h=1,2,3,5,8$ whose coefficient matrices were strictly upper triangular of order three. For the 150 compressions at $\eta=0.01,0.33,0.9$, the projection loss divided by $\eta$ was below 0.796 and both adjoint invariance errors and the scaled power identity residual were below $4\cdot10^{-15}$. These checks concern the finite operations, not uniform solvability.

<a id="proposition-a-graph-residual-in-terms-of-the-slice-coefficient"></a>

### Proposition 9.6.3. A graph residual in terms of the slice coefficient

Fix $m,\delta$ and write $A=A(\mathbb D^2)$. Use the full class of rows $F$ in $A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Write $s=S_z=S_w$, including $s=0$ if uniform inversion holds. The power assertion used here is $S_{w^N}=s$ for each fixed $N$, from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). No estimate uniform in $N$ on the budget is used in this argument.

<a id="part-a-graph-residual-in-terms-of-a-family-with-a-bounded-column-for-a-high-power"></a>

#### (i) A family with a bounded column for a high power

Choose $C_*$ large enough depending only on $m,\delta$. Use pairs $(F,h)$, integer $h\ge1$, satisfying

<a id="equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column"></a>

$$
FL=z^h,\qquad \|L\|_\infty\le C_*
\tag{9.6.12}
$$

 for some algebra column. This includes all parents polynomial in $z$ of degree at most $h$, by the Bernstein inequality and [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale). More importantly **each fixed parent** qualifies for all sufficiently large $h$. Indeed fix any individual algebra inverse $J$ of $F$ by the maximal ideal theorem. Take a polynomial $P$ uniformly close to $F$, with $\delta/2\le |P|\le2$. By [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) get $P L_0=z^h$ and $\|L_0\|_\infty\le C_0=C_0(\delta/2,2,m)$ for $h\ge\max(1,\deg_z P)$. Then

$$
L=L_0+J(P-F)L_0
$$

 works, with bound $C_0+1$ if the approximation was sufficiently accurate for this $J$. Increase $C_*$ to cover both bounds. The gap on the tested row stays $\delta$. There is no use of density of polynomials within the exact closed gap class.

Fix $0<\eta<1$, write $t=z^h$, and set $I_{h,\eta}=(t-\eta w)A$. This is the ideal of all functions vanishing on $(z,w)=(\eta^{1/h}v,v^h)$, $|v|\le1$. Indeed for each fixed $w$ the roots in $z$ are inside the unit disk, simple unless $w=0$. At $w=0$, vanishing to order $h$ follows by substituting $w=z^h/\eta$ near zero. Thus the quotient is disk analytic in $z$ for each $w$. On $|z|=1$ division is continuous for all $|w|\le1$ and analytic in $w$ inside. The Cauchy integral in $z$ and the maximum principle give the required algebra quotient.

With [(9.6.12)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column) imposed define

$$
s_\eta=\lim_{K\to\infty}\sup_{(F,h)}
  \inf_{\|G\|_\infty\le K,\ 1-FG\in I_{h,\eta}}\|1-FG\|_\infty .
$$

 Then

<a id="equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column-2"></a>

$$
\boxed{\ s_\eta=s/\eta.\ }
\tag{9.6.13}
$$

 This concerns the norm of the **residual**, with the budget taken to infinity. It differs from the graph inverse norm $L(\eta)$ of [Proposition 9.6.2](#proposition-a-disk-lift-with-one-loss-on-a-scaled-power), where all $h$ are allowed.

<a id="part-a-graph-residual-in-terms-of-the-uniform-upper-bound"></a>

#### (ii) The uniform upper bound

Fix $N\ge1,\ \epsilon>0$. Choose $G_0$ of common budget depending on $N,\epsilon,m,\delta$ such that $R=1-FG_0=w^N A_0$, $\|R\|_\infty\le s+\epsilon$. On the torus put $u=t/w$, and form

$$
\Phi=R(1-u/\eta)\sum_{j=0}^{N-1}(\eta u)^j .
$$

 This is an algebra function because no power of $u$ exceeds $N$. It belongs to $I_{h,\eta}$, and $\Phi=R+tQ$ with $Q\in A$. On the torus

$$
\left|\frac{1-u/\eta}{1-\eta u}\right|=\eta^{-1},\qquad
  \|\Phi\|_\infty\le(s+\epsilon)(1+\eta^N)/\eta,\qquad
  \|Q\|_\infty\le\|\Phi\|_\infty+\|R\|_\infty .
$$

 Now $1-\Phi=F(G_0-LQ)$. This is a common budget independent of the row and $h$. First take the budget limit, then $\epsilon\downarrow0,\ N\to\infty$. This proves $s_\eta\le s/\eta$.

<a id="part-a-graph-residual-in-terms-of-recovering-the-full-slice-with-the-original-gap"></a>

#### (iii) Recovering the full slice with the original gap

Choose $M>s_\eta$, with a common budget $K$ giving graph residuals of norm at most $M$. For each fixed $F$, let $h$ go to infinity in [(9.6.12)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column). Pass to a locally uniformly convergent subsequence of the columns with limit $G$ of norm at most $K$. For every fixed $|w|<1$ the residual $R_h$ is divisible in the disk by the finite Blaschke product $(z^h-\eta w)/(1-\eta\bar w z^h)$. Hence

$$
|R_h(z,w)|\le M
        \left|\frac{z^h-\eta w}{1-\eta\bar w z^h}\right|,
      \qquad |1-FG|(z,w)\le M\eta |w| .
$$

 For $0<r<1$ dilate $G$ in both variables and then add $J(z,w)(1-F(z,0)G(rz,0))$. The correction gives the exact $w=0$ constraint. Its norm tends to zero for each fixed row, since $F$ is uniformly continuous on the closed bidisk and the bound on $G$ is $K$. The residual of the dilated column before correction has norm at most $M\eta+o(1)$ by the same continuity. For each fixed positive slack the resulting budget is common although $r$ can depend on the row. This proves $s\le\eta M$, giving [(9.6.13)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column-2). In particular the lower estimate still works if the allowed set of exponents is any unbounded subset of the positive integers.

<a id="part-a-graph-residual-in-terms-of-any-family-of-ideals-including-the-graph-ideals"></a>

#### (iv) Any family of ideals, including the graph ideals

Let $\mathscr C$ be a nonempty collection of pairs $(F,I)$, where $F$ is as above and $I$ is a proper closed ideal of $A$. Let $S_{\mathscr C}$ use the definition of $s_\eta$ with these pairs and ideals. Let $B_{\mathscr C}$ be

$$
\lim_{K\to\infty}\sup_{(F,I),\ \nu\in\mathcal P_I}
            b_K(F,\nu),\qquad
    \mathcal P_I=\{\nu\text{ a torus probability}:
                           \int I\,d\nu=0\}.
$$

 Here $b_K$ uses the quadratic column budget $K$, without any ideal constraint on the residual. For each probability $\sigma$ write $\mathcal H_\sigma=\overline A^{L^2(\sigma)}$ and let $P_I$ denote projection onto $\overline I^{L^2(\sigma)}$.

**Conditional consequence.** Under failure of a uniform inverse on this collection,

<a id="equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the"></a>

$$
\begin{aligned}
   1/S_{\mathscr C}
      &=\inf\liminf\|P_I x\|,\qquad
     B_{\mathscr C}=\sup\limsup\|(1-P_I)x\|,\\
   B_{\mathscr C}^2&=1-S_{\mathscr C}^{-2}.
 \end{aligned}
\tag{9.6.14}
$$

 Allow $S_{\mathscr C}=+\infty$. The sequences on the first line vary $(F,I),\sigma$ and unit $x\in\mathcal H_\sigma$ with $\|M_F^*x\|\to0$. If uniform inversion holds both coefficients are zero.

To prove this, adapt [§2.7(ii)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-nearly-singular-vectors) with the subspace projection. The singular sequences exist under failure by its usual separation argument, also reproduced below with no ideal term. For $R=1-FG\in I$ we have $\|M_R^*x\|\le\|R\|_\infty\|P_Ix\|$ since $M_R$ maps into the closed subspace. Thus $S_{\mathscr C}$ is at least the reciprocal of the infimum. Conversely, whenever $a>0$ times that infimum exceeds one there is a common $L>0$ with

$$
I_{\mathcal H_\sigma}\le
                 L^2 M_F M_F^*+a^2 P_I .
$$

 Otherwise use $L=j$ and violating unit vectors. The row operator with entries $L M_F$ and $a$ times inclusion of the subspace has a right inverse of norm at most one, by applying its adjoint times the inverse of the displayed right hand side. Apply to $1$ to solve $FG+R=1$ with $R\in\overline I$, $\|G\|_2^2/L^2+\|R\|_2^2/a^2\le1$. Approximate in the two closures by algebra columns and members of $I$, correcting any error by a fixed individual inverse of $F$. Thus for each $\sigma$ the infimum of the integral of $|G|^2/L^2+|R|^2/a^2$ over the exact algebra solutions is at most one. The continuous real majorants of these integrands form a convex set. If for any $\epsilon>0$ it missed the open convex set of functions strictly below $1+\epsilon$, separation and upward closure would give a probability contradicting this infimum. We obtain common uniform bounds $L\sqrt{1+\epsilon},a\sqrt{1+\epsilon}$ and the first equality follows. Omitting the subspace and the residual gives the asserted existence of singular sequences in case of failure.

For the quadratic coefficient put $v=(1-P_I)x$. If $v\ne0$, then $\nu=|v|^2\sigma/\|v\|^2$ belongs to $\mathcal P_I$ since $Iv\subset\overline I$. Multiply every competitor for $\nu$ by $v/\|v\|$ and pair its residual with $x$. This gives $b_K(F,\nu)\ge\|v\|-K\|M_F^*x\|$. For the reverse inequality use Hilbert space separation of $1$ from the image of the ball of radius $K$ under $M_F$ in $\mathcal H_\nu$. The distance equals

$$
\sup_{\|y\|\le1}
           \big(\Re\langle1,y\rangle-K\|M_F^*y\|\big).
$$

 Density and rescaling give the same distance for algebra columns. Since $1\perp I$ for this measure, the first term is bounded by $\|(1-P_I)y\|$. When the limiting distance is positive, select almost worst pairs and laws, and unit vectors by homogeneity, as $K\to\infty$. They are singular sequences, as required. A zero limiting distance needs no reverse argument. The last equality of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) follows by orthogonality.

<a id="part-a-graph-residual-in-terms-of-weighted-meaning-of-the-graph-computation"></a>

#### (v) Weighted meaning of the graph computation

Let $b_\eta$ denote the quadratic coefficient for [(9.6.12)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column) and $\nu\in\mathcal P_{I_{h,\eta}}$. The pairs include all rows, hence failure is the same as for the full class. Under failure,

<a id="equation-a-graph-residual-in-terms-of-the-weighted-meaning-of-the-graph-computation"></a>

$$
\boxed{\quad b_\eta^2=1-\eta^2/s^2
             =1-\eta^2+\eta^2 B_z^2.\quad}
\tag{9.6.15}
$$

 In particular the graph error has a strictly positive baseline $\sqrt{1-\eta^2}$ even if $s=1$. An upper bound by that number for a single fixed $\eta$ gives the non-strict endpoint. A strictly smaller upper bound gives the full uniform inverse. Uniform inversion itself gives $b_\eta=0$, outside the failure formula. The limit as $\eta\uparrow1$ is $B_z$ in both cases, after taking the budget limit at each fixed $\eta$. No uniform estimate in $\eta$ on any of these budgets has been inferred.

<a id="proposition-projection-onto-a-moving-power-graph-at-the-non-strict"></a>

### Proposition 9.6.4. Projection onto a moving power graph at the non-strict endpoint (conditional)

Assume $S_z(m,\delta)\le1$. Keep $\delta\le|F|\le1$ on the full closed bidisk. The proof does not require regularity of the test laws. Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), and the projection convention of [Proposition 9.6.3](#proposition-a-graph-residual-in-terms-of-the-slice-coefficient). All errors are for sequences of test probabilities $\sigma$ and $x\in\mathcal H_\sigma$ with $\|x\|\le1,\ \|M_F^*x\|\to0$. The sequence index is suppressed.

<a id="part-projection-onto-a-moving-power-graph-a-direct-form-of-the-moving-projections"></a>

#### (i) A direct form of the moving projections

Let $t=z^h,\ v=w^l$ with arbitrary $h,l\ge1$. Write $E_t=M_t M_t^*$ and similarly for the other monomials. For every fixed integer $N\ge1$ and either monomial $t$,

<a id="equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving"></a>

$$
\begin{gathered}
       E_{t^N} x=E_t x+o(1),\qquad
       \|M_F^* E_t x\|=o(1),\qquad
       E_t E_v x=E_v E_t x+o(1).
 \end{gathered}
\tag{9.6.16}
$$

 Here is a direct proof, also covering laws with a unitary summand in the shift decomposition. In [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) take $n=h$ and $D=(N+1)h$. We get $q=t^N H,\ t(1-q)=FG$ with $\|q\|_\infty\le1+o(1)$ and $\|G\|_\infty\|M_F^*x\|=o(1)$. One can at the same time require ${\rm dist}(q,[0,1])=o(1)$ uniformly, by composing with the polynomial in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) and factoring $1-p(q)$ by $1-q$. More explicitly, for each target accuracy first fix the polynomial and then sufficiently small slack in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), leaving a finite uniform budget at that accuracy. Choose the accuracy tending to zero slowly. This also works for any fixed finite list of test vectors.

Then $M_t^* M_q^*x=M_t^*x+o(1)$, and the range of $M_q$ is in the range of $E_{t^N}$. It follows that

$$
\|E_t x\|\le\|M_q^*x\|+o(1)
                   \le\|E_{t^N}x\|+o(1)\le\|E_t x\|+o(1).
$$

 The high part $E_t M_q^* x$ is $E_t x+o(1)$, so the low part has norm $o(1)$. Consequently

<a id="equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving-2"></a>

$$
E_t x=M_q^*x+o(1)=q x+o(1) .
\tag{9.6.17}
$$

 The last step uses the uniform small imaginary part and $M_q^*x=P_{\mathcal H_\sigma}\bar q x$. Adjoint commutation now gives singularity of the projection. Use the same choices on $x,E_t x,E_v x$ to get commutation in [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving). Also $E_w x=x+o(1)$, by taking $n=0,D=1$ with variable $w$ in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), then using adjoints and orthogonality. This proves [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving) from the power estimates alone.

Use the notation

$$
x_{00}=(1-E_t)(1-E_v)x,\quad
 x_{01}=(1-E_t)E_v x,\quad
 x_{10}=E_t(1-E_v)x,\quad x_{11}=E_t E_v x .
$$

 These sum to $x$ and are pairwise orthogonal up to $o(1)$. Each is singular, and each has the indicated low (0) or high (1) status for every fixed positive power of each monomial up to $o(1)$, by [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving). In particular a high status for $v$ permits replacing $\bar v^j x_{01}$ by a vector in $\mathcal H_\sigma$ at cost $o(1)$, for each fixed $j$. Indeed the distance is $\|(1-E_{v^j})x_{01}\|$.

<a id="part-projection-onto-a-moving-power-graph-the-exact-profile-away-from-the-outer-circle"></a>

#### (ii) The exact profile away from the outer circle

Take $0\le\eta\le1$, $|\omega|=1$, $g=t-\eta\omega v,\ u=\bar\omega t\bar v$. Let $R$ denote orthogonal projection (on $\mathcal H_\sigma$) onto $\ker M_g^*$, the orthogonal complement of the closure of the ideal. For $0\le\eta\le a<1$, uniformly over all exponents and phases,

<a id="equation-projection-onto-a-moving-power-graph-at-the-exact-profile-away-from-the"></a>

$$
\begin{aligned}
        R x&=x_{00}+\frac{1-\eta^2}{1-\eta u} x_{01}+o(1),\\
        \|R x\|^2&=\|x_{00}\|^2+(1-\eta^2)\|x_{01}\|^2+o(1),\\
        \|(1-R)x\|^2&=\|E_t x\|^2+\eta^2\|x_{01}\|^2+o(1).
 \end{aligned}
\tag{9.6.18}
$$

 The first line is in ambient $L^2$. Since $M_t$ is isometric, $M_g$ is bounded below by $1-a$. Thus $R x_{00}=x_{00}+o(1)$ by $M_g^* x_{00}=o(1)$. For $y=E_t x$, write $y=t^N M_{t^N}^* y+o(1)$ for fixed $N$, and replace $t^N$ by $(\eta\omega v)^N$ modulo $g$. This gives $\|R y\|\le a^N+o(1)$. Take the sequence limit first and then $N\to\infty$.

Set $f=x_{01},\ k=(1-\eta^2)f/(1-\eta u)$. Then $\bar g k=(1-\eta^2)\bar t f$ is orthogonal to $\mathcal H_\sigma$ since $E_t f=0$. Also

$$
f-k=-\eta\,g\,\bar\omega\bar v\,
                       (1-\eta u)^{-1} f .
$$

 Truncate the geometric series at fixed order. Its analytic replacement has error $o(1)$ by the high status for $v$, and the discarded tail costs $O_a(a^N)$. Hence $f-k$ has distance $o(1)$ to $g\mathcal H_\sigma$. This gives $R f=k+o(1)$. In addition $\langle u^j f,f\rangle=o(1)$ for every fixed $j\ge1$: replace $\bar v^j f$ by an analytic vector and use $E_t f=0$. Expand the geometric series to get $\langle k,f\rangle=(1-\eta^2)\|f\|^2+o(1)$. The norm formulas follow by orthogonality and self-adjointness of the projection.

<a id="part-projection-onto-a-moving-power-graph-approaching-the-outer-circle"></a>

#### (iii) Approaching the outer circle

If $\eta\to1$, including the value 1, one has

<a id="equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle"></a>

$$
\begin{aligned}
   \|R x_{01}\|+\|R x_{10}\|&=o(1),\\
   \int_{\mathbb T}\|R x_{11}\|^2\,dm(\omega)&=o(1).
 \end{aligned}
\tag{9.6.19}
$$

 The first line is uniform in the phase. In the second line the vector and law are fixed before integration. The function of phase is measurable by using a countable dense set to calculate distance to the ideal.

For $f=x_{01}$, use the high status for $v$ to obtain $R f=\eta^{-j} R P_{\mathcal H_\sigma}(u^j f)+o(1)$ for each fixed $j\ge0$. Indeed write $f=v^j f_j+o(1)$ and replace $v^j$ by $(t/(\eta\omega))^j$ modulo $g$. The functions $u^j f$ are mutually orthogonal up to $o(1)$ over any finite list by [Proposition 9.6.4(ii)](#part-projection-onto-a-moving-power-graph-the-exact-profile-away-from-the-outer-circle). Average over $0\le j<N$ and use contractivity to bound the limsup of $\|R f\|$ by $N^{-1/2}$. Interchange $t,v$ and use $\eta^j$ instead for $x_{10}$. For $x_{11}$ the high status for $t$ gives, for every fixed $N$,

<a id="equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle-2"></a>

$$
\|R x_{11}\|\le
 \left\|\frac1N\sum_{j=0}^{N-1}(\eta\bar u)^j x_{11}\right\|+o(1).
\tag{9.6.20}
$$

 The squared expression without the error integrates in $\omega$ to at most $1/N$. This proves [(9.6.19)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle). It also bounds the first norm on the left of [(9.6.20)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle-2) for a single phase by the square root of the mass of $x_{11}$ near $u=1$, plus $2/(N\inf|1-\eta\bar u|)$ on the complement and $o(1)$. No phase-uniform decay in the last line of [(9.6.19)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle) has been deduced.

<a id="part-projection-onto-a-moving-power-graph-two-exact-consequences-for-the-original-graph"></a>

#### (iv) Two exact consequences for the original graph

Take $v=w$, so $x_{00},x_{10}=o(1)$. Under failure and $s=1$ the following statements hold.

- For every fixed $0<a\le b<1$, the family of **all** parents and exponents $h$, with $a\le\eta\le b$ and arbitrary phases, has coefficients $1/a$ and $\sqrt{1-a^2}$, in the uniform and quadratic conventions of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). The upper bounds follow from [(9.6.18)](#equation-projection-onto-a-moving-power-graph-at-the-exact-profile-away-from-the); the matching bounds already hold at $\eta=a$ under [(9.6.12)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column), by [(9.6.13)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column-2), [(9.6.15)](#equation-a-graph-residual-in-terms-of-the-weighted-meaning-of-the-graph-computation).

- Under [(9.6.12)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column) the same equalities hold for the full interval $a\le\eta\le1$, including $a=1$. At $\eta=1$ take the **closed** ideal generated by $g$. Indeed $\|M_t^*x\|\le C_*\|M_F^*x\|\to0$, which removes $x_{11}$. For every sequence of parameters a subsequence converges in $[a,1]$, so [(9.6.18)](#equation-projection-onto-a-moving-power-graph-at-the-exact-profile-away-from-the) and [(9.6.19)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle) give the stated common bounds by [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). For $a=1$ the lower bound on the uniform coefficient is just failure, since [(9.6.12)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column) contains every parent for some exponent. These assertions concern one budget per tolerance for the whole interval, **not** individually chosen budgets at each $\eta$.

For $v=w$ and $\eta\to1$ the obstruction for unrestricted $h$ is now confined to $x_{11}$ near $\bar\omega t=w$ by [(9.6.20)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle-2). Averages over phase cannot simply be promoted to a supremum over laws that can depend on the chosen phase. For general moving $l$, even the $x_{00}$ term at the outer circle requires care, because $M_g$ need no longer be bounded below. No conclusion here excludes $s=1$.

<a id="proposition-summing-all-scales-on-an-arbitrary-analytic-graph"></a>

### Proposition 9.6.5. Summing all scales on an arbitrary analytic graph (conditional)

The decomposition in [Proposition 9.6.5(i)](#part-summing-all-scales-on-an-arbitrary-an-angular-decomposition-with-a-delay-on-one-side-only) and the positive masks in [Proposition 9.6.5(ii)](#part-summing-all-scales-on-an-arbitrary-a-positive-estimate-from-the-graph-moments) are unconditional. The main theorem in [Proposition 9.6.5(iii)](#part-summing-all-scales-on-an-arbitrary-common-quadratic-approximation-and-the-uniform-coefficient) assumes $S_z(m,\delta)\le1$. It keeps the original bidisk gap and row length. Let $A=A(\mathbb D^2)$, and let $a$ run over the entire disk algebra unit ball with **no** restrictions on degree, number of zeros, inner factors or size of derivatives. Put

$$
t=a(z),\qquad I_a=\overline{(w-t)A},\qquad
       \mathcal P_a=\{\nu\text{ a torus probability}:
                           \int (w-t)A\,d\nu=0\}.
$$

 The bar is uniform closure. The ideal consists exactly of the algebra functions vanishing on $w=t$. Indeed subtract the trace from each polynomial approximant. We prove a common quadratic approximation by **one algebra column** solving the graph equation and controlled in the uniform norm. The proof applies to all measures in $\mathcal P_a$ at once.

<a id="part-summing-all-scales-on-an-arbitrary-an-angular-decomposition-with-a-delay-on-one-side-only"></a>

#### (i) An angular decomposition with a delay on one side only

For $\|H\|_\infty\le1$ write $D=H(z,w)-H(z,t)$. First suppose $H$ is polynomial in $w$ with arbitrary disk algebra coefficients in $z$. There is a finite decomposition

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay"></a>

$$
\begin{aligned}
        D&=D_0+\sum_{n=2,4,8,\ldots} D_n,\qquad
        D_n\in I_a\cap w^n A,\qquad D_0\in I_a,\\
        |D_0|&\le C d,\qquad
        |D_n|\le C\min\{n d,(n d)^{-1}\},
        \quad d=|w-t|,\quad |z|=|w|=1 .
 \end{aligned}
\tag{9.6.21}
$$

 Use zero for the minimum when $d=0$. All constants are absolute. In particular $\sum_{n\ge0}|D_n|$ on the torus has a common bound, regardless of the number of scales.

Use the de la Vallée Poussin means $V_M$ in $w$ with multipliers $2(1-|j|/(2M))_+-(1-|j|/M)_+$. They have norm at most three, preserve through $M$, and vanish at $2M$ and above. Write

$$
H=V_8 H+\sum_{n=1,2,4,\ldots} P_n,\qquad
          P_n=(V_{16n}-V_{8n})H .
$$

 Each block has norm at most six and $w$-degrees strictly between $8n$ and $32n$. Suppress $z$ in arguments. Set

$$
B_1(v)=1,\qquad B_n(v)=n^{-1}\sum_{j=n}^{2n-1}v^j
      \quad(n=2,4,\ldots),\qquad
  \phi_n=B_n-B_{2n},\qquad L_n=H-V_{16n}H .
$$

 The omission of the powers below $n$ in the long averages is important. For each $n$ consider

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2"></a>

$$
\begin{aligned}
    R_n &= B_n(t/w) P_n(w)-B_n(w/t)P_n(t),\\
    J_n &= \phi_n(t/w)L_n(w)-\phi_n(w/t)L_n(t) .
 \end{aligned}
\tag{9.6.22}
$$

 All formulas are expanded after canceling negative exponents, including at $t=0$. The $t/w$ terms have a factor $w^n$ because $P_n$ starts above $8n$, $L_n$ above $16n$ and the mask degrees are less than $4n$. The $w/t$ terms also have the factor $w^n$ for $n\ge2$ by the chosen starting exponents. The same large gaps in degree allow all negative powers of $t$ to cancel. Each difference in [(9.6.22)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2) vanishes on the graph, also at $w=t=0$.

Put $D_n=R_n+J_n$ for $n\ge2$, and take for $D_0$ the trace difference of $V_8 H$ plus $R_1+J_1$. For a block $P_m$, the sum of the masks $\phi_n$ for $n<m$ is $1-B_m$, and $L_n=\sum_{m>n}P_m$. This proves the identity in [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay).

Here are details for the bounds when $t$ need not be unimodular. Fix $z$ and denote by $P$ either $P_n$ or $L_n$. It is divisible by $w^{8n}$, with the quotient bounded by six. Hence the $w/t$ terms are bounded even for $|t|<1$, using $|P(t)|\le6|t|^{8n}$ and $\deg B_{2n}<4n$. For $n\ge2$, the geometric sum formula gives bounds $C/(n d)$ for every term on the torus, using $|1-t/w|=d,\ |1-w/t|=d/|t|$, with the extra powers of $t$ absorbing possible growth. The bounds at $t=0$ follow by continuity.

For $n d\le1/8$ we have $|t|\ge1-1/(8n)$. Each of the averages evaluated at $t/w$ or $w/t$ differs from one by at most $C n d$, by telescoping each power. Thus both terms with $\phi_n$ are small, **without** differentiating $L_n$. For the two terms in $R_n$ also use $|P_n(w)-P_n(t)|\le C n d$, by Bernstein's inequality and integration on the segment. The bounded estimates suffice between $1/8$ and 1. The same argument for $n=1$, with the degree bound for $V_8 H$, gives the estimate on $D_0$. This completes [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay).

For an arbitrary $H\in A$ take a Fejér approximation in $w$ at an order allowed to depend on $H$ and the desired accuracy. Its norm is at most one and the trace differences approximate $D$ uniformly. Thus [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) is available to arbitrary uniform accuracy with unchanged constants.

<a id="part-summing-all-scales-on-an-arbitrary-a-positive-estimate-from-the-graph-moments"></a>

#### (ii) A positive estimate from the graph moments

Suppose $q_n\in w^n A$ for the positive dyadic indices of [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay), and $q_0\in w A$ for the initial term. Assume all the values of the $q_n$ are at distance at most $\epsilon$ from $[0,1]$. Then uniformly,

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph"></a>

$$
\lim_{\epsilon\downarrow0}
        \ \sup_{\nu\in\mathcal P_a}
        \int\sum_{n\ge0}|D_n q_n|\,d\nu=0 .
\tag{9.6.23}
$$

 The limit is uniform also over $a,H$, the number of terms and all the permitted choices of $q_n$. The sum in [(9.6.23)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph) is **inside** the integral.

For a positive integer $k$ use the analytic polynomial $\psi_k$ whose constant term is real and whose real part on the circle is

$$
f_k(e^{i\theta})=
      |k^{-1}\textstyle\sum_{j=0}^{k-1} e^{ij\theta}|^2
                      (1-\cos(k\theta)).
$$

 It has degree at most $2k-1$, $\psi_k(1)=0$ by evenness, and $\Re\psi_k\ge0$ on the closed disk. For $|v|\le1$ write $d=|1-v|$. We use

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph-2"></a>

$$
\begin{gathered}
 |\psi_k(v)|\le C\min\{k d,(k d)^{-1}\},\\
      \Re\psi_k(v)\ge c(\alpha)>0
          \quad\text{if }0<\alpha\le k d\le 1/4.
 \end{gathered}
\tag{9.6.24}
$$

 Indeed the full Fourier coefficients are the tent $k^{-1}(1-|j|/k)_+$ minus the average of its two translates by $k,-k$. The analytic coefficients keep the constant and double the positive ones. They have bounded absolute sum and total variation $O(1/k)$, including endpoint jumps to zero. Summing the powers after subtracting the value at 1 or multiplying by $1-v$ proves the upper bound.

For the lower bound the boundary formula is bounded below by a positive constant depending on $\alpha$ on $\alpha/4\le k|\theta|\le2$, by the sine formula. Write $v=r e^{i\gamma}$, $-\pi\le\gamma\le\pi$. If $1-r\ge\alpha/(4k)$, the arc $1\le k\theta\le2$ has Poisson mass bounded below depending only on $\alpha$, since $|v-1|\le1/(4k)$. Otherwise $3\alpha/4\le k|\gamma|\le\pi/4$ by the chord estimates. Use the arc $|\theta-\gamma|\le\alpha/(4k)$, which has Poisson mass bounded below by an absolute constant, or use the point itself for $r=1$. This proves [(9.6.24)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph-2).

On the torus take $v=t/w$, so $d=|w-t|$. For $2k-1\le n$, or $k=1,n=0$, we have

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph-3"></a>

$$
q_n\psi_k(t/w)\in (w-t)A,\qquad
                 \int q_n\psi_k(t/w)\,d\nu=0 .
\tag{9.6.25}
$$

 Indeed the negative powers are canceled by the available $w$-power and $\psi_k(1)=0$. Put $q_n^+$ equal pointwise to the nearest number in $[0,1]$. Consequently

$$
\int q_n^+\Re\psi_k(t/w)\,d\nu
                    \le\epsilon\int|\psi_k(t/w)|\,d\nu.
$$

Fix $0<\lambda<1<L$, and take a dyadic integer $B\ge4L$. For the indices $n\ge B$ use $k=n/B$. The absolute values of these masks have bounded **pointwise sum** by [(9.6.24)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph-2) and geometric summation. On $\lambda\le n d\le L$ the lower bound there applies with $\alpha=\lambda/B$. Thus the sum of the integrals of $q_n^+$ on the respective middle regions is $O_{\lambda,B}(\epsilon)$. Outside them the sum of the pointwise bounds in [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) is $O(\lambda+1/L)$. For the finitely many remaining indices use $\psi_1(v)=1-v,\ \Re(1-v)\ge d^2/2$; by Cauchy-Schwarz their contribution is $O_B(\sqrt\epsilon)$. Replacing $q_n^+$ by $|q_n|$ costs $O(\epsilon)$ in total by [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay). First send $\epsilon$ to zero and then $\lambda$ to zero and $L$ to infinity. This proves [(9.6.23)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph) without multiplying a small error by the number of dyadic scales.

<a id="part-summing-all-scales-on-an-arbitrary-common-quadratic-approximation-and-the-uniform-coefficient"></a>

#### (iii) Common quadratic approximation and the uniform coefficient

Assume $S_z\le1$. Use symmetry and [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent). For the parents $\delta\le|F|\le1$, every $\epsilon>0$ permits all the choices in [(9.6.23)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph) with

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform"></a>

$$
1-q_0=F G_0,\qquad w^n(1-q_n)=F G_n,\qquad
          \sup_n\|G_n\|_\infty\le C_\epsilon .
\tag{9.6.26}
$$

 For $n\ge2$ use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $D=2n$, and for the initial term with $n=0,D=1$. Compose the residual factor $w^n H$ (or $w H$ initially) with the polynomial of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) and factor $1-p(u)$ by $1-u$. Choose the polynomial first and then the slack in the power estimate. The constant is independent of all exponents.

The following holds for every $\tau>0$, with a common budget $K_\tau$ depending only on $\tau,m,\delta$:

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-2"></a>

$$
\boxed{\quad
 \begin{gathered}
   \forall F,a,\quad \exists J\in A^{m\times1},\quad
       \|J\|_\infty\le K_\tau,\quad F(z,t)J(z,t)=1,\\
   \sup_{\nu\in\mathcal P_a}\|1-FJ\|_{L^2(\nu)}\le\tau .
 \end{gathered}\quad}
\tag{9.6.27}
$$

 In fact for **any** $D\in I_a$ of uniform norm at most one we can approximate $D$ by $F Y\in I_a$ in this common quadratic norm with uniform budget on $Y$. Indeed take $H=D$ in [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay), using uniform approximation first if needed. Set

$$
Y=D_0 G_0+\sum_{n\ge2}(D_n/w^n)G_n .
$$

 These are analytic terms, and on the torus $\|Y\|_\infty\le C C_\epsilon$ by [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay), [(9.6.26)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform). Moreover $F Y=\sum D_n(1-q_n)\in I_a$. The remaining sum $\sum D_n q_n$ has uniform bound $2C$ for small $\epsilon$, and arbitrarily small first norm in every permitted law by [(9.6.23)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph). Hence its second norm is arbitrarily small, uniformly, with the initial approximation error added only once.

For [(9.6.27)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-2) take a disk algebra inverse $J_0(z)$ of $F(z,t)$ of norm bounded in terms of $m,\delta$, using the disk corona theorem and dilation. Apply the preceding assertion to $D=1-FJ_0$ after dividing by its common bound, then add the rescaled correction to $J_0$. This proves [(9.6.27)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-2).

For the pairs $(F,I_a)$ with all analytic graphs, [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) therefore yields the uniform coefficient

<a id="equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-3"></a>

$$
\lim_{K\to\infty}\sup_{F,a}
       \inf_{\|J\|_\infty\le K,\ 1-FJ\in I_a}
                 \|1-FJ\|_\infty=S_z.
\tag{9.6.28}
$$

 If there is a uniform inverse this is zero. Under failure the assumption implies $S_z=1$. Then [(9.6.27)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-2) gives vanishing quadratic coefficient and [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) gives one in [(9.6.28)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-3). This includes $w=z^h$ at all exponents, removing the single-phase gap of [(9.6.20)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle-2) for that graph. No assumption that $z^h$ has a bounded lift is needed here.

The assertion is conditional on the non-strict endpoint. It does not imply a residual strictly below one. The measure must satisfy the graph moment relations for this proof of the summed estimate. An arbitrary law in the test [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) is not known to satisfy them.

<a id="part-summing-all-scales-on-an-arbitrary-checks-on-the-finite-operations"></a>

#### (iv) Checks on the finite operations

Tested the coefficient formulas [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay)–[(9.6.22)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay-2) for random scalar polynomials of degrees 2, 17, 32, 33, 63, 127, 260 and 520 and five values of $|t|$ including 0, $10^{-26}$, 0.4, 0.9999 and 1. In all 40 cases the coefficient reconstruction error in Euclidean norm was below $2\cdot10^{-15}$, and the norm of the prohibited low coefficients and the error in the trace at $t$ were below the same tolerance. For the 13 dyadic masks $1\le k\le4096$, on a 5001-point circle grid and five interior points their real parts were nonnegative within $10^{-10}$ and the maximal sum of absolute values was less than 3.60. The estimates in the proof use no numerical bound on the sums.

<a id="proposition-scaled-graphs-through-the-outer-circle"></a>

### Proposition 9.6.6. Scaled graphs through the outer circle (conditional)

Assume $S_z(m,\delta)\le1$. All rows obey $\delta\le|F|\le1$ on the entire closed bidisk. Put $g=z^h-\eta w$, with **any** integer $h\ge1$ and $0<a\le\eta\le1$. Phases may be incorporated by rotation. Use the closed ideals $\overline{gA}$. For the full family, under failure of uniform inversion,

<a id="equation-scaled-graphs-through-the-outer-circle"></a>

$$
\boxed{\quad S_{\mathscr C}=1/a,\qquad
                 B_{\mathscr C}=\sqrt{1-a^2}.\quad}
\tag{9.6.29}
$$

 In particular this uses a common budget through $\eta=1$, without assuming a bounded lift for $z^h$. The supremum over parameters and laws is taken **before** the budget limit. The uniform coefficient uses the norm of the residual, the quadratic coefficient the order of choices of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). If there is uniform inversion both are zero.

By [(9.6.18)](#equation-projection-onto-a-moving-power-graph-at-the-exact-profile-away-from-the) and [(9.6.13)](#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column-2)–[(9.6.15)](#equation-a-graph-residual-in-terms-of-the-weighted-meaning-of-the-graph-computation) it remains only to show the following for arbitrary sequences $\eta\to1$. With $\|x\|\le1,\ \|M_F^*x\|\to0$ on the varying analytic closures $\mathcal H_\sigma$, and $R$ the projection onto $\ker M_g^*$, we have

<a id="equation-scaled-graphs-through-the-outer-circle-2"></a>

$$
\|R x\|=o(1).
\tag{9.6.30}
$$

 The exact case $\eta=1$ follows from [(9.6.27)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-2) and [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the), or the low part argument below without a cutoff. We treat $0<\eta<1$ tending to 1.

<a id="part-scaled-graphs-through-the-outer-circle-removing-the-high-frequencies"></a>

#### (i) Removing the high $w$-frequencies

Fix $c>0$ small, and set $N=\lfloor c/(1-\eta)\rfloor$, eventually positive. Then $\eta^N\to e^{-c}$. For $y=E_{w^N} x$ the conclusion [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving) gives singularity and high status for $w^N$. Also $\ker M_g^*\subset\ker M_{z^{hN}-\eta^N w^N}^*$ by divisibility. Apply [(9.6.18)](#equation-projection-onto-a-moving-power-graph-at-the-exact-profile-away-from-the) to this latter projection:

<a id="equation-scaled-graphs-through-the-outer-circle-removing-the-high-frequencies"></a>

$$
\limsup\|R y\|\le\sqrt{1-e^{-2c}} .
\tag{9.6.31}
$$

 The other piece $x_0=(1-E_{w^N})x$ is singular and exactly orthogonal to $w^N\mathcal H_\sigma$.

<a id="part-scaled-graphs-through-the-outer-circle-using-the-unscaled-angular-sum-at-low-frequencies"></a>

#### (ii) Using the unscaled angular sum at low frequencies

Take $t=z^h$, and a disk algebra column $J_0(z)$ inverting $F(z,t)$ with common bound $D_*$. Then $D=1-FJ_0$ vanishes on the **unscaled** graph. Fix a small uniform approximation error, use [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) after rescaling, and take [(9.6.26)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform) with $\epsilon>0$. All terms $D_n$ with $n\ge N$ pair to zero on multiplying by any analytic vector and pairing with $x_0$. For the other terms put $Y=D_0G_0+\sum_{2\le n<N}(D_n/w^n)G_n$, with a common bound depending on $\epsilon$. Thus for every unit $f\in\ker M_g^*$,

$$
|\langle f,x_0\rangle|
       \le (\|J_0\|_\infty+\|Y\|_\infty)\|M_F^*x_0\|
              +\big\|\sum_{0\le n<N}D_n q_n\big\|_{L^2(\nu)}
              +\text{approximation error},
   \qquad \nu=|f|^2\sigma .
$$

 Indeed $\int g A\,d\nu=0$ since $gf A\subset g\mathcal H_\sigma$. Apply [(9.6.25)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph-3) with its modified moment identity

<a id="equation-scaled-graphs-through-the-outer-circle-using-the-unscaled-angular-sum-at"></a>

$$
\int q_n\psi_k(t/w)\,d\nu
                         =\psi_k(\eta)\int q_n\,d\nu .
\tag{9.6.32}
$$

 Subtract the constant $\psi_k(\eta)$ and cancel the powers of $w$ to see divisibility by $t-\eta w$. For the same dyadic choices $k=k(n)$ as in [(9.6.23)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph),

$$
\sum_{0\le n<N}|\psi_{k(n)}(\eta)|
             \le C(1-\eta)\sum_{0\le n<N} k(n)
             \le C(1-\eta)(1+N)\le C c+o(1).
$$

 Use $k(0)=1$. This replaces the small total error in [(9.6.23)](#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph) by $O(\epsilon+c)+o(1)$ at the integrated mask step. For clarity, the first-norm contribution of the terms with $n d\notin[\lambda,L]$ at $n\ge B$ is $O(\lambda+1/L)$. On the middle regions the bound is $O_{\lambda,B}(\epsilon+c)+o(1)$, with dyadic $B\ge4L$ fixed. For the initial finitely many terms use the square root estimate with $\epsilon+c$ instead. The second norm is small by the uniform pointwise bound. These estimates are independent of $f$ and $N$.

First take the sequence limit at fixed $c,\epsilon,\lambda,L,B$ and fixed approximation accuracy. Next decrease the error, $\epsilon$ and $c$ to zero, and finally decrease $\lambda$ and increase $L$. With [(9.6.31)](#equation-scaled-graphs-through-the-outer-circle-removing-the-high-frequencies) this proves [(9.6.30)](#equation-scaled-graphs-through-the-outer-circle-2). Taking subsequences of $\eta\in[a,1]$ with convergent parameters proves [(9.6.29)](#equation-scaled-graphs-through-the-outer-circle), including $a=1$.

<a id="part-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed-power-estimates"></a>

#### (iii) A version for maps with delayed power estimates

The upper bounds in [(9.6.29)](#equation-scaled-graphs-through-the-outer-circle) persist for $g=t-\eta w$ with $t=t(z)$ in any family of disk algebra contractions satisfying the following hypothesis. For every fixed $k\ge1,\epsilon>0$ there is a common bound $C_{k,\epsilon}$ and for every $n\ge1$ there are $q\in t^{kn} A$ and $J$ with

<a id="equation-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed"></a>

$$
t^n(1-q)=FJ,\qquad \|J\|_\infty\le C_{k,\epsilon},\qquad
 \|q/t^{kn}\|_\infty\le C_{k,\epsilon},\qquad
             {\rm dist}(q,[0,1])\le\epsilon.
\tag{9.6.33}
$$

 To use the proof below, we specify the dependence more precisely. It suffices to have $q_*=t^{kn}H$, $\|H\|_\infty\le1+\xi,\ t^n(1-q_*)=FJ_*$, with a finite common bound on $J_*$ for each fixed $k,\xi>0$. Composition with a fixed polynomial as in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) gives [(9.6.33)](#equation-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed) with a bound for $q/t^{kn}$ independent of $k$ at each fixed $\epsilon$. That independence, or at least subexponential growth in $k$, is required here. For $t=z^h$ this follows from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with ratio $k+1$, uniformly in $h$. The quotient bound means a bound on a chosen factor also when $t$ is identically zero.

We give a direct proof of the needed high estimate, without using isometric multiplication by $t$. Suppose $n$ moves and $\eta^n\to b<1$; allow $b=0$. Let $y=E_{w^n}x$ and choose [(9.6.33)](#equation-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed). Set $y_0=(1-M_q^*)y$. By [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving),

$$
\|M_{t^n}^*y_0\|\le C_{k,\epsilon}\|M_F^*y\|=o(1),
         \qquad \|y_0\|\le(1+\epsilon)\|y\|.
$$

 For every fixed $j\ge1$, $E_{w^{jn}} y_0=y_0+o(1)$. Indeed the projection $E_{w^{jn}}$ acts on every bounded singular test as the adjoint of a scalar multiplier up to $o(1)$, by [(9.6.17)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving-2), with the same multiplier on $y,y_0$. It therefore commutes with $1-M_q^*$ on $y$ to this accuracy, and the claim follows from [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving). For $f\in\ker M_g^*,\ \|f\|\le1$, put $u=t^n\bar w^n$. Then

$$
\int u^j |y_0|^2\,d\sigma=o(1),\qquad
       \langle u^j y_0,f\rangle
                    =\eta^{nj}\langle y_0,f\rangle+o(1).
$$

 Replace $\bar w^{nj}y_0$ by its analytic projection and use the preceding adjoint estimate for the first assertion, or $t^{nj}\equiv\eta^{nj}w^{nj}$ modulo $g$ for the second. For every fixed polynomial $P$,

$$
\|P(u)y_0\|^2\le
           \|P\|_{H^2}^2\|y_0\|^2+o(1).
$$

 Indeed the harmonic polynomial extending $|P|^2$ from the circle majorizes $|P|^2$ in the disk, so only the analytic and conjugate moments above are needed. Taking $P(v)=\sum_{j=0}^L b^j v^j$ and then $L\to\infty$ shows $\limsup\|R y_0\|\le(1+\epsilon)\sqrt{1-b^2}$. Also

$$
|\langle M_q^*y,f\rangle|\le
        2\epsilon+\|M_q^* f\|\le
               2\epsilon+\|q/t^{kn}\|_\infty\,\eta^{kn}.
$$

 The first step uses the small imaginary part. Now let $k$ increase at fixed $\epsilon$, and only afterwards let $\epsilon$ decrease. This gives

<a id="equation-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed-2"></a>

$$
\limsup\|R E_{w^n}x\|\le\sqrt{1-b^2}.
\tag{9.6.34}
$$

 Apply it with $n=1$ for $\eta\to b<1$ (since $E_w x=x+o(1)$), and with $n=N$ in [(9.6.31)](#equation-scaled-graphs-through-the-outer-circle-removing-the-high-frequencies). The entire low argument used only the Schur property of $t(z)$. This proves the stated extension, subject to the growth qualification in [(9.6.33)](#equation-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed).

There is no deduction of [(9.6.33)](#equation-scaled-graphs-through-the-outer-circle-a-version-for-maps-with-delayed) for arbitrary Schur maps. The endpoint itself is still a hypothesis. Even the bound one at $a=1$ in [(9.6.29)](#equation-scaled-graphs-through-the-outer-circle) allows failure.

<a id="proposition-sharp-residual-and-weighted-coefficients-on-finite-unions-of-graphs"></a>

### Proposition 9.6.7. Sharp residual and weighted coefficients on finite unions of graphs

**Unconditional**, with $\delta\le|F|\le1$ on the full closed bidisk, $F\in A^{1\times m}$, $A=A(\mathbb D^2)$. Write $s=S_z=S_w$. For any fixed $b\ge1$ take arbitrary disk algebra contractions $t_1(z),\ldots,t_b(z)$ and the closed ideals

$$
I=\overline{\big(\prod_{i=1}^b(w-t_i)\big)A}.
$$

 No separation, degree, derivative or strict range condition is imposed. Coincident graphs are allowed, with the **product** ideal also in that case. Use the uniform residual and quadratic definitions of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) for the collection of all these pairs $(F,I)$. Then

<a id="equation-sharp-residual-and-weighted-coefficients-on-finite"></a>

$$
\boxed{\qquad S_{\mathscr C_b}=s,\qquad
                          B_{\mathscr C_b}=B_z .\qquad}
\tag{9.6.35}
$$

 This removes the endpoint hypothesis of [(9.6.28)](#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-3) and allows a finite product. The budget for prescribed tolerance can depend on $b$. The equality concerns the limiting coefficients. The upper bound holds for any subfamily. For the lower bound one may use $t_i=0$ for all $i$, or a sequence with at least one graph tending to zero locally uniformly, as detailed below.

<a id="part-sharp-residual-and-weighted-coefficients-on-masks-whose-absolute-sum-is-as-close-to-one-as"></a>

#### (i) Masks whose absolute sum is as close to one as desired

All indices $n\ge1$ of scales are dyadic. Let $h(x)=\min(x,1/x),\ h(0)=0$. Write

$$
\Phi_n(v)=\frac1n+\frac2n\sum_{l=1}^{n-1}(1-l/n)v^l,
   \qquad \theta_n=\Phi_n-\Phi_{2n}.
$$

 Use [(39.2.10)](localization-and-domination.md#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation), which is a polynomial estimate independent of the endpoint. Thus for $|v|\le1,\ d=|1-v|$,

$$
0\le\Re\Phi_n\le1,\quad \Re\theta_n\ge0,\qquad
  |\Phi_n|\le C/(nd),\qquad
  |\Im\Phi_n|+|\theta_n|\le C h(nd).
$$

 These follow also from the boundary real part $|n^{-1}\sum_{0\le l<n}v^l|^2$ of $\Phi_n$, the differences of its coefficients and $\Phi_n(1)=1$.

Take $J\ge1$, put

$$
Y_n(v)=J^{-1}\sum_{j=0}^{J-1}\big(1-\Phi_{2^j n}(v)\big),
       \qquad Y_{1/2}=0,\qquad A_n=Y_n-Y_{n/2}.
$$

 The first difference is special. For $n\ge2$, $A_n=(\Phi_{n/2}-\Phi_{2^{J-1}n})/J$. Thus $\Re A_n\ge0,\ 0\le\Re Y_n\le1,\ |\Im Y_n|\le C/J$. Moreover

$$
\sum_n|\Im A_n(v)|\le C/J,\qquad
      \sum_n|A_n(v)|\le1+C/J .
$$

 For the first term use $\sum_k|\Im\Phi_k(v)|\le C$. For $J=1,n=1$, $A_1=0$, which is harmless.

For $|v_i|\le1,\ d=\min_i|1-v_i|$, put

$$
Z_n=\prod_{i=1}^b Y_n(v_i),\qquad
            \Theta_n=Z_n-Z_{n/2}.
$$

 Then

<a id="equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as"></a>

$$
\begin{gathered}
      \deg_{\rm total}\Theta_n\le b\,2^{J-1}n,\qquad
      \Theta_n\in\big(\prod_i(1-v_i)\big)\mathbb C[v_1,\ldots,v_b],
       \qquad \sum_n\Theta_n=\mathbf1_{d>0},\\
      |\Theta_n|\le C_{J,b}h(nd),\qquad
      \boxed{\ \sum_n|\Theta_n|\le1+C_b/J.\ }
 \end{gathered}
\tag{9.6.36}
$$

 For $nd\le1$ use the factor attaining the minimum, with $|1-\Phi_k(v)|\le C k|1-v|$ by the coefficient formula. For $nd>1,\ n\ge2$ expand the product difference and use the bound on each $A_n$ from the decay of $\Phi$. If $n=1$, $d\le2$ suffices. The sum follows by limits. For the last bound compare the product increment to $\prod_i\Re Y_n(v_i)-\prod_i\Re Y_{n/2}(v_i)$. These real increments are nonnegative with sum at most one. In their telescoping expansions the replacement error is at most

$$
C_b\sum_i\big(|\Im A_n(v_i)|+J^{-1}|A_n(v_i)|\big).
$$

 Indeed in a term with a single difference $A_n$ all the other factors are $Y_n,Y_{n/2}$ with bounded norm and imaginary part $O(1/J)$. Sum to get [(9.6.36)](#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as). No factor depending on the total number of angular scales remains.

<a id="part-sharp-residual-and-weighted-coefficients-on-a-uniform-algebraic-assertion-for-arbitrary-substitutions"></a>

#### (ii) A uniform algebraic assertion for arbitrary substitutions

Take any sequence of parents and of contractions $a_i(z,w)\in A$ for $1\le i\le b$, **allowing dependence on $w$**. Work in the Banach algebra

$$
\mathcal R=\ell^\infty(A)/
                    \overline{F\ell^\infty(A^m)}
$$

 of [Proposition 24.1.1](ordered-paths-and-singular-tests.md#proposition-uniform-division-along-chains-of-powers). For a single $a$, let $\mathcal J_a$ consist of all classes

$$
[H(z,w,w)-H(z,w,a(z,w))],
          \qquad H\in\ell^\infty(A(\mathbb D^3)).
$$

 This is an ideal because multiplication by a bounded function of $z,w$ preserves the form. We prove

<a id="equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary"></a>

$$
\boxed{\quad
    \mathcal J_a=e_a\mathcal R,\qquad e_a^2=e_a,\qquad
    \left\|\prod_{i=1}^b e_{a_i}\right\|_{\mathcal R}\le s .
       \quad}
\tag{9.6.37}
$$

 In particular the ideals are already closed. For $a=r w$ with $0\le r<1$ possibly moving, the distance is $1-r$. The quotient assertion is not an assertion about the closed principal ideal $\overline{(w-a)A}$ in each individual algebra.

Here is a proof. Put $v_i=a_i(z,w)/w$ on the torus, and $D=\prod_i (H_{i,w}-H_{i,a_i})$ for any such bounded $H_i$. Denote the two evaluations as in the definition of $\mathcal J$. To any prescribed uniform accuracy use [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) for each difference. In that formula the original variables $z,w$ are just parameters before evaluating the third variable at $w,a_i$. All cancellations giving a factor $w^n$ therefore remain valid. Expand the product, grouping by the largest index as in [(39.2.2)](localization-and-domination.md#equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate-2). We obtain a finite sum for each parent,

<a id="equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-2"></a>

$$
D\simeq\sum_n D_n,\quad D_n\in w^{r_n}A,\quad
       |D_n|\le C h(nd),\quad d=\min_i|w-a_i|,\qquad
       r_1=0,\ r_n=n\quad(n\ge2).
\tag{9.6.38}
$$

 Indeed when $nd\le1$ sum the entire array up to $n$ for the factor realizing the minimum, and otherwise bound a factor realizing the maximal index. Constants include the bounds of the $H_i$. The number of terms can depend on the sequence index and the approximation accuracy.

Fix $J$, and let $M=b\,2^{J-1}$. For any fixed integer $K>M+1$ and $\xi>0$, use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in $w$ to choose

$$
q_n\in w^{Kn} A,\quad \|q_n\|_\infty\le s+\xi,\qquad
       w^{r_n}(1-q_n)=F G_n,\quad \sup_n\|G_n\|_\infty\le C_{K,\xi}.
$$

 Use exponents $r_n,r_n+Kn$. For all sufficiently large $n$ at each individual parent choose $q_n=0$, increasing the common bound if needed. Indeed $w^n$ has a lift of uniformly bounded cost eventually, as proved in [Proposition 24.1.1(i)](ordered-paths-and-singular-tests.md#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row) of Power chains. Set

$$
Q=\sum_n \Theta_n(v_1,\ldots,v_b)\,q_n .
$$

 This is finite at each parent and analytic by cancellation. Its norm is at most $(1+C_b/J)(s+\xi)$. The class belongs to each $\mathcal J_{a_i}$. To see this, replace $a_i$ in the formula by a free third variable. The polynomial cancellations still hold and [(9.6.36)](#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as) bounds the tridisk norm. The new function is zero on substitution of $w$ and gives $Q$ on substitution of $a_i$. Use its negative if necessary.

We show

<a id="equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-3"></a>

$$
[(1-Q)D]=0.
\tag{9.6.39}
$$

 Choose a large fixed dyadic $B$. For [(9.6.38)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-2) take a second array $p_n$ by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in the same way as $q_n$ but with delay $K'n,\ K'>(M+1)B$, slack one. Replacing $D_n$ by $D_n p_n$ changes the sum by $F$ times a column of uniformly bounded norm by $\sum |D_n|\le C$ and the lift at $r_n$. Now on the torus

$$
(1-Q)\sum_n D_n p_n
              =\sum_{n,l}D_n p_n\Theta_l(v)(1-q_l).
$$

 At $d=0$ the original terms $D_n$ vanish. Elsewhere the equality uses [(9.6.36)](#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as). For $l\le B n$, each summand on the right is $F$ times $D_n(p_n/w^{r_l})\Theta_l(v)G_l$. The column is analytic since $K'n\ge r_l+Ml$; their sum has a common bound by the two pointwise absolute sums. This partial double sum is finite. The rest has uniform norm bounded by

$$
C_{J,b}\sum_{\substack{a>B\\a\ {\rm dyadic}}}
                          (1+\log a)/a ,
$$

 up to the fixed bounds of the inputs and slack. Indeed for each ratio $a=l/n$, sum $h(nd)h(and)$ by splitting at $nd=1/a,1$. This tail is the difference of algebra functions. Individual tail summands need not be analytic separately. Let the uniform approximation error in [(9.6.38)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-2) go to zero and then $B\to\infty$, with no need to bound the lift uniformly in $B$. This proves [(9.6.39)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-3).

For one map [(9.6.39)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-3) says $[Q]$ is the identity of the ideal $\mathcal J_a$, proving the first assertions in [(9.6.37)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary). It is unique, hence independent of all choices. For several maps $[Q]$ belongs to each ideal and acts as identity on $\prod_i e_{a_i}$, by using representatives of those idempotents for the factors in [(9.6.39)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-3). Thus $[Q]=\prod_i e_{a_i}$. Let $\xi\downarrow0,\ J\to\infty$ to obtain the norm in [(9.6.37)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary). At no point is $s\le1$ used.

<a id="part-sharp-residual-and-weighted-coefficients-on-exact-graph-constraints-and-the-sharp-coefficient"></a>

#### (iii) Exact graph constraints and the sharp coefficient

Now set $a_i=t_i(z)$. Take disk inverses $U_i(z)$ of $F(z,t_i(z))$ of uniformly bounded norm. Then $1-FU_i$ is a difference in $\mathcal J_{a_i}$ by using $H_i(z,w,v)=1-F(z,v)U_i(z)$. Thus $e_{a_i}=1$ and

$$
[Q]=1,\qquad Q\in \big(\prod_i(w-t_i)\big)A
                        \quad\text{at every parent}.
$$

 The second inclusion is exact by the polynomial factors in [(9.6.36)](#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as) and the delay. This even handles repeated factors. Write $1-FU=D=\prod_i(1-FU_i)$ by telescoping, with common bound $C_b'$ on $U,D$. Here $D\in I$, since a function vanishing on a single graph is a uniform limit of multiples of $w-t_i$ by subtracting the graph trace from polynomial approximants. Given $\eta>0$, take a bounded sequence of columns $V$ with $E=1-Q-FV,\ \|E\|_\infty\le\eta$. Then

<a id="equation-sharp-residual-and-weighted-coefficients-on-finite-exact-graph-constraints-and-the-sharp"></a>

$$
1-F(V+EU)=Q+E D\in I,\qquad
        \|Q+E D\|_\infty\le(1+C_b/J)(s+\xi)+C_b'\eta .
\tag{9.6.40}
$$

 All slacks can be made arbitrarily small. This works for **every** sequence. If a common budget for one prescribed slack failed, take a sequence failing at budgets $1,2,\ldots$. The bounded sequence in [(9.6.40)](#equation-sharp-residual-and-weighted-coefficients-on-finite-exact-graph-constraints-and-the-sharp) with a smaller slack contradicts those failures. This proves the uniform upper bound in [(9.6.35)](#equation-sharp-residual-and-weighted-coefficients-on-finite).

For the lower bound take all $t_i=0$, so the ideal imposes the slice condition. More generally suppose every fixed row can be paired with a sequence of lists having one graph tending locally uniformly to zero. Any common bound on columns and residuals for this collection passes by Montel to a bounded analytic column with the same bounds and $F(z,0)G(z,0)=1$. Dilate and correct that slice by an individual algebra inverse as in [Proposition 9.6.3(iii)](#part-a-graph-residual-in-terms-of-recovering-the-full-slice-with-the-original-gap) of Graph residual, with arbitrarily small uniform slack. Thus $s$ is still a lower bound. In particular all $w=z^h$ with arbitrary unbounded exponents already suffice.

Finally [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) gives the quadratic equality under failure since the parent family contains all rows. With uniform inversion both constants are zero. This completes [(9.6.35)](#equation-sharp-residual-and-weighted-coefficients-on-finite). In particular a fixed product of any number of graph factors has the same worst limiting coefficient. The order of the supremum over the number of factors and the budget limit has not been exchanged.

<a id="part-sharp-residual-and-weighted-coefficients-on-a-numerical-check-of-the-averaging-operation"></a>

#### (iv) A numerical check of the averaging operation

For a single variable, changing the initial offset in the average amounts to using $(\Phi_{\max(1,n/2^{J-1})}-\Phi_{2n})/J$ at index $n$, i.e. averaging shifted $\theta$'s with zero padding on the left. This tests the same telescoping bound. On a grid of circle and disk points including geometric distances to one, the largest partial sums of absolute values through 90 scales for $J=1,2,4,8,16,32$ were respectively about $1.803,1.688,1.494,1.282,1.143,1.072$. The proof uses the coefficient bounds, not these numerical values.

<a id="proposition-a-sharp-coefficient-for-delayed-division-on-moving-root-graphs"></a>

### Proposition 9.6.8. A sharp coefficient for delayed division on moving root graphs

Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and the matrix estimate [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers). This result is unconditional on either endpoint. It concerns the original parent $F\in A^{1\times m},\ \delta\le|F|\le1$ on the closed bidisk, and $s=S_z$. Put $A=A(\mathbb D^2)$. Fix $b\ge1,\ c>0,\ L\ge0$ with $b,L$ integers. Let $d_i\ge1$ be arbitrary integers, $t_i(z)$ disk algebra contractions, and set

$$
g=\prod_{i=1}^b (w^{d_i}-t_i(z)),\qquad
       I=\overline{gA},\qquad h\ge c\max_i d_i
$$

 with $h$ an integer. The orders, parameters and collisions are unrestricted. Then for every $\epsilon>0$

<a id="equation-a-sharp-coefficient-for-delayed-division-on"></a>

$$
\boxed{\quad w^h(1-Q)=FG,\qquad Q\in w^{Lh}g A,\qquad
   \|Q\|_\infty\le s+\epsilon,\qquad
   \|G\|_\infty\le C_{\epsilon,c,b,L,m,\delta} .\quad}
\tag{9.6.41}
$$

 Here sharp refers to the same upper coefficient $s$ as for division of **one** on ordinary graphs. Attainment of this upper coefficient on power targets when $s>1$ is not claimed. There is no bound on the factor remaining after division by $g$. In particular no gap or separation of the graph data is required. The result is about a **power target**. Even $t_i=0$ cautions against dropping it.

<a id="part-a-sharp-coefficient-for-delayed-division-a-difference-with-a-bounded-lift-on-a-full-root"></a>

#### (i) A difference with a bounded lift on a full root graph

For a single pair $d,t$ let $S_d(v)$ be the shift matrix of [§30.3](cyclic-and-branched-covers.md#section-uniform-matrix-inverses-on-branched-covers), with wrap coefficient $v$. Use [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) there to obtain a bounded analytic block column $Y(z)$ solving $F(z,S_d(t))Y=I_d$, uniformly in the order and map. The disk algebra version follows by dilation and correction by the inverse of the pairing, and a unimodular constant $t$ by first taking interior values and a normal family limit. See also [Proposition 24.1.5(iii)](ordered-paths-and-singular-tests.md#part-degree-free-high-power-division-near-coherent-matrix-columns). No commutation of $Y$ with the shift is used.

For a scalar matrix $X$, or entrywise for a block column, write

$$
T_d X=\frac1d\sum_{0\le j,k<d} w^{d+j-k} X_{jk}.
$$

 This has norm at most the matrix norm on the circle by the two unit Fourier vectors, also for block columns. It maps $I_d$ to $w^d$. The contraction calculus for $S_d(v)$ follows by unitary diagonalization on $|v|=1$ and the maximum principle. Thus

$$
H(z,w,v)=T_d\big(F(z,S_d(v))Y(z)\big)
$$

 is in the tridisk algebra with a common bound. At $v=t$ its value is $w^d$. At $v=w^d$ the row $(1,w,\ldots,w^{d-1})$ is a left eigenrow of $S_d(v)$ with eigenvalue $w$. Consequently

<a id="equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift"></a>

$$
D^i=w^{d_i}-F U_i
           = H_i(z,w,t_i(z))-H_i(z,w,w^{d_i}),\qquad
                   U_i=T_{d_i}Y_i .
\tag{9.6.42}
$$

 This is a bounded analytic **difference**, not just the vanishing of a function on the set of roots. In particular $D^i\in\overline{(w^{d_i}-t_i)A}$ by polynomial approximation in $v$, with multiplicities included. Put $D_*=\prod_i D^i\in I,\ p=\sum_i d_i$; then

<a id="equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift-2"></a>

$$
w^p=F U+D_*,\qquad
                \|U\|_\infty+\|D_*\|_\infty\le C_b
\tag{9.6.43}
$$

 by the product difference identity.

<a id="part-a-sharp-coefficient-for-delayed-division-different-orders-and-one-angular-decomposition"></a>

#### (ii) Different orders and one angular decomposition

Let $D$ be the least dyadic integer at least $\max(h,\max_i d_i)$, $D_i$ the least dyadic integer at least $d_i$, and $\alpha_i=D/D_i$. Thus $D/2<\alpha_i d_i\le D,\ D/h\le2\max(1,1/c)$. On the torus write

$$
v_i=t_i/w^{d_i},\qquad
      d=\min(1,\min_i\alpha_i|1-v_i|).
$$

 Indices $n,k,l$ below are dyadic starting at one. Apply [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) to [(9.6.42)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift) in its last variable, evaluating at $w^{d_i},t_i$. For each factor, group the initial block and all blocks $k\le\alpha_i$ as $n=1$, then use $k=\alpha_i n$ for $n\ge2$. The first group is bounded by $C\min(1,\alpha_i |1-v_i|)$ by geometric summation. The later groups are bounded by $C h_0(n\alpha_i|1-v_i|)$ where $h_0(x)=\min(x,1/x),\ h_0(0)=0$, and are divisible by $w^{d_i\alpha_i n}$. Form products grouped by largest $n$. As in [(9.6.38)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-2) we have, to arbitrary prescribed uniform accuracy, finite sums

<a id="equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition"></a>

$$
D_*\simeq\sum_n D_n,\qquad |D_n|\le C_b h_0(nd),\qquad
                   D_n\in w^{nD/2}A\quad(n\ge2).
\tag{9.6.44}
$$

 If the cap 1 attains the minimum and $n=1$ the constant bound suffices. No divisibility is needed for the first group.

In [(9.6.36)](#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as) replace each $Y_n(v_i)$ by $Y_{\alpha_i n}(v_i)$ for $n\ge1$, retaining zero for the predecessor of $1$. Let the new product differences be $\Theta_n$. Then

<a id="equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition-2"></a>

$$
\begin{gathered}
     \sum_n\Theta_n(v)=\mathbf1_{d>0},\qquad
     \sum_n|\Theta_n(v)|\le1+C_b/J,\qquad
                |\Theta_n(v)|\le C_{J,b}h_0(nd),\\
     w^{MnD}\Theta_n(v)\in g A,\qquad M=b\,2^{J-1}.
 \end{gathered}
\tag{9.6.45}
$$

 Indeed grouping the first increments preserves their monotone real parts and the $O(1/J)$ total absolute imaginary part. For decay use the same estimates after the individual rescaling, and the constant estimate at $n=1,d=1$. For the last inclusion the total negative power needed is at most $\sum_i 2^{J-1}\alpha_i n d_i\le MnD$. Factoring out $1-v_i$ from each polynomial in the difference reduces its degree by one in that variable, allowing the $w^{-d_i}$ in $1-v_i=(w^{d_i}-t_i)/w^{d_i}$.

<a id="part-a-sharp-coefficient-for-delayed-division-a-small-absolute-error-with-the-sharp-norm"></a>

#### (iii) A small absolute error with the sharp norm

Choose $K>M+L+1$. Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in $w$ with exponents $nD$ and $(K+1)nD$ to get

$$
q_n\in w^{KnD} A,\quad \|q_n\|_\infty\le s+\xi,\quad
   w^{nD}(1-q_n)=F G_n,\quad \sup_n\|G_n\|_\infty\le C_{K,\xi}.
$$

 Take $q_n=0$ eventually at each row by the individual high-power lift of [Proposition 24.1.1](ordered-paths-and-singular-tests.md#proposition-uniform-division-along-chains-of-powers). The finite sum

<a id="equation-a-sharp-coefficient-for-delayed-division-on-a-small-absolute-error-with-the"></a>

$$
Q_0=\sum_n\Theta_n(v)q_n\in w^{Lh}g A,\qquad
              \|Q_0\|_\infty\le(1+C_b/J)(s+\xi)
\tag{9.6.46}
$$

 therefore has the required angular and divisibility bounds.

We show that $w^h(1-Q_0)=FV+E$ with $\|E\|_\infty\le\eta$ for any $\eta>0$ and a common column bound. First [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with exponents $h,p+2D$, followed by [(9.6.43)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift-2), gives

$$
w^h=F X+w^{2D} H D_*
$$

 with common bounds because $(p+2D)/h$ is bounded. In [(9.6.44)](#equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition) take the terms $B_n=w^{2D} H D_n$. They have summable pointwise bounds $C h_0(nd)$ and belong to $w^{r_n}A$ with $r_n=nD/2$ for $n\ge2,\ r_1=D$. Choose a large dyadic $B$, then $K'>(M+1)B$. Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $r_n,r_n+K'nD$ with slack one for factors $p_n'\in w^{K'nD}A$ such that $w^{r_n}(1-p_n')$ has a common lift. Replacing the sum of $B_n$ by $\sum_n B_n p_n'$ costs a uniformly bounded multiple of $F$, using the pointwise sum.

Exactly as in [(9.6.39)](#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-3), expand

$$
(1-Q_0)\sum_n B_n p_n'
                  =\sum_{n,l} B_n p_n'\Theta_l(v)(1-q_l).
$$

 The terms with $l\le B n$ are $F$ times analytic columns, since $K'nD\ge(M+1)lD$, and their pointwise sum of norms has a common bound. The tail has uniform norm at most $C_{J,b,\xi}(1+\log B)/B$, by the two estimates $h_0(nd),h_0(ld)$. First choose $B$ sufficiently large and take the approximation in [(9.6.44)](#equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition) sufficiently accurate for the desired $\eta$. The lift budget is finite and common. This proves the asserted small absolute error.

<a id="part-a-sharp-coefficient-for-delayed-division-correction-respecting-the-power-and-product-ideal"></a>

#### (iv) Correction respecting the power and product ideal

A small absolute error alone would not solve [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on). Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $h,p+(L+2)h$ and then [(9.6.43)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift-2), obtaining

$$
w^h=F X_1+w^{2h} H_1,\qquad
                    H_1\in w^{Lh} I
$$

 with common bounds. Indeed $H_1=w^{Lh}H' D_*$ with $\|H'\|\le s+1$. Multiply this equation by $1-Q_0$ and substitute $w^h(1-Q_0)=FV+E$ in the last summand:

<a id="equation-a-sharp-coefficient-for-delayed-division-on-correction-respecting-the-power-and-product"></a>

$$
w^h(1-Q_0-H_1 E)
          =F\{X_1(1-Q_0)+w^h H_1 V\}.
\tag{9.6.47}
$$

 Choose $J$ large, $\xi$ small, and then $\eta$ small. The corrected $Q=Q_0+H_1 E$ has the required norm with slack to spare and belongs to $w^{Lh} I$. Replace it by a sufficiently accurate member of $w^{Lh}g A$ at each individual parent and correct the uniformly small additional pairing error by an individual inverse of $F$. The individual accuracy may be chosen so the column bound increases by at most one. This proves [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on).

<a id="part-a-sharp-coefficient-for-delayed-division-weighted-and-projection-consequences"></a>

#### (v) Weighted and projection consequences

For each $\tau>0$ one algebra column $T$ of common uniform budget satisfies

<a id="equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences"></a>

$$
\boxed{\quad
       \sup_{\nu\in\mathcal P_I}
              \|w^h-FT\|_{L^2(\nu)}\le B_z+\tau .\quad}
\tag{9.6.48}
$$

 Here $\nu$ ranges over torus probabilities annihilating $I$. If uniform inversion holds this is immediate. Otherwise $s\ge1$ and $B_z^2=1-s^{-2}$ by the slice formula. Choose $R>s$ and [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on) with $\|Q\|\le R$. For a polynomial $P$ with $P(1)=1$, $w^h(1-P(Q))$ has a uniform lift by factoring $1-P$ by $1-v$. Since all positive powers of $Q$ have zero integral against $\nu$, the harmonic majorant of $|P|^2$ on the radius-$R$ disk gives

$$
\int |P(Q)|^2\,d\nu\le\int_\mathbb T |P(Rv)|^2\,dm(v).
$$

 Take $P(v)=\sum_{j=0}^k R^{-2j}v^j/\sum_{j=0}^k R^{-2j}$. The bound is $1/\sum_{j=0}^k R^{-2j}$, tending to $1-R^{-2}$. Choose $R$ close enough to $s$ and then $k$ large. The budget is fixed before the measure. The argument also applies to the undelayed case [(9.6.40)](#equation-sharp-residual-and-weighted-coefficients-on-finite-exact-graph-constraints-and-the-sharp).

If $S_z\le1$, let $x$ be a bounded singular test on any $\mathcal H_\sigma,\ \|M_F^*x\|\to0$. Denote by $R_g$ the projection onto $\ker M_g^*$ and by $E_h^w$ the projection onto $w^h\mathcal H_\sigma$. Then

<a id="equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences-2"></a>

$$
\|R_g E_h^w x\|=o(1).
\tag{9.6.49}
$$

 Choose $L=1$, and compose $Q$ of [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on) with the polynomial in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), taking slacks slowly. Then [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on) still holds, $Q\in w^h g A,\ {\rm dist}(Q,[0,1])=o(1)$, and the column norm times $\|M_F^*x\|$ tends to zero. As in [(9.6.17)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving-2), $E_h^w M_Q^*x=E_h^w x+o(1)$ and $\|M_Q^*x\|\le(1+o(1))\|E_h^w x\|$. Hence $E_h^w x=M_Q^*x+o(1)=Qx+o(1)$ by the small imaginary part. Since $Qx\in g\mathcal H_\sigma$, [(9.6.49)](#equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences-2) follows. For $w^d=z^l$ this removes both high parts by symmetry, including the unresolved single phase of [(9.6.20)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle-2) on their intersection. It leaves the simultaneous low part.

Finally, if $1=F U+w^h V$ with common bounds, then $1-Q=F\{U(1-Q)+G V\}$ by [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on). In this case [(9.6.48)](#equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences) holds with target one and the residual coefficient for the exact graph condition is at most $s$. A common lift modulo $w^h$ for arbitrary moving $h$ is not assumed.

A numerical check of the two algebraic identities in [(9.6.42)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift) used random complex matrix columns and random three-entry rows of degree $2d$, $d=1,2,3,5,17,61$. On five radii including $0$ and $1$, the maximum scalarization error, also checking $T_d I=w^d$, was less than $3\cdot10^{-15}$. This checks the indexing in the finite identity, not the analytic matrix bound of [§30.3](cyclic-and-branched-covers.md#section-uniform-matrix-inverses-on-branched-covers).

<a id="proposition-the-low-coefficients-of-a-root-graph"></a>

### Proposition 9.6.9. The low coefficients of a root graph (conditional)

The first comparison is unconditional. Fix the length and gap, use $A=A(\mathbb D^2)$ and $\delta\le|F|\le1$ on the closed bidisk. Let $d\ge1$, $t=t(z)$ be any disk algebra contraction, and put $g=w^d-t,\ I=\overline{gA}$. Define three costs by infima of the maximum of the displayed column and scalar norms in the algebra:

$$
\begin{array}{ll}
  C_g:& \|G\|_\infty\quad\text{subject to }1-FG\in I,\\
  C_{d,t}:& 1=FG+w^d U+t V,\\
  C_d:& 1=FG+w^d U.
 \end{array}
$$

 In the first line only $G$ is charged. Then

<a id="equation-the-low-coefficients-of-a-root-graph"></a>

$$
\boxed{\quad C_g\asymp_{\delta,m} C_{d,t}.\quad}
\tag{9.6.50}
$$

 In particular for $t=\eta z^l,\ 0<a\le\eta\le1$, the comparison is with $C_{d,z^l}$ up to constants depending also on $a$. There is no dependence on the two powers, relative size, separation from the unit circle or phase.

<a id="part-the-low-coefficients-of-a-root-unconditional-proof"></a>

#### (i) Unconditional proof

By [(9.6.42)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift) there is a uniformly bounded $J$ with $w^d-FJ\in I$. Then $t-FJ\in I$ too, proving the bound on $C_g$ from the second equation by substitution. Conversely for any $0<\xi<1$ there exists an integer $k\ge c_\xi d,\ k\le d$, such that each $R\in I$ has a decomposition

<a id="equation-the-low-coefficients-of-a-root-graph-unconditional-proof"></a>

$$
R=t V+w^k W,\quad
       \|V\|_\infty\le(1+\xi)\|R\|_\infty,\qquad
       \|W\|_\infty\le(2+\xi)\|R\|_\infty .
\tag{9.6.51}
$$

 To see this let $j=\lfloor\xi d/4\rfloor,\ k=j+1$, and let $\mathcal S$ in the $w$ variable have coefficients one through $j$, decreasing linearly to zero at $d$ and zero thereafter. It is $d/(d-j)$ times the Fejér multiplier $(1-|n|/d)_+$ minus $j/(d-j)$ times the one at $j$, omitting the second when $j=0$. Thus the norm is at most $(d+j)/(d-j)\le1+\xi$.

For $R=(w^d-t)P$ one has $\mathcal S R=-t\,\mathcal S P$. For fixed $z$ the function $(1-\overline{t(z)}w^d)P(z,w)$ has norm on the circle equal to that of $R(z,\cdot)$. Its image under $\mathcal S$ is exactly $\mathcal S P$. This proves the bound on $V=-\mathcal S P$, with no analytic conjugate used in the definition of $V$. The estimate also gives convergence of these columns on a uniformly Cauchy sequence of such $R$'s. Use the remainder $R-\mathcal S R$ for the second term. This proves [(9.6.51)](#equation-the-low-coefficients-of-a-root-graph-unconditional-proof), including $t=0$ and the full closure.

Replace $w^k$ using [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with upper exponent $d$, or use the identity at $k=d$. The ratio is bounded at fixed $\xi$. For $R=1-FG$, $C_g\ge1$ by evaluation at any point of the graph, and this proves the other bound in [(9.6.50)](#equation-the-low-coefficients-of-a-root-graph).

It also follows that in the quotient of [Proposition 24.1.1](ordered-paths-and-singular-tests.md#proposition-uniform-division-along-chains-of-powers) the classes of uniformly bounded sequences $R\in I$ form exactly the ideal

<a id="equation-the-low-coefficients-of-a-root-graph-unconditional-proof-2"></a>

$$
[w^d]\mathcal R+[t]\mathcal R .
\tag{9.6.52}
$$

 Use [(9.6.51)](#equation-the-low-coefficients-of-a-root-graph-unconditional-proof) in one direction and the two differences involving $J$ in the other. The assertion concerns the image of the bounded sequences in the closed ideals, not multiplication by the single class $[g]$ alone.

<a id="part-the-low-coefficients-of-a-root-exact-possibilities-at-the-non-strict-endpoint"></a>

#### (ii) Exact possibilities at the non-strict endpoint

Assume $S_z(m,\delta)\le1$. For an arbitrary nonempty collection $\mathscr C$ of pairs $F,I$ with

$$
g=w^d-\eta z^l,\qquad d,l\ge1,\qquad 0\le\eta\le1
$$

 use the convention of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). Phases can be removed by rotations. First, uniform full inversion on this collection gives $S_{\mathscr C}=B_{\mathscr C}=0$. Otherwise:

- If $\sup C_{d,\eta z^l}=\infty$, then $S_{\mathscr C}=\infty$ and $B_{\mathscr C}=1$.

- If $\sup C_{d,\eta z^l}<\infty$, put

  $$
  \eta_*=\sup\{\beta\in[0,1]:
          \ \sup_{\mathscr C:\,\eta<\beta} C_d<\infty\},
  $$

   counting an empty supremum of costs as zero. Then $\eta_*>0$ and

  <a id="equation-the-low-coefficients-of-a-root-graph-exact-possibilities-at-the-non-strict"></a>

  $$
  \boxed{\quad S_{\mathscr C}=1/\eta_*,
                     \qquad B_{\mathscr C}=\sqrt{1-\eta_*^2}.
                    \quad}
  \tag{9.6.53}
  $$

   For a fixed $0<\eta\le1$ this gives $S=1$ if $C_d$ is uniformly bounded and $S=1/\eta$ otherwise in the second case. In the first case the assertion is immediate from [(9.6.50)](#equation-the-low-coefficients-of-a-root-graph) and [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). In the second, a common bound $K$ on solutions of the second equation implies a common bound on $C_d$ for $\eta<1/(2K)$ by dividing by $1-\eta z^l V$, proving strict positivity.

Here is the proof of [(9.6.53)](#equation-the-low-coefficients-of-a-root-graph-exact-possibilities-at-the-non-strict). Use the singular vectors of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the), $\|x\|=1,\ \|M_F^*x\|\to0$, and the orthogonal decomposition up to $o(1)$ of [(9.6.16)](#equation-projection-onto-a-moving-power-graph-at-a-direct-form-of-the-moving) with $t=w^d,\ v=z^l$ in that notation. The first digit is high (1) or low (0) in $w^d$, the second in $z^l$. All four pieces are singular. The simultaneous low part $x_{00}$ is $o(1)$ by the bounded equation defining $C_{d,\eta z^l}$, applied in adjoint form to $x_{00}$. Likewise both low-$w$ parts are $o(1)$ whenever $C_d$ is uniformly bounded. In that situation [(9.6.49)](#equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences-2) gives $\|R_g x\|=o(1)$, with $R_g$ projection onto $\ker M_g^*$.

For $\eta$ converging to $\eta_0<1$, [(9.6.18)](#equation-projection-onto-a-moving-power-graph-at-the-exact-profile-away-from-the) gives

$$
\|R_g x\|^2=(1-\eta^2)\|x_{01}\|^2+o(1).
$$

 For $\eta\to1$, [(9.6.49)](#equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences-2) removes the whole high-$w$ part and [(9.6.19)](#equation-projection-onto-a-moving-power-graph-at-approaching-the-outer-circle) removes $x_{01}$, giving the same formula. If $\eta_0<\eta_*$ then $C_d$ is bounded along the tail by definition. Taking subsequences and applying [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) therefore gives $B_{\mathscr C}^2\le1-\eta_*^2$.

When $\eta_*<1$, for each $\eta_*<\beta\le1$ the subcollection with $\eta<\beta$ has unbounded $C_d$. There are unit tests there with

<a id="equation-the-low-coefficients-of-a-root-graph-exact-possibilities-at-the-non-strict-2"></a>

$$
\|M_F^*x\|+\|M_{w^d}^*x\|\to0.
\tag{9.6.54}
$$

 Indeed apply the separation proof of [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) without the ideal term to the augmented row $(F,w^d)$. The individual inverse of $F$ permits the exact column correction. This needs only boundedness of this row and its individual inverses. No new endpoint hypothesis or normalization of the augmented row is involved. The high-$w$ part is now $o(1)$ and so is $x_{00}$ by the common rectangular cost. Thus $\|x_{01}\|\to1$. The same formulas give $B_{\mathscr C}^2\ge1-\beta^2$. Send $\beta\downarrow\eta_*$. If $\eta_*=1$ this lower inequality is automatic. The uniform residual coefficient follows from [(9.6.14)](#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the).

In particular [(9.6.53)](#equation-the-low-coefficients-of-a-root-graph-exact-possibilities-at-the-non-strict) includes [(9.6.29)](#equation-scaled-graphs-through-the-outer-circle) after exchanging coordinates and using the one-power equation in the other coordinate with a uniform budget for $\eta\ge a>0$. The classification identifies the joint low obstruction in terms of a uniform boundedness problem. It does not supply such a bound on arbitrary families. If both exponents can tend to infinity for every fixed parent, a common rectangular bound would already imply full inversion by Montel and dilation.

<a id="section-growing-unions-of-graphs-and-ordered-sheets"></a>

## 9.7. Growing unions of graphs and ordered sheets

When the number of graphs grows, a repeated product of errors can be expensive. In [Proposition 9.7.1](#proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs) one analytic family combines the local solutions and a second family imposes the graph factors. Ordered cuts allow refinements when only a portion of the graph list matters at a given point.

<a id="proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs"></a>

### Proposition 9.7.1. A logarithmic power budget on growing unions of arbitrary graphs

We quantify [(9.6.35)](#equation-sharp-residual-and-weighted-coefficients-on-finite). The cost of multiplying the initial graph errors can grow exponentially with the number of graphs. We replace that product by one analytic choice of weights among the individual graph inverses. The sum of the absolute changes of these weights is logarithmic. A second family of polynomials imposes all graph factors exactly.

<a id="part-a-logarithmic-power-budget-on-growing-result"></a>

#### (i) Result

Let $A=A(\mathbb D^2)$, with Euclidean norms throughout. Fix $m,\delta$ and $s=S_w=S_z$. Let $\delta\le |F|\le1$ on the closed bidisk, $F\in A^{1\times m}$. For $s\ge1$ fix

$$
\gamma>1-\frac2\pi\arcsin(1/s),\qquad \epsilon>0 .
$$

 For any integer $b\ge1$ and disk algebra contractions $t_i(z)$, $1\le i\le b$, there are algebra coefficients with

<a id="equation-a-logarithmic-power-budget-on-growing-unions-result"></a>

$$
\boxed{\quad 1=FG+\left(\prod_{i=1}^b(w-t_i(z))\right)H,\qquad
     \|G\|_\infty\le C_{\epsilon,\gamma}[\log(2b)]^{1+\gamma},
     \qquad \|1-FG\|_\infty\le s+\epsilon .\quad}
\tag{9.7.1}
$$

 The constant also depends on $m,\delta$. There is no bound asserted on $H$. The product is literal even at repeated graphs or contacts with the unit circle. If $s<1$ use a uniform inverse. Under $s=1$ the cost exponent in this result can be any number greater than one. In the special case of constant graphs [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) for interior constants gives the better power $\gamma$. The same construction here works with any power transfer exponent at terminal bound $s+\xi$ for all fixed $\xi>0$.

Use [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) in $w$. For dyadic $n=1,2,4,\ldots$, write $r_1=0,\ r_n=n$ for $n>1$. For any positive integer $M$ we can take

<a id="equation-a-logarithmic-power-budget-on-growing-unions-result-2"></a>

$$
q_n\in w^{Mn}A,\quad \|q_n\|_\infty\le s+\xi,\qquad
        w^{r_n}(1-q_n)=F G_n,\quad
        \|G_n\|_\infty\le C_{\xi,\gamma}[1+\log(1+M)]^\gamma .
\tag{9.7.2}
$$

 Indeed use terminal degree $r_n+Mn$. Take $q_n=0$ eventually for each individual row, by increasing the uniform bound by a fixed constant if necessary. To see this, first choose an approximate inverse of $F$ on the first closed disk times the second circle with uniform norm $C_{m,\delta}$ and arbitrarily small error. Use a disk inverse at each fixed circle point, patch by a continuous nonnegative partition on that circle, and take a Fejér approximation in $w$. Multiplication by $w^n$ for large $n$ clears all negative frequencies. Choose the accuracy first so that correcting the resulting analytic error by one individual algebra inverse costs at most one. This proves the assertion. Disk algebra solutions with uniform bound here and below follow from the one-disk corona theorem by radial dilation and division by the pairing.

On the torus use $v_i=t_i(z)/w,\ d_i=|1-v_i|,\ d=\min_i d_i$. The next two sections are estimates on the entire closed unit polydisk of $v$. Every polynomial of total degree $J$ in the $v_i$ gives an algebra function after multiplication by $w^J$. We will keep track of these powers separately.

<a id="part-a-logarithmic-power-budget-on-growing-a-polynomial-partition-by-angular-scale"></a>

#### (ii) A polynomial partition by angular scale

Given $\xi>0$ there are polynomials $\Theta_n(v)$ with

<a id="equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale"></a>

$$
\begin{aligned}
 &\deg_{\rm tot}\Theta_n\le M n,\qquad
       \prod_i(1-v_i)\ \text{divides }\Theta_n,\qquad
       \sum_n\Theta_n=1_{\{d>0\}},\qquad
       \sum_n|\Theta_n|\le1+\xi,\\
 &\sum_{l>N}|\Theta_l|\le C_\xi (2b)^{C_\xi}(Nd)^{-\alpha}
                                    \quad (Nd\ge1).
 \end{aligned}
\tag{9.7.3}
$$

 Here $M\le C_\xi(2b)^{C_\xi}$ and $0<\alpha<1/4$ depends only on $\xi$. Indices in sums are dyadic. Constants denoted $C_\xi$ can increase from line to line.

Take $\alpha$ small and use the principal branch for

$$
Z_n(v)=\left(1+n^{-\alpha}\sum_i(1-v_i)^{-\alpha}\right)^{-1},
$$

 with value zero at $d=0$. This is a polydisk algebra function by the common sector and continuity. For fixed $d>0$ its path from zero to one as $n$ runs from zero to infinity has length at most $\sec^2(\pi\alpha/2)$. Indeed it is $1/(1+r e^{i\theta})$ with $r$ decreasing from infinity to zero and $|\theta|\le\pi\alpha/2$. Integrate the derivative using $|1+r e^{i\theta}|\ge(1+r)\cos\theta$. The initial increment from zero to $Z_1$ has at most the corresponding path length. Choose $\alpha$ so that the bound is at most $1+\xi/2$.

We detail the truncation because a constant error at each angular scale would not suffice. Fix a nonnegative even Schwartz density $\chi$ on the real line with Fourier transform supported in $[-1,1]$, using frequencies $e^{itx}$. One can normalize the square modulus of the inverse transform of a nonzero smooth function supported in $[-1/2,1/2]$. For any polydisk algebra function define

$$
T_R f(v)=\int_{\mathbb R} f(e^{it/R}v)\chi(t)\,dt .
$$

 For $R\ge1$ this is a contraction with polynomial output of total degree at most $R$, by checking monomials and taking uniform limits.

For integer $P\ge2$,

<a id="equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale-2"></a>

$$
\begin{aligned}
   |T_{Pn} Z_n-Z_n|&\le C_\alpha P^{-\alpha},\\
   |1-T_{Pn} Z_n|+|1-Z_n|&\le C_\alpha b(nd)^{-\alpha}\qquad(nd\ge1).
 \end{aligned}
\tag{9.7.4}
$$

 For the first bound move all variables by angular distance $a=|t|/(Pn)$. If $d\le2a$, use $|Z_n|\le C_\alpha(nd)^\alpha$ before and after moving. Otherwise along the path the smallest distance is comparable to $d$. With $S=n^{-\alpha}\sum_i d_i^{-\alpha}$, the derivative in angle is at most $C_\alpha S/[d(1+S)^2]\le C_\alpha (nd)^\alpha/d$. This gives the bound $C_\alpha(na)^\alpha$ for the difference. For the second line retain angles with $a\le d/2$, use the formula for $Z_n$, and bound the omitted mass by the moment of $\chi$. This proves [(9.7.4)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale-2).

To impose zeros set $N=Pn,\ r=1-1/N,\ J=\lceil N\log(20b)\rceil$, and

$$
L_N(v)=1-\frac{1-r}{1-r^J}\sum_{j=0}^{J-1} r^j v^j,\qquad
      Z'_n=T_{Pn}Z_n\,\prod_i L_N(v_i).
$$

 Then $L_N(1)=0$ and $\|L_N\|_\infty\le1+2r^J$. Indeed the infinite geometric version is $r(1-v)/(1-rv)$ of norm at most one, and the probability coefficients change by $2r^J$ in first norm. Also

$$
|L_N(v)|\le C N |1-v|,\qquad
        |1-L_N(v)|\le C/(N|1-v|)
$$

 by the first moment of the coefficients and the geometric formula. All partial products have bounded norm. It follows that, for $x=nd>0$,

$$
|Z'_n-Z_n|\le C_\alpha\left[
   \min(P^{-\alpha},b x^{-\alpha})
           +\min(1,x^\alpha)\min(1,b/(P x))\right].
$$

 For small $x$ use in addition $|Z'_n-Z_n|\le C_\alpha(P x+x^\alpha)$, by the factor with smallest distance. The error sum is at most $\xi/4$ by choosing $P$ polynomially large in $2b$ for fixed $\xi$. Explicitly sum the small bound for $x\le P^{-2}$. For $P^{-2}<x\le P$ the first term costs $O_\alpha(P^{-\alpha}\log(2P))$, and for $x>P$ it costs $O_\alpha(b P^{-\alpha})$. The second term over all $x$ costs $O_\alpha((b/P)^\alpha)$ for $P\ge b$, by splitting at $b/P,1$. At $d=0$ the error is zero. Also $|1-Z'_n|\le C_\alpha b x^{-\alpha}$ for $x\ge1$. Taking $\Theta_1=Z'_1,\ \Theta_n=Z'_n-Z'_{n/2}$ now proves [(9.7.3)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale), including the degree bound since $Pn+bJ$ is at most a polynomial in $2b$ times $n$.

<a id="part-a-logarithmic-power-budget-on-growing-choosing-a-graph-at-successive-scales"></a>

#### (iii) Choosing a graph at successive scales

We need a different family with vector weights $\Omega_{i,n}$. Put $W_{i,1}=\Omega_{i,1}$ and $W_{i,n}=\Omega_{i,n}-\Omega_{i,n/2}$ for $n>1$. We claim there are polynomials of total degree at most $n$ in $\Omega_{i,n}$ with

<a id="equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales"></a>

$$
\begin{gathered}
     \sum_i\Omega_{i,n}=1,\qquad \sum_i|\Omega_{i,n}|\le C,\qquad
           \sum_{i,n}|W_{i,n}|\le C\log(2b),\\
     \sum_{n>N}|W_{i,n}|\le C (N d_i)^{-\beta}
                                 \quad(Nd_i\ge1),\qquad
     |\Omega_{i,n}|\le C
               \left(\frac{1+nd}{1+nd_i}\right)^\beta,
                   \qquad \beta=1/4 .
 \end{gathered}
\tag{9.7.5}
$$

Take the normalized weights

$$
g_i(x)=(1+x(1-v_i))^{-\beta},\qquad
 \omega_i(x)=g_i(x)/\sum_j g_j(x),\qquad
 \Omega_{i,n}=T_n(\omega_i(n)).
$$

 The first two identities and bounds use the common sector. To control the discrete increments, fix the **same** $t$ in all the integrals $T_n$ and vary $x\ge1$ continuously in

$$
A_i=1+x(1-e^{it/x}v_i),\quad
     a_i=A_i^{-\beta},\quad f_i=a_i/\sum_j a_j .
$$

 In the following estimates dots denote $x\,d/dx$, and $C_t$ may change but is bounded by a fixed polynomial in $1+|t|$. Write $h_i=(1+x d_i)^{-\beta}$, $H=\sum h_i$. We have

$$
|A_i|\asymp_{t}1+x d_i,\quad |f_i|\le C_t h_i/H,\quad
   |\dot A_i|\le x d_i+C t^2/x,\qquad |\dot A_i-A_i|\le 1+|t|.
$$

 The comparison follows from $\Re A_i\ge1$ and the triangle inequality in both directions. The third bound uses $|1-e^{iy}+iy e^{iy}|\le y^2/2$ for real $y$, by integrating the derivative. Thus for $xd\le1$

$$
\sum_i|\dot f_i|\le C_t\left(\frac{-\dot H}{H}+\frac1x\right).
$$

 Indeed differentiate the normalization and use $|\dot a_i|\le C_t h_i(xd_i/(1+xd_i)+1/x)$. The integral against $dx/x$ on this range is $O(C_t\log(2b))$, since $H\le b$ and $H\ge2^{-\beta}$. Moreover for $x d_i\ge1$ in that same range, individual differentiation gives $|\dot f_i|\le C_t (xd_i)^{-\beta}$.

For $xd\ge1$ the common scaling cancels. Use

$$
|\dot a_i+\beta a_i|\le C_t h_i/(1+xd_i).
$$

 It follows that $\sum_i|\dot f_i|\le C_t/(xd)$, and

$$
|\dot f_i|\le C_t\,\frac{h_i}{H xd}
                      \le C_t (xd_i)^{-\beta}.
$$

 For the last bound use $H\ge(1+xd)^{-\beta}$. Integrating over $x$ on the dyadic intervals, then integrating $C_t$ against $\chi$, proves the asserted variation and individual tail. The last bound of [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales) follows directly from $|f_i|\le C_t h_i/H$. These arguments include $d=0$ by using just the first range.

<a id="part-a-logarithmic-power-budget-on-growing-the-delayed-column"></a>

#### (iv) The delayed column

Choose $\xi>0$ small and use [(9.7.2)](#equation-a-logarithmic-power-budget-on-growing-unions-result-2) with $M$ from [(9.7.3)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale), enlarged to at least two. Write $\Lambda=[\log(2b)]^\gamma$. On the torus put

$$
Q=\sum_n\Theta_n q_n,\quad R=1-Q,
$$

 and define

<a id="equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column"></a>

$$
T_i=\frac1b+\sum_{n\ge2} W_{i,n}q_n
                                 +(\Omega_{i,1}-1/b)q_1.
\tag{9.7.6}
$$

 Thus $\sum_i T_i=1$. Equivalently $T_i=\sum_n W_{i,n}q_n+(1-q_1)/b$. Both sums defining $Q,T_i$ are finite and analytic by the degree bounds. The polynomial divisor in each $\Theta_n$ implies $Q\in(\prod_i(w-t_i))A$ since multiplication by $w^{Mn}$ clears also the powers from those factors. Also

$$
\|Q\|_\infty\le (1+\xi)(s+\xi),\qquad
        \sum_i |T_i|\le C\log(2b).
$$

For each $i$ take a disk inverse $U_i(z)$ of $F(z,t_i(z))$ with uniform bound, and write $D_i=1-FU_i$. By [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay), applied to $-F(z,w)U_i(z)$, we can approximate $D_i$ to any prescribed uniform accuracy by a finite sum

<a id="equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column-2"></a>

$$
D_i\simeq\sum_k D_{ik},\quad D_{ik}\in w^{r_k}A,\qquad
        |D_{ik}|\le C h(kd_i),\qquad h(x)=\min(x,1/x),\ h(0)=0 .
\tag{9.7.7}
$$

 The initial index of [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) is here $k=1$, using $d_i\le2$. In particular $\sum_k|D_{ik}|\le C$ on the torus, uniformly even in the choice of accuracy.

Let $B\ge2$ be dyadic, of size at most $C_\xi(2b)^{C_\xi}$ to be chosen below. Use [(9.7.2)](#equation-a-logarithmic-power-budget-on-growing-unions-result-2) again with delay multiplier $M'=(M+3)B^2$, calling the functions $p_k$ and columns $J_k$. Both $\|G_n\|_\infty,\|J_k\|_\infty\le C_{\xi,\gamma}\Lambda$.

We now show that $R=F V+E$ with $\|E\|_\infty\le\xi$, $\|V\|_\infty\le C_{\xi,\gamma}\Lambda\log(2b)$. All estimates of absolute sums in the next steps are on the torus.

1. Use

   $$
   R=F\left(R\sum_i U_i T_i\right)+R\sum_i D_i T_i .
   $$

    The column costs $C\log(2b)$. Substitute [(9.7.7)](#equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column-2) with accuracy sufficiently small that the error after the sum is at most $\xi/3$. Replace $D_{ik}$ by $D_{ik}p_k$. The difference is $F$ times the analytic column $R\sum_{i,k} (D_{ik}/w^{r_k}) J_k T_i$, of norm at most $C\Lambda\log(2b)$.

2. Inside $R\sum_{i,k}D_{ik}p_k T_i$ replace $T_i$ by $\Omega_{i,Bk}$. Their difference is

   $$
   (1-q_1)/b+\sum_{n\le Bk} W_{i,n}(q_n-1)
                           +\sum_{n>Bk} W_{i,n}q_n .
   $$

    The first two expressions after multiplication by $D_{ik}p_k$ are $F$ times analytic columns. Use $G_1/b$ for the first, and $-W_{i,n}G_n/w^{r_n}$ for the second, with those same multipliers. Indeed $p_k$ supplies at least $r_n+n$ powers for all retained $n$. The summed column including $R$ costs at most $C\Lambda\log(2b)$ by [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales) and $\sum_k|D_{ik}|\le C$. The tail for each $i,k$ is bounded by $C\log(2b)\min(1,(Bk d_i)^{-\beta})$ by [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales), where the minimum means one at zero. Multiplying and summing costs at most

   <a id="equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column-3"></a>

   $$
   C b\log(2b) B^{-\beta}
   \tag{9.7.8}
   $$

    in uniform error. Indeed $\sum_k h(kd_i)(k d_i)^{-\beta}\le C$ for $d_i>0$, by geometric summation. At zero all the $D_{ik}$ vanish.

3. It remains to treat $R\sum_{i,k} D_{ik}p_k\Omega_{i,Bk}$. In each term replace $R$ by $\sum_{l\le B^2 k}\Theta_l(1-q_l)$. This gives $F$ times the analytic column

   $$
   \sum_{i,k,\ l\le B^2 k}
                   D_{ik}\,\frac{p_k}{w^{r_l}}\,
                          \Omega_{i,Bk}\Theta_l G_l .
   $$

    Indeed $M'k\ge r_l+Bk+Ml$ by construction. Its norm is at most $C\Lambda\log(2b)$ since $\sum_l|\Theta_l|\le1+\xi$ and

   $$
   \sum_{i,k}|D_{ik}|\,|\Omega_{i,Bk}|
              \le C\sum_i\sup_n|\Omega_{i,n}|
              \le C\log(2b)
   $$

    by [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales).

For the error of this replacement, if $Bk d<1$, including $d=0$, the difference of the two versions of $R$ is bounded by a constant. On this range $|\Omega_{i,Bk}|\le C(1+Bk d_i)^{-\beta}$ by [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales), so the summed error is at most $C b B^{-\beta}$ as in [(9.7.8)](#equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column-3). If $Bk d\ge1$, the full expansion $R=\sum_l\Theta_l(1-q_l)$ holds by [(9.7.3)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale). Its tail costs at most $C_\xi(2b)^{C_\xi} B^{-\alpha}$ since $B^2 k d\ge B$. The summed error on this second range is at most $C_\xi(2b)^{C_\xi} B^{-\alpha}$ after increasing the polynomial. In particular one never expands $R$ by the full series at $d=0$.

Choose $B$ dyadic polynomially large in $2b$ at fixed $\xi$, so that [(9.7.8)](#equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column-3) and the step 3 error together are at most $2\xi/3$. This is consistent with the stated delay costs, since each power estimate uses the logarithm of a polynomial, independent of the angular indices. All retained columns are analytic finite sums. The total error $E=1-Q-FV$ is analytic even though the estimates were made on the torus and some discarded expressions were Laurent expressions. Thus $\|E\|_\infty\le\xi$ on the whole closed bidisk.

Finally $1-E=Q+FV$. Divide by $1-E$ in the algebra. The residual is $Q/(1-E)$ and retains the product divisor, with norm at most $(1+\xi)(s+\xi)/(1-\xi)$. Choosing $\xi\in(0,1/2)$ sufficiently small before all other parameters proves [(9.7.1)](#equation-a-logarithmic-power-budget-on-growing-unions-result).

<a id="part-a-logarithmic-power-budget-on-growing-scope-and-checks"></a>

#### (v) Scope and checks

- Equal graphs give an actual multiple factor, without taking any limit through distinct graphs. For constant zero graphs this proof gives exponent $1+\gamma$ where [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) already gives $\gamma$. The loss comes from absolute variation of the analytic choices of individual graph inverses.

- In step 2 the low angular increments are replaced only **after** inserting $p_k$, and the same extra power clears both angular polynomials in step 3. Without that delay, the cancelled Laurent coefficients need not define analytic functions. Polynomial degrees and delay multipliers grow with $b$, whereas the number of nonzero angular scales can depend on the particular parent. Neither their number nor any ratio between graph distances occurs in the budget.

- For dual tests $D_F(\nu)\le\lambda$ as in [Proposition 39.4.2](localization-and-domination.md#proposition-factoring-every-target-through-prescribed-linear-constraints-modulo-the-parent), the residual has real mean at least $1-C_{\epsilon,\gamma}\lambda[\log(2b)]^{1+\gamma}$. At $s=1$ this supplies [(3.5.40)](finite-budgets-and-relaxed-moments.md#equation-common-mass-forces-many-almost-real-directions-comparison) after normalization for such lists at sufficiently small fixed slack and sufficiently small displayed loss. In particular one can allow $b\le \exp(\lambda^{-a})$ for any fixed $a<1$, taking $\gamma>0$ small first. The budget still grows. This neither handles arbitrary graph counts at one budget nor proves unrestricted quadratic approximation or strictness.

<a id="proposition-ordered-cuts-by-effective-graph-count"></a>

### Proposition 9.7.2. Ordered cuts by effective graph count

We obtain the monomial power exponent for any number of disk algebra graphs, with their full product as divisor. The construction starts with the moving weights and delayed comparison in [Proposition 9.7.1](#proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs). We divide the path of weights according to a decreasing sum over the graphs. On each part we use extra decay in the individual graph weights. The missing mass can be lifted directly by adjacent power transfers, with a bound depending on the change in the sum. We combine these parts by a modification of [(26.1.23)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate)–[(26.1.27)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) that avoids the diagonal products of cuts.

<a id="part-ordered-cuts-by-effective-graph-count-result-and-power-transfers"></a>

#### (i) Result and power transfers

Let $A=A(\mathbb D^2)$. Fix $m,\delta$ and use all algebra parents $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**, using Euclidean norms. Write $s=S_z=S_w$. At $s<1$ use uniform inversion. For $s\ge1$ put

$$
\gamma_0=1-\frac{2}{\pi}\arcsin(1/s).
$$

 Fix $\epsilon>0,\ \gamma>\gamma_0$. For every integer $b\ge1$ and all disk algebra contractions $t_1(z),\ldots,t_b(z)$ we have

<a id="equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers"></a>

$$
\boxed{\quad
     1=FG+\left(\prod_{i=1}^b(w-t_i(z))\right)H,\qquad
        \|G\|_\infty\le C_{\epsilon,\gamma}[\log(2b)]^\gamma,
        \qquad \|1-FG\|_\infty\le s+\epsilon .
          \quad}
\tag{9.7.9}
$$

 Both coefficients belong to the algebra. The constant may also depend on $m,\delta$. There is no bound on $H$, no separation requirement and no simplicity assumption on the factors. This sharpens the budget in [(9.7.1)](#equation-a-logarithmic-power-budget-on-growing-unions-result). We make no claim that the exponent is optimal.

Fix $\gamma_0<\beta<\gamma$, and choose a sufficiently small $\xi>0$ in terms of $s,\epsilon$. In the angular arrays $n,k$ are positive dyadic indices. Use [(9.7.2)](#equation-a-logarithmic-power-budget-on-growing-unions-result-2), a consequence of [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results), with $r_1=0,\ r_n=n$ for $n>1$. For any positive integer $K$ we have

<a id="equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers-2"></a>

$$
q_n\in w^{Kn}A,\qquad w^{r_n}(1-q_n)=F G_n,\qquad
   \|q_n\|\le s+\xi,\quad \|G_n\|\le C_{\xi,\beta}[1+\log(1+K)]^\beta .
\tag{9.7.10}
$$

 A lift of $p$ at column bound $U$ and error $e_0$ means $p=F V+E$ in the algebra with $\|V\|\le U,\ \|E\|\le e_0$. All unspecified function norms are uniform norms. As explained after [(9.7.2)](#equation-a-logarithmic-power-budget-on-growing-unions-result-2), each array can be taken zero in $q_n$ eventually for each individual parent. All degree calculations below are after setting $v_i=t_i(z)/w$ on the torus. A polynomial of total degree $\le j$ in $v$ gives an algebra function after multiplication by $w^j$. The angular estimates before this substitution hold on the entire $v$-polydisk.

<a id="part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts"></a>

#### (ii) A continuous count and polynomial cuts

Use $0<\alpha<1/4$ small, and write for $x\ge1$

$$
d_i=|1-v_i|,\quad h_i=(1+x d_i)^{-\alpha},\quad
 u_i=\frac{x d_i}{1+x d_i},\quad
 Y=\sum_i h_i,\quad Z=\sum_i h_i u_i,\qquad
                     -\dot Y=\alpha Z ,
$$

 where the dot means $x\,d/dx$. Write $Y_n=Y(n)$. Fix a nonnegative even Schwartz probability density $\kappa$ on the line with Fourier transform supported in $[-1,1]$ for the convention $\exp(itx)$ as in [Proposition 9.7.1(ii)](#part-a-logarithmic-power-budget-on-growing-a-polynomial-partition-by-angular-scale). For a large integer $P$ use

<a id="equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts"></a>

$$
\begin{aligned}
   &\zeta=\exp(it/(Px)),\quad A_i=1+x(1-\zeta v_i),\quad A_*=1+x(1-\zeta),
       \quad a_i=A_i^{-\alpha},\quad S=\sum_i a_i,\\
   &f_i=a_i/S,\qquad C_h(x,t)=\frac{h}{h+S}\quad(0<h<\infty),
               \qquad C_\infty=1 .
 \end{aligned}
\tag{9.7.11}
$$

 Here $\zeta$ denotes the common phase in these formulas. All powers use the right half-plane branch. With $\zeta$ replaced by a free scalar in the closed disk the functions are in the polydisk algebra in $\zeta,v$, since the $a_i$ are in a common sector of half-angle $\pi\alpha/2$. For any such analytic formula $B(x,t)$ let $[B]_n=\int B(n,t)\kappa(t)dt$. If the formula depends on $v_i$ only via $\zeta v_i$, besides any separate analytic dependence on $\zeta$, then $[B]_n$ is a polynomial of total $v$-degree at most $Pn$. Indeed approximate by polynomials in $\zeta$ and the entries $\zeta v_i$ before imposing the phase. Each power in $v$ uses at least that much degree in the common phase, and the integral removes every frequency above $Pn$.

Set $C_{h,n}=[C_h]_n,\ c_{h,n}=\Delta C_{h,n}$, using $\Delta L_1=L_1,\ \Delta L_n=L_n-L_{n/2}$ at larger indices. With $\alpha$ sufficiently small and then $P$ sufficiently large depending on $\xi$ we have

<a id="equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2"></a>

$$
\begin{aligned}
        &\sum_n |c_{h,n}|\le1+\xi,\\
        &\sum_{m\le n}|c_{h,m}|\le C\min(1,h/Y_n),\\
        &|1-C_{h,n}|+\sum_{m>n}|c_{h,m}|\le C\min(1,Y_n/h).
 \end{aligned}
\tag{9.7.12}
$$

 At infinity use $c_{\infty,1}=1,\ c_{\infty,n}=0$ otherwise.

Here are details of the estimates. Constants $C_t$ are bounded by fixed polynomials in $1+|t|$, independently of $P\ge1$. As in [Proposition 9.7.1(iii)](#part-a-logarithmic-power-budget-on-growing-choosing-a-graph-at-successive-scales),

$$
\begin{gathered}
    |A_i|\asymp_t 1+x d_i,\qquad |a_i|\asymp_t h_i,\qquad
                   |S|\asymp_t Y,\quad |h+S|\asymp_t h+Y,\\
   |A_i(x,t)-A_i(x,0)|\le |t|/P,\qquad
   |\dot A_i(x,t)-\dot A_i(x,0)|\le t^2/(2P^2 x).
 \end{gathered}
$$

 The last bound follows from $|1-\exp(iy)+iy\exp(iy)|\le y^2/2$ on the real line. The same comparability for $A_i$ holds along the straight segment from $A_i(x,0)$ to $A_i(x,t)$, by real part at least one and the difference bound. Thus

$$
\begin{aligned}
     &|\dot a_i|\le C_t h_i(u_i+1/x),\\
     &|a_i(x,t)-a_i(x,0)|\le C_t h_i/P,\qquad
       |\dot a_i(x,t)-\dot a_i(x,0)|\le (C_t/P) h_i(u_i+1/x).
 \end{aligned}
$$

 For the last inequality subtract $-\alpha A_i^{-1-\alpha}\dot A_i$ at the two arguments and use the segment bound on the power. Consequently

<a id="equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-3"></a>

$$
|\dot C_h|\le C_t\frac{h(Z+Y/x)}{(h+Y)^2},\qquad
  |\dot C_h(x,t)-\dot C_h(x,0)|
               \le \frac{C_t}{P}\frac{h(Z+Y/x)}{(h+Y)^2}.
\tag{9.7.13}
$$

 For the second inequality subtract the two fractions with numerators $-h\dot S$, using the difference bound for $S$ on their denominators. Integrate against $dx/x$, using $-\dot Y=\alpha Z$ for the first term and the monotonicity of $Y$ on either side of the specified index for the second. On $[1,n]$ this costs $O_\alpha(\min(1,h/Y_n))$, on $[n,\infty)$ it costs $O_\alpha(\min(1,Y_n/h))$, apart from the displayed constants. The initial value of $C_h$ and $1-C_h(n,t)$ satisfy the respective bounds, and $|C_h(1,t)-C_h(1,0)|\le C_t/P$ by subtraction. This proves the last two lines of [(9.7.12)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2) and shows that replacing $t=0$ by the smoothed formulas changes the array of increments in first norm by $O_\alpha(1/P)$, including the initial value.

For the sharp first line consider $t=0$. Each $a_i$ has decreasing modulus and monotone argument starting from zero at $x=0$, of magnitude at most $\pi\alpha/2$. Thus $J=\Re S$ decreases and

$$
\int_{[x,\infty)} |d\Im S|\le C\alpha J(x).
$$

 Indeed the changes of the modulus in the imaginary part are multiplied by $O(\alpha)$, and the remaining contribution uses total angle variation $O(\alpha)$. For $g(x)=h/(h+J(x))^2$, increasing, this implies

$$
\int_1^\infty g |d\Im S|\le C\alpha
         \left[g(1)J(1)+\int_1^\infty J\,dg\right]\le C'\alpha
$$

 by writing $g$ as its initial value plus its increments and integrating the explicit function of $J$. Meanwhile $|C_h(1,0)|+\int_1^\infty g(-dJ)\le1$. The derivative of $C_h$ is bounded in modulus by $g|dS|$ in differential notation. This proves the first line after the two choices indicated.

<a id="part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval"></a>

#### (iii) Ordered products and the lift on one interval

Fix $K=2P+4$ in the first array [(9.7.10)](#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers-2), and set

$$
p_h=\sum_n q_n c_{h,n}.
$$

 These are finite analytic sums, with $\|p_h\|\le(1+\xi)(s+\xi)$ and $p_\infty=q_1$. For $0<h<H\le\infty$ we have

<a id="equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on"></a>

$$
p_h(1-p_H)=F U+E,\qquad
           \|U\|\le C,\quad \|E\|\le C\sqrt{h/H}.
\tag{9.7.14}
$$

 In the summand with $q_n c_{h,n}$ expand

$$
1-p_H=1-C_{H,n}+\sum_{m\le n}(1-q_m)c_{H,m}
                                      -\sum_{m>n} q_m c_{H,m}.
$$

 Lift the middle sum with the column terms $q_n c_{h,n} c_{H,m} G_m/w^{r_m}$, analytic since $Kn\ge P(n+m)+r_m$. The column bound follows from [(9.7.12)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2). The remaining cost is bounded by $C\sum_n|c_{h,n}|\min(1,Y_n/H)$. For finite $H$, use the prefix estimate through the last index with $Y_n\ge\sqrt{hH}$, and the total bound on the rest. Allow empty and infinite prefixes. At $H=\infty$ the remaining terms vanish.

We next prove for any dyadic integer $B\ge2$

<a id="equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2"></a>

$$
\begin{aligned}
       p_H-p_h&=F V+E,\qquad
       \|V\|\le C L[1+\log B]^\beta,\qquad \|E\|\le C L/B,\\
       L&=
       \begin{cases}
          1+\log(H/h),& H<\infty,\\
          1+\log^+(b/h),& H=\infty .
       \end{cases}
 \end{aligned}
\tag{9.7.15}
$$

 All lifts and errors in [(9.7.14)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on)–[(9.7.15)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2) belong to the algebra. We verify analyticity of the retained columns. Errors estimated on the torus are differences of algebra functions.

Use $D=C_H-C_h$ in [(9.7.11)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts), and set

$$
W_{i,n}=[D f_i A_*/A_i]_n,\qquad
           T_n=[D]_n-\sum_i W_{i,n}.
$$

 All have degree at most $Pn$. The extra factor $A_*/A_i$ gives decay in $n d_i$, and equals one at $v_i=1$ even inside the smoothing integral. Its complement can be estimated by the decrease of $Y$. Precisely,

<a id="equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3"></a>

$$
\boxed{\quad \sum_n |T_n|
     +\sum_{i,n}|\Delta W_{i,n}|
     +\sum_{i,n} n d_i |W_{i,n}|\le C L .\quad}
\tag{9.7.16}
$$

To see this, let $\psi(y)=\min(1,H/y,y/h)$, omitting $H/y$ when $H=\infty$. Then $|D|\le C_t\psi(Y)$ and

$$
\sum_i |\dot f_i|\le C_t(Z/Y+1/x),\qquad
  |A_*/A_i|\le C_t/(1+x d_i),\qquad
  |1-A_*/A_i|\le C_t u_i,\qquad
  \left|x\frac{d}{dx}(A_*/A_i)\right|\le C_t(u_i+1/x).
$$

 Indeed differentiate the fractions using [Proposition 9.7.2(ii)](#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts), with $|A_*|\le1+|t|$ and $|\dot A_*|\le t^2/(2P^2 x)$. The complement uses $A_i-A_*=x\zeta(1-v_i)$. Now

$$
\int_1^\infty\psi(Y)\frac{Z}{Y}\frac{dx}{x}
                  \le\alpha^{-1}\int_0^b \psi(y)\frac{dy}{y}
                  \le C_\alpha L .
$$

 The same holds for the sum over dyadic $x=n$, since $h_i,u_i$ change by at most fixed factors on a doubling interval, allowing $u_i=0$. This bounds the first and third sums of [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3) by the complement and decay estimates. For the middle sum use the uniformly bounded initial values in first norm, differentiate the three factors of $D f_i A_*/A_i$, and integrate. The terms with $\dot D$ cost a constant by [(9.7.13)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-3), and the others use the last integral and $\int_1^\infty dx/x^2=1$. Integrate the polynomial bounds in $t$ against $\kappa$. In particular

<a id="equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-4"></a>

$$
\sum_{i,n} n d_i|\Delta W_{i,n}|\le C L
\tag{9.7.17}
$$

 by shifting the last sum in [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3) by one dyadic step.

Summation by parts gives

$$
p_H-p_h=\sum_n(q_n-q_{2n})T_n
                            +\sum_{i,n}q_n\Delta W_{i,n}.
$$

 The first sum lifts at cost $C L$ by [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3), using the column

$$
\sum_n T_n
        \left(\frac{q_n G_{2n}}{w^{r_{2n}}}
                     -\frac{q_{2n}G_n}{w^{r_n}}\right).
$$

 The powers are sufficient by the choice of $K$. For the second sum take disk algebra inverses $U_i$ of $F(z,t_i(z))$ with a uniform bound as in [Proposition 9.7.1](#proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs), and write $D_i=1-FU_i$. Use the column $\sum_{i,n} q_n\Delta W_{i,n} U_i$ at cost $C L$, leaving $\sum q_n\Delta W_{i,n}D_i$.

As in [(9.7.7)](#equation-a-logarithmic-power-budget-on-growing-unions-the-delayed-column-2), apply [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) to the difference of $-F U_i$ at $w$ and $t_i$. With arbitrary prescribed accuracy approximate each $D_i$ by a finite sum $\sum_k D_{ik}$, where

$$
D_{ik}\in w^{r_k} A,\qquad
      |D_{ik}|\le C\min(kd_i,1/(kd_i)),\qquad
                      \sum_k|D_{ik}|\le C
$$

 on the torus, with value zero at $d_i=0$. Choose the accuracy at most $1/B$, costing $O(L/B)$ in error. Use [(9.7.10)](#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers-2) at delay multiplier $(P+2)B$, writing $a_k'$ for the masks and $J_k$ for the columns.

First replace $D_{ik}$ by $D_{ik}a_k'$. Next for $n\le Bk$ replace $q_n$ by one. The two column contributions are

$$
\sum_{i,n,k} q_n\Delta W_{i,n}(D_{ik}/w^{r_k})J_k,
       \qquad -\sum_{i,k,\ n\le Bk}
                D_{ik}a_k'\Delta W_{i,n}G_n/w^{r_n}.
$$

 For the second, $(P+2)Bk\ge Pn+r_n$. Both sums are analytic and finite, allowing $q_n=0$ even at a retained index of the second sum. Their combined norm is bounded by $C L[1+\log B]^\beta$ by [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3) and the absolute sum over $k$.

The remaining terms are

$$
\sum_{i,k} D_{ik}a_k' W_{i,Bk}
         +\sum_{i,k,\ n>Bk}D_{ik}a_k' q_n\Delta W_{i,n}.
$$

 For the first use $|D_{ik}|\le C k d_i$, set $n=Bk$ and apply the last sum of [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3). For the second use $\sum_{k<n/B}|D_{ik}|\le C n d_i/B$ and [(9.7.17)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-4). Both cost $O(L/B)$, which proves [(9.7.15)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2). The estimates use the same $B$ for every $i$ and every row.

<a id="part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis"></a>

#### (iv) Combining the cuts without a diagonal hypothesis

Here is the needed version of the recursion, using new local indices. Suppose $p_0,\ldots,p_l\in A$, $\|p_i\|\le S_0$, where $s<S_0<S$. For all **strict** pairs $a<b$ suppose $p_b(1-p_a)$ has a lift by $F$ with column bound $U$ and error $e_0$. Suppose also every adjacent difference has a lift at those bounds. Then for any fixed

$$
1-(2/\pi)\arcsin(1/S)<\sigma<1
$$

 the difference $p_0-p_l$ has a lift with column bound $C l^\sigma U$ and error $C l^\sigma e_0$. No comparison of the errors to any inverse norm is needed.

Use [(26.1.24)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights)–[(26.1.25)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2) on a fixed number $N\ge3$ of subintervals, with first-norm exponent $1-2\lambda a(S)<\sigma$, where $a(S)=(2/\pi)\arcsin(1/S)$ and $0<\lambda<1/2$. For clarity, denote the selected endpoints in one application by $x_0,\ldots,x_N$, with strictly increasing indices in the list. The original weights are

$$
h_j=\exp\left(\lambda\sum_{k=1}^N
       \frac{f(x_{j-k})-f(x_{j+k-1})-2a(S)}{k}\right),
          \qquad 1\le j\le N,
$$

 with constant extension at the two ends and the function $f$ of [Proposition 26.1.4(iii)](ordered-weights-and-exponents.md#part-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights). We only need its holomorphy near $|x|\le S_0$, $|\Re f|\le1,\ f(1)=-f(0)=a(S)$ and [(26.1.25)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2).

Replace the first and last weights by one. For $1<j<N$ omit the term $k=1$ in the exponent. This removes both indices $j-1,j$, which are interior and occur only in that term. The first norm of the new weights $g_j$ is bounded by $2+C_\lambda' N^{1-2\lambda a(S)}$, since the exponential modification on interior terms is bounded in modulus by a fixed factor. Fix $N$ large enough for this bound to be at most $N^\sigma$.

At the ordered vertex $x_i=1$ for $i<j$ and zero otherwise, $g_j=1$. Telescope $1-g_j$ from that vertex, factoring out $1-x_i$ for $i<j-1$ and $x_i$ for $i>j$. All divided differences are bounded at fixed $N,S,S_0,\lambda$ by integration on line segments. Multiplying by $x_{j-1}-x_j$ gives only differences of **strict** ordered products, each with the stated lift and error. Thus the difference of the outer endpoints equals $\sum_j g_j(x_{j-1}-x_j)$ up to a lift and an error of bounds $C_N U,C_N e_0$.

Split every interval of length at least $N$ into $N$ nonempty parts of lengths differing by at most one. Stop below $N$ and sum the adjacent lifts there. This avoids padding by repeated indices. At depth $i$ the absolute sum of path weights is at most $N^{i\sigma}$ pointwise, and the depth is at most $\lceil\log_N l\rceil$. Summing the geometric series proves the claim, including the error estimate.

<a id="part-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a-product-divisor"></a>

#### (v) From the last cut to a product divisor

Fix a small $h_*\in(0,1/4)$. We first construct a product divisor representative for $p_{h_*}$ up to a lift and a small error, independently of the list used in [Proposition 9.7.2(iv)](#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis). Take

$$
J_n=\lceil 2n\log(20b)\rceil,\qquad r=1-1/(2n),\qquad
    L_n(v)=1-\frac{1-r}{1-r^{J_n}}\sum_{j=0}^{J_n-1} r^j v^j .
$$

 Here $J_n$ denotes a degree parameter only. As in [Proposition 9.7.1(ii)](#part-a-logarithmic-power-budget-on-growing-a-polynomial-partition-by-angular-scale), $L_n(1)=0$, $\|L_n\|\le1+2r^{J_n}\le1+1/(10b)$, and $|1-L_n(v)|\le C/(n|1-v|)$. These follow by comparison to the infinite geometric series and by its finite sum formula. Thus $\mathcal L_n=\prod_i L_n(v_i)$ and all partial products are uniformly bounded. If $Y_n\le\sqrt{h_*}$, then each $nd_i\ge1$ and

$$
|1-\mathcal L_n|\le C\sum_i(nd_i)^{-1}
                             \le C Y_n^{1/\alpha}.
$$

 Use $1/(nd_i)\le2 h_i(n)^{1/\alpha}$. For the remaining prefix $Y_n>\sqrt{h_*}$, the sum of $|c_{h_*,n}|$ is $O(\sqrt{h_*})$ by [(9.7.12)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2).

Use [(9.7.10)](#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers-2) once more with a positive integer $K_*$ at least $K+P+b(2\log(20b)+1)$ and at most this quantity plus one. Write $q_n^*,G_n^*$ for these masks and columns, with the star just a label. Then

$$
Q=\sum_n q_n^* c_{h_*,n}\mathcal L_n
               \ \in\ \left(\prod_i(w-t_i)\right)A .
$$

 Indeed the degree is cleared by $K_* n$, and removing the polynomial factors $1-v_i$ reduces degree by $b$, leaving enough powers also for the $b$ denominators they produce. This argument works for repetitions. We have

<a id="equation-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a"></a>

$$
\begin{aligned}
       \|Q\|&\le (s+\xi)(1+\xi)+C\sqrt{h_*},\\
       p_{h_*}-Q&=F V_*+E_*,\quad
          \|V_*\|\le C[\log(2b)]^\beta,\quad
                   \|E_*\|\le C\sqrt{h_*}.
 \end{aligned}
\tag{9.7.18}
$$

 In fact omitting $\mathcal L_n$ changes the sum by at most $C\sqrt{h_*}$ by the preceding two ranges. For the weighted difference $c_{h_*,n}(q_n-q_n^*)$ use the column $c_{h_*,n}(q_n G_n^*-q_n^*G_n)/w^{r_n}$. This is analytic, with the sum bounded by [(9.7.12)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2). The multiplier growing polynomially in $b$ is paid for only here.

<a id="part-ordered-cuts-by-effective-graph-count-parameter-order-and-conclusion"></a>

#### (vi) Parameter order and conclusion

First choose $S_0,S$ sufficiently close to $s$ from above and then $\sigma$ in [Proposition 9.7.2(iv)](#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) with $\sigma<\gamma$. Take $\xi$ small so that $(s+\xi)(1+\xi)<S_0$ and is strictly below $s+\epsilon$. Fix the smoothing and the first delay in [Proposition 9.7.2(ii)](#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[Proposition 9.7.2(iii)](#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval). Choose $h_*$ sufficiently small in [(9.7.18)](#equation-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a), leaving strict slack for division at the end. These constants are all independent of $b$.

Let $T$ be the least dyadic integer at least $T_0(2+\log b)^4$, with $T_0\ge2$ large and fixed below. Set

$$
l=1+\lceil\log_T(b/h_*)\rceil,\qquad
      a_j=h_* T^{l-j}\ (1\le j\le l),\qquad a_0=\infty .
$$

 Thus $a_1\ge b$, $l=O_{h_*}(1+\log b)$. In the list $p_{a_j}$, [(9.7.14)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on) gives bounds $C,C/\sqrt T$ for every strict ordered product. With $B=T$, [(9.7.15)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2) gives bounds $C(1+\log T)^{1+\beta}, C(1+\log T)/T$ for all adjacent differences, including the first. By [Proposition 9.7.2(iv)](#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) the total lift and error for $q_1-p_{h_*}$ have bounds

$$
C l^\sigma(1+\log T)^{1+\beta},\qquad C l^\sigma/\sqrt T .
$$

 The second is arbitrarily small uniformly in $b$ by fixing $T_0$ sufficiently large. The first is at most $C_{\epsilon,\gamma}[\log(2b)]^\gamma$, since $\sigma<\gamma$ and $1+\log T=O_{T_0}(1+\log(2+\log b))$.

Add the lift of $1-q_1$ and [(9.7.18)](#equation-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a). This yields $1=F V+Q+E$ with the desired budget for $V$ up to a constant. By the sequential choices above $\|E\|<1$ and $\|Q\|/(1-\|E\|)\le s+\epsilon$. Take $G=V/(1-E)$, whose residual $Q/(1-E)$ retains the product divisor. This proves [(9.7.9)](#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers).

In particular at $s=1$ the budget can have **any positive** logarithmic power. For a law with $D_F(\nu)\le\lambda$ as in [Proposition 9.7.1(v)](#part-a-logarithmic-power-budget-on-growing-scope-and-checks), one can therefore meet the mean requirement of [(3.5.40)](finite-budgets-and-relaxed-moments.md#equation-common-mass-forces-many-almost-real-directions-comparison) in the graph product ideal for any $b\le\exp(\lambda^{-A_0})$, fixed $A_0>0$, by choosing $\gamma<1/A_0$ and then sufficiently small fixed slack. Indeed the residual has real mean at least $1-C\lambda[\log(2b)]^\gamma$ and is divided by its upper norm bound $1+\epsilon$.

<a id="part-ordered-cuts-by-effective-graph-count-two-orientations"></a>

#### (vii) Two orientations

The angular description of the last cut also quantifies [(8.8.54)](delayed-division-and-powers.md#equation-graph-products-in-both-orientations-2). Use $s\ge1,\ \gamma>\gamma_0$ and $B_2$ from [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes), namely $B_2=1$ for $s=1$ and $B_2=s^2/\sqrt{1+t_0^2}<s^2$ for $s>1$, with the fixed constant of [(8.8.45)](delayed-division-and-powers.md#equation-strict-gain-for-two-moving-delays). Let $d,b\ge1$ and use independent disk algebra contractions $f_i(w),t_j(z)$. Then

<a id="equation-ordered-cuts-by-effective-graph-count-two-orientations"></a>

$$
\begin{aligned}
  1-FG&=\left(\prod_{i=1}^d(z-f_i(w))
                     \prod_{j=1}^b(w-t_j(z))\right) H,\\
       \|1-FG\|&\le B_2+\epsilon,\qquad
       \|G\|\le C_{\epsilon,\gamma}[\log(2(b+d))]^\gamma .
 \end{aligned}
\tag{9.7.19}
$$

Apply the one-axis proof up to but excluding final division in each orientation. Thus $1=F V_x+Q_x+E_x$ for $x=z,w$ with arbitrarily small errors at the indicated budget. Write

$$
Q_x=\sum_n L_{x,n} q_{x,n},\qquad L_{x,n}=c_{h_*,n}\mathcal L_n
$$

 in its angular variables, using the terminal masks $q_{x,n}$ and delay multipliers $K_x$ from [Proposition 9.7.2(v)](#part-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a-product-divisor). By that proof,

$$
\sum_n |L_{x,n}|\le1+\xi+C\sqrt{h_*},\qquad
               \deg_{\rm tot} L_{x,n}\le (K_x-1)n.
$$

 For the first estimate use the same bounds on $\sum |c_{h_*,n}||1-\mathcal L_n|$ as in [(9.7.18)](#equation-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a). Restrict to the finite lists in the two sums. For every pair take

$$
z^{r_n}w^{r_k}(1-Q_{nk})=F X_{nk},\quad
 Q_{nk}\in z^{K_z n}w^{K_w k}A,\quad
 \|Q_{nk}\|\le B_2+\xi,\quad
 \|X_{nk}\|\le C[\log(2(b+d))]^\beta .
$$

 This is [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) since both $K_z n/(r_n+1)$ and $K_w k/(r_k+1)$ are at most $\max(K_z,K_w)$.

In $Q_z Q_w$ replace the product $q_{z,n}q_{w,k}$ by $Q_{nk}$. The difference lifts by using

$$
q_{z,n}q_{w,k}(1-Q_{nk})
       -Q_{nk}\left[(1-q_{z,n})+q_{z,n}(1-q_{w,k})\right].
$$

 Multiply by $L_{z,n}L_{w,k}$ and substitute the delayed identities. The first product of masks supplies $z^{r_n}w^{r_k}$ and all negative powers of the two angular polynomials. In the second term $Q_{nk}$ alone supplies them. The coefficients $f_i(w),t_j(z)$ of the negative powers are analytic in the other variable, so they do not increase either requirement. The absolute sums of the $L$'s bound the full column by $C[\log(2(b+d))]^\beta$. The resulting sum with $Q_{nk}$ has the full product divisor as in [Proposition 9.7.2(v)](#part-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a-product-divisor) and norm at most $(B_2+\xi)(1+\xi+C\sqrt{h_*})^2$.

Use $1=F(V_z+Q_zV_w)+Q_zQ_w+E_z+Q_zE_w$, include the correction just proved, and divide by $1-E_z-Q_zE_w$. Choose $\xi$, then $h_*$, then the two recursion tolerances small enough for the stated slack. This proves [(9.7.19)](#equation-ordered-cuts-by-effective-graph-count-two-orientations).

Two checks on [(9.7.9)](#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers) are the coincident constant graphs $t_i=0$, which give the monomial delay $w^b$, and the angular point $v_i=1$ for all $i$. At that point $Y=b,\ T_n=0$ in [Proposition 9.7.2(iii)](#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval), since $A_i=A_*$ before integration. The terminal product vanishes and the prefix estimate makes $p_{h_*}=O(h_*/b)$ at the same point. The argument never divides by a positive minimum angular distance.

The separated thresholds and omission of both neighboring entries in the weights avoid any assertion that the smoothed cuts are idempotent. The number of physical angular scales never enters the cost. The total graph count still does. At $s>1$ a further test is whether the two-axis bound can be brought down to $s+\epsilon$ by improving the monomial input at the same exponent. Neither uniform full inversion nor the strict endpoint is obtained.

<a id="part-ordered-cuts-by-effective-graph-count-arbitrary-root-orders-and-an-initial-delay"></a>

#### (viii) Arbitrary root orders and an initial delay

The same count exponent works in the setting of [(9.7.21)](#equation-growing-root-lists-in-both-coordinates-with-estimate). Use $p=1$ or $2$ distinct axes $u$ of the bidisk, with $y$ the other coordinate relative to each one. For each take integers $h_u,\ell_u\ge0,\ b_u\ge1,\ a_{ui}\ge1$, with disk algebra contractions $t_{ui}(y)$. Write

$$
P_0=\prod_u u^{h_u},\qquad
   g=\prod_u\left[u^{\ell_u}
                       \prod_{i=1}^{b_u}(u^{a_{ui}}-t_{ui}(y))\right],
   \qquad b=\sum_u b_u,\qquad
   \mathcal T=\max_u\frac{\ell_u+\max_i a_{ui}}{1+h_u}.
$$

 For the same parameters as in [Proposition 9.7.2(i)](#part-ordered-cuts-by-effective-graph-count-result-and-power-transfers) and $B_1=s,\ B_2$ as in [Proposition 9.7.2(vii)](#part-ordered-cuts-by-effective-graph-count-two-orientations), there exist algebra functions with

<a id="equation-ordered-cuts-by-effective-graph-count-arbitrary-root-orders-and-an-initial"></a>

$$
\boxed{\begin{aligned}
   P_0(1-Q)&=F G,\quad Q\in gA,\quad \|Q\|\le B_p+\epsilon,\\
   \|G\|&\le C_{\epsilon,\gamma}
      \left\{[1+\log(1+\mathcal T)]^\gamma+[\log(2b)]^\gamma\right\}.
 \end{aligned}}
\tag{9.7.20}
$$

Here are the changes needed to implement [Proposition 9.7.2(ii)](#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[Proposition 9.7.2(vii)](#part-ordered-cuts-by-effective-graph-count-two-orientations). Work first in one coordinate $u$ and omit its subscript. Take $D$ the least dyadic integer at least $\max(2,h_u,\ell_u,\max_i a_i)$, $D_i$ the least dyadic integer at least $a_i$, and $c_i=D/D_i$. Thus $D/2<c_i a_i\le D$. In this section $D$ denotes this integer, and the earlier cut difference is written $C_H-C_h$. Use

$$
\begin{aligned}
   v_i=t_i(y)/u^{a_i},\quad &d_i=c_i|1-v_i|,\quad
                 \zeta_i=\exp(it/(P x c_i)),\\
   A_i=1+x c_i(1-\zeta_i v_i),\quad
                 & A_{*,i}=1+x c_i(1-\zeta_i).
 \end{aligned}
$$

 Use the individual numerator $A_{*,i}$ in $W_{i,n}$. Now $|A_i-A_{*,i}|=x d_i$, and the derivative comparison for $\dot A_i$ has upper bound $t^2/(2P^2 x c_i)$. All the estimates of [Proposition 9.7.2(ii)](#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts)–[Proposition 9.7.2(iii)](#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval) for $Y$, the smoothed cuts and [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3)–[(9.7.17)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-4) follow with the same constants. They require only $d_i\ge0$, with no upper bound. For the degree assertion approximate by polynomials in the separate variables $\zeta_i,\zeta_i v_i$. The averaging leaves only monomials of weighted $v$-degree $\sum j_i/c_i\le Pn$ since all frequencies are nonnegative. Thus the negative powers in the axis variable require at most $DPn$ powers to clear.

Set $r_n=Dn/2$ for every $n$, including $1$, and use masks in $u^{DKn}A$ by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results), with ratio at most $2K$. As in [Proposition 9.7.2(i)](#part-ordered-cuts-by-effective-graph-count-result-and-power-transfers) the first array can vanish eventually. For the second delay in [Proposition 9.7.2(iii)](#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval) use $u^{D(P+2)Bk}A$. All power comparisons of [Proposition 9.7.2(iii)](#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval) for the two arrays still hold. In particular [(9.7.14)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on) is unchanged. In [(9.7.15)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2) lift

$$
u^{2D}(p_H-p_h)
$$

 at the same bounds. For the $T_n$ terms multiply their original lifts by $u^{2D}$. For the $\Delta W_{i,n}$ terms replace the disk inverses by

$$
u^{2D}=F U'_i+D'_i,\qquad
    D'_i=u^{2D-a_i}\big[H_i(y,u,t_i(y))-H_i(y,u,u^{a_i})\big].
$$

 Here $U'_i,H_i$ are uniformly bounded in the bidisk and tridisk algebras respectively, by [(9.6.42)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift) using [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) and multiplying its scalar identity by $u^{2D-a_i}$. As in [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3), group the angular decomposition of the last difference through $c_i$ at $k=1$, and at scale $c_i k$ for $k\ge2$. This gives arbitrarily close finite approximations by $D_{ik}\in u^{r_k}A$, since the first group has $2D-a_i$ powers and later groups have at least $a_i c_i k$ powers. At $k=1$ the bound is $C\min(1,d_i)$ by geometric summation, at $k\ge2$ it is $C\min(kd_i,(kd_i)^{-1})$ with value zero at $d_i=0$. Thus $\sum_k |D_{ik}|\le C$ and $|D_{ik}|\le C k d_i$, exactly what the remaining lift and error estimates of [Proposition 9.7.2(iii)](#part-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-one-interval) use. In [Proposition 9.7.2(iv)](#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) multiply all strict pair corrections by $u^{2D}$ and use the weighted adjacent lifts at the leaves. The bounds are unchanged. The initial difference $u^{2D}(1-q_1)$ lifts by $u^{2D-r_1}G_1$.

In [Proposition 9.7.2(v)](#part-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a-product-divisor) use $\prod_i L_{nc_i}(v_i)$ with list size $b_u$. The factor estimate becomes $C/(n d_i)$, and the product has weighted degree at most $n b_u(2\log(20b_u)+1)$. Use terminal masks in $u^{D K_* n+\ell_u}A$, with $K_*$ as before for this list. The ratio is at most $2K_*+2$. Multiplying the terminal comparison by $u^{2D}$ gives

$$
u^{2D}(1-Q_u)=F V_u+E_u .
$$

 The same absolute sum bound on angular coefficients holds as in [Proposition 9.7.2(vii)](#part-ordered-cuts-by-effective-graph-count-two-orientations). Clearing each $1-v_i$ separately leaves divisibility by all root factors, since in the weighted degree each such factor consumes $1/c_i$, with $D/c_i\ge a_i$. The extra $\ell_u$ powers are retained.

Restore axis subscripts and put $P_*=\prod_u u^{2D_u}$. Combine the single-axis identities by $1-Q_z Q_w=(1-Q_z)+Q_z(1-Q_w)$ when $p=2$. Use the simultaneous replacement of [Proposition 9.7.2(vii)](#part-ordered-cuts-by-effective-graph-count-two-orientations) with exponents $D_u K_{*,u} n+\ell_u$ and lower powers $r_{u,n}$. The spare $D_u n$ powers beyond the angular degree suffice for the replacement lifts in either variable. Multiply the lift by $P_*$. Thus in both cases

$$
P_*(1-Q_0)=F V+E,\qquad Q_0\in gA,\quad
          \|Q_0\|\le B_p+\epsilon/2,
          \quad\|V\|\le C[\log(2b)]^\gamma ,
$$

 with arbitrarily small fixed error by the earlier parameter choices.

Finally use the transfer and doubled powers of [Proposition 9.7.3(v)](#part-growing-root-lists-in-both-coordinates-initial-powers-and-exact-correction). By [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) or its one-axis version, at fixed slack take $P_0=F X+P_* H$ with $H$ uniformly bounded and $\|X\|\le C[1+\log(1+\mathcal T)]^\beta$, since $(2D_u-h_u)/(1+h_u)\le C(1+\mathcal T)$. Similarly take $P_0=F Z+P_0^2 L$ with uniformly bounded $Z,L$, omitting axes with exponent zero and using $Z=0,L=1$ if $P_0=1$. Write $R=1-Q_0,\ V'=X R+H V,\ E'=H E$. Then $P_0 R=F V'+E'$, and

$$
P_0(1-L E')=F[Z R+P_0 L V']+P_0 Q_0 .
$$

 The two fixed slack transfers have uniform scalar bounds known before choosing the small error. Divide by $1-L E'$ to get [(9.7.20)](#equation-ordered-cuts-by-effective-graph-count-arbitrary-root-orders-and-an-initial). No power of $P_0$ was cancelled from the column identity.

<a id="proposition-growing-root-lists-in-both-coordinates-with-unrelated-orders"></a>

### Proposition 9.7.3. Growing root lists in both coordinates with unrelated orders

We use [Proposition 9.6.8](#proposition-a-sharp-coefficient-for-delayed-division-on-moving-root-graphs), [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) and [Proposition 9.7.1](#proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs). Two points matter. We use weighted polynomial degrees in the angular approximation. Before taking the product in the two coordinates we bound the sum of absolute values of the remaining pieces by a **constant**, even though the columns constructed so far cost a power of a logarithm.

<a id="part-growing-root-lists-in-both-coordinates-estimate"></a>

#### (i) Estimate

Let $F\in A^{1\times m},\ A=A(\mathbb D^2),\ \delta\le |F|\le1$ on the closed bidisk, with Euclidean norms. Put $s=S_z=S_w$. Assume $s\ge1$, since for $s<1$ we can take a uniform inverse. Let $B_1=s$, $B_2=1$ at $s=1$ and $B_2=s^2/\sqrt{1+t_0^2}<s^2$ at $s>1$, with precisely the constant in [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes). Fix

$$
\epsilon>0,\qquad \gamma>1-(2/\pi)\arcsin(1/s).
$$

 Use $p=1$ or $2$ distinct coordinate axes $x$, writing $y$ for the other coordinate relative to each $x$. Take arbitrary integers $h_x,\ell_x\ge0,\ b_x\ge1,\ a_{xi}\ge1$, and disk algebra contractions $t_{xi}(y)$. Write

$$
P=\prod_x x^{h_x},\quad
 g=\prod_x\left[x^{\ell_x}\prod_{i=1}^{b_x}
                (x^{a_{xi}}-t_{xi}(y))\right],\quad
 b=\sum_x b_x,\qquad T=\max_x\frac{\ell_x+\max_i a_{xi}}{1+h_x}.
$$

 There are algebra functions satisfying

<a id="equation-growing-root-lists-in-both-coordinates-with-estimate"></a>

$$
\boxed{\begin{aligned}
 P(1-Q)&=FG,\qquad Q\in gA,\qquad \|Q\|_\infty\le B_p+\epsilon,\\
 \|G\|_\infty&\le C_{\epsilon,\gamma}
   \left\{[1+\log(1+T)]^\gamma+[\log(2b)]^{1+\gamma}\right\}.
 \end{aligned}}
\tag{9.7.21}
$$

 Constants also depend on $m,\delta$. An axis carrying only an additional delay can be included by adjoining one zero graph of order one. One can multiply the target and column by any further algebra contraction. Divisibility includes all repetitions, opposite descriptions of the same curve and contacts with the boundary. No norm bound on $Q/g$ is claimed.

At fixed $b$, if the starting power on each axis is at least a fixed positive fraction of the largest order there and the added delay is at most a fixed multiple of that starting power, the budget is independent of the orders **and their ratios**. For $P=1$ it pays a logarithmic power of the largest order or delay, in addition to the term for the count.

<a id="part-growing-root-lists-in-both-coordinates-rescaling-the-angular-polynomials"></a>

#### (ii) Rescaling the angular polynomials

Temporarily fix $x$ and suppress it from subscripts. Take the smallest dyadic $D\ge\max(2,h,\ell,\max_i a_i)$, the smallest dyadic $D_i\ge a_i$, and $c_i=D/D_i$. Then $D/2<c_i a_i\le D$. On the torus set

$$
v_i=t_i(y)/x^{a_i},\quad d_i=c_i|1-v_i|,\qquad d=\min_i d_i.
$$

 Throughout the proof scales $n,k,l$ run through $1,2,4,\ldots$. Use [(9.7.3)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale) and [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales) with these distances, $b_x$ variables, and the degree of $v^j$ defined to be $\sum_i j_i/c_i$. They hold with the same bounds, with $b$ in place of $b_x$ on upper bounds. In particular the polynomials $\Theta_n,\Omega_{i,n}$ have weighted degrees at most $Mn,n$, respectively, where $M\ge2$ is bounded by a polynomial in $2b$ for prescribed slack $\xi$. Take an integer $M$ common to the axes. Here are the verification details.

- Use $c_i(1-v_i)$ in place of $1-v_i$ in the formulas for $Z_n,g_i$. In $T_R$ rotate variable $i$ by $e^{it/(c_i R)}$ with the same $t$ for every variable. The cutoff on the weighted degree is exact by Fourier support, and only finitely many terms survive. Each scaled distance moves by at most $|t|/R$. On the path parametrized by angle $u$ with phases $e^{iu/c_i}$, each scaled difference has speed at most one. Thus the small-distance and derivative estimates in [(9.7.4)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale-2) still apply. Use the factors $L_{P' n c_i}(v_i)$ for the integer truncation parameter $P'$ in [Proposition 9.7.1(ii)](#part-a-logarithmic-power-budget-on-growing-a-polynomial-partition-by-angular-scale). Their estimates use $P'n d_i$, the same error summation works even when $d>1$, and their combined weighted degree is at most $C b P'n\log(20b)$.

- In the variation proof of [(9.7.5)](#equation-a-logarithmic-power-budget-on-growing-unions-choosing-a-graph-at-successive-scales) use $A_i=1+u c_i(1-e^{it/(u c_i)}v_i)$, $u\ge1$. With the dot denoting $u\,d/du$, the bounds become

  $$
  |A_i|\asymp_t 1+u d_i,\qquad
   |\dot A_i|\le u d_i+t^2/(2u c_i),\qquad
   |\dot A_i-A_i|\le1+|t|.
  $$

   The comparison constants are polynomial in $1+|t|$, by the same two triangle inequalities and $\Re A_i\ge1$. The integrations over $ud\le1$ and $ud\ge1$ are unchanged. In particular with $W_{i,n}$ the increments as in [Proposition 9.7.1](#proposition-a-logarithmic-power-budget-on-growing-unions-of-arbitrary-graphs),

  <a id="equation-growing-root-lists-in-both-coordinates-with-rescaling-the-angular-polynomials"></a>

  $$
  \begin{gathered}
  \sum_{i,n}|W_{i,n}|\le C\log(2b),\qquad \sum_{n>N}|W_{i,n}|\le C(Nd_i)^{-\beta}\quad(Nd_i\ge1), \\
  |\Omega_{i,n}|\le C\left(\frac{1+nd}{1+nd_i}\right)^\beta, \quad \beta=1/4 .
  \end{gathered}
  \tag{9.7.22}
  $$

   Also $\sum_i\Omega_{i,n}=1,\ \sum_i|\Omega_{i,n}|\le C$.

- After substitution the negative power of $x$ in any monomial is at most $D$ times its weighted degree. Factoring $\prod_i(1-v_i)$ subtracts its full weighted degree, by additivity of degree for nonzero polynomials, so $x^{DMn}\Theta_n$ is literally divisible by all the stated root factors on this axis.

<a id="part-growing-root-lists-in-both-coordinates-a-bounded-remainder-with-a-summable-decomposition"></a>

#### (iii) A bounded remainder with a summable decomposition

Continue with one axis. Write $\Lambda=[\log(2b)]^\gamma$. For any dyadic $B\ge2$ polynomially large in $2b$ at fixed $\xi$, put $M'=(M+3)B^2$, $r_n=Dn/2$. We claim

<a id="equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable"></a>

$$
x^{2D}=F V_x+A_x+E_x,\qquad
 A_x=\sum_{i,k} A_{ik},\qquad
 A_{ik}=D_{ik}p_k\Omega_{i,Bk},\qquad p_k\in x^{DM' k}A,
\tag{9.7.23}
$$

 where the sums are finite, and

<a id="equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2"></a>

$$
\begin{aligned}
 \|V_x\|_\infty&\le C_{\xi,\gamma}\Lambda\log(2b),\qquad
 \|E_x\|_\infty\le \xi+C b\log(2b) B^{-\beta},\\
 \sum_{i,k}|A_{ik}|&\le C+C b\log(2b)B^{-\beta},\qquad
 \sum_{i,k:\,Bk d<1}|A_{ik}|\le C b B^{-\beta}.
 \end{aligned}
\tag{9.7.24}
$$

 The last two bounds are on the torus. Constants in the column bound can depend on the polynomial upper bound for $B$. All other $C$'s in [(9.7.24)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2) are independent of this choice and of $0<\xi<1$.

Use the one-axis transfer [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) as in [(9.7.2)](#equation-a-logarithmic-power-budget-on-growing-unions-result-2), now with $r_n=Dn/2$ even at $n=1$. Take

$$
x^{r_n}(1-q_n)=FG_n,\quad q_n\in x^{DMn}A,\qquad
 x^{r_k}(1-p_k)=FJ_k,\quad p_k\in x^{DM'k}A.
$$

 Both scalar norms are at most $s+1$, and the column norms are at most $C_{\xi,\gamma}\Lambda$ by the ratios $1+2M,1+2M'$. Take $q_n=0$ eventually by the individual high-power argument in [Proposition 9.7.1(i)](#part-a-logarithmic-power-budget-on-growing-result). Use $T_i=\sum_n W_{i,n}q_n+(1-q_1)/b_x$, analytic with sum one and absolute sum at most $C\log(2b)$.

For each $i$, [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) and [(9.6.42)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift) give

$$
x^{2D}=F U'_i+D'_i,\qquad
 D'_i=x^{2D-a_i}
      [H_i(y,x,t_i(y))-H_i(y,x,x^{a_i})]
$$

 with uniform bounds on $U'_i$ and on the full tridisk $H_i$. Indeed the scalarization of the possibly noncommuting inverse in [(9.6.42)](#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift) gives the target $x^{a_i}$, and we multiply both sides by $x^{2D-a_i}$. For boundary constant parameters use an interior limit for the matrix inverse. For passage to the disk algebra dilate the matrix column then correct the pairing by matrix inversion, using uniform continuity of the row in the disk algebra.

Apply [(9.6.21)](#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) in the last argument of $H_i$ and group as for [(9.6.44)](#equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition), separately for each $i$. More explicitly, approximate $H_i$ by a polynomial in that argument, with norm at most the same bound by Fejér means. Combine the initial block and scales through $c_i$ at $k=1$, and use scale $c_i k$ at $k\ge2$. This approximates $D'_i$ arbitrarily accurately by a finite sum of $D_{ik}\in x^{r_k}A$ with

<a id="equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3"></a>

$$
|D_{i1}|\le C\min(1,d_i),\qquad
  |D_{ik}|\le C\min(kd_i,(kd_i)^{-1})\quad(k\ge2),
\tag{9.7.25}
$$

 where all pieces vanish when $d_i=0$. Indeed geometric summation gives the first bound, and the first group has the prefactor $x^{2D-a_i}$. The later groups have at least $a_i c_i k>r_k$ powers. For $d_i>0$,

$$
\sum_k |D_{ik}|\,[1+(k d_i)^{-\beta}]\le C
$$

 by geometric summation, including $d_i>1$.

Multiply the equations for $x^{2D}$ by $T_i$ and sum. Choose the approximation so that the total error after this multiplication is at most $\xi$. Replace $D_{ik}T_i$ by $D_{ik}p_k T_i$, putting $\sum_{i,k}(D_{ik}/x^{r_k})J_k T_i$ in the column. The absolute sum bound in $k$, followed by the bound for $T_i$, gives the stated cost. Next use

$$
T_i-\Omega_{i,Bk}=(1-q_1)/b_x+
      \sum_{n\le Bk}W_{i,n}(q_n-1)+\sum_{n>Bk}W_{i,n}q_n .
$$

 After multiplication by $D_{ik}p_k$ the first two terms are $F$ times the columns with respective factors $G_1/(b_x x^{r_1})$ and $-W_{i,n}G_n/x^{r_n}$. The delay supplies $r_1$ and at least $Dn+r_n$ powers when $n\le Bk$. The cost bound follows by summing first in $k$ using [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3), then using [(9.7.22)](#equation-growing-root-lists-in-both-coordinates-with-rescaling-the-angular-polynomials). The omitted tail costs at most $C b\log(2b)B^{-\beta}$ by [(9.7.22)](#equation-growing-root-lists-in-both-coordinates-with-rescaling-the-angular-polynomials) and the weighted sum after [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3). This establishes [(9.7.23)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable) and the first line of [(9.7.24)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2).

For the absolute sum replace $\Omega_{i,Bk}$ in the estimate by its pointwise limit $\Omega_{i,\infty}$, which exists by [(9.7.22)](#equation-growing-root-lists-in-both-coordinates-with-rescaling-the-angular-polynomials) and has $\sum_i|\Omega_{i,\infty}|\le C$. The discarded differences cost at most the same tail bound just used. The limit term costs $C$ by summing in $k$ first. Finally $Bk d<1$ implies $|\Omega_{i,Bk}|\le C(1+Bk d_i)^{-\beta}$, giving the last estimate by [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3). This argument uses the limit only in inequalities on the torus.

<a id="part-growing-root-lists-in-both-coordinates-one-terminal-lift-for-the-product"></a>

#### (iv) One terminal lift for the product

Restore the axis subscripts, with the same choices of $M,B$ for all axes. Put $P_*=\prod_x x^{2D_x}$. Take $B$ large enough polynomially that both errors and the exceptional sum in [(9.7.24)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2) are $O(\xi)$. Then

<a id="equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product"></a>

$$
P_*=F V+\prod_x A_x+E,\qquad \|V\|_\infty\le C_{\xi,\gamma}\Lambda\log(2b),
                   \qquad\|E\|_\infty\le C\xi .
\tag{9.7.26}
$$

 Use the difference of products with the preceding factors $A_x$ and following factors $x^{2D_x}$. The uniform bound for $A_x$ prevents any further logarithmic loss.

For each multi-index $l=(l_x)$ use [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) or its one-axis version to obtain

$$
a_l(1-u_l)=F Y_l,\quad a_l=\prod_x x^{D_x l_x/2},\quad
 u_l\in\left(\prod_x x^{D_x M l_x+\ell_x}\right)A,\qquad
 \|u_l\|_\infty\le B_p+\xi,\quad
 \|Y_l\|_\infty\le C_{\xi,\gamma}\Lambda .
$$

 The ratios of added to preceding exponents are at most $2M+2$. We may take $u_l=0$ when any $l_x$ is sufficiently large for the individual data, by the high-power lift on that axis multiplied by the other power. Set

$$
Q_0=\sum_l\left(\prod_x\Theta_{x,l_x}\right)u_l,\qquad R=1-Q_0 .
$$

 This is a finite sum, $Q_0\in gA,\ \|Q_0\|_\infty\le(1+\xi)^p(B_p+\xi)$.

Multiply [(9.7.26)](#equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product) by $R$. In the expansion of $R\prod_x A_x$, for each tuple of pieces $A_{x,i_x k_x}$ replace $R$ by

<a id="equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product-2"></a>

$$
\sum_{\forall x:\ l_x\le B^2 k_x}
            \left(\prod_x\Theta_{x,l_x}\right)(1-u_l).
\tag{9.7.27}
$$

 The result is $F$ times an algebra column. Indeed replace $1-u_l$ by $F Y_l/a_l$. Each $p_{x,k_x}$ supplies enough powers for the denominator, the selector and the angular polynomial, since

$$
M' k_x\ge l_x/2+Bk_x+M l_x .
$$

 This works also when the other axis data depend analytically on $x$. The norm cost is $C_{\xi,\gamma}\Lambda$ by the absolute sums of [(9.7.3)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale) and [(9.7.24)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2).

On tuples with $Bk_x d_x<1$ for some axis, both $R$ and [(9.7.27)](#equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product-2) have bounded modulus. Here $d_x$ denotes the minimum scaled distance on that axis. The sum of errors is $O(\xi)$ by the last bound in [(9.7.24)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2) on that axis and the full absolute sum on the other. This includes every contact $d_x=0$. On the remaining tuples all $d_x>0$, so the full series in [(9.7.27)](#equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product-2) sums to $R$. Its omitted part is at most $C_\xi(2b)^{C_\xi} B^{-\alpha}$ by the individual tail estimates of [(9.7.3)](#equation-a-logarithmic-power-budget-on-growing-unions-a-polynomial-partition-by-angular-scale), since $B^2 k_x d_x\ge B$. Increase $B$ polynomially first to make this at most $\xi$. Using [(9.7.24)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-2) again gives

<a id="equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product-3"></a>

$$
P_*R=F V_*+E_*,\qquad \|E_*\|_\infty\le C\xi,\qquad
             \|V_*\|_\infty\le C_{\xi,\gamma}\Lambda\log(2b).
\tag{9.7.28}
$$

 The constants in the error bound are independent of $\xi$. All retained expressions are finite, and the error is in the algebra by subtraction.

<a id="part-growing-root-lists-in-both-coordinates-initial-powers-and-exact-correction"></a>

#### (v) Initial powers and exact correction

By [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) at slack one write

$$
P=F X+P_* H,\qquad
       \|H\|_\infty\le B_p+1,\qquad
       \|X\|_\infty\le C_\gamma[1+\log(1+T)]^\gamma .
$$

 Indeed $(2D_x-h_x)/(1+h_x)\le C(1+T)$. Hence $P R=F V'+E'$ by [(9.7.28)](#equation-growing-root-lists-in-both-coordinates-with-one-terminal-lift-for-the-product-3), with $V'=XR+HV_*$ at the desired cost and $\|E'\|_\infty\le C\xi$. One cannot cancel $P$ in this error estimate. Instead write $P=F Z+P^2 L$ with $\|Z\|_\infty+\|L\|_\infty\le C$ by doubled powers, using a trivial identity for any zero exponent. As in [Theorem 8.7.2(ii)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes),

$$
P(1-L E')=F[Z R+P L V']+P Q_0 .
$$

 Divide by $1-L E'$ in the algebra. The corrected $Q=Q_0/(1-L E')$ retains all factors and has norm at most $(1+\xi)^p(B_p+\xi)/(1-C\xi)$. Choosing $\xi$ sufficiently small first proves [(9.7.21)](#equation-growing-root-lists-in-both-coordinates-with-estimate).

As checks, at $p=1$ this extends [(9.6.41)](#equation-a-sharp-coefficient-for-delayed-division-on) in count and starting power. At $p=2$ and $s>1$ multiplying two final one-axis formulas would only give $s^2$ with slack. The gain here uses exactly one joint terminal estimate. The all-zero family $t_{xi}=0$ reduces to powers. The logarithm in the count can be improved in that case by direct power transfer. A uniform cost independent of all orders from $P=1$ even for a single zero graph would imply uniform inversion by the normal family limit as the order goes to infinity. No such conclusion follows here.

<a id="proposition-ordered-estimates-on-unordered-sheets-and-root-graphs"></a>

### Proposition 9.7.4. Ordered estimates on unordered sheets and root graphs

We combine the count recursion of [Proposition 9.7.2](#proposition-ordered-cuts-by-effective-graph-count) with the scale changes and initial transfer of [Proposition 9.7.3](#proposition-growing-root-lists-in-both-coordinates-with-unrelated-orders). This removes the extra power of the logarithm in [(9.7.21)](#equation-growing-root-lists-in-both-coordinates-with-estimate) and permits nontrivial monodromy.

<a id="part-ordered-estimates-on-unordered-sheets-and-inputs-and-bound"></a>

#### (i) Inputs and bound

Use the parent, closed-bidisk gap, constants $s,B_p,\epsilon,\gamma$, and axes of [Proposition 9.7.3(i)](#part-growing-root-lists-in-both-coordinates-estimate). Take $s\ge1$ as before. For each axis $x$ with other coordinate $y$, use a finite nonempty collection indexed by $j$, consisting of

- a finite Blaschke product $B_{xj}(\tau)$ of degree $b_{xj}\ge1$,

- a disk algebra contraction $t_{xj}(\tau)$,

- a positive integer $a_{xj}$.

An ordinary graph parameter is given by $B_{xj}(\tau)=\tau$. Define

$$
\begin{aligned}
   P&=\prod_x x^{h_x},\qquad
   g=\prod_x\left[x^{\ell_x}\prod_j
      \prod_{\tau:\,B_{xj}(\tau)=y}
        (x^{a_{xj}}-t_{xj}(\tau))\right],\\
   b&=\sum_{x,j} b_{xj},\qquad
   T=\max_x \frac{\ell_x+\max_j a_{xj}}{1+h_x},\qquad h_x,\ell_x\ge0
                                      \text{ integers}.
 \end{aligned}
$$

 Every sheet is counted with its multiplicity. The product is in $A$ by symmetry, removability at finite branch values and continuity on the boundary. Then

<a id="equation-ordered-estimates-on-unordered-sheets-and-root-inputs-and-bound"></a>

$$
\boxed{\quad P=F G+P Q,\quad Q\in g A,\quad
   \|Q\|_\infty\le B_p+\epsilon,\qquad
   \|G\|_\infty\le C_{\epsilon,\gamma}
             [1+\log(1+b+T)]^\gamma .\quad}
\tag{9.7.29}
$$

 The constant can depend on $m,\delta$. There is no bound on the quotient by $g$. When $s<1$ take an exact inverse.

In particular both the full product and repeated factors from the curves $(y,x)=(B(\tau),t(\tau))$ are allowed at cost logarithmic to the power $\gamma$ in the total number of sheets, even if an inverse on each parameter disk has incompatible values at self-intersections. Under $s=1$ any fixed $\gamma>0$ works. With $a_{xj}=1$ one can also use the same bound for a monic polynomial with disk algebra coefficients if its roots can be treated as sheets with uniformly bounded analytic solutions on them, in the precise sense in [Proposition 9.7.4(v)](#part-ordered-estimates-on-unordered-sheets-and-general-monic-families-and-a-limit-check).

<a id="part-ordered-estimates-on-unordered-sheets-and-the-two-types-of-sheet-data"></a>

#### (ii) The two types of sheet data

Label the sheets over regular $y$ by $i$, temporarily suppressing $x$. Thus $a_i=a_{xj}$ on the sheets of $B_{xj}$, and write $t_i=t_{xj}(\tau)$ there. Use $D,D_i,c_i,v_i,d_i$ of [Proposition 9.7.3(ii)](#part-growing-root-lists-in-both-coordinates-rescaling-the-angular-polynomials). In all expressions the labels are local, permuted together with their data. We require the identity

<a id="equation-ordered-estimates-on-unordered-sheets-and-root-the-two-types-of-sheet-data"></a>

$$
x^{2D}=F U'_i + D'_i,\qquad D'_i=\sum_k D_{ik}
                                  +\text{arbitrarily small error},
\tag{9.7.30}
$$

 with the bounds and divisibilities of [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3), in particular $D_{ik}$ divisible by $x^{r_k},\ r_k=Dk/2$, and $\|U'_i\|\le C$.

To obtain it, on each parameter disk replace the original parent by $F$ with $y=B_{xj}(\tau)$. It satisfies the identical closed-bidisk gap. Apply the individual construction of [(9.7.23)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable) through [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3) on that disk, using the matrix inverse of [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) for $x^{a_{xj}}=t_{xj}(\tau)$. Use the same solution and polynomial approximation on every sheet over this one disk, evaluated at the respective $\tau$. Pad any finite sums by zero. This proves [(9.7.30)](#equation-ordered-estimates-on-unordered-sheets-and-root-the-two-types-of-sheet-data). In particular it imposes no descent condition on the separate $U'_i$. The power-transfer columns and masks in the rest of the proof are taken for the **original** $F$ in $x,y$.

Whenever we clear Laurent powers in $x$ and obtain an invariant sum of algebra expressions on the sheets, the result belongs to the bidisk algebra. Indeed it is single valued off the finite set of exceptional $y$ and locally bounded above them. A Cauchy integral in $y$ on a small circle about each such value extends the function, continuously also for $|x|=1$ and analytically in the open bidisk. The inverse branches are regular at the circle since a finite Blaschke product has strictly positive derivative of its phase there. Values on colliding sheets are obtained by continuity on the parameter disks. In particular all estimates made for regular values at $|y|=1$ suffice. For a symmetric polynomial divisible by $\prod_i(1-v_i)$, its quotient after removing the factors is again invariant under the label permutations, so the same reasoning applies to literal divisibility.

<a id="part-ordered-estimates-on-unordered-sheets-and-scaled-count-and-the-prefactor-in-the-recursion"></a>

#### (iii) Scaled count and the prefactor in the recursion

Use [Proposition 9.7.2(i)](#part-ordered-cuts-by-effective-graph-count-result-and-power-transfers)–[Proposition 9.7.2(iv)](#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) with the following modifications. Write $P_0$ for its fixed smoothing parameter, $u\ge1$ for the real scale and $t\in\mathbb R$ for the integration variable. In [(9.7.11)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts) replace the phase, denominator and reference denominator by

$$
\zeta_i=e^{it/(P_0 u c_i)},\qquad
  A_i=1+u c_i(1-\zeta_i v_i),\qquad
  A_{*,i}=1+u c_i(1-\zeta_i).
$$

 Take $h_i=(1+u d_i)^{-\alpha}$ and all subsequent counts $Y,Z$ and thresholds using $d_i=c_i|1-v_i|$ as in [Proposition 9.7.3](#proposition-growing-root-lists-in-both-coordinates-with-unrelated-orders). Use $A_{*,i}/A_i$ for sheet $i$ in [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3). The following details check [(9.7.12)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2)–[(9.7.13)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-3) and [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3)–[(9.7.17)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-4) in these variables.

- At $u=n$ averaging against the same bandlimited density as in [Proposition 9.7.2](#proposition-ordered-cuts-by-effective-graph-count) gives weighted degree at most $P_0 n$ for weights $1/c_i$. Indeed before substitution each formula uses variables $\zeta_i v_i,\zeta_i$ analytically on their closed polydisk. An extra power of a free phase increases its weighted frequency. The surviving monomials in $v$ have negative $x$-power at most $D P_0 n$. The formulas for the $C$'s are permutation invariant with the orders transported, and the $W$'s permute with the sheet data.

- At $t=0$ the complex numbers $A_i$ are $1+u c_i(1-v_i)$, so their negative $\alpha$-powers still have decreasing modulus and monotone argument of absolute value at most $\pi\alpha/2$. The argument in [Proposition 9.7.2(ii)](#part-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts) for the first norm $1+\xi$ is unchanged, including the bound on variation of the imaginary part on every tail. The initial counts can be anywhere in $(0,b]$.

- For general $t$, the two differences from $t=0$ for $A_i$ and $\dot A_i$ are bounded by $|t|/P_0$ and $t^2/(2P_0^2 u c_i)$, respectively. These also hold at $v_i=1$, giving the estimates for $A_{*,i}$, and $|A_i-A_{*,i}|=u d_i$. Thus all bounds used for [(9.7.13)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-3) and [(9.7.16)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-3) hold with the same polynomial growth in $1+|t|$. In particular, with $H>h>0$ allowing $H=\infty$, $W_{i,n}$ as modified above and $T_n=[C_H-C_h]_n-\sum_i W_{i,n}$,

  <a id="equation-ordered-estimates-on-unordered-sheets-and-root-scaled-count-and-the-prefactor-in"></a>

  $$
  \sum_n |T_n|+
    \sum_{i,n} \left(|\Delta W_{i,n}|+
             n d_i (|W_{i,n}|+|\Delta W_{i,n}|)\right)\le C L ,
  \tag{9.7.31}
  $$

   where $L=1+\log(H/h)$ for $H<\infty$ and $1+\log^+(b/h)$ otherwise. In the latter integral $Y(1)\le b$ suffices.

Use powers $r_n=Dn/2$ at **all** indices in [(9.7.10)](#equation-ordered-cuts-by-effective-graph-count-result-and-power-transfers-2), with delays $DK n,\ K=2P_0+4$, and cost $C_{\xi,\beta}[1+\log(1+K)]^\beta$, where $\gamma_0<\beta<\gamma$ as in [Proposition 9.7.2](#proposition-ordered-cuts-by-effective-graph-count). The identity $x^{r_n}(1-q_n)=FG_n$ uses [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) and eventual $q_n=0$ by the high-power lift. Put $p_h=\sum_n q_n c_{h,n}$ as there. The lift [(9.7.14)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on) of $p_h(1-p_H)$ holds without any prefactor since $DKn\ge DP_0(n+m)+r_m$ for $m\le n$.

The adjacent lift [(9.7.15)](#equation-ordered-cuts-by-effective-graph-count-ordered-products-and-the-lift-on-2) now concerns **$x^{2D}(p_H-p_h)$**. For the summation by parts term with $T_n$ use the same column as there with denominator powers $r_n,r_{2n}$, multiplied by $x^{2D}$. For the other term replace $x^{2D}$ by [(9.7.30)](#equation-ordered-estimates-on-unordered-sheets-and-root-the-two-types-of-sheet-data) in each $q_n\Delta W_{i,n}$ term. The sum with $U'_i$ gives an analytic column of norm $C L$, and the approximation error is $O(L/B')$ for chosen accuracy $1/B'$, $B'\ge2$ dyadic. For the rest insert masks $a'_k$ of delay $D(P_0+2)B' k$, with $x^{r_k}(1-a'_k)=F J_k$. The columns used are

$$
\sum_{i,n,k} q_n\Delta W_{i,n}(D_{ik}/x^{r_k})J_k,\qquad
 -\sum_{i,k,\ n\le B'k}D_{ik} a'_k\Delta W_{i,n}G_n/x^{r_n}.
$$

 Powers are sufficient in the second sum even at $n=1$, and both sums are invariant after summing in $i$. Their bounds are $C L[1+\log B']^\beta$ by [(9.7.31)](#equation-ordered-estimates-on-unordered-sheets-and-root-scaled-count-and-the-prefactor-in) and [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3). The omitted terms are bounded by

$$
C\sum_{i,k} k d_i |W_{i,B'k}|
    +C\sum_{i,n}|\Delta W_{i,n}|\sum_{k<n/B'} k d_i
                              \le C L/B'
$$

 by [(9.7.31)](#equation-ordered-estimates-on-unordered-sheets-and-root-scaled-count-and-the-prefactor-in). Only the linear bound of [(9.7.25)](#equation-growing-root-lists-in-both-coordinates-with-a-bounded-remainder-with-a-summable-3) is needed here, including for $k=1$.

Multiply each ordered-product lift by $x^{2D}$ as well. The recursion of [Proposition 9.7.2(iv)](#part-ordered-cuts-by-effective-graph-count-combining-the-cuts-without-a-diagonal-hypothesis) is a linear combination of the adjacent and strict ordered-product lifts with analytic coefficients in the cuts. Thus multiplying its underlying telescoping identities throughout by $x^{2D}$ gives the same bounds for $x^{2D}(p_\infty-p_{h_*})$. In detail, at each interior index $j$ omit $k=1$ in [(26.1.24)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights) and use constant endpoint weights as in [Proposition 9.7.2](#proposition-ordered-cuts-by-effective-graph-count). The divided differences then involve only strict ordered products, and the absolute sum of weights is at most $N^\sigma$ for a fixed sufficiently large arity $N$, with $\gamma_0<\sigma<\min(1,\gamma)$ after choosing the slack. For any fixed $0<h_*<1/4$ use the threshold list in [Proposition 9.7.2(vi)](#part-ordered-cuts-by-effective-graph-count-parameter-order-and-conclusion) with dyadic ratio $T'$ comparable to $T_0(2+\log b)^4$, $B'=T'$. The cost and error bounds are

$$
C l^\sigma(1+\log T')^{1+\beta},\qquad C l^\sigma/\sqrt{T'},
       \qquad l=1+\lceil\log_{T'}(b/h_*)\rceil .
$$

 The error is arbitrarily small at fixed sufficiently large $T_0$. The cost is $O([\log(2b)]^\gamma)$. Since $p_\infty=q_1$, the additional lift of $x^{2D}(1-q_1)$ is $x^{2D-r_1}G_1$.

<a id="part-ordered-estimates-on-unordered-sheets-and-terminal-representatives"></a>

#### (iv) Terminal representatives

In [Proposition 9.7.2(v)](#part-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a-product-divisor) use $L_{c_i n}(v_i)$ for sheet $i$ with the common $b$ in the logarithm. Set $\mathcal L_n=\prod_i L_{c_i n}(v_i)$ and $L_{x,n}=c_{h_*,n}\mathcal L_n$. Then

$$
\sum_n |L_{x,n}|\le1+\xi+C\sqrt{h_*},\qquad
           \deg_{\rm weighted} L_{x,n}\le(K_*-1)n
$$

 for an integer $K_*=O(P_0+b\log(20b))$, increased to at least $K+1$. Indeed $|1-L_{c_i n}(v_i)|\le C/(n d_i)$, and the prefix $Y_n>\sqrt{h_*}$ costs $O(\sqrt{h_*})$ by [(9.7.12)](#equation-ordered-cuts-by-effective-graph-count-a-continuous-count-and-polynomial-cuts-2). Off that prefix the sum of the individual deficits costs $O(Y_n^{1/\alpha})$, since $n d_i\ge1$. Choose terminal masks $q^*_{x,n}$ by

$$
x^{r_n}(1-q^*_{x,n})=FG^*_{x,n},\qquad
 q^*_{x,n}\in x^{D K_* n+\ell_x} A,\qquad
 \|q^*_{x,n}\|\le s+\xi,\quad \|G^*_{x,n}\|\le C[\log(2b)]^\beta .
$$

 We used $\ell_x\le D$; choose these masks eventually zero. By the comparison in [(9.7.18)](#equation-ordered-cuts-by-effective-graph-count-from-the-last-cut-to-a), using the column $c_{h_*,n}(q_n G^*_{x,n}-q^*_{x,n} G_n)/x^{r_n}$, we get

<a id="equation-ordered-estimates-on-unordered-sheets-and-root-terminal-representatives"></a>

$$
x^{2D}(1-Q_x)=F V_x+E_x,\qquad Q_x=\sum_n L_{x,n} q^*_{x,n},
 \qquad \|V_x\|\le C [\log(2b)]^\gamma,\quad \|E_x\|\le\eta
\tag{9.7.32}
$$

 for any prescribed $\eta>0$ by taking $h_*$ small and then $T_0$ large. Here $Q_x$ carries the entire specified divisor on this axis. The sums in $Q_x$ are invariant and use only the angular data and original power transfers.

For two axes multiply [(9.7.32)](#equation-ordered-estimates-on-unordered-sheets-and-root-terminal-representatives) in the form $x^{2D_x}=F V_x+x^{2D_x}Q_x+E_x$ by telescoping differences of products. As in [(9.7.19)](#equation-ordered-cuts-by-effective-graph-count-two-orientations), replace the terminal product of masks for each pair $n,k$ by the single joint mask $Q_{nk}$ of [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) at preceding powers $r_{z,n},r_{w,k}$, adding $D_x K_* n_x+\ell_x$ on each axis where $n_z=n,n_w=k$. Its bound is $B_2+\xi$, and the column costs $C[\log(2b)]^\beta$. Use only the finite lists retained in $Q_z,Q_w$. The difference of the two versions lifts by the identity

$$
q q'-Q_{nk}=q q'(1-Q_{nk})-Q_{nk}[(1-q)+q(1-q')]
$$

 for the individual terminal masks $q,q'$. The coefficients $L_{z,n}L_{w,k}$ cost at most $D_x(K_*-1)n_x$ negative powers in each axis, leaving enough for $r_{x,n_x}$. Their summed absolute values stay bounded. No sheet-dependent $U'_i$ occurs in this comparison.

Writing $P_*=\prod_x x^{2D_x}$, this proves for either number of axes

$$
P_*(1-Q_0)=F V_*+E_*,\quad Q_0\in gA,\quad
      \|Q_0\|\le (B_p+\xi)(1+\xi+C\sqrt{h_*})^p,\quad
      \|V_*\|\le C[\log(2b)]^\gamma,\quad \|E_*\|\le C\eta .
$$

 The transfer $P=FX+P_* H$ of [Proposition 9.7.3(v)](#part-growing-root-lists-in-both-coordinates-initial-powers-and-exact-correction) costs $C[1+\log(1+T)]^\gamma$. Then $P(1-Q_0)=F V'+E'$ with $\|E'\|\le C\eta$. As there, use $P=F Z+P^2 L$ with common bounds and divide

$$
P(1-LE')=F[Z(1-Q_0)+PLV']+P Q_0
$$

 by $1-LE'$. Choosing first the slack $\xi$ for the recursion and terminal coefficient, then $\eta$ small, $h_*$ sufficiently small and $T_0$ sufficiently large gives [(9.7.29)](#equation-ordered-estimates-on-unordered-sheets-and-root-inputs-and-bound). This also confirms that the common prefactor in [Proposition 9.7.4(iii)](#part-ordered-estimates-on-unordered-sheets-and-scaled-count-and-the-prefactor-in-the-recursion) is never cancelled in an absolute-error estimate.

<a id="part-ordered-estimates-on-unordered-sheets-and-general-monic-families-and-a-limit-check"></a>

#### (v) General monic families and a limit check

In place of one of the families $B_{xj},t_{xj}$, let the $t_i(y)$ be the roots, with multiplicity, of a monic polynomial of degree $b_{xj}$ in $t$ with coefficients in the disk algebra in $y$. Assume all roots lie in the closed disk, and off a relatively closed discrete set in the open $y$-disk the roots are locally holomorphic lists related by permutations. Suppose the following data exist there with common bound $C_0$, permuted together with the labels:

$$
x^{a_i}=F U_i+H_i(y,x,t_i(y))-H_i(y,x,x^{a_i}),
$$

 where $U_i$ is analytic in $y,x$ on each chart, and $H_i$ is analytic with the last two variables on the full bidisk, **with uniform polynomial approximation in those two variables** by bounded polynomials with analytic coefficients on the charts, respecting permutation. Require the same uniform approximability in $x$ of $U_i$. Then [(9.7.29)](#equation-ordered-estimates-on-unordered-sheets-and-root-inputs-and-bound) holds with constants allowed to depend on $C_0$. In particular for $a_i=1$ it suffices to have analytic $U_i(y)$ bounded by $C_0$ with $F U_i=1$ at $x=t_i(y)$, since $H_i(y,x,v)=x F|_{x=v}U_i(y)$ and the column in the displayed identity is $x U_i(y)$. Polynomial approximation there follows directly from the parent algebra assumption.

Indeed the angular polynomials invariant in each family are symmetric polynomials in its roots, hence have disk algebra coefficients by the elementary symmetric polynomial theorem, including after removing the divisor factors. All $p_h,Q_x$ are thus in the bidisk algebra. The sums using the additional sheet data may initially belong only to $H^\infty$. The same estimates apply on $|x|=1$ at regular $y$ in the open disk, as all $v_i$ are then contractions. Use the maximum principle in $x$ and removable singularities in $y$ as in [Proposition 9.7.4(ii)](#part-ordered-estimates-on-unordered-sheets-and-the-two-types-of-sheet-data). Thus [(9.7.32)](#equation-ordered-estimates-on-unordered-sheets-and-root-terminal-representatives) first holds with bounded holomorphic $V_x,E_x$. For each individual choice of data, replace $V_x$ by $V_x(rz,rw)$ with $r<1$ close enough to one. The discrepancy of the new pairing from $x^{2D}(1-Q_x)$ is bounded by

$$
\eta+\|F-F_r\|_\infty\|V_x\|_\infty+
 \|x^{2D}(1-Q_x)-(x^{2D}(1-Q_x))_r\|_\infty .
$$

 The last two terms tend to zero, so the new error is in $A$ with norm at most $2\eta$. The terminal $Q_x$ has not changed. Combine orientations only after this step.

For the curve $y=\tau^N,\ x=\tau^{N+1}$, the disk-parameter case gives a cost $C_{\epsilon,\gamma}[1+\log(1+N)]^\gamma$ at target one and residual divisible by $x^N-y^{N+1}$. The monomial-root description in [Proposition 9.7.3](#proposition-growing-root-lists-in-both-coordinates-with-unrelated-orders) already gives this order for this example. For general monic families no bound on their sheet inverses is deduced from the coefficients alone. The cost in [(9.7.29)](#equation-ordered-estimates-on-unordered-sheets-and-root-inputs-and-bound) still grows even for the constant zero graph repeated arbitrarily many times. Neither the unrestricted weighted estimate nor the strict endpoint follows.

---

[Previous · Delayed division and powers](delayed-division-and-powers.md) | [Next · Cofactors and the analytic correction](cofactors-and-the-analytic-correction.md)
